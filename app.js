// app.js — VocabMaster v3
// Поддержка больших баз (5000–10000+ слов): пагинация словаря, debounce поиска,
// безопасный вывод, миграция данных, настройки озвучки, подсветка активной статьи,
// дозагрузка JSON без потери прогресса, пайплайн большой тренировки (5 слов) и умные выборки.

// ==========================================
// 0. ХЕЛПЕРЫ
// ==========================================
const LEVELS = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

const CATEGORY_LABELS = {
    noun: 'Noun',
    verb: 'Verb',
    adjective: 'Adjective',
    adj: 'Adjective',
    adverb: 'Adverb',
    adv: 'Adverb',
    collocation: 'Collocation',
    idiom: 'Idiom',
    ielts: 'IELTS',
    custom: 'Своё слово'
};

const FREQ_LABELS = {
    1: '🔥 Top-50 (База)',
    2: '⭐ Средняя частота',
    3: '🎓 Продвинутый (C1–C2)'
};

function esc(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
}

// Буквы для «Собери слово»: обычный shuffle у коротких слов часто оставляет буквы на своих местах
// (у слова из 3 букв в 1 случае из 6 — весь исходный порядок). Берём перестановку, где на своём месте
// как можно меньше букв (сравниваем буквы, а не номера: у «see» две e взаимозаменяемы) и слово не читается сразу.
function scrambleWord(word) {
    const src = word.split('');
    const fixed = a => a.reduce((n, ch, i) => n + (ch === src[i] ? 1 : 0), 0);
    let best = null, bestN = Infinity;
    for (let k = 0; k < 60 && bestN > 0; k++) {
        const a = shuffle(src), n = fixed(a);
        if (a.join('') !== word && n < bestN) { best = a; bestN = n; }
    }
    return best || shuffle(src);   // слово из одинаковых букв: переставлять нечего
}

function normText(s) {
    return String(s ?? '').trim().toLowerCase().replace(/[’‘]/g, "'").replace(/\s+/g, ' ');
}

function escapeRegExp(s) {
    return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function clone(x) {
    return JSON.parse(JSON.stringify(x));
}

function debounce(fn, delay = 200) {
    let timer = null;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
}

function showToast(message, type = 'info') {
    const box = document.getElementById('toast-container');
    if (!box) return;
    const el = document.createElement('div');
    el.className = `toast ${type}`;
    el.textContent = message;
    box.appendChild(el);
    setTimeout(() => el.classList.add('hide'), 2800);
    setTimeout(() => el.remove(), 3300);
}

// ==========================================
// 1. ЗАГРУЗКА И СОХРАНЕНИЕ ДАННЫХ (с защитой)
// ==========================================
function readStored(key) {
    let raw = null;
    try {
        raw = localStorage.getItem(key);
    } catch (e) {
        return null;
    }
    if (raw === null) return null;
    try {
        return JSON.parse(raw);
    } catch (e) {
        try { localStorage.setItem(`${key}_corrupt_backup`, raw); } catch (_) { /* ignore */ }
        console.warn(`Повреждённые данные в ${key}`, e);
        return null;
    }
}

function readList(key) {
    const v = readStored(key);
    return Array.isArray(v) ? v : null;
}

function safeId(id, prefix) {
    if (typeof id === 'string' && /^[\w-]+$/.test(id)) return id;
    return `${prefix}${Date.now()}_${Math.floor(Math.random() * 100000)}`;
}

function inferCategoryFromId(id, rawCategory) {
    if (CATEGORY_LABELS[rawCategory]) return rawCategory;
    if (typeof id === 'string') {
        if (/^adj_/i.test(id)) return 'adj';
        if (/^adv_/i.test(id)) return 'adv';
        if (/^verb_/i.test(id)) return 'verb';
        if (/^noun_/i.test(id)) return 'noun';
    }
    return 'noun';
}

function normalizeWord(w) {
    if (!w || typeof w.word !== 'string' || !w.word.trim()) return null;
    const status = Number(w.status);
    const id = safeId(w.id, 'w_');
    let examples = [];
    if (Array.isArray(w.examples)) {
        examples = w.examples
            .filter(ex => ex && typeof ex.en === 'string' && ex.en.trim())
            .map(ex => ({ en: ex.en, ru: typeof ex.ru === 'string' ? ex.ru : '' }));
    } else if (typeof w.example === 'string' && w.example.trim()) {
        examples = [{ en: w.example, ru: '' }];
    }
    return {
        ...w,
        id,
        word: w.word.trim(),
        transcription: typeof w.transcription === 'string' ? w.transcription : '',
        translation: typeof w.translation === 'string' ? w.translation : '',
        level: LEVELS.includes(w.level) ? w.level : 'B1',
        category: inferCategoryFromId(id, w.category),
        status: [0, 1, 2, 3].includes(status) ? status : 0,
        lastReviewed: typeof w.lastReviewed === 'number' ? w.lastReviewed : 0,
        forgotten: Boolean(w.forgotten),
        examples,
        family: Array.isArray(w.family)
            ? w.family
                .filter(f => f && typeof f.word === 'string')
                .map(f => ({ word: f.word, pos: String(f.pos || ''), translation: String(f.translation || '') }))
            : []
    };
}

function normalizeArticle(a) {
    if (!a || typeof a.title !== 'string' || typeof a.content !== 'string' || !a.content.trim()) return null;
    return {
        ...a,
        id: safeId(a.id, 'art_'),
        title: a.title,
        level: LEVELS.includes(a.level) ? a.level : 'B1',
        category: typeof a.category === 'string' ? a.category : 'Text',
        content: a.content
    };
}

function normalizeVerb(v) {
    if (!v || typeof v.v1 !== 'string' || typeof v.v2 !== 'string' || typeof v.v3 !== 'string') return null;
    const freq = Number(v.freq);
    return {
        ...v,
        id: safeId(v.id, 'iv_'),
        v1: v.v1.toLowerCase(),
        ru: typeof v.ru === 'string' ? v.ru : '',
        freq: [1, 2, 3].includes(freq) ? freq : 2,
        status: Number(v.status) === 1 ? 1 : 0
    };
}

function normalizeList(list, fn) {
    const seen = new Set();
    return list.map(fn).filter(Boolean).map(item => {
        if (seen.has(item.id)) item.id = safeId(null, `${String(item.id).split('_')[0]}_`);
        seen.add(item.id);
        return item;
    });
}

// Синхронизирует категории у слов из стартовой базы и добавляет отсутствующие слова
function syncAndMergeWords(userList, starterList) {
    const starterById = new Map(starterList.map(i => [i.id, i]));
    // Слово без id-совпадения сопоставляем со стартовой базой только если в ней оно одно:
    // у слов с несколькими значениями (fly A1 / fly C1, flat noun / adj) иначе перепутаем записи
    const wordCount = new Map();
    starterList.forEach(i => {
        const k = i.word.toLowerCase();
        wordCount.set(k, (wordCount.get(k) || 0) + 1);
    });
    const starterByWord = new Map(starterList
        .filter(i => wordCount.get(i.word.toLowerCase()) === 1)
        .map(i => [i.word.toLowerCase(), i]));

    const updatedUserList = userList.map(item => {
        const byId = starterById.get(item.id);
        const match = byId || starterByWord.get(item.word.toLowerCase());
        if (!match) return item;
        const next = { ...item };
        if (item.category !== match.category) next.category = match.category;
        // по id уровень берём из стартовой базы (исправления уровней по WFF)
        if (byId && item.level !== match.level) next.level = match.level;
        return next;
    });

    // Дубль = то же слово, та же часть речи и тот же уровень (разные значения на разных уровнях допустимы)
    const dupKey = i => `${i.word.toLowerCase()}|${i.category}|${i.level}`;
    const haveIds = new Set(updatedUserList.map(i => i.id));
    const haveKeys = new Set(updatedUserList.map(dupKey));
    const toAdd = starterList.filter(i => {
        const key = dupKey(i);
        if (haveIds.has(i.id) || haveKeys.has(key)) return false;
        haveIds.add(i.id);
        haveKeys.add(key);
        return true;
    });

    return updatedUserList.concat(toAdd);
}

function mergeMissing(userList, starterList) {
    const have = new Set(userList.map(i => i.id));
    return userList.concat(starterList.filter(i => !have.has(i.id)));
}

let words = [];
let articles = [];
let irregularVerbs = [];
let translationCache = {};
let settings = { accent: 'en-US', rate: 0.92, voiceURI: '', sound: true, volume: 0.6, vibrate: true };

// Свои слова и наборы (хранятся отдельно от базы: vm_user_words, vm_user_sets)
let userWords = [];
let userSets = [];

function allWords() {
    return userWords.length ? words.concat(userWords) : words;
}

function findWordById(id) {
    return words.find(w => w.id === id) || userWords.find(w => w.id === id) || null;
}

function normalizeUserWord(w) {
    const base = normalizeWord(w);
    if (!base) return null;
    const noLevel = !w.level || w.level === 'none';
    return {
        ...base,
        custom: true,
        level: noLevel ? 'none' : base.level,
        category: (w && CATEGORY_LABELS[w.category]) ? w.category : 'custom'
    };
}

function normalizeUserSet(s) {
    if (!s || typeof s.name !== 'string' || !s.name.trim()) return null;
    return {
        id: safeId(s.id, 'set_'),
        name: s.name.trim(),
        wordIds: Array.isArray(s.wordIds) ? s.wordIds.filter(x => typeof x === 'string') : []
    };
}

// Удалённые свои слова ('w') и наборы ('s'): помним их id, чтобы синхронизация с облаком не вернула удалённое
function markDeleted(kind, id) {
    const d = readStored('vm_deleted') || {};
    d[kind] = d[kind] || {};
    d[kind][id] = Date.now();
    const keys = Object.keys(d[kind]);
    if (keys.length > 1000) keys.sort((a, b) => d[kind][a] - d[kind][b]).slice(0, keys.length - 1000).forEach(k => delete d[kind][k]);
    try { localStorage.setItem('vm_deleted', JSON.stringify(d)); } catch (e) { /* ignore */ }
}

// База слов целиком (≈3,7 МБ) в localStorage не помещается на iPhone, поэтому храним только отличия
// от стартовой базы (прогресс, правки) и слова, которых в стартовой базе нет.
const WORDS_DELTA_KEY = 'vm_words_delta';
let starterWordsById = new Map();

function buildWordsDelta() {
    const d = {};
    const x = [];
    for (const w of words) {
        const base = starterWordsById.get(w.id);
        if (!base) { x.push(w); continue; }
        let diff = null;
        for (const k of Object.keys(w)) {
            const a = w[k], b = base[k];
            if (a === b) continue;
            if (a && typeof a === 'object' && JSON.stringify(a) === JSON.stringify(b)) continue;
            (diff = diff || {})[k] = a;
        }
        if (diff) d[w.id] = diff;
    }
    return { v: 1, d, x };
}

function restoreWordsFromDelta(stored, starter) {
    const d = stored.d && typeof stored.d === 'object' ? stored.d : {};
    const extra = Array.isArray(stored.x) ? stored.x : [];
    const base = starter.map(b => {
        const c = clone(b);
        return d[b.id] ? Object.assign(c, d[b.id]) : c;
    });
    return normalizeList(extra.concat(base), normalizeWord);
}

function saveData() {
    try {
        localStorage.setItem('vm_user_words', JSON.stringify(userWords));
        localStorage.setItem('vm_user_sets', JSON.stringify(userSets));
        if (starterWordsById.size) {
            const payload = JSON.stringify(buildWordsDelta());
            try {
                localStorage.setItem(WORDS_DELTA_KEY, payload);
            } catch (e) {
                localStorage.removeItem('vm_words');   // старый полный формат занимает место
                localStorage.setItem(WORDS_DELTA_KEY, payload);
            }
            localStorage.removeItem('vm_words');
        } else {
            localStorage.setItem('vm_words', JSON.stringify(words));
        }
        localStorage.setItem('vm_articles', JSON.stringify(articles));
        localStorage.setItem('vm_verbs', JSON.stringify(irregularVerbs));
        localStorage.setItem('vm_trans_cache', JSON.stringify(translationCache));
        if (window.Achv) Achv.schedule();   // проверка наград (с задержкой)
        if (window.Account) Account.touch();   // отправка прогресса в облако (с задержкой, если вошли в аккаунт)
        return true;
    } catch (e) {
        showToast('Не удалось сохранить данные: хранилище браузера недоступно или переполнено.', 'error');
        return false;
    }
}

// Размер шрифта: настройка этого устройства (vm_font). По умолчанию на телефоне «крупный», на компьютере «обычный».
// Размеры в style.css заданы в rem, поэтому достаточно поменять базовый размер у <html>.
(function () {
    const SIZES = ['normal', 'large', 'xl'];
    let size = null;
    try { size = localStorage.getItem('vm_font'); } catch (e) { /* ignore */ }
    if (!SIZES.includes(size)) size = window.matchMedia && matchMedia('(max-width: 640px)').matches ? 'large' : 'normal';
    document.documentElement.dataset.font = size;
    const select = document.getElementById('font-size-select');
    if (!select) return;
    select.value = size;
    select.addEventListener('change', () => {
        document.documentElement.dataset.font = select.value;
        try { localStorage.setItem('vm_font', select.value); } catch (e) { /* ignore */ }
    });
})();

function saveSettings() {
    try {
        localStorage.setItem('vm_settings', JSON.stringify(settings));
    } catch (e) { /* ignore */ }
}

function initData() {
    const baseWords = Array.isArray(window.INITIAL_WORDS) ? window.INITIAL_WORDS : INITIAL_WORDS;
    const baseArticles = Array.isArray(window.INITIAL_ARTICLES) ? window.INITIAL_ARTICLES : INITIAL_ARTICLES;
    const baseVerbs = Array.isArray(window.IRREGULAR_VERBS) ? window.IRREGULAR_VERBS : IRREGULAR_VERBS;

    const normalizedStarterWords = normalizeList(clone(baseWords), normalizeWord);
    starterWordsById = new Map(normalizedStarterWords.map(w => [w.id, w]));
    const legacyWords = readList('vm_words');
    const deltaStored = readStored(WORDS_DELTA_KEY);
    if (legacyWords) words = normalizeList(legacyWords, normalizeWord);   // старый формат: перенесётся при сохранении
    else if (deltaStored && typeof deltaStored === 'object' && !Array.isArray(deltaStored)) words = restoreWordsFromDelta(deltaStored, normalizedStarterWords);
    else words = normalizeList(clone(baseWords), normalizeWord);
    articles = normalizeList(readList('vm_articles') ?? clone(baseArticles), normalizeArticle);
    irregularVerbs = normalizeList(readList('vm_verbs') ?? clone(baseVerbs), normalizeVerb);
    userWords = normalizeList(readList('vm_user_words') ?? [], normalizeUserWord);
    userSets = normalizeList(readList('vm_user_sets') ?? [], normalizeUserSet);

    const cache = readStored('vm_trans_cache');
    translationCache = (cache && typeof cache === 'object' && !Array.isArray(cache)) ? cache : {};

    let storedVersion = 0;
    try { storedVersion = Number(localStorage.getItem('vm_data_version')) || 0; } catch (e) { /* ignore */ }

    // Подтягиваем новые слова и статьи как при росте DATA_VERSION, так и при подключении новых файлов
    if (storedVersion < DATA_VERSION || words.length < normalizedStarterWords.length || articles.length < baseArticles.length) {
        words = syncAndMergeWords(words, normalizedStarterWords);
        articles = mergeMissing(articles, normalizeList(clone(baseArticles), normalizeArticle));
        irregularVerbs = mergeMissing(irregularVerbs, normalizeList(clone(baseVerbs), normalizeVerb));
        try { localStorage.setItem('vm_data_version', String(DATA_VERSION)); } catch (e) { /* ignore */ }
    }
    saveData();
}

function initSettings() {
    const s = readStored('vm_settings') || {};
    settings = {
        accent: s.accent === 'en-GB' ? 'en-GB' : 'en-US',
        rate: (typeof s.rate === 'number' && s.rate >= 0.5 && s.rate <= 1.3) ? s.rate : 0.92,
        voiceURI: typeof s.voiceURI === 'string' ? s.voiceURI : '',
        sound: s.sound !== false,
        volume: (typeof s.volume === 'number' && s.volume >= 0 && s.volume <= 1) ? s.volume : 0.6,
        vibrate: s.vibrate !== false
    };
}

// ==========================================
// 2. ОЗВУЧКА (Web Speech API)
// ==========================================
let availableVoices = [];

function normLang(l) {
    return String(l || '').replace('_', '-').toLowerCase();
}

function voicesForAccent() {
    return availableVoices.filter(v => normLang(v.lang) === settings.accent.toLowerCase());
}

function pickVoice() {
    return voicesForAccent().find(v => v.voiceURI === settings.voiceURI) || null;
}

function loadVoices() {
    if (!('speechSynthesis' in window)) return;
    availableVoices = window.speechSynthesis.getVoices().filter(v => normLang(v.lang).startsWith('en'));
    renderVoiceOptions();
}

function renderVoiceOptions() {
    const sel = document.getElementById('voice-select');
    if (!sel) return;
    const list = voicesForAccent();
    sel.innerHTML = '<option value="">Авто (голос по умолчанию)</option>' +
        list.map(v => `<option value="${esc(v.voiceURI)}">${esc(v.name)}</option>`).join('');
    sel.value = list.some(v => v.voiceURI === settings.voiceURI) ? settings.voiceURI : '';
}

// Записанная озвучка (Piper, женские голоса):
// слова US — audio/words/<slug>.mp3, список audio/manifest.json;
// слова UK (cori) — audio/words_uk/<slug>.mp3, список audio/words_uk/manifest.json
// (делает D:\piper-work\gen_words_uk.py); предложения грамматики записаны только в US.
// предложения грамматики — audio/grammar/<FNV-1a текста>.mp3, список audio/grammar/manifest.json
// (файлы делает D:\piper-work\gen_grammar.py, хеш считается так же, как в export_grammar.js).
// фразы IELTS — audio/ielts/<FNV-1a текста>.mp3 (D:\piper-work\export_ielts.js + gen_grammar.py), только US.
let recordedSet = null, recordedAudio = null, recordedGrammar = null, recordedUk = new Set(), recordedIelts = new Set();
function loadRecordedManifest() {
    if (recordedSet) return;
    recordedSet = new Set();
    recordedGrammar = new Set();
    fetch('audio/manifest.json').then(r => r.ok ? r.json() : []).then(list => { recordedSet = new Set(list); }).catch(() => {});
    fetch('audio/grammar/manifest.json').then(r => r.ok ? r.json() : []).then(list => { recordedGrammar = new Set(list); }).catch(() => {});
    fetch('audio/words_uk/manifest.json').then(r => r.ok ? r.json() : []).then(list => { recordedUk = new Set(list); }).catch(() => {});
    fetch('audio/ielts/manifest.json').then(r => r.ok ? r.json() : []).then(list => { recordedIelts = new Set(list); }).catch(() => {});
}
function recordedSlug(text) {
    return String(text).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_+|_+$/g, '');
}
function recordedHash(text) {
    const s = String(text).trim();
    let h = 0x811c9dc5;
    for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h.toString(16).padStart(8, '0');
}
// ?v= — версия записей: после переозвучки браузер не возьмёт старый файл из своего кэша
const RECORDED_V = '?v=2';
// британские слова: v3 — 2026-12-10 перезаписаны ~200 слов с посторонним звуком (advanced, roam, end…)
const RECORDED_UK_V = '?v=3';
// отдельные перезаписанные слова (обе озвучки): своя версия, чтобы не сбрасывать кэш всех записей.
// ahead — 2026-12-10: начальное «а» было еле слышно (звучало как head)
const RECORDED_FIX = { ahead: '?v=4' };
function recordedUrl(text) {
    const s = recordedSlug(text);
    if (settings.accent === 'en-GB') return s && recordedUk.has(s) ? `audio/words_uk/${s}.mp3${RECORDED_FIX[s] || RECORDED_UK_V}` : null;
    if (s && recordedSet && recordedSet.has(s)) return `audio/words/${s}.mp3${RECORDED_FIX[s] || RECORDED_V}`;
    const g = recordedHash(text);
    if (recordedGrammar && recordedGrammar.has(g)) return `audio/grammar/${g}.mp3${RECORDED_V}`;
    if (recordedIelts.has(g)) return `audio/ielts/${g}.mp3${RECORDED_V}`;
    return null;
}
// rateMul — замедление (0.7 для кнопки «Медленнее»)
function playRecorded(text, rateMul) {
    if (!recordedSet || settings.voiceURI) return false;
    const url = recordedUrl(text);
    if (!url) return false;
    try {
        if (recordedAudio) recordedAudio.pause();
        const a = new Audio(url);
        a.playbackRate = Math.min(2, Math.max(0.5, (settings.rate || 1) * (rateMul || 1)));
        recordedAudio = a;
        a.onerror = () => { if (recordedAudio === a) fallbackSpeak(text); };
        const p = a.play();
        if (p && p.catch) p.catch(() => fallbackSpeak(text));
        return true;
    } catch (e) { return false; }
}
loadRecordedManifest();

