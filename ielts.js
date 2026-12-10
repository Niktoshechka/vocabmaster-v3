// ielts.js — вкладка «🎓 IELTS» (VocabMaster).
// Контент блоков: window.IELTS_SKILLS.<id> (ielts_w2.js — Writing Task 2, ielts_sp.js — Speaking; остальные пока «скоро»).
// Подписи экранов блока — DEFAULT_UI, блок переопределяет их полем ui. Части экзамена / типы эссе (types):
//   задание — question (текст) или card (карточка Part 2), образец — sample (абзацы) или dialog ([{ q, a }]).
// Экраны: главная (блоки навыков) → блок (подвкладки: о задании, типы эссе, фразы, band 7, ошибки, лексика) → тренажёр.
// Тренажёр: «Вставь пропуск» (варианты-ловушки из фраз с другой функцией), перевод RU→EN и EN→RU,
//   «Замени на band 7», «Что подходит для эссе», лексика по темам; смешанная тренировка по всему блоку.
// localStorage: vm_ielts = { s: { unitId: { best, runs, last } } } — лучший результат каждого набора в %.
// API: IeltsUI.renderTab(), IeltsUI.merge(a, b) (синхронизация), IeltsUI.KEY.
(function () {
    'use strict';

    const KEY = 'vm_ielts';
    const SESSION = 10;
    const MIX_SESSION = 15;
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
            ['upgrade', '⬆️ Band 7'], ['avoid', '⚠️ Ошибки'], ['topics', '🗂 Лексика по темам']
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
            ...(sk.topics || []).map(t => ({ id: sk.id + '_t_' + t.id, kind: 'topic', title: 'Лексика: ' + t.title, topic: t }))
        ];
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
            q: '', opts, ans: opts.indexOf(a.good), fb: `<p>✅ ${h(a.good)} ${speakBtn(a.good)}</p><p class="ie-fb-note">${h(a.why)}</p>`,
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
                ${q.q ? `<p class="gr-q ie-q">${q.q}</p>` : ''}
                <div class="quiz-options${q.wide ? ' ie-wide' : ''}">${q.opts.map((o, i) => `<button class="quiz-opt-btn" data-ie-opt="${i}">${h(o)}</button>`).join('')}</div>
                <div id="ie-feedback"></div>
            </div>`;
    }
    function answer(i) {
        if (!run || run.answered) return;
        const q = run.qs[run.pos];
        const ok = i === q.ans;
        run.answered = true;
        if (ok) run.right++; else run.mistakes.push(q);
        root().querySelectorAll('[data-ie-opt]').forEach(b => {
            const k = Number(b.dataset.ieOpt); b.disabled = true;
            if (k === q.ans) b.classList.add('correct'); else if (k === i) b.classList.add('wrong');
        });
        if (window.Sound) Sound.feedback(ok ? 'correct' : 'wrong', document.getElementById('ie-card'));
        if (window.Achv && Achv.answer) Achv.answer(ok ? 'correct' : 'wrong');
        if (ok && window.Daily) Daily.add();
        document.getElementById('ie-feedback').innerHTML = `
            <div class="gr-fb ${ok ? 'ok' : 'bad'}">
                <p class="gr-fb-title">${ok ? '✅ Верно!' : '❌ Не совсем'}</p>
                ${q.fb}
            </div>
            <div class="gr-row"><button class="btn-primary" data-ie-next id="ie-next">${run.pos + 1 < run.qs.length ? 'Дальше →' : 'Результат'}</button></div>`;
        setTimeout(() => { const n = document.getElementById('ie-next'); if (n) n.focus(); }, 30);
    }
    function next() {
        if (!run) return;
        run.pos++;
        run.answered = false;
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
    }

    // ---------- экраны ----------
    function render() {
        const el = root();
        if (!el) return;
        if (run) { renderQuestion(); return; }
        el.innerHTML = view.skill && data(view.skill) ? skillHtml(data(view.skill)) : homeHtml();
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
            const n = (s.sets || []).reduce((a, x) => a + x.items.length, 0) + (s.upgrades || []).length + (s.avoid || []).length + (s.topics || []).reduce((a, t) => a + t.items.length, 0);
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
            <h3 class="ie-h">📊 Критерии оценки: чем band 6 отличается от band 7</h3>
            <div class="ie-criteria">${g.criteria.map(c => `
                <div class="tips-card ie-crit">
                    <div class="ie-crit-head"><span class="ie-code">${c.code}</span><b>${h(c.title)}</b><small>${h(c.ru)}</small></div>
                    <p><span class="ie-band b6">6</span>${h(c.b6)}</p>
                    <p><span class="ie-band b7">7</span>${h(c.b7)}</p>
                </div>`).join('')}</div>
            <p class="ie-note">Описания пересказаны своими словами по открытым критериям экзамена, для ориентира.</p>
            <h3 class="ie-h">${h(u.timeTitle)}</h3>
            <ol class="tips-routine">${g.timePlan.map(([m, t]) => `<li><span class="tips-min">${h(m)}</span><span class="tips-step">${h(t)}</span></li>`).join('')}</ol>
            <h3 class="ie-h">${h(u.checkTitle)}</h3>
            <ul class="ie-check">${g.checklist.map(t => `<li>${h(t)}</li>`).join('')}</ul>
            <div class="gr-row"><button class="btn-primary" data-ie-sub="types">${h(u.nextLabel)}</button></div>`;
    }

    // тип задания / часть экзамена: задание (текст или карточка), план, шаблон, образец (абзацы или вопросы-ответы)
    function typesHtml(sk) {
        const u = ui(sk);
        const t = sk.types.find(x => x.id === view.type) || sk.types[0];
        const tpl = s => h(s).replace(/\[([^\]]+)\]/g, '<span class="ie-ph">$1</span>');
        let task = '';
        if (t.card) task = `<p class="ie-label">${h(u.questionLabel)}</p>
                <div class="ie-cuecard"><b>${h(t.card.title)}</b><p>${h(t.card.lead || 'You should say:')}</p><ul>${t.card.points.map(p => `<li>${h(p)}</li>`).join('')}</ul>${t.card.begin ? `<p>${h(t.card.begin)}</p>` : ''}</div>`;
        else if (t.question) task = `<p class="ie-label">${h(u.questionLabel)}</p><blockquote class="ie-question">${h(t.question)}</blockquote>`;
        // данные графика таблицей (Task 1 Academic) и этапы процесса
        if (t.chart) task += `
                <div class="ie-chart"><p class="ie-chart-title">${h(t.chart.title)}</p>
                    <div class="ie-chart-scroll"><table><thead><tr>${t.chart.head.map(c => `<th>${h(c)}</th>`).join('')}</tr></thead>
                    <tbody>${t.chart.rows.map(r => `<tr>${r.map((c, i) => (i ? `<td>${h(c)}</td>` : `<th>${h(c)}</th>`)).join('')}</tr>`).join('')}</tbody></table></div></div>`;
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
                    ${t.sample.map(p => `<p>${marked(p)} ${speakBtn(p)}</p>`).join('')}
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
        const t = ev.target.closest('[data-ie-opt],[data-ie-next],[data-ie-quit],[data-ie-train],[data-ie-skill],[data-ie-home],[data-ie-sub],[data-ie-set],[data-ie-sets],[data-ie-type],[data-ie-topic],[data-ie-back],[data-ie-vocab]');
        if (!t) return;
        const ds = t.dataset;
        if (t.tagName === 'A') ev.preventDefault();
        if (ds.ieOpt !== undefined) { answer(Number(ds.ieOpt)); return; }
        if (ds.ieNext !== undefined) { next(); return; }
        if (ds.ieQuit !== undefined) { run = null; render(); return; }
        if (ds.ieTrain) { startRun(ds.ieTrain); return; }
        if (ds.ieVocab !== undefined) { goVocab(); return; }
        if (ds.ieSkill) { view = { skill: ds.ieSkill, sub: 'guide', set: null, type: null, topic: null }; }
        else if (ds.ieHome !== undefined) { view.skill = null; }
        else if (ds.ieSub) { view.sub = ds.ieSub; view.set = null; }
        else if (ds.ieSet) { view.sub = 'phrases'; view.set = ds.ieSet; }
        else if (ds.ieSets !== undefined) { view.set = null; }
        else if (ds.ieType) { view.type = ds.ieType; }
        else if (ds.ieTopic) { view.topic = ds.ieTopic; }
        render();
        if (!ds.ieType && !ds.ieTopic) window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.IeltsUI = { renderTab: render, merge, KEY };
})();
