// placement.js — выбор уровня и стартовый тест (VocabMaster)
// Подключается после app.js: использует его глобальные words, LEVELS, shuffle, esc, normText,
// readStored, showToast, renderDictionary, closeSettings.
//
// localStorage: vm_user_level = { level: 'A1'..'C2', plus: bool, confirmed: bool, at: мс }
(function () {
    'use strict';

    const KEY = 'vm_user_level';
    const PLACEMENT_LEVELS = [
        { code: 'A1', name: 'Beginner' },
        { code: 'A2', name: 'Elementary' },
        { code: 'B1', name: 'Intermediate' },
        { code: 'B2', name: 'Upper-intermediate' },
        { code: 'C1', name: 'Advanced' },
        { code: 'C2', name: 'Proficiency' }
    ];
    const NAMES = Object.fromEntries(PLACEMENT_LEVELS.map(l => [l.code, l.name]));
    const HISTORY_KEY = 'vm_level_history';

    // ---------- экзамен на следующий уровень (Этап 6): вся настройка здесь ----------
    // Уровни, на которые экзамен можно сдавать (экзамен C1→C2 открыт).
    const READY_LEVELS = new Set(['A1', 'A2', 'B1', 'B2', 'C1', 'C2']);
    // Доля слов уровня со статусом «Хорошо знаю» и выше, после которой приложение предлагает экзамен.
    const EXAM_UNLOCK_RATIO = 0.8;
    // Порог сдачи экзамена: 80% верных ответов (окончательно).
    const LEVEL_UP_THRESHOLD = 0.8;
    // Состав экзамена: число вопросов по категориям (если слов категории на уровне не хватает,
    // недостающее добирается из других категорий) и доля вопросов «знаю / не знаю» с проверкой значения.
    const EXAM_CFG = {
        counts: { noun: 14, verb: 11, adj: 10, adv: 5, collocation: 5, idiom: 5 },
        selfShare: 0.5
    };

    const TEST_SIZE = 12;          // слов в тесте «Я знаю свой уровень»
    const PASS_RATIO = 0.8;        // 80% и выше: уровень подтверждён
    const AD_PER_LEVEL = 3;        // вопросов на уровень в адаптивном тесте
    const AD_MAX_EXTRA = 8;        // дополнительных вопросов на спорном уровне
    const AD_MAX_TOTAL = 20;       // всего вопросов в адаптивном тесте
    const TEST_CATS = new Set(['noun', 'verb', 'adj', 'adv']);

    // ---------- хранение ----------
    // zero: true — пользователь начинает совсем с нуля (ниже A1 уровня нет, поэтому это A1 с пометкой)
    function getUserLevel() {
        const v = readStored(KEY);
        if (v && typeof v === 'object' && NAMES[v.level]) {
            return { level: v.level, plus: Boolean(v.plus), confirmed: Boolean(v.confirmed), zero: Boolean(v.zero) };
        }
        return null;
    }

    function saveUserLevel(level, plus, confirmed, historyType, zero) {
        if (historyType) {
            const prev = getUserLevel();
            addHistory({ type: historyType, from: prev ? prev.level : null, to: level, plus: Boolean(plus) });
        }
        try {
            const v = { level, plus: Boolean(plus), confirmed: Boolean(confirmed), at: Date.now() };
            if (zero && level === 'A1') v.zero = true;
            localStorage.setItem(KEY, JSON.stringify(v));
        } catch (e) { /* ignore */ }
    }
    // начало с нуля: A1 без теста (сдавать нечего — тест A1 человек с нулевым уровнем не пройдёт)
    function startFromZero() {
        saveUserLevel('A1', false, false, 'placement', true);
        activeMode = ''; T = null; A = null;
        finishFlow('Начинаем с самых простых слов (A1). Уровень можно поменять в настройках ⚙️.');
    }

    function readHistory() {
        const h = readStored(HISTORY_KEY);
        return Array.isArray(h) ? h : [];
    }

    function addHistory(entry) {
        const h = readHistory();
        h.push(Object.assign({ at: Date.now() }, entry));
        try { localStorage.setItem(HISTORY_KEY, JSON.stringify(h.slice(-100))); } catch (e) { /* ignore */ }
    }
    window.getLevelHistory = readHistory;

    function levelLabel(level, plus) {
        return `${level}${plus ? '+' : ''} — ${NAMES[level]}`;
    }

    function applyUserLevel() {
        const info = getUserLevel();
        if (!info) return;
        const fl = document.getElementById('filter-level');
        if (fl) fl.value = info.level;
        const pl = document.getElementById('practice-level');
        if (pl && pl.value !== 'all') pl.value = 'user';   // пул тренировки следует за уровнем пользователя
        if (typeof renderDictionary === 'function') renderDictionary(true);
        if (typeof updateDeckBadges === 'function') updateDeckBadges();
        refreshLevelSettings();
    }

    // ---------- слова и вопросы ----------
    function catGroup(c) {
        const s = String(c || '').toLowerCase();
        if (s === 'adjective') return 'adj';
        if (s === 'adverb') return 'adv';
        return s;
    }

    function isTestable(w) {
        return TEST_CATS.has(catGroup(w.category)) &&
            !/\s/.test(w.word) &&
            typeof w.translation === 'string' && w.translation.trim().length > 0 && w.translation.length <= 70;
    }

    // Берёт n слов уровня без повторов слов в одном тесте; выученные (статус 3) исключены,
    // а если слов не хватает, добираем выученными.
    function pickWords(level, used, n) {
        const take = (allowLearned) => {
            const pool = shuffle(words.filter(w => w.level === level && isTestable(w) && (allowLearned || w.status < 3)));
            const out = [];
            for (const w of pool) {
                const k = w.word.toLowerCase();
                if (used.has(k)) continue;
                used.add(k);
                out.push(w);
                if (out.length === n) break;
            }
            return out;
        };
        const first = take(false);
        return first.length >= n ? first : first.concat(take(true).slice(0, n - first.length));
    }

    function hasTranslation(w) {
        return typeof w.translation === 'string' && w.translation.trim().length > 0 && w.translation.length <= 70;
    }

    function firstToken(s) {
        return normText(s).split(/[\s,;]+/)[0];
    }

    // 4 варианта значения: один верный и 3 неверных (той же части речи, уровень ±1)
    function makeOptions(w, loose) {
        const wi = LEVELS.indexOf(w.level);
        const g = catGroup(w.category);
        const cands = shuffle(words.filter(x =>
            x.id !== w.id &&
            x.word.toLowerCase() !== w.word.toLowerCase() &&
            (loose ? hasTranslation(x) : isTestable(x)) &&
            Math.abs(LEVELS.indexOf(x.level) - wi) <= 1));
        const ordered = cands.filter(x => catGroup(x.category) === g).concat(cands.filter(x => catGroup(x.category) !== g));
        const usedTr = new Set([normText(w.translation)]);
        const usedFirst = new Set([firstToken(w.translation)]);
        const options = [{ text: w.translation, correct: true }];
        for (const x of ordered) {
            const k = normText(x.translation);
            const f = firstToken(x.translation);
            if (usedTr.has(k) || usedFirst.has(f)) continue;
            usedTr.add(k);
            usedFirst.add(f);
            options.push({ text: x.translation, correct: false });
            if (options.length === 4) break;
        }
        return shuffle(options);
    }

    // ---------- оверлей ----------
    let overlay = null;
    let cardEl = null;
    let runToken = 0;          // сбрасывает отложенные переходы при смене экрана
    let T = null;              // состояние теста «знаю свой уровень»
    let A = null;              // состояние адаптивного теста
    let currentOptions = [];
    let locked = false;
    let activeMode = '';       // 'known' | 'adaptive' | ''

    function ensureOverlay() {
        if (overlay) return;
        overlay = document.createElement('div');
        overlay.id = 'placement-overlay';
        overlay.className = 'placement-overlay hidden';
        overlay.innerHTML = '<div class="placement-card" id="placement-card"></div><button class="placement-close" data-close-overlay title="Закрыть" aria-label="Закрыть">✕</button>';
        document.body.appendChild(overlay);
        cardEl = overlay.querySelector('#placement-card');
        cardEl.addEventListener('click', onCardClick);
        overlay.querySelector('[data-close-overlay]').addEventListener('click', () => {
            if (activeMode === 'time') { finishTime(10); return; }
            if (getUserLevel() || (T && T.exam)) { activeMode = ''; T = null; A = null; hideOverlay(); }
            else skipPlacement();
        });
    }

    function show(html) {
        ensureOverlay();
        runToken++;
        locked = false;
        overlay.classList.remove('hidden');
        document.body.classList.add('placement-open');
        cardEl.innerHTML = html;
        overlay.scrollTop = 0;
    }

    function hideOverlay() {
        runToken++;
        if (overlay) overlay.classList.add('hidden');
        document.body.classList.remove('placement-open');
    }

    // Пропуск выбора уровня: запоминаем, чтобы окно не появлялось при каждом запуске (вернуться можно из настроек)
    function skipPlacement() {
        try { localStorage.setItem('vm_level_skipped', '1'); } catch (e) { /* ignore */ }
        activeMode = ''; T = null; A = null;
        hideOverlay();
        refreshLevelSettings();
        if (typeof updateDeckBadges === 'function') updateDeckBadges();
        if (!maybeAskTime()) afterFlow();
    }

    function finishFlow(message) {
        hideOverlay();
        applyUserLevel();
        if (message) showToast(message, 'success');
        if (!maybeAskTime()) afterFlow();
    }

    // первый запуск: уровень ещё не выбран и выбор не пропускали. После него — гайд (guide.js):
    // «с нуля» — сразу, остальным новичкам — предложение. Давних пользователей предложением не трогаем.
    const firstRun = !getUserLevel() && localStorage.getItem('vm_level_skipped') !== '1';
    function afterFlow() {
        if (window.Guide) Guide.maybeStart(firstRun);
    }

    // ---------- сколько минут в день: спрашиваем один раз ----------
    function maybeAskTime() {
        if (!window.Daily || Daily.isChosen()) return false;
        activeMode = 'time'; T = null; A = null;
        screenTime();
        return true;
    }

    function screenTime() {
        const P = Daily.PLANS;
        show(`
            <h2>Сколько времени в день вы готовы заниматься?</h2>
            <p class="placement-muted">От этого зависят цель дня (сколько новых слов выучить) и размер «Большой тренировки». Потом можно поменять в настройках ⚙️.</p>
            <div class="placement-levels">
                ${Daily.MINUTES.map(m => `
                    <button class="placement-level-btn" data-act="time" data-min="${m}">
                        <b>${m} мин</b><span>цель: ${P[m].goal} ${Daily.pluralWords(P[m].goal)} в день</span>
                    </button>`).join('')}
            </div>
            <button class="placement-link" data-act="timeskip">Пока не решил (10 минут)</button>
        `);
    }

    function finishTime(min) {
        Daily.setMinutes(min);
        activeMode = '';
        hideOverlay();
        showToast(`Цель дня: ${Daily.PLANS[min].goal} новых слов (${min} минут в день)`, 'success');
        afterFlow();
    }

    // ---------- экран выбора уровня ----------
    function screenSelect() {
        const hasLevel = Boolean(getUserLevel());
        show(`
            <h2>Выберите ваш уровень английского</h2>
            <p class="placement-muted">Слова и тренировки будут подстроены под него. Уровень можно поменять в настройках ⚙️.</p>
            <button class="placement-level-btn placement-zero" data-act="zero">
                <b>🌱 Совсем с нуля</b><span>Почти не знаю английский. Без теста, начнём с самых простых слов</span>
            </button>
            <div class="placement-levels">
                ${PLACEMENT_LEVELS.map(l => `
                    <button class="placement-level-btn" data-act="pick" data-level="${l.code}">
                        <b>${l.code}</b><span>${esc(l.name)}</span>
                    </button>`).join('')}
            </div>
            <p class="placement-muted" style="margin-top: 14px;">После выбора — короткий тест из 12 слов, чтобы подтвердить уровень.</p>
            <button class="btn-secondary placement-wide" data-act="unknown">🤔 Не знаю свой уровень</button>
            ${hasLevel ? '<button class="placement-link" data-act="cancel">Отмена</button>' : '<button class="placement-link" data-act="skip">Пропустить, посмотрю приложение</button>'}
        `);
    }

    // ---------- тест «Я знаю свой уровень» ----------
    function startKnownTest(level, ctx) {
        const used = new Set();
        const ws = pickWords(level, used, TEST_SIZE);
        if (ws.length < 4) {
            showToast('В словаре слишком мало слов этого уровня для теста.', 'error');
            screenSelect();
            return;
        }
        const half = Math.floor(ws.length / 2);
        const types = shuffle(ws.map((_, i) => (i < half ? 'self' : 'choice')));
        T = { level, ctx, items: ws.map((w, i) => ({ w, type: types[i] })), i: 0, correct: 0 };
        renderKnownQuestion();
    }

    function headerHtml(left) {
        return `<div class="placement-head"><span class="badge">${left}</span><button class="placement-link" data-act="abort">✕ Прервать</button></div>`;
    }

    function wordBlock(w) {
        const cat = { noun: 'Noun', verb: 'Verb', adj: 'Adjective', adv: 'Adverb', collocation: 'Collocation', idiom: 'Idiom' }[catGroup(w.category)] || '';
        return `
            <h2 class="placement-word">${esc(w.word)}</h2>
            <p class="transcription">${esc(w.transcription)}</p>
            <div class="badges" style="justify-content:center;"><span class="badge cat">${esc(cat)}</span>
            <button class="speak-btn" data-speak="${esc(w.word)}" title="Прослушать">🔊</button></div>`;
    }

    function optionsHtml(options) {
        currentOptions = options;
        return `<div class="quiz-options">${options.map((o, i) =>
            `<button class="quiz-opt-btn" data-act="opt" data-i="${i}">${esc(o.text)}</button>`).join('')}</div>`;
    }

    function renderKnownQuestion() {
        const it = T.items[T.i];
        const w = it.w;
        const head = headerHtml((T.exam ? `Экзамен ${T.level} → ${T.to} · ` : '') + `Вопрос ${T.i + 1} из ${T.items.length}`);
        if (it.type === 'self' && !it.confirmedKnow) {
            show(`
                ${head}
                <p class="placement-muted">Вы знаете это слово?</p>
                ${wordBlock(w)}
                <div class="placement-row">
                    <button class="btn-secondary" data-act="dontknow" style="border-color: var(--status-0); color: var(--status-0);">❌ Не знаю</button>
                    <button class="btn-primary" data-act="know" style="background: var(--status-3);">✅ Знаю</button>
                </div>
            `);
            return;
        }
        show(`
            ${head}
            <p class="placement-muted">${it.type === 'self' ? 'Подтвердите: выберите значение слова' : 'Выберите значение слова'}</p>
            ${wordBlock(w)}
            ${optionsHtml(makeOptions(w, T.exam))}
        `);
    }

    function answerKnown(correct) {
        if (correct) T.correct++;
        T.i++;
        if (T.i >= T.items.length) { if (T.exam) finishExam(); else finishKnown(); }
        else renderKnownQuestion();
    }

    function finishKnown() {
        const total = T.items.length;
        const ratio = T.correct / total;
        const need = Math.ceil(PASS_RATIO * total);
        if (ratio >= PASS_RATIO) {
            const prev = getUserLevel();
            const keepPlus = T.ctx === 'confirm' && prev && prev.level === T.level ? prev.plus : false;
            saveUserLevel(T.level, keepPlus, true, 'placement');
            if (window.Sound) Sound.play('done');
            show(`
                <h2>🎉 Поздравляем!</h2>
                <p class="placement-big">${T.correct} из ${total}</p>
                <p>Уровень <b>${esc(levelLabel(T.level, keepPlus))}</b> подтверждён. Слова и тренировки подстроены под него.</p>
                <button class="btn-primary placement-wide" data-act="done">Начать учиться</button>
            `);
            return;
        }
        // A1 — самый первый уровень: не пройти его тест значит «начинаем с начала», а не «выберите другой уровень»
        if (T.level === 'A1') {
            show(`
                <h2>Результат: ${T.correct} из ${total}</h2>
                <p>Ничего страшного: A1 — это и есть начало. Приложение подберёт самые простые слова, и вы будете учить их по шагам.</p>
                <button class="btn-primary placement-wide" data-act="zero">🌱 Начать с самого начала</button>
                <button class="btn-secondary placement-wide" data-act="pick" data-level="A1">🔁 Пройти тест A1 ещё раз</button>
            `);
            return;
        }
        show(`
            <h2>Результат: ${T.correct} из ${total}</h2>
            <p>Этого недостаточно, чтобы подтвердить уровень <b>${esc(T.level)}</b> (нужно ${need} из ${total}, то есть 80%). Попробуйте другой уровень или пройдите тест «Не знаю свой уровень».</p>
            <button class="btn-primary placement-wide" data-act="select">Выбрать другой уровень</button>
            <button class="btn-secondary placement-wide" data-act="unknown">🤔 Не знаю свой уровень</button>
            ${T.ctx === 'confirm' ? '<button class="placement-link" data-act="keep">Оставить результат теста</button>' : ''}
        `);
    }

    // ---------- адаптивный тест «Не знаю свой уровень» ----------
    function startAdaptive() {
        A = { li: 0, n: 0, k: 0, extra: 0, total: 0, totalCorrect: 0, used: new Set(), note: '', current: null };
        nextAdaptive();
    }

    function nextAdaptive() {
        const limit = AD_PER_LEVEL + A.extra;
        if (A.n >= limit) return decideAdaptive(false);
        const level = PLACEMENT_LEVELS[A.li].code;
        const ws = pickWords(level, A.used, 1);
        if (ws.length === 0) return decideAdaptive(true);
        A.current = ws[0];
        show(`
            ${headerHtml(`Вопрос ${A.total + 1}`)}
            <p class="placement-muted">${A.note ? esc(A.note) + '<br>' : ''}Выберите значение слова</p>
            ${wordBlock(A.current)}
            ${optionsHtml(makeOptions(A.current))}
        `);
        A.note = '';
    }

    function answerAdaptive(correct) {
        A.n++;
        A.total++;
        if (correct) { A.k++; A.totalCorrect++; }
        nextAdaptive();
    }

    function decideAdaptive(noWords) {
        const li = A.li;
        const prev = li > 0 ? PLACEMENT_LEVELS[li - 1].code : 'A1';

        if (noWords) return finishAdaptive({ level: prev, plus: false });

        let verdict;   // 'pass' | 'fail' | 'unclear' | 'intermediate'
        if (A.extra === 0) {
            verdict = A.k >= 2 ? 'pass' : (A.k === 0 ? 'fail' : 'unclear');
        } else {
            const r = A.k / A.n;
            verdict = r >= 0.6 ? 'pass' : (r <= 0.34 ? 'fail' : 'intermediate');
        }

        if (verdict === 'pass') {
            if (li === PLACEMENT_LEVELS.length - 1) return finishAdaptive({ level: PLACEMENT_LEVELS[li].code, plus: false });
            A.li++; A.n = 0; A.k = 0; A.extra = 0;
            return nextAdaptive();
        }
        if (verdict === 'unclear') {
            const extra = Math.min(AD_MAX_EXTRA, AD_MAX_TOTAL - A.total);
            if (extra > 0) {
                A.extra = extra;
                A.note = 'Результат на этом уровне неоднозначный, зададим ещё несколько вопросов.';
                return nextAdaptive();
            }
            verdict = 'intermediate';
        }
        if (verdict === 'fail') return finishAdaptive({ level: prev, plus: false });
        // intermediate: хорошо знает предыдущий уровень и частично текущий; для A1 результат Beginner
        if (li === 0) return finishAdaptive({ level: 'A1', plus: false });
        return finishAdaptive({ level: prev, plus: true });
    }

    function finishAdaptive(res) {
        // не прошёл даже первую ступень (A1): это старт с нуля, тест-подтверждение такой человек не пройдёт — не предлагаем его
        if (A.li === 0) {
            saveUserLevel('A1', false, false, 'placement', true);
            show(`
                <h2>Начнём с самого начала 🌱</h2>
                <p class="placement-muted">Верных ответов: ${A.totalCorrect} из ${A.total}.</p>
                <p>Это нормально. Приложение подберёт самые простые слова уровня A1, и вы будете учить их по шагам.</p>
                <button class="btn-primary placement-wide" data-act="done">Начать учиться</button>
            `);
            return;
        }
        saveUserLevel(res.level, res.plus, false, 'placement');
        A.result = res;
        const idx = PLACEMENT_LEVELS.findIndex(l => l.code === res.level);
        const next = PLACEMENT_LEVELS[idx + 1];
        const between = res.plus && next ? `<p class="placement-muted">Это между ${res.level} и ${next.code}: вы уверенно знаете ${res.level} и часть ${next.code}.</p>` : '';
        show(`
            <h2>Ваш уровень: ${esc(res.level)}${res.plus ? '+' : ''}</h2>
            <p class="placement-big">${esc(NAMES[res.level])}${res.plus ? '+' : ''}</p>
            ${between}
            <p class="placement-muted">Верных ответов: ${A.totalCorrect} из ${A.total}.</p>
            <p>Хотите подтвердить уровень тестом из 12 слов? Можно пропустить.</p>
            <button class="btn-primary placement-wide" data-act="confirm">✅ Подтвердить уровень</button>
            <button class="btn-secondary placement-wide" data-act="done">Пропустить и начать</button>
        `);
    }

    // ---------- обработка кликов ----------
    function onCardClick(e) {
        const btn = e.target.closest('[data-act]');
        if (!btn) return;
        const act = btn.dataset.act;

        if (act === 'opt') {
            if (locked) return;
            locked = true;
            const chosen = currentOptions[Number(btn.dataset.i)];
            const correct = Boolean(chosen && chosen.correct);
            cardEl.querySelectorAll('.quiz-opt-btn').forEach((b, i) => {
                b.disabled = true;
                if (currentOptions[i] && currentOptions[i].correct) b.classList.add('correct');
            });
            if (!correct) btn.classList.add('wrong');
            if (window.Sound) Sound.feedback(correct ? 'correct' : 'wrong', cardEl);
            const token = runToken;
            setTimeout(() => {
                if (token !== runToken) return;
                if ((activeMode === 'known' || activeMode === 'exam') && T) answerKnown(correct);
                else if (activeMode === 'adaptive' && A) answerAdaptive(correct);
            }, correct ? 700 : 1500);
            return;
        }
        if (act === 'know') { T.items[T.i].confirmedKnow = true; renderKnownQuestion(); return; }
        if (act === 'dontknow') { answerKnown(false); return; }
        if (act === 'pick') { activeMode = 'known'; A = null; startKnownTest(btn.dataset.level, 'select'); return; }
        if (act === 'zero') { startFromZero(); return; }
        if (act === 'unknown') { activeMode = 'adaptive'; T = null; startAdaptive(); return; }
        if (act === 'abort' && T && T.exam) { activeMode = ''; T = null; hideOverlay(); return; }
        if (act === 'examgo') { startExam(); return; }
        if (act === 'examyes') { promote(T && T.exam ? T.level : ''); return; }
        if (act === 'examno' || act === 'examclose') { activeMode = ''; T = null; hideOverlay(); refreshLevelSettings(); return; }
        if (act === 'select' || act === 'abort') { activeMode = ''; T = null; A = null; screenSelect(); return; }
        if (act === 'cancel') { hideOverlay(); return; }
        if (act === 'skip') { skipPlacement(); return; }
        if (act === 'time') { finishTime(Number(btn.dataset.min)); return; }
        if (act === 'timeskip') { finishTime(10); return; }
        if (act === 'confirm') {
            activeMode = 'known';
            const res = A && A.result ? A.result : getUserLevel();
            A = null;
            startKnownTest(res.level, 'confirm');
            return;
        }
        if (act === 'keep' || act === 'done') {
            finishFlow('Уровень сохранён: ' + (getUserLevel() ? levelLabel(getUserLevel().level, getUserLevel().plus) : ''));
            return;
        }
    }

    // ---------- экзамен ----------
    function baseLevelWords(level) {
        return words.filter(w => !w.custom && w.level === level);
    }

    // Состояние экзамена для текущего уровня пользователя
    function getExamStatus() {
        const info = getUserLevel();
        if (!info) return null;
        const i = LEVELS.indexOf(info.level);
        const next = i >= 0 ? LEVELS[i + 1] : null;
        const pool = baseLevelWords(info.level);
        const known = pool.filter(w => w.status >= 2).length;
        const ratio = pool.length ? known / pool.length : 0;
        return {
            level: info.level, next, total: pool.length, known, ratio,
            ready: Boolean(next && READY_LEVELS.has(next)),
            enough: ratio >= EXAM_UNLOCK_RATIO
        };
    }
    window.getExamStatus = getExamStatus;

    // Случайная выборка по всему уровню: категории и количество берутся из EXAM_CFG
    function pickExamWords(level) {
        const groups = {};
        shuffle(baseLevelWords(level)).forEach(w => {
            const g = catGroup(w.category);
            if (!(g in EXAM_CFG.counts) || !hasTranslation(w) || !w.word) return;
            (groups[g] = groups[g] || []).push(w);
        });
        const used = new Set();
        const out = [];
        const takeFrom = (g, n) => {
            let got = 0;
            for (const w of (groups[g] || [])) {
                if (got >= n) break;
                const k = w.word.toLowerCase();
                if (used.has(k)) continue;
                used.add(k); out.push(w); got++;
            }
            return got;
        };
        let missing = 0;
        Object.keys(EXAM_CFG.counts).forEach(g => { missing += EXAM_CFG.counts[g] - takeFrom(g, EXAM_CFG.counts[g]); });
        // недостающее добираем из любых категорий конфига
        const order = Object.keys(EXAM_CFG.counts).sort((a, b) => EXAM_CFG.counts[b] - EXAM_CFG.counts[a]);
        for (let guard = 0; missing > 0 && guard < 10; guard++) {
            let progressed = false;
            for (const g of order) {
                if (missing <= 0) break;
                if (takeFrom(g, 1)) { missing--; progressed = true; }
            }
            if (!progressed) break;
        }
        return shuffle(out);
    }

    function screenExamIntro() {
        const st = getExamStatus();
        if (!st) { screenSelect(); return; }
        if (!st.ready) {
            show(`<h2>Экзамен</h2><p>Уровень ${esc(st.next || '')} ещё не готов, экзамен недоступен.</p>
                <button class="btn-secondary placement-wide" data-act="examclose">Закрыть</button>`);
            return;
        }
        const n = Object.values(EXAM_CFG.counts).reduce((a, b) => a + b, 0);
        show(`
            <h2>Экзамен: ${esc(st.level)} → ${esc(st.next)}</h2>
            <p>Случайные ${n} слов и выражений всего уровня ${esc(st.level)} (существительные, глаголы, прилагательные, наречия, словосочетания и идиомы).
            Чтобы перейти на ${esc(st.next)}, нужно ответить верно не меньше чем на ${Math.round(LEVEL_UP_THRESHOLD * 100)}%.</p>
            <p class="placement-muted">Слов уровня на «Хорошо знаю» и выше: ${st.known} из ${st.total} (${Math.round(st.ratio * 100)}%).
            Свои слова в экзамен не входят. Если не сдать, уровень не изменится.</p>
            <button class="btn-primary placement-wide" data-act="examgo">Начать экзамен</button>
            <button class="placement-link" data-act="examclose">Отмена</button>
        `);
    }

    function startExam() {
        const st = getExamStatus();
        if (!st || !st.ready) { screenExamIntro(); return; }
        const ws = pickExamWords(st.level);
        if (ws.length < 4) {
            showToast('В словаре слишком мало слов этого уровня для экзамена.', 'error');
            hideOverlay();
            return;
        }
        const half = Math.round(ws.length * EXAM_CFG.selfShare);
        const types = shuffle(ws.map((_, i) => (i < half ? 'self' : 'choice')));
        activeMode = 'exam';
        A = null;
        T = { exam: true, level: st.level, to: st.next, ctx: 'exam', items: ws.map((w, i) => ({ w, type: types[i] })), i: 0, correct: 0 };
        renderKnownQuestion();
    }

    // Единственное место, где решается, сдан ли экзамен
    function isExamPassed(correct, total) {
        return total > 0 && correct / total >= LEVEL_UP_THRESHOLD;
    }

    // Единственное место, где меняется уровень после экзамена. Предыдущий уровень остаётся в истории.
    function promote(from) {
        const info = getUserLevel();
        const i = LEVELS.indexOf(from);
        const to = i >= 0 ? LEVELS[i + 1] : null;
        if (!info || info.level !== from || !to || !READY_LEVELS.has(to)) { hideOverlay(); return; }
        saveUserLevel(to, false, true, 'exam-promote');
        if (window.Sound) Sound.play('level');
        activeMode = ''; T = null;
        finishFlow(`Новый уровень: ${levelLabel(to, false)}. Тренировки переключены на него.`);
    }

    function finishExam() {
        const total = T.items.length;
        const correct = T.correct;
        const passed = isExamPassed(correct, total);
        const pct = Math.round(correct / total * 100);
        addHistory({ type: 'exam', from: T.level, to: T.to, correct, total, passed });
        if (window.Sound) Sound.play(passed ? 'done' : 'hint');
        if (passed) {
            show(`
                <h2>🎉 Экзамен сдан!</h2>
                <p class="placement-big">${correct} из ${total} (${pct}%)</p>
                <p>Перейти на уровень <b>${esc(levelLabel(T.to, false))}</b>? Тренировки переключатся на новый уровень, а результаты ${esc(T.level)} сохранятся в истории.</p>
                <button class="btn-primary placement-wide" data-act="examyes">Перейти на ${esc(T.to)}</button>
                <button class="btn-secondary placement-wide" data-act="examno">Остаться на ${esc(T.level)}</button>
            `);
        } else {
            show(`
                <h2>Экзамен не сдан</h2>
                <p class="placement-big">${correct} из ${total} (${pct}%)</p>
                <p>Нужно не меньше ${Math.round(LEVEL_UP_THRESHOLD * 100)}%. Уровень остаётся ${esc(T.level)}, попробуйте ещё раз после повторения слов.</p>
                <button class="btn-primary placement-wide" data-act="examclose">Закрыть</button>
            `);
        }
    }

    // ---------- настройки ----------
    function refreshLevelSettings() {
        const label = document.getElementById('user-level-label');
        const sel = document.getElementById('user-level-select');
        const info = getUserLevel();
        if (label) label.textContent = info ? `${levelLabel(info.level, info.plus)}${info.confirmed ? ' ✓' : ''}` : 'не выбран';
        if (sel && info) sel.value = info.level;
        refreshExamUi();
    }

    // Напоминание о тесте уровня: пока уровень не выбран; «Позже» прячет его на 2 дня
    const REMIND_KEY = 'vm_level_remind_until';
    function refreshLevelBanner() {
        const el = document.getElementById('level-banner');
        if (!el) return;
        const until = Number(localStorage.getItem(REMIND_KEY) || 0);
        const on = !getUserLevel() && Date.now() > until;
        el.classList.toggle('hidden', !on);
        if (on) {
            el.innerHTML = `🧭 Вы ещё не выбрали уровень. Пройдите короткий тест, и слова, тренировки и диалоги подстроятся под вас. <button class="btn-primary" data-level-test>Пройти тест</button> <button class="btn-secondary" data-level-later>Позже</button>`;
        }
    }
    window.refreshLevelBanner = refreshLevelBanner;

    function refreshExamUi() {
        refreshLevelBanner();
        const st = getExamStatus();
        const info = document.getElementById('exam-settings-info');
        const btn = document.getElementById('exam-start-btn');
        const banner = document.getElementById('exam-banner');
        if (info) {
            if (!st) info.textContent = '';
            else if (!st.ready) info.textContent = `Уровень ${st.next || ''} ещё не готов`;
            else info.textContent = `Слов уровня ${st.level} на «Хорошо знаю» и выше: ${Math.round(st.ratio * 100)}%`;
        }
        if (btn) btn.classList.toggle('hidden', !st || !st.ready);
        if (banner) {
            const on = Boolean(st && st.ready && st.enough);
            banner.classList.toggle('hidden', !on);
            if (on) {
                banner.innerHTML = `🎓 Вы хорошо знаете ${Math.round(st.ratio * 100)}% слов уровня ${esc(st.level)}. Готовы к экзамену на ${esc(st.next)}? <button class="btn-primary" data-exam-open>Пройти экзамен</button>`;
            }
        }
    }
    window.refreshExamBanner = refreshExamUi;
    window.openExam = () => { if (typeof closeSettings === 'function') closeSettings(); activeMode = ''; T = null; A = null; screenExamIntro(); };
    window.getUserLevelInfo = getUserLevel;
    window.refreshLevelSettings = refreshLevelSettings;

    function bindSettings() {
        const sel = document.getElementById('user-level-select');
        if (sel) {
            sel.addEventListener('change', () => {
                saveUserLevel(sel.value, false, false);
                applyUserLevel();
                showToast(`Уровень изменён: ${sel.value}`, 'success');
            });
        }
        const examBtn = document.getElementById('exam-start-btn');
        if (examBtn) examBtn.addEventListener('click', () => window.openExam());
        document.addEventListener('click', e => {
            if (e.target.closest('[data-exam-open]')) window.openExam();
            if (e.target.closest('[data-level-test]')) window.openLevelTest();
            if (e.target.closest('[data-level-later]')) {
                try { localStorage.setItem(REMIND_KEY, String(Date.now() + 2 * 86400000)); } catch (err) { /* ignore */ }
                refreshLevelBanner();
            }
        });
        const retest = document.getElementById('retest-level-btn');
        if (retest) {
            retest.addEventListener('click', () => {
                if (typeof closeSettings === 'function') closeSettings();
                activeMode = ''; T = null; A = null;
                screenSelect();
            });
        }
    }

    // ---------- запуск ----------
    ensureOverlay();
    bindSettings();
    if (getUserLevel()) applyUserLevel();
    else if (localStorage.getItem('vm_level_skipped') !== '1') screenSelect();
    // daily.js подключается позже и сам вызовет это, если время занятий ещё не выбрано
    window.askDailyTime = () => (overlay && !overlay.classList.contains('hidden')) ? false : maybeAskTime();
    refreshLevelBanner();

    window.openLevelTest = () => { activeMode = ''; T = null; A = null; screenSelect(); };
})();