// ---------- Озвучка текста в читалке: по предложениям, с паузой и скоростью ----------
// Тексты читалки не записаны, их читает голос устройства. По предложениям — чтобы пауза продолжала с того же места,
// скорость менялась на ходу, а Chrome не обрывал длинный текст через ~15 секунд.
const ReaderTTS = (() => {
    const RATES = [0.6, 0.75, 0.9, 1, 1.15, 1.3];
    let artId = null, parts = [], idx = 0, state = 'idle', token = 0;   // state: idle | playing | paused
    const rate = () => {
        const r = Number(localStorage.getItem('vm_reader_rate'));
        return RATES.includes(r) ? r : 0.9;
    };
    const split = text => (text.match(/[^.!?]+[.!?]+["')\]]*\s*|[^.!?]+$/g) || [text]).map(s => s.trim()).filter(Boolean);
    function paint() {
        const box = document.querySelector('.reader-tts');
        if (!box || box.dataset.art !== artId && state !== 'idle') return;
        const btn = box.querySelector('[data-tts="toggle"]');
        btn.textContent = state === 'playing' ? '⏸ Пауза' : state === 'paused' ? '▶ Продолжить' : '🔊 Озвучить текст';
        btn.classList.toggle('btn-primary', state === 'playing');
        box.querySelector('[data-tts="stop"]').hidden = state === 'idle';
        const prog = box.querySelector('.reader-tts-prog');
        prog.textContent = state === 'idle' ? '' : `${Math.min(idx + 1, parts.length)} / ${parts.length}`;
        document.querySelectorAll('.article-text .tts-now').forEach(el => el.classList.remove('tts-now'));
        if (state !== 'idle') document.querySelectorAll(`.article-text [data-s="${idx}"]`).forEach(el => el.classList.add('tts-now'));
    }
    function speakCurrent() {
        if (!('speechSynthesis' in window)) return;
        const my = ++token;
        window.speechSynthesis.cancel();
        if (idx >= parts.length) { state = 'idle'; idx = 0; paint(); return; }
        const u = new SpeechSynthesisUtterance(parts[idx]);
        u.lang = settings.accent;
        u.rate = rate();
        const voice = pickVoice();
        if (voice) u.voice = voice;
        u.onend = () => { if (my !== token || state !== 'playing') return; idx++; paint(); speakCurrent(); };
        u.onerror = () => { if (my !== token || state !== 'playing') return; idx++; paint(); speakCurrent(); };
        window.speechSynthesis.speak(u);
        paint();
    }
    function start(art) {
        if (artId !== art.id) { artId = art.id; parts = split(art.content); idx = 0; }
        state = 'playing';
        speakCurrent();
    }
    function pause() {
        if (state !== 'playing') return;
        state = 'paused'; token++;
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        paint();
    }
    function stop() {
        token++; state = 'idle'; idx = 0;
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        paint();
    }
    function toggle(art) {
        if (state === 'playing' && artId === art.id) pause();
        else start(art);
    }
    function setRate(r) {
        localStorage.setItem('vm_reader_rate', String(r));
        if (state === 'playing') speakCurrent();   // текущее предложение заново, уже с новой скоростью
    }
    // разметка: кнопки и скорость; предложения нумеруются в openArticle через sentenceIndex
    function controlsHtml(art) {
        if (artId !== art.id) { stop(); artId = art.id; parts = split(art.content); idx = 0; }
        const r = rate();
        return `<div class="reader-tts" data-art="${esc(art.id)}">
            <button class="btn-secondary" data-tts="toggle">🔊 Озвучить текст</button>
            <button class="btn-secondary" data-tts="stop" hidden title="Остановить и начать сначала">⏹</button>
            <label class="reader-tts-rate">Скорость
                <select data-tts="rate">${RATES.map(x => `<option value="${x}"${x === r ? ' selected' : ''}>${x}×</option>`).join('')}</select>
            </label>
            <span class="reader-tts-prog"></span>
        </div>`;
    }
    // для каждого слова текста — номер предложения, чтобы подсвечивать читаемое
    function sentenceOfWords(text) {
        const ps = split(text), map = [];
        let s = 0, buf = '';
        text.split(/(\s+)/).forEach(tok => {
            if (!tok || /^\s+$/.test(tok)) return;
            map.push(Math.min(s, ps.length - 1));
            buf += (buf ? ' ' : '') + tok;
            if (s < ps.length && buf.replace(/\s+/g, ' ').length >= ps[s].replace(/\s+/g, ' ').length) { s++; buf = ''; }
        });
        return map;
    }
    return { toggle, pause, stop, setRate, controlsHtml, sentenceOfWords, paint, isActive: () => state !== 'idle' };
})();
window.ReaderTTS = ReaderTTS;

document.addEventListener('click', e => {
    const b = e.target.closest('[data-tts]');
    if (!b || b.tagName === 'SELECT') return;
    const art = articles.find(a => a.id === activeArticleId);
    if (!art) return;
    if (b.dataset.tts === 'toggle') ReaderTTS.toggle(art);
    if (b.dataset.tts === 'stop') ReaderTTS.stop();
});
document.addEventListener('change', e => {
    if (e.target.matches('[data-tts="rate"]')) ReaderTTS.setRate(Number(e.target.value));
});

function speakText(text) {
    if (!text) return;
    if (ReaderTTS.isActive()) ReaderTTS.pause();   // нажали на слово во время чтения — ставим текст на паузу
    if ('speechSynthesis' in window) window.speechSynthesis.cancel();
    if (playRecorded(text)) return;
    fallbackSpeak(text);
}

function fallbackSpeak(text) {
    if (!('speechSynthesis' in window) || !text) return;
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = settings.accent;
    utterance.rate = settings.rate;
    const voice = pickVoice();
    if (voice) utterance.voice = voice;
    window.speechSynthesis.speak(utterance);
}

function updateBackupInfo() {
    const el = document.getElementById('backup-info');
    if (!el) return;
    let iso = null;
    try { iso = localStorage.getItem('vm_last_backup'); } catch (e) { /* ignore */ }
    el.textContent = iso
        ? `Последний бэкап: ${new Date(iso).toLocaleDateString('ru-RU')}`
        : 'Бэкап ещё не скачивался. Скачайте его в настройках (⚙️ → «Резервная копия»).';
}

function openSettings() {
    updateBackupInfo();
    if (typeof refreshLevelSettings === 'function') refreshLevelSettings();
    document.getElementById('rate-range').value = settings.rate;
    document.getElementById('rate-value').textContent = `${settings.rate.toFixed(2)}×`;
    renderVoiceOptions();
    document.getElementById('settings-modal').classList.remove('hidden');
}

function closeSettings() {
    document.getElementById('settings-modal').classList.add('hidden');
}

document.getElementById('accent-select').addEventListener('change', (e) => {
    settings.accent = e.target.value === 'en-GB' ? 'en-GB' : 'en-US';
    settings.voiceURI = '';
    saveSettings();
    renderVoiceOptions();
});

document.getElementById('voice-select').addEventListener('change', (e) => {
    settings.voiceURI = e.target.value;
    saveSettings();
});

document.getElementById('rate-range').addEventListener('input', (e) => {
    settings.rate = Number(e.target.value);
    document.getElementById('rate-value').textContent = `${settings.rate.toFixed(2)}×`;
    saveSettings();
});

document.getElementById('test-voice-btn').addEventListener('click', () => {
    speakText('Practice makes perfect.');
});

if ('speechSynthesis' in window) {
    window.speechSynthesis.addEventListener('voiceschanged', loadVoices);
}

document.addEventListener('click', (e) => {
    const speakEl = e.target.closest('[data-speak]');
    if (speakEl) {
        speakText(speakEl.dataset.speak);
        return;
    }
    const wordEl = e.target.closest('.clickable-word');
    if (wordEl) {
        openWordModal(wordEl.dataset.word);
    }
});

document.querySelectorAll('.modal').forEach(modal => {
    modal.addEventListener('click', (e) => {
        if (e.target === modal) modal.classList.add('hidden');
    });
});

// ==========================================
// 3. НАВИГАЦИЯ ПО ВКЛАДКАМ
// ==========================================
document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.tab-content').forEach(t => t.classList.remove('active'));

        btn.classList.add('active');
        const targetTab = btn.dataset.tab;
        if (targetTab !== 'reader') ReaderTTS.stop();
        document.getElementById(`tab-${targetTab}`).classList.add('active');

        if (targetTab === 'dictionary') renderDictionary(true);
        if (targetTab === 'practice') updateDeckBadges();
        if (targetTab === 'verbs') renderVerbsList();
        if (targetTab === 'reader') renderArticlesList();
        if (targetTab === 'stats') renderStats();
        if (targetTab === 'achv' && window.Achv) Achv.render();
        if (targetTab === 'sets' && typeof renderSetsTab === 'function') renderSetsTab();
        if (targetTab === 'topics' && window.Topics) Topics.renderTab();
        if (targetTab === 'dialogs' && window.DialogsUI) DialogsUI.renderTab();
        if (targetTab === 'grammar' && window.GrammarUI) GrammarUI.renderTab();
        if (targetTab === 'tips' && window.TipsUI) TipsUI.renderTab();
        if (targetTab === 'ielts' && window.IeltsUI) IeltsUI.renderTab();
        if (targetTab === 'friends' && window.Friends) Friends.renderTab();
        if (targetTab === 'collection' && window.Collection) Collection.render();
    });
});

// ==========================================
// 4. СЛОВАРЬ, ФИЛЬТРАЦИЯ И ПАГИНАЦИЯ (для 10 000+ слов)
// ==========================================
const DICT_PAGE_SIZE = 50;
let filteredWordsCache = [];
let dictShownCount = 0;

function getExamplesList(item) {
    if (Array.isArray(item.examples) && item.examples.length > 0) return item.examples;
    if (item.example) return [{ en: item.example, ru: '' }];
    return [];
}

