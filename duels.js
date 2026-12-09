// duels.js — дуэли и вызовы между друзьями (VocabMaster). Работает поверх friends.js (Friends.api).
// Дуэль: 10 одинаковых для обоих вопросов «слово → перевод из 4 вариантов». Играют не одновременно:
//   вызвавший проходит сразу, друг — когда удобно. Больше верных ответов побеждает, при равенстве — кто быстрее.
//   На статусы слов дуэль не влияет: это игра, а не тренировка.
// Вызов: кто больше выучит слов за 3 или 7 дней (те же «слова за день», что в цели дня и рейтинге недели).
// Firestore: duels/{id} = { a, b, players, aName, bName, qs: [{ w, o: [4 id] }], aRes, bRes, at }
//            challenges/{id} = { a, b, players, aName, bName, days, status: pending|active, startDay, result, at, kind?, goal? }
//            kind: 'coop' — совместная цель «вместе N слов за 7 дней» (слова обоих складываются); без kind — обычный вызов.
//            Совместная цель достигнута → оба получают 🎫 2 билета (Collection.rewardCoop, один раз на цель).
// Приз за дуэль: победитель выбирает копию карточки из коллекции соперника (profile.cards, cards.js).
// localStorage: vm_duel_seen — какие итоги уже показаны (для значка), vm_duel_hidden — скрытые из списка,
//               vm_duel_prized — за какие дуэли приз уже взят.
(function () {
    'use strict';

    const Q_COUNT = 10;
    const OPTIONS = 4;
    const SEEN_KEY = 'vm_duel_seen';
    const HIDDEN_KEY = 'vm_duel_hidden';
    const PRIZE_KEY = 'vm_duel_prized';
    const SHOW_DAYS = 14;
    const isCoop = c => c.kind === 'coop';

    const F = () => window.Friends && Friends.api;
    const st = { duels: [], challenges: [], unsubs: null, ready: false };
    let game = null;   // идущая дуэль

    const readSet = k => { try { return new Set(JSON.parse(localStorage.getItem(k) || '[]')); } catch (e) { return new Set(); } };
    const saveSet = (k, s) => { try { localStorage.setItem(k, JSON.stringify(Array.from(s).slice(-300))); } catch (e) { /* ignore */ } };
    const ms = v => !v ? 0 : v.toMillis ? v.toMillis() : (v.seconds ? v.seconds * 1000 : new Date(v).getTime() || 0);
    const nameOf = uid => { const f = F().friendOf(uid); return (f && f.p && f.p.name) || ''; };

    // ---------- живые данные ----------
    function listen(q, onData) {
        return new Promise((resolve, reject) => {
            let first = true;
            const un = q.onSnapshot(snap => {
                onData(snap.docs.map(d => Object.assign({ id: d.id }, d.data({ serverTimestamps: 'estimate' }))));
                if (first) { first = false; resolve(un); }
            }, err => { if (first) { first = false; reject(err); } });
        });
    }

    async function load() {
        const u = F().me();
        if (!u) return;
        if (st.unsubs) return;   // уже слушаем
        const d = await F().db();
        const changed = () => { st.ready = true; F().updateBadge(); F().render(); };
        st.unsubs = [];
        try {
            st.unsubs.push(await listen(d.collection('duels').where('players', 'array-contains', u.uid), list => { st.duels = list; changed(); }));
            st.unsubs.push(await listen(d.collection('challenges').where('players', 'array-contains', u.uid), list => { st.challenges = list; changed(); }));
        } catch (e) {
            reset();   // например, правила ещё не обновлены: попробуем при следующей загрузке
            throw e;
        }
    }

    function reset() {
        (st.unsubs || []).forEach(un => { try { un(); } catch (e) { /* ignore */ } });
        st.unsubs = null; st.duels = []; st.challenges = []; st.ready = false;
        closeGame();
    }

    // ---------- вопросы ----------
    function lvlIdx(l) { const i = LEVELS.indexOf(String(l || '').replace('+', '')); return i < 0 ? 1 : i; }

    function buildQuestions(friendLevel) {
        const mine = F().myStats().level;
        const top = Math.min(lvlIdx(mine), lvlIdx(friendLevel));
        const lv = LEVELS.slice(Math.max(0, top - 1), top + 1);
        const ok = w => !w.custom && w.translation && w.translation.length <= 40 && w.word && !/[()]/.test(w.word);
        let pool = words.filter(w => ok(w) && lv.includes(w.level));
        if (pool.length < 40) pool = words.filter(ok);
        // одинаковые переводы в одном вопросе сбивают с толку
        const seen = new Set();
        pool = shuffle(pool).filter(w => { const k = w.translation.toLowerCase(); if (seen.has(k)) return false; seen.add(k); return true; });
        const picked = pool.slice(0, Q_COUNT);
        const rest = pool.slice(Q_COUNT);
        return picked.map(w => {
            const sameCat = rest.filter(x => x.category === w.category);
            const src = sameCat.length >= OPTIONS * 3 ? sameCat : rest;
            const wrong = shuffle(src.slice()).slice(0, OPTIONS - 1).map(x => x.id);
            return { w: w.id, o: shuffle([w.id].concat(wrong)) };
        });
    }

    // ---------- создание ----------
    function challengeDuel(uid) {
        const f = F().friendOf(uid);
        if (!f || !f.p) return;
        const qs = buildQuestions(f.p.level);
        if (qs.length < 5) return showToast('Не удалось подобрать слова для дуэли.', 'error');
        startGame({ isNew: true, friend: uid, friendName: f.p.name || 'друг', qs });
    }

    async function saveNewDuel(g, res) {
        const u = F().me();
        const d = await F().db();
        await d.collection('duels').add({
            a: u.uid, b: g.friend, players: [u.uid, g.friend],
            aName: F().myName(), bName: String(g.friendName || '').slice(0, F().NAME_MAX),
            qs: g.qs, aRes: res, bRes: null, at: F().ts()
        });
    }

    async function saveAnswer(g, res) {
        const d = await F().db();
        await d.collection('duels').doc(g.duelId).update({ bRes: res });
    }

    // goal — число слов для совместной цели (тогда kind 'coop'), иначе обычный вызов
    async function createChallenge(uid, days, goal) {
        const u = F().me();
        const f = F().friendOf(uid);
        if (!f || !f.p) return;
        const coop = Boolean(goal);
        const busy = st.challenges.some(c => c.players.includes(uid) && isCoop(c) === coop && !isOver(c));
        if (busy) return showToast(coop ? 'С этим другом уже есть совместная цель.' : 'С этим другом уже есть незаконченный вызов.', 'error');
        try {
            const d = await F().db();
            const doc = {
                a: u.uid, b: uid, players: [u.uid, uid], aName: F().myName(), bName: String(f.p.name || '').slice(0, F().NAME_MAX),
                days, status: 'pending', startDay: null, result: null, at: F().ts()
            };
            if (coop) { doc.kind = 'coop'; doc.goal = goal; }
            await d.collection('challenges').add(doc);
            showToast(coop ? `Предложение отправлено: ${f.p.name}. Цель начнётся, когда друг согласится.` : `Вызов отправлен: ${f.p.name}. Он начнётся, когда друг его примет.`, 'success');
            openTab();
        } catch (e) { showToast(errText(e), 'error'); }
    }

    function errText(e) {
        if (e && e.code === 'permission-denied') return 'Нет доступа: нужно обновить правила Firestore (FIREBASE_SETUP.md).';
        return navigator.onLine ? 'Не получилось. Попробуйте ещё раз.' : 'Нет интернета.';
    }

    function openTab() {
        const b = document.querySelector('.nav-btn[data-tab="friends"]');
        if (b && !b.classList.contains('active')) b.click();
    }

    // ---------- вызовы: подсчёт ----------
    function addDays(key, n) {
        const [y, m, d] = key.split('-').map(Number);
        const x = new Date(y, m - 1, d + n);
        return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
    }
    const endDay = c => addDays(c.startDay, c.days - 1);
    const challengeEnded = c => c.status === 'active' && c.startDay && F().daysBetween(endDay(c), F().dayKey()) > 0;
    const coopSum = s => s.mine + s.theirs;
    // совместная цель закончена, как только дошли до цели (итог фиксируется сразу)
    const isOver = c => challengeEnded(c) || (isCoop(c) && c.status === 'active' && Boolean(c.result));
    const coopWon = (c, s) => isCoop(c) && coopSum(s) >= (Number(c.goal) || Infinity);

    // слова за дни [startDay..min(endDay, сегодня)] из недельной сводки p = { week: [7], day }
    function scoreFrom(p, c) {
        if (!p || !Array.isArray(p.week) || !p.day) return 0;
        let sum = 0;
        for (let i = 0; i < c.days; i++) {
            const k = addDays(c.startDay, i);
            const back = F().daysBetween(k, p.day);   // сколько дней от k до последнего дня сводки
            if (back >= 0 && back <= 6) sum += Number(p.week[6 - back]) || 0;
        }
        return sum;
    }

    function challengeScores(c) {
        const u = F().me();
        const meIsA = c.a === u.uid;
        if (c.result) return { mine: meIsA ? c.result.a : c.result.b, theirs: meIsA ? c.result.b : c.result.a };
        const other = F().friendOf(meIsA ? c.b : c.a);
        return { mine: scoreFrom(F().myStats(), c), theirs: scoreFrom(other && other.p, c) };
    }

    // первый, кто увидел закончившийся вызов, фиксирует итог (дальше недельные данные уже не покрывают эти дни)
    async function freezeResults() {
        const u = F().me();
        for (const c of st.challenges) {
            if (c.result || c.status !== 'active') continue;
            const s = challengeScores(c);
            if (!challengeEnded(c) && !coopWon(c, s)) continue;
            const meIsA = c.a === u.uid;
            try {
                const d = await F().db();
                await d.collection('challenges').doc(c.id).update({ result: meIsA ? { a: s.mine, b: s.theirs } : { a: s.theirs, b: s.mine } });
            } catch (e) { /* другой игрок мог успеть раньше */ }
        }
    }

    // ---------- раздел во вкладке «Друзья» ----------
    function duelState(x, uid) {
        const meIsA = x.a === uid;
        const mine = meIsA ? x.aRes : x.bRes;
        const theirs = meIsA ? x.bRes : x.aRes;
        return { meIsA, mine, theirs, other: meIsA ? x.b : x.a, otherName: (meIsA ? x.bName : x.aName) || '' };
    }

    function verdict(mine, theirs) {
        if (mine.score !== theirs.score) return mine.score > theirs.score ? 'win' : 'lose';
        if (mine.ms !== theirs.ms) return mine.ms < theirs.ms ? 'win' : 'lose';
        return 'draw';
    }

    const secs = v => (Math.round((Number(v) || 0) / 100) / 10).toString().replace('.', ',');

    function lists() {
        const u = F().me();
        const hidden = readSet(HIDDEN_KEY);
        const now = Date.now();
        const duels = st.duels.map(x => Object.assign({ x }, duelState(x, u.uid)));
        return {
            turn: duels.filter(d => !d.meIsA && !d.mine),
            wait: duels.filter(d => d.meIsA && !d.theirs),
            done: duels.filter(d => d.mine && d.theirs && !hidden.has(d.x.id) && now - ms(d.x.at) < SHOW_DAYS * 86400000)
                .sort((a, b) => ms(b.x.at) - ms(a.x.at)).slice(0, 6),
            chIn: st.challenges.filter(c => c.status === 'pending' && c.b === u.uid),
            chOut: st.challenges.filter(c => c.status === 'pending' && c.a === u.uid),
            chActive: st.challenges.filter(c => c.status === 'active' && !isOver(c)),
            chDone: st.challenges.filter(c => isOver(c) && !hidden.has(c.id))
        };
    }

    function pendingCount() {
        if (!F() || !F().me() || !st.ready) return 0;
        const l = lists();
        const seen = readSet(SEEN_KEY);
        const fresh = l.done.filter(d => !seen.has(d.x.id)).length + l.chDone.filter(c => !seen.has(c.id)).length;
        return l.turn.length + l.chIn.length + fresh;
    }

    function sectionHtml() {
        if (!F() || !F().me() || !st.ready) return '';
        const api = F();
        const l = lists();
        const seen = readSet(SEEN_KEY);
        freezeResults();
        const av = uid => { const f = api.friendOf(uid); return api.avatarHtml((f && f.p) || { name: nameOf(uid) || '?' }, 38); };
        const nm = (uid, fallback) => esc(nameOf(uid) || fallback || 'Друг');
        const rows = [];

        l.turn.forEach(d => rows.push(`<div class="fr-row du-row du-turn">${av(d.other)}
            <div class="fr-row-main"><b>⚔️ ${nm(d.other, d.otherName)} вызывает на дуэль</b><span class="fr-meta">${d.x.qs.length} слов · ваш ход</span></div>
            <div class="fr-row-actions"><button class="btn-secondary" data-fr="du-decline" data-id="${esc(d.x.id)}">Отказаться</button>
            <button class="btn-primary" data-fr="du-play" data-id="${esc(d.x.id)}">Играть</button></div></div>`));

        l.chIn.forEach(c => rows.push(`<div class="fr-row du-row du-turn">${av(c.a)}
            <div class="fr-row-main">${isCoop(c)
                ? `<b>🤝 ${nm(c.a, c.aName)} предлагает: вместе ${Number(c.goal) || 0} слов за ${c.days} дней</b><span class="fr-meta">ваши слова сложатся · дойдёте до цели — каждому 🎫 2 билета</span>`
                : `<b>🏁 ${nm(c.a, c.aName)}: кто больше слов за ${c.days} ${c.days === 3 ? 'дня' : 'дней'}?</b><span class="fr-meta">вызов начнётся сегодня, как только вы его примете</span>`}</div>
            <div class="fr-row-actions"><button class="btn-secondary" data-fr="du-ch-decline" data-id="${esc(c.id)}">Отказаться</button>
            <button class="btn-primary" data-fr="du-ch-accept" data-id="${esc(c.id)}">Принять</button></div></div>`));

        l.chActive.forEach(c => {
            const other = c.a === api.me().uid ? c.b : c.a;
            const s = challengeScores(c);
            const left = api.daysBetween(api.dayKey(), endDay(c)) + 1;
            const max = Math.max(1, s.mine, s.theirs);
            const daysLeft = `${left} ${left === 1 ? 'день' : left < 5 ? 'дня' : 'дней'}`;
            if (isCoop(c)) {
                const goal = Number(c.goal) || 1, sum = coopSum(s);
                rows.push(`<div class="fr-row du-row du-ch du-coop">${av(other)}
                    <div class="fr-row-main"><b>🤝 Вместе с: ${nm(other)} · ${sum} из ${goal} слов · осталось ${daysLeft}</b>
                    <div class="du-coop-bar"><i class="me" style="width:${Math.min(100, s.mine / goal * 100)}%"></i><i class="them" style="width:${Math.min(100 - Math.min(100, s.mine / goal * 100), s.theirs / goal * 100)}%"></i></div>
                    <span class="fr-meta">вы ${s.mine} · ${nm(other)} ${s.theirs} · награда: 🎫 2 билета каждому</span></div></div>`);
                return;
            }
            rows.push(`<div class="fr-row du-row du-ch">${av(other)}
                <div class="fr-row-main"><b>🏁 Вызов: ${nm(other)} · осталось ${left} ${left === 1 ? 'день' : left < 5 ? 'дня' : 'дней'}</b>
                <div class="du-bars"><span>Вы</span><div class="du-bar"><i style="width:${s.mine / max * 100}%"></i></div><b>${s.mine}</b></div>
                <div class="du-bars"><span>${nm(other)}</span><div class="du-bar them"><i style="width:${s.theirs / max * 100}%"></i></div><b>${s.theirs}</b></div></div></div>`);
        });

        l.wait.forEach(d => rows.push(`<div class="fr-row du-row">${av(d.other)}
            <div class="fr-row-main"><b>⏳ Ждём ход: ${nm(d.other, d.otherName)}</b><span class="fr-meta">ваш результат ${d.mine.score}/${d.x.qs.length} за ${secs(d.mine.ms)} с</span></div>
            <button class="btn-secondary" data-fr="du-cancel" data-id="${esc(d.x.id)}">Отменить</button></div>`));

        l.chOut.forEach(c => rows.push(`<div class="fr-row du-row">${av(c.b)}
            <div class="fr-row-main">${isCoop(c)
                ? `<b>⏳ Совместная цель отправлена: ${nm(c.b, c.bName)}</b><span class="fr-meta">вместе ${Number(c.goal) || 0} слов за ${c.days} дней</span>`
                : `<b>⏳ Вызов отправлен: ${nm(c.b, c.bName)}</b><span class="fr-meta">кто больше слов за ${c.days} ${c.days === 3 ? 'дня' : 'дней'}</span>`}</div>
            <button class="btn-secondary" data-fr="du-ch-decline" data-id="${esc(c.id)}">Отменить</button></div>`));

        const prized = readSet(PRIZE_KEY);
        l.done.forEach(d => {
            const v = verdict(d.mine, d.theirs);
            const t = { win: '🏆 Победа', lose: '😤 Поражение', draw: '🤝 Ничья' }[v];
            const prize = v === 'win' && !prized.has(d.x.id) && window.Collection;
            rows.push(`<div class="fr-row du-row du-${v}${seen.has(d.x.id) ? '' : ' du-new'}">${av(d.other)}
                <div class="fr-row-main"><b>${t} · ${d.mine.score}:${d.theirs.score}</b><span class="fr-meta">дуэль: ${nm(d.other, d.otherName)} · вы ${secs(d.mine.ms)} с, соперник ${secs(d.theirs.ms)} с</span></div>
                <div class="fr-row-actions">${prize ? `<button class="btn-primary du-prize-btn" data-fr="du-prize" data-id="${esc(d.x.id)}">🎁 Приз</button>` : ''}
                <button class="${prize ? 'btn-secondary' : 'btn-primary'}" data-fr="du-rematch" data-id="${esc(d.x.id)}">Реванш</button>
                <button class="fr-x" data-fr="du-hide" data-id="${esc(d.x.id)}" title="Убрать из списка" aria-label="Убрать из списка">✕</button></div></div>`);
        });

        l.chDone.forEach(c => {
            const other = c.a === api.me().uid ? c.b : c.a;
            const s = challengeScores(c);
            if (isCoop(c)) {
                const won = coopWon(c, s);
                if (won && window.Collection && Collection.rewardCoop(c.id)) {
                    setTimeout(() => showToast('🤝 Совместная цель выполнена! +2 🎫 билета в сериал (вкладка «Коллекция»).', 'success'), 50);
                    if (window.Sound) Sound.play('done');
                }
                rows.push(`<div class="fr-row du-row${won ? ' du-win' : ''}${seen.has(c.id) ? '' : ' du-new'}">${av(other)}
                    <div class="fr-row-main"><b>${won ? '🎉 Цель достигнута вместе' : '🤝 Цель не достигнута'} · ${coopSum(s)} из ${Number(c.goal) || 0}</b>
                    <span class="fr-meta">вместе с: ${nm(other)} · вы ${s.mine}, друг ${s.theirs}${won ? ' · +2 🎫 каждому' : ' · попробуйте цель поменьше'}</span></div>
                    <button class="fr-x" data-fr="du-ch-hide" data-id="${esc(c.id)}" title="Убрать из списка" aria-label="Убрать из списка">✕</button></div>`);
                return;
            }
            const t = s.mine === s.theirs ? '🤝 Ничья' : s.mine > s.theirs ? '🏆 Вызов выигран' : '😤 Вызов проигран';
            rows.push(`<div class="fr-row du-row${seen.has(c.id) ? '' : ' du-new'}">${av(other)}
                <div class="fr-row-main"><b>${t} · ${s.mine}:${s.theirs}</b><span class="fr-meta">вызов: ${nm(other)} · слова за ${c.days} ${c.days === 3 ? 'дня' : 'дней'}</span></div>
                <button class="fr-x" data-fr="du-ch-hide" data-id="${esc(c.id)}" title="Убрать из списка" aria-label="Убрать из списка">✕</button></div>`);
        });

        // показали итоги: значок гаснет
        const s2 = readSet(SEEN_KEY);
        let add = false;
        l.done.forEach(d => { if (!s2.has(d.x.id)) { s2.add(d.x.id); add = true; } });
        l.chDone.forEach(c => { if (!s2.has(c.id)) { s2.add(c.id); add = true; } });
        if (add) { saveSet(SEEN_KEY, s2); setTimeout(api.updateBadge, 0); }

        return `<div class="fr-card du-card">
            <h3>⚔️ Дуэли, вызовы и цели</h3>
            ${rows.join('') || `<p class="hint">Откройте профиль друга: «⚔️ Дуэль» — 10 одинаковых слов, победитель забирает копию карточки соперника; «🏁 Вызов» — кто больше выучит слов за 3 или 7 дней; «🤝 Вместе» — общая цель на неделю, за неё оба получают билеты в сериал.</p>`}
        </div>`;
    }

    // ---------- действия из списка ----------
    async function action(a, id) {
        const d = await F().db();
        const duel = st.duels.find(x => x.id === id);
        const ch = st.challenges.find(x => x.id === id);
        try {
            if (a === 'du-play' && duel) {
                startGame({ isNew: false, duelId: id, friend: duel.a, friendName: nameOf(duel.a) || duel.aName, qs: duel.qs, theirs: duel.aRes });
            } else if ((a === 'du-decline' || a === 'du-cancel') && duel) {
                await d.collection('duels').doc(id).delete();
            } else if (a === 'du-rematch' && duel) {
                challengeDuel(duel.a === F().me().uid ? duel.b : duel.a);
            } else if (a === 'du-prize' && duel) {
                openPrize(duel);
            } else if (a === 'du-hide' || a === 'du-ch-hide') {
                const h = readSet(HIDDEN_KEY); h.add(id); saveSet(HIDDEN_KEY, h); F().render();
            } else if (a === 'du-ch-accept' && ch) {
                await d.collection('challenges').doc(id).update({ status: 'active', startDay: F().dayKey() });
                showToast(isCoop(ch) ? 'Договорились! Считаются слова обоих, начиная с сегодняшнего дня.' : 'Вызов принят! Считаются слова, выученные начиная с сегодняшнего дня.', 'success');
            } else if (a === 'du-ch-decline' && ch) {
                await d.collection('challenges').doc(id).delete();
            }
        } catch (e) { showToast(errText(e), 'error'); }
    }

    // ---------- приз: копия карточки соперника ----------
    function openPrize(duel) {
        if (!window.Collection) return;
        const other = duel.a === F().me().uid ? duel.b : duel.a;
        const f = F().friendOf(other);
        const cards = (f && f.p && Array.isArray(f.p.cards)) ? f.p.cards : [];
        const mark = () => { const s = readSet(PRIZE_KEY); s.add(duel.id); saveSet(PRIZE_KEY, s); F().render(); };
        const n = Collection.openPrize(cards, nameOf(other) || 'друг', mark);
        if (!n) mark();   // выбрать нечего: приз «закрыт», кнопка пропадает
    }

    // ---------- игра ----------
    function closeGame() {
        const m = document.getElementById('duel-modal');
        if (m) m.remove();
        if (game && game.timer) clearInterval(game.timer);
        game = null;
        document.removeEventListener('keydown', onKey);
    }

    function startGame(g) {
        closeGame();
        const qs = g.qs.map(q => ({ w: findWordById(q.w), o: q.o.map(findWordById) }))
            .filter(q => q.w && q.o.every(Boolean));
        if (!qs.length) return showToast('Не удалось открыть дуэль: слова не найдены. Обновите приложение.', 'error');
        game = Object.assign(g, { list: qs, idx: 0, score: 0, t0: 0, elapsed: 0, busy: false, done: false });
        const box = document.createElement('div');
        box.id = 'duel-modal';
        box.className = 'modal du-modal';
        box.innerHTML = `<div class="modal-content du-box">
            <div class="du-head">
                <b>⚔️ Дуэль: ${esc(g.friendName)}</b>
                <span id="du-prog"></span>
                <span id="du-time">⏱ 0,0 с</span>
                <button class="fr-close" data-du="close" aria-label="Закрыть">✕</button>
            </div>
            <div id="du-body"></div>
        </div>`;
        document.body.appendChild(box);
        box.addEventListener('click', onClick);
        document.addEventListener('keydown', onKey);
        renderIntro();
    }

    function renderIntro() {
        const g = game;
        document.getElementById('du-prog').textContent = '';
        document.getElementById('du-body').innerHTML = `<div class="du-intro">
            <div class="du-big">⚔️</div>
            <p><b>${g.list.length} слов.</b> Выберите правильный перевод. Считаются верные ответы, а при равенстве побеждает тот, кто быстрее.</p>
            ${g.theirs ? `<p class="hint">Соперник уже сыграл. Его результат вы увидите в конце.</p>` : '<p class="hint">Ваш друг получит такие же слова.</p>'}
            <button class="btn-primary du-start" data-du="start">Начать</button>
        </div>`;
    }

    function renderQ() {
        const g = game;
        const q = g.list[g.idx];
        g.busy = false;
        document.getElementById('du-prog').textContent = `${g.idx + 1} / ${g.list.length}`;
        document.getElementById('du-body').innerHTML = `<div class="du-q">
            <div class="du-word">${esc(q.w.word)}</div>
            <button class="speak-btn speak-pill du-speak" data-speak="${esc(q.w.word)}"><span aria-hidden="true">🔊</span> Послушать</button>
            <div class="du-opts">${q.o.map((w, i) => `<button class="du-opt" data-du="ans" data-i="${i}"><span class="du-key">${i + 1}</span>${esc(w.translation)}</button>`).join('')}</div>
        </div>`;
        if (typeof speakText === 'function') speakText(q.w.word);
    }

    function answer(i) {
        const g = game;
        if (!g || g.busy || g.done || !g.t0) return;
        g.busy = true;
        const q = g.list[g.idx];
        const right = q.o.findIndex(w => w.id === q.w.id);
        const ok = i === right;
        if (ok) g.score++;
        const btns = document.querySelectorAll('.du-opt');
        btns.forEach((b, k) => { b.disabled = true; if (k === right) b.classList.add('ok'); else if (k === i) b.classList.add('bad'); });
        if (window.Sound) Sound.play(ok ? 'correct' : 'wrong');
        setTimeout(() => {
            if (!game || game !== g) return;
            g.idx++;
            if (g.idx >= g.list.length) finish(); else renderQ();
        }, ok ? 450 : 1100);
    }

    function tick() {
        if (!game || !game.t0 || game.done) return;
        const t = Date.now() - game.t0;
        const el = document.getElementById('du-time');
        if (el) el.textContent = `⏱ ${secs(t)} с`;
    }

    async function finish(early) {
        const g = game;
        g.done = true;
        clearInterval(g.timer);
        g.elapsed = Date.now() - g.t0;   // паузы после ответа одинаковые у обоих, ошибка показывается дольше
        const res = { score: g.score, ms: g.elapsed, n: g.list.length };
        const body = document.getElementById('du-body');
        if (body) body.innerHTML = '<p class="hint" style="text-align:center;padding:30px 0">Сохраняю результат…</p>';
        try {
            if (g.isNew) await saveNewDuel(g, res); else await saveAnswer(g, res);
        } catch (e) {
            if (body) body.innerHTML = `<div class="du-intro"><p>${esc(errText(e))}</p><button class="btn-primary" data-du="close">Закрыть</button></div>`;
            return;
        }
        if (!document.getElementById('du-body')) return;   // окно закрыли
        let resultHtml;
        if (g.theirs) {
            const v = verdict(res, g.theirs);
            const title = { win: '🏆 Победа!', lose: '😤 В этот раз соперник сильнее', draw: '🤝 Ничья!' }[v];
            if (window.Sound && v === 'win') Sound.play('done');
            resultHtml = `<div class="du-big">${v === 'win' ? '🏆' : v === 'lose' ? '💪' : '🤝'}</div><h3>${title}</h3>
                <div class="du-score"><div><span>Вы</span><b>${res.score}/${res.n}</b><small>${secs(res.ms)} с</small></div>
                <div class="du-vs">:</div><div><span>${esc(g.friendName)}</span><b>${g.theirs.score}/${g.theirs.n || res.n}</b><small>${secs(g.theirs.ms)} с</small></div></div>`;
        } else {
            resultHtml = `<div class="du-big">📨</div><h3>Ваш результат: ${res.score}/${res.n} за ${secs(res.ms)} с</h3>
                <p>Вызов отправлен: ${esc(g.friendName)}. Когда друг сыграет, итог появится во вкладке «Друзья».</p>`;
        }
        document.getElementById('du-prog').textContent = '';
        const won = g.theirs && verdict(res, g.theirs) === 'win' && window.Collection;
        document.getElementById('du-body').innerHTML = `<div class="du-intro">${early ? '<p class="hint">Дуэль завершена досрочно: оставшиеся вопросы засчитаны как неверные.</p>' : ''}${resultHtml}
            ${won ? '<p class="hint">🎁 Победителю — приз: копия любой карточки из коллекции соперника.</p><button class="btn-primary du-start" data-du="prize">🎁 Выбрать приз</button>' : ''}
            <button class="${won ? 'btn-secondary' : 'btn-primary'} du-start" data-du="close">${won ? 'Позже' : 'Готово'}</button></div>`;
    }

    function onClick(e) {
        const m = document.getElementById('duel-modal');
        const b = e.target.closest('[data-du]');
        if (!b) {
            if (e.target === m && (!game || !game.t0 || game.done)) closeGame();
            return;
        }
        const a = b.dataset.du;
        if (a === 'start') {
            game.t0 = Date.now();
            game.timer = setInterval(tick, 100);
            renderQ();
        } else if (a === 'ans') answer(Number(b.dataset.i));
        else if (a === 'prize') {
            const id = game && game.duelId;
            closeGame();
            const duel = st.duels.find(x => x.id === id);
            if (duel) openPrize(duel);
        } else if (a === 'close') {
            if (game && game.t0 && !game.done) {
                // друг уже бросил вызов: выход засчитывает текущий счёт; свою новую дуэль можно просто отменить
                if (game.isNew) {
                    if (confirm('Выйти из дуэли? Вызов не будет отправлен.')) closeGame();
                } else if (confirm('Выйти из дуэли? Оставшиеся вопросы засчитаются как неверные.')) finish(true);
                return;
            }
            closeGame();
        }
    }

    function onKey(e) {
        if (!game || !game.t0 || game.done) return;
        const n = Number(e.key);
        if (n >= 1 && n <= OPTIONS) { e.preventDefault(); answer(n - 1); }
    }

    // ---------- удаление аккаунта ----------
    async function wipe() {
        const u = F().me();
        if (!u) return;
        const d = await F().db();
        const [a, b] = await Promise.all([
            d.collection('duels').where('players', 'array-contains', u.uid).get(),
            d.collection('challenges').where('players', 'array-contains', u.uid).get()
        ]);
        await Promise.all(a.docs.concat(b.docs).map(x => x.ref.delete().catch(() => {})));
        reset();
    }

    window.Duels = { load, reset, sectionHtml, pendingCount, action, challengeDuel, createChallenge, wipe, _t: { st, buildQuestions, scoreFrom, verdict, lists } };
})();
