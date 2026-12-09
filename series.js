// series.js — «📖 Сериал» во вкладке «Коллекция»: сезоны из series_data.js, серии играются движком «Диалогов».
// Первая серия сезона бесплатна, следующие открываются по порядку за 🎫 билет (cards.js).
// Прогресс: vm_series = { unlocked: [epId], done: { epId: сердечки 1–3 }, coops: [...] } (хранит cards.js).
(function () {
    'use strict';

    let playing = null;   // { season, ep } — идёт серия

    const seasons = () => (window.SERIES || []).filter(s => s && Array.isArray(s.episodes) && s.episodes.length);
    const C = () => window.Collection;

    // state: done | open (можно играть) | buy (следующая, нужен билет) | locked (сначала пройдите прошлую)
    function epState(season, i, st) {
        const ep = season.episodes[i];
        if (st.done[ep.id]) return 'done';
        const prevDone = i === 0 || Boolean(st.done[season.episodes[i - 1].id]);
        if (!prevDone) return 'locked';
        if (i === 0 || st.unlocked.includes(ep.id)) return 'open';
        return 'buy';
    }

    function html() {
        if (playing) return `<div class="ser-play"><button class="btn-secondary" data-ser="back">← К сериалу</button>
            <div id="ser-arena" class="arena-card"></div></div>`;
        const st = C().series();
        const tk = C().tickets();
        const list = seasons();
        if (!list.length) return '<p class="hint">Сезоны скоро появятся.</p>';
        return `<div class="ser-how">🎫 <b>Как получить билеты:</b> каждые 10 карточек — 1 билет, собранный альбом — 2, совместная цель с другом — 2. Сейчас у вас: <b>${tk.left}</b>.</div>` +
            list.map(s => {
                const done = s.episodes.filter(e => st.done[e.id]).length;
                return `<div class="ser-season">
                    <div class="ser-season-head"><span class="ser-emoji">${s.emoji}</span>
                        <div><h3>${esc(s.title)}</h3><span class="set-word-meta">Сезон · ${esc(s.levels)} · пройдено ${done} из ${s.episodes.length}</span></div></div>
                    <p class="ser-desc">${esc(s.desc)}</p>
                    <div class="ser-eps">${s.episodes.map((e, i) => epRow(s, e, i, st, tk)).join('')}</div>
                </div>`;
            }).join('');
    }

    function epRow(s, e, i, st, tk) {
        const state = epState(s, i, st);
        const ch = (window.DIALOG_CHARS || {})[e.npc] || { name: '' };
        const hearts = st.done[e.id] ? '❤️'.repeat(st.done[e.id]) + '🤍'.repeat(3 - st.done[e.id]) : '';
        const btn = state === 'done' ? `<button class="btn-secondary" data-ser="play" data-s="${esc(s.id)}" data-e="${esc(e.id)}">↻ Ещё раз</button>`
            : state === 'open' ? `<button class="btn-primary" data-ser="play" data-s="${esc(s.id)}" data-e="${esc(e.id)}">▶ Смотреть</button>`
            : state === 'buy' ? `<button class="btn-primary" data-ser="buy" data-s="${esc(s.id)}" data-e="${esc(e.id)}"${tk.left < 1 ? ' disabled title="Нет билетов"' : ''}>🎫 Открыть за 1</button>`
            : '<span class="ser-lock">🔒 после прошлой серии</span>';
        return `<div class="ser-ep ser-${state}">
            <span class="ser-num">${i + 1}</span>
            <span class="ser-ico">${e.emoji || '🎬'}</span>
            <div class="ser-info"><b>${esc(e.title)}</b>
                <span class="set-word-meta">${esc(e.level)} · с героем: ${esc(ch.name)}${hearts ? ' · ' + hearts : ''}</span>
                ${state === 'done' || state === 'open' ? `<span class="ser-teaser">${esc(e.intro ? e.intro.ru : '')}</span>` : ''}</div>
            ${btn}</div>`;
    }

    function find(sid, eid) {
        const s = seasons().find(x => x.id === sid);
        const i = s ? s.episodes.findIndex(e => e.id === eid) : -1;
        return i >= 0 ? { s, i, ep: s.episodes[i] } : null;
    }

    function rerender() { if (C()) C().render(); }

    function play(sid, eid) {
        const f = find(sid, eid);
        if (!f || !window.DialogsUI) return;
        const st = C().series();
        if (!['open', 'done'].includes(epState(f.s, f.i, st))) return;
        playing = { sid, eid };
        rerender();
        const arena = document.getElementById('ser-arena');
        const next = f.s.episodes[f.i + 1];
        // вступление перед серией
        arena.innerHTML = `<div class="ser-intro">
            <span class="ser-intro-tag">${esc(f.s.title)} · серия ${f.i + 1}</span>
            <h2>${f.ep.emoji || '🎬'} ${esc(f.ep.title)}</h2>
            ${f.i > 0 ? `<p class="hint">Ранее: ${esc(f.s.episodes[f.i - 1].outro ? f.s.episodes[f.i - 1].outro.ru : '')}</p>` : ''}
            <p class="ser-intro-text">${esc(f.ep.intro ? f.ep.intro.ru : '')}</p>
            ${f.ep.intro && f.ep.intro.text ? `<p class="ser-en">${esc(f.ep.intro.text)}</p>` : ''}
            <button class="btn-primary" data-ser="go">▶ Начать серию</button></div>`;
        arena.querySelector('[data-ser="go"]').onclick = () => {
            DialogsUI.playEpisode(f.ep, arena, back, {
                exitLabel: next ? 'К сериалу: дальше серия ' + (f.i + 2) : 'К сериалу',
                outro: f.ep.outro,
                onFinish(hearts) {
                    C().markEpisode(f.ep.id, hearts);
                    if (window.Daily) Daily.add();
                    if (window.Achv) Achv.schedule();
                }
            });
        };
        const tab = document.getElementById('tab-collection');
        if (tab) tab.scrollIntoView({ block: 'start' });
    }

    function back() {
        if (window.DialogsUI && DialogsUI.stop) DialogsUI.stop();
        playing = null;
        rerender();
    }

    function buy(sid, eid) {
        const f = find(sid, eid);
        if (!f || epState(f.s, f.i, C().series()) !== 'buy') return;
        if (!C().spendTicket(eid)) { showToast('Билетов пока нет. Собирайте карточки и альбомы или выполните совместную цель с другом.', 'info'); return; }
        if (window.Sound) Sound.play('done');
        showToast(`🎫 Серия «${f.ep.title}» открыта!`, 'success');
        rerender();
    }

    document.addEventListener('click', e => {
        const b = e.target.closest('[data-ser]');
        const root = document.getElementById('collection-root');
        if (!b || !root || !root.contains(b)) return;
        const a = b.dataset.ser;
        if (a === 'play') play(b.dataset.s, b.dataset.e);
        else if (a === 'buy') buy(b.dataset.s, b.dataset.e);
        else if (a === 'back') back();
    });

    // уход с вкладки останавливает озвучку серии
    document.addEventListener('click', e => {
        const nav = e.target.closest('.nav-btn[data-tab]');
        if (nav && playing && nav.dataset.tab !== 'collection') back();
    });

    window.Series = { html, play, isPlaying: () => Boolean(playing), seasons };
})();