// «Сообщить об ошибке»: готовое письмо с данными карточки, отправляет его сам пользователь из своей почты
const REPORT_EMAIL = 'stack-forgist@proton.me';
function reportMailUrl(item) {
    const subject = `FluentMaster: ошибка в слове «${item.word}»`;
    const body = [
        `Слово: ${item.word}`,
        `Транскрипция: ${item.transcription}`,
        `Перевод: ${item.translation}`,
        `Уровень: ${item.level}`,
        `ID: ${item.id}`,
        '',
        'Что не так: '
    ].join('\r\n');
    return `mailto:${REPORT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

const STATUS_INFO = [
    { ico: '🔴', label: 'Незнакомо' },
    { ico: '🟡', label: 'Знакомо' },
    { ico: '🔵', label: 'Хорошо знаю' },
    { ico: '🟢', label: 'Выучил полностью' }
];

// opts.lockStatus — статус только для чтения (меняется упражнениями), opts.study — плюсик «в изучение»
function buildWordCardHtml(item, opts) {
    opts = (opts && typeof opts === 'object') ? opts : {};
    const examples = getExamplesList(item);
    const examplesHtml = examples.map((ex, idx) => `
        <div class="word-example" style="margin-top: 6px;">
            <div>
                <strong>${idx + 1}.</strong> "${esc(ex.en)}"
                <span class="speak-inline" data-speak="${esc(ex.en)}">🔊</span>
            </div>
            ${ex.ru ? `<div style="color: var(--text-muted); font-style: normal; font-size: 0.82rem; margin-top: 2px;">${esc(ex.ru)}</div>` : ''}
        </div>
    `).join('');

    const familyHtml = item.family.length > 0 ? `
        <div style="margin-top: 10px; padding-top: 8px; border-top: 1px dashed var(--border);">
            <div style="font-size: 0.78rem; font-weight: 700; color: var(--text-muted); margin-bottom: 5px;">🌱 Word Family (Однокоренные):</div>
            <div style="display: flex; flex-wrap: wrap; gap: 6px;">
                ${item.family.map(f => `
                    <span data-speak="${esc(f.word)}" title="${esc(f.translation)} (нажми для озвучки)" style="cursor: pointer; background: var(--surface-2); border: 1px solid var(--border); border-radius: 6px; padding: 3px 8px; font-size: 0.8rem;">
                        <b>${esc(f.word)}</b> <span style="color: var(--primary); font-size: 0.72rem;">(${esc(f.pos)})</span> — <span style="color: var(--text-muted);">${esc(f.translation)}</span>
                    </span>
                `).join('')}
            </div>
        </div>
    ` : '';

    // Ссылка на диалоги, где слово встречается (если слово есть в какой-то сцене)
    let dlgHtml = '';
    if (window.DialogsUI && DialogsUI.scenesWithWord) {
        const sc = DialogsUI.scenesWithWord(item.word).slice(0, 2);
        if (sc.length) {
            dlgHtml = `<div style="margin-top: 8px;">${sc.map(s =>
                `<button class="dlg-word-link" data-dlg-scene="${esc(s.id)}">💬 В диалоге: ${esc(s.title)}</button>`).join(' ')}</div>`;
        }
    }

    return `
        <div class="word-card">
            <div>
                <div class="word-top">
                    <div>
                        <div class="word-title">${esc(item.word)}</div>
                        <div class="transcription">${esc(item.transcription)}</div>
                        <div class="badges">
                            <span class="badge">${esc(item.level)}</span>
                            <span class="badge cat">${esc(CATEGORY_LABELS[item.category] || item.category)}</span>
                        </div>
                    </div>
                    <div class="word-top-actions">
                        ${opts.study ? `<button class="study-toggle${opts.studyOn ? ' on' : ''}" data-study="${esc(item.id)}" aria-pressed="${opts.studyOn ? 'true' : 'false'}" title="${opts.studyOn ? 'Убрать из изучения' : 'Добавить в изучение'}">${opts.studyOn ? '✓' : '+'}</button>` : ''}
                        <button class="speak-btn" data-speak="${esc(item.word)}" title="Прослушать">🔊</button>
                    </div>
                </div>
                <p class="word-translation" style="margin-top: 10px;">${esc(item.translation)}</p>
                ${examplesHtml}
                ${familyHtml}
                ${dlgHtml}
            </div>
            <div>
                ${opts.lockStatus ? (() => {
                    const s = STATUS_INFO[item.status] || STATUS_INFO[0];
                    return `<div class="status-locked s${item.status || 0}" title="Статус меняется сам, когда вы правильно отвечаете в тренировках">
                        <span>${s.ico} ${s.label}</span>
                        <small>${(item.status || 0) >= 3 ? 'подтверждено тренировками' : 'повысится после тренировок'}</small>
                    </div>`;
                })() : `
                <select class="status-selector" onchange="updateWordStatus('${esc(item.id)}', this.value)">
                    <option value="0" ${item.status === 0 ? 'selected' : ''}>🔴 Незнакомо</option>
                    <option value="1" ${item.status === 1 ? 'selected' : ''}>🟡 Знакомо</option>
                    <option value="2" ${item.status === 2 ? 'selected' : ''}>🔵 Хорошо знаю</option>
                    <option value="3" ${item.status === 3 ? 'selected' : ''}>🟢 Выучил полностью</option>
                </select>`}
                ${item.custom ? '' : `<a class="report-link" href="${esc(reportMailUrl(item))}" title="Откроется письмо на ${REPORT_EMAIL}">⚠️ Сообщить об ошибке</a>`}
            </div>
        </div>
    `;
}

function updateLoadMoreButton() {
    const tabDict = document.getElementById('tab-dictionary');
    let btnWrap = document.getElementById('dict-load-more-wrap');
    if (!btnWrap) {
        btnWrap = document.createElement('div');
        btnWrap.id = 'dict-load-more-wrap';
        btnWrap.style.cssText = 'text-align: center; margin: 22px 0 10px;';
        tabDict.appendChild(btnWrap);
    }

    const remaining = filteredWordsCache.length - dictShownCount;
    if (remaining > 0) {
        const nextBatch = Math.min(remaining, DICT_PAGE_SIZE);
        btnWrap.innerHTML = `
            <button class="btn-secondary" style="max-width: 340px; width: 100%; font-weight: 700;" onclick="loadMoreDictionaryWords()">
                ⬇️ Показать ещё ${nextBatch} (осталось ${remaining})
            </button>
        `;
        btnWrap.classList.remove('hidden');
    } else {
        btnWrap.innerHTML = '';
        btnWrap.classList.add('hidden');
    }
}

function loadMoreDictionaryWords() {
    const listEl = document.getElementById('words-list');
    const slice = filteredWordsCache.slice(dictShownCount, dictShownCount + DICT_PAGE_SIZE);
    if (slice.length === 0) return;

    const study = new Set(window.Study ? Study.ids() : []);
    listEl.insertAdjacentHTML('beforeend', slice.map(w => buildWordCardHtml(w,
        { lockStatus: true, study: true, studyOn: study.has(w.id) })).join(''));
    dictShownCount += slice.length;
    document.getElementById('words-count').textContent =
        `Показано ${dictShownCount} из ${filteredWordsCache.length} слов (всего в базе: ${words.length})`;
    updateLoadMoreButton();
}

function matchesCategoryFilter(wordCategory, filterValue) {
    if (filterValue === 'all') return true;
    if (filterValue === 'adjective') return wordCategory === 'adjective' || wordCategory === 'adj';
    if (filterValue === 'adverb') return wordCategory === 'adverb' || wordCategory === 'adv';
    return wordCategory === filterValue;
}

function renderDictionary(reset = true) {
    const search = document.getElementById('search-input').value.trim().toLowerCase();
    const level = document.getElementById('filter-level').value;
    const category = document.getElementById('filter-category').value;
    const status = document.getElementById('filter-status').value;

    filteredWordsCache = words.filter(w => {
        const matchLevel = level === 'all' || w.level === level;
        if (!matchLevel) return false;
        const matchCat = matchesCategoryFilter(w.category, category);
        if (!matchCat) return false;
        const matchStatus = status === 'all' || w.status === Number(status);
        if (!matchStatus) return false;
        if (!search) return true;
        return w.word.toLowerCase().includes(search) ||
               w.translation.toLowerCase().includes(search) ||
               w.family.some(f => f.word.toLowerCase().includes(search));
    });

    const listEl = document.getElementById('words-list');
    if (reset) {
        listEl.innerHTML = '';
        dictShownCount = 0;
    }

    if (filteredWordsCache.length === 0) {
        document.getElementById('words-count').textContent = `Найдено слов: 0 (всего в базе: ${words.length})`;
        listEl.innerHTML = '<p class="placeholder-text" style="grid-column: 1 / -1;">По этим фильтрам ничего не найдено.</p>';
        updateLoadMoreButton();
        return;
    }

    loadMoreDictionaryWords();
}

function updateWordStatus(id, newStatus) {
    const wordObj = findWordById(id);   // и свои слова (они бывают в темах)
    if (wordObj) {
        const prev = wordObj.status;
        const next = Number(newStatus);
        wordObj.status = next;
        wordObj.lastReviewed = Date.now();
        if (next === 0 && prev > 0) wordObj.forgotten = true;
        if (next >= 2) wordObj.forgotten = false;
        if (next === 0) { wordObj.nextReview = 0; wordObj.srsStep = 0; }
        else if (!wordObj.nextReview) scheduleReview(wordObj, 'hint');
        saveData();
        updateDeckBadges();
    }
}

document.getElementById('search-input').addEventListener('input', debounce(() => renderDictionary(true), 180));
['filter-level', 'filter-category', 'filter-status'].forEach(id => {
    document.getElementById(id).addEventListener('change', () => renderDictionary(true));
});

// ==========================================
// 5. РЕЖИМЫ ТРЕНИРОВОК СЛОВ И БОЛЬШАЯ ТРЕНИРОВКА (5 СЛОВ)
// ==========================================
let practiceQueue = [];
let currentPracticeIndex = 0;
let currentMode = '';
let currentDeck = 'default';
let scrambleLetters = [];
let scrambleAnswer = [];
let scrambleHinted = false;
let currentContextForm = '';

let bigSession = {
    active: false,
    phase: 'triage',      // 'triage' (отбор 5 слов) | 'drills' (4 упражнения)
    candidates: [],
    candidateIdx: 0,
    selected: [],
    failedIds: new Set()
};

const REVIEW_INTERVAL_MS = 24 * 60 * 60 * 1000; // запасной интервал для слов без расписания

// --- Трудные слова ---
// Счётчик wrongCount растёт на каждой ошибке и уменьшается на каждом верном ответе (не ниже 0):
// слово считается трудным, пока ошибок на HARD_MIN_ERRORS больше, чем верных ответов, и пока оно не выучено полностью.
const HARD_MIN_ERRORS = 2;
const HARD_CORRECT_WEIGHT = 0.5;   // вес верного ответа для слов, которые когда-то были трудными
function isHardWord(w) {
    return (w.wrongCount || 0) >= HARD_MIN_ERRORS && w.status < 3;
}

// --- Интервальные повторения ---
// Лесенка интервалов в днях: после каждого верного ответа «в срок» слово переходит на ступень выше.
// Ошибка возвращает слово на первую ступень. Верный ответ раньше срока (зубрёжка в тот же день) ступень не повышает.
const SRS_INTERVALS_DAYS = [1, 3, 7, 14, 30, 60];
const DAY_MS = 24 * 60 * 60 * 1000;

function isWordDue(w, now = Date.now()) {
    if (w.nextReview) return now >= w.nextReview && w.status >= 1;
    return (w.status === 1 || w.status === 2) && (now - (w.lastReviewed || 0) >= REVIEW_INTERVAL_MS);
}

// Единственное место, где считается расписание: вызывается из applyResult и при ручной смене статуса
function scheduleReview(w, result, now = Date.now()) {
    const step = Number(w.srsStep) || 0;
    const dueNow = !w.nextReview || now >= w.nextReview;
    if (result === 'wrong') {
        w.srsStep = 0;
        w.nextReview = now + SRS_INTERVALS_DAYS[0] * DAY_MS;
    } else if (result === 'correct') {
        if (dueNow) {
            const next = Math.min(step + 1, SRS_INTERVALS_DAYS.length);
            w.srsStep = next;
            w.nextReview = now + SRS_INTERVALS_DAYS[next - 1] * DAY_MS;
        }
    } else if (!w.nextReview) {   // подсказка или первое знакомство: расписание без повышения ступени
        w.srsStep = step;
        w.nextReview = now + SRS_INTERVALS_DAYS[0] * DAY_MS;
    }
}

function getDeckWords(deck) {
    const now = Date.now();
    const all = allWords();
    if (deck === 'due') {
        return all.filter(w => isWordDue(w, now));
    }
    if (deck === 'forgotten') {
        return all.filter(w => w.forgotten && w.status < 3);
    }
    if (deck === 'hard') {
        return all.filter(isHardWord);
    }
    if (deck === 'learned') {
        return all.filter(w => w.status >= 2);
    }
    return all;
}

// --- Общий пул тренировок: уровень пользователя, категория, набор, статус ---
// Уровни по значению фильтра: 'all' → без ограничения, 'user' → уровень пользователя
// (для промежуточного, например A2+, это текущий и соседний нижний), иначе один выбранный уровень.
function userPoolLevels() {
    const info = typeof getUserLevelInfo === 'function' ? getUserLevelInfo() : null;
    if (!info) return null;
    const i = LEVELS.indexOf(info.level);
    if (i < 0) return null;
    return info.plus && i > 0 ? [info.level, LEVELS[i - 1]] : [info.level];
}

function levelsForFilter(value) {
    if (value === 'all') return null;
    if (value === 'user') return userPoolLevels();
    return [value];
}

function readPracticeFilters() {
    const val = id => { const el = document.getElementById(id); return el ? el.value : 'all'; };
    const un = document.getElementById('only-unlearned');
    return {
        level: val('practice-level') || 'user',
        category: val('practice-category'),
        setId: val('practice-set'),
        onlyUnlearned: Boolean(un && un.checked)
    };
}

// Пул: слова базы + свои слова. Свои слова без уровня проходят фильтр уровня всегда.
// Если выбран набор, берутся только слова набора, фильтр уровня к ним не применяется.
function buildPracticePool(deck, f) {
    const levelSet = levelsForFilter(f.level);
    const hasSet = f.setId && f.setId !== 'none';
    let ids = null;
    if (hasSet) {
        const s = userSets.find(x => x.id === f.setId);
        ids = (window.Topics && Topics.wordIdsForSet(f.setId)) || new Set(s ? s.wordIds : []);
    }
    return getDeckWords(deck).filter(w => {
        if (ids) {
            if (!ids.has(w.id)) return false;
        } else if (w.custom && w.level === 'none') {
            return false;   // свои слова без уровня попадают в пул только через выбранный набор
        } else if (levelSet && !levelSet.includes(w.level)) {
            return false;
        }
        if (!w.custom && !matchesCategoryFilter(w.category, f.category)) return false;   // у своих слов категории нет
        if (deck === 'default' && f.onlyUnlearned && w.status >= 3) return false;
        return true;
    });
}

function updateDeckBadges() {
    const dueEl = document.getElementById('badge-due');
    const forgEl = document.getElementById('badge-forgotten');
    const learnEl = document.getElementById('badge-learned');
    const hardEl = document.getElementById('badge-hard');
    const f = { ...readPracticeFilters(), onlyUnlearned: false };
    const dueCount = buildPracticePool('due', f).length;
    if (dueEl) dueEl.textContent = dueCount;
    const dueBanner = document.getElementById('due-banner');
    if (dueBanner) {
        const rv = window.Review ? Review.info() : null;
        const gw = rv ? rv.grammar : 0;   // грамматика к повторению: слабые задания + темы со сроком
        dueBanner.classList.toggle('hidden', dueCount === 0 && !gw);
        const gramBtn = gw ? ` <button class="${dueCount ? 'btn-secondary' : 'btn-primary'}" onclick="GrammarUI.startReview()">📐 Грамматика: ${gw}</button>` : '';
        dueBanner.innerHTML = (dueCount
            ? (rv && rv.due
                ? `🔁 Повторение дня: <b>${rv.due}</b> ${rv.due === 1 ? 'слово' : 'слов'} (порция ${rv.batch}, ≈ ${rv.minutes} мин) <button class="btn-primary" onclick="Review.start()">Начать</button>`
                : `🔁 Пора повторить: <b>${dueCount}</b> ${dueCount === 1 ? 'слово' : 'слов'} <button class="btn-primary" onclick="repeatDueWords()">Повторить</button>`)
            : (gw ? `🔁 Повторение дня: слова повторять не нужно, есть что повторить по грамматике.` : '')) + gramBtn;
    }
    if (forgEl) forgEl.textContent = buildPracticePool('forgotten', f).length;
    if (learnEl) learnEl.textContent = buildPracticePool('learned', f).length;
    if (hardEl) hardEl.textContent = buildPracticePool('hard', f).length;
    if (typeof updateTrainerAvailability === 'function') updateTrainerAvailability();
    if (typeof refreshPracticeSetOptions === 'function') refreshPracticeSetOptions();
    if (typeof refreshExamBanner === 'function') refreshExamBanner();
}

['practice-level', 'practice-category', 'practice-set'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.addEventListener('change', updateDeckBadges);
});

// Из страницы «Прогресс»: открыть тренировку на трудных словах (все уровни, без набора и категории)
function repeatHardWords() {
    const nav = document.querySelector('.nav-btn[data-tab="practice"]');
    if (nav) nav.click();
    const set = (id, v) => { const el = document.getElementById(id); if (el) el.value = v; };
    set('practice-level', 'all'); set('practice-category', 'all'); set('practice-set', 'none');
    selectPracticeDeck('hard');
    updateDeckBadges();
    startPractice('quiz');
}

function repeatDueWords() {
    if (window.Review) { Review.start(); return; }
    selectPracticeDeck('due');
    startPractice('quiz');
}

function selectPracticeDeck(deck) {
    currentDeck = deck;
    document.querySelectorAll('.deck-tab').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.deck === deck);
    });
    const unlearnedWrap = document.getElementById('only-unlearned-wrap');
    if (unlearnedWrap) {
        unlearnedWrap.style.display = deck === 'default' ? 'flex' : 'none';
    }
}

function findFormInSentence(word, sentence) {
    const base = word.trim().toLowerCase();
    if (!base) return null;

    const patterns = [];
    if (base.includes(' ')) {
        patterns.push(escapeRegExp(base).replace(/\s+/g, '\\s+'));
    } else {
        patterns.push(`${escapeRegExp(base)}(?:s|es|d|ed|ing|er|ers)?`);
        if (base.endsWith('e')) patterns.push(`${escapeRegExp(base.slice(0, -1))}(?:ing|ed|er|ers)`);
        if (base.endsWith('y')) patterns.push(`${escapeRegExp(base.slice(0, -1))}(?:ies|ied)`);
    }

    for (const p of patterns) {
        const m = new RegExp(`(^|[^A-Za-z])(${p})(?![A-Za-z])`, 'i').exec(sentence);
        if (m) return { form: m[2], index: m.index + m[1].length };
    }
    return null;
}

function hasMatchingContext(wordObj) {
    return getExamplesList(wordObj).some(ex => findFormInSentence(wordObj.word, ex.en));
}

function pickDistractors(current, count = 4) {
    const used = new Set([normText(current.translation)]);
    const sameCat = shuffle(words.filter(w => w.id !== current.id && matchesCategoryFilter(w.category, current.category)).slice(0, 80));
    const others = shuffle(words.filter(w => w.id !== current.id && !matchesCategoryFilter(w.category, current.category)).slice(0, 80));
    const result = [];
    for (const w of [...sameCat, ...others]) {
        const key = normText(w.translation);
        if (!key || used.has(key)) continue;
        used.add(key);
        result.push(w);
        if (result.length === count) break;
    }
    return result;
}

// --- Нехватка слов: понятное сообщение и предложение добрать слова автоматически ---
// min — без скольких слов режим не запустится, fill — до скольких добирать.
const MODE_MIN_WORDS = {
    blitz: { min: 5, fill: 12 },
    pairs: { min: 6, fill: 12 },
    story: { min: 3, fill: 5 }
};
const DECK_LABELS = {
    default: 'Все по фильтрам', due: 'Пора повторить', forgotten: 'Забытые / Сложные',
    hard: 'Трудные', learned: 'Уже выученные'
};

function wordsRu(n) {
    const a = n % 10, b = n % 100;
    if (a === 1 && b !== 11) return 'слово';
    if (a >= 2 && a <= 4 && (b < 12 || b > 14)) return 'слова';
    return 'слов';
}

function modeWordFilter(mode) {
    if (mode === 'context') return w => hasMatchingContext(w);
    if (mode === 'scramble') return w => !w.word.includes(' ');
    return null;
}

function modeTitle(mode) {
    if (window.TRAINER_MODES && TRAINER_MODES[mode]) return TRAINER_MODES[mode].name;
    const card = document.querySelector(`.mode-card[onclick*="'${mode}'"] h3`);
    return card ? card.textContent.trim() : 'этой тренировки';
}

// Добор: сначала все слова с теми же фильтрами, потом весь ваш уровень, потом вся база.
function topUpPool(pool, mode, target) {
    const f = readPracticeFilters();
    const pass = modeWordFilter(mode);
    const have = new Set(pool.map(w => w.id));
    const out = pool.slice();
    const tiers = [
        { ...f, onlyUnlearned: false },
        { ...f, category: 'all', setId: 'none', onlyUnlearned: false },
        { level: 'user', category: 'all', setId: 'none', onlyUnlearned: false },
        { level: 'all', category: 'all', setId: 'none', onlyUnlearned: false }
    ];
    for (const t of tiers) {
        if (out.length >= target) break;
        for (const w of shuffle(buildPracticePool('default', t))) {
            if (out.length >= target) break;
            if (have.has(w.id) || (pass && !pass(w))) continue;
            have.add(w.id);
            out.push(w);
        }
    }
    return out;
}

function openShortageDialog(mode, pool, need, fill) {
    let box = document.getElementById('shortage-modal');
    if (box) box.remove();
    box = document.createElement('div');
    box.id = 'shortage-modal';
    box.className = 'modal';
    document.body.appendChild(box);
    const close = () => box.remove();

    const f = readPracticeFilters();
    const deck = DECK_LABELS[currentDeck] || currentDeck;
    const have = pool.length;
    const narrowed = [];
    if (f.setId && f.setId !== 'none') narrowed.push('выбран набор слов');
    if (f.category && f.category !== 'all') narrowed.push('выбрана категория');
    if (f.level && f.level !== 'user' && f.level !== 'all') narrowed.push('выбран отдельный уровень');
    if (currentDeck === 'default' && f.onlyUnlearned) narrowed.push('включено «только невыученные»');

    const haveText = have === 0 ? 'сейчас нет подходящих слов' : `сейчас только ${have} ${wordsRu(have)}`;
    const tips = [];
    if (currentDeck !== 'default') tips.push('выберите вверху <b>«📚 Все по фильтрам»</b>');
    if (narrowed.length) tips.push(`расширьте фильтры (${narrowed.join(', ')})`);
    const tipText = tips.length ? `<p>Чтобы слов стало больше, ${tips.join(' или ')}.</p>` : '';

    box.innerHTML = `<div class="modal-content shortage-box" style="max-width: 460px;">
        <h3>Не хватает слов</h3>
        <p>${need > 1
            ? `Для «${esc(modeTitle(mode))}» нужно минимум <b>${need} ${wordsRu(need)}</b>, а в колоде <b>«${esc(deck)}»</b> ${haveText}.`
            : `Для «${esc(modeTitle(mode))}» в колоде <b>«${esc(deck)}»</b> ${haveText}.`}</p>
        ${tipText}
        <p>Или я сам доберу слова: ${have ? 'ваши слова останутся, а ' : ''}недостающие возьму из остальных слов вашего уровня.</p>
        <div class="reset-actions">
            <button class="btn-secondary" data-short="cancel">Отмена</button>
            <button class="btn-primary" data-short="fill">Добрать слова и начать</button>
        </div></div>`;

    box.addEventListener('click', e => {
        if (e.target === box) { close(); return; }
        const act = e.target.closest('[data-short]');
        if (!act) return;
        close();
        if (act.dataset.short !== 'fill') return;
        const full = topUpPool(pool, mode, Math.max(need, fill));
        if (full.length < need) {
            showToast('Даже во всей базе не нашлось подходящих слов для этой тренировки.', 'error');
            return;
        }
        const added = full.length - have;
        if (added > 0) showToast(`Добавлено ${added} ${wordsRu(added)} из вашего уровня`, 'success');
        runPractice(mode, full);
    });
}

function startPractice(mode) {
    if (window.Pro && !Pro.allowMode(mode)) return;   // платные тренировки (пока ограничения выключены, пропускает всех)
    let pool = buildPracticePool(currentDeck, readPracticeFilters());
    const pass = modeWordFilter(mode);
    if (pass) pool = pool.filter(pass);

    const req = MODE_MIN_WORDS[mode] || { min: 1, fill: 12 };
    if (pool.length < req.min) {
        openShortageDialog(mode, pool, req.min, req.fill);
        return;
    }
    runPractice(mode, pool);
}

function runPractice(mode, pool) {
    currentMode = mode;

    // Новые тренажёры (trainers.js): очередь строит сам модуль
    if (window.TRAINER_MODES && window.TRAINER_MODES[mode]) {
        const queue = buildTrainerQueue(mode, pool);
        if (!queue || queue.length === 0) return;
        bigSession.active = false;
        practiceQueue = queue;
        currentPracticeIndex = 0;
        document.getElementById('practice-setup').classList.add('hidden');
        document.getElementById('practice-arena').classList.remove('hidden');
        renderPracticeCard();
        return;
    }

    if (mode === 'mixed') {
        const variantEl = document.querySelector('input[name="big-variant"]:checked');
        bigSession = {
            active: true,
            phase: 'triage',
            variant: variantEl ? variantEl.value : 'classic',
            candidates: shuffle(pool),
            candidateIdx: 0,
            selected: [],
            failedIds: new Set(),
            size: window.Daily ? Daily.sessionSize() : 5   // сколько слов брать: зависит от выбранных минут в день
        };
        document.getElementById('practice-setup').classList.add('hidden');
        document.getElementById('practice-arena').classList.remove('hidden');
        renderBigTriageCard();
        return;
    }

    bigSession.active = false;
    const selectedWords = shuffle(pool).slice(0, 12);
    practiceQueue = selectedWords.map(w => ({ wordObj: w, taskType: mode }));
    currentPracticeIndex = 0;

    document.getElementById('practice-setup').classList.add('hidden');
    document.getElementById('practice-arena').classList.remove('hidden');
    renderPracticeCard();
}

// Большая тренировка по словам, которые пользователь сам выбрал (плюсик в темах):
// отбор «знаю / не знаю» пропускается, сразу знакомство и упражнения.
function startBigWithWords(list) {
    const picked = (list || []).filter(Boolean);
    if (!picked.length) return false;
    document.querySelector('.nav-btn[data-tab="practice"]').click();
    exitPractice();
    const variantEl = document.querySelector('input[name="big-variant"]:checked');
    currentMode = 'mixed';
    bigSession = {
        active: true,
        phase: 'intro',
        variant: variantEl ? variantEl.value : 'classic',
        candidates: [],
        candidateIdx: 0,
        selected: shuffle(picked),
        failedIds: new Set(),
        size: picked.length,
        fromStudy: true
    };
    document.getElementById('practice-setup').classList.add('hidden');
    document.getElementById('practice-arena').classList.remove('hidden');
    window.scrollTo(0, 0);
    startBigIntroPhase();
    return true;
}

function exitPractice() {
    bigSession.active = false;
    if (window.Sound) Sound.resetStreak();
    if (typeof trainerCleanup === 'function') trainerCleanup();
    document.getElementById('practice-arena').classList.add('hidden');
    document.getElementById('practice-setup').classList.remove('hidden');
    updateDeckBadges();
}

// --- ЭТАП 1 БОЛЬШОЙ ТРЕНИРОВКИ: ОТБОР 5 НЕЗНАКОМЫХ СЛОВ ---
function renderBigTriageCard() {
    const stageEl = document.getElementById('practice-stage-label');
    const progEl = document.getElementById('practice-progress');
    const arena = document.getElementById('arena-content');

    const size = bigSession.size || 5;
    if (stageEl) stageEl.textContent = `Этап 1: Отбор слов (${size})`;
    progEl.textContent = `Отобрано: ${bigSession.selected.length} / ${size}`;

    if (bigSession.selected.length >= size ||bigSession.candidateIdx >= bigSession.candidates.length) {
        if (bigSession.selected.length === 0) {
            arena.innerHTML = `
                <h2>🎉 Отлично!</h2>
                <p style="margin: 15px 0; color: var(--text-muted);">Вы отметили все просмотренные слова как знакомые!</p>
                <button class="btn-primary" onclick="exitPractice()">Вернуться к режимам</button>
            `;
            return;
        }
        startBigIntroPhase();
        return;
    }

    const currentWord = bigSession.candidates[bigSession.candidateIdx];
    const examples = getExamplesList(currentWord);
    const wordSafe = esc(currentWord.word);

    speakText(currentWord.word);
    fcBusy = false;
    arena.innerHTML = `
        <div class="fc-card" id="fc-card" data-triage="1">
        <span class="fc-stamp fc-stamp-know">ЗНАЮ ✅</span>
        <span class="fc-stamp fc-stamp-no">НЕ ЗНАЮ ❌</span>
        <span class="badge">${esc(currentWord.level)} • ${esc(CATEGORY_LABELS[currentWord.category] || currentWord.category)}</span>
        <p style="color: var(--text-muted); font-size: 0.85rem; margin-top: 8px;">Знаете это слово? Отберите ${size} незнакомых для тренировки</p>
        <h2 style="font-size: 2rem; margin: 12px 0 5px; cursor: pointer;" onclick="document.getElementById('quick-peek').classList.toggle('hidden')" title="Нажми, чтобы подсмотреть перевод">${wordSafe}</h2>
        <p class="transcription">${esc(currentWord.transcription)}</p>
        <button class="speak-btn" style="margin: 10px auto;" data-speak="${wordSafe}">🔊</button>
        <div id="quick-peek" class="hidden" style="margin-top: 10px; padding: 12px; background: var(--surface); border-radius: 8px; text-align: left;">
            <p style="font-size: 1.2rem; font-weight: 700; color: var(--primary); text-align: center;">${esc(currentWord.translation)}</p>
            ${examples.map(ex => `<p class="word-example" style="margin-top:6px;">"${esc(ex.en)}" ${ex.ru ? `<br><span style="color: var(--text-muted); font-style:normal;">${esc(ex.ru)}</span>` : ''}</p>`).join('')}
        </div>
        </div>
        <div style="display: flex; gap: 10px; margin-top: 25px;">
            <button class="btn-secondary" style="flex:1; border-color: var(--status-0); color: var(--status-0); padding: 14px;" onclick="flashcardAnswer(false)">❌ Не знаю (в тренировку)</button>
            <button class="btn-primary" style="flex:1; background: var(--status-3); padding: 14px;" onclick="flashcardAnswer(true)">✅ Знаю</button>
        </div>
        <p class="hint fc-hint">Можно смахнуть карточку: вправо — знаю, влево — не знаю</p>
    `;
    bindFlashcardSwipe();
}

function handleBigTriage(isKnown) {
    const wordObj = bigSession.candidates[bigSession.candidateIdx];
    bigSession.candidateIdx++;

    if (isKnown) {
        if (wordObj.status === 0) wordObj.status = 1;
        wordObj.lastReviewed = Date.now();
        wordObj.forgotten = false;
        scheduleReview(wordObj, 'hint');
        saveData();
    } else {
        bigSession.selected.push(wordObj);
    }
    renderBigTriageCard();
}

// --- ЭТАП 2 БОЛЬШОЙ ТРЕНИРОВКИ: ЗНАКОМСТВО С ОТОБРАННЫМИ СЛОВАМИ (без оценок) ---
function startBigIntroPhase() {
    bigSession.phase = 'intro';
    bigSession.introIdx = 0;
    renderBigIntroCard();
}

function renderBigIntroCard() {
    const list = bigSession.selected;
    const idx = bigSession.introIdx;
    const w = list[idx];
    const wordSafe = esc(w.word);
    const stageEl = document.getElementById('practice-stage-label');
    if (stageEl) stageEl.textContent = 'Этап 2: Знакомство';
    document.getElementById('practice-progress').textContent = `${idx + 1} / ${list.length}`;
    speakText(w.word);
    document.getElementById('arena-content').innerHTML = `
        <span class="badge">${esc(w.level)} • ${esc(CATEGORY_LABELS[w.category] || w.category)}</span>
        <h2 style="font-size: 2rem; margin: 12px 0 5px;">${wordSafe}</h2>
        <p class="transcription">${esc(w.transcription)}</p>
        <button class="speak-btn speak-pill" data-speak="${wordSafe}"><span aria-hidden="true">🔊</span> Послушать слово</button>
        <p style="font-size: 1.35rem; font-weight: 700; color: var(--primary); margin: 14px 0;">${esc(w.translation)}</p>
        <div style="padding: 4px 12px 12px; background: var(--surface); border-radius: 8px; text-align: left;">
            ${getExamplesList(w).map(ex => `<p class="word-example" style="margin-top:8px;">"${esc(ex.en)}" ${ex.ru ? `<br><span style="color: var(--text-muted); font-style:normal;">${esc(ex.ru)}</span>` : ''}</p>`).join('') || '<p class="word-example" style="margin-top:8px;">Примера для этого слова пока нет.</p>'}
        </div>
        <div style="display: flex; gap: 10px; margin-top: 20px;">
            ${idx > 0 ? '<button class="btn-secondary" style="flex:1;" onclick="stepBigIntro(-1)">← Назад</button>' : ''}
            <button class="btn-primary" style="flex:2;" onclick="stepBigIntro(1)">${idx + 1 < list.length ? 'Дальше →' : 'Начать упражнения →'}</button>
        </div>
    `;
}

function stepBigIntro(delta) {
    const session = bigSession, idx = bigSession.introIdx;
    swipeDir = delta > 0 ? 'left' : 'right';
    swipeAway(document.getElementById('arena-content'), () => {
        if (bigSession !== session || !session.active || session.phase !== 'intro' || session.introIdx !== idx) return;
        session.introIdx = idx + delta;
        if (session.introIdx >= session.selected.length) startBigDrillsPhase();
        else renderBigIntroCard();
    });
}

// --- ЭТАП 3 БОЛЬШОЙ ТРЕНИРОВКИ: ПРОГОН ПЯТЁРКИ ЧЕРЕЗ 4 ТРЕНАЖЁРА ---
function startBigDrillsPhase() {
    bigSession.phase = 'drills';
    const picked = bigSession.selected;
    const queue = [];

    shuffle(picked).forEach(w => queue.push({ wordObj: w, taskType: 'quiz' }));

    shuffle(picked).forEach(w => {
        if (!w.word.includes(' ')) queue.push({ wordObj: w, taskType: 'scramble' });
    });

    shuffle(picked).forEach(w => queue.push({ wordObj: w, taskType: 'spelling' }));

    shuffle(picked).forEach(w => {
        if (hasMatchingContext(w)) queue.push({ wordObj: w, taskType: 'context' });
    });

    // «Расширенная» версия: плюс «На слух», «Собери фразу» и финальный «Найди пары» для всех слов
    if (bigSession.variant === 'extended' && typeof extendBigQueue === 'function') {
        extendBigQueue(queue, picked);
    }

    practiceQueue = queue;
    currentPracticeIndex = 0;
    renderPracticeCard();
}

// Пролистывание задания после ответа: верно (и «с подсказкой») — вправо, ошибка — влево.
let swipeDir = null;     // направление для следующего перехода; без ответа (пропуск) анимации нет
let swiping = false;
const reducedMotion = () => Boolean(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);

function swipeAway(el, then) {
    const dir = swipeDir;
    if (swiping) return;
    swipeDir = null;
    if (!dir || !el || reducedMotion()) { then(); return; }
    swiping = true;
    el.classList.add(`swipe-out-${dir}`);
    setTimeout(() => {
        swiping = false;
        el.classList.remove(`swipe-out-${dir}`);
        then();
        el.classList.add('swipe-in');
        setTimeout(() => el.classList.remove('swipe-in'), 300);
    }, 280);
}

function advancePracticeStep() {
    currentPracticeIndex++;
    renderPracticeCard();
}

function nextPracticeStep() {
    const queue = practiceQueue, index = currentPracticeIndex;
    swipeAway(document.getElementById('arena-content'), () => {
        // за время анимации могли выйти из тренировки или начать другую
        if (practiceQueue === queue && currentPracticeIndex === index) advancePracticeStep();
    });
}

function showNextButton(containerId) {
    const container = document.getElementById(containerId);
    if (!container) return;
    const wrap = document.createElement('div');
    wrap.style.marginTop = '15px';
    wrap.innerHTML = '<button class="btn-primary" onclick="nextPracticeStep()">Понятно, дальше →</button>';
    container.appendChild(wrap);
}

// Единая точка пересчёта статуса слова для всех режимов.
// result: 'correct' (+1), 'wrong' (−1 и «забытое»), 'hint' («С подсказкой»: статус не повышается и не понижается).
function applyResult(wordObj, result) {
    wordObj.lastReviewed = Date.now();
    scheduleReview(wordObj, result);
    const prevStatus = wordObj.status;
    if (result === 'correct') {
        if (wordObj.status < 3) {
            // слова, на которых раньше ошибались: верный ответ засчитывается как 0.5, нужно два ответа на шаг
            if (wordObj.hardEver) {
                wordObj.statusPart = (wordObj.statusPart || 0) + HARD_CORRECT_WEIGHT;
                if (wordObj.statusPart >= 1) { wordObj.status += 1; wordObj.statusPart = 0; }
            } else {
                wordObj.status += 1;
            }
        }
        wordObj.forgotten = false;
        if (wordObj.wrongCount > 0) wordObj.wrongCount--;
    } else if (result === 'wrong') {
        if (wordObj.status > 0) wordObj.status -= 1;
        wordObj.forgotten = true;
        wordObj.wrongCount = (wordObj.wrongCount || 0) + 1;   // для «самых трудных слов»
        wordObj.statusPart = 0;
        if (wordObj.wrongCount >= HARD_MIN_ERRORS) wordObj.hardEver = true;
    }
    saveData();
    updateDeckBadges();
    if (wordObj.status > prevStatus && window.Daily) Daily.learned(wordObj.id);   // цель дня: выученные слова
}

// result необязателен: без него берётся isCorrect. requeue=false: не возвращать слово в очередь большой тренировки.
function recordDrillAnswer(item, isCorrect, result, requeue = true) {
    const wordObj = findWordById(item.wordObj.id);
    if (!wordObj) return;
    const res = result || (isCorrect ? 'correct' : 'wrong');
    swipeDir = res === 'wrong' ? 'left' : 'right';
    if (res === 'correct' && window.Daily) Daily.add();   // статистика верных ответов
    if (window.Achv) Achv.answer(res);                    // серия верных подряд, награды
    if (window.Review) Review.record(wordObj, res);       // итог «Повторения дня»
    // Карточки «Не знаю»: это честный выбор, а не ошибка, поэтому без звука «неверно», вибрации и красной вспышки
    const quietMiss = item.taskType === 'flashcards' && res === 'wrong';
    if (quietMiss) { if (window.Sound) Sound.resetStreak(); }
    else if (item.taskType !== 'multi' && window.Sound) Sound.feedback(res);   // звук и анимация (режимы с несколькими словами звучат сами)

    if (bigSession.active) {
        if (res === 'wrong') {
            bigSession.failedIds.add(wordObj.id);
            wordObj.forgotten = true;
            wordObj.wrongCount = (wordObj.wrongCount || 0) + 1;
            wordObj.statusPart = 0;
            if (wordObj.wrongCount >= HARD_MIN_ERRORS) wordObj.hardEver = true;
            if (requeue) practiceQueue.push({ ...item, wordObj: item.wordObj });
            saveData();
        }
        return;
    }

    applyResult(wordObj, res);
}

function bindEnter(inputId, handler) {
    const input = document.getElementById(inputId);
    if (input) {
        input.addEventListener('keydown', (ev) => {
            if (ev.key === 'Enter') handler();
        });
    }
}

const NO_AUTOCORRECT = 'autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"';

const STAGE_NAMES = {
    flashcards: 'Карточки',
    quiz: 'Тест (5 вариантов)',
    scramble: 'Собери слово',
    spelling: 'Написание',
    context: 'Контекст'
};

function renderPracticeCard() {
    const stageEl = document.getElementById('practice-stage-label');

    if (currentPracticeIndex >= practiceQueue.length) {
        if (bigSession.active) {
            bigSession.selected.forEach(w => {
                const target = findWordById(w.id);
                if (target) {
                    if (target.status < 1) {
                        target.status = 1;
                        if (window.Daily) Daily.learned(target.id);   // слово освоено в большой тренировке
                    }
                    target.lastReviewed = Date.now();
                    scheduleReview(target, 'hint');
                    if (!bigSession.failedIds.has(target.id)) {
                        target.forgotten = false;
                    }
                }
            });
            saveData();
            updateDeckBadges();
            if (window.Sound) Sound.play('done');

            document.getElementById('arena-content').innerHTML = `
                ${window.themeSticker ? themeSticker() : ''}
                <h2>🎉 Слова освоены!</h2>
                <p style="margin: 12px 0; color: var(--text-muted);">
                    Вы проработали слова: <b>${bigSession.selected.map(w => esc(w.word)).join(', ')}</b>.<br>
                    Все они переведены в статус <b>«🟡 Знакомо»</b>.
                </p>
                <div style="display: flex; gap: 10px; flex-wrap: wrap; margin-top: 20px;">
                    <button class="btn-primary" style="flex:1;" onclick="startPractice('mixed')">🔥 Следующие слова →</button>
                    <button class="btn-secondary" style="flex:1;" onclick="exitPractice()">К выбору режима</button>
                </div>
            `;
            return;
        }

        if (window.Review && Review.active()) { Review.finish(); return; }
        if (window.Sound) Sound.play('done');
        document.getElementById('arena-content').innerHTML = `
            ${window.themeSticker ? themeSticker() : ''}
            <h2>🎉 Тренировка завершена!</h2>
            <p style="margin: 15px 0; color: var(--text-muted);">Статусы слов обновлены.</p>
            <button class="btn-primary" onclick="exitPractice()">Вернуться к выбору режима</button>
        `;
        return;
    }

    const item = practiceQueue[currentPracticeIndex];
    if (typeof trainerCleanup === 'function') trainerCleanup();

    // Новые режимы (trainers.js) рисуют себя сами
    if (window.TRAINER_RENDERERS && window.TRAINER_RENDERERS[item.taskType]) {
        if (stageEl) {
            const name = STAGE_NAMES[item.taskType] || 'Тренировка';
            stageEl.textContent = bigSession.active ? `Этап 3: ${name}` : name;
        }
        document.getElementById('practice-progress').textContent = `${currentPracticeIndex + 1} / ${practiceQueue.length}`;
        window.TRAINER_RENDERERS[item.taskType](item, document.getElementById('arena-content'));
        return;
    }

    const currentWord = item.wordObj;
    const examples = getExamplesList(currentWord);
    const arena = document.getElementById('arena-content');
    const wordSafe = esc(currentWord.word);

    let quizOptions = null;
    if (item.taskType === 'quiz') {
        const distractors = pickDistractors(currentWord, 4);
        if (distractors.length === 0) item.taskType = 'flashcards';
        else quizOptions = shuffle([currentWord, ...distractors]);
    }
    let contextPick = null;
    if (item.taskType === 'context') {
        const candidates = examples
            .map(ex => ({ ex, hit: findFormInSentence(currentWord.word, ex.en) }))
            .filter(c => c.hit);
        if (candidates.length === 0) item.taskType = 'flashcards';
        else contextPick = candidates[Math.floor(Math.random() * candidates.length)];
    }
    const taskType = item.taskType;

    if (stageEl) {
        stageEl.textContent = bigSession.active
            ? `Этап 3: ${STAGE_NAMES[taskType] || taskType}`
            : (STAGE_NAMES[taskType] || 'Тренировка');
    }
    document.getElementById('practice-progress').textContent = `${currentPracticeIndex + 1} / ${practiceQueue.length}`;

    if (taskType === 'flashcards') {
        speakText(currentWord.word);
        fcBusy = false;
        arena.innerHTML = `
            <div class="fc-card" id="fc-card">
                <span class="fc-stamp fc-stamp-know">ЗНАЮ ✅</span>
                <span class="fc-stamp fc-stamp-no">НЕ ЗНАЮ ❌</span>
                <span class="badge">${esc(currentWord.level)} • ${esc(CATEGORY_LABELS[currentWord.category] || currentWord.category)}</span>
                <h2 style="font-size: 2rem; margin: 15px 0 5px; cursor: pointer;" onclick="document.getElementById('quick-peek').classList.toggle('hidden')" title="Нажми, чтобы подсмотреть перевод">${wordSafe}</h2>
                <p class="transcription">${esc(currentWord.transcription)}</p>
                <button class="speak-btn" style="margin: 10px auto;" data-speak="${wordSafe}">🔊</button>
                <div id="quick-peek" class="hidden" style="margin-top: 10px; padding: 12px; background: var(--surface); border-radius: 8px; text-align: left;">
                    <p style="font-size: 1.2rem; font-weight: 700; color: var(--primary); text-align: center;">${esc(currentWord.translation)}</p>
                    ${examples.map(ex => `<p class="word-example" style="margin-top:6px;">"${esc(ex.en)}" ${ex.ru ? `<br><span style="color: var(--text-muted); font-style:normal;">${esc(ex.ru)}</span>` : ''}</p>`).join('')}
                </div>
            </div>
            <div style="display: flex; gap: 10px; margin-top: 25px;">
                <button class="btn-secondary" style="flex:1; border-color: var(--status-0); color: var(--status-0); padding: 14px;" onclick="flashcardAnswer(false)">❌ Не знаю</button>
                <button class="btn-primary" style="flex:1; background: var(--status-3); padding: 14px;" onclick="flashcardAnswer(true)">✅ Знаю</button>
            </div>
            <p class="hint fc-hint">Можно смахнуть карточку: вправо — знаю, влево — не знаю (на компьютере стрелки ← →)</p>
        `;
        bindFlashcardSwipe();
    } else if (taskType === 'scramble') {
        scrambleAnswer = [];
        scrambleHinted = false;
        scrambleLetters = scrambleWord(currentWord.word.toLowerCase());
        arena.innerHTML = `
            <span class="badge">${esc(currentWord.level)} • Собери слово</span>
            <h2 style="margin: 15px 0;">${esc(currentWord.translation)}</h2>
            <div id="scramble-slots" style="min-height: 48px; border-bottom: 2px solid var(--primary); margin: 15px auto; max-width: 320px; font-size: 1.5rem; font-weight: 800; letter-spacing: 4px; padding: 6px; color: var(--primary);"></div>
            <div id="scramble-letters" style="display: flex; flex-wrap: wrap; gap: 8px; justify-content: center; margin: 20px 0;">
                ${scrambleLetters.map((char, idx) => `
                    <button class="btn-secondary scramble-tile" id="tile-${idx}" style="width: 44px; height: 44px; font-size: 1.2rem; font-weight: 700; padding: 0;" onclick="pickScrambleLetter(${idx})">${esc(char)}</button>
                `).join('')}
            </div>
            <div id="scramble-feedback" style="margin: 10px 0; font-weight: 600;"></div>
            <div id="scramble-tools" style="display: flex; flex-wrap: wrap; gap: 8px; justify-content: center;">
                <button class="btn-secondary" onclick="undoScrambleLetter()">⌫ Убрать букву</button>
                <button class="btn-secondary" onclick="resetScramble()">🔄 Заново</button>
                <button class="btn-secondary" onclick="hintScramble()">💡 Подсказка</button>
            </div>
            <p id="scramble-hint-note" class="trainer-hint hidden" style="margin-top: 8px;">🟡 С подсказкой: статус слова не повышается.</p>
        `;
    } else if (taskType === 'quiz') {
        speakText(currentWord.word);
        arena.innerHTML = `
            <span class="badge">${esc(currentWord.level)}</span>
            <h2 style="font-size: 1.8rem; margin: 15px 0;">${wordSafe}</h2>
            <button class="speak-btn" data-speak="${wordSafe}">🔊</button>
            <div class="quiz-options">
                ${quizOptions.map(opt => `<button class="quiz-opt-btn" data-correct="${opt.id === currentWord.id}" onclick="checkQuizAnswer(this)">${esc(opt.translation)}</button>`).join('')}
            </div>
        `;
    } else if (taskType === 'spelling') {
        speakText(currentWord.word);
        arena.innerHTML = `
            <span class="badge">${esc(currentWord.level)}</span>
            <p style="color: var(--text-muted); margin-top: 10px;">Перевод:</p>
            <h2 style="margin: 8px 0 15px;">${esc(currentWord.translation)}</h2>
            <button class="speak-btn speak-pill" data-speak="${wordSafe}"><span aria-hidden="true">🔊</span> Послушать слово</button>
            <input type="text" id="spelling-input" placeholder="Напишите слово на английском..." style="margin-top: 20px; text-align: center;" ${NO_AUTOCORRECT}>
            <div id="spelling-feedback" style="margin-top: 12px; font-weight: 600;"></div>
            <button id="spelling-check-btn" class="btn-primary" style="margin-top: 15px;" onclick="checkSpelling()">Проверить</button>
        `;
        bindEnter('spelling-input', checkSpelling);
    } else if (taskType === 'context') {
        const { ex, hit } = contextPick;
        currentContextForm = hit.form;
        const masked = ex.en.slice(0, hit.index) + '_______' + ex.en.slice(hit.index + hit.form.length);
        const formHint = normText(hit.form) !== normText(currentWord.word)
            ? '<p style="color: var(--text-muted); font-size: 0.82rem; margin-bottom: 10px;">Слово в предложении может стоять в другой форме, но подойдёт и начальная.</p>'
            : '';
        arena.innerHTML = `
            <span class="badge">${esc(currentWord.level)}</span>
            <p style="color: var(--text-muted); margin-top: 10px;">Вставьте пропущенное слово (${esc(currentWord.translation)}):</p>
            <h3 style="margin: 18px 0 8px; line-height: 1.6;">"${esc(masked)}"</h3>
            ${ex.ru ? `<p style="color: var(--text-muted); font-size: 0.92rem; margin-bottom: 15px;">(${esc(ex.ru)})</p>` : ''}
            ${formHint}
            <input type="text" id="context-input" placeholder="Введите слово..." style="text-align: center;" ${NO_AUTOCORRECT}>
            <div id="context-feedback" style="margin-top: 12px; font-weight: 600;"></div>
            <button id="context-check-btn" class="btn-primary" style="margin-top: 15px;" onclick="checkContext()">Проверить</button>
        `;
        bindEnter('context-input', checkContext);
    }
}

function handleFlashcard(isCorrect) {
    recordDrillAnswer(practiceQueue[currentPracticeIndex], isCorrect);
    swipeDir = null;          // карточка уже улетела сама (flashcardAnswer)
    advancePracticeStep();
}

// Карточки и отбор слов: ответ «знаю» уезжает вправо, «не знаю» влево. Можно смахнуть пальцем или мышью, на клавиатуре стрелки.
let fcBusy = false;
function flashcardAnswer(isCorrect, fromDrag) {
    if (fcBusy) return;
    const card = document.getElementById('fc-card');
    const triage = Boolean(card && card.dataset.triage);
    const handle = triage ? handleBigTriage : handleFlashcard;
    // «Знаю» — сначала короткая проверка: выбрать перевод из 4 вариантов
    const word = triage ? bigSession.candidates[bigSession.candidateIdx]
        : (practiceQueue[currentPracticeIndex] || {}).wordObj;
    const go = () => (isCorrect && word ? renderKnowCheck(word, handle) : handle(isCorrect));
    if (!card || reducedMotion()) { go(); return; }
    fcBusy = true;
    card.classList.remove('fc-dragging');
    card.style.transform = '';
    card.classList.add(isCorrect ? 'fc-out-right' : 'fc-out-left');
    if (fromDrag) card.classList.add('fc-from-drag');
    setTimeout(() => { fcBusy = false; if (card.isConnected) go(); }, 300);
}

// Проверка после «Знаю»: человек может думать, что знает слово, а путать его с похожим.
// Верно — засчитывается «знаю»; ошибка — слово идёт как «не знаю» (в отборе — в тренировку).
function renderKnowCheck(word, handle) {
    const options = pickDistractors(word, 3);
    if (options.length < 2) { handle(true); return; }
    const all = shuffle([word, ...options]);
    const arena = document.getElementById('arena-content');
    const wordSafe = esc(word.word);
    arena.innerHTML = `
        <span class="badge">Проверка</span>
        <p style="color: var(--text-muted); margin-top: 10px;">Вы сказали «знаю». Выберите перевод:</p>
        <h2 style="font-size: 1.8rem; margin: 12px 0 5px;">${wordSafe}</h2>
        <button class="speak-btn" data-speak="${wordSafe}">🔊</button>
        <div class="quiz-options" id="know-check">
            ${all.map(o => `<button class="quiz-opt-btn" data-ok="${o.id === word.id}">${esc(o.translation)}</button>`).join('')}
        </div>
        <div id="know-check-msg" style="margin-top: 12px; font-weight: 600;"></div>
    `;
    const box = document.getElementById('know-check');
    box.addEventListener('click', e => {
        const btn = e.target.closest('.quiz-opt-btn');
        if (!btn || btn.disabled) return;
        const ok = btn.dataset.ok === 'true';
        box.querySelectorAll('.quiz-opt-btn').forEach(b => {
            b.disabled = true;
            if (b.dataset.ok === 'true') b.classList.add('correct');
        });
        const msg = document.getElementById('know-check-msg');
        if (ok) {
            msg.innerHTML = '<span style="color: var(--status-3);">✅ Верно, вы и правда знаете это слово</span>';
            setTimeout(() => { if (box.isConnected) handle(true); }, 900);
            return;
        }
        btn.classList.add('wrong');
        if (window.Sound) Sound.feedback('wrong');
        const chosen = all.find(o => normText(o.translation) === normText(btn.textContent));
        msg.innerHTML = `<span style="color: var(--status-0);">Не совсем: <b>${wordSafe}</b> — это «${esc(word.translation)}»</span>`
            + (chosen && chosen.id !== word.id ? `<br><span style="color: var(--text-muted); font-weight: 400;">«${esc(chosen.translation)}» по-английски — <b>${esc(chosen.word)}</b></span>` : '')
            + `<p style="color: var(--text-muted); font-weight: 400; margin-top: 6px;">${handle === handleBigTriage ? 'Слово добавлено в тренировку.' : 'Слово вернётся на повторение.'}</p>`;
        const next = document.createElement('button');
        next.className = 'btn-primary';
        next.style.marginTop = '12px';
        next.textContent = 'Понятно, дальше →';
        next.onclick = () => handle(false);
        msg.after(next);
        next.focus({ preventScroll: true });
    });
}

function bindFlashcardSwipe() {
    const card = document.getElementById('fc-card');
    if (!card) return;
    const THRESHOLD = 90;
    let startX = 0, dx = 0, id = null, moved = false;
    const know = card.querySelector('.fc-stamp-know'), no = card.querySelector('.fc-stamp-no');
    card.addEventListener('pointerdown', e => {
        if (fcBusy || e.target.closest('button')) return;
        id = e.pointerId; startX = e.clientX; dx = 0; moved = false;
    });
    card.addEventListener('pointermove', e => {
        if (id !== e.pointerId) return;
        dx = e.clientX - startX;
        if (!moved && Math.abs(dx) > 10) { moved = true; card.classList.add('fc-dragging'); try { card.setPointerCapture(id); } catch (err) { /* ignore */ } }
        if (!moved) return;
        card.style.transform = `translateX(${dx}px) rotate(${dx / 18}deg)`;
        const k = Math.min(1, Math.abs(dx) / THRESHOLD);
        know.style.opacity = dx > 0 ? k : 0;
        no.style.opacity = dx < 0 ? k : 0;
    });
    const end = e => {
        if (id !== e.pointerId) return;
        id = null;
        if (moved && Math.abs(dx) >= THRESHOLD) { flashcardAnswer(dx > 0, true); return; }
        card.classList.remove('fc-dragging');
        card.style.transform = '';
        know.style.opacity = 0; no.style.opacity = 0;
        if (moved) card.addEventListener('click', ev => ev.stopPropagation(), { capture: true, once: true });   // жест не считается нажатием на слово
    };
    card.addEventListener('pointerup', end);
    card.addEventListener('pointercancel', end);
}

document.addEventListener('keydown', e => {
    if (!document.getElementById('fc-card') || (e.target.closest && e.target.closest('input, textarea, select'))) return;
    if (e.key === 'ArrowRight') flashcardAnswer(true);
    else if (e.key === 'ArrowLeft') flashcardAnswer(false);
});

function updateScrambleSlots() {
    document.getElementById('scramble-slots').textContent = scrambleAnswer.map(i => scrambleLetters[i]).join('');
}

function pickScrambleLetter(idx) {
    if (scrambleAnswer.includes(idx)) return;
    const item = practiceQueue[currentPracticeIndex];
    const currentWord = item.wordObj;

    const tile = document.getElementById(`tile-${idx}`);
    tile.disabled = true;
    tile.style.opacity = '0.3';
    scrambleAnswer.push(idx);
    updateScrambleSlots();

    if (scrambleAnswer.length < scrambleLetters.length) return;

    const formed = scrambleAnswer.map(i => scrambleLetters[i]).join('');
    const feedback = document.getElementById('scramble-feedback');
    const tools = document.getElementById('scramble-tools');
    if (tools) tools.classList.add('hidden');
    document.querySelectorAll('.scramble-tile').forEach(b => { b.disabled = true; });
    speakText(currentWord.word);

    if (formed === currentWord.word.toLowerCase()) {
        feedback.innerHTML = `<span style="color: var(--status-3);">✅ Верно! ${esc(currentWord.word)}</span>`;
        recordDrillAnswer(item, true, scrambleHinted ? 'hint' : 'correct');
        setTimeout(nextPracticeStep, 1100);
    } else {
        feedback.innerHTML = `<span style="color: var(--status-0);">❌ Ошибка. Твой вариант: <b>${esc(formed)}</b><br>Правильно: <b>${esc(currentWord.word)}</b></span>`;
        recordDrillAnswer(item, false);
        showNextButton('scramble-feedback');
    }
}

function undoScrambleLetter() {
    const idx = scrambleAnswer.pop();
    if (idx === undefined) return;
    const tile = document.getElementById(`tile-${idx}`);
    tile.disabled = false;
    tile.style.opacity = '1';
    updateScrambleSlots();
}

function resetScramble() {
    while (scrambleAnswer.length) undoScrambleLetter();
}

// Подсказка: убирает буквы после первой ошибки и ставит следующую правильную
function hintScramble() {
    const target = practiceQueue[currentPracticeIndex].wordObj.word.toLowerCase();
    let good = 0;
    while (good < scrambleAnswer.length && scrambleLetters[scrambleAnswer[good]] === target[good]) good++;
    while (scrambleAnswer.length > good) undoScrambleLetter();
    const next = scrambleLetters.findIndex((ch, i) => !scrambleAnswer.includes(i) && ch === target[good]);
    if (next < 0) return;
    scrambleHinted = true;
    document.getElementById('scramble-hint-note').classList.remove('hidden');
    pickScrambleLetter(next);
}

function checkQuizAnswer(btn) {
    const isCorrect = btn.dataset.correct === 'true';
    const item = practiceQueue[currentPracticeIndex];
    document.querySelectorAll('.quiz-opt-btn').forEach(b => {
        b.disabled = true;
        if (b.dataset.correct === 'true') b.classList.add('correct');
    });

    if (isCorrect) {
        recordDrillAnswer(item, true);
        setTimeout(nextPracticeStep, 1000);
    } else {
        btn.classList.add('wrong');
        recordDrillAnswer(item, false);
        showNextButton('arena-content');
    }
}

function checkSpelling() {
    const checkBtn = document.getElementById('spelling-check-btn');
    if (!checkBtn || checkBtn.disabled) return;
    checkBtn.disabled = true;

    const item = practiceQueue[currentPracticeIndex];
    const currentWord = item.wordObj;
    const userVal = document.getElementById('spelling-input').value;
    const feedback = document.getElementById('spelling-feedback');

    if (normText(userVal) === normText(currentWord.word)) {
        feedback.innerHTML = `<span style="color: var(--status-3);">✅ Верно! ${esc(currentWord.word)}</span>`;
        recordDrillAnswer(item, true);
        setTimeout(nextPracticeStep, 1100);
    } else {
        feedback.innerHTML = `<span style="color: var(--status-0);">❌ Ошибка. Ты написал: <b>${esc(userVal.trim() || '(пусто)')}</b><br>Правильно: <b>${esc(currentWord.word)}</b></span>`;
        recordDrillAnswer(item, false);
        showNextButton('spelling-feedback');
    }
}

function checkContext() {
    const checkBtn = document.getElementById('context-check-btn');
    if (!checkBtn || checkBtn.disabled) return;
    checkBtn.disabled = true;

    const item = practiceQueue[currentPracticeIndex];
    const currentWord = item.wordObj;
    const userVal = document.getElementById('context-input').value;
    const feedback = document.getElementById('context-feedback');
    const accepted = [normText(currentContextForm), normText(currentWord.word)];

    if (accepted.includes(normText(userVal))) {
        feedback.innerHTML = '<span style="color: var(--status-3);">✅ Отлично!</span>';
        recordDrillAnswer(item, true);
        setTimeout(nextPracticeStep, 1100);
    } else {
        feedback.innerHTML = `<span style="color: var(--status-0);">❌ Неверно. Твой ответ: <b>${esc(userVal.trim() || '(пусто)')}</b><br>Правильное слово: <b>${esc(currentContextForm)}</b></span>`;
        recordDrillAnswer(item, false);
        showNextButton('context-feedback');
    }
}

// ==========================================
// 6. НЕПРАВИЛЬНЫЕ ГЛАГОЛЫ
// ==========================================
let verbsQueue = [];
let currentVerbIndex = 0;

function renderVerbsList() {
    const search = document.getElementById('verb-search').value.toLowerCase();
    const freq = document.getElementById('verb-freq-filter').value;
    const status = document.getElementById('verb-status-filter').value;

    const totalEl = document.getElementById('verbs-total');
    if (totalEl) totalEl.textContent = irregularVerbs.length;

    const filtered = irregularVerbs.filter(v => {
        const matchSearch = v.v1.includes(search) || v.v2.toLowerCase().includes(search) || v.v3.toLowerCase().includes(search) || v.ru.toLowerCase().includes(search);
        const matchFreq = freq === 'all' || v.freq === Number(freq);
        const matchStatus = status === 'all' || v.status === Number(status);
        return matchSearch && matchFreq && matchStatus;
    });

    document.getElementById('verbs-count').textContent = `Показано глаголов: ${filtered.length}`;
    const listEl = document.getElementById('verbs-list');
    listEl.innerHTML = '';

    filtered.forEach(v => {
        const speakPhrase = `${v.v1}, ${v.v2.split('/')[0].trim()}, ${v.v3.split('/')[0].trim()}`;
        const card = document.createElement('div');
        card.className = 'word-card';
        card.innerHTML = `
            <div>
                <div class="word-top">
                    <div>
                        <span class="badge">${esc(FREQ_LABELS[v.freq])}</span>
                        <div style="font-size: 1.15rem; font-weight: 800; margin-top: 8px; color: var(--text-main);">
                            ${esc(v.v1)} — <span style="color: var(--primary);">${esc(v.v2)}</span> — <span style="color: var(--good-text);">${esc(v.v3)}</span>
                        </div>
                    </div>
                    <button class="speak-btn" data-speak="${esc(speakPhrase)}" title="Озвучить все 3 формы">🔊</button>
                </div>
                <p class="word-translation" style="margin-top: 8px;">${esc(v.ru)}</p>
            </div>
            <div>
                <select class="status-selector" onchange="updateVerbStatus('${esc(v.id)}', this.value)">
                    <option value="0" ${v.status === 0 ? 'selected' : ''}>🔴 Не выучил</option>
                    <option value="1" ${v.status === 1 ? 'selected' : ''}>🟢 Выучил</option>
                </select>
            </div>
        `;
        listEl.appendChild(card);
    });
}

function updateVerbStatus(id, val) {
    const verb = irregularVerbs.find(v => v.id === id);
    if (verb) {
        verb.status = Number(val);
        saveData();
    }
}

['verb-search', 'verb-freq-filter', 'verb-status-filter'].forEach(id => {
    document.getElementById(id).addEventListener('input', renderVerbsList);
});

function startVerbsPractice() {
    const freq = document.getElementById('verb-freq-filter').value;
    let pool = irregularVerbs.filter(v => (freq === 'all' || v.freq === Number(freq)) && v.status === 0);
    if (pool.length === 0) {
        pool = irregularVerbs.filter(v => freq === 'all' || v.freq === Number(freq));
    }
    if (pool.length === 0) {
        showToast('Нет глаголов для тренировки.', 'error');
        return;
    }

    verbsQueue = shuffle(pool).slice(0, 10);
    currentVerbIndex = 0;

    document.getElementById('verbs-browser').classList.add('hidden');
    document.getElementById('verbs-arena').classList.remove('hidden');
    renderVerbCard();
}

function exitVerbsPractice() {
    document.getElementById('verbs-arena').classList.add('hidden');
    document.getElementById('verbs-browser').classList.remove('hidden');
    renderVerbsList();
}

function nextVerbStep() {
    const queue = verbsQueue, index = currentVerbIndex;
    swipeAway(document.getElementById('verbs-arena-content'), () => {
        if (verbsQueue !== queue || currentVerbIndex !== index) return;
        currentVerbIndex++;
        renderVerbCard();
    });
}

function renderVerbCard() {
    if (currentVerbIndex >= verbsQueue.length) {
        document.getElementById('verbs-arena-content').innerHTML = `
            <h2>🎉 Тренировка глаголов завершена!</h2>
            <p style="margin: 15px 0; color: var(--text-muted);">Отличная работа над неправильными глаголами.</p>
            <button class="btn-primary" onclick="exitVerbsPractice()">Вернуться к списку</button>
        `;
        return;
    }

    const v = verbsQueue[currentVerbIndex];
    document.getElementById('verbs-progress').textContent = `${currentVerbIndex + 1} / ${verbsQueue.length}`;
    speakText(v.v1);

    document.getElementById('verbs-arena-content').innerHTML = `
        <span class="badge">${esc(FREQ_LABELS[v.freq])}</span>
        <p style="color: var(--text-muted); margin-top: 10px;">Напишите 2-ю (Past Simple) и 3-ю (Past Participle) формы:</p>
        <h2 style="font-size: 2rem; margin: 10px 0 4px;">${esc(v.v1)}</h2>
        <p style="font-weight: 600; color: var(--primary); margin-bottom: 15px;">(${esc(v.ru)})</p>

        <div class="form-row" style="margin-bottom: 12px;">
            <input type="text" id="v2-input" placeholder="V2 (Past Simple)" style="text-align: center;" ${NO_AUTOCORRECT}>
            <input type="text" id="v3-input" placeholder="V3 (Participle II)" style="text-align: center;" ${NO_AUTOCORRECT}>
        </div>

        <div id="verb-feedback" style="margin: 12px 0; font-weight: 600;"></div>
        <button id="verb-check-btn" class="btn-primary" onclick="checkVerbForms()">Проверить формы</button>
    `;
    bindEnter('v2-input', checkVerbForms);
    bindEnter('v3-input', checkVerbForms);
}

function checkVerbForms() {
    const checkBtn = document.getElementById('verb-check-btn');
    if (!checkBtn || checkBtn.disabled) return;
    checkBtn.disabled = true;

    const v = verbsQueue[currentVerbIndex];
    const u2 = normText(document.getElementById('v2-input').value);
    const u3 = normText(document.getElementById('v3-input').value);

    const validV2 = v.v2.toLowerCase().split('/').map(s => s.trim());
    const validV3 = v.v3.toLowerCase().split('/').map(s => s.trim());

    const isV2Ok = validV2.includes(u2) || u2 === normText(v.v2);
    const isV3Ok = validV3.includes(u3) || u3 === normText(v.v3);

    const feedback = document.getElementById('verb-feedback');
    speakText(`${v.v1}, ${validV2[0]}, ${validV3[0]}`);

    swipeDir = isV2Ok && isV3Ok ? 'right' : 'left';
    if (isV2Ok && isV3Ok) {
        feedback.innerHTML = `<span style="color: var(--status-3);">✅ Идеально! ${esc(v.v1)} — ${esc(v.v2)} — ${esc(v.v3)}</span>`;
        const target = irregularVerbs.find(item => item.id === v.id);
        if (target) target.status = 1;
        saveData();
        setTimeout(nextVerbStep, 1300);
    } else {
        feedback.innerHTML = `
            <span style="color: var(--status-0);">❌ Есть ошибка.</span><br>
            Правильные формы: <b>${esc(v.v1)} — ${esc(v.v2)} — ${esc(v.v3)}</b>
            <div style="margin-top: 15px;"><button class="btn-primary" onclick="nextVerbStep()">Понятно, дальше →</button></div>
        `;
    }
}

// ==========================================
// 7. ИНТЕРАКТИВНАЯ ЧИТАЛКА С ФИЛЬТРОМ УРОВНЕЙ И АВТОПЕРЕВОДОМ
// ==========================================
let selectedReaderWord = '';
let activeArticleId = null;

function wordBaseForms(w) {
    const l = w.toLowerCase();
    const forms = new Set([l]);
    if (l.endsWith('ies')) forms.add(`${l.slice(0, -3)}y`);
    if (l.endsWith('es')) forms.add(l.slice(0, -2));
    if (l.endsWith('s')) forms.add(l.slice(0, -1));
    if (l.endsWith('ied')) forms.add(`${l.slice(0, -3)}y`);
    if (l.endsWith('ed')) { forms.add(l.slice(0, -2)); forms.add(l.slice(0, -1)); }
    if (l.endsWith('ing')) { forms.add(l.slice(0, -3)); forms.add(`${l.slice(0, -3)}e`); }
    return forms;
}

// Начальные формы слова ИЗ ТЕКСТА: snacks → snack, studies → study, stopped → stop, making → make.
// 2026-12-10: раньше окончания отрезались и у слов словаря (heed → he), и в «Quiet Morning Routine» появлялось heed,
// потому что в тексте есть he. Теперь формы строятся только от слова текста, основа короче 3 букв не считается
// (seed ≠ see), а слова, которые лишь похожи на форму другого, не разбираются вовсе (evening ≠ even, news ≠ new).
const NOT_INFLECTED = new Set(['evening', 'evenings', 'news', 'thing', 'things', 'shed', 'clothes', 'during', 'nothing', 'something', 'anything', 'everything', 'ceiling', 'species', 'series']);
function textLemmas(token) {
    const l = String(token).toLowerCase();
    const out = new Set([l]);
    if (NOT_INFLECTED.has(l)) return out;
    const add = f => { if (f.length >= 3) out.add(f); };
    const cons = s => s.length >= 2 && /[b-df-hj-np-tv-z]$|[^q]u$/.test(s);                   // + argu → argue
    const undouble = s => { if (/([b-df-hj-np-tv-z])\1$/.test(s)) add(s.slice(0, -1)); };   // stopp → stop, runn → run
    // короткая основа «согласная-гласная-согласная» без удвоения — это hate/tape, а не hat/tap
    const shortCvc = s => /^[^aeiou]?[^aeiou][aeiou][^aeiouwxy]$/.test(s) && s.length <= 4;
    const stem = s => { if (!shortCvc(s)) add(s); if (cons(s)) add(s + 'e'); undouble(s); }; // us → use, mak → make
    if (l.endsWith('ies')) add(l.slice(0, -3) + 'y');
    if (/(s|x|z|ch|sh|o)es$/.test(l)) add(l.slice(0, -2));                                   // boxes, wishes, tomatoes; hopes ≠ hop
    if (l.endsWith('s') && !/(ss|us)$/.test(l) && !(l.endsWith('is') && l.length <= 4)) add(l.slice(0, -1));   // this ≠ thi, taxis → taxi
    if (l.endsWith('ied')) { add(l.slice(0, -3) + 'y'); add(l.slice(0, -1)); }                                // tried → try, tied → tie
    if (l.endsWith('ed') && !l.endsWith('eed')) stem(l.slice(0, -2));
    if (l.endsWith('ing')) stem(l.slice(0, -3));
    return out;
}

function isKnownWord(clean, knownSet) {
    for (const f of textLemmas(clean)) {
        if (knownSet.has(f)) return true;
    }
    return false;
}

function findExistingWord(raw) {
    const lower = raw.toLowerCase();
    const exact = words.find(w => w.word.toLowerCase() === lower);
    if (exact) return exact;
    const forms = textLemmas(raw);
    return words.find(w => forms.has(w.word.toLowerCase())) || null;
}

function renderArticlesList() {
    const list = document.getElementById('articles-list');
    const lvlSelect = document.getElementById('reader-level-filter');
    const selectedLevel = lvlSelect ? lvlSelect.value : 'all';

    const filtered = articles.filter(art => selectedLevel === 'all' || art.level === selectedLevel);
    list.innerHTML = '';

    if (filtered.length === 0) {
        list.innerHTML = '<p class="hint" style="margin-top: 12px;">Текстов этого уровня пока нет.</p>';
        return;
    }

    filtered.forEach(art => {
        const div = document.createElement('div');
        div.className = 'article-item' + (art.id === activeArticleId ? ' active' : '');
        div.dataset.artId = art.id;
        div.innerHTML = `<span class="badge">${esc(art.level)}</span><h4 style="margin-top: 6px;">${esc(art.title)}</h4>`;
        div.onclick = () => openArticle(art);
        list.appendChild(div);
    });
}

function getArticleVocab(art) {
    const tokens = (art.content.toLowerCase().match(/[a-z']+/g) || []).map(t => t.replace(/^'+|'+$/g, '')).filter(Boolean);
    // слово словаря подходит, только если оно — одна из форм слова текста (см. textLemmas)
    const tokenForms = tokens.map(t => textLemmas(t));
    const groups = { words: [], phrases: [], idioms: [] };
    const seen = new Set();

    const phraseMatches = (parts) => {
        outer: for (let i = 0; i + parts.length <= tokens.length; i++) {
            for (let j = 0; j < parts.length; j++) {
                if (!tokenForms[i + j].has(parts[j])) continue outer;
            }
            return true;
        }
        return false;
    };

    words.forEach(w => {
        const key = String(w.word || '').toLowerCase().trim();
        if (!key || seen.has(key)) return;
        const parts = key.match(/[a-z']+/g);
        if (!parts) return;
        let found = false;
        if (parts.length === 1) {
            if (parts[0].length < 3) return;
            found = tokenForms.some(forms => forms.has(parts[0]));
        } else {
            found = phraseMatches(parts);
        }
        if (!found) return;
        seen.add(key);
        if (w.category === 'idiom') groups.idioms.push(w);
        else if (parts.length > 1 || w.category === 'collocation') groups.phrases.push(w);
        else groups.words.push(w);
    });
    return groups;
}

function renderVocabGroup(title, icon, list, limit) {
    if (!list.length) return '';
    const shown = list.slice(0, limit);
    const rows = shown.map(w => `
        <div class="vocab-row">
            <button class="vocab-speak" data-speak="${esc(w.word)}" title="Озвучить">🔊</button>
            <div class="vocab-main">
                <strong>${esc(w.word)}</strong>
                ${w.transcription ? `<span class="vocab-transc">${esc(w.transcription)}</span>` : ''}
                <div class="vocab-tr">${esc(w.translation || '')}</div>
            </div>
            ${w.level ? `<span class="badge">${esc(w.level)}</span>` : ''}
        </div>`).join('');
    return `<div class="vocab-group"><h3>${icon} ${title} <span class="vocab-count">${list.length}</span></h3>${rows}</div>`;
}

function closeArticle() {
    ReaderTTS.stop();
    activeArticleId = null;
    document.querySelector('.reader-layout').classList.remove('reading');
    document.querySelectorAll('#articles-list .article-item').forEach(el => el.classList.remove('active'));
    window.scrollTo({ top: 0 });
}

function openArticle(art) {
    activeArticleId = art.id;
    document.querySelectorAll('#articles-list .article-item').forEach(el => {
        el.classList.toggle('active', el.dataset.artId === art.id);
    });
    document.querySelector('.reader-layout').classList.add('reading');
    window.scrollTo({ top: 0 });

    const viewer = document.getElementById('article-content-area');
    const knownSet = new Set(words.map(w => w.word.toLowerCase()));

    const sentOf = ReaderTTS.sentenceOfWords(art.content);
    let wi = 0;
    const htmlText = art.content.split(/(\s+)/).map(token => {
        if (!token || /^\s+$/.test(token)) return esc(token);
        const s = sentOf[wi++];
        const clean = token.replace(/^[^A-Za-z]+|[^A-Za-z]+$/g, '');
        if (!clean) return `<span data-s="${s}">${esc(token)}</span>`;
        const known = isKnownWord(clean, knownSet) ? ' known-word' : '';
        return `<span class="clickable-word${known}" data-s="${s}" data-word="${esc(clean)}">${esc(token)}</span>`;
    }).join('');

    const vocab = getArticleVocab(art);
    const vocabHtml = renderVocabGroup('Слова', '📝', vocab.words, 40)
        + renderVocabGroup('Фразы и словосочетания', '💬', vocab.phrases, 40)
        + renderVocabGroup('Идиомы и выражения', '✨', vocab.idioms, 40);

    viewer.innerHTML = `
        <button class="btn-secondary reader-back" onclick="closeArticle()">← К списку текстов</button>
        <div style="display:flex; justify-content:space-between; align-items:center; gap: 10px; flex-wrap: wrap; margin-top: 14px;">
            <span class="badge">${esc(art.level)} • ${esc(art.category || 'Text')}</span>
            ${ReaderTTS.controlsHtml(art)}
        </div>
        <h2 style="margin-top: 12px;">${esc(art.title)}</h2>
        <div class="article-text">${htmlText}</div>
        <div class="article-vocab">
            <h2>Слова и выражения из текста</h2>
            ${vocabHtml || '<p class="hint">В словаре пока нет слов или фраз из этого текста. Нажимайте на слова в тексте, чтобы добавлять их.</p>'}
        </div>
    `;
    ReaderTTS.paint();
}

async function openWordModal(rawWord) {
    selectedReaderWord = rawWord;
    const lower = rawWord.toLowerCase();

    const titleEl = document.getElementById('modal-word-title');
    const transcEl = document.getElementById('modal-word-transc');
    const transInput = document.getElementById('modal-word-translation');

    titleEl.textContent = rawWord;
    document.getElementById('modal-speak-btn').onclick = () => speakText(rawWord);
    speakText(rawWord);
    document.getElementById('word-modal').classList.remove('hidden');

    document.getElementById('modal-word-level').value = 'B1';
    document.getElementById('modal-word-category').value = 'noun';

    const existing = findExistingWord(rawWord);
    if (existing) {
        transcEl.textContent = existing.transcription || '';
        transInput.value = existing.translation;
        document.getElementById('modal-word-level').value = existing.level;
        document.getElementById('modal-word-category').value = CATEGORY_LABELS[existing.category] ? existing.category : 'noun';
        return;
    }

    if (translationCache[lower]) {
        transcEl.textContent = translationCache[lower].transcription || '';
        transInput.value = translationCache[lower].translation;
        return;
    }

    transcEl.textContent = 'Загрузка транскрипции...';
    transInput.value = 'Переводим...';

    try {
        const [transRes, dictRes] = await Promise.allSettled([
            fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(lower)}&langpair=en|ru`).then(r => r.json()),
            fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(lower)}`).then(r => r.json())
        ]);

        if (selectedReaderWord !== rawWord) return;

        let translatedText = '';
        if (transRes.status === 'fulfilled') {
            const data = transRes.value;
            const text = data?.responseData?.translatedText;
            if (text && String(data.responseStatus) === '200' && !/MYMEMORY WARNING|QUERY LENGTH/i.test(text)) {
                translatedText = text.toLowerCase();
            }
        }

        let phonetic = '';
        if (dictRes.status === 'fulfilled' && Array.isArray(dictRes.value)) {
            phonetic = dictRes.value[0]?.phonetic || dictRes.value[0]?.phonetics?.find(p => p.text)?.text || '';
        }

        transcEl.textContent = phonetic;
        transInput.value = translatedText;
        if (!translatedText) transInput.placeholder = 'Перевод не найден (или нет сети) — введите свой';

        if (translatedText) {
            translationCache[lower] = { translation: translatedText, transcription: phonetic };
            saveData();
        }
    } catch (err) {
        if (selectedReaderWord !== rawWord) return;
        transcEl.textContent = '';
        transInput.value = '';
        transInput.placeholder = 'Нет сети — введите перевод вручную';
    }
}

function closeWordModal() {
    document.getElementById('word-modal').classList.add('hidden');
}

function saveWordFromReader() {
    const translation = document.getElementById('modal-word-translation').value.trim();
    if (!translation || translation === 'Переводим...') {
        showToast('Дождитесь перевода или введите свой.', 'error');
        return;
    }

    const level = document.getElementById('modal-word-level').value;
    const category = document.getElementById('modal-word-category').value;
    const existing = findExistingWord(selectedReaderWord);

    if (existing) {
        existing.translation = translation;
        existing.level = level;
        existing.category = category;
    } else {
        words.unshift({
            id: safeId(null, 'w_'),
            word: selectedReaderWord,
            transcription: document.getElementById('modal-word-transc').textContent.replace('Загрузка транскрипции...', ''),
            translation,
            examples: [],
            family: [],
            level,
            category,
            status: 0,
            lastReviewed: 0,
            forgotten: false
        });
    }

    if (saveData()) {
        showToast(`«${selectedReaderWord}» добавлено в словарь`, 'success');
    }
    closeWordModal();
}

// ==========================================
// 8. ДОБАВЛЕНИЕ СЛОВ, ТЕКСТОВ И БЭКАП
// ==========================================
document.getElementById('add-article-form').addEventListener('submit', (e) => {
    e.preventDefault();
    articles.unshift({
        id: safeId(null, 'art_'),
        title: document.getElementById('new-art-title').value.trim(),
        level: document.getElementById('new-art-level').value,
        category: 'Custom Text',
        content: document.getElementById('new-art-content').value.trim()
    });
    if (saveData()) showToast('Текст сохранён в читалке', 'success');
    e.target.reset();
});

function exportData() {
    const payload = {
        app: 'vocabmaster',
        dataVersion: DATA_VERSION,
        exportedAt: new Date().toISOString(),
        words,
        articles,
        irregularVerbs,
        userWords,
        userSets,
        daily: readStored('vm_daily'),
        levelHistory: readStored('vm_level_history'),
        userLevel: readStored('vm_user_level')
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `fluentmaster_backup_${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    try { localStorage.setItem('vm_last_backup', new Date().toISOString()); } catch (e) { /* ignore */ }
    updateBackupInfo();
    showToast('Бэкап скачан', 'success');
}

