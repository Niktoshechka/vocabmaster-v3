// achievements.js — награды (VocabMaster)
// Медали с картинками (SVG), уровни редкости (бронза, серебро, золото, эпик, легенда), серия верных ответов подряд,
// праздничное окно с конфетти и фанфарами при получении. Всё считается из данных приложения, внешних файлов нет.
// Грамматика: метрики из GrammarUI.stats() (vm_grammar), проверка после каждой тренировки.
// localStorage: vm_achv = { u: { id: время получения }, s: { combo, comboBest, reviews, reviewWords, perfect, night, early }, seen: { id: 1 } }
// API: Achv.answer(result), Achv.onReview(info), Achv.schedule(), Achv.render(), Achv.list().
(function () {
    'use strict';

    const KEY = 'vm_achv';
    const TIERS = {
        bronze: { name: 'Бронза', stops: ['#f6c79c', '#cd7f32', '#8a4f1d'], ring: '#7c4a1e', fan: 'fan_bronze', ms: 4200 },
        silver: { name: 'Серебро', stops: ['#f1f5f9', '#b6c0cf', '#6b7a90'], ring: '#5b6b82', fan: 'fan_silver', ms: 4500 },
        gold: { name: 'Золото', stops: ['#fff3b0', '#fbbf24', '#b45309'], ring: '#92400e', fan: 'fan_gold', ms: 5200 },
        epic: { name: 'Эпик', stops: ['#ddd6fe', '#8b5cf6', '#4c1d95'], ring: '#3b0764', fan: 'fan_epic', ms: 6000 },
        legend: { name: 'Легенда', stops: ['#fecaca', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7'], ring: '#1e1b4b', fan: 'fan_legend', ms: 7500 }
    };
    const TIER_ORDER = ['bronze', 'silver', 'gold', 'epic', 'legend'];
    const CATS = [
        ['words', '📚 Слова'], ['streak', '🔥 Серии дней'], ['combo', '⚡ Ответы подряд'], ['review', '🔁 Повторения'],
        ['dialogs', '💬 Диалоги'], ['grammar', '📐 Грамматика'], ['time', '⏱ Время'], ['level', '🎓 Уровень'], ['misc', '✨ Особые']
    ];

    // id, категория, редкость, значок, название, описание, метрика, цель
    const D = (id, cat, tier, icon, title, desc, metric, goal) => ({ id, cat, tier, icon, title, desc, metric, goal });
    const DEFS = [
        D('w1', 'words', 'bronze', '🌱', 'Первый росток', 'Выучить первое слово («Хорошо знаю»)', 'learned', 1),
        D('w10', 'words', 'bronze', '📗', 'Десяточка', 'Выучить 10 слов', 'learned', 10),
        D('w50', 'words', 'silver', '📘', 'Полсотни', 'Выучить 50 слов', 'learned', 50),
        D('w100', 'words', 'silver', '💯', 'Сотня', 'Выучить 100 слов', 'learned', 100),
        D('w250', 'words', 'gold', '📚', 'Книжный червь', 'Выучить 250 слов', 'learned', 250),
        D('w500', 'words', 'gold', '🧠', 'Полтысячи', 'Выучить 500 слов', 'learned', 500),
        D('w1000', 'words', 'epic', '🏛️', 'Тысяча слов', 'Выучить 1000 слов', 'learned', 1000),
        D('w2500', 'words', 'legend', '👑', 'Словарный король', 'Выучить 2500 слов', 'learned', 2500),
        D('m10', 'words', 'silver', '💎', 'Намертво', 'Довести 10 слов до «Выучил полностью»', 'mastered', 10),
        D('m100', 'words', 'epic', '🔮', 'Железная память', 'Довести 100 слов до «Выучил полностью»', 'mastered', 100),

        D('s3', 'streak', 'bronze', '🔥', 'Разогрев', 'Цель дня 3 дня подряд', 'streakBest', 3),
        D('s7', 'streak', 'silver', '📅', 'Неделя без пропусков', 'Цель дня 7 дней подряд', 'streakBest', 7),
        D('s14', 'streak', 'gold', '🌟', 'Две недели', 'Цель дня 14 дней подряд', 'streakBest', 14),
        D('s30', 'streak', 'epic', '🚀', 'Месяц силы', 'Цель дня 30 дней подряд', 'streakBest', 30),
        D('s100', 'streak', 'legend', '🌋', 'Сто дней', 'Цель дня 100 дней подряд', 'streakBest', 100),
        D('g1', 'streak', 'bronze', '🎯', 'В яблочко', 'Выполнить цель дня в первый раз', 'goalDays', 1),
        D('g20', 'streak', 'gold', '🏹', 'Меткий стрелок', 'Выполнить цель дня 20 раз', 'goalDays', 20),

        D('c5', 'combo', 'bronze', '⚡', 'Пятёрка', '5 верных ответов подряд', 'comboBest', 5),
        D('c10', 'combo', 'bronze', '🎲', 'Десять из десяти', '10 верных ответов подряд', 'comboBest', 10),
        D('c25', 'combo', 'silver', '🎳', 'Без осечек', '25 верных ответов подряд', 'comboBest', 25),
        D('c50', 'combo', 'gold', '🏅', 'Полсотни без ошибок', '50 верных ответов подряд', 'comboBest', 50),
        D('c100', 'combo', 'epic', '🛡️', 'Неуязвимый', '100 верных ответов подряд', 'comboBest', 100),
        D('c250', 'combo', 'legend', '☄️', 'Машина', '250 верных ответов подряд', 'comboBest', 250),

        D('r1', 'review', 'bronze', '🔁', 'Круг первый', 'Пройти первое «Повторение дня»', 'reviews', 1),
        D('r10', 'review', 'silver', '♻️', 'Привычка', 'Пройти «Повторение дня» 10 раз', 'reviews', 10),
        D('r50', 'review', 'gold', '🧲', 'Ничего не забыть', 'Пройти «Повторение дня» 50 раз', 'reviews', 50),
        D('rp', 'review', 'silver', '✨', 'Чистая работа', 'Повторение из 8+ слов без единой ошибки', 'perfect', 1),
        D('rp5', 'review', 'epic', '💫', 'Безупречно', '5 повторений без единой ошибки', 'perfect', 5),
        D('rw200', 'review', 'gold', '🔄', 'Двести повторов', 'Повторить 200 слов в «Повторении дня»', 'reviewWords', 200),

        D('d1', 'dialogs', 'bronze', '💬', 'Первый разговор', 'Пройти первый диалог', 'dialogsDone', 1),
        D('d10', 'dialogs', 'silver', '🗣️', 'Болтун', 'Пройти 10 диалогов', 'dialogsDone', 10),
        D('d30', 'dialogs', 'gold', '🎭', 'Душа компании', 'Пройти 30 диалогов', 'dialogsDone', 30),
        D('d3h', 'dialogs', 'silver', '❤️', 'Три сердечка', 'Получить 3 сердечка в 5 диалогах', 'dialogs3', 5),
        D('dh1', 'dialogs', 'gold', '🤝', 'Знакомство', 'Пройти все диалоги одного героя', 'heroesDone', 1),
        D('dh3', 'dialogs', 'epic', '🌍', 'Друзья по миру', 'Пройти все диалоги трёх героев', 'heroesDone', 3),
        D('dall', 'dialogs', 'legend', '🏆', 'Мастер диалогов', 'Пройти все диалоги', 'dialogsAll', 1),

        D('gr1', 'grammar', 'bronze', '📐', 'Первое правило', 'Пройти первую тему по грамматике', 'grPassed', 1),
        D('grp1', 'grammar', 'bronze', '✅', 'Ни одной ошибки', 'Пройти тему по грамматике на 100%', 'grPerfect', 1),
        D('gr10', 'grammar', 'silver', '📏', 'Десять правил', 'Пройти 10 тем по грамматике', 'grPassed', 10),
        D('grch1', 'grammar', 'silver', '📖', 'Глава позади', 'Освоить целую главу грамматики (все темы на 80%+)', 'grChapters', 1),
        D('gr32', 'grammar', 'gold', '📒', 'Половина пути', 'Пройти 32 темы по грамматике', 'grPassed', 32),
        D('grg20', 'grammar', 'gold', '🥇', 'Отличник', '20 тем по грамматике на 90% и выше', 'grGood', 20),
        D('grall', 'grammar', 'epic', '🧩', 'Вся грамматика', 'Пройти все темы по грамматике', 'grAll', 1),
        D('grchall', 'grammar', 'legend', '📜', 'От корки до корки', 'Освоить все главы грамматики', 'grChAll', 1),

        D('t60', 'time', 'bronze', '⏱️', 'Первый час', 'Позаниматься 60 минут', 'minutes', 60),
        D('t300', 'time', 'silver', '⌛', 'Пять часов', 'Позаниматься 300 минут', 'minutes', 300),
        D('t1000', 'time', 'gold', '🕰️', 'Тысяча минут', 'Позаниматься 1000 минут', 'minutes', 1000),

        D('l1', 'level', 'bronze', '🧭', 'Знаю, где я', 'Определить свой уровень тестом', 'placement', 1),
        D('lx', 'level', 'gold', '🎓', 'Сдал экзамен', 'Сдать экзамен на следующий уровень', 'exams', 1),
        D('lb1', 'level', 'silver', '🪜', 'Уровень B1', 'Достичь уровня B1', 'levelIdx', 2),
        D('lb2', 'level', 'gold', '🪜', 'Уровень B2', 'Достичь уровня B2', 'levelIdx', 3),
        D('lc1', 'level', 'epic', '🪜', 'Уровень C1', 'Достичь уровня C1', 'levelIdx', 4),
        D('lc2', 'level', 'legend', '🪜', 'Уровень C2', 'Достичь уровня C2', 'levelIdx', 5),

        D('v10', 'misc', 'bronze', '⚙️', 'Механик', 'Выучить 10 неправильных глаголов', 'verbs', 10),
        D('v50', 'misc', 'gold', '🔧', 'Мастер глаголов', 'Выучить 50 неправильных глаголов', 'verbs', 50),
        D('owl', 'misc', 'bronze', '🦉', 'Ночная сова', 'Ответить верно ночью (с 23:00 до 4:00)', 'night', 1),
        D('bird', 'misc', 'bronze', '🐦', 'Ранняя пташка', 'Ответить верно утром (с 5:00 до 7:00)', 'early', 1)
    ];

    // ---------- хранение ----------
    let state = null;
    let fresh = false;
    function load() {
        const v = readStored(KEY);
        fresh = !v;
        state = { u: {}, s: {}, seen: {} };
        if (v && typeof v === 'object') {
            if (v.u && typeof v.u === 'object') state.u = v.u;
            if (v.s && typeof v.s === 'object') state.s = v.s;
            if (v.seen && typeof v.seen === 'object') state.seen = v.seen;
        }
        state.s.combo = 0;   // серия «подряд» считается внутри одного захода
    }
    function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); } catch (e) { /* ignore */ } }
    const S = k => Number(state.s[k]) || 0;

    // ---------- метрики ----------
    function metrics() {
        const all = typeof allWords === 'function' ? allWords() : [];
        let learned = 0, mastered = 0;
        for (const w of all) { if (w.status >= 2) learned++; if (w.status >= 3) mastered++; }
        const d = window.Daily ? Daily.info() : { best: 0 };
        const rawDaily = readStored('vm_daily') || {};
        const days = rawDaily.days || {};
        let goalDays = 0, sec = 0;
        Object.keys(days).forEach(k => { if (days[k].met) goalDays++; sec += Number(days[k].sec) || 0; });
        const prog = readStored('vm_dialogs') || {};
        const sc = window.DialogsUI ? DialogsUI.allScenes() : [];
        const dStats = window.DialogsUI ? DialogsUI.stats() : [];
        const lvl = typeof getUserLevelInfo === 'function' ? getUserLevelInfo() : null;
        const hist = readStored('vm_level_history');
        const histArr = Array.isArray(hist) ? hist : [];
        const done = Object.keys(prog).length;
        const gr = window.GrammarUI && GrammarUI.stats ? GrammarUI.stats() : null;
        return {
            grPassed: gr ? gr.passed : 0, grPerfect: gr ? gr.perfect : 0, grGood: gr ? gr.good : 0, grChapters: gr ? gr.chaptersDone : 0,
            grAll: gr && gr.total && gr.passed >= gr.total ? 1 : 0,
            grChAll: gr && gr.chapters.length && gr.chaptersDone >= gr.chapters.length ? 1 : 0,
            learned, mastered,
            streakBest: d.best || 0, goalDays, minutes: Math.floor(sec / 60),
            comboBest: S('comboBest'), reviews: S('reviews'), reviewWords: S('reviewWords'), perfect: S('perfect'),
            dialogsDone: done,
            dialogs3: Object.values(prog).filter(v => v === 3).length,
            heroesDone: dStats.filter(r => r.scenes && r.done === r.scenes).length,
            dialogsAll: sc.length && done >= sc.length ? 1 : 0,
            placement: histArr.some(h => h && h.type === 'placement') || (lvl && lvl.confirmed) ? 1 : 0,
            exams: histArr.filter(h => h && h.type === 'exam').length,
            levelIdx: lvl ? LEVELS.indexOf(lvl.level) : -1,
            verbs: typeof irregularVerbs !== 'undefined' ? irregularVerbs.filter(v => v.status >= 1).length : 0,
            night: S('night'), early: S('early')
        };
    }

    // ---------- медаль (SVG) ----------
    let uid = 0;
    function medal(a, locked) {
        const t = TIERS[a.tier];
        const id = `m${++uid}`;
        const n = t.stops.length;
        const stops = t.stops.map((c, i) => `<stop offset="${Math.round(i / (n - 1) * 100)}%" stop-color="${c}"/>`).join('');
        const star = (a.tier === 'gold' || a.tier === 'epic' || a.tier === 'legend')
            ? `<path class="achv-spark" d="M82 38 l2.4 6.2 6.2 2.4 -6.2 2.4 -2.4 6.2 -2.4 -6.2 -6.2 -2.4 6.2 -2.4z" fill="#fff"/>` : '';
        return `<svg class="achv-medal tier-${a.tier}${locked ? ' locked' : ''}" viewBox="0 0 100 120" aria-hidden="true">
            <defs><linearGradient id="${id}g" x1="0" y1="0" x2="1" y2="1">${stops}</linearGradient>
            <radialGradient id="${id}s" cx="30%" cy="25%" r="60%"><stop offset="0%" stop-color="#fff" stop-opacity=".75"/><stop offset="100%" stop-color="#fff" stop-opacity="0"/></radialGradient></defs>
            <path d="M28 2 L50 52 L36 58 L14 12z" fill="${locked ? '#94a3b8' : '#ef4444'}"/>
            <path d="M72 2 L50 52 L64 58 L86 12z" fill="${locked ? '#7c8aa0' : '#dc2626'}"/>
            <circle cx="50" cy="74" r="36" fill="url(#${id}g)" stroke="${t.ring}" stroke-width="4"/>
            <circle cx="50" cy="74" r="28" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="2" stroke-dasharray="3 3"/>
            <circle cx="50" cy="74" r="36" fill="url(#${id}s)"/>
            <text x="50" y="85" text-anchor="middle" font-size="30" class="achv-glyph">${locked ? '🔒' : a.icon}</text>
            ${locked ? '' : star}</svg>`;
    }

    // ---------- праздничное окно ----------
    let layer = null;
    const queue = [];
    let showing = false;
    const reduced = () => window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

    function ensureLayer() {
        if (layer) return layer;
        layer = document.createElement('div');
        layer.id = 'achv-layer';
        layer.setAttribute('aria-live', 'polite');
        document.body.appendChild(layer);
        return layer;
    }

    function confetti(host, tier) {
        if (reduced()) return;
        const colors = tier === 'legend' ? ['#ef4444', '#f59e0b', '#22c55e', '#3b82f6', '#a855f7', '#ec4899'] : TIERS[tier].stops.concat(['#ffffff']);
        const count = { bronze: 18, silver: 26, gold: 40, epic: 54, legend: 80 }[tier];
        let html = '';
        for (let i = 0; i < count; i++) {
            const x = Math.round(Math.random() * 100), dx = Math.round(Math.random() * 120 - 60);
            const d = (1.6 + Math.random() * 1.8).toFixed(2), delay = (Math.random() * 0.5).toFixed(2);
            const rot = Math.round(Math.random() * 720 - 360), c = colors[i % colors.length];
            html += `<i style="left:${x}%;--dx:${dx}px;--rot:${rot}deg;--d:${d}s;--delay:${delay}s;background:${c}"></i>`;
        }
        host.innerHTML = html;
    }

    function celebrate(a, replay) {
        queue.push({ a, replay });
        if (!showing) next();
    }

    function next() {
        const item = queue.shift();
        if (!item) { showing = false; return; }
        showing = true;
        const a = item.a, t = TIERS[a.tier];
        const pop = document.createElement('div');
        pop.className = `achv-pop tier-${a.tier}`;
        pop.setAttribute('role', 'status');
        pop.innerHTML = `<div class="achv-confetti"></div>
            <div class="achv-pop-medal">${medal(a, false)}</div>
            <div class="achv-pop-text"><small>${item.replay ? 'Награда' : 'Новая награда'} · ${t.name}</small><b>${esc(a.title)}</b><span>${esc(a.desc)}</span></div>`;
        ensureLayer().appendChild(pop);
        confetti(pop.querySelector('.achv-confetti'), a.tier);
        if (window.Sound) { Sound.play(t.fan); Sound.vibrate([60, 40, 60, 40, 120]); }
        let closed = false;
        const close = () => {
            if (closed) return;
            closed = true;
            pop.classList.add('leaving');
            setTimeout(() => { pop.remove(); next(); }, 350);
        };
        pop.addEventListener('click', close);
        setTimeout(close, t.ms);
    }

    // ---------- серия верных ответов ----------
    let hud = null;
    function showCombo(n) {
        if (!hud) {
            hud = document.createElement('div');
            hud.id = 'combo-hud';
            hud.setAttribute('aria-hidden', 'true');
            document.body.appendChild(hud);
        }
        if (n < 3) { hud.classList.remove('on'); return; }
        hud.textContent = `🔥 ×${n}`;
        hud.className = 'on' + (n >= 50 ? ' hot3' : n >= 20 ? ' hot2' : n >= 10 ? ' hot1' : '');
        void hud.offsetWidth;
        hud.classList.add('bump');
    }

    function answer(res) {
        if (!state) load();
        if (res === 'hint') return;
        if (res === 'correct') {
            state.s.combo = S('combo') + 1;
            if (state.s.combo > S('comboBest')) state.s.comboBest = state.s.combo;
            const h = new Date().getHours();
            if (h >= 23 || h < 4) state.s.night = S('night') + 1;
            if (h >= 5 && h < 7) state.s.early = S('early') + 1;
            if ([10, 25, 50, 100, 250].includes(state.s.combo) && window.Sound) setTimeout(() => Sound.play('sparkle'), 250);
        } else {
            state.s.combo = 0;
        }
        showCombo(S('combo'));
        save();
        schedule();
    }

    function onReview(r) {
        if (!state) load();
        state.s.reviews = S('reviews') + 1;
        state.s.reviewWords = S('reviewWords') + (r.total || 0);
        if (r.perfect) state.s.perfect = S('perfect') + 1;
        save();
        schedule();
    }

    // ---------- проверка и получение ----------
    let timer = null;
    function schedule() {
        clearTimeout(timer);
        timer = setTimeout(() => check(false), 400);
    }

    function check(silent) {
        if (!state) load();
        const m = metrics();
        const got = [];
        DEFS.forEach(a => {
            if (!state.u[a.id] && (m[a.metric] || 0) >= a.goal) { state.u[a.id] = Date.now(); got.push(a); }
        });
        if (!got.length) return;
        if (silent || fresh) got.forEach(a => { state.seen[a.id] = 1; });
        fresh = false;
        save();
        updateNav();
        if (!silent) {
            got.sort((x, y) => TIER_ORDER.indexOf(x.tier) - TIER_ORDER.indexOf(y.tier));
            got.slice(-3).forEach(a => celebrate(a));
            if (got.length > 3 && typeof showToast === 'function') showToast(`🏆 И ещё наград: ${got.length - 3}. Смотрите вкладку «Награды»`, 'success');
        }
        const tab = document.getElementById('tab-achv');
        if (tab && tab.classList.contains('active')) render();
    }

    function updateNav() {
        const btn = document.querySelector('.nav-btn[data-tab="achv"]');
        if (!btn || !state) return;
        const n = Object.keys(state.u).filter(id => !state.seen[id]).length;
        let dot = btn.querySelector('.nav-dot');
        if (n && !dot) { dot = document.createElement('span'); dot.className = 'nav-dot'; btn.appendChild(dot); }
        if (dot) { if (n) dot.textContent = String(n); else dot.remove(); }
    }

    // ---------- страница «Награды» ----------
    let filter = 'all';
    const RANKS = [[0, 'Новичок'], [5, 'Ученик'], [12, 'Знаток'], [22, 'Мастер'], [34, 'Эксперт'], [DEFS.length, 'Легенда']];
    function rankOf(n) {
        let r = RANKS[0][1];
        RANKS.forEach(([min, name]) => { if (n >= min && n < DEFS.length) r = name; });
        return n >= DEFS.length ? 'Легенда' : r;
    }

    function ringSvg(done, total) {
        const r = 52, c = 2 * Math.PI * r, off = c * (1 - (total ? done / total : 0));
        return `<svg viewBox="0 0 120 120" width="130" height="130" aria-hidden="true">
            <circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--border)" stroke-width="10"/>
            <circle cx="60" cy="60" r="${r}" fill="none" stroke="#f59e0b" stroke-width="10" stroke-linecap="round" stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 60 60)"/>
            <text x="60" y="58" text-anchor="middle" font-size="26" font-weight="800" fill="currentColor">${done}</text>
            <text x="60" y="78" text-anchor="middle" font-size="13" fill="currentColor" opacity=".7">из ${total}</text></svg>`;
    }

    function cardHtml(a, m, isNew) {
        const got = state.u[a.id];
        const cur = Math.min(m[a.metric] || 0, a.goal);
        const pct = Math.round(cur / a.goal * 100);
        const date = got ? new Date(got).toLocaleDateString('ru-RU') : '';
        return `<button class="achv-card tier-${a.tier}${got ? ' got' : ''}" data-achv="${a.id}" ${got ? '' : 'aria-label="Награда пока закрыта"'}>
            ${isNew ? '<span class="achv-new">NEW</span>' : ''}
            ${medal(a, !got)}
            <b>${got ? esc(a.title) : esc(a.title)}</b>
            <span class="achv-desc">${esc(a.desc)}</span>
            ${got ? `<span class="achv-date">✔ ${date}</span>` : `<span class="achv-prog"><span style="width:${pct}%"></span></span><span class="achv-num">${cur} / ${a.goal}</span>`}
        </button>`;
    }

    function render() {
        const root = document.getElementById('tab-achv');
        if (!root) return;
        if (!state) load();
        const m = metrics();
        const unlocked = DEFS.filter(a => state.u[a.id]);
        const newIds = new Set(unlocked.filter(a => !state.seen[a.id]).map(a => a.id));
        const nextUp = DEFS.filter(a => !state.u[a.id])
            .map(a => ({ a, p: Math.min(1, (m[a.metric] || 0) / a.goal) }))
            .sort((x, y) => y.p - x.p).slice(0, 3);
        const tierCounts = TIER_ORDER.map(t => {
            const all = DEFS.filter(a => a.tier === t);
            return `<span class="achv-chip-tier tier-${t}">${TIERS[t].name}: ${all.filter(a => state.u[a.id]).length}/${all.length}</span>`;
        }).join('');
        const chips = [['all', 'Все']].concat(CATS).map(([k, n]) => `<button class="achv-filter${filter === k ? ' active' : ''}" data-filter="${k}">${n}</button>`).join('');
        const sections = CATS.filter(([k]) => filter === 'all' || filter === k).map(([k, name]) => {
            const items = DEFS.filter(a => a.cat === k);
            const have = items.filter(a => state.u[a.id]).length;
            return `<h3 class="achv-sec">${name} <small>${have}/${items.length}</small></h3>
                <div class="achv-grid">${items.map(a => cardHtml(a, m, newIds.has(a.id))).join('')}</div>`;
        }).join('');
        root.innerHTML = `
            <div class="achv-head">
                <div class="achv-ring">${ringSvg(unlocked.length, DEFS.length)}</div>
                <div class="achv-head-info">
                    <h2>🏆 Награды</h2>
                    <p class="achv-rank">Звание: <b>${rankOf(unlocked.length)}</b></p>
                    <p class="achv-combo">⚡ Лучшая серия верных подряд: <b>${S('comboBest')}</b> · сейчас: <b>${S('combo')}</b></p>
                    <div class="achv-tiers">${tierCounts}</div>
                </div>
            </div>
            ${nextUp.length ? `<div class="achv-next"><b>Ближайшие цели</b>${nextUp.map(({ a, p }) => `<div class="achv-next-row"><span class="achv-next-ico">${a.icon}</span><span class="achv-next-t">${esc(a.title)}<small>${esc(a.desc)}</small></span><span class="achv-prog"><span style="width:${Math.round(p * 100)}%"></span></span></div>`).join('')}</div>` : ''}
            <div class="achv-filters">${chips}</div>
            ${sections}`;
        // всё, что показали, считается просмотренным
        let changed = false;
        newIds.forEach(id => { state.seen[id] = 1; changed = true; });
        if (changed) { save(); updateNav(); }
    }

    document.addEventListener('click', e => {
        const f = e.target.closest && e.target.closest('[data-filter]');
        if (f && document.getElementById('tab-achv') && document.getElementById('tab-achv').contains(f)) { filter = f.dataset.filter; render(); return; }
        const c = e.target.closest && e.target.closest('[data-achv]');
        if (c) {
            const a = DEFS.find(x => x.id === c.dataset.achv);
            if (a && state && state.u[a.id]) celebrate(a, true);
        }
    });

    load();
    // после синхронизации с облаком: перечитать данные из хранилища
    function reload() { load(); fresh = false; updateNav(); }
    window.Achv = { answer, onReview, schedule, render, reload, list: () => DEFS, check: () => check(false) };
    // первый запуск: уже заработанное открываем тихо, чтобы не устраивать салют за всё сразу
    setTimeout(() => { check(true); updateNav(); }, 800);
})();
