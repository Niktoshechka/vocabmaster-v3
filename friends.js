// friends.js — друзья (VocabMaster)
// Друзей добавляют только по коду или ссылке-приглашению: поиска по всем пользователям нет, чужие не найдут.
// Firestore (правила в FIREBASE_SETUP.md):
//   profiles/{uid}          — сводка для друзей: имя, аватар, уровень, серия, слова, слова за неделю, награды. Без почты.
//   codes/{КОД}             — { uid }: по коду находится профиль
//   requests/{кому}_{от}    — заявка в друзья { from, to, fromName, at }
//   friends/{uid}/list/{id} — список друзей (пишется сразу обеим сторонам при принятии заявки)
// Сводка обновляется после каждой синхронизации (account.js вызывает Friends.publish()).
// API: Friends.renderTab(), Friends.publish(), Friends.onAuth(user), Friends.wipe().
(function () {
    'use strict';

    const CODE_ABC = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';   // без похожих 0/O, 1/I
    const CODE_LEN = 6;
    const NAME_MAX = 24;
    const PENDING_KEY = 'vm_friend_invite';

    const st = {
        me: null,            // мой профиль из облака
        friends: [],         // [{ uid, p }] p = профиль или null (аккаунт удалён)
        incoming: [],        // [{ uid, name }]
        outgoing: [],        // [{ uid, name }]
        loaded: false,
        loading: false,
        error: '',
        msg: '',
        msgOk: false,
        editName: false,
        lastPub: ''
    };

    const root = () => document.getElementById('friends-root');
    const tabActive = () => { const t = document.getElementById('tab-friends'); return Boolean(t && t.classList.contains('active')); };
    const me = () => (window.Account && Account.user) ? Account.user() : null;

    async function db() {
        const fb = await Account.firebase();
        return fb.db;
    }
    const ts = () => firebase.firestore.FieldValue.serverTimestamp();

    // ---------- моя сводка ----------
    function dayKey(d) {
        const x = d || new Date();
        return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
    }
    function daysBetween(a, b) {
        const p = k => { const [y, m, d] = String(k).split('-').map(Number); return new Date(y, (m || 1) - 1, d || 1).getTime(); };
        return Math.round((p(b) - p(a)) / 86400000);
    }

    function earnedAchv() {
        const v = readStored('vm_achv');
        return v && v.u && typeof v.u === 'object' ? Object.keys(v.u) : [];
    }

    function myStats() {
        const all = typeof allWords === 'function' ? allWords() : [];
        const d = window.Daily ? Daily.info() : { streak: 0, best: 0, week: [] };
        const lvl = typeof getUserLevelInfo === 'function' ? getUserLevelInfo() : null;
        const gr = window.GrammarUI && GrammarUI.stats ? GrammarUI.stats() : null;
        return {
            level: lvl ? lvl.level + (lvl.plus ? '+' : '') : '',
            streak: d.streak || 0,
            best: d.best || 0,
            known: all.filter(w => w.status >= 1).length,
            learned: all.filter(w => w.status >= 2).length,
            mastered: all.filter(w => w.status >= 3).length,
            week: (d.week || []).map(x => x.w || 0).slice(-7),
            day: dayKey(),
            achv: earnedAchv().slice(0, 200),
            grammar: gr ? gr.passed || 0 : 0
        };
    }

    function defaultName(u) {
        const n = String((u && u.displayName) || '').trim().split(/\s+/)[0];
        return (n || 'Ученик').slice(0, NAME_MAX);
    }

    function myAvatar() {
        const a = Account.avatarInfo ? Account.avatarInfo() : null;
        return a && safeSrc(a.src) ? { src: a.src, portrait: Boolean(a.portrait) } : null;
    }

    // чужие данные: картинка только из приложения или по https
    function safeSrc(s) { return typeof s === 'string' && s.length < 600 && (/^assets\/[\w\/.-]+$/.test(s) || /^https:\/\//.test(s)); }

    function randomCode() {
        const a = new Uint32Array(CODE_LEN);
        (window.crypto || window.msCrypto).getRandomValues(a);
        return Array.from(a, x => CODE_ABC[x % CODE_ABC.length]).join('');
    }

    async function ensureCode(d, uid) {
        if (st.me && st.me.code) return st.me.code;
        for (let i = 0; i < 6; i++) {
            const code = randomCode();
            try {
                await d.collection('codes').doc(code).set({ uid });   // занятый код правила не дадут перезаписать
                return code;
            } catch (e) {
                if (e.code !== 'permission-denied') throw e;
            }
        }
        throw new Error('code');
    }

    async function loadMe(d, u) {
        if (st.me && st.me.uid === u.uid) return st.me;
        const doc = await d.collection('profiles').doc(u.uid).get();
        st.me = doc.exists ? Object.assign({ uid: u.uid }, doc.data()) : { uid: u.uid };
        return st.me;
    }

    async function publish(force) {
        const u = me();
        if (!u) return;
        const d = await db();
        await loadMe(d, u);
        const code = await ensureCode(d, u.uid);
        const data = Object.assign({
            name: (st.me.name || defaultName(u)).slice(0, NAME_MAX),
            avatar: myAvatar(),
            code
        }, myStats());
        const sig = JSON.stringify(data);
        if (!force && sig === st.lastPub) return;
        await d.collection('profiles').doc(u.uid).set(Object.assign({}, data, { updatedAt: ts() }));
        st.lastPub = sig;
        st.me = Object.assign({ uid: u.uid }, data, { updatedAt: new Date() });
    }

    // ---------- загрузка друзей и заявок ----------
    async function profileOf(d, uid) {
        try {
            const doc = await d.collection('profiles').doc(uid).get();
            return doc.exists ? doc.data() : null;
        } catch (e) { return null; }
    }

    async function load() {
        const u = me();
        if (!u || st.loading) return;
        st.loading = true;
        st.error = '';
        render();
        try {
            const d = await db();
            await publish();
            const [fr, inc, out] = await Promise.all([
                d.collection('friends').doc(u.uid).collection('list').get(),
                d.collection('requests').where('to', '==', u.uid).get(),
                d.collection('requests').where('from', '==', u.uid).get()
            ]);
            const ids = fr.docs.map(x => x.id);
            const profiles = await Promise.all(ids.map(id => profileOf(d, id)));
            st.friends = ids.map((uid, i) => ({ uid, p: profiles[i] }));
            st.incoming = await Promise.all(inc.docs.map(async x => {
                const r = x.data();
                return { uid: r.from, name: r.fromName || '', p: await profileOf(d, r.from) };
            }));
            st.outgoing = await Promise.all(out.docs.map(async x => {
                const r = x.data();
                return { uid: r.to, p: await profileOf(d, r.to) };
            }));
            st.loaded = true;
        } catch (e) {
            st.error = e && e.code === 'permission-denied'
                ? 'Облако не пускает к друзьям: владельцу сайта нужно обновить правила Firestore (файл FIREBASE_SETUP.md, раздел «Друзья»).'
                : (navigator.onLine ? 'Не удалось загрузить друзей. Попробуйте ещё раз.' : 'Нет интернета: друзья доступны только онлайн.');
        } finally {
            st.loading = false;
            updateBadge();
            render();
        }
    }

    function say(text, ok) { st.msg = text; st.msgOk = Boolean(ok); render(); }

    // ---------- действия ----------
    async function sendRequest(raw) {
        const u = me();
        const code = String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
        if (code.length !== CODE_LEN) return say(`Код друга состоит из ${CODE_LEN} букв и цифр.`);
        try {
            const d = await db();
            const c = await d.collection('codes').doc(code).get();
            if (!c.exists) return say('Такого кода нет. Проверьте, нет ли опечатки.');
            const uid = c.data().uid;
            if (uid === u.uid) return say('Это ваш собственный код 🙂 Отправьте его другу.');
            if (st.friends.some(f => f.uid === uid)) return say('Вы уже друзья.');
            // друг уже прислал заявку нам: просто принимаем
            const back = await d.collection('requests').doc(`${u.uid}_${uid}`).get();
            if (back.exists) return accept(uid);
            await publish();
            await d.collection('requests').doc(`${uid}_${u.uid}`).set({
                from: u.uid, to: uid, fromName: (st.me && st.me.name) || defaultName(u), at: ts()
            });
            const input = document.getElementById('fr-code');
            if (input) input.value = '';
            st.msg = '';
            await load();
            const p = st.outgoing.find(x => x.uid === uid);
            say(`Заявка отправлена${p && p.p ? ` (${p.p.name})` : ''}. Как только друг примет её, он появится в списке.`, true);
        } catch (e) {
            say(e && e.code === 'permission-denied' ? 'Нет доступа: нужно обновить правила Firestore (FIREBASE_SETUP.md).' : 'Не получилось отправить заявку. Проверьте интернет.');
        }
    }

    async function accept(uid) {
        const u = me();
        try {
            const d = await db();
            const b = d.batch();
            b.set(d.collection('friends').doc(u.uid).collection('list').doc(uid), { at: ts() });
            b.set(d.collection('friends').doc(uid).collection('list').doc(u.uid), { at: ts() });
            b.delete(d.collection('requests').doc(`${u.uid}_${uid}`));
            await b.commit();
            await load();
            const f = st.friends.find(x => x.uid === uid);
            say(f && f.p ? `🎉 ${f.p.name} теперь у вас в друзьях!` : '🎉 Заявка принята, теперь вы друзья!', true);
        } catch (e) { say('Не получилось принять заявку. Попробуйте ещё раз.'); }
    }

    async function dropRequest(id) {
        try {
            const d = await db();
            await d.collection('requests').doc(id).delete();
            await load();
        } catch (e) { say('Не получилось. Попробуйте ещё раз.'); }
    }

    async function removeFriend(uid) {
        const u = me();
        try {
            const d = await db();
            const b = d.batch();
            b.delete(d.collection('friends').doc(u.uid).collection('list').doc(uid));
            b.delete(d.collection('friends').doc(uid).collection('list').doc(u.uid));
            await b.commit();
            closeProfile();
            await load();
            say('Друг удалён из списка.', true);
        } catch (e) { say('Не получилось удалить. Попробуйте ещё раз.'); }
    }

    async function saveName(v) {
        const name = String(v || '').replace(/\s+/g, ' ').trim().slice(0, NAME_MAX);
        if (!name) return say('Имя не может быть пустым.');
        try {
            const d = await db();
            await loadMe(d, me());
            st.me.name = name;
            st.editName = false;
            await publish(true);
            say('Имя сохранено.', true);
        } catch (e) { say('Не удалось сохранить имя.'); }
    }

    // удаление аккаунта: убираем свои следы (account.js вызывает перед удалением документа)
    async function wipe() {
        const u = me();
        if (!u) return;
        const d = await db();
        const own = await d.collection('profiles').doc(u.uid).get();
        const fr = await d.collection('friends').doc(u.uid).collection('list').get();
        const inc = await d.collection('requests').where('to', '==', u.uid).get();
        const out = await d.collection('requests').where('from', '==', u.uid).get();
        const b = d.batch();
        fr.docs.forEach(x => {
            b.delete(x.ref);
            b.delete(d.collection('friends').doc(x.id).collection('list').doc(u.uid));
        });
        inc.docs.concat(out.docs).forEach(x => b.delete(x.ref));
        if (own.exists && own.data().code) b.delete(d.collection('codes').doc(own.data().code));
        b.delete(d.collection('profiles').doc(u.uid));
        await b.commit();
        st.me = null; st.friends = []; st.incoming = []; st.outgoing = []; st.loaded = false;
    }

    // ---------- отрисовка ----------
    function avatarHtml(p, size) {
        const name = (p && p.name) || '?';
        const a = p && p.avatar;
        const letter = esc(name.trim().charAt(0).toUpperCase() || '?');
        const inner = a && safeSrc(a.src)
            ? `<img src="${esc(a.src)}" alt="" referrerpolicy="no-referrer" class="${a.portrait ? 'portrait' : ''}" onerror="this.replaceWith(document.createTextNode('${letter}'))">`
            : letter;
        return `<span class="fr-av av-crop" style="--s:${size || 44}px">${inner}</span>`;
    }

    function weekSum(p) {
        if (!p || !Array.isArray(p.week)) return 0;
        const shift = p.day ? Math.max(0, daysBetween(p.day, dayKey())) : 0;
        if (shift >= 7) return 0;
        return p.week.slice(shift).reduce((s, x) => s + (Number(x) || 0), 0);
    }

    function streakNow(p) {
        if (!p) return 0;
        const gap = p.day ? daysBetween(p.day, dayKey()) : 0;
        return gap > 1 ? 0 : (Number(p.streak) || 0);   // давно не заходил: серия уже сгорела
    }

    function seenText(p) {
        const raw = p && p.updatedAt;
        const t = !raw ? null : raw.toDate ? raw.toDate() : new Date(raw);
        if (!t || isNaN(t.getTime())) return '';
        const days = Math.floor((Date.now() - t.getTime()) / 86400000);
        if (days <= 0) return 'заходил(а) сегодня';
        if (days === 1) return 'заходил(а) вчера';
        return `заходил(а) ${days} дн. назад`;
    }

    function wordsN(n) { return typeof wordsRu === 'function' ? wordsRu(n) : 'слов'; }

    function meCard(u) {
        const p = Object.assign({}, st.me || {}, myStats(), { name: (st.me && st.me.name) || defaultName(u), avatar: myAvatar() });
        const code = st.me && st.me.code;
        return `<div class="fr-card fr-me">
            <div class="fr-me-top">
                ${avatarHtml(p, 64)}
                <div class="fr-me-info">
                    ${st.editName
                        ? `<div class="fr-name-edit"><input id="fr-name" maxlength="${NAME_MAX}" value="${esc(p.name)}" autocomplete="off"><button class="btn-primary" data-fr="name-save">Сохранить</button><button class="btn-secondary" data-fr="name-cancel">Отмена</button></div>`
                        : `<div class="fr-me-name"><b>${esc(p.name)}</b> <button class="fr-link" data-fr="name-edit">✏️ изменить имя</button></div>`}
                    <div class="fr-meta">${p.level ? `🎓 ${esc(p.level)} · ` : ''}🔥 ${p.streak} · 📚 ${p.learned} ${wordsN(p.learned)}</div>
                    <div class="hint">Друзья видят это имя, аватар, уровень, серию, слова и награды. Почту не видит никто.</div>
                </div>
            </div>
            <div class="fr-code-box">
                <div><span class="hint">Ваш код для друзей</span><div class="fr-code">${code ? esc(code) : '······'}</div></div>
                <div class="fr-code-actions">
                    <button class="btn-secondary" data-fr="copy" ${code ? '' : 'disabled'}>📋 Скопировать</button>
                    <button class="btn-primary" data-fr="share" ${code ? '' : 'disabled'}>🔗 Пригласить</button>
                </div>
            </div>
        </div>`;
    }

    function rowName(x) { return esc((x.p && x.p.name) || x.name || 'Без имени'); }

    function render() {
        const el = root();
        if (!el || !tabActive()) return;
        const u = me();
        const head = '<h2 class="fr-title">👥 Друзья</h2>';
        if (!window.Account || !Account.configured()) {
            el.innerHTML = head + '<div class="fr-card"><p>Друзья работают через аккаунт, а вход на этом сайте пока не настроен.</p></div>';
            return;
        }
        if (!u) {
            el.innerHTML = head + `<div class="fr-card fr-empty">
                <div class="fr-big-ico">👥</div>
                <p><b>Учиться вместе веселее.</b> Добавляйте друзей по коду, смотрите их прогресс и награды, соревнуйтесь в рейтинге недели.</p>
                <p class="hint">Для этого нужно войти в аккаунт: так друзья найдут именно вас.</p>
                <button class="btn-primary" data-fr="login">Войти в аккаунт</button>
            </div>`;
            return;
        }
        const msg = st.msg ? `<p class="fr-msg${st.msgOk ? ' ok' : ''}">${esc(st.msg)}</p>` : '';
        const err = st.error ? `<div class="fr-card fr-error">${esc(st.error)} <button class="btn-secondary" data-fr="reload">Повторить</button></div>` : '';
        const pending = sessionStorage.getItem(PENDING_KEY) || '';

        const incoming = st.incoming.length ? `<div class="fr-card fr-requests">
            <h3>📨 Заявки в друзья <span class="fr-count">${st.incoming.length}</span></h3>
            ${st.incoming.map(x => `<div class="fr-row">
                ${avatarHtml(x.p || { name: x.name }, 40)}
                <div class="fr-row-main"><b>${rowName(x)}</b><span class="fr-meta">${x.p && x.p.level ? `🎓 ${esc(x.p.level)} · ` : ''}📚 ${(x.p && x.p.learned) || 0} ${wordsN((x.p && x.p.learned) || 0)}</span></div>
                <div class="fr-row-actions">
                    <button class="btn-secondary" data-fr="decline" data-uid="${esc(x.uid)}">Отклонить</button>
                    <button class="btn-primary" data-fr="accept" data-uid="${esc(x.uid)}">Принять</button>
                </div></div>`).join('')}
        </div>` : '';

        const board = [{ uid: u.uid, mine: true, p: Object.assign({}, st.me || {}, myStats(), { name: (st.me && st.me.name) || defaultName(u), avatar: myAvatar() }) }]
            .concat(st.friends.filter(f => f.p))
            .map(x => Object.assign(x, { score: weekSum(x.p) }))
            .sort((a, b) => b.score - a.score || streakNow(b.p) - streakNow(a.p));
        const medal = i => ['🥇', '🥈', '🥉'][i] || `${i + 1}.`;
        const gone = st.friends.filter(f => !f.p);

        const friendsBlock = `<div class="fr-card">
            <h3>🏆 Рейтинг недели</h3>
            <p class="hint">Сколько слов выучено за последние 7 дней. Нажмите на друга, чтобы открыть профиль.</p>
            ${st.friends.length || !st.loaded ? '' : '<p class="fr-empty-line">Пока здесь только вы. Отправьте другу свой код или ссылку-приглашение.</p>'}
            ${board.map((x, i) => `<button class="fr-row fr-rank${x.mine ? ' mine' : ''}" ${x.mine ? 'disabled' : `data-fr="open" data-uid="${esc(x.uid)}"`}>
                <span class="fr-place">${medal(i)}</span>
                ${avatarHtml(x.p, 40)}
                <span class="fr-row-main"><b>${x.mine ? 'Вы' : rowName(x)}</b><span class="fr-meta">${x.p.level ? `🎓 ${esc(x.p.level)} · ` : ''}🔥 ${streakNow(x.p)}${x.mine || !seenText(x.p) ? '' : ` · ${esc(seenText(x.p))}`}</span></span>
                <span class="fr-score"><b>${x.score}</b><small>${wordsN(x.score)}</small></span>
            </button>`).join('')}
            ${gone.map(x => `<div class="fr-row"><span class="fr-row-main"><b>Аккаунт удалён</b><span class="fr-meta">Этот друг удалил свой аккаунт</span></span>
                <button class="btn-secondary" data-fr="remove-now" data-uid="${esc(x.uid)}">Убрать</button></div>`).join('')}
        </div>`;

        const outgoing = st.outgoing.length ? `<div class="fr-card">
            <h3>⏳ Ждут ответа</h3>
            ${st.outgoing.map(x => `<div class="fr-row">
                ${avatarHtml(x.p, 36)}
                <div class="fr-row-main"><b>${rowName(x)}</b><span class="fr-meta">заявка отправлена</span></div>
                <button class="btn-secondary" data-fr="cancel" data-uid="${esc(x.uid)}">Отменить</button></div>`).join('')}
        </div>` : '';

        el.innerHTML = head + err + meCard(u) + `
            <div class="fr-card fr-add">
                <h3>➕ Добавить друга</h3>
                <p class="hint">Попросите у друга его код (он есть у него в этой вкладке) или откройте присланную им ссылку.</p>
                <div class="fr-add-row">
                    <input id="fr-code" maxlength="8" placeholder="Код друга, например K7M2QX" autocomplete="off" autocapitalize="characters" spellcheck="false" value="${esc(pending)}">
                    <button class="btn-primary" data-fr="send">Отправить заявку</button>
                </div>
                ${msg}
            </div>` + incoming + friendsBlock + outgoing +
            (st.loading ? '<p class="hint fr-loading">Загружаю…</p>' : `<button class="btn-secondary fr-refresh" data-fr="reload">🔄 Обновить</button>`);
    }

    // ---------- профиль друга ----------
    function closeProfile() { const m = document.getElementById('fr-profile'); if (m) m.remove(); }

    function openProfile(uid) {
        const f = st.friends.find(x => x.uid === uid);
        if (!f || !f.p) return;
        const p = f.p;
        const defs = window.Achv && Achv.list ? Achv.list() : [];
        const got = new Set(Array.isArray(p.achv) ? p.achv : []);
        const medals = defs.filter(x => got.has(x.id));
        const week = Array.isArray(p.week) ? p.week.map(n => Number(n) || 0) : [];
        const shift = p.day ? Math.max(0, daysBetween(p.day, dayKey())) : 0;
        // неделя друга заканчивается днём его последнего захода: сдвигаем её к сегодняшнему дню
        const aligned = week.slice(Math.min(shift, 7)).concat(Array(Math.min(shift, 7)).fill(0)).slice(-7);
        const max = Math.max(1, ...aligned);
        const labels = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
        const today = new Date();
        const dayLabel = i => labels[(new Date(today.getFullYear(), today.getMonth(), today.getDate() - (6 - i)).getDay() + 6) % 7];

        closeProfile();
        const box = document.createElement('div');
        box.id = 'fr-profile';
        box.className = 'modal';
        box.innerHTML = `<div class="modal-content fr-profile" style="max-width: 520px;">
            <button class="fr-close" data-frp="close" aria-label="Закрыть">✕</button>
            <div class="fr-profile-head">
                ${avatarHtml(p, 76)}
                <div><h3>${esc(p.name || 'Без имени')}</h3>
                <div class="fr-meta">${p.level ? `🎓 Уровень ${esc(p.level)} · ` : ''}${esc(seenText(p))}</div></div>
            </div>
            <div class="fr-stats">
                <div><b>🔥 ${streakNow(p)}</b><span>серия дней</span></div>
                <div><b>${Number(p.best) || 0}</b><span>лучшая серия</span></div>
                <div><b>${Number(p.learned) || 0}</b><span>слов выучено</span></div>
                <div><b>${Number(p.mastered) || 0}</b><span>выучено полностью</span></div>
                <div><b>${Number(p.grammar) || 0}</b><span>тем грамматики</span></div>
                <div><b>${weekSum(p)}</b><span>слов за неделю</span></div>
            </div>
            <h4>📈 Слова по дням</h4>
            <div class="fr-week">${aligned.map((n, i) => `<div class="fr-bar" title="${n} ${wordsN(n)}">
                <span class="fr-bar-n">${n || ''}</span><span class="fr-bar-fill" style="height:${Math.max(3, Math.round(n / max * 80))}px"></span><small>${dayLabel(i)}</small></div>`).join('')}</div>
            <h4>🏅 Награды <span class="fr-count">${medals.length}</span></h4>
            ${medals.length ? `<div class="fr-medals">${medals.map(m => `<div class="fr-medal t-${esc(m.tier)}" title="${esc(m.title)}: ${esc(m.desc)}">
                <span class="fr-medal-ico">${m.icon}</span><small>${esc(m.title)}</small></div>`).join('')}</div>` : '<p class="hint">Наград пока нет.</p>'}
            <div class="fr-profile-foot" id="frp-foot">
                <button class="btn-secondary" data-frp="ask-remove">Удалить из друзей</button>
            </div>
        </div>`;
        document.body.appendChild(box);
        box.addEventListener('click', e => {
            if (e.target === box) return closeProfile();
            const b = e.target.closest('[data-frp]');
            if (!b) return;
            const a = b.dataset.frp;
            if (a === 'close') closeProfile();
            else if (a === 'ask-remove') {
                document.getElementById('frp-foot').innerHTML = `<p>Удалить из друзей: <b>${esc(p.name || '')}</b>? Вы оба пропадёте из списков друг друга.</p>
                    <button class="btn-secondary" data-frp="keep">Отмена</button>
                    <button class="btn-danger" data-frp="remove">Да, удалить</button>`;
            } else if (a === 'keep') {
                document.getElementById('frp-foot').innerHTML = '<button class="btn-secondary" data-frp="ask-remove">Удалить из друзей</button>';
            } else if (a === 'remove') removeFriend(uid);
        });
    }

    // ---------- приглашение ----------
    function inviteLink() {
        const code = st.me && st.me.code;
        return `${location.origin}${location.pathname}?friend=${encodeURIComponent(code || '')}`;
    }

    async function copyText(text) {
        try { await navigator.clipboard.writeText(text); return true; } catch (e) {
            const t = document.createElement('textarea');
            t.value = text; document.body.appendChild(t); t.select();
            let ok = false; try { ok = document.execCommand('copy'); } catch (er) { /* ignore */ }
            t.remove(); return ok;
        }
    }

    async function share() {
        const link = inviteLink();
        const text = `Давай учить английский вместе в VocabMaster! Мой код друга: ${st.me.code}`;
        if (navigator.share) {
            try { await navigator.share({ title: 'VocabMaster', text, url: link }); return; } catch (e) { if (e && e.name === 'AbortError') return; }
        }
        if (await copyText(`${text}\n${link}`)) showToast('Ссылка-приглашение скопирована: отправьте её другу.', 'success');
    }

    // ?friend=КОД в адресе: запоминаем и открываем вкладку «Друзья»
    function readInvite() {
        try {
            const url = new URL(location.href);
            const code = (url.searchParams.get('friend') || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
            if (!code) return;
            sessionStorage.setItem(PENDING_KEY, code);
            url.searchParams.delete('friend');
            history.replaceState(null, '', url.pathname + url.search + url.hash);
            setTimeout(() => {
                const b = document.querySelector('.nav-btn[data-tab="friends"]');
                if (b) b.click();
                showToast(me() ? 'Код друга подставлен: нажмите «Отправить заявку».' : 'Чтобы добавить друга, войдите в аккаунт.', 'success');
            }, 600);
        } catch (e) { /* ignore */ }
    }

    // ---------- значок заявок на вкладке ----------
    function updateBadge() {
        const b = document.querySelector('.nav-btn[data-tab="friends"]');
        if (!b) return;
        let s = b.querySelector('.fr-nav-badge');
        const n = st.incoming.length;
        if (!n) { if (s) s.remove(); return; }
        if (!s) { s = document.createElement('span'); s.className = 'fr-nav-badge'; b.appendChild(s); }
        s.textContent = n;
    }

    function onAuth(u) {
        if (!u) {
            st.me = null; st.friends = []; st.incoming = []; st.outgoing = []; st.loaded = false; st.lastPub = '';
            updateBadge(); render(); return;
        }
        load();
    }

    // ---------- события ----------
    document.addEventListener('click', e => {
        const b = e.target.closest('[data-fr]');
        if (!b || !root() || !root().contains(b)) return;
        const a = b.dataset.fr, uid = b.dataset.uid;
        if (a !== 'send') st.msg = '';
        if (a === 'login') Account.open();
        else if (a === 'send') { sessionStorage.removeItem(PENDING_KEY); sendRequest(document.getElementById('fr-code').value); }
        else if (a === 'accept') accept(uid);
        else if (a === 'decline') dropRequest(`${me().uid}_${uid}`);
        else if (a === 'cancel') dropRequest(`${uid}_${me().uid}`);
        else if (a === 'open') openProfile(uid);
        else if (a === 'remove-now') removeFriend(uid);
        else if (a === 'reload') load();
        else if (a === 'name-edit') { st.editName = true; render(); const i = document.getElementById('fr-name'); if (i) i.focus(); }
        else if (a === 'name-cancel') { st.editName = false; render(); }
        else if (a === 'name-save') saveName(document.getElementById('fr-name').value);
        else if (a === 'copy') copyText(st.me.code).then(ok => ok && showToast(`Код ${st.me.code} скопирован`, 'success'));
        else if (a === 'share') share();
    });

    document.addEventListener('keydown', e => {
        if (e.key !== 'Enter') return;
        if (e.target.id === 'fr-code') { sessionStorage.removeItem(PENDING_KEY); sendRequest(e.target.value); }
        if (e.target.id === 'fr-name') saveName(e.target.value);
    });

    function renderTab() {
        render();
        if (me() && !st.loaded && !st.loading) load();
    }

    window.Friends = { renderTab, publish, onAuth, wipe, _t: { weekSum, streakNow, myStats, st, render, openProfile } };
    readInvite();
})();