// ---------- Полный сброс прогресса (двойное подтверждение) ----------
const PROGRESS_KEYS = ['vm_words_delta', 'vm_words', 'vm_dialogs', 'vm_dialog_stats', 'vm_level_history', 'vm_achv', 'vm_grammar', 'vm_ielts'];

function wipeProgress() {
    // слова базы: заново из стартовой базы; добавленные в базу вручную: только содержимое, без прогресса
    const bare = w => normalizeWord({ id: w.id, word: w.word, transcription: w.transcription, translation: w.translation, level: w.level, category: w.category, examples: w.examples, family: w.family });
    words = words.map(w => {
        const base = starterWordsById.get(w.id);
        return base ? clone(base) : bare(w);
    });
    userWords = userWords.map(w => ({ ...normalizeUserWord({ id: w.id, word: w.word, transcription: w.transcription, translation: w.translation, level: w.level, category: w.category, examples: w.examples, family: w.family }) }));
    irregularVerbs.forEach(v => { v.status = 0; });
    PROGRESS_KEYS.forEach(k => { try { localStorage.removeItem(k); } catch (e) { /* ignore */ } });
    if (window.Daily) Daily.resetProgress();
    return saveData();
}

function openResetDialog() {
    let box = document.getElementById('reset-modal');
    if (box) box.remove();
    box = document.createElement('div');
    box.id = 'reset-modal';
    box.className = 'modal';
    document.body.appendChild(box);
    const close = () => box.remove();
    const warn = `<div class="reset-warning">⚠️ Внимание! Если вы подтвердите, <b>весь ваш прогресс по словам, диалогам и частям речи будет обнулён</b>: статусы слов, повторения, трудные слова, неправильные глаголы, пройденные диалоги и сердечки, результаты по грамматике, серия дней, награды и статистика (и в облаке, если вы вошли в аккаунт, на всех устройствах). Вернуть его будет нельзя.<br><small>Останутся: ваши свои слова и наборы, тексты, настройки, выбранный уровень и цель дня.</small></div>`;

    const step1 = () => {
        box.innerHTML = `<div class="modal-content" style="max-width: 460px;">
            <h3>🗑 Сбросить весь прогресс?</h3>${warn}
            <p class="hint">Совет: сначала скачайте резервную копию (⚙️ Настройки → «Резервная копия» → «Скачать полную базу»).</p>
            <div class="reset-actions">
                <button class="btn-secondary" data-reset="cancel">Отмена</button>
                <button class="btn-danger" data-reset="next">Продолжить (шаг 1 из 2)</button>
            </div></div>`;
    };
    const step2 = () => {
        box.innerHTML = `<div class="modal-content" style="max-width: 460px;">
            <h3>Последнее подтверждение (шаг 2 из 2)</h3>${warn}
            <label class="checkbox-label"><input type="checkbox" id="reset-agree"> Я понимаю, что весь прогресс будет обнулён безвозвратно</label>
            <div class="reset-actions">
                <button class="btn-secondary" data-reset="cancel">Нет, оставить как есть</button>
                <button class="btn-danger" data-reset="do" id="reset-do" disabled>Да, сбросить всё</button>
            </div></div>`;
        const cb = box.querySelector('#reset-agree');
        const btn = box.querySelector('#reset-do');
        cb.addEventListener('change', () => { btn.disabled = !cb.checked; });
    };
    box.addEventListener('click', e => {
        const act = e.target.closest('[data-reset]');
        if (e.target === box) { close(); return; }
        if (!act) return;
        if (act.dataset.reset === 'cancel') close();
        else if (act.dataset.reset === 'next') step2();
        else if (act.dataset.reset === 'do') {
            const ok = box.querySelector('#reset-agree');
            if (!ok || !ok.checked) return;
            if (wipeProgress()) {
                showToast('Прогресс сброшен', 'success');
                // если вошли в аккаунт, сброс отправляется и в облако, чтобы прогресс не вернулся с другого устройства
                const cloud = window.Account && Account.signedIn() ? Account.afterReset() : Promise.resolve();
                Promise.resolve(cloud).finally(() => { close(); setTimeout(() => location.reload(), 400); });
            } else close();
        }
    });
    step1();
    if (typeof closeSettings === 'function') closeSettings();
}

