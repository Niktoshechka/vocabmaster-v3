// ielts.js — вкладка «🎓 IELTS» (VocabMaster).
// Контент блоков: window.IELTS_SKILLS.<id> (ielts_w2.js — Writing Task 2, ielts_sp.js — Speaking, ielts_w1a/w1g.js — Task 1,
//   ielts_rd.js — Reading со своими экранами через sk.render / sk.units / IeltsUI.api; Listening пока «скоро»).
// Подписи экранов блока — DEFAULT_UI, блок переопределяет их полем ui. Части экзамена / типы эссе (types):
//   задание — question (текст) или card (карточка Part 2), образец — sample (абзацы) или dialog ([{ q, a }]).
// Экраны: главная (блоки навыков) → блок (подвкладки: о задании, типы эссе, фразы, band 7, ошибки, лексика) → тренажёр.
// Тренажёр: «Вставь пропуск» (варианты-ловушки из фраз с другой функцией), перевод RU→EN и EN→RU,
//   «Замени на band 7», «Что подходит для эссе», лексика по темам; смешанная тренировка по всему блоку.
// Синонимы (подвкладка syn, sk.synonyms и sk.paraphrase): «Замени повтор» и «Перескажи задание»; к частым повторам
//   в «Проверке текста» подсказываются синонимы из sk.synonyms (по полю forms).
// Конструктор Writing (подвкладка drill): собери предложение, сочетания слов, переделай форму, верно ли по графику — см. drillUnits.
// localStorage: vm_ielts = { s: { unitId: { best, runs, last } }, lang: 'ru' | 'en', langAt } — лучший результат каждого набора в %
//   и язык интерфейса вкладки (синхронизируется через merge: побеждает более поздний выбор).
// Язык интерфейса RU / EN (переключатель на главной IELTS и в шапке блока): подписи — L('рус', 'eng') и словари DEFAULT_UI.ru / .en;
//   английские тексты данных лежат рядом с русскими в поле en того же объекта ({ about, en: { about } }), подписи блока — sk.uiEn.
//   Нет английского — показываем русский. Переводы фраз и слов (поля ru) всегда русские.
// API: IeltsUI.renderTab(), IeltsUI.merge(a, b) (синхронизация), IeltsUI.KEY.
(function () {
    'use strict';

    const KEY = 'vm_ielts';
    const SESSION = 10;
    const MIX_SESSION = 15;
    const PARAS_SESSION = 15;

    // ---------- язык интерфейса ----------
    let LANG = 'ru';
    const isEn = () => LANG === 'en';
    const L = (ru, en) => (LANG === 'en' && en != null ? en : ru);
    // поле объекта данных на текущем языке: o.en[k], если есть, иначе o[k]
    const tx = (o, k) => (o ? L(o[k], o.en && o.en[k]) : '');
    // слово при числе: pl(5, ['слово', 'слова', 'слов'], ['word', 'words'])
    const pl = (n, ru, en) => (LANG === 'en' ? (n === 1 ? en[0] : en[1]) : plural(n, ru[0], ru[1], ru[2]));
    const cnt = (n, ru, en) => `${n} ${pl(n, ru, en)}`;
    const quote = s => L(`«${s}»`, `“${s}”`);
    const langSwitch = () => `<span class="ie-lang" role="group" aria-label="${L('Язык интерфейса', 'Interface language')}">${['ru', 'en'].map(l =>
        `<button type="button" class="${l === LANG ? 'active' : ''}" data-ie-lang="${l}" aria-pressed="${l === LANG}">${l.toUpperCase()}</button>`).join('')}</span>`;

    // блоки навыков в порядке показа; контент подключается из отдельных файлов
    const SKILLS = [
        { id: 'w2' },
        { id: 'sp', icon: '🗣', title: 'Speaking', sub: 'Части 1–3: фразы для ответов, как выиграть время, идиомы для разговора' },
        { id: 'w1a', icon: '📈', title: 'Writing Task 1 · Academic', sub: 'Графики, таблицы, процессы и карты: тренды, сравнения, обзор' },
        { id: 'w1g', icon: '✉️', title: 'Writing Task 1 · General', sub: 'Письма: формальные, полуформальные и дружеские' },
        { id: 'rd' },
        { id: 'ls', icon: '🎧', title: 'Listening', sub: 'Типы заданий, цифры и имена на слух, ловушки с поправками',
            en: { sub: 'Question types, numbers and names by ear, self-correction traps' } }
    ];
    // подписи экранов блока; блок может переопределить любые из них в своём поле ui (английские — в uiEn); по умолчанию — для эссе
    const DEFAULT_UI = {};
    DEFAULT_UI.en = {
        subs: [
            ['guide', '📋 About the task'], ['types', '🧩 Essay types'], ['phrases', '💬 Phrases'],
            ['upgrade', '⬆️ Band 7'], ['syn', '🔁 Synonyms'], ['avoid', '⚠️ Mistakes'], ['topics', '🗂 Topic vocabulary'], ['drill', '🏋️ Drills'], ['check', '✍️ Check your writing']
        ],
        upgradeGroups: [['verb', 'Verbs'], ['noun', 'Nouns'], ['adj', 'Adjectives and adverbs'], ['qty', 'Quantity and set phrases']],
        synTitle: 'Avoid repetition',
        synTask: 'Which word can replace the repeated one?',
        synLead: 'Repeating the same word lowers your Lexical Resource score, and copying the wording of the task does not count. Below are synonyms for the words that come up most often in essays. They are not always interchangeable: read the note under each group.',
        synGroups: [['n', 'Nouns'], ['v', 'Verbs'], ['adj', 'Adjectives and quantity']],
        paraTitle: 'Paraphrase the task',
        paraTask: 'Choose the best paraphrase of the task',
        paraTips: ['Use synonyms: people → individuals, important → crucial.', 'Change the form of a word: increase (verb) → a rise in (noun).', 'Change the structure: Some people believe that… → It is sometimes argued that…', 'Keep the meaning and the topic words that have no synonym (school, tourism).'],
        paraWhy: { copy: 'Almost a copy of the task: only one or two words changed.', meaning: 'The meaning has changed, often to the opposite.', other: 'This is a different idea, not a paraphrase of the task.', style: 'Informal style does not suit an essay.' },
        nextLabel: 'Next: essay types →',
        timeTitle: '⏱ How to spend the 40 minutes',
        checkTitle: '✅ Check yourself before you finish',
        typesLead: 'There are 5 types of Task 2 question. The type decides the structure of the essay: first recognise it from the wording of the task, then write to the plan.',
        recognizeLabel: 'How to recognise it',
        questionLabel: 'Sample task',
        templateLabel: 'Template (replace the highlighted parts with your own ideas)',
        sampleLabel: '📄 Model essay',
        sampleNote: 'Phrases from the “Phrases” section are highlighted. The model was written for this app: it shows the structure, not the only correct answer.',
        phrasesLead: 'Phrases are grouped by what you want to do in the essay. The <span class="ie-b7">7+</span> badge marks band 7+ expressions. Open a set, listen to the examples and practise.',
        upgradeTitle: 'Simple → band 7',
        upgradeTask: 'Replace the highlighted part with a more academic option',
        upgradeLead: 'Simple words are not mistakes, but precise and less common words raise your Lexical Resource score. The main thing is not to put a “clever” word where it does not fit the meaning.',
        avoidTitle: 'What suits an essay',
        avoidTask: 'Which option suits an essay?',
        avoidLead: 'An essay is written in an academic style: no informal words, contractions or addressing the reader. Below are the things that most often lower the score.',
        avoidGroups: [['style', '🎩 Informal style'], ['error', '🇷🇺 Typical mistakes of Russian speakers']],
        parasTitle: 'Build the essay',
        topicsLead: 'Task 2 topics come up again and again: education, the environment, technology, health and so on. Topic collocations make your arguments more precise.'
    };
    DEFAULT_UI.ru = {
        subs: [
            ['guide', '📋 О задании'], ['types', '🧩 Типы эссе'], ['phrases', '💬 Фразы'],
            ['upgrade', '⬆️ Band 7'], ['syn', '🔁 Синонимы'], ['avoid', '⚠️ Ошибки'], ['topics', '🗂 Лексика по темам'], ['drill', '🏋️ Конструктор'], ['check', '✍️ Проверка текста']
        ],
        upgradeGroups: [['verb', 'Глаголы'], ['noun', 'Существительные'], ['adj', 'Прилагательные и наречия'], ['qty', 'Количество и обороты']],
        synTitle: 'Замени повтор',
        synTask: 'Чем заменить повторяющееся слово?',
        synLead: 'Повтор одного и того же слова снижает балл за Lexical Resource, а слова, списанные из задания, не засчитываются. Ниже синонимы к словам, которые чаще всего встречаются в эссе. Они не всегда взаимозаменяемы: читай заметку под каждой группой.',
        synGroups: [['n', 'Существительные'], ['v', 'Глаголы'], ['adj', 'Прилагательные и количество']],
        paraTitle: 'Перескажи задание',
        paraTask: 'Выберите лучший пересказ задания',
        paraTips: ['Синонимы: people → individuals, important → crucial.', 'Другая часть речи: increase (глагол) → a rise in (существительное).', 'Другая конструкция: Some people believe that… → It is sometimes argued that…', 'Смысл сохраняется, а слова темы, у которых нет синонима (school, tourism), можно оставить.'],
        paraWhy: { copy: 'Почти копия задания: заменено одно-два слова.', meaning: 'Смысл изменился, часто на противоположный.', other: 'Это другая мысль, а не пересказ задания.', style: 'Разговорный стиль не подходит для эссе.' },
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
    const ui = sk => Object.assign({}, DEFAULT_UI.ru, isEn() ? DEFAULT_UI.en : {}, (sk && sk.ui) || {}, (isEn() && sk && sk.uiEn) || {});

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
    const speakBtn = text => `<button class="speak-inline" data-speak="${h(plain(text))}" aria-label="${L('Озвучить', 'Listen')}">🔊</button>`;
    // короткие строки писем (обращение, подпись) и шаблоны с «…» не озвучиваем; то же правило в D:\piper-work\export_ielts.js
    const speakable = text => !/…/.test(text) && plain(text).split(/\s+/).length > 4;
    const speakIf = text => (speakable(text) ? speakBtn(text) : '');

    // ---------- хранение ----------
    function load() {
        const v = (typeof readStored === 'function') ? readStored(KEY) : null;
        const out = { s: v && typeof v === 'object' && v.s && typeof v.s === 'object' ? v.s : {} };
        if (v && (v.lang === 'ru' || v.lang === 'en')) { out.lang = v.lang; out.langAt = Number(v.langAt) || 0; }
        return out;
    }
    function setLang(l) {
        const d = load();
        d.lang = l; d.langAt = Date.now();
        save(d);
        LANG = l;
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
        // язык интерфейса: более поздний выбор
        const lg = n(b.langAt) > n(a.langAt) ? b : a;
        if (lg.lang) { out.lang = lg.lang; out.langAt = n(lg.langAt); }
        return out;
    }
    const bestOf = (d, id) => (d.s[id] ? Number(d.s[id].best) || 0 : 0);

    // ---------- наборы для тренировки ----------
    function units(sk) {
        if (!sk) return [];
        return [
            ...(sk.sets || []).map(s => ({ id: s.id, kind: 'phrases', title: tx(s, 'title'), set: s })),
            ...(sk.upgrades ? [{ id: sk.id + '_upgrade', kind: 'upgrade', title: ui(sk).upgradeTitle }] : []),
            ...(sk.synonyms ? [{ id: sk.id + '_syn', kind: 'syn', title: ui(sk).synTitle }] : []),
            ...(sk.paraphrase ? [{ id: sk.id + '_para', kind: 'para', title: ui(sk).paraTitle }] : []),
            ...(sk.avoid ? [{ id: sk.id + '_avoid', kind: 'avoid', title: ui(sk).avoidTitle }] : []),
            ...(sk.topics || []).map(t => ({ id: sk.id + '_t_' + t.id, kind: 'topic', title: L('Лексика: ', 'Vocabulary: ') + tx(t, 'title'), topic: t })),
            ...drillUnits(sk),
            // свои наборы блока (Reading): { id, title, build: api => [вопросы] }
            ...(sk.units ? sk.units(API) : [])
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
            ...(orderPool(sk).length ? [{ id: sk.id + '_order', kind: 'order', title: L('Собери предложение', 'Build the sentence') }] : []),
            ...(parasPool(sk).length ? [{ id: sk.id + '_paras', kind: 'paras', title: ui(sk).parasTitle }] : []),
            ...(sk.linkers ? [{ id: sk.id + '_linkers', kind: 'linkers', title: L('Чем начать предложение', 'How to start the sentence') }] : []),
            ...(sk.colloc ? [{ id: sk.id + '_colloc', kind: 'colloc', title: L('Сочетания слов', 'Collocations') }] : []),
            ...(sk.transform ? [{ id: sk.id + '_transform', kind: 'transform', title: tx(sk.transform, 'title') }] : []),
            ...(sk.errors ? [{ id: sk.id + '_errors', kind: 'errors', title: L('Найди ошибку', 'Find the mistake') }] : []),
            ...(chartsOf(sk).length ? [{ id: sk.id + '_chart', kind: 'chart', title: L('Верно ли по графику', 'True to the chart?') }] : [])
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
                    `${col}: ${rows[hi]}: ${v(hi, j)}, ${rows[lo]}: ${v(lo, j)}`);
            }
            if (f.top) {
                const vals = rows.map((_, r) => v(r, j)), max = Math.max(...vals);
                if (vals.filter(x => x === max).length !== 1) return;
                const top = vals.indexOf(max);
                rows.forEach((_, r) => {
                    if (r !== top) add(f.top, { c: col, a: name(rows[top]) }, f.top, { c: col, a: name(rows[r]) },
                        L(`${col}: больше всего у ${rows[top]} (${max}), у ${rows[r]} — ${v(r, j)}`, `${col}: ${rows[top]} has the most (${max}), ${rows[r]}: ${v(r, j)}`));
                });
            }
        });
        rows.forEach((row, r) => {
            for (let i = 0; i < cols.length; i++) for (let j = i + 1; j < cols.length; j++) {
                if (v(r, i) === v(r, j)) continue;
                const why = `${row}: ${cols[i]}: ${v(r, i)}, ${cols[j]}: ${v(r, j)}`;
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
        // блок может добавить свои результаты (Reading: пробные тексты) через progressIds
        const ids = [...units(sk).map(x => x.id), ...(sk.progressIds ? sk.progressIds() : [])];
        if (!ids.length) return 0;
        return Math.round(ids.reduce((s, id) => s + bestOf(d, id), 0) / ids.length);
    }
    function unitById(sk, id) { return units(sk).find(u => u.id === id); }

    // ---------- состояние ----------
    let view = { skill: null, sub: 'guide', set: null, type: null, topic: null };
    let run = null;
    const root = () => document.getElementById('ielts-root');

    // ---------- вопросы ----------
    // { label, task, q (html), opts: [text], ans, fb (html), speak, mist (text для списка ошибок) }
    // близкие по смыслу фразы и слова (sk.syn — группы): их не ставим вариантами друг другу,
    // иначе неверный вариант тоже подходит. Фразы с одинаковым переводом — тоже.
    const synClash = (sk, a, b) => (sk.syn || []).some(g => g.includes(a) && g.includes(b));
    const ruKey = s => String(s).toLowerCase().replace(/\(.*?\)/g, '').replace(/[^а-яё ]/g, '').replace(/\s+/g, ' ').trim();
    const differ = (sk, a, b) => a.p !== b.p && !synClash(sk, a.p, b.p) && ruKey(a.ru) !== ruKey(b.ru);
    // варианты для фразы: из других наборов (там фразы с другой функцией, синонимов почти нет)
    const otherItems = (sk, set, it) => sk.sets.filter(s => s.id !== set.id).flatMap(s => s.items).filter(x => differ(sk, it, x));
    function qGap(sk, set, it) {
        // ловушки той же «формы»: с заглавной буквы (начало предложения) или со строчной;
        // подсказка-перевод под предложением однозначно определяет ответ
        const key = keyOf(it.ex);
        const upper = k => /^[A-Z]/.test(k);
        const start = upper(key);
        const pool = [];
        const seen = new Set([key.toLowerCase()]);
        otherItems(sk, set, it).forEach(x => {
            const k = keyOf(x.ex);
            if (!k || upper(k) !== start || seen.has(k.toLowerCase())) return;
            seen.add(k.toLowerCase());
            pool.push(k);
        });
        const opts = shuffle([key, ...pick(pool, 3)]);
        return {
            label: tx(set, 'title'), task: L('Вставьте подходящую фразу', 'Fill in the right phrase'), q: `${gapped(it.ex)}<p class="ie-gap-ru">🇷🇺 ${h(it.ru)}</p>`, opts, ans: opts.indexOf(key),
            fb: `<p>${marked(it.ex)} ${speakBtn(it.ex)}</p><p class="ie-fb-ru">${h(it.p)} — ${h(it.ru)}</p>${it.n ? `<p class="ie-fb-note">📌 ${h(tx(it, 'n'))}</p>` : ''}`,
            mist: plain(it.ex), right: key
        };
    }
    function qRuEn(sk, set, it) {
        const others = [...new Set(otherItems(sk, set, it).map(x => x.p))];
        const opts = shuffle([it.p, ...pick(others, 3)]);
        return {
            label: tx(set, 'title'), task: L('Выберите английский вариант', 'Choose the English phrase'), q: `🇷🇺 ${h(it.ru)}`, opts, ans: opts.indexOf(it.p),
            fb: `<p>${marked(it.ex)} ${speakBtn(it.ex)}</p>`, mist: it.ru, right: it.p
        };
    }
    function qEnRu(sk, set, it) {
        const others = [...new Set(otherItems(sk, set, it).map(x => x.ru))];
        const opts = shuffle([it.ru, ...pick(others, 3)]);
        return {
            label: tx(set, 'title'), task: L('Выберите перевод', 'Choose the Russian translation'), q: `${h(it.p)} ${speakBtn(it.ex)}`, opts, ans: opts.indexOf(it.ru),
            fb: `<p>${marked(it.ex)}</p>`, mist: it.p, right: it.ru
        };
    }
    function qUpgrade(sk, u) {
        const start = u.ex.startsWith('*X*');
        const show = w => (start ? cap(w) : w);
        const fits = x => x !== u && x.b !== u.b && !synClash(sk, u.b, x.b);
        // ловушки из той же группы (глагол к глаголу), если их хватает: так ответ не угадывается по грамматике
        const same = sk.upgrades.filter(x => fits(x) && u.g && x.g === u.g);
        const others = (same.length >= 3 ? same : sk.upgrades.filter(fits)).map(x => x.b);
        const opts = shuffle([u.b, ...pick([...new Set(others)], 3)]).map(show);
        const full = u.ex.replace('*X*', '*' + show(u.b) + '*');
        const note = tx(u, 'n');
        return {
            label: ui(sk).upgradeTitle, task: ui(sk).upgradeTask,
            q: h(u.ex).replace('*X*', `<span class="ie-weak">${h(show(u.s))}</span>`), opts, ans: opts.indexOf(show(u.b)),
            fb: `<p>${marked(full)} ${speakBtn(full)}</p><p class="ie-fb-ru">${h(u.s)} → <b>${h(u.b)}</b> — ${h(u.ru)}</p>${note ? `<p class="ie-fb-note">📌 ${h(note)}</p>` : ''}`,
            mist: u.ex.replace('*X*', show(u.s)), right: show(u.b)
        };
    }
    // «Замени повтор»: в предложении слово встречается дважды, второе выделено; ловушки — синонимы других слов той же части речи
    function qSyn(sk, g, use) {
        const start = use.ex.startsWith('*X*');
        const show = w => (start ? cap(w) : w);
        const others = sk.synonyms.filter(x => x !== g && x.pos === g.pos && !(g.c && x.c === g.c)).flatMap(x => x.alts).filter(w => !g.alts.includes(w));
        const opts = shuffle([use.b, ...pick([...new Set(others)], 3)]).map(show);
        const full = use.ex.replace('*X*', '*' + show(use.b) + '*');
        const note = tx(g, 'n');
        return {
            label: ui(sk).synTitle, task: ui(sk).synTask,
            q: h(use.ex).replace('*X*', `<span class="ie-weak">${h(show(use.a))}</span>`), opts, ans: opts.indexOf(show(use.b)),
            fb: `<p>${marked(full)} ${speakBtn(full)}</p><p class="ie-fb-ru">${h(g.w)} → <b>${h(g.alts.join(', '))}</b> — ${h(g.ru)}</p>${note ? `<p class="ie-fb-note">📌 ${h(note)}</p>` : ''}`,
            mist: use.ex.replace('*X*', show(use.a)), right: show(use.b)
        };
    }
    // «Перескажи задание»: удачный пересказ среди копии, смены смысла, другой мысли и разговорного стиля
    function qPara(sk, p) {
        const opts = shuffle([p.ok, ...p.bad.map(b => b[0])]);
        const why = ui(sk).paraWhy;
        return {
            label: ui(sk).paraTitle, task: ui(sk).paraTask,
            q: `<p class="ie-para-task">📝 ${h(p.q)}</p>`, opts, ans: opts.indexOf(p.ok), wide: true,
            fb: `<p>✅ ${h(p.ok)} ${speakBtn(p.ok)}</p><ul class="ie-para-why">${p.bad.map(([t, r]) => `<li>❌ ${h(t)}<br><small>${h(why[r])}</small></li>`).join('')}</ul>`,
            mist: p.q, right: p.ok
        };
    }
    const synUses = sk => (sk.synonyms || []).flatMap(g => g.uses.map(use => ({ g, use })));
    function qAvoid(sk, a) {
        const bad = tx(a, 'bad');
        const opts = shuffle([bad, a.good]);
        const u = ui(sk);
        const grp = u.avoidGroups.find(g => g[0] === a.g);
        return {
            label: grp ? grp[1] : u.avoidTitle, task: u.avoidTask,
            q: '', opts, ans: opts.indexOf(a.good), fb: `<p>✅ ${h(a.good)} ${ui(sk).quietShort ? speakIf(a.good) : speakBtn(a.good)}</p><p class="ie-fb-note">${h(tx(a, 'why'))}</p>`,
            mist: bad, right: a.good, wide: true
        };
    }
    function qTopic(sk, t, pair, i) {
        const [en, ru] = pair;
        const near = x => x[0] === en || synClash(sk, en, x[0]) || ruKey(x[1]) === ruKey(ru);
        const rest = t.items.filter(x => !near(x));
        if (i % 2 === 0) {
            const opts = shuffle([en, ...pick(rest.map(x => x[0]), 3)]);
            return { label: tx(t, 'title'), task: L('Выберите английский вариант', 'Choose the English phrase'), q: `🇷🇺 ${h(ru)}`, opts, ans: opts.indexOf(en), fb: `<p><b>${h(en)}</b> ${speakBtn(en)} — ${h(ru)}</p>`, mist: ru, right: en };
        }
        const opts = shuffle([ru, ...pick(rest.map(x => x[1]), 3)]);
        return { label: tx(t, 'title'), task: L('Выберите перевод', 'Choose the Russian translation'), q: `${h(en)} ${speakBtn(en)}`, opts, ans: opts.indexOf(ru), fb: `<p><b>${h(en)}</b> — ${h(ru)}</p>`, mist: en, right: ru };
    }
    function qOrder(x) {
        const tiles = tilesOf(x.it.ex);
        let pool = shuffle(tiles.map((_, i) => i));
        for (let k = 0; k < 5 && pool.every((v, i) => tiles[v] === tiles[i]); k++) pool = shuffle(pool);
        return {
            kind: 'order', label: tx(x.set, 'title'), task: L('Соберите предложение', 'Put the words in order'), tiles, pool, sel: [],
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
            kind: 'order', paras: true, sents: true, label: `${x.t.icon} ${x.t.title} · ${L('абзац', 'paragraph')} ${x.i + 1}`,
            task: L('Расставьте предложения по порядку', 'Put the sentences in order'), tiles, pool, sel: [],
            fb: `<ol class="ie-paras-fb">${tiles.map(s => `<li>${h(s)}</li>`).join('')}</ol>`,
            mist: L(`${x.t.title}, абзац ${x.i + 1}: порядок предложений`, `${x.t.title}, paragraph ${x.i + 1}: sentence order`),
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
            kind: 'order', paras: true, label: `${t.icon} ${t.title}`, task: L('Расставьте абзацы по порядку', 'Put the paragraphs in order'), tiles, show, pool, sel: [],
            fb: `<ol class="ie-paras-fb">${show.map(s => `<li>${h(s)}</li>`).join('')}</ol>`,
            mist: L(`${t.title}: порядок абзацев`, `${t.title}: paragraph order`), right: show.map((s, i) => `${i + 1}) ${s.split(' ').slice(0, 5).join(' ')}…`).join(' ')
        };
    }
    // связка: одна из нужной группы и по одной из других групп (других по смыслу)
    function qLinker(Lk, it) {
        const groups = Object.keys(Lk.groups);
        const right = pick(Lk.groups[it.rel][1], 1)[0];
        const others = shuffle(groups.filter(g => g !== it.rel && !(Lk.clash || []).some(p => p.includes(g) && p.includes(it.rel)))).slice(0, 3);
        const opts = shuffle([right, ...others.map(g => pick(Lk.groups[g][1], 1)[0])]);
        const full = it.b.replace('___', right);
        // название группы: Lk.en.groups[rel] — по-английски
        const grp = L(Lk.groups[it.rel][0], Lk.en && Lk.en.groups && Lk.en.groups[it.rel]);
        return {
            label: L('Чем начать предложение', 'How to start the sentence'), task: L('Выберите связку по смыслу', 'Choose the linker that fits the meaning'), opts, ans: opts.indexOf(right),
            q: `<span class="ie-ctx">${h(it.a)}</span> ${gapLine(it.b)}`,
            fb: `<p>${h(it.a)} ${h(full)} ${speakBtn(it.a + ' ' + full)}</p><p class="ie-fb-ru">${h(grp)}: <b>${h(Lk.groups[it.rel][1].join(', '))}</b></p>${it.n ? `<p class="ie-fb-note">📌 ${h(tx(it, 'n'))}</p>` : ''}`,
            mist: `${it.a} ${it.b}`, right
        };
    }
    function qError(e) {
        const p = parseError(e.s);
        return {
            kind: 'tap', label: L('Найди ошибку', 'Find the mistake'), task: L('Нажмите на неверное слово', 'Tap the wrong word'), opts: p.tokens, ans: p.at,
            fb: `<p>${h(p.fixed)} ${speakBtn(p.fixed)}</p><p class="ie-fb-ru">${h(p.wrong)} → <b>${p.right ? h(p.right) : L('лишнее, убрать', 'not needed, remove it')}</b></p><p class="ie-fb-note">${h(tx(e, 'why'))}</p>`,
            mist: p.tokens.join(' '), right: `${p.wrong} → ${p.right || L('убрать', 'remove')}`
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
            label: L('Сочетания слов', 'Collocations'), task: odd ? L('Какое слово НЕ подходит?', 'Which word does NOT fit?') : L('Какое слово подходит?', 'Which word fits?'), odd, ans: opts.indexOf(right), opts,
            q: (odd ? L('<p class="ie-odd-ask">🚫 Три слова подходят, одно — нет. Найдите <b>лишнее</b>:</p>', '<p class="ie-odd-ask">🚫 Three words fit and one does not. Find the <b>odd one out</b>:</p>') : '') + gapLine(c.ex),
            fb: `<p>${marked(full)} ${speakBtn(full)}</p><p class="ie-fb-ru">✅ ${L('Сочетаются', 'Go together')}: <b>${h(c.ok.join(', '))}</b></p><p class="ie-fb-note">❌ ${L('Не сочетаются', 'Do not go together')}: ${h(c.bad.join(', '))}</p>`,
            mist: c.ex, right: odd ? L('лишнее — ', 'odd one out: ') + right : right
        };
    }
    function qTransform(tr, it, i) {
        const toB = i % 2 === 0;
        const src = toB ? it.a : it.b, good = toB ? it.b : it.a;
        const opts = shuffle([good, ...(toB ? it.wb : it.wa)]);
        return {
            label: tx(tr, 'title'), task: toB ? tx(tr, 'toB') : tx(tr, 'toA'), q: `<span class="ie-src">${h(src)}</span>`, opts, ans: opts.indexOf(good), wide: true,
            fb: `<p>${h(good)} ${speakBtn(good)}</p>${it.n ? `<p class="ie-fb-note">📌 ${h(tx(it, 'n'))}</p>` : ''}`,
            mist: src, right: good
        };
    }
    function qChart(f) {
        const opts = [L('Верно', 'True'), L('Неверно', 'False')];
        return {
            label: L('Верно ли по графику', 'True to the chart?'), task: L('Верно или неверно?', 'True or false?'), opts, ans: f.truth ? 0 : 1,
            q: `<div class="ie-chart ie-chart-q">${chartPic(f.chart)}</div><p class="ie-statement">${quote(h(f.text))}</p>`,
            fb: `<p class="ie-fb-ru">${f.truth ? L('Это верно.', 'This is true.') : L('Это неверно.', 'This is false.')} ${L('По графику', 'The chart shows')}: ${h(f.why)}</p>`,
            mist: f.text, right: opts[f.truth ? 0 : 1]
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
        return k === 'gap' ? qGap(sk, set, it) : k === 'ruen' ? qRuEn(sk, set, it) : qEnRu(sk, set, it);
    }
    function buildQuestions(sk, unit) {
        if (unit.build) return unit.build(API);
        if (unit.kind === 'mix' && sk.mixBuild) return sk.mixBuild(API);
        if (unit.kind === 'phrases') return pick(unit.set.items, SESSION).map((it, i) => phraseQ(sk, unit.set, it, i));
        if (unit.kind === 'upgrade') return pick(sk.upgrades, SESSION).map(u => qUpgrade(sk, u));
        if (unit.kind === 'syn') return pick(synUses(sk), SESSION).map(x => qSyn(sk, x.g, x.use));
        if (unit.kind === 'para') return pick(sk.paraphrase, SESSION).map(p => qPara(sk, p));
        if (unit.kind === 'avoid') return pick(sk.avoid, SESSION).map(a => qAvoid(sk, a));
        if (unit.kind === 'topic') return pick(unit.topic.items, SESSION).map((p, i) => qTopic(sk, unit.topic, p, i));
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
        const qs = pick(all, 7).map((x, i) => (i % 3 === 2 ? qRuEn(sk, x.s, x.it) : qGap(sk, x.s, x.it)));
        pick(sk.upgrades || [], 3).forEach(u => qs.push(qUpgrade(sk, u)));
        pick(synUses(sk), 2).forEach(x => qs.push(qSyn(sk, x.g, x.use)));
        pick(sk.paraphrase || [], 1).forEach(p => qs.push(qPara(sk, p)));
        pick(sk.avoid || [], 3).forEach(a => qs.push(qAvoid(sk, a)));
        const tp = [];
        (sk.topics || []).forEach(t => t.items.forEach(p => tp.push({ t, p })));
        pick(tp, 2).forEach((x, i) => qs.push(qTopic(sk, x.t, x.p, i)));
        return shuffle(qs).slice(0, MIX_SESSION);
    }

    // ---------- тренажёр ----------
    function startRun(unitId) {
        const sk = data(view.skill);
        if (!sk) return;
        const unit = unitId === 'mix' ? { id: sk.id + '_mix', kind: 'mix', title: L('Смешанная тренировка', 'Mixed practice') } : unitById(sk, unitId);
        if (!unit) return;
        run = { unit, qs: buildQuestions(sk, unit), pos: 0, right: 0, mistakes: [], answered: false };
        renderQuestion();
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }
    function renderQuestion() {
        const q = run.qs[run.pos];
        root().innerHTML = `
            <div class="arena-header">
                <button class="btn-secondary" data-ie-quit>${L('← Выйти', '← Quit')}</button>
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
        const title = q.ok ? L('✅ Верно!', '✅ Correct!') : q.odd && run.choice != null
            ? L(`❌ «${h(q.opts[run.choice])}» как раз подходит. Лишнее — «${h(q.opts[q.ans])}»`, `❌ “${h(q.opts[run.choice])}” actually fits. The odd one out is “${h(q.opts[q.ans])}”`)
            : L('❌ Не совсем', '❌ Not quite');
        const fb = document.getElementById('ie-feedback');
        if (fb) fb.innerHTML = `
            <div class="gr-fb ${q.ok ? 'ok' : 'bad'}">
                <p class="gr-fb-title">${title}</p>
                ${q.fb}
            </div>
            <div class="gr-row"><button class="btn-primary" data-ie-next id="ie-next">${run.pos + 1 < run.qs.length ? L('Дальше →', 'Next →') : L('Результат', 'Results')}</button></div>`;
    }
    // «Собери предложение»: сверху собранное, снизу оставшиеся плитки; нажатие переносит плитку туда и обратно
    function orderHtml(q) {
        const done = run.answered;
        const label = ti => h(q.show ? q.show[ti] : q.tiles[ti]);
        const placed = q.sel.length
            ? q.sel.map((ti, k) => `<button class="ie-tile" data-ie-placed="${k}"${done ? ' disabled' : ''}>${q.paras ? `<b>${k + 1}.</b> ` : ''}${label(ti)}</button>`).join('')
            : `<span class="ie-order-hint">${q.sents ? L('Нажимайте на предложения по порядку', 'Tap the sentences in order') : q.paras ? L('Нажимайте на абзацы по порядку', 'Tap the paragraphs in order') : L('Нажимайте на слова по порядку', 'Tap the words in order')}</span>`;
        const pool = q.pool.filter(ti => !q.paras || !q.sel.includes(ti)).map(ti => (q.sel.includes(ti)
            ? `<span class="ie-tile ie-tile-ghost">${label(ti)}</span>`
            : `<button class="ie-tile" data-ie-tile="${ti}"${done ? ' disabled' : ''}>${label(ti)}</button>`)).join('');
        return `
            <div class="ie-order-ans${q.paras ? ' ie-paras' : ''}${done ? (q.ok ? ' ok' : ' bad') : ''}">${placed}</div>
            ${done ? '' : `<div class="ie-order-pool${q.paras ? ' ie-paras' : ''}">${pool}</div>`}
            ${done ? '' :`<div class="gr-row"><button class="btn-primary" data-ie-check${q.sel.length === q.tiles.length ? '' : ' disabled'}>${L('Проверить', 'Check')}</button></div>`}`;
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
        const msg = pct === 100 ? L('🏆 Без единой ошибки!', '🏆 Not a single mistake!') : pct >= 80 ? L('🎉 Отлично!', '🎉 Excellent!')
            : pct >= 50 ? L('👍 Неплохо, ещё немного практики', '👍 Not bad, a bit more practice') : L('📚 Стоит перечитать фразы и попробовать снова', '📚 Read the phrases again and have another go');
        const mist = run.mistakes.map(q => `<li><span>${h(q.mist)}</span><br><small>${L('Правильно', 'Correct')}: <b>${h(q.right)}</b></small></li>`).join('');
        const unitId = run.unit.kind === 'mix' ? 'mix' : id;
        const back = run.unit.kind === 'phrases' ? `data-ie-set="${id}"` : 'data-ie-back';
        root().innerHTML = `
            <div class="arena-card gr-card">
                <h2>${msg}</h2>
                <p class="gr-score">${right} / ${total} <small>(${pct}%)</small></p>
                <p class="hint">${h(run.unit.title)} · ${L('лучший результат', 'best score')}: ${rec.best}%</p>
                ${mist ? `<div class="gr-mist-list"><h3>${L('Над чем поработать', 'What to work on')}</h3><ul>${mist}</ul></div>` : ''}
                <div class="gr-row gr-row-wrap">
                    <button class="btn-primary" data-ie-train="${unitId}">${L('🔁 Ещё раз', '🔁 Try again')}</button>
                    <button class="btn-secondary" ${back}>${run.unit.kind === 'phrases' ? L('📖 К фразам', '📖 Back to phrases') : L('← Назад', '← Back')}</button>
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
        LANG = load().lang || 'ru';
        el.lang = LANG;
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
                    <span class="gr-topic-title">${h(tx(s, 'title'))}</span><span class="gr-topic-sub">${h(tx(s, 'sub'))}</span>
                    <span class="ie-soon">${L('скоро', 'soon')}</span></div>`;
            const pct = progress(s, d);
            if (s.count) return `
                <button class="gr-topic ie-skill" data-ie-skill="${s.id}"><span class="ie-skill-ico">${s.icon}</span>
                    <span class="gr-topic-title">${h(tx(s, 'title'))}</span><span class="gr-topic-sub">${h(tx(s, 'sub'))}</span>
                    <span class="gr-topic-meta">${h(tx(s, 'countLabel'))}: ${s.count()} · ${L('пройдено', 'done')} ${pct}%</span>
                    <span class="gr-bar"><span class="gr-fill" style="width:${pct}%"></span></span></button>`;
            const n = (s.sets || []).reduce((a, x) => a + x.items.length, 0) + (s.upgrades || []).length + (s.avoid || []).length + (s.topics || []).reduce((a, t) => a + t.items.length, 0)
                + (s.colloc || []).length + (s.transform ? s.transform.items.length : 0) + (s.synonyms || []).length;
            return `
                <button class="gr-topic ie-skill" data-ie-skill="${s.id}"><span class="ie-skill-ico">${s.icon}</span>
                    <span class="gr-topic-title">${h(tx(s, 'title'))}</span><span class="gr-topic-sub">${h(tx(s, 'sub'))}</span>
                    <span class="gr-topic-meta">${L('Фраз и выражений', 'Phrases and expressions')}: ${n} · ${L('пройдено', 'done')} ${pct}%</span>
                    <span class="gr-bar"><span class="gr-fill" style="width:${pct}%"></span></span></button>`;
        }).join('');
        return `
            <div class="tips-hero ie-hero">
                <div class="ie-hero-top"><h2>🎓 ${L('Подготовка к IELTS', 'IELTS preparation')}</h2>${langSwitch()}</div>
                <p>${L('Шаблоны, фразы и лексика для каждой части экзамена. Учи фразы по функциям, смотри, как они работают в образцах, и закрепляй в тренажёрах.',
                    'Templates, phrases and vocabulary for every part of the exam. Learn phrases by function, see how they work in model answers and practise them in the drills.')}</p>
            </div>
            <div class="gr-topics ie-skills">${cards}
                <button class="gr-topic ie-skill" data-ie-vocab><span class="ie-skill-ico">📚</span>
                    <span class="gr-topic-title">${L('Академическая лексика', 'Academic vocabulary')}</span>
                    <span class="gr-topic-sub">${L('Слова для IELTS от A2 до C2 с примерами: открываются в Словаре, учатся в Тренировке', 'IELTS words from A2 to C2 with examples: they open in the Dictionary and are learnt in Training')}</span>
                    <span class="gr-topic-meta">${cnt(vocab, ['слово', 'слова', 'слов'], ['word', 'words'])}</span></button>
            </div>
            <p class="ie-disclaimer">${L('FluentMaster не связан с IELTS, British Council, IDP или Cambridge. Все тексты и образцы написаны для приложения и не являются официальными материалами экзамена.',
                'FluentMaster is not affiliated with IELTS, the British Council, IDP or Cambridge. All texts and models were written for this app and are not official exam materials.')}</p>`;
    }

    function skillHtml(sk) {
        const subs = ui(sk).subs;
        const sub = subs.some(s => s[0] === view.sub) ? view.sub : 'guide';
        let body = '';
        // свои экраны блока (Reading): sk.render[sub](API)
        if (sk.render && sk.render[sub]) body = sk.render[sub](API);
        else if (sub === 'guide') body = guideHtml(sk);
        else if (sub === 'types') body = typesHtml(sk);
        else if (sub === 'phrases') body = view.set ? setHtml(sk, view.set) : phrasesHtml(sk);
        else if (sub === 'upgrade') body = upgradeHtml(sk);
        else if (sub === 'syn') body = sk.synonyms ? synHtml(sk) : guideHtml(sk);
        else if (sub === 'avoid') body = avoidHtml(sk);
        else if (sub === 'topics') body = topicsHtml(sk);
        else if (sub === 'drill') body = drillHtml(sk);
        else if (sub === 'check') body = sk.check ? checkHtml(sk) : guideHtml(sk);
        else if (sub === 'bank') body = bankHtml();
        else if (sub === 'speak') body = speakHtml(sk);
        return `
            <div class="ie-top">
                <button class="btn-secondary" data-ie-home>← IELTS</button>
                <h2>${sk.icon} ${h(tx(sk, 'title'))}</h2>
                ${langSwitch()}
                ${sk.sets || sk.mixBuild ? `<button class="btn-primary ie-mix-btn" data-ie-train="mix">${L('🎯 Смешанная тренировка', '🎯 Mixed practice')}</button>` : ''}
            </div>
            <nav class="tips-toc ie-subs">${subs.map(([id, t]) => `<a href="#" class="${id === sub ? 'active' : ''}" data-ie-sub="${id}">${t}</a>`).join('')}</nav>
            <div class="ie-body">${body}</div>`;
    }

    function guideHtml(sk) {
        const g = sk.guide;
        const u = ui(sk);
        return `
            <div class="ie-facts">${tx(g, 'facts').map(([i, t, x]) => `<div class="tips-card ie-fact"><span class="ie-fact-ico">${i}</span><b>${h(t)}</b><p>${h(x)}</p></div>`).join('')}</div>
            <h3 class="ie-h">${L('📊 Критерии оценки: что нужно на каждый балл (4–9)', '📊 Assessment criteria: what each band needs (4–9)')}</h3>
            <p class="ie-crit-lead">${L(`Оценка ставится по ${g.criteria.length} критериям отдельно, итог — их среднее, округлённое до 0,5. Чтобы получить балл по критерию, нужно соответствовать его описанию; чтобы подняться выше — смотрите строку над ним.`,
                `Each of the ${g.criteria.length} criteria is marked separately, and the final score is their average rounded to the nearest 0.5. To get a band for a criterion, you need to match its description; to move up, look at the line above it.`)}</p>
            <div class="ie-criteria">${g.criteria.map(c => `
                <div class="tips-card ie-crit">
                    <div class="ie-crit-head"><span class="ie-code">${c.code}</span><b>${h(c.title)}</b>${isEn() && !(c.en && c.en.ru) ? '' : `<small>${h(tx(c, 'ru'))}</small>`}</div>
                    ${[4, 5, 6, 7, 8, 9].filter(b => c['b' + b]).map(b => `<p><span class="ie-band b${b}">${b}</span>${h(tx(c, 'b' + b))}</p>`).join('')}
                </div>`).join('')}</div>
            <p class="ie-note">${L('Описания пересказаны своими словами по открытым критериям экзамена, для ориентира. Баллы ниже 4 означают, что текст или речь почти не выполняют задание.',
                'The descriptions are a paraphrase of the public exam criteria, for guidance only. Bands below 4 mean that the text or the speech hardly does the task at all.')}</p>
            <h3 class="ie-h">${h(u.timeTitle)}</h3>
            <ol class="tips-routine">${tx(g, 'timePlan').map(([m, t]) => `<li><span class="tips-min">${h(m)}</span><span class="tips-step">${h(t)}</span></li>`).join('')}</ol>
            <h3 class="ie-h">${h(u.checkTitle)}</h3>
            <ul class="ie-check">${tx(g, 'checklist').map(t => `<li>${h(t)}</li>`).join('')}</ul>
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
            ? `${draw(c)}<details class="ie-chart-data"><summary>${c.type === 'map' ? L('Что изменилось (таблицей)', 'What changed (as a table)') : L('Данные таблицей', 'Data as a table')}</summary>${tableHtml(c)}</details>`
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
                    <summary>${h(tx(t, 'sampleLabel') || u.sampleLabel)}</summary>
                    ${t.dialog.map(x => `<div class="ie-qa"><p class="ie-qa-q">🧑‍🏫 ${h(x.q)}</p><p class="ie-qa-a">${marked(x.a)} ${speakBtn(x.a)}</p></div>`).join('')}
                    <p class="ie-note">${h(u.sampleNote)}</p>
                </details>`;
        else if (t.sample) {
            const wc = t.sample.reduce((s, p) => s + words(p), 0);
            sample = `
                <details class="tips-item ie-sample" open>
                    <summary>${h(tx(t, 'sampleLabel') || u.sampleLabel)}${u.countWords ? ` · ${cnt(wc, ['слово', 'слова', 'слов'], ['word', 'words'])}` : ''}</summary>
                    ${t.sample.map(p => `<p>${marked(p)} ${speakIf(p)}</p>`).join('')}
                    <p class="ie-note">${h(u.sampleNote)}</p>
                </details>`;
        }
        return `
            <p class="ie-lead">${h(u.typesLead)}</p>
            <div class="ie-chips">${sk.types.map(x => `<button class="tips-chip ie-chip${x.id === t.id ? ' active' : ''}" data-ie-type="${x.id}">${x.icon} ${h(x.title)}<small>${h(tx(x, 'ru'))}</small></button>`).join('')}</div>
            <div class="tips-card ie-type">
                <h3>${t.icon} ${h(t.title)}: ${h(tx(t, 'ru'))}</h3>
                ${t.about ? `<p class="ie-about">${h(tx(t, 'about'))}</p>` : ''}
                ${t.recognize ? `<p class="ie-label">${h(u.recognizeLabel)}</p>
                <ul class="ie-recognize">${tx(t, 'recognize').map(r => `<li>${quote(h(r))}</li>`).join('')}</ul>` : ''}
                ${task}
                <p class="ie-label">${L('План', 'Plan')}</p>
                <ol class="ie-plan">${tx(t, 'plan').map(([a, b]) => `<li><b>${h(a)}.</b> ${h(b)}</li>`).join('')}</ol>
                <p class="ie-label">${h(u.templateLabel)}</p>
                <div class="ie-template">${tx(t, 'template').map(p => `<p>${tpl(p)}</p>`).join('')}</div>
                ${sample}
                <p class="ie-label">${L('Советы', 'Tips')}</p>
                <ul class="ie-tips">${tx(t, 'tips').map(x => `<li>${h(x)}</li>`).join('')}</ul>
            </div>`;
    }

    function phrasesHtml(sk) {
        const d = load();
        return `
            <p class="ie-lead">${ui(sk).phrasesLead}</p>
            <div class="gr-topics">${sk.sets.map(s => {
                const best = bestOf(d, s.id);
                return `<div class="gr-topic ie-set">
                    <span class="gr-topic-title">${s.icon} ${h(tx(s, 'title'))}</span>
                    <span class="gr-topic-sub">${h(tx(s, 'desc'))}</span>
                    <span class="gr-topic-meta">${cnt(s.items.length, ['фраза', 'фразы', 'фраз'], ['phrase', 'phrases'])}${best ? ` · ${L('лучший результат', 'best score')} ${best}%` : ''}</span>
                    <span class="gr-bar"><span class="gr-fill" style="width:${best}%"></span></span>
                    <span class="ie-set-btns"><button class="btn-secondary" data-ie-set="${s.id}">${L('📖 Учить', '📖 Learn')}</button><button class="btn-primary" data-ie-train="${s.id}">${L('🎯 Тренировка', '🎯 Practise')}</button></span>
                </div>`;
            }).join('')}</div>`;
    }

    function setHtml(sk, id) {
        const s = sk.sets.find(x => x.id === id);
        if (!s) { view.set = null; return phrasesHtml(sk); }
        return `
            <div class="ie-set-head">
                <button class="btn-secondary" data-ie-sets>${L('← Все наборы', '← All sets')}</button>
                <h3>${s.icon} ${h(tx(s, 'title'))}</h3>
                <button class="btn-primary" data-ie-train="${s.id}">${L('🎯 Тренировка', '🎯 Practise')}</button>
            </div>
            ${s.note ? `<p class="ie-tipnote">💡 ${h(tx(s, 'note'))}</p>` : ''}
            <ul class="ie-phrases">${s.items.map(it => `
                <li class="ie-phrase">
                    <div class="ie-phrase-top"><b>${h(it.p)}</b>${it.b ? '<span class="ie-b7">7+</span>' : ''}</div>
                    <div class="ie-phrase-ru">${h(it.ru)}</div>
                    <div class="ie-phrase-ex">${speakBtn(it.ex)} ${marked(it.ex)}</div>
                    ${it.n ? `<div class="ie-phrase-note">📌 ${h(tx(it, 'n'))}</div>` : ''}
                </li>`).join('')}</ul>`;
    }

    function trainBar(id, text) {
        const best = bestOf(load(), id);
        return `<div class="ie-trainbar"><span>${h(text)}${best ? ` · ${L('лучший результат', 'best score')} ${best}%` : ''}</span><button class="btn-primary" data-ie-train="${id}">${L('🎯 Тренировка', '🎯 Practise')}</button></div>`;
    }

    function upgradeHtml(sk) {
        return `
            <p class="ie-lead">${h(ui(sk).upgradeLead)}</p>
            ${trainBar(sk.id + '_upgrade', cnt(sk.upgrades.length, ['замена', 'замены', 'замен'], ['upgrade', 'upgrades']))}
            ${groupedCards(sk.upgrades, ui(sk).upgradeGroups, u => u.g, u => {
                const start = u.ex.startsWith('*X*');
                const full = u.ex.replace('*X*', '*' + (start ? cap(u.b) : u.b) + '*');
                const note = tx(u, 'n');
                return `<div class="ie-up">
                    <div class="ie-up-pair"><span class="ie-weak">${h(u.s)}</span> → <b>${h(u.b)}</b></div>
                    <div class="ie-phrase-ru">${h(u.ru)}</div>
                    <div class="ie-phrase-ex">${speakBtn(full)} ${marked(full)}</div>
                    ${note ? `<div class="ie-up-note">📌 ${h(note)}</div>` : ''}
                </div>`;
            })}`;
    }
    // карточки по группам с заголовками; без поля группы у данных — одной сеткой
    function groupedCards(list, groups, key, card) {
        if (!groups || !list.some(key)) return `<div class="ie-upgrades">${list.map(card).join('')}</div>`;
        return groups.map(([g, title]) => {
            const part = list.filter(x => key(x) === g);
            return part.length ? `<h3 class="ie-h">${h(title)} <small class="ie-h-n">${part.length}</small></h3><div class="ie-upgrades">${part.map(card).join('')}</div>` : '';
        }).join('');
    }

    function synHtml(sk) {
        const u = ui(sk);
        return `
            <p class="ie-lead">${h(u.synLead)}</p>
            ${trainBar(sk.id + '_syn', `${u.synTitle}: ${cnt(synUses(sk).length, ['пример', 'примера', 'примеров'], ['example', 'examples'])}`)}
            ${groupedCards(sk.synonyms, u.synGroups, g => g.pos, g => {
                const use = g.uses[0];
                const full = use.ex.replace('*X*', '*' + (use.ex.startsWith('*X*') ? cap(use.b) : use.b) + '*');
                const note = tx(g, 'n');
                return `<div class="ie-up">
                    <div class="ie-up-pair"><span class="ie-weak">${h(g.w)}</span> → <b>${g.alts.map(h).join(' · ')}</b></div>
                    <div class="ie-phrase-ru">${h(g.ru)}</div>
                    <div class="ie-phrase-ex">${speakBtn(full)} ${marked(full)}</div>
                    ${note ? `<div class="ie-up-note">📌 ${h(note)}</div>` : ''}
                </div>`;
            })}
            ${sk.paraphrase ? `
            <h3 class="ie-h">✍️ ${h(u.paraTitle)}</h3>
            <ul class="ie-para-tips">${u.paraTips.map(t => `<li>${h(t)}</li>`).join('')}</ul>
            ${trainBar(sk.id + '_para', `${u.paraTitle}: ${cnt(sk.paraphrase.length, ['задание', 'задания', 'заданий'], ['task', 'tasks'])}`)}` : ''}`;
    }

    function avoidHtml(sk) {
        const group = (g, title) => `
            <h3 class="ie-h">${title}</h3>
            <div class="ie-avoid">${sk.avoid.filter(a => a.g === g).map(a => `
                <div class="ie-av">
                    <div class="ie-av-bad">❌ ${h(tx(a, 'bad'))}</div>
                    <div class="ie-av-good">✅ ${h(a.good)}</div>
                    <div class="ie-av-why">${h(tx(a, 'why'))}</div>
                </div>`).join('')}</div>`;
        return `
            <p class="ie-lead">${h(ui(sk).avoidLead)}</p>
            ${trainBar(sk.id + '_avoid', cnt(sk.avoid.length, ['пример', 'примера', 'примеров'], ['example', 'examples']))}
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
                return `<button class="tips-chip ie-chip${x.id === t.id ? ' active' : ''}" data-ie-topic="${x.id}">${x.icon} ${h(tx(x, 'title'))}${b ? `<small>${b}%</small>` : ''}</button>`;
            }).join('')}</div>
            ${trainBar(id, `${t.icon} ${tx(t, 'title')}: ${cnt(t.items.length, ['сочетание', 'сочетания', 'сочетаний'], ['collocation', 'collocations'])}`)}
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
            const cards = n => cnt(n, ['карточка', 'карточки', 'карточек'], ['card', 'cards']);
            const qs = n => cnt(n, ['вопрос', 'вопроса', 'вопросов'], ['question', 'questions']);
            return `
                <p class="ie-lead">${L(`Вопросы в стиле экзамена по ${all.length} темам: ${qs(n1)} Part 1, ${cards(n2)} Part 2 и ${qs(n3)} Part 3 к ним. Выберите тему, прочитайте вопросы вслух и ответьте сами себе, или запустите тренажёр — он задаст случайные вопросы с таймером.`,
                    `Exam-style questions on ${all.length} topics: ${qs(n1)} for Part 1, ${cards(n2)} for Part 2 and ${qs(n3)} for Part 3 that go with them. Choose a topic, read the questions aloud and answer them yourself, or open the trainer: it asks random questions with a timer.`)}</p>
                <div class="ie-trainbar"><span>${L('⏱ Случайные вопросы по всем темам', '⏱ Random questions on all topics')}</span><button class="btn-primary" data-ie-sub="speak">${L('Открыть тренажёр', 'Open the trainer')}</button></div>
                <div class="gr-topics sp-themes">${all.map(t => `
                    <button class="gr-topic sp-theme" data-ie-theme="${t.id}">
                        <span class="gr-topic-title">${t.icon} ${h(tx(t, 'title'))}</span>
                        <span class="gr-topic-meta">Part 1: ${t.p1.length} · Part 2: ${cards(t.cards.length)} · Part 3: ${t.cards.reduce((a, c) => a + c.p3.length, 0)}</span>
                    </button>`).join('')}</div>`;
        }
        const q = s => `<li>${speakBtn(s)} ${h(s)}</li>`;
        return `
            <div class="ie-set-head">
                <button class="btn-secondary" data-ie-theme="">${L('← Все темы', '← All topics')}</button>
                <h3>${th.icon} ${h(tx(th, 'title'))}</h3>
                <button class="btn-primary" data-sp="setup" data-sp-theme="${th.id}">${L('⏱ Тренироваться', '⏱ Practise')}</button>
            </div>
            <div class="tips-card sp-part">
                <h3>👋 Part 1 <small>${L('ответ 2–4 предложения, 15–25 секунд', 'answer in 2–4 sentences, 15–25 seconds')}</small></h3>
                <ul class="sp-qs">${th.p1.map(q).join('')}</ul>
            </div>
            ${th.cards.map((c, i) => `
            <div class="tips-card sp-part">
                <h3>🗂 Part 2 · ${L('карточка', 'card')} ${i + 1} <small>${L('1 минута на подготовку, говорить до 2 минут', '1 minute to prepare, speak for up to 2 minutes')}</small></h3>
                <div class="ie-cuecard"><b>${h(c.title)}</b> ${speakBtn(c.title)}<p>You should say:</p><ul>${c.points.map(p => `<li>${h(p)}</li>`).join('')}</ul></div>
                <h3 class="sp-p3-h">💬 ${L('Part 3 к этой карточке', 'Part 3 for this card')} <small>${L('4–6 предложений, 30–60 секунд', '4–6 sentences, 30–60 seconds')}</small></h3>
                <ul class="sp-qs">${c.p3.map(q).join('')}</ul>
            </div>`).join('')}`;
    }

    // ---------- Speaking: тренажёр ответов (вопрос → таймер → самопроверка) ----------
    const SP_KEY = 'vm_ielts_sp';
    // [id, название, описание, английское название, английское описание]
    const SP_MODES = [
        ['exam', '🎓 Весь экзамен', 'Part 1 → карточка Part 2 → Part 3 по теме карточки, как на экзамене (~13 вопросов)',
            '🎓 Full test', 'Part 1 → a Part 2 card → Part 3 on the card topic, as in the exam (~13 questions)'],
        ['p1', '👋 Part 1', '8 коротких вопросов о вас', '👋 Part 1', '8 short questions about you'],
        ['p2', '🗂 Part 2', '3 карточки: минута на подготовку и 2 минуты речи', '🗂 Part 2', '3 cards: one minute to prepare and 2 minutes to speak'],
        ['p3', '💬 Part 3', '6 вопросов для рассуждения', '💬 Part 3', '6 discussion questions']
    ];
    // цель по времени и подсказка по длине ответа; en — подсказка и самопроверка по-английски
    const SP_PART = {
        p1: { name: 'Part 1', min: 10, ok: 15, max: 35, hint: 'Ответьте в 2–4 предложения: ответ, причина, пример (15–25 секунд).',
            check: ['Ответил прямо на вопрос в первом предложении', 'Объяснил причину (because…, mainly because…)', 'Добавил пример или деталь', 'Использовал нужное время (прошлое, настоящее)'],
            en: { hint: 'Answer in 2–4 sentences: answer, reason, example (15–25 seconds).',
                check: ['I answered the question directly in the first sentence', 'I gave a reason (because…, mainly because…)', 'I added an example or a detail', 'I used the right tense (past, present)'] } },
        p2: { name: 'Part 2', min: 60, ok: 100, max: 999, prep: 60, talk: 120, hint: 'Минута на подготовку: запишите ключевые слова по каждому пункту. Потом говорите до 2 минут.',
            check: ['Рассказал по всем пунктам карточки', 'Говорил почти все 2 минуты', 'Добавлял детали: где, когда, кто, что чувствовал', 'Подробно объяснил «почему» в последнем пункте', 'Почти не было долгих пауз'],
            en: { hint: 'One minute to prepare: note down key words for each point. Then speak for up to 2 minutes.',
                check: ['I covered every point on the card', 'I spoke for almost the full 2 minutes', 'I added details: where, when, who, how I felt', 'I explained the “why” in the last point in detail', 'There were hardly any long pauses'] } },
        p3: { name: 'Part 3', min: 20, ok: 30, max: 75, hint: 'Мнение → объяснение → пример → оговорка (30–60 секунд).',
            check: ['Чётко высказал мнение', 'Объяснил причины или последствия', 'Привёл пример из жизни или своей страны', 'Обобщал, а не говорил только о себе', 'Признал другую точку зрения или сделал оговорку'],
            en: { hint: 'Opinion → explanation → example → reservation (30–60 seconds).',
                check: ['I gave a clear opinion', 'I explained causes or consequences', 'I gave an example from life or from my country', 'I generalised instead of talking only about myself', 'I acknowledged another point of view or added a reservation'] } }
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
            if (st) st.textContent = L('🔴 идёт запись', '🔴 recording');
        } catch (e) {
            const st = document.getElementById('sp-recstate');
            if (st) st.textContent = L('микрофон недоступен', 'microphone not available');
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
                <button class="btn-secondary" data-sp="quit">${L('← Выйти', '← Quit')}</button>
                <span class="badge">${P.name}${it.theme ? ' · ' + it.theme.icon + ' ' + h(tx(it.theme, 'title')) : ''}</span>
                <span>${sp.pos + 1} / ${sp.items.length}</span>
            </div>`;
        const ask = it.card
            ? `<div class="ie-cuecard sp-cue"><b>${h(it.card.title)}</b><p>You should say:</p><ul>${it.card.points.map(p => `<li>${h(p)}</li>`).join('')}</ul></div>`
            : `<p class="sp-q">🧑‍🏫 ${h(it.q)}</p>`;
        const tpl = sk.types.find(t => t.id === (it.part === 'p1' ? 'part1' : it.part === 'p2' ? 'part2' : 'part3'));
        const formula = tpl ? `<details class="sp-hint"><summary>${L('💡 Подсказка: формула ответа', '💡 Hint: answer formula')}</summary>${tx(tpl, 'template').map(p => `<p>${h(p).replace(/\[([^\]]+)\]/g, '<span class="ie-ph">$1</span>')}</p>`).join('')}</details>` : '';
        let body;
        if (sp.phase === 'prep') body = `
            <p class="sp-phase">${L('📝 Подготовка', '📝 Preparation')}</p>
            <div class="sp-time" id="sp-time">${mmss(sp.endAt - Date.now())}</div>
            <p class="ie-note">${h(tx(P, 'hint'))}</p>
            <textarea class="sp-notes" id="sp-notes" rows="4" placeholder="${L('Ключевые слова по пунктам карточки…', 'Key words for each point on the card…')}">${h(sp.notes || '')}</textarea>
            ${formula}
            <div class="gr-row"><button class="btn-primary" data-sp="talk">${L('🎙 Начать говорить', '🎙 Start speaking')}</button></div>`;
        else if (sp.phase === 'talk') body = `
            <p class="sp-phase">${L('🎙 Отвечайте вслух', '🎙 Answer aloud')}${it.part === 'p2' ? L(' — осталось', ': time left') : ''}</p>
            <div class="sp-time" id="sp-time">${it.part === 'p2' ? mmss(sp.endAt - Date.now()) : mmss(Date.now() - sp.startAt)}</div>
            <p class="ie-note">${h(tx(P, 'hint'))} ${spOpt.rec ? `<span id="sp-recstate" class="sp-rec">${L('🎙 запись…', '🎙 recording…')}</span>` : ''}</p>
            ${it.part === 'p2' && sp.notes ? `<div class="sp-notes-view">📝 ${h(sp.notes)}</div>` : ''}
            ${formula}
            <div class="gr-row gr-row-wrap">
                <button class="btn-primary" data-sp="done">${L('✅ Я ответил', '✅ I’ve answered')}</button>
                <button class="btn-secondary" data-sp="say">${L('🔊 Повторить вопрос', '🔊 Repeat the question')}</button>
                <button class="btn-secondary" data-sp="skip">${L('↷ Пропустить', '↷ Skip')}</button>
            </div>`;
        else {
            const s = sp.spent;
            const verdict = s < P.min ? ['bad', it.part === 'p2' ? L('Меньше минуты — старайтесь говорить почти все 2 минуты: добавляйте детали и чувства.', 'Under a minute: try to speak for almost the full 2 minutes by adding details and feelings.') : L('Коротковато — добавьте причину и пример.', 'A bit short: add a reason and an example.')]
                : s < P.ok ? ['warn', it.part === 'p2' ? L('Неплохо, но можно дольше: цель — почти 2 минуты.', 'Not bad, but you can go on longer: the goal is almost 2 minutes.') : L('Нормально, но можно чуть развёрнутее.', 'OK, but you could say a little more.')]
                : s <= P.max ? ['ok', L('Хорошая длина ответа.', 'Good answer length.')] : ['warn', L('Длинновато: в Part 1 хватит 15–25 секунд, экзаменатору нужно успеть задать все вопросы.', 'A bit long: 15–25 seconds is enough in Part 1, the examiner needs time to ask all the questions.')];
            body = `
            <div class="gr-fb ${verdict[0] === 'ok' ? 'ok' : 'bad'} sp-review">
                <p class="gr-fb-title">⏱ ${mmss(s * 1000)} — ${verdict[1]}</p>
                <div id="sp-audio">${sp.audio ? `<audio controls src="${sp.audio}"></audio>` : spOpt.rec ? `<span class="ie-note">${L('готовим запись…', 'preparing the recording…')}</span>` : ''}</div>
                <p class="ie-label">${L('Проверьте себя честно:', 'Check yourself honestly:')}</p>
                <div class="sp-checks">${tx(P, 'check').map((c, i) => `<label><input type="checkbox" data-sp-check="${i}"${sp.checks.includes(i) ? ' checked' : ''}> ${h(c)}</label>`).join('')}</div>
            </div>
            ${formula}
            <div class="gr-row"><button class="btn-primary" data-sp="next" id="sp-next">${sp.pos + 1 < sp.items.length ? L('Следующий вопрос →', 'Next question →') : L('Результат', 'Results')}</button></div>`;
        }
        return `${head}<div class="arena-card gr-card ie-card sp-card">${ask}${body}</div>`;
    }
    function spSetupHtml() {
        const opts = spBank().map(t => `<option value="${t.id}"${spOpt.theme === t.id ? ' selected' : ''}>${t.icon} ${h(tx(t, 'title'))}</option>`).join('');
        return `
            <p class="ie-lead">${L('Тренажёр задаёт случайные вопросы, как экзаменатор: вопрос звучит вслух, вы отвечаете сами себе, а таймер показывает, хватает ли длины ответа. После каждого ответа — короткая самопроверка. Можно включить запись, чтобы послушать себя со стороны (запись остаётся только в браузере).',
                'The trainer asks random questions like an examiner: you hear the question, answer it aloud, and the timer shows whether your answer is long enough. After each answer there is a short self-check. You can turn on recording to listen to yourself (the recording stays in your browser only).')}</p>
            <div class="tips-card sp-setup">
                <p class="ie-label">${L('Что тренируем', 'What to practise')}</p>
                <div class="ie-chips sp-modes">${SP_MODES.map(([id, t, d, te, de]) => `<button class="tips-chip ie-chip${spOpt.mode === id ? ' active' : ''}" data-sp="mode" data-sp-mode="${id}">${L(t, te)}<small>${h(L(d, de))}</small></button>`).join('')}</div>
                <p class="ie-label">${L('Тема', 'Topic')}</p>
                <select id="sp-theme" class="sp-select"><option value="all">${L('🎲 Все темы вперемешку', '🎲 All topics, mixed')}</option>${opts}</select>
                <label class="sp-opt"><input type="checkbox" id="sp-voice"${spOpt.voice ? ' checked' : ''}> ${L('🔊 Озвучивать вопросы', '🔊 Read the questions aloud')}</label>
                <label class="sp-opt"><input type="checkbox" id="sp-rec"${spOpt.rec ? ' checked' : ''}> ${L('🎙 Записывать мои ответы, чтобы послушать', '🎙 Record my answers so I can listen to them')}</label>
                <div class="gr-row"><button class="btn-primary" data-sp="start">${L('▶ Начать', '▶ Start')}</button></div>
            </div>
            <p class="ie-note">${L('Отвечайте вслух, даже если вы одни: в Speaking важна беглость, а её тренирует только речь. Вопросы по темам целиком — во вкладке «🎤 Вопросы по темам».',
                'Answer aloud even when you are alone: Speaking is about fluency, and only speaking trains it. All the questions for each topic are in the “🎤 Questions by topic” tab.')}</p>`;
    }
    function spEndHtml() {
        const r = sp.results, done = r.filter(x => !x.skipped);
        const total = done.reduce((s, x) => s + x.spent, 0);
        const chk = done.reduce((s, x) => s + x.checks, 0), of = done.reduce((s, x) => s + x.of, 0);
        const pct = of ? Math.round(chk / of * 100) : 0;
        return `
            <div class="arena-card gr-card">
                <h2>${pct >= 80 ? L('🎉 Отличная практика!', '🎉 Great practice!') : pct >= 50 ? L('👍 Хорошая работа', '👍 Good work') : L('🗣 Главное — говорить регулярно', '🗣 The key is to speak regularly')}</h2>
                <p class="gr-score">${done.length} / ${r.length} <small>${L('ответов', 'answers')}</small></p>
                <p class="hint">${L(`Вы говорили ${mmss(total * 1000)} · самопроверка: ${pct}% пунктов выполнено`, `You spoke for ${mmss(total * 1000)} · self-check: ${pct}% of points done`)}</p>
                <ul class="sp-results">${r.map(x => `<li><span class="badge">${SP_PART[x.part].name}</span> ${h(x.text)} <small>${x.skipped ? L('пропущен', 'skipped') : mmss(x.spent * 1000) + ' · ' + x.checks + '/' + x.of}</small></li>`).join('')}</ul>
                <div class="gr-row gr-row-wrap">
                    <button class="btn-primary" data-sp="start">${L('🔁 Ещё раз', '🔁 Again')}</button>
                    <button class="btn-secondary" data-sp="setup">${L('⚙ Другие настройки', '⚙ Change settings')}</button>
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

    // [значок, описание, описание по-английски]
    const DRILL_INFO = {
        order: ['🧱', 'Слова перемешаны: соберите предложение по порядку. Выделенная фраза из раздела «Фразы» идёт одним блоком.',
            'The words are mixed up: put the sentence back in order. The highlighted phrase from the “Phrases” section is one block.'],
        colloc: ['🔗', 'Какое слово сочетается, а какое лишнее: прилагательное + существительное, глагол + наречие, глагол + существительное, предлоги.',
            'Which word goes with the others and which is the odd one out: adjective + noun, verb + adverb, verb + noun, prepositions.'],
        transform: ['🔄', '', ''],
        paras: ['📑', 'Абзацы образца перемешаны: восстановите порядок — вступление, обзор или основная часть, заключение. Видно начало каждого абзаца. А ещё — предложения внутри абзаца: расставьте их так, чтобы мысль шла логично.',
            'The paragraphs of a model answer are mixed up: restore the order — introduction, overview or body, conclusion. You see the start of each paragraph. There are also sentences inside a paragraph: put them in an order that makes the idea flow logically.'],
        linkers: ['🔀', 'Прочитайте два предложения и выберите связку для начала второго: противопоставление, добавление, следствие, пример…',
            'Read two sentences and choose a linker to start the second one: contrast, addition, result, example…'],
        errors: ['🔍', 'В каждом предложении одна ошибка, типичная для русскоязычных: нажмите на неверное слово.',
            'Each sentence has one mistake that Russian speakers typically make: tap the wrong word.'],
        chart: ['📊', 'Программа сама составляет утверждения по цифрам графиков из «Типов графиков». Решите, верно или нет: каждый раз новые.',
            'The app makes up statements from the figures in the charts in “Chart types”. Decide whether each one is true or false: they are new every time.']
    };
    function drillHtml(sk) {
        const d = load();
        const cards = drillUnits(sk).map(u => {
            const best = bestOf(d, u.id);
            const [ico, desc, descEn] = DRILL_INFO[u.kind];
            const n = u.kind === 'order' ? cnt(orderPool(sk).length, ['предложение', 'предложения', 'предложений'], ['sentence', 'sentences'])
                : u.kind === 'colloc' ? cnt(sk.colloc.length, ['сочетание', 'сочетания', 'сочетаний'], ['collocation', 'collocations'])
                : u.kind === 'transform' ? cnt(sk.transform.items.length, ['пара', 'пары', 'пар'], ['pair', 'pairs'])
                : u.kind === 'paras' ? cnt(parasPool(sk).length + sentPool(sk).length, ['задание', 'задания', 'заданий'], ['task', 'tasks'])
                : u.kind === 'linkers' ? cnt(sk.linkers.items.length, ['задание', 'задания', 'заданий'], ['task', 'tasks'])
                : u.kind === 'errors' ? cnt(sk.errors.length, ['предложение', 'предложения', 'предложений'], ['sentence', 'sentences'])
                : cnt(chartsOf(sk).length, ['график', 'графика', 'графиков'], ['chart', 'charts']);
            return `<div class="gr-topic ie-set">
                <span class="gr-topic-title">${ico} ${h(u.title)}</span>
                <span class="gr-topic-sub">${h(L(desc, descEn) || tx(sk.transform, 'desc'))}</span>
                <span class="gr-topic-meta">${n}${best ? ` · ${L('лучший результат', 'best score')} ${best}%` : ''}</span>
                <span class="gr-bar"><span class="gr-fill" style="width:${best}%"></span></span>
                <span class="ie-set-btns"><button class="btn-primary" data-ie-train="${u.id}">${L('🎯 Тренировка', '🎯 Practise')}</button></span>
            </div>`;
        }).join('');
        const colloc = sk.colloc ? `
            <details class="tips-item ie-sample"><summary>${L('🔗 Все сочетания', '🔗 All collocations')}</summary><ul class="ie-colloc">${sk.colloc.map(c => `
                <li><span>${gapLine(c.ex)}</span><span class="ie-colloc-ok">✅ ${h(c.ok.join(', '))}</span><span class="ie-colloc-bad">❌ ${h(c.bad.join(', '))}</span></li>`).join('')}</ul></details>` : '';
        const tr = sk.transform ? `
            <details class="tips-item ie-sample"><summary>🔄 ${h(tx(sk.transform, 'title'))}: ${L('все пары', 'all pairs')}</summary><ul class="ie-colloc">${sk.transform.items.map(it => `
                <li><span>${h(it.a)}</span><span class="ie-colloc-ok">↔ ${h(it.b)}</span></li>`).join('')}</ul></details>` : '';
        return `
            <p class="ie-lead">${L('Упражнения с точной проверкой: у каждого задания есть правильный ответ, программа сверяет ваш выбор с ним. Ошибки попадают в список «Над чем поработать».',
                'Exercises with exact checking: each task has a correct answer and the app compares your choice with it. Mistakes go into the “What to work on” list.')}</p>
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

    // типичные ошибки: [выражение, как правильно, как правильно по-английски, 'lex' — ошибка словаря, а не грамматики]
    const ERR_RULES = [
        [/\b(?:increas|decreas|ris|ros|fell|fall|grew|grow|drop|declin)\w* on \d/i, 'на сколько — by: increased by 20%', 'the size of a change takes by: increased by 20%'],
        [/\bdespite of\b/i, 'despite без of (или in spite of)', 'despite without of (or in spite of)'],
        [/\b(?:informations|advices|knowledges|equipments|furnitures|evidences|homeworks|luggages)\b/i, 'неисчисляемое существительное — без -s', 'uncountable noun: no -s'],
        [/\b(?:an?) (?:advice|information|furniture|equipment|homework|luggage)\b/i, 'неисчисляемое — без a / an', 'uncountable: no a / an'],
        [/\blook(?:ing|s)? forward to (?:hear|see|meet|receive|get|work|visit|speak)\b/i, 'look forward to + -ing: hearing', 'look forward to + -ing: hearing'],
        [/\bdiscuss(?:es|ed|ing)? about\b/i, 'discuss без about', 'discuss without about'],
        [/\bemphasi[sz](?:e|es|ed|ing) on\b/i, 'emphasise без on', 'emphasise without on'],
        [/\bthe amount of (?:people|cars|students|children|tourists|visitors|users|workers|households|countries|cities|employees)\b/i, 'исчисляемые — the number of', 'countable nouns take the number of'],
        [/\bin \d{4} year\b/i, 'in 1990, без year', 'in 1990, without year'],
        [/\bpeople (?:is|was|has|does|doesn't)\b/i, 'people — множественное число: people are / have', 'people is plural: people are / have'],
        [/\b(?:more|most) (?:better|worse|bigger|smaller|easier|harder|best|worst|cheaper)\b/i, 'двойное сравнение: better, а не more better', 'double comparative: better, not more better'],
        [/\bexplain (?:me|him|her|us|them)\b/i, 'explain something to me', 'explain something to me'],
        [/\bsuggest(?:s|ed)? (?:me|him|her|us|them) to\b/i, 'suggest that I… / suggest doing', 'suggest that I… / suggest doing'],
        [/\bdepend(?:s|ed|ing)? of\b/i, 'depend on', 'depend on'],
        [/\b(?:is|are|was|were) depend on\b/i, 'depend on или be dependent on', 'depend on or be dependent on'],
        [/\bsuffer(?:s|ed|ing)? of\b/i, 'suffer from', 'suffer from'],
        [/\bcomplain(?:s|ed|ing)? on\b/i, 'complain about', 'complain about'],
        [/\bfrom [£$]?\d[\d,.]*%? until\b/i, 'from … to, а не until', 'from … to, not until'],
        [/\bthe percent of\b/i, 'без числа — the percentage of', 'without a number: the percentage of'],
        [/\binterested on\b/i, 'interested in', 'interested in', 'lex'],
        [/\bI am interesting in\b/i, 'I am interested in', 'I am interested in'],
        [/\b(?:make|makes|made|making) (?:a )?research(?:es)?\b/i, 'do / carry out research', 'do / carry out research', 'lex'],
        [/\b(?:do|does|did|doing) (?:a )?mistakes?\b/i, 'make a mistake', 'make a mistake', 'lex'],
        [/\b(?:prices?|numbers?|figures?|sales|rates?|levels?|temperatures?|profits?) raised\b/i, 'цифры rose (rise), а не raised', 'figures rose (rise), not raised'],
        [/\baffect on\b/i, 'effect on (существительное) или affect без on (глагол)', 'effect on (noun) or affect without on (verb)'],
        [/\bin the other hand\b/i, 'on the other hand', 'on the other hand', 'lex'],
        [/\bon my opinion\b/i, 'in my opinion', 'in my opinion'],
        [/\baccording to me\b/i, 'in my opinion / I believe', 'in my opinion / I believe'],
        [/\bI am (?:agree|disagree)\b/i, 'I agree / I disagree без am', 'I agree / I disagree without am'],
        [/\bgrateful if you can\b/i, 'I would be grateful if you could', 'I would be grateful if you could'],
        [/\b(?:letter|email) from \d{1,2}(?:st|nd|rd|th)? (?:January|February|March|April|May|June|July|August|September|October|November|December)\b/i, 'письмо от 5 мая — letter of 5 May', 'a letter dated 5 May is a letter of 5 May («письмо от» is not from)'],
        [/\b(?:\d+|two|three|four|five|six|several|a few) (?:days|weeks|months|years) before(?=[.,;!]|\s*$)/i, 'назад от сегодняшнего дня — ago', 'counting back from today: ago'],
        [/\b(?:can|must|should|could|might) to\b/i, 'после модального глагола — без to', 'no to after a modal verb'],
        [/\b(?:protect|destroy|harm|damage|save) the nature\b/i, 'nature (природа) — без the', 'nature (the natural world) takes no the', 'lex'],
        [/\bapologi[sz]e of\b/i, 'apologise for', 'apologise for'],
        [/\b(?:people|children|students) (?:thinks|says|believes|wants|needs|likes|goes|gets|makes|prefers|spends|feels)\b/i, 'множественное число — глагол без -s: people think', 'plural subject, so the verb has no -s: people think'],
        [/\b(?:it|he|she) don't\b/i, 'он / она / оно — doesn\'t', 'he / she / it takes doesn\'t'],
        [/\b(?:goverment|enviroment|wich|untill|recieve[sd]?|beleive[sd]?|adress|accomodation|occured|begining|tommorow|definately|neccessary|seperate|responsability|developement|advertisment|knowlege|bussiness|wheather|truely|arguement|independant)\b/i, 'орфография: проверьте написание слова', 'spelling: check how the word is spelt', 'lex']
    ];
    // разговорное — только для формального текста: [выражение, пояснение, пояснение по-английски]
    const STYLE_RULES = [
        [/\b(?:a lot of|lots of)\b/i, 'разговорно: many / much / a large number of', 'informal: many / much / a large number of'],
        [/\bkids?\b/i, 'разговорно: children', 'informal: children'],
        [/\bstuff\b/i, 'разговорно: things, items, belongings', 'informal: things, items, belongings'],
        [/\b(?:gonna|wanna|gotta)\b/i, 'разговорная форма', 'informal form'],
        [/\b(?:okay|OK)\b/, 'разговорно', 'informal'],
        [/\b(?:awesome|cool|guys)\b/i, 'разговорно', 'informal'],
        [/\betc\.?(?=\s|$)/i, 'etc. в эссе лучше заменить: such as …', 'better to replace etc. in an essay: such as …'],
        [/\band so on\b/i, 'разговорно: such as …', 'informal: such as …'],
        [/\bpretty (?:good|bad|much|big|hard|easy)\b/i, 'pretty = «довольно» (разговорно): quite / fairly', 'pretty meaning “rather” is informal: quite / fairly'],
        [/\bget(?:s|ting)? (?:better|worse)\b/i, 'get better → improve, get worse → deteriorate', 'get better → improve, get worse → deteriorate'],
        [/!/, 'восклицательный знак — не для формального текста', 'an exclamation mark does not belong in a formal text']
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
        const vol = `${L('Объём', 'Length')}: ${cnt(n, ['слово', 'слова', 'слов'], ['word', 'words'])}`;
        if (n < c.min) add('bad', vol, L(`Нужно не меньше ${c.min}. Короткий ответ снижает балл за выполнение задания.`, `You need at least ${c.min}. A short answer lowers the score for completing the task.`),
            n < c.min * 0.5 ? { ta: 2, cap: { ta: 4, cc: 5, lr: 5, gr: 5 } } : n < c.min * 0.8 ? { ta: 1.5 } : { ta: 1 });
        else if (n > c.max) add('warn', vol, L(`Минимум ${c.min}; писать больше ${c.max} нет смысла — время нужнее для проверки.`, `The minimum is ${c.min}; there is no point writing more than ${c.max}: the time is better spent checking.`));
        else add('ok', vol, L(`Норма: от ${c.min}.`, `Target: ${c.min} or more.`));

        // 2. структура
        const parasN = `${L('Абзацев', 'Paragraphs')}: ${paras.length}`;
        if (kind === 'letter') checkLetter(norm, paras, tone, add);
        else {
            if (paras.length <= 1) add('bad', L('Нет абзацев', 'No paragraphs'), L(`Разбейте текст на ${c.paras[0]}–${c.paras[1]} абзаца (Enter между абзацами): без абзацев снижают балл за связность.`, `Split the text into ${c.paras[0]}–${c.paras[1]} paragraphs (press Enter between them): without paragraphs the coherence score goes down.`), { cc: 2, cap: { cc: 5 } });
            else if (paras.length < c.paras[0] || paras.length > c.paras[1]) add('warn', parasN, L(`Обычно их ${c.paras[0]}–${c.paras[1]}: ${kind === 'essay' ? 'вступление, 2–3 абзаца с аргументами, заключение' : 'вступление, обзор, 1–2 абзаца с деталями'}.`,
                `There are usually ${c.paras[0]}–${c.paras[1]}: ${kind === 'essay' ? 'an introduction, 2–3 body paragraphs with arguments, a conclusion' : 'an introduction, an overview, 1–2 paragraphs of details'}.`), { cc: 0.5 });
            else add('ok', parasN, L('Структура по абзацам в порядке.', 'The paragraph structure is fine.'));
        }

        // 3. по виду задания
        if (kind === 'report') {
            const ov = sentences.find(s => /^(overall|in general|it is clear that|generally|in summary|it is evident that)\b/i.test(s.trim()) || /\boverall,/i.test(s));
            if (!ov) add('bad', L('Нет обзора', 'No overview'), L('Начните второй абзац с Overall, … и опишите главные тенденции без цифр. Без обзора балл за Task Achievement обычно не выше 5.', 'Start the second paragraph with Overall, … and describe the main trends without figures. Without an overview, Task Achievement is usually no higher than 5.'), { ta: 1.5, cap: { ta: 5 } });
            else if (/\d+(?:[.,]\d+)?\s*(?:%|per cent|million|thousand|hours|units|tonnes)|[£$]\d/i.test(ov)) add('warn', L('В обзоре есть цифры', 'Figures in the overview'), L(`«${ov.trim().slice(0, 80)}…» — в обзоре только общая картина, цифры — в абзацах с деталями.`, `“${ov.trim().slice(0, 80)}…”: the overview gives only the big picture; figures go in the detail paragraphs.`), { ta: 0.5 });
            else add('ok', L('Обзор есть', 'Overview present'), ov.trim().slice(0, 100) + (ov.length > 100 ? '…' : ''));
            const op = find(/\b(?:I think|I believe|in my opinion|I feel|in my view|personally)\b/i, 'ie-m-err', L('в Task 1 нет мнения', 'no opinions in Task 1'));
            if (op.length) add('bad', L('Мнение в отчёте', 'Opinion in the report'), `${uniq(op).join(', ')}: ${L('в Task 1 только то, что видно на графике.', 'Task 1 covers only what the chart shows.')}`, { ta: 1 });
            const cause = find(/\b(?:because|due to|the reason (?:is|was|for))\b/i, 'ie-m-style', L('причины в Task 1 не объясняют', 'Task 1 does not explain causes'));
            if (cause.length) add('warn', L('Объяснение причин', 'Explaining causes'), `${uniq(cause).join(', ')}: ${L('догадки о причинах в Task 1 не нужны: описывайте только данные.', 'guesses about causes are not needed in Task 1: describe only the data.')}`, { ta: 0.5 });
            if (/\b(?:in conclusion|to conclude)\b/i.test(norm)) { find(/\b(?:in conclusion|to conclude)\b/i, 'ie-m-style', L('вместо заключения — обзор', 'use an overview instead of a conclusion')); add('warn', L('Заключение в Task 1', 'Conclusion in Task 1'), L('In conclusion здесь не нужен: главное уже сказано в обзоре.', 'In conclusion is not needed here: the main points are already in the overview.')); }
            const first = paras[0] || '';
            if (!/^the (?:line |bar |pie |two |three )?(?:graph|chart|charts|table|diagram|maps?|figure|illustration|pie charts)\b/i.test(first)) add('warn', L('Начало отчёта', 'Opening of the report'), L('Обычно отчёт начинают так: The graph / chart / table / diagram / maps …', 'A report usually starts like this: The graph / chart / table / diagram / maps …'), { ta: 0.5 });
            const tid = t && t.id;
            if (tid === 'process') {
                const pas = (norm.match(/\b(?:is|are)\s+(?:then\s+)?(?:\w+ed|built|made|taken|sent|cut|put|sold|given|kept|held|shown|known|done|frozen|chosen|brought|ground|thrown|drawn|grown|poured)\b/gi) || []).length;
                if (pas < 3) add('warn', L('Мало пассива', 'Too little passive'), L('В описании процесса главная грамматика — пассив: is collected, are washed.', 'The key grammar for a process is the passive: is collected, are washed.'), { gr: 0.5 });
                else add('ok', `${L('Пассив', 'Passive')}: ${pas}`, L('Процесс описан в пассиве.', 'The process is described in the passive.'));
            } else if (tid === 'map') {
                const pas = (norm.match(/\b(?:has|have) been \w+|\b(?:was|were) \w+(?:ed|built|made)\b/gi) || []).length;
                if (pas < 2) add('warn', L('Мало пассива', 'Too little passive'), L('Изменения на карте описывают пассивом: has been replaced, was built.', 'Changes on a map are described in the passive: has been replaced, was built.'), { gr: 0.5 });
                else add('ok', `${L('Пассив', 'Passive')}: ${pas}`, L('Изменения описаны в пассиве.', 'The changes are described in the passive.'));
            } else {
                const nums = (norm.match(/\b\d[\d,.]*%?/g) || []).length;
                if (nums < 3) add('bad', `${L('Цифр', 'Figures')}: ${nums}`, L('Подкрепите описание цифрами с графика: без данных отчёт не засчитают полностью.', 'Support the description with figures from the chart: without data the report will not get full credit.'), { ta: 1, cap: { ta: 5 } });
                else add('ok', `${L('Цифр', 'Figures')}: ${nums}`, L('Детали подкреплены данными.', 'The details are supported by data.'));
                if (!/\b(?:projected|expected|predicted|forecast|will)\b/i.test(norm)) {
                    const pres = find(/\b(?:increases|decreases|rises|falls|grows|drops|declines|fluctuates)\b/i, 'ie-m-err', L('прошлые годы — прошедшее время', 'past years need the past tense'));
                    if (pres.length) add('warn', L('Время глаголов', 'Verb tense'), `${uniq(pres).join(', ')}: ${L('если годы на графике в прошлом, нужно прошедшее время: rose, fell.', 'if the years on the chart are in the past, use the past tense: rose, fell.')}`, { gr: 0.5 });
                }
            }
        }
        if (kind === 'essay') {
            const last = paras[paras.length - 1] || '';
            const CONC = /\b(?:in conclusion|to conclude|to sum up|in summary|all in all|to summari[sz]e)\b/i;
            if (CONC.test(last)) add('ok', L('Заключение есть', 'Conclusion present'), L('Последний абзац подводит итог.', 'The last paragraph sums up.'));
            else if (CONC.test(norm)) add('warn', L('Заключение не в конце', 'Conclusion not at the end'), L('In conclusion / To sum up — в начале последнего абзаца.', 'In conclusion / To sum up goes at the start of the last paragraph.'), { cc: 0.5 });
            else add('bad', L('Нет заключения', 'No conclusion'), L('Добавьте последний абзац: In conclusion, … — повторите позицию другими словами.', 'Add a final paragraph: In conclusion, … and restate your position in other words.'), { ta: 1, cc: 0.5 });
            if (t && (c.opinionTypes || []).includes(t.id)) {
                if (/\b(?:I (?:strongly |firmly |would )?(?:believe|think|agree|disagree|argue|feel)|in my (?:opinion|view)|my view is|from my perspective)\b/i.test(norm)) add('ok', L('Позиция обозначена', 'Position stated'), L('В эссе-мнении позиция видна.', 'Your position is clear in this opinion essay.'));
                else add('warn', L('Позиция не обозначена', 'Position not stated'), L('В этом типе эссе нужна ясная позиция: I strongly believe that… / In my view, … — во вступлении и заключении.', 'This essay type needs a clear position: I strongly believe that… / In my view, … in the introduction and the conclusion.'), { ta: 1 });
            }
            const you = find(/\byou(?:r)?\b/i, 'ie-m-style', L('не обращайтесь к читателю', 'do not address the reader'));
            if (you.length >= 3) add('warn', `${L('Обращение к читателю', 'Addressing the reader')}: ${you.length}`, L('you / your — разговорный приём. Пишите people, individuals, one.', 'you / your is informal. Write people, individuals, one.'), { lr: 0.5 });
            const qm = (norm.match(/\?/g) || []).length;
            if (qm) add('warn', L('Вопросы в тексте', 'Questions in the text'), L('Риторические вопросы в академическом эссе лучше заменить утверждениями.', 'In an academic essay, rhetorical questions are better replaced with statements.'));
        }

        // 4. стиль: сокращения и разговорные слова
        if (tone !== 'informal') {
            const con = find(CONTRACTION, 'ie-m-style', L('без сокращений', 'no contractions'));
            if (con.length) add(tone === 'semi' ? 'warn' : 'bad', `${L('Сокращения', 'Contractions')}: ${con.length}`, `${uniq(con).slice(0, 6).join(', ')}: ${tone === 'semi' ? L('в полуформальном письме лучше без них.', 'better avoided in a semi-formal letter.') : L('в формальном тексте пишут полностью: do not, it is.', 'a formal text uses full forms: do not, it is.')}`,
                tone === 'semi' ? null : { lr: 0.5, ta: kind === 'letter' ? 0.5 : 0 });
            else add('ok', L('Без сокращений', 'No contractions'), L('Формальный стиль выдержан.', 'The formal style is consistent.'));
            const st = [];
            STYLE_RULES.forEach(([re, why, whyEn]) => { const w = L(why, whyEn); const f = find(re, 'ie-m-style', w); if (f.length) st.push(`${uniq(f)[0]} (${w})`); });
            if (st.length) add('warn', L('Разговорные слова', 'Informal words'), st.slice(0, 6).join('; '), { lr: st.length >= 3 ? 1 : 0.5, ta: kind === 'letter' && tone === 'formal' ? 0.5 : 0 });
        }

        // 5. типичные ошибки
        const errs = [];
        let errN = 0, errLex = 0;
        ERR_RULES.forEach(([re, fixRu, fixEn, type]) => {
            const fix = L(fixRu, fixEn);
            const f = find(re, 'ie-m-err', fix);
            errN += f.length;
            if (type === 'lex') errLex += f.length;
            uniq(f).forEach(x => errs.push(`${quote(x)}${f.filter(y => y.toLowerCase() === x).length > 1 ? ' ×' + f.filter(y => y.toLowerCase() === x).length : ''} → ${fix}`));
        });
        const dens = (errN - errLex) / Math.max(n, 1) * 100;
        if (errs.length) add('bad', `${L('Возможные ошибки', 'Possible mistakes')}: ${errN}`, errs.slice(0, 8).join('; '),
            { gr: dens === 0 ? 0 : dens < 1 ? 0.5 : dens < 2 ? 1 : dens < 3 ? 1.5 : 2, lr: Math.min(1.5, errLex * 0.5) });
        else add('ok', L('Типичных ошибок не найдено', 'No typical mistakes found'), L('Проверены ошибки из списков приложения (предлоги, неисчисляемые, кальки с русского). Остальное программа не видит.', 'Checked against the app’s lists of mistakes (prepositions, uncountable nouns, word-for-word translations from Russian). The app cannot see anything else.'));

        // 6. связки и повторы (эссе и отчёт)
        if (kind !== 'letter') {
            const low = norm.toLowerCase();
            const used = (kind === 'report' ? LINKERS.concat(REPORT_LINKERS) : LINKERS).filter(l => new RegExp('\\b' + reEsc(l) + '\\b').test(low));
            const over = used.filter(l => (low.match(new RegExp('\\b' + reEsc(l) + '\\b', 'g')) || []).length >= 3);
            if (used.length < 3) add('warn', `${L('Связок', 'Linkers')}: ${used.length}`, L('Добавьте связки: However, Moreover, As a result, For example, By contrast…', 'Add linkers: However, Moreover, As a result, For example, By contrast…'), { cc: 1 });
            else add('ok', `${L('Связок', 'Linkers')}: ${used.length}`, used.join(', '));
            if (over.length) add('warn', L('Повтор связок', 'Repeated linkers'), `${over.join(', ')}: ${L('три раза и больше — замените синонимом.', 'three times or more: use a synonym.')}`, { cc: 0.5 });
        }
        // слова темы из задания (question, график, этапы) повторяются естественно — для них порог вдвое выше
        const taskWords = new Set(((t && [t.question, t.card && t.card.title, t.chart && JSON.stringify([t.chart.title, t.chart.head, t.chart.rows]), (t.flow || []).join(' ')].join(' ')) || '')
            .toLowerCase().match(/[a-z]+/g) || []);
        const wordsLow = (norm.toLowerCase().match(/[a-z]+/g) || []).filter(w => w.length >= 4 && !STOP.has(w));
        const freq = {};
        wordsLow.forEach(w => { freq[w] = (freq[w] || 0) + 1; });
        const lim = Math.max(5, Math.round(n / 40));
        const reps = Object.entries(freq).filter(([w, k]) => k >= (taskWords.has(w) || taskWords.has(w.replace(/s$/, '')) ? lim * 2 : lim)).sort((a, b) => b[1] - a[1]).slice(0, 5);
        // к повторам из списка «Синонимы» сразу подсказываем замены
        const synFor = w => (sk.synonyms || []).find(g => (g.forms || []).includes(w));
        const repText = reps.map(([w, k]) => { const g = synFor(w); return `${w} × ${k}${g ? ` (→ ${g.alts.slice(0, 3).join(', ')})` : ''}`; }).join(', ');
        const repHint = reps.some(([w]) => synFor(w))
            ? L(' — замените часть синонимами или местоимениями. Больше вариантов — в разделе «Синонимы».', ': replace some with synonyms or pronouns. See the “Synonyms” section for more.')
            : L(' — замените часть синонимами или местоимениями.', ': replace some with synonyms or pronouns.');
        if (reps.length) add('warn', L('Частые повторы', 'Frequent repetition'), repText + repHint, { lr: reps.length >= 3 ? 1 : 0.5 });

        // 7. предложения
        if (sentences.length) {
            const lens = sentences.map(countWords), avg = Math.round(lens.reduce((a, b) => a + b, 0) / lens.length);
            const long = lens.filter(x => x > 40).length;
            const complex = (norm.match(/\b(?:which|who|whom|whose|where|that|although|because|while|whereas|if|when|unless|since|so that|once|after|before|until)\b/gi) || []).length;
            if (long) add('warn', `${L('Очень длинных предложений', 'Very long sentences')}: ${long}`, L('Больше 40 слов: в таких легко потерять грамматику. Разделите.', 'Over 40 words: it is easy to lose control of the grammar. Split them.'), { gr: 0.5 });
            if (avg < 10 && kind !== 'letter') add('warn', L(`Короткие предложения (в среднем ${avg} слов)`, `Short sentences (${avg} words on average)`), L('Добавьте сложные предложения с which, although, because, while.', 'Add complex sentences with which, although, because, while.'), { gr: 1 });
            else if (complex < (kind === 'report' ? 2 : 3) && kind !== 'letter') add('warn', L('Мало сложных предложений', 'Few complex sentences'), L('Для балла за грамматику нужны придаточные: which, although, because, if, when.', 'The grammar score needs subordinate clauses: which, although, because, if, when.'), { gr: 1 });
            else add('ok', L(`Предложения: в среднем ${avg} слов`, `Sentences: ${avg} words on average`), L(`Связующих слов придаточных: ${complex}.`, `Words that introduce clauses: ${complex}.`));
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
            if (hits >= 2) add('warn', L('Похоже на копию задания', 'Looks copied from the task'), L('Во вступлении есть куски задания слово в слово. Перефразируйте: скопированные слова не засчитываются в объём.', 'The introduction repeats parts of the task word for word. Paraphrase: copied words do not count towards the length.'), { ta: 0.5, lr: 0.5 });
            else add('ok', L('Задание перефразировано', 'Task paraphrased'), L('Длинных совпадений с текстом задания нет.', 'No long matches with the wording of the task.'));
        }

        // 9. фразы из раздела «Фразы» и подсказки «простое → точное»
        const keys = [...new Set((sk.sets || []).flatMap(s => s.items.map(it => keyOf(it.ex))))]
            .filter(k => k && !/…/.test(k) && (k.includes(' ') || k.length >= 6)).sort((a, b) => b.length - a.length);
        const got = [];
        const fromSec = L('фраза из раздела «Фразы»', 'phrase from the “Phrases” section');
        keys.forEach(k => { const f = find(new RegExp('(?<![A-Za-z])' + reEsc(k.replace(/[’]/g, "'")) + '(?![A-Za-z])', 'i'), 'ie-m-ok', fromSec); if (f.length) got.push(k); });
        const gotT = `${L('Фраз из раздела «Фразы»', 'Phrases from the “Phrases” section')}: ${got.length}`;
        if (got.length >= 5) add('ok', gotT, got.slice(0, 12).join(', '));
        else add('warn', gotT, got.length ? got.join(', ') + L('. Попробуйте добавить ещё.', '. Try to add more.') : L('Используйте выражения из раздела «Фразы»: они выделятся зелёным.', 'Use expressions from the “Phrases” section: they will be highlighted in green.'), { lr: got.length < 2 ? 1 : 0.5 });
        if (tone !== 'informal' && sk.upgrades) {
            const ups = [];
            sk.upgrades.forEach(u => {
                // только явно простые слова и обороты: обычные many, show, need в нормальном тексте не ошибка
                if (u.nc || (!u.s.includes(' ') && !WEAK_WORDS.has(u.s.toLowerCase()))) return;
                const f = find(new RegExp('\\b' + reEsc(u.s) + '\\b', 'i'), 'ie-m-up', `${L('можно точнее', 'more precise')}: ${u.b}`);
                if (f.length) ups.push(`${u.s} → ${u.b}`);
            });
            if (ups.length) add('warn', L('Можно точнее', 'Could be more precise'), [...new Set(ups)].slice(0, 8).join(', '), ups.length >= 3 ? { lr: 0.5 } : null);
        }
        return { items, marks };
    }

    function checkLetter(norm, lines, tone, add) {
        const sal = /^dear\s+(.+?)[,.]?$/i.exec(lines[0] || '');
        if (!sal) { add('bad', L('Нет обращения', 'No greeting'), L('Письмо начинается с обращения: Dear Sir or Madam, / Dear Mr Brown, / Dear Kate,', 'A letter starts with a greeting: Dear Sir or Madam, / Dear Mr Brown, / Dear Kate,'), { ta: 0.5 }); }
        const ci = lines.findIndex((l, i) => i > 0 && CLOSE_RE.test(l));
        const cm = ci >= 0 ? CLOSE_RE.exec(lines[ci]) : null;
        if (!cm) add('bad', L('Нет концовки', 'No closing'), L('Закончите письмо: Yours faithfully, / Yours sincerely, / Kind regards, / Best wishes, и подпишитесь.', 'End the letter with Yours faithfully, / Yours sincerely, / Kind regards, / Best wishes, and sign it.'), { ta: 0.5 });
        const salType = !sal ? null : /^(sir|madam|sir or madam|sir\/madam)$/i.test(sal[1].trim()) ? 'unknown' : /^(mr|mrs|ms|miss|dr)\.?\s+\S+/i.test(sal[1]) ? 'surname' : 'first';
        const close = cm ? cm[1].toLowerCase() : '';
        const closeType = !cm ? null : close === 'yours faithfully' ? 'unknown' : /sincerely|regards/.test(close) ? 'surname' : 'first';
        if (sal && cm) {
            const okPair = (salType === 'unknown' && closeType === 'unknown') || (salType === 'surname' && closeType === 'surname') || (salType === 'first' && (closeType === 'first' || /kind regards|best regards/.test(close)));
            const hint = { unknown: 'Dear Sir or Madam → Yours faithfully', surname: 'Dear Mr Brown → Yours sincerely / Kind regards', first: 'Dear Kate → Best wishes / Lots of love' }[salType];
            if (okPair) add('ok', L('Обращение и концовка подходят', 'Greeting and closing match'), `${lines[0]} … ${cm[1]}`);
            else add('bad', L('Обращение и концовка не пара', 'Greeting and closing do not match'), `${lines[0]} … ${cm[1]}. ${L('Правильно', 'Correct')}: ${hint}.`, { ta: 0.5 });
        }
        if (sal) {
            if (tone === 'formal' && salType === 'first') add('warn', L('Обращение по имени', 'First-name greeting'), L('В формальном письме обращаются Dear Sir or Madam или Dear Mr / Ms + фамилия.', 'A formal letter uses Dear Sir or Madam or Dear Mr / Ms + surname.'), { ta: 0.5 });
            if (tone === 'informal' && salType !== 'first') add('warn', L('Слишком официальное обращение', 'Greeting too formal'), L('Другу пишут Dear Kate, (по имени).', 'To a friend you write Dear Kate, (first name).'), { ta: 0.5 });
        }
        if (cm) {
            const sig = (cm[2] || lines[ci + 1] || '').trim();
            const sw = sig ? sig.split(/\s+/).length : 0;
            if (!sig) add('warn', L('Нет подписи', 'No signature'), L('После концовки — подпись.', 'Sign your name after the closing.'));
            else if (tone !== 'informal' && sw < 2) add('warn', L('Подпись', 'Signature'), L('В формальном письме подписываются именем и фамилией: Anna Smirnova.', 'In a formal letter, sign with your first name and surname: Anna Smirnova.'));
            else if (tone === 'informal' && sw >= 2) add('warn', L('Подпись', 'Signature'), L('Другу достаточно имени.', 'Your first name is enough for a friend.'));
            else add('ok', L('Подпись в порядке', 'Signature is fine'), sig);
        }
        if (/\bmy name is\b/i.test(norm)) add('warn', L('Представляться не нужно', 'No need to introduce yourself'), L('My name is… в письме лишнее: имя есть в подписи. Начните сразу с цели письма.', 'My name is… is not needed in a letter: your name is in the signature. Start with the purpose of the letter.'));
        const body = lines.slice(sal ? 1 : 0, ci >= 0 ? ci : lines.length);
        const bodyT = `${L('Абзацев в основной части', 'Body paragraphs')}: ${body.length}`;
        if (body.length < 3) add('warn', bodyT, L('В задании три пункта — удобнее раскрыть каждый в отдельном абзаце.', 'The task has three bullet points: it is easier to cover each one in its own paragraph.'), { ta: 1, cc: 0.5 });
        else add('ok', bodyT, L('Проверьте сами, что каждый из трёх пунктов задания раскрыт.', 'Check for yourself that each of the three bullet points is covered.'));
        if (tone !== 'informal') {
            if (/\b(?:I am writing|I'm writing|I am contacting|I would like to|thank you for|I am getting in touch)\b/i.test(body[0] || '')) add('ok', L('Цель письма в начале', 'Purpose stated at the start'), (body[0] || '').slice(0, 90) + '…');
            else add('warn', L('Цель письма', 'Purpose of the letter'), L('В первом предложении скажите, зачем пишете: I am writing to complain about / enquire about…', 'Say why you are writing in the first sentence: I am writing to complain about / enquire about…'), { ta: 0.5 });
            if (tone === 'formal') {
                if (/\b(?:I would be grateful|I would appreciate|could you|would it be possible|I would like you to)\b/i.test(norm)) add('ok', L('Вежливая просьба есть', 'Polite request present'), L('I would be grateful if you could… — то, что нужно.', 'I would be grateful if you could… is just right.'));
                else add('warn', L('Нет вежливой просьбы', 'No polite request'), L('Скажите, чего вы ждёте: I would be grateful if you could… / Could you please…?', 'Say what you expect: I would be grateful if you could… / Could you please…?'), { ta: 0.5 });
            }
        } else {
            if (!CONTRACTION.test(norm)) add('warn', L('Звучит официально', 'Sounds too formal'), L('В письме другу естественны сокращения: I\'m, can\'t, it\'s.', 'Contractions are natural in a letter to a friend: I\'m, can\'t, it\'s.'), { ta: 0.5 });
            CONTRACTION.lastIndex = 0;
            if (/\b(?:I am writing to inform you|Yours faithfully|Dear Sir or Madam)\b/i.test(norm)) add('warn', L('Официальные фразы', 'Formal phrases'), L('Другу так не пишут: замените на живые фразы — Guess what? / I\'m writing to let you know…', 'You do not write like this to a friend: use lively phrases instead, such as Guess what? / I\'m writing to let you know…'), { ta: 0.5 });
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
            ['ta', sk.check.kind === 'essay' ? 'Task Response' : 'Task Achievement', 'выполнение задания', 'completing the task'],
            ['cc', 'Coherence and Cohesion', 'связность и структура', 'logic and structure'],
            ['lr', 'Lexical Resource', 'словарный запас', 'vocabulary'],
            ['gr', 'Grammatical Range and Accuracy', 'грамматика', 'grammar']
        ].map(([k, en, ru, gloss]) => {
            let v = BAND_TOP, cap = BAND_TOP;
            const why = [];
            items.forEach(x => {
                if (!x.pen) return;
                if (x.pen[k]) { v -= x.pen[k]; why.push(`${x.title} −${fmtNum(x.pen[k])}`); }
                if (x.pen.cap && x.pen.cap[k] && x.pen.cap[k] < cap) { cap = x.pen.cap[k]; why.push(`${x.title}: ${L('не выше', 'no higher than')} ${cap}`); }
            });
            return { k, en, ru: L(ru, gloss), v: Math.max(3, Math.min(v, cap)), why };
        });
        const avg = crit.reduce((a, c) => a + c.v, 0) / 4;
        return { crit, band: Math.floor(avg * 2) / 2 };
    }
    // десятичная запятая по-русски, точка по-английски
    const fmtNum = v => L(String(v).replace('.', ','), String(v));
    const fmtBand = v => L(v.toFixed(1).replace('.', ','), v.toFixed(1));

    function bandHtml(sk, items) {
        const b = bandOf(sk, items);
        const lo = Math.max(3, b.band - 0.5), hi = Math.min(9, b.band + 0.5);
        const lvl = b.band >= 6.5 ? 'hi' : b.band >= 5.5 ? 'mid' : 'lo';
        const task = sk.check.kind === 'essay' ? 'Task 2' : 'Task 1';
        return `
            <div class="ie-score ie-score-${lvl}">
                <div class="ie-score-main"><span class="ie-score-num">≈ ${fmtBand(b.band)}</span><span class="ie-score-cap">${L(`примерный балл за ${task}`, `estimated ${task} band`)}<br><small>${L('диапазон', 'range')} ${fmtBand(lo)}–${fmtBand(hi)}</small></span></div>
                <div class="ie-score-crit">${b.crit.map(c => `
                    <details class="ie-score-row"><summary><span>${h(c.en)} <small>· ${c.ru}</small></span><b>${fmtBand(c.v)}</b></summary>
                    <p>${c.why.length ? h(c.why.join('; ')) : L('Формальных замечаний нет.', 'No formal issues.')}</p></details>`).join('')}</div>
                <p class="ie-score-warn">${L(`⚠️ <b>Это не официальная оценка.</b> Балл рассчитан по шаблонам и формальным признакам: объём, структура, связки, типичные ошибки, фразы из приложения. Смысл, логику аргументов, точность данных и раскрытие задания программа не понимает, поэтому настоящий балл экзаменатора может заметно отличаться в обе стороны. Выше ${fmtBand(BAND_TOP)} программа не ставит: высокие баллы зависят от того, что проверить по правилам нельзя.${task === 'Task 1' ? ' В итоговом балле за Writing Task 2 весит вдвое больше, чем Task 1.' : ''}`,
                    `⚠️ <b>This is not an official score.</b> It is calculated from patterns and formal features: length, structure, linkers, typical mistakes, phrases from the app. The app does not understand meaning, the logic of the arguments, the accuracy of the data or how well the task is covered, so a real examiner’s score may differ noticeably either way. The app never gives more than ${fmtBand(BAND_TOP)}: higher bands depend on things that rules cannot check.${task === 'Task 1' ? ' In the final Writing score, Task 2 counts twice as much as Task 1.' : ''}`)}</p>
            </div>`;
    }

    function checkResultHtml(sk, text, t) {
        if (countWords(text) < 20) return `<p class="ie-note">${L('Напишите хотя бы пару абзацев (от 20 слов), чтобы было что проверять.', 'Write at least a couple of paragraphs (20+ words) so there is something to check.')}</p>`;
        const r = runCheck(sk, text, t);
        const order = { bad: 0, warn: 1, ok: 2 };
        const items = r.items.slice().sort((a, b) => order[a.s] - order[b.s]);
        const cnt = s => items.filter(x => x.s === s).length;
        const ico = { ok: '✅', warn: '⚠️', bad: '❌' };
        return `${bandHtml(sk, r.items)}
            <div class="ie-res-sum"><span class="ok">✅ ${cnt('ok')}</span><span class="warn">⚠️ ${cnt('warn')}</span><span class="bad">❌ ${cnt('bad')}</span></div>
            <ul class="ie-res">${items.map(x => `<li class="${x.s}"><b>${ico[x.s]} ${h(x.title)}</b>${x.d ? `<span>${h(x.d)}</span>` : ''}</li>`).join('')}</ul>
            <h3 class="ie-h">${L('Ваш текст с подсветкой', 'Your text, highlighted')}</h3>
            <p class="ie-mark-legend"><mark class="ie-m-err">${L('ошибка', 'mistake')}</mark> <mark class="ie-m-style">${L('стиль', 'style')}</mark> <mark class="ie-m-up">${L('можно точнее', 'more precise')}</mark> <mark class="ie-m-ok">${L('фраза из раздела', 'phrase from the section')}</mark> <small>${L('наведите или нажмите, чтобы увидеть подсказку', 'hover or tap to see a hint')}</small></p>
            <p class="ie-tip" id="ie-tip" hidden></p>
            <div class="ie-marked">${markHtml(text.replace(/[’‘]/g, "'"), r.marks)}</div>
            <p class="ie-note">${L('Программа проверяет форму: объём, структуру, стиль, типичные ошибки, связки, повторы. Логику, аргументы и раскрытие пунктов задания она не оценивает — сверьтесь с чек-листом в разделе «О задании».',
                'The app checks form: length, structure, style, typical mistakes, linkers, repetition. It does not assess logic, arguments or how fully the task is covered: compare with the checklist in “About the task”.')}</p>`;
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
            <p class="ie-lead">${L(`Напишите свой ответ — программа проверит его по правилам: объём, абзацы, ${c.kind === 'report' ? 'обзор, цифры, отсутствие мнения' : c.kind === 'letter' ? 'обращение и концовку, тон, цель письма' : 'заключение, позицию'}, стиль, типичные ошибки, связки и повторы. Черновик сохраняется на этом устройстве.`,
                `Write your answer and the app will check it against rules: length, paragraphs, ${c.kind === 'report' ? 'overview, figures, no opinion' : c.kind === 'letter' ? 'greeting and closing, tone, purpose of the letter' : 'conclusion, position'}, style, typical mistakes, linkers and repetition. Your draft is saved on this device.`)}</p>
            <label class="ie-label" for="ie-task">${L('Задание', 'Task')}</label>
            <select id="ie-task" class="ie-select">
                <option value="">${L('— своя тема, без задания —', '— your own topic, no task —')}</option>
                ${sk.types.map(x => `<option value="${x.id}"${x.id === d.type ? ' selected' : ''}>${x.icon} ${h(x.title)} · ${h(tx(x, 'ru'))}</option>`).join('')}
            </select>
            ${task}
            <div class="ie-timer${timerCls(sk)}" id="ie-timer">${timerInner(sk)}</div>
            <textarea id="ie-text" class="ie-textarea" rows="14" spellcheck="false" placeholder="${c.kind === 'letter' ? 'Dear …,' : 'The …'} ${L('Пишите абзацы, разделяя их Enter.', 'Write in paragraphs, separated with Enter.')}">${h(d.text)}</textarea>
            <p class="ie-count" id="ie-count">${countLine(c, n, p)}</p>
            <div class="gr-row gr-row-wrap">
                <button class="btn-primary" data-ie-runcheck>${L('✅ Проверить', '✅ Check')}</button>
                ${t && t.sample ? `<button class="btn-secondary" data-ie-sample>${L('📄 Вставить образец', '📄 Paste the model')}</button>` : ''}
                <button class="btn-secondary" data-ie-clear>${L('🗑 Очистить', '🗑 Clear')}</button>
            </div>
            <div id="ie-check-res" class="ie-check-res"></div>`;
    }
    const countLine = (c, n, p) => `${L('Слов', 'Words')}: <b class="${n >= c.min ? 'ok' : ''}">${n}</b> ${L('из', 'of')} ${c.min}+ · ${L('абзацев', 'paragraphs')}: ${p}`;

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
                <span class="ie-timer-note">${L(`на экзамене на ${sk.check.kind === 'essay' ? 'Task 2' : 'Task 1'} — ${min} минут`, `in the exam you have ${min} minutes for ${sk.check.kind === 'essay' ? 'Task 2' : 'Task 1'}`)}</span>
                <button class="btn-secondary" data-ie-timer="start">${L('⏱ Засечь время', '⏱ Start the timer')}</button>`;
        }
        if (timer.done) {
            return `<span class="ie-timer-time">0:00</span>
                <span class="ie-timer-note">${L(`<b>⏰ Время вышло.</b> За ${min} минут — ${cnt(timer.words, ['слово', 'слова', 'слов'], ['word', 'words'])} (нужно ${sk.check.min}+). Можно дописать и проверить.`,
                    `<b>⏰ Time is up.</b> ${cnt(timer.words, ['слово', 'слова', 'слов'], ['word', 'words'])} in ${min} minutes (you need ${sk.check.min}+). You can finish and check it.`)}</span>
                <button class="btn-secondary" data-ie-timer="reset">${L('↺ Заново', '↺ Restart')}</button>`;
        }
        const left = timerLeft();
        return `<span class="ie-timer-time">${mmss(left)}</span>
            <span class="ie-timer-note">${timer.running ? (left < 5 * 60000 ? L('осталось меньше 5 минут — пора заканчивать и перечитать', 'less than 5 minutes left: time to finish and read it through') : L('время идёт', 'the clock is running')) : L('пауза', 'paused')}</span>
            <button class="btn-secondary" data-ie-timer="${timer.running ? 'pause' : 'go'}">${timer.running ? L('⏸ Пауза', '⏸ Pause') : L('▶ Дальше', '▶ Resume')}</button>
            <button class="btn-secondary" data-ie-timer="reset">${L('↺ Сброс', '↺ Reset')}</button>`;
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
            if (act === 'reset' && timer && timer.running && !confirm(L('Сбросить таймер?', 'Reset the timer?'))) { timerTick = setInterval(timerStep, 1000); return; }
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
        const lb = ev.target.closest('[data-ie-lang]');
        if (lb) { if (lb.dataset.ieLang !== LANG) { setLang(lb.dataset.ieLang); render(); } return; }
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
        if (window.Pro && Pro.ieltsLocked(ds)) return;   // платное: практика, фразы, тренажёры (пока выключено, пропускает всех)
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
        else if (ds.ieTopic !== undefined) { view.topic = ds.ieTopic || null; }   // пустое значение — назад к списку
        render();
        if ((!ds.ieType && !ds.ieTopic) || view.sub === 'practice') window.scrollTo({ top: 0, behavior: 'smooth' });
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
            if (ta.value.trim() && !confirm(L('Заменить ваш текст образцом?', 'Replace your text with the model?'))) return;
            ta.value = t.sample.map(plain).join('\n');
        } else if (ds.ieClear !== undefined) {
            if (ta.value.trim() && !confirm(L('Удалить ваш текст?', 'Delete your text?'))) return;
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

    // для блоков со своими экранами (ielts_rd.js): помощники, перерисовка и запись результата
    function recordScore(id, pct) {
        const d = load();
        const rec = d.s[id] || { best: 0, runs: 0, last: 0 };
        rec.best = Math.max(Number(rec.best) || 0, pct);
        rec.runs = (Number(rec.runs) || 0) + 1;
        rec.last = Date.now();
        d.s[id] = rec;
        save(d);
        if (window.Achv && Achv.schedule) Achv.schedule();
        return rec.best;
    }
    const API = {
        L, tx, h, isEn, cnt, quote, shuffle, pick, marked, speakBtn,
        view: () => view,
        render,
        best: id => bestOf(load(), id),
        recordScore,
        rerender: () => { render(); }
    };

    window.IeltsUI = { renderTab, merge, KEY, api: API };
})();
