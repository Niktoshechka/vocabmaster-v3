// ielts.js — вкладка «🎓 IELTS» (VocabMaster).
// Контент блоков: window.IELTS_SKILLS.<id> (ielts_w2.js — Writing Task 2, ielts_sp.js — Speaking; остальные пока «скоро»).
// Подписи экранов блока — DEFAULT_UI, блок переопределяет их полем ui. Части экзамена / типы эссе (types):
//   задание — question (текст) или card (карточка Part 2), образец — sample (абзацы) или dialog ([{ q, a }]).
// Экраны: главная (блоки навыков) → блок (подвкладки: о задании, типы эссе, фразы, band 7, ошибки, лексика) → тренажёр.
// Тренажёр: «Вставь пропуск» (варианты-ловушки из фраз с другой функцией), перевод RU→EN и EN→RU,
//   «Замени на band 7», «Что подходит для эссе», лексика по темам; смешанная тренировка по всему блоку.
// Конструктор Writing (подвкладка drill): собери предложение, сочетания слов, переделай форму, верно ли по графику — см. drillUnits.
// localStorage: vm_ielts = { s: { unitId: { best, runs, last } } } — лучший результат каждого набора в %.
// API: IeltsUI.renderTab(), IeltsUI.merge(a, b) (синхронизация), IeltsUI.KEY.
(function () {
    'use strict';

    const KEY = 'vm_ielts';
    const SESSION = 10;
    const MIX_SESSION = 15;
    const PARAS_SESSION = 15;
    // блоки навыков в порядке показа; контент подключается из отдельных файлов
    const SKILLS = [
        { id: 'w2' },
        { id: 'sp', icon: '🗣', title: 'Speaking', sub: 'Части 1–3: фразы для ответов, как выиграть время, идиомы для разговора' },
        { id: 'w1a', icon: '📈', title: 'Writing Task 1 · Academic', sub: 'Графики, таблицы, процессы и карты: тренды, сравнения, обзор' },
        { id: 'w1g', icon: '✉️', title: 'Writing Task 1 · General', sub: 'Письма: формальные, полуформальные и дружеские' },
        { id: 'rl', icon: '🎧', title: 'Reading и Listening', sub: 'Перефразы, слова-сигналы для True / False / Not Given, ловушки на слух' }
    ];
    // подписи экранов блока; блок может переопределить любые из них в своём поле ui (по умолчанию — для эссе)
    const DEFAULT_UI = {
        subs: [
            ['guide', '📋 О задании'], ['types', '🧩 Типы эссе'], ['phrases', '💬 Фразы'],
            ['upgrade', '⬆️ Band 7'], ['avoid', '⚠️ Ошибки'], ['topics', '🗂 Лексика по темам'], ['drill', '🏋️ Конструктор'], ['check', '✍️ Проверка текста']
        ],
        nextLabel: 'Дальше: типы эссе →',
        timeTitle: '⏱ Как распределить 40 минут',
        checkTitle: '✅ Проверь себя перед сдачей',
        typesLead: 'В IELTS встречается 5 типов вопросов Task 2. Тип определяет структуру эссе: сначала узнай его по формулировке задания, потом пиши по плану.',
        recognizeLabel: 'Как узнать по заданию',
        questionLabel: 'Пример задания',
        templateLabel: 'Шаблон (подставь свои мысли вместо выделенного)',
        sampleLabel: '📄 Образец эссе',
        sampleNote: 'Выделены фразы из раздела «Фразы». Образец написан для приложения и показывает структуру, а не единственно верный ответ.',
        countWords: true,
        phrasesLead: 'Фразы сгруппированы по тому, что ты хочешь сделать в эссе. Значок <span class="ie-b7">7+</span> отмечает выражения уровня band 7 и выше. Открой набор, послушай примеры и потренируйся.',
        upgradeTitle: 'Простое → band 7',
        upgradeTask: 'Замените выделенное на более академичный вариант',
        upgradeLead: 'Простые слова не ошибка, но за счёт точных и менее частых слов растёт балл за Lexical Resource. Главное — не вставлять «умное» слово туда, где оно не подходит по смыслу.',
        avoidTitle: 'Что подходит для эссе',
        avoidTask: 'Какой вариант подходит для эссе?',
        avoidLead: 'Эссе пишется в академическом стиле: без разговорных слов, сокращений и обращений к читателю. Ниже то, что чаще всего снижает балл.',
        avoidGroups: [['style', '🎩 Разговорный стиль'], ['error', '🇷🇺 Типичные ошибки русскоязычных']],
        parasTitle: 'Собери эссе',
        topicsLead: 'Темы Task 2 повторяются: образование, экология, технологии, здоровье и т. д. Устойчивые сочетания по теме делают аргументы точнее.'
    };
    const ui = sk => Object.assign({}, DEFAULT_UI, (sk && sk.ui) || {});

    const h = s => (typeof esc === 'function' ? esc(s) : String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));
    const data = id => (window.IELTS_SKILLS || {})[id];
    const skillInfo = s => Object.assign({}, s, data(s.id) || {}, { ready: Boolean(data(s.id)) });
    const shuffle = a => { const r = a.slice(); for (let i = r.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [r[i], r[j]] = [r[j], r[i]]; } return r; };
    const pick = (a, n) => shuffle(a).slice(0, n);
    const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
    const plain = s => String(s).replace(/\*/g, '');
    const keyOf = s => { const m = /\*([^*]+)\*/.exec(s); return m ? m[1] : ''; };
    const marked = s => h(s).replace(/\*([^*]+)\*/g, '<mark>$1</mark>');
    const gapped = s => h(s).replace(/\*[^*]+\*/, '<span class="ie-gap">______</span>');
    const words = s => plain(s).trim().split(/\s+/).filter(Boolean).length;
    const plural = (n, one, few, many) => { const m = n % 10, c = n % 100; return m === 1 && c !== 11 ? one : m >= 2 && m <= 4 && (c < 12 || c > 14) ? few : many; };
    const speakBtn = text => `<button class="speak-inline" data-speak="${h(plain(text))}" aria-label="Озвучить">🔊</button>`;
    // короткие строки писем (обращение, подпись) и шаблоны с «…» не озвучиваем; то же правило в D:\piper-work\export_ielts.js
    const speakable = text => !/…/.test(text) && plain(text).split(/\s+/).length > 4;
    const speakIf = text => (speakable(text) ? speakBtn(text) : '');

    // ---------- хранение ----------
    function load() {
        const v = (typeof readStored === 'function') ? readStored(KEY) : null;
        return v && typeof v === 'object' && v.s && typeof v.s === 'object' ? { s: v.s } : { s: {} };
    }
    function save(d) {
        try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { /* ignore */ }
        if (window.Account && Account.touch) Account.touch();
    }
    function merge(a, b) {
        if (!a) return b || null;
        if (!b) return a;
        const n = x => Number(x) || 0;
        const out = { s: { ...(a.s || {}) } };
        Object.keys(b.s || {}).forEach(id => {
            const x = out.s[id] || {}, y = b.s[id] || {};
            out.s[id] = { best: Math.max(n(x.best), n(y.best)), runs: Math.max(n(x.runs), n(y.runs)), last: Math.max(n(x.last), n(y.last)) };
        });
        return out;
    }
    const bestOf = (d, id) => (d.s[id] ? Number(d.s[id].best) || 0 : 0);

    // ---------- наборы для тренировки ----------
    function units(sk) {
        if (!sk) return [];
        return [
            ...(sk.sets || []).map(s => ({ id: s.id, kind: 'phrases', title: s.title, set: s })),
            ...(sk.upgrades ? [{ id: sk.id + '_upgrade', kind: 'upgrade', title: ui(sk).upgradeTitle }] : []),
            ...(sk.avoid ? [{ id: sk.id + '_avoid', kind: 'avoid', title: ui(sk).avoidTitle }] : []),
            ...(sk.topics || []).map(t => ({ id: sk.id + '_t_' + t.id, kind: 'topic', title: 'Лексика: ' + t.title, topic: t })),
            ...drillUnits(sk)
        ];
    }
    // ---------- конструктор: упражнения с проверкой по правилам (без ИИ) ----------
    // order — собрать предложение из плиток (примеры фраз; выделенная фраза — одна плитка);
    // colloc — сочетания слов: sk.colloc = [{ ex: 'There was a ___ rise.', ok: [...], bad: [...] }];
    // transform — переделать форму: sk.transform = { title, desc, toB, toA, items: [{ a, b, wa: [неверные a], wb: [неверные b], n? }] };
    // chart — «верно ли по графику»: утверждения строятся из цифр chart.rows по шаблонам chart.facts.
    const hasDrill = sk => ui(sk).subs.some(s => s[0] === 'drill');
    const chartsOf = sk => (sk.types || []).filter(t => t.chart && t.chart.facts).map(t => t.chart);
    function drillUnits(sk) {
        if (!hasDrill(sk)) return [];
        return [
            ...(orderPool(sk).length ? [{ id: sk.id + '_order', kind: 'order', title: 'Собери предложение' }] : []),
            ...(parasPool(sk).length ? [{ id: sk.id + '_paras', kind: 'paras', title: ui(sk).parasTitle }] : []),
            ...(sk.linkers ? [{ id: sk.id + '_linkers', kind: 'linkers', title: 'Чем начать предложение' }] : []),
            ...(sk.colloc ? [{ id: sk.id + '_colloc', kind: 'colloc', title: 'Сочетания слов' }] : []),
            ...(sk.transform ? [{ id: sk.id + '_transform', kind: 'transform', title: sk.transform.title }] : []),
            ...(sk.errors ? [{ id: sk.id + '_errors', kind: 'errors', title: 'Найди ошибку' }] : []),
            ...(chartsOf(sk).length ? [{ id: sk.id + '_chart', kind: 'chart', title: 'Верно ли по графику' }] : [])
        ];
    }
    // образцы для «Собери эссе / отчёт / письмо»: абзацы (строки письма) перемешиваются
    const parasPool = sk => (sk.types || []).filter(t => t.sample && t.sample.length >= 3);
    // начало абзаца для плитки: первое предложение, а если оно длинное — первые 16 слов
    const shortPara = p => {
        const s = plain(p).trim(), first = (/^.*?[.!?](\s|$)/.exec(s) || [s])[0].trim();
        const w = first.split(/\s+/);
        return w.length <= 22 ? (first.length < s.length ? first + ' …' : first) : w.slice(0, 16).join(' ') + ' …';
    };
    // «Найди ошибку»: ошибка в тексте отмечена [неверно|верно]; пустое «верно» — лишнее слово
    function parseError(s) {
        const m = /\[([^|\]]*)\|([^\]]*)\]/.exec(s);
        const tokens = s.replace(m[0], '\u0001').split(/\s+/).filter(Boolean);
        const at = tokens.findIndex(t => t.includes('\u0001'));
        const shown = tokens.map(t => t.replace('\u0001', m[1]));
        const fixed = (m[2] ? s.replace(m[0], m[2]) : s.replace(m[0] + ' ', '').replace(' ' + m[0], '')).replace(/\s+/g, ' ');
        return { tokens: shown, at, wrong: m[1], right: m[2], fixed };
    }
    // плитки: слова вокруг выделенной фразы, сама фраза — одним блоком; знак препинания сразу после фразы приклеивается к ней
    function tilesOf(ex) {
        const m = /^(.*?)\*([^*]+)\*(.*)$/.exec(ex);
        if (!m) return plain(ex).split(/\s+/).filter(Boolean);
        const sp = s => s.trim().split(/\s+/).filter(Boolean);
        const before = sp(m[1]);
        const pm = /^([,.;:!?]*)(.*)$/.exec(m[3]);
        return [...before, m[2] + pm[1], ...sp(pm[2])];
    }
    const orderPool = sk => {
        const out = [];
        (sk.sets || []).forEach(s => s.items.forEach(it => {
            if (/…/.test(it.ex)) return;
            const n = tilesOf(it.ex).length;
            if (n >= 4 && n <= 10) out.push({ set: s, it });
        }));
        return out;
    };
    // утверждения по графику: { text, truth, why, chart } — пары «верное / неверное» из одних и тех же цифр
    function chartFacts(c) {
        const f = c.facts, out = [];
        const name = r => (f.names && f.names[r] !== undefined ? f.names[r] : r);
        const fill = (tpl, o) => cap(tpl.replace(/\{(\w+)\}/g, (_, k) => o[k]));
        const cols = c.head.slice(1), rows = c.rows.map(r => r[0]);
        const v = (r, j) => Number(c.rows[r][j + 1]);
        const add = (tT, oT, tF, oF, why) => {
            out.push({ text: fill(tT, oT), truth: true, why, chart: c });
            out.push({ text: fill(tF, oF), truth: false, why, chart: c });
        };
        cols.forEach((col, j) => {
            if (f.cmp) for (let a = 0; a < rows.length; a++) for (let b = a + 1; b < rows.length; b++) {
                if (v(a, j) === v(b, j)) continue;
                const [hi, lo] = v(a, j) > v(b, j) ? [a, b] : [b, a];
                add(f.cmp, { c: col, a: name(rows[hi]), b: name(rows[lo]) }, f.cmp, { c: col, a: name(rows[lo]), b: name(rows[hi]) },
                    `${col}: ${rows[hi]} — ${v(hi, j)}, ${rows[lo]} — ${v(lo, j)}`);
            }
            if (f.top) {
                const vals = rows.map((_, r) => v(r, j)), max = Math.max(...vals);
                if (vals.filter(x => x === max).length !== 1) return;
                const top = vals.indexOf(max);
                rows.forEach((_, r) => {
                    if (r !== top) add(f.top, { c: col, a: name(rows[top]) }, f.top, { c: col, a: name(rows[r]) }, `${col}: больше всего у ${rows[top]} (${max}), у ${rows[r]} — ${v(r, j)}`);
                });
            }
        });
        rows.forEach((row, r) => {
            for (let i = 0; i < cols.length; i++) for (let j = i + 1; j < cols.length; j++) {
                if (v(r, i) === v(r, j)) continue;
                const why = `${row}: ${cols[i]} — ${v(r, i)}, ${cols[j]} — ${v(r, j)}`;
                if (f.up) {
                    const up = v(r, j) > v(r, i), o = { a: name(row), c0: cols[i], c1: cols[j] };
                    add(up ? f.up : f.down, o, up ? f.down : f.up, o, why);
                }
                if (f.cmpCol) {
                    const [hi, lo] = v(r, i) > v(r, j) ? [i, j] : [j, i];
                    add(f.cmpCol, { a: name(row), c: cols[hi], d: cols[lo] }, f.cmpCol, { a: name(row), c: cols[lo], d: cols[hi] }, why);
                }
            }
        });
        return out;
    }
    function progress(sk, d) {
        const u = units(sk);
        if (!u.length) return 0;
        return Math.round(u.reduce((s, x) => s + bestOf(d, x.id), 0) / u.length);
    }
    function unitById(sk, id) { return units(sk).find(u => u.id === id); }

    // ---------- состояние ----------
    let view = { skill: null, sub: 'guide', set: null, type: null, topic: null };
    let run = null;
    const root = () => document.getElementById('ielts-root');

    // ---------- вопросы ----------
    // { label, task, q (html), opts: [text], ans, fb (html), speak, mist (text для списка ошибок) }
    function qGap(sk, set, it) {
        // ловушки той же «формы»: с заглавной буквы (начало предложения) или со строчной
        const key = keyOf(it.ex);
        const upper = k => /^[A-Z]/.test(k);
        const start = upper(key);
        const pool = [];
        const seen = new Set([key.toLowerCase()]);
        sk.sets.forEach(s => {
            if (s.id === set.id) return;
            s.items.forEach(x => {
                const k = keyOf(x.ex);
                if (!k || upper(k) !== start || seen.has(k.toLowerCase())) return;
                seen.add(k.toLowerCase());
                pool.push(k);
            });
        });
        const opts = shuffle([key, ...pick(pool, 3)]);
        return {
            label: set.title, task: 'Вставьте подходящую фразу', q: gapped(it.ex), opts, ans: opts.indexOf(key),
            fb: `<p>${marked(it.ex)} ${speakBtn(it.ex)}</p><p class="ie-fb-ru">${h(it.p)} — ${h(it.ru)}</p>${it.n ? `<p class="ie-fb-note">📌 ${h(it.n)}</p>` : ''}`,
            mist: plain(it.ex), right: key
        };
    }
    function qRuEn(set, it) {
        const others = set.items.filter(x => x !== it && x.p !== it.p).map(x => x.p);
        const opts = shuffle([it.p, ...pick(others, 3)]);
        return {
            label: set.title, task: 'Выберите английский вариант', q: `🇷🇺 ${h(it.ru)}`, opts, ans: opts.indexOf(it.p),
            fb: `<p>${marked(it.ex)} ${speakBtn(it.ex)}</p>`, mist: it.ru, right: it.p
        };
    }
    function qEnRu(set, it) {
        const others = [...new Set(set.items.filter(x => x !== it && x.ru !== it.ru).map(x => x.ru))];
        const opts = shuffle([it.ru, ...pick(others, 3)]);
        return {
            label: set.title, task: 'Выберите перевод', q: `${h(it.p)} ${speakBtn(it.ex)}`, opts, ans: opts.indexOf(it.ru),
            fb: `<p>${marked(it.ex)}</p>`, mist: it.p, right: it.ru
        };
    }
    function qUpgrade(sk, u) {
        const start = u.ex.startsWith('*X*');
        const show = w => (start ? cap(w) : w);
        const others = sk.upgrades.filter(x => x !== u && x.b !== u.b).map(x => x.b);
        const opts = shuffle([u.b, ...pick(others, 3)]).map(show);
        const full = u.ex.replace('*X*', '*' + show(u.b) + '*');
        return {
            label: ui(sk).upgradeTitle, task: ui(sk).upgradeTask,
            q: h(u.ex).replace('*X*', `<span class="ie-weak">${h(show(u.s))}</span>`), opts, ans: opts.indexOf(show(u.b)),
            fb: `<p>${marked(full)} ${speakBtn(full)}</p><p class="ie-fb-ru">${h(u.s)} → <b>${h(u.b)}</b> — ${h(u.ru)}</p>`,
            mist: u.ex.replace('*X*', show(u.s)), right: show(u.b)
        };
    }
    function qAvoid(sk, a) {
        const opts = shuffle([a.bad, a.good]);
        const u = ui(sk);
        const grp = u.avoidGroups.find(g => g[0] === a.g);
        return {
            label: grp ? grp[1] : u.avoidTitle, task: u.avoidTask,
            q: '', opts, ans: opts.indexOf(a.good), fb: `<p>✅ ${h(a.good)} ${ui(sk).quietShort ? speakIf(a.good) : speakBtn(a.good)}</p><p class="ie-fb-note">${h(a.why)}</p>`,
            mist: a.bad, right: a.good, wide: true
        };
    }
    function qTopic(t, pair, i) {
        const [en, ru] = pair;
        if (i % 2 === 0) {
            const opts = shuffle([en, ...pick(t.items.filter(x => x[0] !== en).map(x => x[0]), 3)]);
            return { label: t.title, task: 'Выберите английский вариант', q: `🇷🇺 ${h(ru)}`, opts, ans: opts.indexOf(en), fb: `<p><b>${h(en)}</b> ${speakBtn(en)} — ${h(ru)}</p>`, mist: ru, right: en };
        }
        const opts = shuffle([ru, ...pick(t.items.filter(x => x[1] !== ru).map(x => x[1]), 3)]);
        return { label: t.title, task: 'Выберите перевод', q: `${h(en)} ${speakBtn(en)}`, opts, ans: opts.indexOf(ru), fb: `<p><b>${h(en)}</b> — ${h(ru)}</p>`, mist: en, right: ru };
    }
    function qOrder(x) {
        const tiles = tilesOf(x.it.ex);
        let pool = shuffle(tiles.map((_, i) => i));
        for (let k = 0; k < 5 && pool.every((v, i) => tiles[v] === tiles[i]); k++) pool = shuffle(pool);
        return {
            kind: 'order', label: x.set.title, task: 'Соберите предложение', tiles, pool, sel: [],
            fb: `<p>${marked(x.it.ex)} ${speakBtn(x.it.ex)}</p><p class="ie-fb-ru">${h(x.it.p)} — ${h(x.it.ru)}</p>`,
            mist: plain(x.it.ex), right: plain(x.it.ex)
        };
    }
    // предложения абзаца для «расставь по порядку»: 3–6 предложений, каждое не длиннее 40 слов
    const sentencesOf = p => plain(p).trim().split(/(?<=[.!?])\s+(?=[A-Z"«(])/).filter(Boolean);
    const sentPool = sk => {
        const out = [];
        parasPool(sk).forEach(t => t.sample.forEach((p, i) => {
            const s = sentencesOf(p);
            if (s.length >= 3 && s.length <= 6 && s.every(x => words(x) <= 40) && new Set(s).size === s.length) out.push({ t, i, s });
        }));
        return out;
    };
    function qSents(x) {
        const tiles = x.s;
        let pool = shuffle(tiles.map((_, i) => i));
        for (let k = 0; k < 5 && pool.every((v, i) => v === i); k++) pool = shuffle(pool);
        return {
            kind: 'order', paras: true, sents: true, label: `${x.t.icon} ${x.t.title} · абзац ${x.i + 1}`,
            task: 'Расставьте предложения по порядку', tiles, pool, sel: [],
            fb: `<ol class="ie-paras-fb">${tiles.map(s => `<li>${h(s)}</li>`).join('')}</ol>`,
            mist: `${x.t.title}, абзац ${x.i + 1}: порядок предложений`,
            right: tiles.map((s, i) => `${i + 1}) ${s.split(' ').slice(0, 5).join(' ')}…`).join(' ')
        };
    }
    // «Собери эссе»: целые тексты (порядок абзацев) + порядок предложений внутри абзацев
    function parasQuestions(sk) {
        const whole = pick(parasPool(sk), 5).map(t => qParas(sk, t));
        const sents = pick(sentPool(sk), PARAS_SESSION - whole.length).map(qSents);
        return shuffle([...whole, ...sents]);
    }
    function qParas(sk, t) {
        const tiles = t.sample.map(plain);
        let pool = shuffle(tiles.map((_, i) => i));
        for (let k = 0; k < 5 && pool.every((v, i) => v === i); k++) pool = shuffle(pool);
        const show = t.sample.map(p => (words(p) > 22 ? shortPara(p) : plain(p)));
        return {
            kind: 'order', paras: true, label: `${t.icon} ${t.title}`, task: 'Расставьте абзацы по порядку', tiles, show, pool, sel: [],
            fb: `<ol class="ie-paras-fb">${show.map(s => `<li>${h(s)}</li>`).join('')}</ol>`,
            mist: `${t.title}: порядок абзацев`, right: show.map((s, i) => `${i + 1}) ${s.split(' ').slice(0, 5).join(' ')}…`).join(' ')
        };
    }
    // связка: одна из нужной группы и по одной из других групп (других по смыслу)
    function qLinker(L, it) {
        const groups = Object.keys(L.groups);
        const right = pick(L.groups[it.rel][1], 1)[0];
        const others = shuffle(groups.filter(g => g !== it.rel && !(L.clash || []).some(p => p.includes(g) && p.includes(it.rel)))).slice(0, 3);
        const opts = shuffle([right, ...others.map(g => pick(L.groups[g][1], 1)[0])]);
        const full = it.b.replace('___', right);
        return {
            label: 'Чем начать предложение', task: 'Выберите связку по смыслу', opts, ans: opts.indexOf(right),
            q: `<span class="ie-ctx">${h(it.a)}</span> ${gapLine(it.b)}`,
            fb: `<p>${h(it.a)} ${h(full)} ${speakBtn(it.a + ' ' + full)}</p><p class="ie-fb-ru">${h(L.groups[it.rel][0])}: <b>${h(L.groups[it.rel][1].join(', '))}</b></p>${it.n ? `<p class="ie-fb-note">📌 ${h(it.n)}</p>` : ''}`,
            mist: `${it.a} ${it.b}`, right
        };
    }
    function qError(e) {
        const p = parseError(e.s);
        return {
            kind: 'tap', label: 'Найди ошибку', task: 'Нажмите на неверное слово', opts: p.tokens, ans: p.at,
            fb: `<p>${h(p.fixed)} ${speakBtn(p.fixed)}</p><p class="ie-fb-ru">${h(p.wrong)} → <b>${p.right ? h(p.right) : 'лишнее, убрать'}</b></p><p class="ie-fb-note">${h(e.why)}</p>`,
            mist: p.tokens.join(' '), right: `${p.wrong} → ${p.right || 'убрать'}`
        };
    }
    const gapLine = s => h(s).replace('___', '<span class="ie-gap">______</span>');
    function qColloc(c, i) {
        // чётные — «какое слово подходит» (1 верное из 4), нечётные — «какое лишнее» (3 верных + 1 неверное)
        const odd = i % 2 === 1 && c.ok.length >= 3;
        const right = pick(odd ? c.bad : c.ok, 1)[0];
        const opts = shuffle(odd ? [right, ...pick(c.ok, 3)] : [right, ...pick(c.bad, 3)]);
        const full = c.ex.replace('___', '*' + c.ok[0] + '*');
        return {
            label: 'Сочетания слов', task: odd ? 'Какое слово НЕ подходит?' : 'Какое слово подходит?', odd, ans: opts.indexOf(right), opts,
            q: (odd ? '<p class="ie-odd-ask">🚫 Три слова подходят, одно — нет. Найдите <b>лишнее</b>:</p>' : '') + gapLine(c.ex),
            fb: `<p>${marked(full)} ${speakBtn(full)}</p><p class="ie-fb-ru">✅ Сочетаются: <b>${h(c.ok.join(', '))}</b></p><p class="ie-fb-note">❌ Не сочетаются: ${h(c.bad.join(', '))}</p>`,
            mist: c.ex, right: odd ? 'лишнее — ' + right : right
        };
    }
    function qTransform(tr, it, i) {
        const toB = i % 2 === 0;
        const src = toB ? it.a : it.b, good = toB ? it.b : it.a;
        const opts = shuffle([good, ...(toB ? it.wb : it.wa)]);
        return {
            label: tr.title, task: toB ? tr.toB : tr.toA, q: `<span class="ie-src">${h(src)}</span>`, opts, ans: opts.indexOf(good), wide: true,
            fb: `<p>${h(good)} ${speakBtn(good)}</p>${it.n ? `<p class="ie-fb-note">📌 ${h(it.n)}</p>` : ''}`,
            mist: src, right: good
        };
    }
    function qChart(f) {
        const opts = ['Верно', 'Неверно'];
        return {
            label: 'Верно ли по графику', task: 'Верно или неверно?', opts, ans: f.truth ? 0 : 1,
            q: `<div class="ie-chart ie-chart-q">${chartPic(f.chart)}</div><p class="ie-statement">«${h(f.text)}»</p>`,
            fb: `<p class="ie-fb-ru">${f.truth ? 'Это верно.' : 'Это неверно.'} По графику: ${h(f.why)}</p>`,
            mist: f.text, right: f.truth ? 'Верно' : 'Неверно'
        };
    }
    function chartQuestions(sk) {
        // поровну верных и неверных, без повторов текста
        const all = chartsOf(sk).flatMap(chartFacts);
        const T = shuffle(all.filter(f => f.truth)), F = shuffle(all.filter(f => !f.truth));
        const out = [], seen = new Set();
        for (let k = 0; out.length < SESSION && k < all.length; k++) {
            const f = (k % 2 ? F : T)[Math.floor(k / 2)];
            if (f && !seen.has(f.text)) { seen.add(f.text); out.push(qChart(f)); }
        }
        return shuffle(out);
    }
    const PHRASE_KINDS = ['gap', 'ruen', 'gap', 'enru'];
    function phraseQ(sk, set, it, i) {
        const k = PHRASE_KINDS[i % PHRASE_KINDS.length];
        return k === 'gap' ? qGap(sk, set, it) : k === 'ruen' ? qRuEn(set, it) : qEnRu(set, it);
    }
    function buildQuestions(sk, unit) {
        if (unit.kind === 'phrases') return pick(unit.set.items, SESSION).map((it, i) => phraseQ(sk, unit.set, it, i));
        if (unit.kind === 'upgrade') return pick(sk.upgrades, SESSION).map(u => qUpgrade(sk, u));
        if (unit.kind === 'avoid') return pick(sk.avoid, SESSION).map(a => qAvoid(sk, a));
        if (unit.kind === 'topic') return pick(unit.topic.items, SESSION).map((p, i) => qTopic(unit.topic, p, i));
        if (unit.kind === 'order') return pick(orderPool(sk), SESSION).map(qOrder);
        if (unit.kind === 'colloc') return pick(sk.colloc, SESSION).map(qColloc);
        if (unit.kind === 'transform') return pick(sk.transform.items, SESSION).map((it, i) => qTransform(sk.transform, it, i));
        if (unit.kind === 'chart') return chartQuestions(sk);
        if (unit.kind === 'paras') return parasQuestions(sk);
        if (unit.kind === 'linkers') return pick(sk.linkers.items, SESSION).map(it => qLinker(sk.linkers, it));
        if (unit.kind === 'errors') return pick(sk.errors, SESSION).map(qError);
        // смешанная: фразы из разных наборов + band 7 + ошибки + лексика
        const all = [];
        sk.sets.forEach(s => s.items.forEach(it => all.push({ s, it })));
        const qs = pick(all, 7).map((x, i) => (i % 3 === 2 ? qRuEn(x.s, x.it) : qGap(sk, x.s, x.it)));
        pick(sk.upgrades || [], 3).forEach(u => qs.push(qUpgrade(sk, u)));
        pick(sk.avoid || [], 3).forEach(a => qs.push(qAvoid(sk, a)));
        const tp = [];
        (sk.topics || []).forEach(t => t.items.forEach(p => tp.push({ t, p })));
        pick(tp, 2).forEach((x, i) => qs.push(qTopic(x.t, x.p, i)));
        return shuffle(qs).slice(0, MIX_SESSION);
    }

    // ---------- тренажёр ----------
    function startRun(unitId) {
        const sk = data(view.skill);
        if (!sk) return;
        const unit = unitId === 'mix' ? { id: sk.id + '_mix', kind: 'mix', title: 'Смешанная тренировка' } : unitById(sk, unitId);
        if (!unit) return;
        run = { unit, qs: buildQuestions(sk, unit), pos: 0, right: 0, mistakes: [], answered: false };
        renderQuestion();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    function renderQuestion() {
        const q = run.qs[run.pos];
        root().innerHTML = `
            <div class="arena-header">
                <button class="btn-secondary" data-ie-quit>← Выйти</button>
                <span class="badge">${h(q.task)}</span>
                <span>${run.pos + 1} / ${run.qs.length}</span>
            </div>
            <div class="arena-card gr-card ie-card" id="ie-card">
                <p class="gr-topic-label">${h(q.label)}</p>
                ${q.q ? `<div class="gr-q ie-q">${q.q}</div>` : ''}
                ${q.kind === 'order' ? orderHtml(q) : q.kind === 'tap'
                    ? `<div class="ie-words">${q.opts.map((o, i) => `<button class="ie-word" data-ie-opt="${i}">${h(o)}</button>`).join('')}</div>`
                    : `<div class="quiz-options${q.wide ? ' ie-wide' : ''}">${q.opts.map((o, i) => `<button class="quiz-opt-btn" data-ie-opt="${i}">${h(o)}</button>`).join('')}</div>`}
                <div id="ie-feedback"></div>
            </div>`;
        if (run.answered) paintAnswer(q);
    }
    // отметки на вариантах и разбор: рисуются заново при любой перерисовке карточки
    function paintAnswer(q) {
        root().querySelectorAll('[data-ie-opt]').forEach(b => {
            const k = Number(b.dataset.ieOpt); b.disabled = true;
            // «найди лишнее»: подходящие слова — зелёные, лишнее — зачёркнутое красное, выбор ученика обведён
            if (q.odd) { b.classList.add(k === q.ans ? 'ie-odd-x' : 'correct'); if (k === run.choice) b.classList.add('ie-picked'); }
            else if (k === q.ans) b.classList.add('correct'); else if (k === run.choice) b.classList.add('wrong');
        });
        const title = q.ok ? '✅ Верно!' : q.odd && run.choice != null
            ? `❌ «${h(q.opts[run.choice])}» как раз подходит. Лишнее — «${h(q.opts[q.ans])}»`
            : '❌ Не совсем';
        const fb = document.getElementById('ie-feedback');
        if (fb) fb.innerHTML = `
            <div class="gr-fb ${q.ok ? 'ok' : 'bad'}">
                <p class="gr-fb-title">${title}</p>
                ${q.fb}
            </div>
            <div class="gr-row"><button class="btn-primary" data-ie-next id="ie-next">${run.pos + 1 < run.qs.length ? 'Дальше →' : 'Результат'}</button></div>`;
    }
    // «Собери предложение»: сверху собранное, снизу оставшиеся плитки; нажатие переносит плитку туда и обратно
    function orderHtml(q) {
        const done = run.answered;
        const label = ti => h(q.show ? q.show[ti] : q.tiles[ti]);
        const placed = q.sel.length
            ? q.sel.map((ti, k) => `<button class="ie-tile" data-ie-placed="${k}"${done ? ' disabled' : ''}>${q.paras ? `<b>${k + 1}.</b> ` : ''}${label(ti)}</button>`).join('')
            : `<span class="ie-order-hint">${q.sents ? 'Нажимайте на предложения по порядку' : q.paras ? 'Нажимайте на абзацы по порядку' : 'Нажимайте на слова по порядку'}</span>`;
        const pool = q.pool.filter(ti => !q.paras || !q.sel.includes(ti)).map(ti => (q.sel.includes(ti)
            ? `<span class="ie-tile ie-tile-ghost">${label(ti)}</span>`
            : `<button class="ie-tile" data-ie-tile="${ti}"${done ? ' disabled' : ''}>${label(ti)}</button>`)).join('');
        return `
            <div class="ie-order-ans${q.paras ? ' ie-paras' : ''}${done ? (q.ok ? ' ok' : ' bad') : ''}">${placed}</div>
            ${done ? '' : `<div class="ie-order-pool${q.paras ? ' ie-paras' : ''}">${pool}</div>`}
            ${done ? '' :`<div class="gr-row"><button class="btn-primary" data-ie-check${q.sel.length === q.tiles.length ? '' : ' disabled'}>Проверить</button></div>`}`;
    }
    function orderTap(ds) {
        const q = run && run.qs[run.pos];
        if (!q || q.kind !== 'order' || run.answered) return;
        if (ds.ieTile !== undefined) { const ti = Number(ds.ieTile); if (!q.sel.includes(ti)) q.sel.push(ti); }
        else q.sel.splice(Number(ds.iePlaced), 1);
        renderQuestion();
    }
    function orderCheck() {
        const q = run && run.qs[run.pos];
        if (!q || q.kind !== 'order' || run.answered || q.sel.length !== q.tiles.length) return;
        // сравниваем текст, а не номера плиток: одинаковые слова («the», «the») взаимозаменяемы
        settle(q.sel.map(i => q.tiles[i]).join(' ') === q.tiles.join(' '), q);
    }
    function answer(i) {
        if (!run || run.answered) return;
        const q = run.qs[run.pos];
        run.choice = i;
        settle(i === q.ans, q);
    }
    function settle(ok, q) {
        q.ok = ok;
        run.answered = true;
        if (ok) run.right++; else run.mistakes.push(q);
        renderQuestion();
        if (window.Sound) Sound.feedback(ok ? 'correct' : 'wrong', document.getElementById('ie-card'));
        if (window.Achv && Achv.answer) Achv.answer(ok ? 'correct' : 'wrong');
        if (ok && window.Daily) Daily.add();
        setTimeout(() => { const n = document.getElementById('ie-next'); if (n) n.focus(); }, 30);
    }
    function next() {
        if (!run) return;
        run.pos++;
        run.answered = false;
        run.choice = null;
        if (run.pos < run.qs.length) renderQuestion(); else finishRun();
    }
    function finishRun() {
        const total = run.qs.length, right = run.right;
        const pct = Math.round(right / total * 100);
        const d = load();
        const id = run.unit.id;
        const rec = d.s[id] || { best: 0, runs: 0, last: 0 };
        rec.best = Math.max(Number(rec.best) || 0, pct);
        rec.runs = (Number(rec.runs) || 0) + 1;
        rec.last = Date.now();
        d.s[id] = rec;
        save(d);
        if (window.Sound) Sound.play(pct >= 80 ? 'done' : 'hint');
        if (window.Achv && Achv.schedule) Achv.schedule();
        const msg = pct === 100 ? '🏆 Без единой ошибки!' : pct >= 80 ? '🎉 Отлично!' : pct >= 50 ? '👍 Неплохо, ещё немного практики' : '📚 Стоит перечитать фразы и попробовать снова';
        const mist = run.mistakes.map(q => `<li><span>${h(q.mist)}</span><br><small>Правильно: <b>${h(q.right)}</b></small></li>`).join('');
        const unitId = run.unit.kind === 'mix' ? 'mix' : id;
        const back = run.unit.kind === 'phrases' ? `data-ie-set="${id}"` : 'data-ie-back';
        root().innerHTML = `
            <div class="arena-card gr-card">
                <h2>${msg}</h2>
                <p class="gr-score">${right} / ${total} <small>(${pct}%)</small></p>
                <p class="hint">${h(run.unit.title)} · лучший результат: ${rec.best}%</p>
                ${mist ? `<div class="gr-mist-list"><h3>Над чем поработать</h3><ul>${mist}</ul></div>` : ''}
                <div class="gr-row gr-row-wrap">
                    <button class="btn-primary" data-ie-train="${unitId}">🔁 Ещё раз</button>
                    <button class="btn-secondary" ${back}>${run.unit.kind === 'phrases' ? '📖 К фразам' : '← Назад'}</button>
                </div>
            </div>`;
        run = null;
        resultOpen = true;
    }

    // ---------- экраны ----------
    // внешняя перерисовка (синхронизация с облаком, переключение вкладок) не должна сбрасывать
    // идущую тренировку и экран результатов: иначе пропадают разбор ответа и кнопка «Дальше»
    let resultOpen = false;
    function renderTab() {
        const el = root();
        if (el && (run || resultOpen || sp) && el.firstElementChild) return;
        render();
    }
    function render() {
        const el = root();
        if (!el) return;
        resultOpen = false;
        if (run) { renderQuestion(); return; }
        el.innerHTML = view.skill && data(view.skill) ? skillHtml(data(view.skill)) : homeHtml();
        if (sp && (sp.phase === 'prep' || sp.phase === 'talk')) spRunTick();
    }

    function homeHtml() {
        const d = load();
        // база слов может ещё грузиться: тогда считаем по подключённым словарям
        const isIelts = w => w && w.category === 'ielts';
        const vocab = ((typeof words !== 'undefined' && Array.isArray(words)) ? words.filter(isIelts).length : 0)
            || (window.EXTRA_DICTIONARIES || []).filter(isIelts).length;
        const cards = SKILLS.map(skillInfo).map(s => {
            if (!s.ready) return `
                <div class="gr-topic soon ie-skill"><span class="ie-skill-ico">${s.icon}</span>
                    <span class="gr-topic-title">${h(s.title)}</span><span class="gr-topic-sub">${h(s.sub)}</span>
                    <span class="ie-soon">скоро</span></div>`;
            const pct = progress(s, d);
            const n = (s.sets || []).reduce((a, x) => a + x.items.length, 0) + (s.upgrades || []).length + (s.avoid || []).length + (s.topics || []).reduce((a, t) => a + t.items.length, 0)
                + (s.colloc || []).length + (s.transform ? s.transform.items.length : 0);
            return `
                <button class="gr-topic ie-skill" data-ie-skill="${s.id}"><span class="ie-skill-ico">${s.icon}</span>
                    <span class="gr-topic-title">${h(s.title)}</span><span class="gr-topic-sub">${h(s.sub)}</span>
                    <span class="gr-topic-meta">Фраз и выражений: ${n} · пройдено ${pct}%</span>
                    <span class="gr-bar"><span class="gr-fill" style="width:${pct}%"></span></span></button>`;
        }).join('');
        return `
            <div class="tips-hero ie-hero">
                <h2>🎓 Подготовка к IELTS</h2>
                <p>Шаблоны, фразы и лексика для каждой части экзамена. Учи фразы по функциям, смотри, как они работают в образцах, и закрепляй в тренажёрах.</p>
            </div>
            <div class="gr-topics ie-skills">${cards}
                <button class="gr-topic ie-skill" data-ie-vocab><span class="ie-skill-ico">📚</span>
                    <span class="gr-topic-title">Академическая лексика</span>
                    <span class="gr-topic-sub">Слова для IELTS от A2 до C2 с примерами: открываются в Словаре, учатся в Тренировке</span>
                    <span class="gr-topic-meta">${vocab} ${plural(vocab, 'слово', 'слова', 'слов')}</span></button>
            </div>
            <p class="ie-disclaimer">VocabMaster не связан с IELTS, British Council, IDP или Cambridge. Все тексты и образцы написаны для приложения и не являются официальными материалами экзамена.</p>`;
    }

    function skillHtml(sk) {
        const subs = ui(sk).subs;
        const sub = subs.some(s => s[0] === view.sub) ? view.sub : 'guide';
        let body = '';
        if (sub === 'guide') body = guideHtml(sk);
        else if (sub === 'types') body = typesHtml(sk);
        else if (sub === 'phrases') body = view.set ? setHtml(sk, view.set) : phrasesHtml(sk);
        else if (sub === 'upgrade') body = upgradeHtml(sk);
        else if (sub === 'avoid') body = avoidHtml(sk);
        else if (sub === 'topics') body = topicsHtml(sk);
        else if (sub === 'drill') body = drillHtml(sk);
        else if (sub === 'check') body = sk.check ? checkHtml(sk) : guideHtml(sk);
        else if (sub === 'bank') body = bankHtml();
        else if (sub === 'speak') body = speakHtml(sk);
        return `
            <div class="ie-top">
                <button class="btn-secondary" data-ie-home>← IELTS</button>
                <h2>${sk.icon} ${h(sk.title)}</h2>
                <button class="btn-primary ie-mix-btn" data-ie-train="mix">🎯 Смешанная тренировка</button>
            </div>
            <nav class="tips-toc ie-subs">${subs.map(([id, t]) => `<a href="#" class="${id === sub ? 'active' : ''}" data-ie-sub="${id}">${t}</a>`).join('')}</nav>
            <div class="ie-body">${body}</div>`;
    }

    function guideHtml(sk) {
        const g = sk.guide;
        const u = ui(sk);
        return `
            <div class="ie-facts">${g.facts.map(([i, t, x]) => `<div class="tips-card ie-fact"><span class="ie-fact-ico">${i}</span><b>${h(t)}</b><p>${h(x)}</p></div>`).join('')}</div>
            <h3 class="ie-h">📊 Критерии оценки: что нужно на каждый балл (4–9)</h3>
            <p class="ie-crit-lead">Оценка ставится по ${g.criteria.length} критериям отдельно, итог — их среднее, округлённое до 0,5. Чтобы получить балл по критерию, нужно соответствовать его описанию; чтобы подняться выше — смотрите строку над ним.</p>
            <div class="ie-criteria">${g.criteria.map(c => `
                <div class="tips-card ie-crit">
                    <div class="ie-crit-head"><span class="ie-code">${c.code}</span><b>${h(c.title)}</b><small>${h(c.ru)}</small></div>
                    ${[4, 5, 6, 7, 8, 9].filter(b => c['b' + b]).map(b => `<p><span class="ie-band b${b}">${b}</span>${h(c['b' + b])}</p>`).join('')}
                </div>`).join('')}</div>
            <p class="ie-note">Описания пересказаны своими словами по открытым критериям экзамена, для ориентира. Баллы ниже 4 означают, что текст или речь почти не выполняют задание.</p>
            <h3 class="ie-h">${h(u.timeTitle)}</h3>
            <ol class="tips-routine">${g.timePlan.map(([m, t]) => `<li><span class="tips-min">${h(m)}</span><span class="tips-step">${h(t)}</span></li>`).join('')}</ol>
            <h3 class="ie-h">${h(u.checkTitle)}</h3>
            <ul class="ie-check">${g.checklist.map(t => `<li>${h(t)}</li>`).join('')}</ul>
            <div class="gr-row"><button class="btn-primary" data-ie-sub="types">${h(u.nextLabel)}</button></div>`;
    }

    // тип задания / часть экзамена: задание (текст или карточка), план, шаблон, образец (абзацы или вопросы-ответы)
    // ---------- графики Task 1 (SVG из данных chart) ----------
    // chart: { type: 'line' | 'bar' | 'pie' | 'table' | 'map', title, unit?, head, rows, plan? (для map) }
    // line: строки = линии, head[1..] = годы; bar: строки = группы, head[1..] = столбцы в группе; pie: head[1..] = диаграммы, строки = доли.
    const CHART_COLORS = ['#4f46e5', '#0ea5e9', '#f59e0b', '#10b981', '#ef4444', '#8b5cf6'];
    // круглый шаг шкалы (1, 2, 2.5, 5 × 10^n) и верх шкалы с небольшим запасом
    const niceScale = raw => { const v = raw * 1.05, rough = v / 5, p = Math.pow(10, Math.floor(Math.log10(rough))); const step = [1, 2, 2.5, 5, 10].map(s => s * p).find(s => s >= rough); const n = Math.ceil(v / step); return { max: step * n, n }; };
    function tableHtml(c) {
        return `<div class="ie-chart-scroll"><table><thead><tr>${c.head.map(x => `<th>${h(x)}</th>`).join('')}</tr></thead>
            <tbody>${c.rows.map(r => `<tr>${r.map((x, i) => (i ? `<td>${h(x)}</td>` : `<th>${h(x)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div>`;
    }
    const legendHtml = names => `<div class="ie-legend">${names.map((n, i) => `<span><i style="background:${CHART_COLORS[i % CHART_COLORS.length]}"></i>${h(n)}</span>`).join('')}</div>`;
    function axesSvg(W, H, m, sc, unit) {
        const max = sc.max;
        let s = '';
        for (let k = 0; k <= sc.n; k++) {
            const v = max * k / sc.n, y = H - m.b - (H - m.t - m.b) * k / sc.n;
            s += `<line x1="${m.l}" y1="${y}" x2="${W - m.r}" y2="${y}" stroke="#e5e7eb"/><text x="${m.l - 6}" y="${y + 4}" text-anchor="end" class="ie-ax">${+v.toFixed(1)}</text>`;
        }
        if (unit) s += `<text x="${m.l - 34}" y="${m.t + (H - m.t - m.b) / 2}" transform="rotate(-90 ${m.l - 34} ${m.t + (H - m.t - m.b) / 2})" text-anchor="middle" class="ie-ax">${h(unit)}</text>`;
        return s;
    }
    function lineSvg(c) {
        const W = 560, H = 290, m = { l: 52, r: 16, t: 14, b: 32 };
        const xs = c.head.slice(1), vals = c.rows.map(r => r.slice(1).map(Number));
        const sc = niceScale(Math.max(...vals.flat())), max = sc.max;
        const X = i => m.l + (W - m.l - m.r) * (xs.length === 1 ? 0.5 : i / (xs.length - 1));
        const Y = v => H - m.b - (H - m.t - m.b) * v / max;
        let s = axesSvg(W, H, m, sc, c.unit);
        xs.forEach((x, i) => { s += `<text x="${X(i)}" y="${H - m.b + 18}" text-anchor="middle" class="ie-ax">${h(x)}</text>`; });
        vals.forEach((row, k) => {
            const col = CHART_COLORS[k % CHART_COLORS.length];
            s += `<polyline fill="none" stroke="${col}" stroke-width="2.5" points="${row.map((v, i) => `${X(i)},${Y(v)}`).join(' ')}"/>`;
            s += row.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="3.5" fill="${col}"><title>${h(c.rows[k][0])}, ${h(xs[i])}: ${v}</title></circle>`).join('');
        });
        return `<svg viewBox="0 0 ${W} ${H}" class="ie-svg" role="img" aria-label="${h(c.title)}">${s}</svg>${legendHtml(c.rows.map(r => r[0]))}`;
    }
    function barSvg(c) {
        const W = 560, H = 290, m = { l: 52, r: 16, t: 18, b: 32 };
        const series = c.head.slice(1), vals = c.rows.map(r => r.slice(1).map(Number));
        const sc = niceScale(Math.max(...vals.flat())), max = sc.max;
        const gw = (W - m.l - m.r) / c.rows.length, bw = Math.min(34, gw * 0.75 / series.length);
        const Y = v => H - m.b - (H - m.t - m.b) * v / max;
        let s = axesSvg(W, H, m, sc, c.unit);
        c.rows.forEach((r, g) => {
            const x0 = m.l + gw * g + (gw - bw * series.length) / 2;
            s += `<text x="${m.l + gw * (g + 0.5)}" y="${H - m.b + 18}" text-anchor="middle" class="ie-ax">${h(r[0])}</text>`;
            vals[g].forEach((v, k) => {
                const x = x0 + bw * k, y = Y(v);
                s += `<rect x="${x + 1}" y="${y}" width="${bw - 2}" height="${H - m.b - y}" rx="2" fill="${CHART_COLORS[k % CHART_COLORS.length]}"><title>${h(r[0])}, ${h(series[k])}: ${v}</title></rect>`;
                s += `<text x="${x + bw / 2}" y="${y - 4}" text-anchor="middle" class="ie-val">${v}</text>`;
            });
        });
        return `<svg viewBox="0 0 ${W} ${H}" class="ie-svg" role="img" aria-label="${h(c.title)}">${s}</svg>${legendHtml(series)}`;
    }
    function pieSvg(c) {
        const pies = c.head.slice(1), R = 92, W = 250 * pies.length, H = 240;
        let s = '';
        pies.forEach((name, p) => {
            const cx = 125 + 250 * p, cy = 130;
            const vals = c.rows.map(r => Number(r[p + 1])), sum = vals.reduce((a, b) => a + b, 0);
            let a0 = -Math.PI / 2;
            s += `<text x="${cx}" y="22" text-anchor="middle" class="ie-pie-title">${h(name)}</text>`;
            vals.forEach((v, k) => {
                const a1 = a0 + 2 * Math.PI * v / sum, large = a1 - a0 > Math.PI ? 1 : 0;
                const pt = a => `${cx + R * Math.cos(a)},${cy + R * Math.sin(a)}`;
                s += `<path d="M${cx},${cy} L${pt(a0)} A${R},${R} 0 ${large} 1 ${pt(a1)} Z" fill="${CHART_COLORS[k % CHART_COLORS.length]}" stroke="#fff" stroke-width="2"><title>${h(c.rows[k][0])}: ${v}%</title></path>`;
                const am = (a0 + a1) / 2;
                s += `<text x="${cx + R * 0.64 * Math.cos(am)}" y="${cy + R * 0.64 * Math.sin(am) + 4}" text-anchor="middle" class="ie-pie-val">${v}%</text>`;
                a0 = a1;
            });
        });
        return `<svg viewBox="0 0 ${W} ${H}" class="ie-svg ie-svg-pie" role="img" aria-label="${h(c.title)}">${s}</svg>${legendHtml(c.rows.map(r => r[0]))}`;
    }
    // карта: plan = { w, h, items: [{ x, y, w, h, kind, label, before?: [kind, label] | null, after?: [kind, label] | null }] }
    // у элемента без before/after одинаковый вид на обеих картах; null — элемента на этой карте нет; lx/ly — центр подписи от угла.
    const MAP_FILL = { water: '#bfdbfe', farm: '#d9f99d', housing: '#fde68a', school: '#fca5a5', factory: '#cbd5e1', park: '#86efac',
        cafe: '#fdba74', parking: '#e5e7eb', shop: '#c4b5fd', forest: '#4ade80', road: '#9ca3af', lane: '#34d399' };
    function mapPanel(plan, side, title, ox) {
        let s = `<rect x="${ox}" y="24" width="${plan.w}" height="${plan.h}" fill="#fafaf9" stroke="#d6d3d1" rx="6"/>
            <text x="${ox + plan.w / 2}" y="16" text-anchor="middle" class="ie-pie-title">${h(title)}</text>`;
        plan.items.forEach(it => {
            const v = it[side] === undefined ? [it.kind, it.label] : it[side];
            if (!v) return;
            const x = ox + it.x, y = 24 + it.y, w = it[side + 'W'] || it.w, hh = it.h;
            s += `<rect x="${x}" y="${y}" width="${w}" height="${hh}" rx="${v[0] === 'road' || v[0] === 'lane' || v[0] === 'water' ? 0 : 4}" fill="${MAP_FILL[v[0]] || '#e5e7eb'}" stroke="${v[0] === 'water' || v[0] === 'road' || v[0] === 'lane' ? 'none' : '#a8a29e'}"/>`;
            if (v[1]) {
                const lines = String(v[1]).split('\n');
                const lx = x + (it.lx !== undefined ? it.lx : w / 2), ly = y + (it.ly !== undefined ? it.ly : hh / 2);
                lines.forEach((ln, i) => { s += `<text x="${lx}" y="${ly + 4 + (i - (lines.length - 1) / 2) * 12}" text-anchor="middle" class="ie-map-label${v[0] === 'road' || v[0] === 'lane' ? ' ie-map-v' : ''}"${v[0] === 'road' || v[0] === 'lane' ? ` transform="rotate(-90 ${x + w / 2} ${y + hh / 2})"` : ''}>${h(ln)}</text>`; });
            }
        });
        s += `<g transform="translate(${ox + plan.w - 18},${24 + 20})"><path d="M0,-12 L6,6 L0,2 L-6,6 Z" fill="#57534e"/><text y="18" text-anchor="middle" class="ie-ax">N</text></g>`;
        return s;
    }
    function mapSvg(c) {
        // две отдельные картинки: на широком экране рядом, на телефоне друг под другом
        const p = c.plan, vb = `0 0 ${p.w} ${p.h + 30}`;
        return `<div class="ie-maps">${[['before', c.head[1]], ['after', c.head[2]]].map(([side, name]) =>
            `<svg viewBox="${vb}" class="ie-svg ie-svg-map" role="img" aria-label="${h(c.title)}: ${h(name)}">${mapPanel(p, side, name, 0)}</svg>`).join('')}</div>`;
    }
    const CHART_DRAW = { line: lineSvg, bar: barSvg, pie: pieSvg, map: mapSvg };
    // картинка графика без спойлера с цифрами (для вопросов «верно ли по графику»)
    const chartPic = c => `<p class="ie-chart-title">${h(c.title)}</p>${CHART_DRAW[c.type] ? CHART_DRAW[c.type](c) : tableHtml(c)}`;
    function chartHtml(c) {
        const draw = CHART_DRAW[c.type];
        const body = draw
            ? `${draw(c)}<details class="ie-chart-data"><summary>${c.type === 'map' ? 'Что изменилось (таблицей)' : 'Данные таблицей'}</summary>${tableHtml(c)}</details>`
            : tableHtml(c);
        return `<div class="ie-chart"><p class="ie-chart-title">${h(c.title)}</p>${body}</div>`;
    }

    function typesHtml(sk) {
        const u = ui(sk);
        const t = sk.types.find(x => x.id === view.type) || sk.types[0];
        const tpl = s => h(s).replace(/\[([^\]]+)\]/g, '<span class="ie-ph">$1</span>');
        let task = '';
        if (t.card) task = `<p class="ie-label">${h(u.questionLabel)}</p>
                <div class="ie-cuecard"><b>${h(t.card.title)}</b><p>${h(t.card.lead || 'You should say:')}</p><ul>${t.card.points.map(p => `<li>${h(p)}</li>`).join('')}</ul>${t.card.begin ? `<p>${h(t.card.begin)}</p>` : ''}</div>`;
        else if (t.question) task = `<p class="ie-label">${h(u.questionLabel)}</p><blockquote class="ie-question">${h(t.question)}</blockquote>`;
        // данные графика таблицей (Task 1 Academic) и этапы процесса
        if (t.chart) task += chartHtml(t.chart);
        if (t.flow) task += `
                <div class="ie-chart"><p class="ie-chart-title">${h(t.flowTitle || '')}</p>
                    <ol class="ie-flow">${t.flow.map(s => `<li>${h(s)}</li>`).join('')}</ol></div>`;
        let sample = '';
        if (t.dialog) sample = `
                <details class="tips-item ie-sample" open>
                    <summary>${h(t.sampleLabel || u.sampleLabel)}</summary>
                    ${t.dialog.map(x => `<div class="ie-qa"><p class="ie-qa-q">🧑‍🏫 ${h(x.q)}</p><p class="ie-qa-a">${marked(x.a)} ${speakBtn(x.a)}</p></div>`).join('')}
                    <p class="ie-note">${h(u.sampleNote)}</p>
                </details>`;
        else if (t.sample) {
            const wc = t.sample.reduce((s, p) => s + words(p), 0);
            sample = `
                <details class="tips-item ie-sample" open>
                    <summary>${h(t.sampleLabel || u.sampleLabel)}${u.countWords ? ` · ${wc} ${plural(wc, 'слово', 'слова', 'слов')}` : ''}</summary>
                    ${t.sample.map(p => `<p>${marked(p)} ${speakIf(p)}</p>`).join('')}
                    <p class="ie-note">${h(u.sampleNote)}</p>
                </details>`;
        }
        return `
            <p class="ie-lead">${h(u.typesLead)}</p>
            <div class="ie-chips">${sk.types.map(x => `<button class="tips-chip ie-chip${x.id === t.id ? ' active' : ''}" data-ie-type="${x.id}">${x.icon} ${h(x.title)}<small>${h(x.ru)}</small></button>`).join('')}</div>
            <div class="tips-card ie-type">
                <h3>${t.icon} ${h(t.title)}: ${h(t.ru)}</h3>
                ${t.about ? `<p class="ie-about">${h(t.about)}</p>` : ''}
                ${t.recognize ? `<p class="ie-label">${h(u.recognizeLabel)}</p>
                <ul class="ie-recognize">${t.recognize.map(r => `<li>«${h(r)}»</li>`).join('')}</ul>` : ''}
                ${task}
                <p class="ie-label">План</p>
                <ol class="ie-plan">${t.plan.map(([a, b]) => `<li><b>${h(a)}.</b> ${h(b)}</li>`).join('')}</ol>
                <p class="ie-label">${h(u.templateLabel)}</p>
                <div class="ie-template">${t.template.map(p => `<p>${tpl(p)}</p>`).join('')}</div>
                ${sample}
                <p class="ie-label">Советы</p>
                <ul class="ie-tips">${t.tips.map(x => `<li>${h(x)}</li>`).join('')}</ul>
            </div>`;
    }

    function phrasesHtml(sk) {
        const d = load();
        return `
            <p class="ie-lead">${ui(sk).phrasesLead}</p>
            <div class="gr-topics">${sk.sets.map(s => {
                const best = bestOf(d, s.id);
                return `<div class="gr-topic ie-set">
                    <span class="gr-topic-title">${s.icon} ${h(s.title)}</span>
                    <span class="gr-topic-sub">${h(s.desc)}</span>
                    <span class="gr-topic-meta">${s.items.length} ${plural(s.items.length, 'фраза', 'фразы', 'фраз')}${best ? ` · лучший результат ${best}%` : ''}</span>
                    <span class="gr-bar"><span class="gr-fill" style="width:${best}%"></span></span>
                    <span class="ie-set-btns"><button class="btn-secondary" data-ie-set="${s.id}">📖 Учить</button><button class="btn-primary" data-ie-train="${s.id}">🎯 Тренировка</button></span>
                </div>`;
            }).join('')}</div>`;
    }

    function setHtml(sk, id) {
        const s = sk.sets.find(x => x.id === id);
        if (!s) { view.set = null; return phrasesHtml(sk); }
        return `
            <div class="ie-set-head">
                <button class="btn-secondary" data-ie-sets>← Все наборы</button>
                <h3>${s.icon} ${h(s.title)}</h3>
                <button class="btn-primary" data-ie-train="${s.id}">🎯 Тренировка</button>
            </div>
            ${s.note ? `<p class="ie-tipnote">💡 ${h(s.note)}</p>` : ''}
            <ul class="ie-phrases">${s.items.map(it => `
                <li class="ie-phrase">
                    <div class="ie-phrase-top"><b>${h(it.p)}</b>${it.b ? '<span class="ie-b7">7+</span>' : ''}</div>
                    <div class="ie-phrase-ru">${h(it.ru)}</div>
                    <div class="ie-phrase-ex">${speakBtn(it.ex)} ${marked(it.ex)}</div>
                    ${it.n ? `<div class="ie-phrase-note">📌 ${h(it.n)}</div>` : ''}
                </li>`).join('')}</ul>`;
    }

    function trainBar(id, text) {
        const best = bestOf(load(), id);
        return `<div class="ie-trainbar"><span>${h(text)}${best ? ` · лучший результат ${best}%` : ''}</span><button class="btn-primary" data-ie-train="${id}">🎯 Тренировка</button></div>`;
    }

    function upgradeHtml(sk) {
        return `
            <p class="ie-lead">${h(ui(sk).upgradeLead)}</p>
            ${trainBar(sk.id + '_upgrade', `${sk.upgrades.length} замен`)}
            <div class="ie-upgrades">${sk.upgrades.map(u => {
                const start = u.ex.startsWith('*X*');
                const full = u.ex.replace('*X*', '*' + (start ? cap(u.b) : u.b) + '*');
                return `<div class="ie-up">
                    <div class="ie-up-pair"><span class="ie-weak">${h(u.s)}</span> → <b>${h(u.b)}</b></div>
                    <div class="ie-phrase-ru">${h(u.ru)}</div>
                    <div class="ie-phrase-ex">${speakBtn(full)} ${marked(full)}</div>
                </div>`;
            }).join('')}</div>`;
    }

    function avoidHtml(sk) {
        const group = (g, title) => `
            <h3 class="ie-h">${title}</h3>
            <div class="ie-avoid">${sk.avoid.filter(a => a.g === g).map(a => `
                <div class="ie-av">
                    <div class="ie-av-bad">❌ ${h(a.bad)}</div>
                    <div class="ie-av-good">✅ ${h(a.good)}</div>
                    <div class="ie-av-why">${h(a.why)}</div>
                </div>`).join('')}</div>`;
        return `
            <p class="ie-lead">${h(ui(sk).avoidLead)}</p>
            ${trainBar(sk.id + '_avoid', `${sk.avoid.length} примеров`)}
            ${ui(sk).avoidGroups.map(([g, title]) => group(g, title)).join('')}`;
    }

    function topicsHtml(sk) {
        const d = load();
        const t = sk.topics.find(x => x.id === view.topic) || sk.topics[0];
        const id = sk.id + '_t_' + t.id;
        return `
            <p class="ie-lead">${h(ui(sk).topicsLead)}</p>
            <div class="ie-chips ie-chips-sm">${sk.topics.map(x => {
                const b = bestOf(d, sk.id + '_t_' + x.id);
                return `<button class="tips-chip ie-chip${x.id === t.id ? ' active' : ''}" data-ie-topic="${x.id}">${x.icon} ${h(x.title)}${b ? `<small>${b}%</small>` : ''}</button>`;
            }).join('')}</div>
            ${trainBar(id, `${t.icon} ${t.title}: ${t.items.length} сочетаний`)}
            <div class="ie-vocab">${t.items.map(([en, ru]) => `<div class="ie-voc">${speakBtn(en)}<b>${h(en)}</b><span>${h(ru)}</span></div>`).join('')}</div>`;
    }

    // ---------- Speaking: банк вопросов по темам ----------
    const spBank = () => window.IELTS_SP_BANK || [];
    const spTheme = id => spBank().find(t => t.id === id);
    function bankHtml() {
        const all = spBank();
        const th = spTheme(view.theme);
        if (!th) {
            const n1 = all.reduce((s, t) => s + t.p1.length, 0), n2 = all.reduce((s, t) => s + t.cards.length, 0);
            const n3 = all.reduce((s, t) => s + t.cards.reduce((a, c) => a + c.p3.length, 0), 0);
            return `
                <p class="ie-lead">Вопросы в стиле экзамена по ${all.length} темам: ${n1} ${plural(n1, 'вопрос', 'вопроса', 'вопросов')} Part 1, ${n2} ${plural(n2, 'карточка', 'карточки', 'карточек')} Part 2 и ${n3} ${plural(n3, 'вопрос', 'вопроса', 'вопросов')} Part 3 к ним. Выберите тему, прочитайте вопросы вслух и ответьте сами себе, или запустите тренажёр — он задаст случайные вопросы с таймером.</p>
                <div class="ie-trainbar"><span>⏱ Случайные вопросы по всем темам</span><button class="btn-primary" data-ie-sub="speak">Открыть тренажёр</button></div>
                <div class="gr-topics sp-themes">${all.map(t => `
                    <button class="gr-topic sp-theme" data-ie-theme="${t.id}">
                        <span class="gr-topic-title">${t.icon} ${h(t.title)}</span>
                        <span class="gr-topic-meta">Part 1: ${t.p1.length} · Part 2: ${t.cards.length} ${plural(t.cards.length, 'карточка', 'карточки', 'карточек')} · Part 3: ${t.cards.reduce((a, c) => a + c.p3.length, 0)}</span>
                    </button>`).join('')}</div>`;
        }
        const q = s => `<li>${speakBtn(s)} ${h(s)}</li>`;
        return `
            <div class="ie-set-head">
                <button class="btn-secondary" data-ie-theme="">← Все темы</button>
                <h3>${th.icon} ${h(th.title)}</h3>
                <button class="btn-primary" data-sp="setup" data-sp-theme="${th.id}">⏱ Тренироваться</button>
            </div>
            <div class="tips-card sp-part">
                <h3>👋 Part 1 <small>ответ 2–4 предложения, 15–25 секунд</small></h3>
                <ul class="sp-qs">${th.p1.map(q).join('')}</ul>
            </div>
            ${th.cards.map((c, i) => `
            <div class="tips-card sp-part">
                <h3>🗂 Part 2 · карточка ${i + 1} <small>1 минута на подготовку, говорить до 2 минут</small></h3>
                <div class="ie-cuecard"><b>${h(c.title)}</b> ${speakBtn(c.title)}<p>You should say:</p><ul>${c.points.map(p => `<li>${h(p)}</li>`).join('')}</ul></div>
                <h3 class="sp-p3-h">💬 Part 3 к этой карточке <small>4–6 предложений, 30–60 секунд</small></h3>
                <ul class="sp-qs">${c.p3.map(q).join('')}</ul>
            </div>`).join('')}`;
    }

    // ---------- Speaking: тренажёр ответов (вопрос → таймер → самопроверка) ----------
    const SP_KEY = 'vm_ielts_sp';
    const SP_MODES = [
        ['exam', '🎓 Весь экзамен', 'Part 1 → карточка Part 2 → Part 3 по теме карточки, как на экзамене (~13 вопросов)'],
        ['p1', '👋 Part 1', '8 коротких вопросов о вас'],
        ['p2', '🗂 Part 2', '3 карточки: минута на подготовку и 2 минуты речи'],
        ['p3', '💬 Part 3', '6 вопросов для рассуждения']
    ];
    // цель по времени и подсказка по длине ответа
    const SP_PART = {
        p1: { name: 'Part 1', min: 10, ok: 15, max: 35, hint: 'Ответьте в 2–4 предложения: ответ, причина, пример (15–25 секунд).',
            check: ['Ответил прямо на вопрос в первом предложении', 'Объяснил причину (because…, mainly because…)', 'Добавил пример или деталь', 'Использовал нужное время (прошлое, настоящее)'] },
        p2: { name: 'Part 2', min: 60, ok: 100, max: 999, prep: 60, talk: 120, hint: 'Минута на подготовку: запишите ключевые слова по каждому пункту. Потом говорите до 2 минут.',
            check: ['Рассказал по всем пунктам карточки', 'Говорил почти все 2 минуты', 'Добавлял детали: где, когда, кто, что чувствовал', 'Подробно объяснил «почему» в последнем пункте', 'Почти не было долгих пауз'] },
        p3: { name: 'Part 3', min: 20, ok: 30, max: 75, hint: 'Мнение → объяснение → пример → оговорка (30–60 секунд).',
            check: ['Чётко высказал мнение', 'Объяснил причины или последствия', 'Привёл пример из жизни или своей страны', 'Обобщал, а не говорил только о себе', 'Признал другую точку зрения или сделал оговорку'] }
    };
    const spOptLoad = () => { try { return Object.assign({ mode: 'exam', theme: 'all', voice: true, rec: false }, JSON.parse(localStorage.getItem(SP_KEY) || '{}')); } catch (e) { return { mode: 'exam', theme: 'all', voice: true, rec: false }; } };
    const spOptSave = o => { try { localStorage.setItem(SP_KEY, JSON.stringify(o)); } catch (e) { /* ignore */ } };
    let spOpt = spOptLoad();
    let sp = null;       // { items: [{ part, q | card, theme }], pos, phase: 'prep'|'talk'|'review', startAt, endAt, spent, notes, audio, results }
    let spTick = 0, spRec = null;

    function spBuild() {
        const themes = spOpt.theme === 'all' ? spBank() : [spTheme(spOpt.theme)].filter(Boolean);
        const p1 = th => th.p1.map(q => ({ part: 'p1', q, theme: th }));
        const cards = th => th.cards.map(c => ({ part: 'p2', card: c, theme: th }));
        const p3 = th => th.cards.flatMap(c => c.p3.map(q => ({ part: 'p3', q, theme: th })));
        if (spOpt.mode === 'p1') return pick(themes.flatMap(p1), 8);
        if (spOpt.mode === 'p2') return pick(themes.flatMap(cards), 3);
        if (spOpt.mode === 'p3') return pick(themes.flatMap(p3), 6);
        // весь экзамен: 2 темы Part 1 по 4 вопроса (первая — о себе), карточка и её вопросы Part 3
        const intro = spBank().filter(t => ['workstudy', 'home', 'hometown'].includes(t.id));
        const t1 = spOpt.theme === 'all' ? pick(intro, 1)[0] : themes[0];
        const t2 = spOpt.theme === 'all' ? pick(spBank().filter(t => t !== t1), 1)[0] : null;
        const items = t2 ? [...pick(p1(t1), 4), ...pick(p1(t2), 4)] : pick(p1(t1), 6);
        const cardTheme = spOpt.theme === 'all' ? pick(spBank().filter(t => t !== t1), 1)[0] : themes[0];
        const card = pick(cards(cardTheme), 1)[0];
        return [...items, card, ...card.card.p3.map(q => ({ part: 'p3', q, theme: cardTheme }))];
    }
    const spItem = () => sp && sp.items[sp.pos];
    function spSay(it) { if (spOpt.voice && typeof window.speakText === 'function') window.speakText(it.card ? it.card.title : it.q); }

    function spStart() {
        const items = spBuild();
        if (!items.length) return;
        sp = { items, pos: 0, results: [] };
        spBegin();
    }
    // начало вопроса: Part 2 — подготовка, остальные — сразу ответ
    function spBegin() {
        const it = spItem();
        spRecStop(false);
        sp.notes = ''; sp.audio = null; sp.spent = 0; sp.checks = [];
        if (it.part === 'p2') { sp.phase = 'prep'; sp.endAt = Date.now() + SP_PART.p2.prep * 1000; }
        else { sp.phase = 'talk'; sp.startAt = Date.now(); spRecStart(); }
        render();
        spSay(it);
        spRunTick();
    }
    function spTalk() {   // Part 2: из подготовки — к речи
        sp.phase = 'talk'; sp.startAt = Date.now(); sp.endAt = Date.now() + SP_PART.p2.talk * 1000;
        spRecStart();
        render(); spRunTick();
    }
    function spDone() {
        if (!sp || sp.phase !== 'talk') return;
        sp.spent = Math.round((Date.now() - sp.startAt) / 1000);
        sp.phase = 'review';
        clearInterval(spTick);
        spRecStop(true);
        if (window.speechSynthesis) speechSynthesis.cancel();
        render();
    }
    function spNext() {
        const it = spItem();
        sp.results.push({ part: it.part, text: it.card ? it.card.title : it.q, spent: sp.spent, checks: sp.checks.length, of: SP_PART[it.part].check.length, skipped: !!sp.skipped });
        sp.skipped = false;
        sp.pos++;
        if (sp.audio) { URL.revokeObjectURL(sp.audio); sp.audio = null; }
        if (sp.pos < sp.items.length) spBegin(); else { sp.phase = 'end'; clearInterval(spTick); render(); }
    }
    function spSkip() {
        clearInterval(spTick); spRecStop(false);
        sp.spent = 0; sp.checks = []; sp.skipped = true;
        spNext();
    }
    function spQuit() {
        clearInterval(spTick); spRecStop(false);
        if (sp && sp.audio) URL.revokeObjectURL(sp.audio);
        if (window.speechSynthesis) speechSynthesis.cancel();
        sp = null;
    }
    function spRunTick() { clearInterval(spTick); spTick = setInterval(spPaintTime, 250); spPaintTime(); }
    function spPaintTime() {
        const el = document.getElementById('sp-time');
        if (!sp || !el) { clearInterval(spTick); return; }   // ушли со страницы тренажёра
        const it = spItem(), P = SP_PART[it.part];
        if (sp.phase === 'prep' || (sp.phase === 'talk' && it.part === 'p2')) {
            const left = sp.endAt - Date.now();
            el.textContent = mmss(left);
            if (left <= 0) { if (sp.phase === 'prep') spTalk(); else spDone(); }
            return;
        }
        const s = Math.floor((Date.now() - sp.startAt) / 1000);
        el.textContent = mmss(s * 1000);
        el.className = 'sp-time' + (s < P.min ? '' : s <= P.max ? ' ok' : ' long');
    }
    // запись ответа: только в памяти браузера, чтобы послушать себя
    async function spRecStart() {
        if (!spOpt.rec || !navigator.mediaDevices || !window.MediaRecorder) return;
        try {
            const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
            if (!sp || sp.phase !== 'talk') { stream.getTracks().forEach(t => t.stop()); return; }
            const chunks = [], mr = new MediaRecorder(stream);
            mr.ondataavailable = e => e.data.size && chunks.push(e.data);
            spRec = { mr, stream, chunks, keep: false };
            mr.onstop = () => {
                stream.getTracks().forEach(t => t.stop());
                if (spRec && spRec.mr === mr && spRec.keep && sp && chunks.length) {
                    sp.audio = URL.createObjectURL(new Blob(chunks, { type: mr.mimeType || 'audio/webm' }));
                    const box = document.getElementById('sp-audio');
                    if (box) box.innerHTML = `<audio controls src="${sp.audio}"></audio>`;
                }
                if (spRec && spRec.mr === mr) spRec = null;
            };
            mr.start();
            const st = document.getElementById('sp-recstate');
            if (st) st.textContent = '🔴 идёт запись';
        } catch (e) {
            const st = document.getElementById('sp-recstate');
            if (st) st.textContent = 'микрофон недоступен';
        }
    }
    function spRecStop(keep) {
        if (!spRec) return;
        spRec.keep = keep;
        try { if (spRec.mr.state !== 'inactive') spRec.mr.stop(); else spRec.stream.getTracks().forEach(t => t.stop()); } catch (e) { /* ignore */ }
    }

    function speakHtml(sk) {
        if (!sp) return spSetupHtml();
        if (sp.phase === 'end') return spEndHtml();
        const it = spItem(), P = SP_PART[it.part];
        const head = `
            <div class="arena-header">
                <button class="btn-secondary" data-sp="quit">← Выйти</button>
                <span class="badge">${P.name}${it.theme ? ' · ' + it.theme.icon + ' ' + h(it.theme.title) : ''}</span>
                <span>${sp.pos + 1} / ${sp.items.length}</span>
            </div>`;
        const ask = it.card
            ? `<div class="ie-cuecard sp-cue"><b>${h(it.card.title)}</b><p>You should say:</p><ul>${it.card.points.map(p => `<li>${h(p)}</li>`).join('')}</ul></div>`
            : `<p class="sp-q">🧑‍🏫 ${h(it.q)}</p>`;
        const tpl = sk.types.find(t => t.id === (it.part === 'p1' ? 'part1' : it.part === 'p2' ? 'part2' : 'part3'));
        const formula = tpl ? `<details class="sp-hint"><summary>💡 Подсказка: формула ответа</summary>${tpl.template.map(p => `<p>${h(p).replace(/\[([^\]]+)\]/g, '<span class="ie-ph">$1</span>')}</p>`).join('')}</details>` : '';
        let body;
        if (sp.phase === 'prep') body = `
            <p class="sp-phase">📝 Подготовка</p>
            <div class="sp-time" id="sp-time">${mmss(sp.endAt - Date.now())}</div>
            <p class="ie-note">${h(P.hint)}</p>
            <textarea class="sp-notes" id="sp-notes" rows="4" placeholder="Ключевые слова по пунктам карточки…">${h(sp.notes || '')}</textarea>
            ${formula}
            <div class="gr-row"><button class="btn-primary" data-sp="talk">🎙 Начать говорить</button></div>`;
        else if (sp.phase === 'talk') body = `
            <p class="sp-phase">🎙 Отвечайте вслух${it.part === 'p2' ? ' — осталось' : ''}</p>
            <div class="sp-time" id="sp-time">${it.part === 'p2' ? mmss(sp.endAt - Date.now()) : mmss(Date.now() - sp.startAt)}</div>
            <p class="ie-note">${h(P.hint)} ${spOpt.rec ? '<span id="sp-recstate" class="sp-rec">🎙 запись…</span>' : ''}</p>
            ${it.part === 'p2' && sp.notes ? `<div class="sp-notes-view">📝 ${h(sp.notes)}</div>` : ''}
            ${formula}
            <div class="gr-row gr-row-wrap">
                <button class="btn-primary" data-sp="done">✅ Я ответил</button>
                <button class="btn-secondary" data-sp="say">🔊 Повторить вопрос</button>
                <button class="btn-secondary" data-sp="skip">↷ Пропустить</button>
            </div>`;
        else {
            const s = sp.spent;
            const verdict = s < P.min ? ['bad', it.part === 'p2' ? 'Меньше минуты — старайтесь говорить почти все 2 минуты: добавляйте детали и чувства.' : 'Коротковато — добавьте причину и пример.']
                : s < P.ok ? ['warn', it.part === 'p2' ? 'Неплохо, но можно дольше: цель — почти 2 минуты.' : 'Нормально, но можно чуть развёрнутее.']
                : s <= P.max ? ['ok', 'Хорошая длина ответа.'] : ['warn', 'Длинновато: в Part 1 хватит 15–25 секунд, экзаменатору нужно успеть задать все вопросы.'];
            body = `
            <div class="gr-fb ${verdict[0] === 'ok' ? 'ok' : 'bad'} sp-review">
                <p class="gr-fb-title">⏱ ${mmss(s * 1000)} — ${verdict[1]}</p>
                <div id="sp-audio">${sp.audio ? `<audio controls src="${sp.audio}"></audio>` : spOpt.rec ? '<span class="ie-note">готовим запись…</span>' : ''}</div>
                <p class="ie-label">Проверьте себя честно:</p>
                <div class="sp-checks">${P.check.map((c, i) => `<label><input type="checkbox" data-sp-check="${i}"${sp.checks.includes(i) ? ' checked' : ''}> ${h(c)}</label>`).join('')}</div>
            </div>
            ${formula}
            <div class="gr-row"><button class="btn-primary" data-sp="next" id="sp-next">${sp.pos + 1 < sp.items.length ? 'Следующий вопрос →' : 'Результат'}</button></div>`;
        }
        return `${head}<div class="arena-card gr-card ie-card sp-card">${ask}${body}</div>`;
    }
    function spSetupHtml() {
        const opts = spBank().map(t => `<option value="${t.id}"${spOpt.theme === t.id ? ' selected' : ''}>${t.icon} ${h(t.title)}</option>`).join('');
        return `
            <p class="ie-lead">Тренажёр задаёт случайные вопросы, как экзаменатор: вопрос звучит вслух, вы отвечаете сами себе, а таймер показывает, хватает ли длины ответа. После каждого ответа — короткая самопроверка. Можно включить запись, чтобы послушать себя со стороны (запись остаётся только в браузере).</p>
            <div class="tips-card sp-setup">
                <p class="ie-label">Что тренируем</p>
                <div class="ie-chips sp-modes">${SP_MODES.map(([id, t, d]) => `<button class="tips-chip ie-chip${spOpt.mode === id ? ' active' : ''}" data-sp="mode" data-sp-mode="${id}">${t}<small>${h(d)}</small></button>`).join('')}</div>
                <p class="ie-label">Тема</p>
                <select id="sp-theme" class="sp-select"><option value="all">🎲 Все темы вперемешку</option>${opts}</select>
                <label class="sp-opt"><input type="checkbox" id="sp-voice"${spOpt.voice ? ' checked' : ''}> 🔊 Озвучивать вопросы</label>
                <label class="sp-opt"><input type="checkbox" id="sp-rec"${spOpt.rec ? ' checked' : ''}> 🎙 Записывать мои ответы, чтобы послушать</label>
                <div class="gr-row"><button class="btn-primary" data-sp="start">▶ Начать</button></div>
            </div>
            <p class="ie-note">Отвечайте вслух, даже если вы одни: в Speaking важна беглость, а её тренирует только речь. Вопросы по темам целиком — во вкладке «🎤 Вопросы по темам».</p>`;
    }
    function spEndHtml() {
        const r = sp.results, done = r.filter(x => !x.skipped);
        const total = done.reduce((s, x) => s + x.spent, 0);
        const chk = done.reduce((s, x) => s + x.checks, 0), of = done.reduce((s, x) => s + x.of, 0);
        const pct = of ? Math.round(chk / of * 100) : 0;
        return `
            <div class="arena-card gr-card">
                <h2>${pct >= 80 ? '🎉 Отличная практика!' : pct >= 50 ? '👍 Хорошая работа' : '🗣 Главное — говорить регулярно'}</h2>
                <p class="gr-score">${done.length} / ${r.length} <small>ответов</small></p>
                <p class="hint">Вы говорили ${mmss(total * 1000)} · самопроверка: ${pct}% пунктов выполнено</p>
                <ul class="sp-results">${r.map(x => `<li><span class="badge">${SP_PART[x.part].name}</span> ${h(x.text)} <small>${x.skipped ? 'пропущен' : mmss(x.spent * 1000) + ' · ' + x.checks + '/' + x.of}</small></li>`).join('')}</ul>
                <div class="gr-row gr-row-wrap">
                    <button class="btn-primary" data-sp="start">🔁 Ещё раз</button>
                    <button class="btn-secondary" data-sp="setup">⚙ Другие настройки</button>
                </div>
            </div>`;
    }
    function spAction(t) {
        const a = t.dataset.sp;
        if (a === 'mode') { spOpt.mode = t.dataset.spMode; spOptSave(spOpt); render(); return; }
        if (a === 'setup') {
            spQuit();
            if (t.dataset.spTheme) { spOpt.theme = t.dataset.spTheme; spOptSave(spOpt); }
            view.sub = 'speak'; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); return;
        }
        if (a === 'start') { spQuit(); spStart(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
        if (a === 'quit') { spQuit(); render(); return; }
        if (!sp) return;
        if (a === 'talk' && sp.phase === 'prep') spTalk();
        else if (a === 'done') spDone();
        else if (a === 'say') spSay(spItem());
        else if (a === 'skip') spSkip();
        else if (a === 'next' && sp.phase === 'review') spNext();
    }

    const DRILL_INFO = {
        order: ['🧱', 'Слова перемешаны: соберите предложение по порядку. Выделенная фраза из раздела «Фразы» идёт одним блоком.'],
        colloc: ['🔗', 'Какое слово сочетается, а какое лишнее: прилагательное + существительное, глагол + наречие, глагол + существительное, предлоги.'],
        transform: ['🔄', ''],
        paras: ['📑', 'Абзацы образца перемешаны: восстановите порядок — вступление, обзор или основная часть, заключение. Видно начало каждого абзаца. А ещё — предложения внутри абзаца: расставьте их так, чтобы мысль шла логично.'],
        linkers: ['🔀', 'Прочитайте два предложения и выберите связку для начала второго: противопоставление, добавление, следствие, пример…'],
        errors: ['🔍', 'В каждом предложении одна ошибка, типичная для русскоязычных: нажмите на неверное слово.'],
        chart: ['📊', 'Программа сама составляет утверждения по цифрам графиков из «Типов графиков». Решите, верно или нет: каждый раз новые.']
    };
    function drillHtml(sk) {
        const d = load();
        const count = (n, a, b, c) => `${n} ${plural(n, a, b, c)}`;
        const cards = drillUnits(sk).map(u => {
            const best = bestOf(d, u.id);
            const [ico, desc] = DRILL_INFO[u.kind];
            const n = u.kind === 'order' ? count(orderPool(sk).length, 'предложение', 'предложения', 'предложений')
                : u.kind === 'colloc' ? count(sk.colloc.length, 'сочетание', 'сочетания', 'сочетаний')
                : u.kind === 'transform' ? count(sk.transform.items.length, 'пара', 'пары', 'пар')
                : u.kind === 'paras' ? count(parasPool(sk).length + sentPool(sk).length, 'задание', 'задания', 'заданий')
                : u.kind === 'linkers' ? count(sk.linkers.items.length, 'задание', 'задания', 'заданий')
                : u.kind === 'errors' ? count(sk.errors.length, 'предложение', 'предложения', 'предложений')
                : count(chartsOf(sk).length, 'график', 'графика', 'графиков');
            return `<div class="gr-topic ie-set">
                <span class="gr-topic-title">${ico} ${h(u.title)}</span>
                <span class="gr-topic-sub">${h(desc || sk.transform.desc)}</span>
                <span class="gr-topic-meta">${n}${best ? ` · лучший результат ${best}%` : ''}</span>
                <span class="gr-bar"><span class="gr-fill" style="width:${best}%"></span></span>
                <span class="ie-set-btns"><button class="btn-primary" data-ie-train="${u.id}">🎯 Тренировка</button></span>
            </div>`;
        }).join('');
        const colloc = sk.colloc ? `
            <details class="tips-item ie-sample"><summary>🔗 Все сочетания</summary><ul class="ie-colloc">${sk.colloc.map(c => `
                <li><span>${gapLine(c.ex)}</span><span class="ie-colloc-ok">✅ ${h(c.ok.join(', '))}</span><span class="ie-colloc-bad">❌ ${h(c.bad.join(', '))}</span></li>`).join('')}</ul></details>` : '';
        const tr = sk.transform ? `
            <details class="tips-item ie-sample"><summary>🔄 ${h(sk.transform.title)}: все пары</summary><ul class="ie-colloc">${sk.transform.items.map(it => `
                <li><span>${h(it.a)}</span><span class="ie-colloc-ok">↔ ${h(it.b)}</span></li>`).join('')}</ul></details>` : '';
        return `
            <p class="ie-lead">Упражнения с точной проверкой: у каждого задания есть правильный ответ, программа сверяет ваш выбор с ним. Ошибки попадают в список «Над чем поработать».</p>
            <div class="gr-topics">${cards}</div>
            ${colloc}${tr}`;
    }

    // ---------- проверка своего текста (по правилам, без ИИ) ----------
    // sk.check = { kind: 'essay' | 'report' | 'letter', min, max, paras: [от, до], opinionTypes: [id типов, где нужна позиция] }
    // Тон письма — t.tone у типа ('formal' | 'semi' | 'informal'). Черновики — localStorage vm_ielts_draft (не синхронизируются).
    const DRAFT_KEY = 'vm_ielts_draft';
    const drafts = () => { try { return JSON.parse(localStorage.getItem(DRAFT_KEY)) || {}; } catch (e) { return {}; } };
    function saveDraft(id, patch) {
        const d = drafts();
        d[id] = Object.assign({ type: '', text: '' }, d[id] || {}, patch);
        try { localStorage.setItem(DRAFT_KEY, JSON.stringify(d)); } catch (e) { /* ignore */ }
    }
    const countWords = s => (s.trim() ? s.trim().split(/\s+/).filter(w => /[A-Za-z0-9]/.test(w)).length : 0);
    const paraList = s => s.split(/\n+/).map(x => x.trim()).filter(Boolean);
    const reEsc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

    // типичные ошибки: [выражение, как правильно]
    const ERR_RULES = [
        [/\b(?:increas|decreas|ris|ros|fell|fall|grew|grow|drop|declin)\w* on \d/i, 'на сколько — by: increased by 20%'],
        [/\bdespite of\b/i, 'despite без of (или in spite of)'],
        [/\b(?:informations|advices|knowledges|equipments|furnitures|evidences|homeworks|luggages)\b/i, 'неисчисляемое существительное — без -s'],
        [/\b(?:an?) (?:advice|information|furniture|equipment|homework|luggage)\b/i, 'неисчисляемое — без a / an'],
        [/\blook(?:ing|s)? forward to (?:hear|see|meet|receive|get|work|visit|speak)\b/i, 'look forward to + -ing: hearing'],
        [/\bdiscuss(?:es|ed|ing)? about\b/i, 'discuss без about'],
        [/\bemphasi[sz](?:e|es|ed|ing) on\b/i, 'emphasise без on'],
        [/\bthe amount of (?:people|cars|students|children|tourists|visitors|users|workers|households|countries|cities|employees)\b/i, 'исчисляемые — the number of'],
        [/\bin \d{4} year\b/i, 'in 1990, без year'],
        [/\bpeople (?:is|was|has|does|doesn't)\b/i, 'people — множественное число: people are / have'],
        [/\b(?:more|most) (?:better|worse|bigger|smaller|easier|harder|best|worst|cheaper)\b/i, 'двойное сравнение: better, а не more better'],
        [/\bexplain (?:me|him|her|us|them)\b/i, 'explain something to me'],
        [/\bsuggest(?:s|ed)? (?:me|him|her|us|them) to\b/i, 'suggest that I… / suggest doing'],
        [/\bdepend(?:s|ed|ing)? of\b/i, 'depend on'],
        [/\b(?:is|are|was|were) depend on\b/i, 'depend on или be dependent on'],
        [/\bsuffer(?:s|ed|ing)? of\b/i, 'suffer from'],
        [/\bcomplain(?:s|ed|ing)? on\b/i, 'complain about'],
        [/\bfrom [£$]?\d[\d,.]*%? until\b/i, 'from … to, а не until'],
        [/\bthe percent of\b/i, 'без числа — the percentage of'],
        [/\binterested on\b/i, 'interested in', 'lex'],
        [/\bI am interesting in\b/i, 'I am interested in'],
        [/\b(?:make|makes|made|making) (?:a )?research(?:es)?\b/i, 'do / carry out research', 'lex'],
        [/\b(?:do|does|did|doing) (?:a )?mistakes?\b/i, 'make a mistake', 'lex'],
        [/\b(?:prices?|numbers?|figures?|sales|rates?|levels?|temperatures?|profits?) raised\b/i, 'цифры rose (rise), а не raised'],
        [/\baffect on\b/i, 'effect on (существительное) или affect без on (глагол)'],
        [/\bin the other hand\b/i, 'on the other hand', 'lex'],
        [/\bon my opinion\b/i, 'in my opinion'],
        [/\baccording to me\b/i, 'in my opinion / I believe'],
        [/\bI am (?:agree|disagree)\b/i, 'I agree / I disagree без am'],
        [/\bgrateful if you can\b/i, 'I would be grateful if you could'],
        [/\b(?:letter|email) from \d{1,2}(?:st|nd|rd|th)? (?:January|February|March|April|May|June|July|August|September|October|November|December)\b/i, 'письмо от 5 мая — letter of 5 May'],
        [/\b(?:\d+|two|three|four|five|six|several|a few) (?:days|weeks|months|years) before(?=[.,;!]|\s*$)/i, 'назад от сегодняшнего дня — ago'],
        [/\b(?:can|must|should|could|might) to\b/i, 'после модального глагола — без to'],
        [/\b(?:protect|destroy|harm|damage|save) the nature\b/i, 'nature (природа) — без the', 'lex'],
        [/\bapologi[sz]e of\b/i, 'apologise for'],
        [/\b(?:people|children|students) (?:thinks|says|believes|wants|needs|likes|goes|gets|makes|prefers|spends|feels)\b/i, 'множественное число — глагол без -s: people think'],
        [/\b(?:it|he|she) don't\b/i, 'он / она / оно — doesn\'t'],
        [/\b(?:goverment|enviroment|wich|untill|recieve[sd]?|beleive[sd]?|adress|accomodation|occured|begining|tommorow|definately|neccessary|seperate|responsability|developement|advertisment|knowlege|bussiness|wheather|truely|arguement|independant)\b/i, 'орфография: проверьте написание слова', 'lex']
    ];
    // разговорное — только для формального текста
    const STYLE_RULES = [
        [/\b(?:a lot of|lots of)\b/i, 'разговорно: many / much / a large number of'],
        [/\bkids?\b/i, 'разговорно: children'],
        [/\bstuff\b/i, 'разговорно: things, items, belongings'],
        [/\b(?:gonna|wanna|gotta)\b/i, 'разговорная форма'],
        [/\b(?:okay|OK)\b/, 'разговорно'],
        [/\b(?:awesome|cool|guys)\b/i, 'разговорно'],
        [/\betc\.?(?=\s|$)/i, 'etc. в эссе лучше заменить: such as …'],
        [/\band so on\b/i, 'разговорно: such as …'],
        [/\bpretty (?:good|bad|much|big|hard|easy)\b/i, 'pretty = «довольно» (разговорно): quite / fairly'],
        [/\bget(?:s|ting)? (?:better|worse)\b/i, 'get better → improve, get worse → deteriorate'],
        [/!/, 'восклицательный знак — не для формального текста']
    ];
    const CONTRACTION = /\b(?:\w+n't|(?:it|that|there|what|here|he|she|who|let|where)'s|(?:I|you|we|they)'(?:m|re|ve|ll|d)|(?:he|she|it)'(?:ll|d))\b/gi;
    const LINKERS = ['however', 'moreover', 'furthermore', 'in addition', 'therefore', 'as a result', 'consequently', 'for example', 'for instance',
        'on the other hand', 'in contrast', 'by contrast', 'nevertheless', 'although', 'whereas', 'firstly', 'secondly', 'finally', 'similarly',
        'overall', 'in conclusion', 'to sum up', 'thus', 'hence', 'meanwhile', 'in particular', 'not only', 'what is more', 'even so', 'despite'];
    const REPORT_LINKERS = ['while', 'compared with', 'compared to', 'respectively', 'next', 'once', 'after which', 'in the following stage',
        'followed by', 'in comparison', 'first', 'then', 'subsequently', 'likewise'];
    const WEAK_WORDS = new Set(['big', 'good', 'bad', 'thing', 'things', 'very', 'really', 'huge', 'get', 'got', 'lots', 'stuff', 'nice', 'kids', 'tell', 'want', 'buy', 'fix', 'thanks', 'asap']);
    const STOP = new Set(('this that these those with from have has had were was been being their there they them then than what which when where while '
        + 'would could should will shall into onto about also very more most much many some such only other others each every both just over '
        + 'your yours ours mine because however although whereas therefore thus hence does doing done make made like well even still after before '
        + 'between during through under above below again further once here because these upon whom whose itself themselves people').split(' '));
    const CLOSE_RE = /^(yours faithfully|yours sincerely|kind regards|best regards|warm regards|regards|best wishes|lots of love|love|all the best|take care|cheers|see you soon)\b[,.!]?\s*(.*)$/i;

    function runCheck(sk, text, t) {
        const c = sk.check, kind = c.kind, tone = (t && t.tone) || 'formal';
        const items = [], marks = [];
        // pen — штраф к критериям для примерной оценки: { ta, cc, lr, gr, cap: { ta: 5 } }
        const add = (s, title, d, pen) => items.push({ s, title, d: d || '', pen });
        const norm = text.replace(/[’‘]/g, "'");
        const find = (re, cls, title) => {
            const r = new RegExp(re.source, re.flags.replace('g', '') + 'g'), out = [];
            let m;
            while ((m = r.exec(norm))) {
                if (!m[0]) { r.lastIndex++; continue; }
                marks.push({ a: m.index, b: m.index + m[0].length, cls, title });
                out.push(m[0]);
            }
            return out;
        };
        const uniq = a => [...new Set(a.map(x => x.toLowerCase()))];
        const n = countWords(text), paras = paraList(text);
        const sentences = norm.split(/(?<=[.!?])\s+/).filter(s => countWords(s) > 0);

        // 1. объём
        if (n < c.min) add('bad', `Объём: ${n} ${plural(n, 'слово', 'слова', 'слов')}`, `Нужно не меньше ${c.min}. Короткий ответ снижает балл за выполнение задания.`,
            n < c.min * 0.5 ? { ta: 2, cap: { ta: 4, cc: 5, lr: 5, gr: 5 } } : n < c.min * 0.8 ? { ta: 1.5 } : { ta: 1 });
        else if (n > c.max) add('warn', `Объём: ${n} слов`, `Минимум ${c.min}; писать больше ${c.max} нет смысла — время нужнее для проверки.`);
        else add('ok', `Объём: ${n} слов`, `Норма: от ${c.min}.`);

        // 2. структура
        if (kind === 'letter') checkLetter(norm, paras, tone, add);
        else {
            if (paras.length <= 1) add('bad', 'Нет абзацев', `Разбейте текст на ${c.paras[0]}–${c.paras[1]} абзаца (Enter между абзацами): без абзацев снижают балл за связность.`, { cc: 2, cap: { cc: 5 } });
            else if (paras.length < c.paras[0] || paras.length > c.paras[1]) add('warn', `Абзацев: ${paras.length}`, `Обычно их ${c.paras[0]}–${c.paras[1]}: ${kind === 'essay' ? 'вступление, 2–3 абзаца с аргументами, заключение' : 'вступление, обзор, 1–2 абзаца с деталями'}.`, { cc: 0.5 });
            else add('ok', `Абзацев: ${paras.length}`, 'Структура по абзацам в порядке.');
        }

        // 3. по виду задания
        if (kind === 'report') {
            const ov = sentences.find(s => /^(overall|in general|it is clear that|generally|in summary|it is evident that)\b/i.test(s.trim()) || /\boverall,/i.test(s));
            if (!ov) add('bad', 'Нет обзора', 'Начните второй абзац с Overall, … и опишите главные тенденции без цифр. Без обзора балл за Task Achievement обычно не выше 5.', { ta: 1.5, cap: { ta: 5 } });
            else if (/\d+(?:[.,]\d+)?\s*(?:%|per cent|million|thousand|hours|units|tonnes)|[£$]\d/i.test(ov)) add('warn', 'В обзоре есть цифры', `«${ov.trim().slice(0, 80)}…» — в обзоре только общая картина, цифры — в абзацах с деталями.`, { ta: 0.5 });
            else add('ok', 'Обзор есть', ov.trim().slice(0, 100) + (ov.length > 100 ? '…' : ''));
            const op = find(/\b(?:I think|I believe|in my opinion|I feel|in my view|personally)\b/i, 'ie-m-err', 'в Task 1 нет мнения');
            if (op.length) add('bad', 'Мнение в отчёте', `${uniq(op).join(', ')} — в Task 1 только то, что видно на графике.`, { ta: 1 });
            const cause = find(/\b(?:because|due to|the reason (?:is|was|for))\b/i, 'ie-m-style', 'причины в Task 1 не объясняют');
            if (cause.length) add('warn', 'Объяснение причин', `${uniq(cause).join(', ')} — догадки о причинах в Task 1 не нужны: описывайте только данные.`, { ta: 0.5 });
            if (/\b(?:in conclusion|to conclude)\b/i.test(norm)) { find(/\b(?:in conclusion|to conclude)\b/i, 'ie-m-style', 'вместо заключения — обзор'); add('warn', 'Заключение в Task 1', 'In conclusion здесь не нужен: главное уже сказано в обзоре.'); }
            const first = paras[0] || '';
            if (!/^the (?:line |bar |pie |two |three )?(?:graph|chart|charts|table|diagram|maps?|figure|illustration|pie charts)\b/i.test(first)) add('warn', 'Начало отчёта', 'Обычно отчёт начинают так: The graph / chart / table / diagram / maps …', { ta: 0.5 });
            const tid = t && t.id;
            if (tid === 'process') {
                const pas = (norm.match(/\b(?:is|are)\s+(?:then\s+)?(?:\w+ed|built|made|taken|sent|cut|put|sold|given|kept|held|shown|known|done|frozen|chosen|brought|ground|thrown|drawn|grown|poured)\b/gi) || []).length;
                if (pas < 3) add('warn', 'Мало пассива', 'В описании процесса главная грамматика — пассив: is collected, are washed.', { gr: 0.5 });
                else add('ok', `Пассив: ${pas}`, 'Процесс описан в пассиве.');
            } else if (tid === 'map') {
                const pas = (norm.match(/\b(?:has|have) been \w+|\b(?:was|were) \w+(?:ed|built|made)\b/gi) || []).length;
                if (pas < 2) add('warn', 'Мало пассива', 'Изменения на карте описывают пассивом: has been replaced, was built.', { gr: 0.5 });
                else add('ok', `Пассив: ${pas}`, 'Изменения описаны в пассиве.');
            } else {
                const nums = (norm.match(/\b\d[\d,.]*%?/g) || []).length;
                if (nums < 3) add('bad', `Цифр: ${nums}`, 'Подкрепите описание цифрами с графика: без данных отчёт не засчитают полностью.', { ta: 1, cap: { ta: 5 } });
                else add('ok', `Цифр: ${nums}`, 'Детали подкреплены данными.');
                if (!/\b(?:projected|expected|predicted|forecast|will)\b/i.test(norm)) {
                    const pres = find(/\b(?:increases|decreases|rises|falls|grows|drops|declines|fluctuates)\b/i, 'ie-m-err', 'прошлые годы — прошедшее время');
                    if (pres.length) add('warn', 'Время глаголов', `${uniq(pres).join(', ')} — если годы на графике в прошлом, нужно прошедшее время: rose, fell.`, { gr: 0.5 });
                }
            }
        }
        if (kind === 'essay') {
            const last = paras[paras.length - 1] || '';
            const CONC = /\b(?:in conclusion|to conclude|to sum up|in summary|all in all|to summari[sz]e)\b/i;
            if (CONC.test(last)) add('ok', 'Заключение есть', 'Последний абзац подводит итог.');
            else if (CONC.test(norm)) add('warn', 'Заключение не в конце', 'In conclusion / To sum up — в начале последнего абзаца.', { cc: 0.5 });
            else add('bad', 'Нет заключения', 'Добавьте последний абзац: In conclusion, … — повторите позицию другими словами.', { ta: 1, cc: 0.5 });
            if (t && (c.opinionTypes || []).includes(t.id)) {
                if (/\b(?:I (?:strongly |firmly |would )?(?:believe|think|agree|disagree|argue|feel)|in my (?:opinion|view)|my view is|from my perspective)\b/i.test(norm)) add('ok', 'Позиция обозначена', 'В эссе-мнении позиция видна.');
                else add('warn', 'Позиция не обозначена', 'В этом типе эссе нужна ясная позиция: I strongly believe that… / In my view, … — во вступлении и заключении.', { ta: 1 });
            }
            const you = find(/\byou(?:r)?\b/i, 'ie-m-style', 'не обращайтесь к читателю');
            if (you.length >= 3) add('warn', `Обращение к читателю: ${you.length}`, 'you / your — разговорный приём. Пишите people, individuals, one.', { lr: 0.5 });
            const qm = (norm.match(/\?/g) || []).length;
            if (qm) add('warn', 'Вопросы в тексте', 'Риторические вопросы в академическом эссе лучше заменить утверждениями.');
        }

        // 4. стиль: сокращения и разговорные слова
        if (tone !== 'informal') {
            const con = find(CONTRACTION, 'ie-m-style', 'без сокращений');
            if (con.length) add(tone === 'semi' ? 'warn' : 'bad', `Сокращения: ${con.length}`, `${uniq(con).slice(0, 6).join(', ')} — в ${tone === 'semi' ? 'полуформальном письме лучше без них' : 'формальном тексте пишут полностью: do not, it is'}.`,
                tone === 'semi' ? null : { lr: 0.5, ta: kind === 'letter' ? 0.5 : 0 });
            else add('ok', 'Без сокращений', 'Формальный стиль выдержан.');
            const st = [];
            STYLE_RULES.forEach(([re, why]) => { const f = find(re, 'ie-m-style', why); if (f.length) st.push(`${uniq(f)[0]} (${why})`); });
            if (st.length) add('warn', 'Разговорные слова', st.slice(0, 6).join('; '), { lr: st.length >= 3 ? 1 : 0.5, ta: kind === 'letter' && tone === 'formal' ? 0.5 : 0 });
        }

        // 5. типичные ошибки
        const errs = [];
        let errN = 0, errLex = 0;
        ERR_RULES.forEach(([re, fix, type]) => {
            const f = find(re, 'ie-m-err', fix);
            errN += f.length;
            if (type === 'lex') errLex += f.length;
            uniq(f).forEach(x => errs.push(`«${x}»${f.filter(y => y.toLowerCase() === x).length > 1 ? ' ×' + f.filter(y => y.toLowerCase() === x).length : ''} → ${fix}`));
        });
        const dens = (errN - errLex) / Math.max(n, 1) * 100;
        if (errs.length) add('bad', `Возможные ошибки: ${errN}`, errs.slice(0, 8).join('; '),
            { gr: dens === 0 ? 0 : dens < 1 ? 0.5 : dens < 2 ? 1 : dens < 3 ? 1.5 : 2, lr: Math.min(1.5, errLex * 0.5) });
        else add('ok', 'Типичных ошибок не найдено', 'Проверены ошибки из списков приложения (предлоги, неисчисляемые, кальки с русского). Остальное программа не видит.');

        // 6. связки и повторы (эссе и отчёт)
        if (kind !== 'letter') {
            const low = norm.toLowerCase();
            const used = (kind === 'report' ? LINKERS.concat(REPORT_LINKERS) : LINKERS).filter(l => new RegExp('\\b' + reEsc(l) + '\\b').test(low));
            const over = used.filter(l => (low.match(new RegExp('\\b' + reEsc(l) + '\\b', 'g')) || []).length >= 3);
            if (used.length < 3) add('warn', `Связок: ${used.length}`, 'Добавьте связки: However, Moreover, As a result, For example, By contrast…', { cc: 1 });
            else add('ok', `Связок: ${used.length}`, used.join(', '));
            if (over.length) add('warn', 'Повтор связок', `${over.join(', ')} — три раза и больше: замените синонимом.`, { cc: 0.5 });
        }
        // слова темы из задания (question, график, этапы) повторяются естественно — для них порог вдвое выше
        const taskWords = new Set(((t && [t.question, t.card && t.card.title, t.chart && JSON.stringify([t.chart.title, t.chart.head, t.chart.rows]), (t.flow || []).join(' ')].join(' ')) || '')
            .toLowerCase().match(/[a-z]+/g) || []);
        const wordsLow = (norm.toLowerCase().match(/[a-z]+/g) || []).filter(w => w.length >= 4 && !STOP.has(w));
        const freq = {};
        wordsLow.forEach(w => { freq[w] = (freq[w] || 0) + 1; });
        const lim = Math.max(5, Math.round(n / 40));
        const reps = Object.entries(freq).filter(([w, k]) => k >= (taskWords.has(w) || taskWords.has(w.replace(/s$/, '')) ? lim * 2 : lim)).sort((a, b) => b[1] - a[1]).slice(0, 5);
        if (reps.length) add('warn', 'Частые повторы', reps.map(([w, k]) => `${w} × ${k}`).join(', ') + ' — замените часть синонимами или местоимениями.', { lr: reps.length >= 3 ? 1 : 0.5 });

        // 7. предложения
        if (sentences.length) {
            const lens = sentences.map(countWords), avg = Math.round(lens.reduce((a, b) => a + b, 0) / lens.length);
            const long = lens.filter(x => x > 40).length;
            const complex = (norm.match(/\b(?:which|who|whom|whose|where|that|although|because|while|whereas|if|when|unless|since|so that|once|after|before|until)\b/gi) || []).length;
            if (long) add('warn', `Очень длинных предложений: ${long}`, 'Больше 40 слов: в таких легко потерять грамматику. Разделите.', { gr: 0.5 });
            if (avg < 10 && kind !== 'letter') add('warn', `Короткие предложения (в среднем ${avg} слов)`, 'Добавьте сложные предложения с which, although, because, while.', { gr: 1 });
            else if (complex < (kind === 'report' ? 2 : 3) && kind !== 'letter') add('warn', 'Мало сложных предложений', 'Для балла за грамматику нужны придаточные: which, although, because, if, when.', { gr: 1 });
            else add('ok', `Предложения: в среднем ${avg} слов`, `Связующих слов придаточных: ${complex}.`);
        }

        // 8. копирование задания
        const q = t && (t.question || (t.card && t.card.title));
        if (q && kind !== 'letter') {
            const tok = s => (s.toLowerCase().match(/[a-z0-9']+/g) || []);
            const qt = tok(q), qs = new Set();
            // совпадения по 6 слов подряд: короткие общие куски («the number of visitors») не считаем копией
            const N = 6;
            for (let i = 0; i + N <= qt.length; i++) qs.add(qt.slice(i, i + N).join(' '));
            // смотрим только вступление: в заключении повторить тезис нормально
            const tt = tok(paras[0] || '');
            let hits = 0;
            for (let i = 0; i + N <= tt.length; i++) if (qs.has(tt.slice(i, i + N).join(' '))) hits++;
            if (hits >= 2) add('warn', 'Похоже на копию задания', 'Во вступлении есть куски задания слово в слово. Перефразируйте: скопированные слова не засчитываются в объём.', { ta: 0.5, lr: 0.5 });
            else add('ok', 'Задание перефразировано', 'Длинных совпадений с текстом задания нет.');
        }

        // 9. фразы из раздела «Фразы» и подсказки «простое → точное»
        const keys = [...new Set((sk.sets || []).flatMap(s => s.items.map(it => keyOf(it.ex))))]
            .filter(k => k && !/…/.test(k) && (k.includes(' ') || k.length >= 6)).sort((a, b) => b.length - a.length);
        const got = [];
        keys.forEach(k => { const f = find(new RegExp('(?<![A-Za-z])' + reEsc(k.replace(/[’]/g, "'")) + '(?![A-Za-z])', 'i'), 'ie-m-ok', 'фраза из раздела «Фразы»'); if (f.length) got.push(k); });
        if (got.length >= 5) add('ok', `Фраз из раздела «Фразы»: ${got.length}`, got.slice(0, 12).join(', '));
        else add('warn', `Фраз из раздела «Фразы»: ${got.length}`, got.length ? got.join(', ') + '. Попробуйте добавить ещё.' : 'Используйте выражения из раздела «Фразы»: они выделятся зелёным.', { lr: got.length < 2 ? 1 : 0.5 });
        if (tone !== 'informal' && sk.upgrades) {
            const ups = [];
            sk.upgrades.forEach(u => {
                // только явно простые слова и обороты: обычные many, show, need в нормальном тексте не ошибка
                if (!u.s.includes(' ') && !WEAK_WORDS.has(u.s.toLowerCase())) return;
                const f = find(new RegExp('\\b' + reEsc(u.s) + '\\b', 'i'), 'ie-m-up', `можно точнее: ${u.b}`);
                if (f.length) ups.push(`${u.s} → ${u.b}`);
            });
            if (ups.length) add('warn', 'Можно точнее', [...new Set(ups)].slice(0, 8).join(', '), ups.length >= 3 ? { lr: 0.5 } : null);
        }
        return { items, marks };
    }

    function checkLetter(norm, lines, tone, add) {
        const sal = /^dear\s+(.+?)[,.]?$/i.exec(lines[0] || '');
        if (!sal) { add('bad', 'Нет обращения', 'Письмо начинается с обращения: Dear Sir or Madam, / Dear Mr Brown, / Dear Kate,', { ta: 0.5 }); }
        const ci = lines.findIndex((l, i) => i > 0 && CLOSE_RE.test(l));
        const cm = ci >= 0 ? CLOSE_RE.exec(lines[ci]) : null;
        if (!cm) add('bad', 'Нет концовки', 'Закончите письмо: Yours faithfully, / Yours sincerely, / Kind regards, / Best wishes, и подпишитесь.', { ta: 0.5 });
        const salType = !sal ? null : /^(sir|madam|sir or madam|sir\/madam)$/i.test(sal[1].trim()) ? 'unknown' : /^(mr|mrs|ms|miss|dr)\.?\s+\S+/i.test(sal[1]) ? 'surname' : 'first';
        const close = cm ? cm[1].toLowerCase() : '';
        const closeType = !cm ? null : close === 'yours faithfully' ? 'unknown' : /sincerely|regards/.test(close) ? 'surname' : 'first';
        if (sal && cm) {
            const okPair = (salType === 'unknown' && closeType === 'unknown') || (salType === 'surname' && closeType === 'surname') || (salType === 'first' && (closeType === 'first' || /kind regards|best regards/.test(close)));
            const hint = { unknown: 'Dear Sir or Madam → Yours faithfully', surname: 'Dear Mr Brown → Yours sincerely / Kind regards', first: 'Dear Kate → Best wishes / Lots of love' }[salType];
            if (okPair) add('ok', 'Обращение и концовка подходят', `${lines[0]} … ${cm[1]}`);
            else add('bad', 'Обращение и концовка не пара', `${lines[0]} … ${cm[1]}. Правильно: ${hint}.`, { ta: 0.5 });
        }
        if (sal) {
            if (tone === 'formal' && salType === 'first') add('warn', 'Обращение по имени', 'В формальном письме обращаются Dear Sir or Madam или Dear Mr / Ms + фамилия.', { ta: 0.5 });
            if (tone === 'informal' && salType !== 'first') add('warn', 'Слишком официальное обращение', 'Другу пишут Dear Kate, (по имени).', { ta: 0.5 });
        }
        if (cm) {
            const sig = (cm[2] || lines[ci + 1] || '').trim();
            const sw = sig ? sig.split(/\s+/).length : 0;
            if (!sig) add('warn', 'Нет подписи', 'После концовки — подпись.');
            else if (tone !== 'informal' && sw < 2) add('warn', 'Подпись', 'В формальном письме подписываются именем и фамилией: Anna Smirnova.');
            else if (tone === 'informal' && sw >= 2) add('warn', 'Подпись', 'Другу достаточно имени.');
            else add('ok', 'Подпись в порядке', sig);
        }
        if (/\bmy name is\b/i.test(norm)) add('warn', 'Представляться не нужно', 'My name is… в письме лишнее: имя есть в подписи. Начните сразу с цели письма.');
        const body = lines.slice(sal ? 1 : 0, ci >= 0 ? ci : lines.length);
        if (body.length < 3) add('warn', `Абзацев в основной части: ${body.length}`, 'В задании три пункта — удобнее раскрыть каждый в отдельном абзаце.', { ta: 1, cc: 0.5 });
        else add('ok', `Абзацев в основной части: ${body.length}`, 'Проверьте сами, что каждый из трёх пунктов задания раскрыт.');
        if (tone !== 'informal') {
            if (/\b(?:I am writing|I'm writing|I am contacting|I would like to|thank you for|I am getting in touch)\b/i.test(body[0] || '')) add('ok', 'Цель письма в начале', (body[0] || '').slice(0, 90) + '…');
            else add('warn', 'Цель письма', 'В первом предложении скажите, зачем пишете: I am writing to complain about / enquire about…', { ta: 0.5 });
            if (tone === 'formal') {
                if (/\b(?:I would be grateful|I would appreciate|could you|would it be possible|I would like you to)\b/i.test(norm)) add('ok', 'Вежливая просьба есть', 'I would be grateful if you could… — то, что нужно.');
                else add('warn', 'Нет вежливой просьбы', 'Скажите, чего вы ждёте: I would be grateful if you could… / Could you please…?', { ta: 0.5 });
            }
        } else {
            if (!CONTRACTION.test(norm)) add('warn', 'Звучит официально', 'В письме другу естественны сокращения: I\'m, can\'t, it\'s.', { ta: 0.5 });
            CONTRACTION.lastIndex = 0;
            if (/\b(?:I am writing to inform you|Yours faithfully|Dear Sir or Madam)\b/i.test(norm)) add('warn', 'Официальные фразы', 'Другу так не пишут: замените на живые фразы — Guess what? / I\'m writing to let you know…', { ta: 0.5 });
        }
    }

    function markHtml(text, marks) {
        const prio = { 'ie-m-err': 3, 'ie-m-style': 2, 'ie-m-up': 1, 'ie-m-ok': 0 };
        const acc = [];
        marks.slice().sort((x, y) => prio[y.cls] - prio[x.cls] || (y.b - y.a) - (x.b - x.a)).forEach(m => { if (!acc.some(o => m.a < o.b && o.a < m.b)) acc.push(m); });
        acc.sort((x, y) => x.a - y.a);
        let out = '', pos = 0;
        acc.forEach(m => { out += h(text.slice(pos, m.a)) + `<mark class="${m.cls}" title="${h(m.title)}">${h(text.slice(m.a, m.b))}</mark>`; pos = m.b; });
        return (out + h(text.slice(pos))).replace(/\n/g, '<br>');
    }

    // Примерная оценка по 4 критериям. Каждый начинается с 7.0 (выше по формальным признакам не подтвердить),
    // из него вычитаются штрафы pen найденных замечаний, потом применяются потолки cap; итог не ниже 3.
    const BAND_TOP = 7;
    function bandOf(sk, items) {
        const crit = [
            ['ta', sk.check.kind === 'essay' ? 'Task Response' : 'Task Achievement', 'выполнение задания'],
            ['cc', 'Coherence and Cohesion', 'связность и структура'],
            ['lr', 'Lexical Resource', 'словарный запас'],
            ['gr', 'Grammatical Range and Accuracy', 'грамматика']
        ].map(([k, en, ru]) => {
            let v = BAND_TOP, cap = BAND_TOP;
            const why = [];
            items.forEach(x => {
                if (!x.pen) return;
                if (x.pen[k]) { v -= x.pen[k]; why.push(`${x.title} −${String(x.pen[k]).replace('.', ',')}`); }
                if (x.pen.cap && x.pen.cap[k] && x.pen.cap[k] < cap) { cap = x.pen.cap[k]; why.push(`${x.title}: не выше ${cap}`); }
            });
            return { k, en, ru, v: Math.max(3, Math.min(v, cap)), why };
        });
        const avg = crit.reduce((a, c) => a + c.v, 0) / 4;
        return { crit, band: Math.floor(avg * 2) / 2 };
    }
    const fmtBand = v => v.toFixed(1).replace('.', ',');

    function bandHtml(sk, items) {
        const b = bandOf(sk, items);
        const lo = Math.max(3, b.band - 0.5), hi = Math.min(9, b.band + 0.5);
        const lvl = b.band >= 6.5 ? 'hi' : b.band >= 5.5 ? 'mid' : 'lo';
        const task = sk.check.kind === 'essay' ? 'Task 2' : 'Task 1';
        return `
            <div class="ie-score ie-score-${lvl}">
                <div class="ie-score-main"><span class="ie-score-num">≈ ${fmtBand(b.band)}</span><span class="ie-score-cap">примерный балл за ${task}<br><small>диапазон ${fmtBand(lo)}–${fmtBand(hi)}</small></span></div>
                <div class="ie-score-crit">${b.crit.map(c => `
                    <details class="ie-score-row"><summary><span>${h(c.en)} <small>· ${c.ru}</small></span><b>${fmtBand(c.v)}</b></summary>
                    <p>${c.why.length ? h(c.why.join('; ')) : 'Формальных замечаний нет.'}</p></details>`).join('')}</div>
                <p class="ie-score-warn">⚠️ <b>Это не официальная оценка.</b> Балл рассчитан по шаблонам и формальным признакам: объём, структура, связки, типичные ошибки, фразы из приложения. Смысл, логику аргументов, точность данных и раскрытие задания программа не понимает, поэтому настоящий балл экзаменатора может заметно отличаться в обе стороны. Выше ${fmtBand(BAND_TOP)} программа не ставит: высокие баллы зависят от того, что проверить по правилам нельзя.${task === 'Task 1' ? ' В итоговом балле за Writing Task 2 весит вдвое больше, чем Task 1.' : ''}</p>
            </div>`;
    }

    function checkResultHtml(sk, text, t) {
        if (countWords(text) < 20) return '<p class="ie-note">Напишите хотя бы пару абзацев (от 20 слов), чтобы было что проверять.</p>';
        const r = runCheck(sk, text, t);
        const order = { bad: 0, warn: 1, ok: 2 };
        const items = r.items.slice().sort((a, b) => order[a.s] - order[b.s]);
        const cnt = s => items.filter(x => x.s === s).length;
        const ico = { ok: '✅', warn: '⚠️', bad: '❌' };
        return `${bandHtml(sk, r.items)}
            <div class="ie-res-sum"><span class="ok">✅ ${cnt('ok')}</span><span class="warn">⚠️ ${cnt('warn')}</span><span class="bad">❌ ${cnt('bad')}</span></div>
            <ul class="ie-res">${items.map(x => `<li class="${x.s}"><b>${ico[x.s]} ${h(x.title)}</b>${x.d ? `<span>${h(x.d)}</span>` : ''}</li>`).join('')}</ul>
            <h3 class="ie-h">Ваш текст с подсветкой</h3>
            <p class="ie-mark-legend"><mark class="ie-m-err">ошибка</mark> <mark class="ie-m-style">стиль</mark> <mark class="ie-m-up">можно точнее</mark> <mark class="ie-m-ok">фраза из раздела</mark> <small>наведите или нажмите, чтобы увидеть подсказку</small></p>
            <p class="ie-tip" id="ie-tip" hidden></p>
            <div class="ie-marked">${markHtml(text.replace(/[’‘]/g, "'"), r.marks)}</div>
            <p class="ie-note">Программа проверяет форму: объём, структуру, стиль, типичные ошибки, связки, повторы. Логику, аргументы и раскрытие пунктов задания она не оценивает — сверьтесь с чек-листом в разделе «О задании».</p>`;
    }

    function checkHtml(sk) {
        const c = sk.check, d = drafts()[sk.id] || { type: '', text: '' };
        const t = sk.types.find(x => x.id === d.type);
        let task = '';
        if (t) {
            if (t.card) task += `<div class="ie-cuecard"><b>${h(t.card.title)}</b><p>${h(t.card.lead || '')}</p><ul>${t.card.points.map(p => `<li>${h(p)}</li>`).join('')}</ul>${t.card.begin ? `<p>${h(t.card.begin)}</p>` : ''}</div>`;
            else if (t.question) task += `<blockquote class="ie-question">${h(t.question)}</blockquote>`;
            if (t.chart) task += `<div class="ie-chart">${chartPic(t.chart)}</div>`;
            if (t.flow) task += `<div class="ie-chart"><p class="ie-chart-title">${h(t.flowTitle || '')}</p><ol class="ie-flow">${t.flow.map(s => `<li>${h(s)}</li>`).join('')}</ol></div>`;
        }
        const n = countWords(d.text), p = paraList(d.text).length;
        return `
            <p class="ie-lead">Напишите свой ответ — программа проверит его по правилам: объём, абзацы, ${c.kind === 'report' ? 'обзор, цифры, отсутствие мнения' : c.kind === 'letter' ? 'обращение и концовку, тон, цель письма' : 'заключение, позицию'}, стиль, типичные ошибки, связки и повторы. Черновик сохраняется на этом устройстве.</p>
            <label class="ie-label" for="ie-task">Задание</label>
            <select id="ie-task" class="ie-select">
                <option value="">— своя тема, без задания —</option>
                ${sk.types.map(x => `<option value="${x.id}"${x.id === d.type ? ' selected' : ''}>${x.icon} ${h(x.title)} · ${h(x.ru)}</option>`).join('')}
            </select>
            ${task}
            <div class="ie-timer${timerCls(sk)}" id="ie-timer">${timerInner(sk)}</div>
            <textarea id="ie-text" class="ie-textarea" rows="14" spellcheck="false" placeholder="${c.kind === 'letter' ? 'Dear …,' : 'The …'} Пишите абзацы, разделяя их Enter.">${h(d.text)}</textarea>
            <p class="ie-count" id="ie-count">${countLine(c, n, p)}</p>
            <div class="gr-row gr-row-wrap">
                <button class="btn-primary" data-ie-runcheck>✅ Проверить</button>
                ${t && t.sample ? '<button class="btn-secondary" data-ie-sample>📄 Вставить образец</button>' : ''}
                <button class="btn-secondary" data-ie-clear>🗑 Очистить</button>
            </div>
            <div id="ie-check-res" class="ie-check-res"></div>`;
    }
    const countLine = (c, n, p) => `Слов: <b class="${n >= c.min ? 'ok' : ''}">${n}</b> из ${c.min}+ · абзацев: ${p}`;

    // ---------- таймер как на экзамене: Task 1 — 20 минут, Task 2 — 40 ----------
    // Один таймер на всё приложение (в памяти, не сохраняется): идёт и при переходе на другие экраны.
    let timer = null;   // { skill, total, left, endAt, running, done, words }
    let timerTick = 0;
    const timerMin = sk => (sk.check.kind === 'essay' ? 40 : 20);
    const mmss = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
    function timerLeft() { return timer.running ? timer.endAt - Date.now() : timer.left; }

    function timerInner(sk) {
        const min = timerMin(sk);
        if (!timer || timer.skill !== sk.id) {
            return `<span class="ie-timer-time">${min}:00</span>
                <span class="ie-timer-note">на экзамене на ${sk.check.kind === 'essay' ? 'Task 2' : 'Task 1'} — ${min} минут</span>
                <button class="btn-secondary" data-ie-timer="start">⏱ Засечь время</button>`;
        }
        if (timer.done) {
            return `<span class="ie-timer-time">0:00</span>
                <span class="ie-timer-note"><b>⏰ Время вышло.</b> За ${min} минут — ${timer.words} ${plural(timer.words, 'слово', 'слова', 'слов')} (нужно ${sk.check.min}+). Можно дописать и проверить.</span>
                <button class="btn-secondary" data-ie-timer="reset">↺ Заново</button>`;
        }
        const left = timerLeft();
        return `<span class="ie-timer-time">${mmss(left)}</span>
            <span class="ie-timer-note">${timer.running ? (left < 5 * 60000 ? 'осталось меньше 5 минут — пора заканчивать и перечитать' : 'время идёт') : 'пауза'}</span>
            <button class="btn-secondary" data-ie-timer="${timer.running ? 'pause' : 'go'}">${timer.running ? '⏸ Пауза' : '▶ Дальше'}</button>
            <button class="btn-secondary" data-ie-timer="reset">↺ Сброс</button>`;
    }
    function timerCls(sk) {
        if (!timer || timer.skill !== sk.id) return '';
        return timer.done ? ' done' : timer.running ? (timerLeft() < 5 * 60000 ? ' run low' : ' run') : '';
    }
    function timerPaint() {
        const el = document.getElementById('ie-timer');
        const sk = data(view.skill);
        if (!el || !sk || !sk.check) return;
        el.innerHTML = timerInner(sk);
        el.className = 'ie-timer' + timerCls(sk);
    }
    function timerStep() {
        if (!timer || !timer.running) return;
        if (timer.endAt - Date.now() <= 0) {
            timer.running = false; timer.done = true; timer.left = 0;
            clearInterval(timerTick);
            const ta = document.getElementById('ie-text');
            const d = drafts()[timer.skill] || {};
            timer.words = countWords(ta && data(view.skill) && data(view.skill).id === timer.skill ? ta.value : (d.text || ''));
            if (window.Sound) Sound.play('done');
            if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
        }
        timerPaint();
    }
    function timerAction(act) {
        const sk = data(view.skill);
        if (!sk || !sk.check) return;
        clearInterval(timerTick);
        if (act === 'start' || act === 'reset') {
            if (act === 'reset' && timer && timer.running && !confirm('Сбросить таймер?')) { timerTick = setInterval(timerStep, 1000); return; }
            timer = act === 'start' ? { skill: sk.id, total: timerMin(sk) * 60000, endAt: Date.now() + timerMin(sk) * 60000, running: true, done: false } : null;
            if (act === 'start') document.getElementById('ie-text')?.focus();
        } else if (act === 'pause' && timer) {
            timer.left = timer.endAt - Date.now(); timer.running = false;
        } else if (act === 'go' && timer) {
            timer.endAt = Date.now() + timer.left; timer.running = true;
        }
        if (timer && timer.running) timerTick = setInterval(timerStep, 1000);
        timerPaint();
    }

    function goVocab() {
        const nav = document.querySelector('.nav-btn[data-tab="dictionary"]');
        const sel = document.getElementById('filter-category');
        if (sel) { sel.value = 'ielts'; sel.dispatchEvent(new Event('change', { bubbles: true })); }
        if (nav) nav.click();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // ---------- события ----------
    document.addEventListener('click', ev => {
        const el = root();
        if (!el || !ev.target.closest || !el.contains(ev.target)) return;
        const mk = ev.target.closest('.ie-marked mark');
        const tip = document.getElementById('ie-tip');
        if (mk && tip) { tip.hidden = false; tip.innerHTML = `<b>${h(mk.textContent)}</b> — ${h(mk.title)}`; tip.className = 'ie-tip ' + mk.className; return; }
        const tb = ev.target.closest('[data-ie-timer]');
        if (tb) { timerAction(tb.dataset.ieTimer); return; }
        const sb = ev.target.closest('[data-sp]');
        if (sb) { spAction(sb); return; }
        const thb = ev.target.closest('[data-ie-theme]');
        if (thb) { view.theme = thb.dataset.ieTheme || null; render(); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
        const cb = ev.target.closest('[data-ie-runcheck],[data-ie-sample],[data-ie-clear]');
        if (cb) { checkAction(cb.dataset); return; }
        const t = ev.target.closest('[data-ie-tile],[data-ie-placed],[data-ie-check],[data-ie-opt],[data-ie-next],[data-ie-quit],[data-ie-train],[data-ie-skill],[data-ie-home],[data-ie-sub],[data-ie-set],[data-ie-sets],[data-ie-type],[data-ie-topic],[data-ie-back],[data-ie-vocab]');
        if (!t) return;
        const ds = t.dataset;
        if (t.tagName === 'A') ev.preventDefault();
        if (ds.ieTile !== undefined || ds.iePlaced !== undefined) { orderTap(ds); return; }
        if (ds.ieCheck !== undefined) { orderCheck(); return; }
        if (ds.ieOpt !== undefined) { answer(Number(ds.ieOpt)); return; }
        if (ds.ieNext !== undefined) { next(); return; }
        if (ds.ieQuit !== undefined) { run = null; render(); return; }
        if (ds.ieTrain) { startRun(ds.ieTrain); return; }
        if (ds.ieVocab !== undefined) { goVocab(); return; }
        if (sp && (ds.ieSkill || ds.ieHome !== undefined || ds.ieSub)) spQuit();   // ушли из тренажёра Speaking
        if (ds.ieSkill) { view = { skill: ds.ieSkill, sub: 'guide', set: null, type: null, topic: null, theme: null }; }
        else if (ds.ieHome !== undefined) { view.skill = null; }
        else if (ds.ieSub) { view.sub = ds.ieSub; view.set = null; }
        else if (ds.ieSet) { view.sub = 'phrases'; view.set = ds.ieSet; }
        else if (ds.ieSets !== undefined) { view.set = null; }
        else if (ds.ieType) { view.type = ds.ieType; }
        else if (ds.ieTopic) { view.topic = ds.ieTopic; }
        render();
        if (!ds.ieType && !ds.ieTopic) window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    // проверка текста: кнопки, ввод (счётчик + черновик), выбор задания
    function checkAction(ds) {
        const sk = data(view.skill), ta = document.getElementById('ie-text');
        if (!sk || !ta) return;
        const d = drafts()[sk.id] || {};
        const t = sk.types.find(x => x.id === d.type);
        if (ds.ieRuncheck !== undefined) {
            saveDraft(sk.id, { text: ta.value });
            const res = document.getElementById('ie-check-res');
            res.innerHTML = checkResultHtml(sk, ta.value, t);
            res.scrollIntoView({ behavior: 'smooth', block: 'start' });
            if (window.Sound) Sound.play('hint');
            return;
        }
        if (ds.ieSample !== undefined && t && t.sample) {
            if (ta.value.trim() && !confirm('Заменить ваш текст образцом?')) return;
            ta.value = t.sample.map(plain).join('\n');
        } else if (ds.ieClear !== undefined) {
            if (ta.value.trim() && !confirm('Удалить ваш текст?')) return;
            ta.value = '';
            document.getElementById('ie-check-res').innerHTML = '';
        }
        saveDraft(sk.id, { text: ta.value });
        updateCount(sk, ta.value);
    }
    function updateCount(sk, text) {
        const el = document.getElementById('ie-count');
        if (el) el.innerHTML = countLine(sk.check, countWords(text), paraList(text).length);
    }
    document.addEventListener('input', ev => {
        if (ev.target && ev.target.id === 'sp-notes' && sp) { sp.notes = ev.target.value; return; }
        if (!ev.target || ev.target.id !== 'ie-text') return;
        const sk = data(view.skill);
        if (!sk || !sk.check) return;
        saveDraft(sk.id, { text: ev.target.value });
        updateCount(sk, ev.target.value);
    });
    document.addEventListener('change', ev => {
        const tg = ev.target;
        if (tg && tg.dataset && tg.dataset.spCheck !== undefined && sp) {
            const i = Number(tg.dataset.spCheck);
            sp.checks = tg.checked ? [...new Set([...sp.checks, i])] : sp.checks.filter(x => x !== i);
            return;
        }
        if (tg && tg.id === 'sp-theme') { spOpt.theme = tg.value; spOptSave(spOpt); return; }
        if (tg && tg.id === 'sp-voice') { spOpt.voice = tg.checked; spOptSave(spOpt); return; }
        if (tg && tg.id === 'sp-rec') { spOpt.rec = tg.checked; spOptSave(spOpt); return; }
        if (!ev.target || ev.target.id !== 'ie-task') return;
        const sk = data(view.skill);
        if (!sk) return;
        const ta = document.getElementById('ie-text');
        saveDraft(sk.id, { type: ev.target.value, text: ta ? ta.value : '' });
        render();
    });

    window.IeltsUI = { renderTab, merge, KEY };
})();