function importData(event) {
    const input = event.target;
    const file = input.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            const parsed = JSON.parse(e.target.result);
            if (!parsed || typeof parsed !== 'object') throw new Error('Неверный формат файла');

            const newWords = Array.isArray(parsed.words) ? normalizeList(parsed.words, normalizeWord) : null;
            const newArticles = Array.isArray(parsed.articles) ? normalizeList(parsed.articles, normalizeArticle) : null;
            const newVerbs = Array.isArray(parsed.irregularVerbs) ? normalizeList(parsed.irregularVerbs, normalizeVerb) : null;

            if (!newWords && !newArticles && !newVerbs) throw new Error('В файле нет данных FluentMaster');

            const summary = [
                newWords ? `слов: ${newWords.length}` : null,
                newArticles ? `текстов: ${newArticles.length}` : null,
                newVerbs ? `глаголов: ${newVerbs.length}` : null
            ].filter(Boolean).join(', ');

            if (!confirm(`Загрузить базу из файла?\n\nВ файле: ${summary}.\n\nТекущие данные в этом браузере будут заменены. Если не уверены, нажмите «Отмена» и сначала скачайте текущую базу.`)) {
                return;
            }

            if (newWords) words = newWords;
            if (newArticles) articles = newArticles;
            if (newVerbs) irregularVerbs = newVerbs;
            if (Array.isArray(parsed.userWords)) userWords = normalizeList(parsed.userWords, normalizeUserWord);
            if (Array.isArray(parsed.userSets)) userSets = normalizeList(parsed.userSets, normalizeUserSet);
            try {
                if (parsed.daily && typeof parsed.daily === 'object') localStorage.setItem('vm_daily', JSON.stringify(parsed.daily));
                if (Array.isArray(parsed.levelHistory)) localStorage.setItem('vm_level_history', JSON.stringify(parsed.levelHistory));
                if (parsed.userLevel && typeof parsed.userLevel === 'object') localStorage.setItem('vm_user_level', JSON.stringify(parsed.userLevel));
            } catch (e) { /* ignore */ }

            if (saveData()) showToast('База загружена', 'success');
            renderDictionary(true);
            renderVerbsList();
            renderArticlesList();
            renderStats();
            updateDeckBadges();
        } catch (err) {
            const reason = err instanceof SyntaxError ? 'файл не является корректным JSON' : err.message;
            showToast(`Не удалось загрузить: ${reason}`, 'error');
        } finally {
            input.value = '';
        }
    };
    reader.readAsText(file);
}

