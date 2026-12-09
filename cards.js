// cards.js — вкладка «🃏 Коллекция»: карточки слов, альбомы тем и билеты в сериал (VocabMaster)
// Карточка = слово базы со статусом «Хорошо знаю» и выше; «Выучил полностью» делает её золотой (блестит).
// Редкость по уровню: A1–A2 обычная, B1 необычная, B2 редкая, C1 эпическая, C2 легендарная; идиомы не ниже эпической.
// Альбом = тема из topics_data.js. Собранный альбом даёт 2 билета.
// 🎫 Билеты открывают серии сериала (series.js): 1 стартовый + 1 за каждые 10 карточек + 2 за альбом + 2 за совместную цель.
// Подарок: копия карточки, выигранная в дуэли. Это «пустая» карточка, слово попадает в «В изучении»;
//          своей она станет, когда слово дойдёт до «Хорошо знаю».
// localStorage: vm_cards_gift = { ids: { wordId: { from, at } }, at }, vm_series (см. series.js) — оба синхронизируются (account.js).
(function () {
    'use strict';

    const GIFT_KEY = 'vm_cards_gift';
    const SERIES_KEY = 'vm_series';
    const PAGE = 60;
    const RARITY = {
        common: { name: 'Обычная', icon: '⚪' },
        uncommon: { name: 'Необычная', icon: '🟢' },
        rare: { name: 'Редкая', icon: '🔵' },
        epic: { name: 'Эпическая', icon: '🟣' },
        legend: { name: 'Легендарная', icon: '🟡' }
    };
    const R_ORDER = ['legend', 'epic', 'rare', 'uncommon', 'common'];
    const BY_LEVEL = { A1: 'common', A2: 'common', B1: 'uncommon', B2: 'rare', C1: 'epic', C2: 'legend' };

    const ui = { view: 'cards', album: '', rarity: 'all', shown: PAGE, allAlbums: false };

    function rarity(w) {
        const r = BY_LEVEL[w.level] || 'common';
        if (w.category === 'idiom') return r === 'legend' ? 'legend' : 'epic';
        return r;
    }
    const collectable = w => w && !w.custom && BY_LEVEL[w.level];
    const owned = w => collectable(w) && w.status >= 2;

    function myCards() { return (typeof words !== 'undefined' ? words : []).filter(owned); }

    function readJSON(k, def) { try { const v = JSON.parse(localStorage.getItem(k) || 'null'); return v && typeof v === 'object' ? v : def; } catch (e) { return def; } }
    function writeJSON(k, v) {
        try { localStorage.setItem(k, JSON.stringify(Object.assign({}, v, { at: Date.now() }))); } catch (e) { /* ignore */ }
        if (window.Account && Account.touch) Account.touch();
    }
    const gifts = () => { const g = readJSON(GIFT_KEY, { ids: {} }); if (!g.ids || typeof g.ids !== 'object') g.ids = {}; return g; };
    function series() {
        const s = readJSON(SERIES_KEY, {});
        return { unlocked: Array.isArray(s.unlocked) ? s.unlocked : [], done: s.done && typeof s.done === 'object' ? s.done : {}, coops: Array.isArray(s.coops) ? s.coops : [] };
    }
    const saveSeries = s => writeJSON(SERIES_KEY, s);

    // ---------- альбомы ----------
    function albums() {
        const byId = new Map((typeof words !== 'undefined' ? words : []).map(w => [w.id, w]));
        return (window.TOPICS || []).map(t => {
            const list = t.wordIds.map(id => byId.get(id)).filter(collectable);
            const have = list.filter(owned).length;
            return { t, list, have, total: list.length, done: list.length > 0 && have === list.length };
        });
    }

    // ---------- билеты ----------
    function tickets() {
        const cards = myCards().length;
        const al = albums().filter(a => a.done).length;
        const s = series();
        const earned = 1 + Math.floor(cards / 10) + al * 2 + s.coops.length * 2;
        const spent = s.unlocked.length;
        return { earned, spent, left: Math.max(0, earned - spent), cards, albums: al, coops: s.coops.length, toNext: 10 - (cards % 10) };
    }

    function spendTicket(epId) {
        const s = series();
        if (s.unlocked.includes(epId)) return true;
        if (tickets().left < 1) return false;
        s.unlocked.push(epId);
        saveSeries(s);
        return true;
    }

    function markEpisode(epId, hearts) {
        const s = series();
        if (!s.done[epId] || s.done[epId] < hearts) s.done[epId] = hearts;
        saveSeries(s);
    }

    // совместная цель выполнена: +2 билета (один раз на цель)
    function rewardCoop(id) {
        const s = series();
        if (s.coops.includes(id)) return false;
        s.coops.push(id);
        saveSeries(s);
        return true;
    }

    // ---------- подарки (копии из дуэлей) ----------
    function addGift(wordId, fromName) {
        const w = findWordById(wordId);
        if (!w) return false;
        const g = gifts();
        g.ids[wordId] = { from: String(fromName || '').slice(0, 24), at: Date.now() };
        writeJSON(GIFT_KEY, g);
        // слово сразу в «В изучении»: так оно окажется в большой тренировке
        try {
            const v = JSON.parse(localStorage.getItem('vm_study_list') || 'null');
            const ids = v && Array.isArray(v.ids) ? v.ids : [];
            if (!owned(w) && !ids.includes(wordId)) {
                ids.push(wordId);
                localStorage.setItem('vm_study_list', JSON.stringify({ ids, at: Date.now() }));
            }
        } catch (e) { /* ignore */ }
        if (window.Study && Study.renderBar) Study.renderBar();
        return true;
    }

    // для профиля друзей: самые редкие карточки (по ним выбирают приз в дуэли)
    function shareList(max) {
        return myCards().sort((a, b) => R_ORDER.indexOf(rarity(a)) - R_ORDER.indexOf(rarity(b))).slice(0, max || 300).map(w => w.id);
    }

    // ---------- отрисовка ----------
    function cardHtml(w, opts) {
        opts = opts || {};
        const r = rarity(w);
        const have = owned(w);
        const gift = gifts().ids[w.id];
        if (!have && !gift && !opts.reveal) {
            return `<div class="cc-card cc-locked r-${r}" title="${RARITY[r].name}: выучите слово до «Хорошо знаю»">
                <span class="cc-q">?</span><span class="cc-lv">${esc(w.level)}</span></div>`;
        }
        const gold = w.status >= 3;
        return `<button class="cc-card r-${r}${gold ? ' gold' : ''}${!have && gift ? ' cc-gift' : ''}${opts.pick ? ' cc-pick' : ''}" data-cc="${opts.pick ? 'pick' : 'card'}" data-id="${esc(w.id)}"
            title="${RARITY[r].name}${gold ? ', золотая' : ''}${!have && gift ? ` — копия от ${esc(gift.from || 'друга')}` : ''}">
            <span class="cc-top"><span class="cc-lv">${esc(w.level)}</span><span class="cc-r">${RARITY[r].icon}</span></span>
            <span class="cc-word">${esc(w.word)}</span>
            <span class="cc-tr">${esc(w.translation)}</span>
            ${!have && gift ? '<span class="cc-gift-tag">🎁 копия</span>' : gold ? '<span class="cc-gift-tag">✨ золотая</span>' : ''}
        </button>`;
    }

    function headHtml() {
        const tk = tickets();
        const cards = myCards();
        const total = (typeof words !== 'undefined' ? words : []).filter(collectable).length;
        const counts = {};
        cards.forEach(w => { const r = rarity(w); counts[r] = (counts[r] || 0) + 1; });
        return `<div class="cc-head">
            <h2>🃏 Коллекция</h2>
            <div class="cc-tabs">
                <button class="${ui.view === 'cards' ? 'active' : ''}" data-cc="view" data-v="cards">🃏 Карточки</button>
                <button class="${ui.view === 'series' ? 'active' : ''}" data-cc="view" data-v="series">📖 Сериал</button>
            </div>
            <div class="cc-tickets" title="Билеты открывают новые серии">
                <b>🎫 ${tk.left}</b><span>${tk.left === 1 ? 'билет' : tk.left >= 2 && tk.left <= 4 ? 'билета' : 'билетов'}</span>
            </div>
        </div>
        <div class="cc-summary">
            <div class="cc-big"><b>${cards.length}</b><span>из ${total} карточек</span></div>
            <div class="cc-chips">${R_ORDER.map(r => `<span class="cc-chip r-${r}">${RARITY[r].icon} ${counts[r] || 0}</span>`).join('')}</div>
            <p class="hint">Карточка появляется, когда слово доходит до «Хорошо знаю», и становится золотой на «Выучил полностью». До следующего 🎫 билета: ${tk.toNext} ${tk.toNext === 1 ? 'карточка' : tk.toNext < 5 ? 'карточки' : 'карточек'}.</p>
        </div>`;
    }

    function cardsView() {
        if (ui.album) return albumView(ui.album);
        // альбомы: сначала собранные и начатые; по умолчанию видно 8
        const allAl = albums().sort((x, y) => (y.done - x.done) || (y.have / (y.total || 1)) - (x.have / (x.total || 1)));
        const al = ui.allAlbums ? allAl : allAl.slice(0, 8);
        const filt = R_ORDER.includes(ui.rarity) ? ui.rarity : 'all';
        const g = gifts().ids;
        let list = (typeof words !== 'undefined' ? words : []).filter(w => owned(w) || (g[w.id] && collectable(w)));
        if (filt !== 'all') list = list.filter(w => rarity(w) === filt);
        list.sort((a, b) => R_ORDER.indexOf(rarity(a)) - R_ORDER.indexOf(rarity(b)) || (b.status - a.status) || a.word.localeCompare(b.word));
        const rest = list.length - ui.shown;
        return `<h3 class="cc-h">📚 Альбомы тем <span class="hint">собрал тему целиком — +2 🎫</span></h3>
            <div class="cc-albums">${al.map(a => `<button class="cc-album${a.done ? ' done' : ''}" data-cc="album" data-id="${esc(a.t.id)}">
                <span class="cc-album-ico">${a.t.icon}</span><b>${esc(a.t.title)}</b>
                <span class="topic-bar"><span style="width:${a.total ? Math.round(a.have / a.total * 100) : 0}%"></span></span>
                <span class="set-word-meta">${a.have} / ${a.total}${a.done ? ' · 🏅 собран' : ''}</span></button>`).join('')}</div>
            ${allAl.length > 8 ? `<button class="btn-secondary cc-more" data-cc="albums">${ui.allAlbums ? '⬆️ Свернуть альбомы' : `⬇️ Все альбомы (${allAl.length})`}</button>` : ''}
            <h3 class="cc-h">🃏 Мои карточки</h3>
            <div class="cc-filter">${['all'].concat(R_ORDER).map(r => `<button class="${filt === r ? 'active' : ''}" data-cc="rarity" data-r="${r}">${r === 'all' ? 'Все' : RARITY[r].icon + ' ' + RARITY[r].name}</button>`).join('')}</div>
            ${list.length ? `<div class="cc-grid">${list.slice(0, ui.shown).map(w => cardHtml(w)).join('')}</div>` :
                `<p class="hint cc-empty">${filt === 'all' ? 'Карточек пока нет. Учите слова в тренировках: как только слово дойдёт до «Хорошо знаю», здесь появится карточка.' : 'Карточек такой редкости пока нет.'}</p>`}
            ${rest > 0 ? `<button class="btn-secondary cc-more" data-cc="more">⬇️ Показать ещё ${Math.min(rest, PAGE)} (осталось ${rest})</button>` : ''}`;
    }

    function albumView(id) {
        const a = albums().find(x => x.t.id === id);
        if (!a) { ui.album = ''; return cardsView(); }
        const list = a.list.slice().sort((x, y) => (owned(y) - owned(x)) || R_ORDER.indexOf(rarity(x)) - R_ORDER.indexOf(rarity(y)));
        return `<button class="btn-secondary topics-back" data-cc="back">← Все альбомы</button>
            <div class="cc-album-head${a.done ? ' done' : ''}"><span class="cc-album-ico">${a.t.icon}</span>
                <div><h3>${esc(a.t.title)}</h3><span class="set-word-meta">${a.have} из ${a.total} карточек${a.done ? ' · 🏅 альбом собран, +2 🎫' : ''}</span></div>
                <button class="btn-primary" data-topic-home="${esc(a.t.id)}">🎯 Учить недостающие</button></div>
            <div class="cc-grid">${list.map(w => cardHtml(w)).join('')}</div>`;
    }

    function render() {
        const el = document.getElementById('collection-root');
        if (!el) return;
        if (window.Series && Series.isPlaying() && document.getElementById('ser-arena')) return;   // идёт серия: не сбрасываем
        const body = ui.view === 'series' ? (window.Series ? Series.html() : '<p class="hint">Сериал загружается…</p>') : cardsView();
        el.innerHTML = headHtml() + `<div class="cc-body">${body}</div>`;
    }

    // ---------- карточка крупно ----------
    function openCard(id) {
        const w = findWordById(id);
        if (!w) return;
        const r = rarity(w);
        const g = gifts().ids[id];
        const box = document.createElement('div');
        box.className = 'modal';
        box.id = 'cc-modal';
        const ex = (typeof getExamplesList === 'function' ? getExamplesList(w) : [])[0];
        box.innerHTML = `<div class="modal-content cc-zoom-wrap" style="max-width: 360px;">
            <div class="cc-card cc-zoom r-${r}${w.status >= 3 ? ' gold' : ''}${!owned(w) ? ' cc-gift' : ''}">
                <span class="cc-top"><span class="cc-lv">${esc(w.level)}</span><span class="cc-r">${RARITY[r].icon} ${RARITY[r].name}</span></span>
                <span class="cc-word">${esc(w.word)}</span>
                <span class="transcription">${esc(w.transcription || '')}</span>
                <span class="cc-tr">${esc(w.translation)}</span>
                ${ex ? `<span class="cc-ex">“${esc(ex.en)}”${ex.ru ? `<br><small>${esc(ex.ru)}</small>` : ''}</span>` : ''}
            </div>
            ${!owned(w) && g ? `<p class="hint">🎁 Копия от ${esc(g.from || 'друга')}. Слово добавлено в «В изучении»: доведите его до «Хорошо знаю», и карточка станет вашей.</p>` : ''}
            ${owned(w) && w.status < 3 ? '<p class="hint">Доведите слово до «Выучил полностью», и карточка станет золотой ✨</p>' : ''}
            <div class="reset-actions"><button class="btn-secondary" data-speak="${esc(w.word)}">🔊 Послушать</button><button class="btn-primary" data-ccm="close">Закрыть</button></div>
        </div>`;
        document.body.appendChild(box);
        box.addEventListener('click', e => { if (e.target === box || e.target.closest('[data-ccm="close"]')) box.remove(); });
        if (typeof speakText === 'function') speakText(w.word);
    }

    // ---------- приз за дуэль: выбрать копию карточки соперника ----------
    // candIds — карточки соперника из его профиля; onPicked(wordId) вызывается после выбора
    function openPrize(candIds, loserName, onPicked) {
        const mine = new Set(myCards().map(w => w.id));
        const g = gifts().ids;
        let cands = (candIds || []).map(findWordById).filter(w => collectable(w) && !mine.has(w.id) && !g[w.id]);
        cands = shuffleCopy(cands).sort((a, b) => R_ORDER.indexOf(rarity(a)) - R_ORDER.indexOf(rarity(b))).slice(0, 6);
        const box = document.createElement('div');
        box.className = 'modal';
        box.id = 'cc-prize';
        box.innerHTML = `<div class="modal-content" style="max-width: 560px;">
            <h3>🎁 Приз за победу</h3>
            ${cands.length ? `<p>Выберите карточку из коллекции соперника (${esc(loserName || 'друг')}). У него она останется, а вам достанется копия. Слово попадёт в «В изучении»: выучите его, и карточка станет вашей.</p>
                <div class="cc-grid cc-prize-grid">${cands.map(w => cardHtml(w, { reveal: true, pick: true })).join('')}</div>`
                : `<p>У соперника пока нет карточек, которых нет у вас. Приз — ваша победа 🏆</p>`}
            <div class="reset-actions"><button class="btn-secondary" data-ccp="close">${cands.length ? 'Позже' : 'Закрыть'}</button></div>
        </div>`;
        document.body.appendChild(box);
        box.addEventListener('click', e => {
            if (e.target === box || e.target.closest('[data-ccp="close"]')) return box.remove();
            const p = e.target.closest('[data-cc="pick"]');
            if (!p) return;
            const id = p.dataset.id;
            addGift(id, loserName);
            box.remove();
            const w = findWordById(id);
            showToast(`🎁 Карточка «${w ? w.word : ''}» ваша (копия). Слово добавлено в «В изучении».`, 'success');
            if (onPicked) onPicked(id);
            render();
        });
        return cands.length;
    }

    function shuffleCopy(a) { return typeof shuffle === 'function' ? shuffle(a.slice()) : a.slice(); }

    // ---------- события ----------
    document.addEventListener('click', e => {
        const root = document.getElementById('collection-root');
        const b = e.target.closest('[data-cc]');
        if (!b || !root || !root.contains(b)) return;
        const a = b.dataset.cc;
        if (a === 'view') { ui.view = b.dataset.v; ui.album = ''; render(); }
        else if (a === 'album') { ui.album = b.dataset.id; render(); window.scrollTo(0, 0); }
        else if (a === 'back') { ui.album = ''; render(); }
        else if (a === 'rarity') { ui.rarity = b.dataset.r; ui.shown = PAGE; render(); }
        else if (a === 'more') { ui.shown += PAGE; render(); }
        else if (a === 'albums') { ui.allAlbums = !ui.allAlbums; render(); }
        else if (a === 'card') openCard(b.dataset.id);
        // «Учить недостающие» открывает тему во вкладке «Темы» (data-topic-home, обработчик в topics.js)
    });

    window.Collection = {
        render, rarity, owned, myCards, albums, tickets, spendTicket, markEpisode, rewardCoop, series,
        addGift, gifts, shareList, openPrize, RARITY,
        showSeries() { ui.view = 'series'; ui.album = ''; }
    };
})();