// ==========================================
// ДОЗАГРУЗКА СЛОВ И ТЕКСТОВ (БЕЗ ПОТЕРИ ПРОГРЕССА)
// ==========================================
function openPasteJsonModal() {
    document.getElementById('paste-json-textarea').value = '';
    document.getElementById('paste-json-modal').classList.remove('hidden');
}

function closePasteJsonModal() {
    document.getElementById('paste-json-modal').classList.add('hidden');
}

function processAppendPayload(rawText) {
    const parsed = JSON.parse(rawText);
    const rawWords = Array.isArray(parsed) ? parsed : (Array.isArray(parsed?.words) ? parsed.words : []);
    const rawArticles = (!Array.isArray(parsed) && Array.isArray(parsed?.articles)) ? parsed.articles : [];

    const incomingWords = normalizeList(rawWords, normalizeWord);
    const incomingArticles = normalizeList(rawArticles, normalizeArticle);

    if (incomingWords.length === 0 && incomingArticles.length === 0) {
        throw new Error('В JSON не найдено ни одного корректного слова или текста');
    }

    const existingWordsSet = new Set(words.map(w => w.word.toLowerCase()));
    const existingArticlesSet = new Set(articles.map(a => a.title.toLowerCase()));

    let addedWords = 0;
    let skippedWords = 0;

    incomingWords.forEach(w => {
        const key = w.word.toLowerCase();
        if (existingWordsSet.has(key)) {
            skippedWords++;
        } else {
            existingWordsSet.add(key);
            words.unshift(w);
            addedWords++;
        }
    });

    let addedArticles = 0;
    incomingArticles.forEach(a => {
        const key = a.title.toLowerCase();
        if (!existingArticlesSet.has(key)) {
            existingArticlesSet.add(key);
            articles.unshift(a);
            addedArticles++;
        }
    });

    saveData();
    renderDictionary(true);
    renderArticlesList();
    renderStats();
    updateDeckBadges();

    const parts = [];
    if (addedWords > 0) parts.push(`добавлено слов: ${addedWords}`);
    if (skippedWords > 0) parts.push(`пропущено дубликатов: ${skippedWords}`);
    if (addedArticles > 0) parts.push(`добавлено текстов: ${addedArticles}`);

    showToast(parts.length ? `Готово! ${parts.join(', ')}.` : 'Новых слов не найдено (все уже есть в базе).', 'success');
}

function appendDataFromFile(event) {
    const input = event.target;
    const file = input.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
        try {
            processAppendPayload(e.target.result);
        } catch (err) {
            const reason = err instanceof SyntaxError ? 'файл не является корректным JSON' : err.message;
            showToast(`Ошибка дозагрузки: ${reason}`, 'error');
        } finally {
            input.value = '';
        }
    };
    reader.readAsText(file);
}

function appendDataFromText() {
    const raw = document.getElementById('paste-json-textarea').value.trim();
    if (!raw) {
        showToast('Вставьте JSON-код в текстовое поле.', 'error');
        return;
    }
    try {
        processAppendPayload(raw);
        closePasteJsonModal();
    } catch (err) {
        const reason = err instanceof SyntaxError ? 'ошибка в синтаксисе JSON (проверьте скобки и кавычки)' : err.message;
        showToast(`Ошибка: ${reason}`, 'error');
    }
}

// ==========================================
// 9. СТАТИСТИКА И ПРОГРЕСС
// ==========================================
function renderStats() {
    const counts = { 0: 0, 1: 0, 2: 0, 3: 0 };
    words.forEach(w => { counts[w.status]++; });
    const learnedVerbs = irregularVerbs.filter(v => v.status === 1).length;

    document.getElementById('stats-overview').innerHTML = `
        <div class="stat-box"><div class="stat-num" style="color: var(--status-0);">${counts[0]}</div><div>🔴 Незнакомо</div></div>
        <div class="stat-box"><div class="stat-num" style="color: var(--status-1);">${counts[1]}</div><div>🟡 Знакомо</div></div>
        <div class="stat-box"><div class="stat-num" style="color: var(--status-2);">${counts[2]}</div><div>🔵 Хорошо знаю</div></div>
        <div class="stat-box"><div class="stat-num" style="color: var(--status-3);">${counts[3]}</div><div>🟢 Выучил слов</div></div>
        <div class="stat-box"><div class="stat-num" style="color: var(--primary);">${learnedVerbs} / ${irregularVerbs.length}</div><div>⚡ Непр. глаголов</div></div>
    `;

    const levelsContainer = document.getElementById('stats-levels');
    levelsContainer.innerHTML = '';

    LEVELS.forEach(lvl => {
        const lvlWords = words.filter(w => w.level === lvl);
        const total = lvlWords.length;
        if (total === 0) return;

        const pct = s => (lvlWords.filter(w => w.status === s).length / total) * 100;

        levelsContainer.innerHTML += `
            <div class="level-bar-card">
                <div style="display:flex; justify-content:space-between;">
                    <strong>Уровень ${lvl}</strong>
                    <span>Всего слов: ${total}</span>
                </div>
                <div class="progress-track">
                    <div style="width:${pct(3)}%; background: var(--status-3);"></div>
                    <div style="width:${pct(2)}%; background: var(--status-2);"></div>
                    <div style="width:${pct(1)}%; background: var(--status-1);"></div>
                    <div style="width:${pct(0)}%; background: var(--status-0);"></div>
                </div>
            </div>
        `;
    });
    if (typeof renderProgressExtra === 'function') renderProgressExtra();
}

// ==========================================
// 10. ЗАПУСК
// ==========================================
initSettings();
initData();
document.getElementById('accent-select').value = settings.accent;
document.getElementById('app-version').textContent = `FluentMaster v3 · версия базы ${DATA_VERSION}`;
loadVoices();
renderDictionary(true);
updateDeckBadges();

// ==========================================
// 11. PWA: офлайн-режим и защита хранилища
// ==========================================
if (navigator.storage && navigator.storage.persist) {
    navigator.storage.persist().catch(() => { /* ignore */ });
}

if ('serviceWorker' in navigator && location.protocol !== 'file:') {
    navigator.serviceWorker.register('sw.js').then(reg => {
        reg.addEventListener('updatefound', () => {
            const worker = reg.installing;
            if (!worker) return;
            worker.addEventListener('statechange', () => {
                if (worker.state === 'installed' && navigator.serviceWorker.controller) showUpdateBar();
            });
        });
        // раз в час и при возвращении в приложение проверяем, не вышла ли новая версия
        const check = () => { try { reg.update(); } catch (e) { /* ignore */ } };
        setInterval(check, 60 * 60 * 1000);
        document.addEventListener('visibilitychange', () => { if (!document.hidden) check(); });
    }).catch(err => console.warn('Service worker не зарегистрирован:', err));
}

// Плашка «вышла новая версия»: по кнопке страница перезагружается и подхватывает свежие файлы
function showUpdateBar() {
    if (document.getElementById('update-bar')) return;
    const bar = document.createElement('div');
    bar.id = 'update-bar';
    bar.className = 'relogin-bar';
    bar.setAttribute('role', 'status');
    bar.innerHTML = `<span class="relogin-ico">✨</span>
        <span class="relogin-text"><b>Вышла новая версия</b><small>Прогресс сохранён. Обновите, чтобы получить изменения.</small></span>
        <span class="relogin-actions">
            <button class="relogin-btn" data-update="go">Обновить</button>
            <button class="relogin-close" data-update="later" aria-label="Позже">✕</button>
        </span>`;
    bar.addEventListener('click', e => {
        const a = e.target.closest('[data-update]');
        if (!a) return;
        if (a.dataset.update === 'go') location.reload(); else bar.remove();
    });
    const header = document.querySelector('.app-header');
    if (header && header.parentNode) header.parentNode.insertBefore(bar, header.nextSibling);
    else document.body.prepend(bar);
}

// Установка приложения: Chrome, Edge и Android дают системное окно, iPhone только через «Поделиться»
(function initInstall() {
    const btn = document.getElementById('install-app-btn');
    const iosHint = document.getElementById('install-ios-hint');
    if (!btn) return;
    const standalone = window.matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
    if (standalone) return;
    let deferred = null;
    window.addEventListener('beforeinstallprompt', e => {
        e.preventDefault();
        deferred = e;
        btn.classList.remove('hidden');
    });
    window.addEventListener('appinstalled', () => {
        deferred = null;
        btn.classList.add('hidden');
        if (iosHint) iosHint.classList.add('hidden');
        showToast('Приложение установлено', 'success');
    });
    btn.addEventListener('click', async () => {
        if (!deferred) return;
        deferred.prompt();
        try { await deferred.userChoice; } catch (e) { /* ignore */ }
        deferred = null;
        btn.classList.add('hidden');
    });
    const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
    if (isIos && iosHint) iosHint.classList.remove('hidden');
})();