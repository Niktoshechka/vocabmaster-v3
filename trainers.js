// trainers.js — 10 новых режимов тренировки (VocabMaster)
// Подключается после app.js. Использует его глобальные: words, userWords, allWords, shuffle, esc, normText,
// speakText, settings, practiceQueue, recordDrillAnswer, applyResult, nextPracticeStep, showNextButton,
// findFormInSentence, escapeRegExp, pickDistractors, getExamplesList, CATEGORY_LABELS, STAGE_NAMES,
// bigSession, showToast, NO_AUTOCORRECT, bindEnter.
//
// Режимы встраиваются в общий конвейер practiceQueue / renderPracticeCard:
//   - TRAINER_MODES[mode].build(pool) строит очередь элементов { wordObj, taskType, ... } или показывает причину отказа;
//   - TRAINER_RENDERERS[taskType](item, arena) рисует вопрос; результат пишется через recordDrillAnswer (общий пересчёт статуса).
(function () {
    'use strict';

    // ---------- настройки режимов (в одном месте) ----------
    const CFG = {
        odd:      { questions: 10 },
        blitz:    { cards: 12, timeMs: 3500 },          // серия 10–15 карточек, 3–4 секунды на карточку
        pairs:    { pairs: 6, penaltySec: 3 },
        listen:   { questions: 12, options: 5 },
        revctx:   { questions: 10 },
        phrase:   { questions: 8, minTokens: 3, maxTokens: 14 },
        audioctx: { questions: 8 },
        pronounce:{ questions: 8, attempts: 3 },
        synonyms: { questions: 10, minWords: 5 },
        story:    { words: 5, minWords: 10 }
    };

    const POS_SET = new Set(['noun', 'verb', 'adj', 'adv']);
    const POS_LABELS = { noun: 'существительное', verb: 'глагол', adj: 'прилагательное', adv: 'наречие' };

    const TRAINER_MODES = {
        odd:       { name: 'Лишнее слово',          build: pool => buildOdd(pool) },
        blitz:     { name: 'Блиц: Верно / Неверно', build: pool => buildBlitz(pool) },
        pairs:     { name: 'Найди пары',            build: pool => buildPairs(pool) },
        listen:    { name: 'На слух',               build: pool => buildSimple('listen', pool, CFG.listen.questions) },
        revctx:    { name: 'Обратный контекст',     build: pool => buildSimple('revctx', pool.filter(hasRuExample), CFG.revctx.questions, 'У слов выборки нет примеров с переводом.') },
        phrase:    { name: 'Собери фразу',          build: pool => buildSimple('phrase', pool.filter(hasPhraseExample), CFG.phrase.questions, 'У слов выборки нет подходящих примеров.') },
        audioctx:  { name: 'Аудио-контекст',        build: pool => buildSimple('audioctx', pool.filter(hasGapExample), CFG.audioctx.questions, 'У слов выборки нет примеров с этим словом.') },
        pronounce: { name: 'Произношение',          build: pool => buildSimple('pronounce', pool, CFG.pronounce.questions) },
        synonyms:  { name: 'Синонимы и антонимы',   build: pool => buildSynonyms(pool) },
        story:     { name: 'Мини-история',          build: pool => buildStory(pool) }
    };
    window.TRAINER_MODES = TRAINER_MODES;
    window.TRAINER_CFG = CFG;

    const TRAINER_RENDERERS = {
        odd: renderOdd, blitz: renderBlitz, pairs: renderPairs, listen: renderListen,
        revctx: renderRevCtx, phrase: renderPhrase, audioctx: renderAudioCtx,
        pronounce: renderPronounce, synonyms: renderSynonyms, story: renderStory
    };
    window.TRAINER_RENDERERS = TRAINER_RENDERERS;
    Object.keys(TRAINER_MODES).forEach(k => { STAGE_NAMES[k] = TRAINER_MODES[k].name; });

    // ---------- служебное ----------
    const TR = { timers: [], intervals: [], keyHandler: null, rec: null };

    function trainerCleanup() {
        TR.timers.forEach(clearTimeout);
        TR.intervals.forEach(clearInterval);
        TR.timers = [];
        TR.intervals = [];
        if (TR.keyHandler) { document.removeEventListener('keydown', TR.keyHandler); TR.keyHandler = null; }
        if (TR.rec) { try { TR.rec.abort(); } catch (e) { /* ignore */ } TR.rec = null; }
    }
    window.trainerCleanup = trainerCleanup;

    function later(fn, ms) { const t = setTimeout(fn, ms); TR.timers.push(t); return t; }
    function every(fn, ms) { const t = setInterval(fn, ms); TR.intervals.push(t); return t; }

    function catGroup(c) {
        const s = String(c || '').toLowerCase();
        if (s === 'adjective') return 'adj';
        if (s === 'adverb') return 'adv';
        return s;
    }

    // Часть речи: из категории; для остальных категорий (ielts, collocation…) по суффиксу, иначе null
    function posOf(w) {
        const g = catGroup(w.category);
        if (POS_SET.has(g)) return g;
        const t = String(w.word || '').toLowerCase();
        if (/\s/.test(t)) return null;
        if (/ly$/.test(t)) return 'adv';
        if (/(tion|sion|ment|ness|ity|ance|ence|ism|ist|ship|age|ure)$/.test(t)) return 'noun';
        if (/(ous|ful|ive|able|ible|ical|less|ish|ary|ial)$/.test(t)) return 'adj';
        if (/(ize|ise|ify|ate)$/.test(t)) return 'verb';
        return null;
    }

    function levelText(w) { return w.level === 'none' || !w.level ? 'без уровня' : w.level; }
    function badgeHtml(w) {
        return `<span class="badge">${esc(levelText(w))} • ${esc(CATEGORY_LABELS[w.category] || w.category)}</span>`;
    }

    function wordHead(w, big) {
        return `${badgeHtml(w)}
            <h2 style="font-size: ${big ? '2rem' : '1.7rem'}; margin: 12px 0 4px;">${esc(w.word)}</h2>
            <p class="transcription">${esc(w.transcription)}</p>`;
    }

    function pickWords(arr, n) { return shuffle(arr).slice(0, n); }

    function firstExample(w, pred) {
        const list = getExamplesList(w).filter(e => e && e.en && (!pred || pred(e)));
        return list.length ? list[Math.floor(Math.random() * list.length)] : null;
    }
    function hasRuExample(w) { return getExamplesList(w).some(e => e.en && e.ru); }
    function hasGapExample(w) { return getExamplesList(w).some(e => e.en && findFormInSentence(w.word, e.en)); }
    function phraseTokens(en) { return en.trim().split(/\s+/).filter(Boolean); }
    function hasPhraseExample(w) {
        return getExamplesList(w).some(e => {
            const n = phraseTokens(e.en || '').length;
            return n >= CFG.phrase.minTokens && n <= CFG.phrase.maxTokens;
        });
    }

    function levenshtein(a, b) {
        const m = a.length, n = b.length;
        if (!m) return n;
        if (!n) return m;
        let prev = Array.from({ length: n + 1 }, (_, j) => j);
        for (let i = 1; i <= m; i++) {
            const cur = [i];
            for (let j = 1; j <= n; j++) {
                cur[j] = Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
            }
            prev = cur;
        }
        return prev[n];
    }
    window.trainerLevenshtein = levenshtein;

    // Паттерн формы слова с учётом -s, -es, -ed, -ing, -er и удвоения согласной
    function formPattern(token) {
        const b = escapeRegExp(token.toLowerCase());
        const t = token.toLowerCase();
        const alts = [`${b}(?:s|es|d|ed|ing|er|ers)?`];
        if (t.endsWith('e')) alts.push(`${escapeRegExp(t.slice(0, -1))}(?:ing|ed|er)`);
        if (t.endsWith('y')) alts.push(`${escapeRegExp(t.slice(0, -1))}(?:ies|ied)`);
        if (/[bdgmnprt]$/.test(t)) alts.push(`${b}${escapeRegExp(t.slice(-1))}(?:ed|ing|er)`);
        return `(?:${alts.join('|')})`;
    }
    function wordRegex(word, flags) {
        const parts = word.trim().split(/\s+/).map(formPattern);
        return new RegExp(`(^|[^A-Za-z])(${parts.join('\\s+')})(?![A-Za-z])`, flags || 'gi');
    }
    window.trainerWordRegex = wordRegex;

    function noTtsWarning() {
        return ('speechSynthesis' in window) ? '' :
            '<p class="trainer-warn">В этом браузере нет озвучки (speechSynthesis). Слово можно прочитать по подсказке.</p>';
    }

    function showResultScreen(arena, html) {
        arena.innerHTML = html + '<div style="margin-top:18px;"><button class="btn-primary" onclick="nextPracticeStep()">Дальше →</button></div>';
    }

    function showSkipButton(arena, label) {
        const wrap = document.createElement('div');
        wrap.style.marginTop = '14px';
        wrap.innerHTML = `<button class="btn-secondary" onclick="nextPracticeStep()">${label || 'Пропустить'}</button>`;
        arena.appendChild(wrap);
    }

    // Запись результата слова без очереди (для режимов, где в одном экране несколько слов)
    function recordMulti(w, result) {
        if (bigSession.active) {
            recordDrillAnswer({ wordObj: w, taskType: 'multi' }, result === 'correct', result, false);
        } else {
            recordDrillAnswer({ wordObj: w, taskType: 'multi' }, result === 'correct', result);
        }
    }

    function buildSimple(type, pool, n, emptyMsg) {
        if (!pool.length) { showToast(emptyMsg || 'Нет подходящих слов.', 'error'); return null; }
        return pickWords(pool, n).map(w => ({ wordObj: w, taskType: type }));
    }

    // ---------- 1. «Лишнее слово» ----------
    function buildOdd(pool) {
        const cats = new Set(pool.map(w => catGroup(w.category)));
        const criterion = cats.size >= 2 ? 'category' : 'pos';
        let targets = pool;
        if (criterion === 'pos') targets = pool.filter(w => posOf(w));
        if (!targets.length) { showToast('Для этого режима у слов выборки не определена часть речи.', 'error'); return null; }
        const items = [];
        for (const w of shuffle(targets)) {
            const q = makeOddQuestion(w, pool, criterion);
            if (q) items.push({ wordObj: w, taskType: 'odd', question: q });
            if (items.length >= CFG.odd.questions) break;
        }
        if (!items.length) { showToast('Не удалось составить вопросы: в базе мало слов для сравнения.', 'error'); return null; }
        return items;
    }

    // Лишнее слово = цель из выборки; остальные три принадлежат одной другой группе (категории или части речи).
    // Если в выборке мало слов нужной группы, недостающие берутся из всей базы того же уровня.
    function makeOddQuestion(target, pool, criterion) {
        const keyOf = criterion === 'category' ? (w => catGroup(w.category)) : posOf;
        const tk = keyOf(target);
        if (!tk) return null;
        const base = allWords();
        const near = w => w.level === target.level || target.level === 'none' || w.level === 'none';
        const groups = new Map();
        const add = (w) => {
            if (w.id === target.id || /\s/.test(w.word) !== /\s/.test(target.word) && criterion === 'pos') return;
            const k = keyOf(w);
            if (!k || k === tk) return;
            if (!groups.has(k)) groups.set(k, new Map());
            groups.get(k).set(w.word.toLowerCase(), w);
        };
        pool.forEach(add);
        base.filter(w => near(w) && !w.custom).forEach(add);
        const options = [...groups.entries()].filter(([, m]) => m.size >= 3);
        if (!options.length) return null;
        const [gk, m] = options[Math.floor(Math.random() * options.length)];
        const others = shuffle([...m.values()]).filter(w => w.word.toLowerCase() !== target.word.toLowerCase()).slice(0, 3);
        if (others.length < 3) return null;
        const label = criterion === 'category' ? (CATEGORY_LABELS[gk] || gk) : POS_LABELS[gk];
        const targetLabel = criterion === 'category' ? (CATEGORY_LABELS[tk] || tk) : POS_LABELS[tk];
        return { criterion, options: shuffle([target, ...others]), groupLabel: label, targetLabel };
    }

    function renderOdd(item, arena) {
        const q = item.question;
        arena.innerHTML = `
            <p class="trainer-hint">Критерий: ${q.criterion === 'category' ? 'категория слова' : 'часть речи'}</p>
            <h3 style="margin: 8px 0;">Какое слово лишнее?</h3>
            <div class="quiz-options">
                ${q.options.map(o => `<button class="quiz-opt-btn" data-id="${esc(o.id)}">${esc(o.word)}<br><small style="color: var(--text-muted);">${esc(o.transcription)}</small></button>`).join('')}
            </div>
            <div id="trainer-feedback" style="margin-top:12px; font-weight:600;"></div>`;
        arena.querySelectorAll('.quiz-opt-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                const ok = btn.dataset.id === item.wordObj.id;
                arena.querySelectorAll('.quiz-opt-btn').forEach(b => {
                    b.disabled = true;
                    if (b.dataset.id === item.wordObj.id) b.classList.add('correct');
                });
                if (!ok) btn.classList.add('wrong');
                document.getElementById('trainer-feedback').innerHTML = ok
                    ? `✅ Верно: «${esc(item.wordObj.word)}» (${esc(q.targetLabel)}), остальные: ${esc(q.groupLabel)}.`
                    : `❌ Лишнее — «${esc(item.wordObj.word)}» (${esc(q.targetLabel)}), остальные: ${esc(q.groupLabel)}.`;
                recordDrillAnswer(item, ok);
                if (ok) later(nextPracticeStep, 1200); else showNextButton('trainer-feedback');
            });
        });
    }

    // ---------- 2. «Блиц: Верно / Неверно» ----------
    function buildBlitz(pool) {
        if (pool.length < 5) { showToast('Для блица нужно минимум 5 слов в выборке.', 'error'); return null; }
        const series = pickWords(pool, CFG.blitz.cards);
        return [{ wordObj: series[0], words: series, taskType: 'blitz' }];
    }

    function renderBlitz(item, arena) {
        const cards = item.words.map(w => ({ w, isTrue: Math.random() < 0.5 }));
        const base = allWords().filter(x => !x.custom && x.translation && x.translation.length <= 70);
        cards.forEach(c => {
            if (c.isTrue) { c.shown = c.w.translation; return; }
            const g = catGroup(c.w.category);
            const cand = shuffle(base.filter(x => x.id !== c.w.id && normText(x.translation) !== normText(c.w.translation) && catGroup(x.category) === g)).slice(0, 1)[0]
                || shuffle(base.filter(x => normText(x.translation) !== normText(c.w.translation)))[0];
            if (cand) c.shown = cand.translation; else { c.isTrue = true; c.shown = c.w.translation; }
        });
        let idx = 0, correct = 0, locked = false, start = 0;

        const finish = () => {
            trainerCleanup();
            showResultScreen(arena, `<h2>⚡ Блиц завершён</h2>
                <p class="placement-big" style="font-size:1.6rem;font-weight:800;color:var(--primary);">${correct} из ${cards.length}</p>
                <p style="color:var(--text-muted);">Каждое слово получило свой результат: верно (+1) или ошибка/таймаут (−1).</p>`);
        };
        const answer = (value) => {   // value: true/false/null (таймаут)
            if (locked) return;
            locked = true;
            clearTimerBar();
            const c = cards[idx];
            const ok = value === c.isTrue;
            if (ok) correct++;
            recordMulti(c.w, ok ? 'correct' : 'wrong');
            if (window.Sound) Sound.feedback(ok ? 'correct' : 'wrong');
            const card = arena.querySelector('.blitz-card');
            if (card) card.classList.add(ok ? 'blitz-ok' : 'blitz-bad');
            const fb = arena.querySelector('#blitz-fb');
            if (fb) fb.textContent = ok ? '✅' : (value === null ? '⏱ Время вышло' : `❌ ${c.isTrue ? 'Перевод был верным' : 'Перевод был неверным'}`);
            later(() => { idx++; if (idx >= cards.length) finish(); else draw(); }, ok ? 450 : 1100);
        };
        let tickId = null;
        function clearTimerBar() { if (tickId) { clearInterval(tickId); tickId = null; } }
        function draw() {
            locked = false;
            const c = cards[idx];
            arena.innerHTML = `
                <div class="trainer-timer"><div id="blitz-bar"></div></div>
                <p class="trainer-hint">Карточка ${idx + 1} из ${cards.length}. Клавиши: ← неверно, → верно</p>
                <div class="blitz-card">
                    <h2 style="font-size:2rem;">${esc(c.w.word)}</h2>
                    <p class="transcription">${esc(c.w.transcription)}</p>
                    <p style="font-size:1.25rem;font-weight:700;color:var(--primary);margin-top:10px;">${esc(c.shown)}</p>
                </div>
                <div id="blitz-fb" style="min-height:24px;font-weight:600;margin:8px 0;"></div>
                <div class="placement-row">
                    <button class="btn-secondary" id="blitz-no" style="border-color:var(--status-0);color:var(--status-0);">← Неверно</button>
                    <button class="btn-primary" id="blitz-yes" style="background:var(--status-3);">Верно →</button>
                </div>`;
            arena.querySelector('#blitz-no').onclick = () => answer(false);
            arena.querySelector('#blitz-yes').onclick = () => answer(true);
            start = Date.now();
            const bar = arena.querySelector('#blitz-bar');
            tickId = setInterval(() => {
                const left = Math.max(0, 1 - (Date.now() - start) / CFG.blitz.timeMs);
                if (bar) bar.style.width = (left * 100) + '%';
                if (left <= 0) answer(null);
            }, 40);
            TR.intervals.push(tickId);
        }
        TR.keyHandler = (e) => {
            if (e.key === 'ArrowLeft') { e.preventDefault(); answer(false); }
            else if (e.key === 'ArrowRight') { e.preventDefault(); answer(true); }
        };
        document.addEventListener('keydown', TR.keyHandler);
        draw();
    }

    // ---------- 3. «Найди пары» ----------
    function buildPairs(pool) {
        const need = CFG.pairs.pairs;
        const seen = new Set();
        const ok = shuffle(pool).filter(w => {
            const k = normText(w.translation);
            if (!k || w.translation.length > 60 || seen.has(k)) return false;
            seen.add(k);
            return true;
        });
        if (ok.length < need) { showToast(`Для «Найди пары» нужно минимум ${need} слов с разными переводами.`, 'error'); return null; }
        const list = ok.slice(0, need);
        return [{ wordObj: list[0], words: list, taskType: 'pairs' }];
    }

    function renderPairs(item, arena) {
        const list = item.words;
        const mistakes = new Map(list.map(w => [w.id, 0]));
        const matched = new Set();
        let selEn = null, selRu = null, penalty = 0, busy = false;
        const t0 = Date.now();
        const left = shuffle(list), right = shuffle(list);
        arena.innerHTML = `
            <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                <span class="trainer-hint">Соедините слово с переводом. Ошибка: +${CFG.pairs.penaltySec} сек</span>
                <b id="pairs-time">0.0 с</b>
            </div>
            <div class="pairs-grid">
                <div>${left.map(w => `<button class="pair-btn" data-side="en" data-id="${esc(w.id)}">${esc(w.word)}</button>`).join('')}</div>
                <div>${right.map(w => `<button class="pair-btn" data-side="ru" data-id="${esc(w.id)}">${esc(w.translation)}</button>`).join('')}</div>
            </div>
            <div id="pairs-fb" style="min-height:24px;margin-top:10px;font-weight:600;"></div>`;
        const timeEl = arena.querySelector('#pairs-time');
        const elapsed = () => (Date.now() - t0) / 1000 + penalty;
        let timerId = every(() => { timeEl.textContent = elapsed().toFixed(1) + ' с'; }, 100);

        const finish = () => {
            clearInterval(timerId);
            const total = elapsed();
            const errs = [...mistakes.values()].reduce((a, b) => a + b, 0);
            list.forEach(w => recordPairResult(w, mistakes.get(w.id) === 0));
            const inBig = bigSession.active;
            showResultScreen(arena, `<h2>🧩 Все пары найдены</h2>
                <p style="font-size:1.6rem;font-weight:800;color:var(--primary);">${total.toFixed(1)} с</p>
                <p style="color:var(--text-muted);">Ошибок: ${errs} (штраф ${(errs * CFG.pairs.penaltySec)} с). Слова без ошибок: +1, слова с ошибкой: −1${inBig ? ' (в большой тренировке статус обновится в конце)' : ''}.</p>`);
        };

        arena.querySelectorAll('.pair-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                if (busy || btn.disabled) return;
                const side = btn.dataset.side;
                const prev = arena.querySelector(`.pair-btn.sel[data-side="${side}"]`);
                if (prev) prev.classList.remove('sel');
                btn.classList.add('sel');
                if (side === 'en') selEn = btn; else selRu = btn;
                if (!selEn || !selRu) return;
                const a = selEn, b = selRu;
                selEn = selRu = null;
                if (a.dataset.id === b.dataset.id) {
                    [a, b].forEach(x => { x.classList.remove('sel'); x.classList.add('pair-ok'); x.disabled = true; });
                    if (window.Sound) Sound.feedback('correct', arena);
                    matched.add(a.dataset.id);
                    speakText(item.words.find(w => w.id === a.dataset.id).word);
                    if (matched.size === list.length) later(finish, 500);
                } else {
                    busy = true;
                    penalty += CFG.pairs.penaltySec;
                    mistakes.set(a.dataset.id, mistakes.get(a.dataset.id) + 1);
                    mistakes.set(b.dataset.id, mistakes.get(b.dataset.id) + 1);
                    [a, b].forEach(x => x.classList.add('pair-bad'));
                    if (window.Sound) Sound.feedback('wrong', arena);
                    arena.querySelector('#pairs-fb').textContent = `❌ Не пара. +${CFG.pairs.penaltySec} сек`;
                    later(() => {
                        [a, b].forEach(x => x.classList.remove('pair-bad', 'sel'));
                        arena.querySelector('#pairs-fb').textContent = '';
                        busy = false;
                    }, 600);
                }
            });
        });
    }

    // Результат слова в «Найди пары»: в большой тренировке ошибка не возвращает слово в очередь
    function recordPairResult(w, ok) { recordMulti(w, ok ? 'correct' : 'wrong'); }

    // ---------- 4. «На слух» ----------
    function renderListen(item, arena) {
        const w = item.wordObj;
        const distractors = pickDistractors(w, CFG.listen.options - 1);
        if (distractors.length < 2) { arena.innerHTML = '<p>Недостаточно слов для вариантов ответа.</p>'; showSkipButton(arena); return; }
        const options = shuffle([w, ...distractors]);
        let hinted = false, answered = false;
        arena.innerHTML = `
            ${noTtsWarning()}
            <p class="trainer-hint">Прослушайте слово и выберите перевод (${settings.accent === 'en-GB' ? 'британское' : 'американское'} произношение)</p>
            <div style="margin:10px 0;"><button class="speak-btn" id="listen-replay" style="font-size:1.6rem;">🔊</button></div>
            <div id="listen-text" style="min-height:28px;font-size:1.3rem;font-weight:700;"></div>
            <div class="quiz-options" id="listen-options">
                ${options.map(o => `<button class="quiz-opt-btn" data-id="${esc(o.id)}">${esc(o.translation)}</button>`).join('')}
            </div>
            <div id="listen-fb" style="margin-top:12px;font-weight:600;"></div>
            <button class="btn-secondary" id="listen-hint" style="margin-top:10px;">💡 Подсказка (результат «С подсказкой»)</button>`;
        const play = () => speakText(w.word);
        arena.querySelector('#listen-replay').onclick = play;
        later(play, 300);
        arena.querySelector('#listen-hint').onclick = () => {
            if (hinted || answered) return;
            hinted = true;
            arena.querySelector('#listen-text').textContent = w.word + '  ' + (w.transcription || '');
            const wrong = shuffle([...arena.querySelectorAll('#listen-options .quiz-opt-btn')].filter(b => b.dataset.id !== w.id));
            wrong.slice(0, Math.max(0, wrong.length - 2)).forEach(b => { b.disabled = true; b.style.opacity = '0.35'; });
            arena.querySelector('#listen-hint').disabled = true;
        };
        arena.querySelectorAll('#listen-options .quiz-opt-btn').forEach(btn => {
            btn.addEventListener('click', () => {
                if (answered) return;
                answered = true;
                const ok = btn.dataset.id === w.id;
                arena.querySelectorAll('#listen-options .quiz-opt-btn').forEach(b => { b.disabled = true; if (b.dataset.id === w.id) b.classList.add('correct'); });
                if (!ok) btn.classList.add('wrong');
                const fb = arena.querySelector('#listen-fb');
                arena.querySelector('#listen-text').textContent = w.word;
                if (ok && hinted) {
                    fb.innerHTML = '🟡 Верно, но с подсказкой: статус слова не повышается.';
                    recordDrillAnswer(item, true, 'hint');
                    later(nextPracticeStep, 1500);
                } else if (ok) {
                    fb.innerHTML = '✅ Верно!';
                    recordDrillAnswer(item, true);
                    later(nextPracticeStep, 1000);
                } else {
                    fb.innerHTML = `❌ Это было «${esc(w.word)}» — ${esc(w.translation)}`;
                    recordDrillAnswer(item, false);
                    showNextButton('listen-fb');
                }
            });
        });
    }

    // ---------- 5. «Обратный контекст» ----------
    function renderRevCtx(item, arena) {
        const w = item.wordObj;
        const ex = firstExample(w, e => e.ru) || firstExample(w);
        let hinted = false, done = false;
        arena.innerHTML = `
            ${badgeHtml(w)}
            <p class="trainer-hint" style="margin-top:10px;">Вспомните английское слово по переводу и контексту</p>
            <h3 style="margin:10px 0;">${esc(w.translation)}</h3>
            <p style="color: var(--text-muted);font-style:italic;margin-bottom:12px;">«${esc(ex.ru || '')}»</p>
            <input type="text" id="rc-input" placeholder="Напишите английское слово..." style="text-align:center;" ${NO_AUTOCORRECT}>
            <div id="rc-fb" style="margin-top:12px;font-weight:600;"></div>
            <div style="display:flex;gap:8px;justify-content:center;margin-top:12px;">
                <button class="btn-secondary" id="rc-hint">💡 Первая буква</button>
                <button class="btn-primary" id="rc-check">Проверить</button>
            </div>`;
        const input = arena.querySelector('#rc-input');
        input.focus();
        arena.querySelector('#rc-hint').onclick = () => {
            if (hinted || done) return;
            hinted = true;
            arena.querySelector('#rc-fb').innerHTML = `Подсказка: слово начинается на «<b>${esc(w.word[0])}</b>», букв: ${w.word.replace(/\s/g, '').length}. Результат будет «С подсказкой».`;
            arena.querySelector('#rc-hint').disabled = true;
        };
        const check = () => {
            if (done) return;
            const user = normText(input.value);
            if (!user) return;
            const target = normText(w.word);
            const dist = levenshtein(user, target);
            // допуск опечатки в 1 символ только для слов от 4 букв: у коротких слов одна замена даёт другое слово
            const typoOk = target.length >= 4 && dist === 1;
            const ok = dist === 0 || typoOk;
            done = true;
            const fb = arena.querySelector('#rc-fb');
            arena.querySelector('#rc-check').disabled = true;
            if (ok) {
                fb.innerHTML = (typoOk ? `✅ Почти: опечатка в одну букву. Правильно: <b>${esc(w.word)}</b>` : '✅ Верно!') + (hinted ? '<br>🟡 С подсказкой: статус не повышается.' : '');
                recordDrillAnswer(item, true, hinted ? 'hint' : 'correct');
                later(nextPracticeStep, 1500);
            } else {
                fb.innerHTML = `❌ Правильно: <b>${esc(w.word)}</b>`;
                recordDrillAnswer(item, false);
                showNextButton('rc-fb');
            }
        };
        arena.querySelector('#rc-check').onclick = check;
        bindEnter('rc-input', check);
    }

    // ---------- 6. «Собери фразу» ----------
    function renderPhrase(item, arena, hinted) {
        const w = item.wordObj;
        const ex = firstExample(w, e => {
            const n = phraseTokens(e.en).length;
            return n >= CFG.phrase.minTokens && n <= CFG.phrase.maxTokens;
        });
        const tokens = phraseTokens(ex.en);
        const shuffled = shuffle(tokens.map((t, i) => ({ t, i })));
        // если случайно получился исходный порядок, перемешиваем ещё раз
        if (shuffled.every((x, k) => x.i === k) && tokens.length > 2) shuffled.reverse();
        let answer = [];
        arena.innerHTML = `
            ${badgeHtml(w)}
            <p class="trainer-hint" style="margin-top:10px;">Соберите предложение. Слово: <b>${esc(w.word)}</b> — ${esc(w.translation)}</p>
            <h3 style="margin:12px 0;">${esc(ex.ru || w.translation)}</h3>
            <div id="ph-slots" class="phrase-slots"></div>
            <div id="ph-tiles" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:16px 0;">
                ${shuffled.map((x, k) => `<button class="btn-secondary scramble-tile phrase-tile" id="ph-tile-${k}" data-k="${k}" style="padding:8px 12px;">${esc(x.t)}</button>`).join('')}
            </div>
            <div id="ph-fb" style="margin:10px 0;font-weight:600;"></div>
            <div id="ph-tools" style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;">
                <button class="btn-secondary" id="ph-undo">⌫ Убрать слово</button>
                <button class="btn-secondary" id="ph-reset">🔄 Заново</button>
                <button class="btn-secondary" id="ph-hint">💡 Подсказка</button>
            </div>
            <p id="ph-hint-note" class="trainer-hint${hinted ? '' : ' hidden'}" style="margin-top:8px;">🟡 С подсказкой: статус слова не повышается.</p>`;
        const slots = arena.querySelector('#ph-slots');
        const renderSlots = () => { slots.textContent = answer.map(k => shuffled[k].t).join(' '); };
        arena.querySelectorAll('.phrase-tile').forEach(b => b.addEventListener('click', () => {
            const k = Number(b.dataset.k);
            if (answer.includes(k)) return;
            b.disabled = true; b.style.opacity = '0.3';
            answer.push(k);
            renderSlots();
            if (answer.length < shuffled.length) return;
            const formed = answer.map(j => shuffled[j].t).join(' ');
            const exact = normText(formed) === normText(ex.en);
            arena.querySelectorAll('.phrase-tile').forEach(x => { x.disabled = true; });
            arena.querySelector('#ph-tools').classList.add('hidden');
            speakText(ex.en);
            const fb = arena.querySelector('#ph-fb');
            if (exact) {
                fb.innerHTML = '<span style="color:var(--status-3);">✅ Верно!</span>';
                recordDrillAnswer(item, true, hinted ? 'hint' : 'correct');
                later(nextPracticeStep, 1300);
            } else {
                fb.innerHTML = `<span style="color:var(--status-0);">❌ Ошибка.<br>Правильно: <b>${esc(ex.en)}</b></span>`;
                recordDrillAnswer(item, false);
                showNextButton('ph-fb');
            }
        }));
        const undo = () => {
            const k = answer.pop();
            if (k === undefined) return;
            const b = arena.querySelector(`#ph-tile-${k}`);
            b.disabled = false; b.style.opacity = '1';
            renderSlots();
        };
        arena.querySelector('#ph-undo').onclick = undo;
        arena.querySelector('#ph-reset').onclick = () => renderPhrase(item, arena, hinted);
        // Подсказка: убирает слова после первой ошибки и ставит следующее правильное
        arena.querySelector('#ph-hint').onclick = () => {
            const fits = (k, pos) => normText(shuffled[k].t) === normText(tokens[pos]);
            let good = 0;
            while (good < answer.length && fits(answer[good], good)) good++;
            while (answer.length > good) undo();
            const next = shuffled.findIndex((x, k) => !answer.includes(k) && fits(k, good));
            if (next < 0) return;
            hinted = true;
            arena.querySelector('#ph-hint-note').classList.remove('hidden');
            arena.querySelector(`#ph-tile-${next}`).click();
        };
    }

    // ---------- 7. «Аудио-контекст» ----------
    function renderAudioCtx(item, arena) {
        const w = item.wordObj;
        const ex = firstExample(w, e => findFormInSentence(w.word, e.en));
        const hit = findFormInSentence(w.word, ex.en);
        const variant = Math.random() < 0.5 ? 'gap' : 'blind';
        const play = () => speakText(ex.en);
        const head = `${noTtsWarning()}<p class="trainer-hint">${variant === 'gap' ? 'Прослушайте предложение и вставьте пропущенное слово' : 'Прослушайте предложение без текста и выберите слово, которое в нём прозвучало'}</p>
            <div style="margin:10px 0;"><button class="speak-btn" id="ac-replay" style="font-size:1.6rem;">🔊</button></div>`;
        if (variant === 'gap') {
            const masked = ex.en.slice(0, hit.index) + '_______' + ex.en.slice(hit.index + hit.form.length);
            arena.innerHTML = `${head}
                <h3 style="line-height:1.6;margin:10px 0;">«${esc(masked)}»</h3>
                <p style="color:var(--text-muted);font-size:0.9rem;">(${esc(w.translation)})</p>
                <input type="text" id="ac-input" placeholder="Введите слово..." style="text-align:center;margin-top:10px;" ${NO_AUTOCORRECT}>
                <div id="ac-fb" style="margin-top:12px;font-weight:600;"></div>
                <button class="btn-primary" id="ac-check" style="margin-top:12px;">Проверить</button>`;
            const check = () => {
                const btn = arena.querySelector('#ac-check');
                if (btn.disabled) return;
                const user = normText(arena.querySelector('#ac-input').value);
                if (!user) return;
                btn.disabled = true;
                const ok = [normText(hit.form), normText(w.word)].includes(user);
                const fb = arena.querySelector('#ac-fb');
                if (ok) { fb.innerHTML = '✅ Отлично!'; recordDrillAnswer(item, true); later(nextPracticeStep, 1200); }
                else { fb.innerHTML = `❌ Правильно: <b>${esc(hit.form)}</b>`; recordDrillAnswer(item, false); showNextButton('ac-fb'); }
            };
            arena.querySelector('#ac-check').onclick = check;
            bindEnter('ac-input', check);
        } else {
            const distractors = pickDistractors(w, 3);
            const options = shuffle([w, ...distractors]);
            arena.innerHTML = `${head}
                <div class="quiz-options" id="ac-options">
                    ${options.map(o => `<button class="quiz-opt-btn" data-id="${esc(o.id)}">${esc(o.word)}</button>`).join('')}
                </div>
                <div id="ac-fb" style="margin-top:12px;font-weight:600;"></div>`;
            arena.querySelectorAll('#ac-options .quiz-opt-btn').forEach(btn => btn.addEventListener('click', () => {
                const ok = btn.dataset.id === w.id;
                arena.querySelectorAll('#ac-options .quiz-opt-btn').forEach(b => { b.disabled = true; if (b.dataset.id === w.id) b.classList.add('correct'); });
                if (!ok) btn.classList.add('wrong');
                const fb = arena.querySelector('#ac-fb');
                fb.innerHTML = `«${esc(ex.en)}»`;
                recordDrillAnswer(item, ok);
                if (ok) later(nextPracticeStep, 1600); else showNextButton('ac-fb');
            }));
        }
        arena.querySelector('#ac-replay').onclick = play;
        later(play, 300);
    }

    // ---------- 8. «Произношение» ----------
    function getRecognitionCtor() {
        return window.SpeechRecognition || window.webkitSpeechRecognition || null;
    }
    function stopRecognition() { if (TR.rec) { try { TR.rec.abort(); } catch (e) { /* ignore */ } TR.rec = null; } }

    function renderPronounce(item, arena) {
        const w = item.wordObj;
        const Ctor = getRecognitionCtor();
        const head = `${wordHead(w, true)}
            <button class="speak-btn speak-pill" data-speak="${esc(w.word)}"><span aria-hidden="true">🔊</span> Послушать</button>
            <p style="color:var(--text-muted);">${esc(w.translation)}</p>`;
        if (!Ctor) {
            arena.innerHTML = `${head}
                <p class="trainer-warn">Распознавание речи не поддерживается этим браузером (нужен Chrome, Edge или Safari с поддержкой Web Speech API, адрес https:// или localhost). Статус слова не меняется.</p>`;
            showSkipButton(arena, 'Пропустить');
            return;
        }
        let attempts = 0, finished = false;
        arena.innerHTML = `${head}
            <p class="trainer-hint">Нажмите микрофон и произнесите слово (${settings.accent}). Попыток: ${CFG.pronounce.attempts}</p>
            <button class="btn-primary" id="pr-mic" style="max-width:260px;margin:8px auto;">🎤 Говорить</button>
            <div id="pr-fb" style="margin-top:10px;font-weight:600;"></div>
            <div style="margin-top:12px;"><button class="btn-secondary" id="pr-skip">Пропустить</button></div>`;
        const fb = arena.querySelector('#pr-fb');
        const mic = arena.querySelector('#pr-mic');
        arena.querySelector('#pr-skip').onclick = () => { stopRecognition(); nextPracticeStep(); };
        const clean = s => normText(s).replace(/[^a-z' ]/g, '').trim();
        mic.onclick = () => {
            if (finished) return;
            stopRecognition();
            const rec = new Ctor();
            TR.rec = rec;
            rec.lang = settings.accent;
            rec.maxAlternatives = 5;
            rec.interimResults = false;
            mic.disabled = true;
            mic.textContent = '🎙 Слушаю...';
            let got = false;
            rec.onresult = (ev) => {
                got = true;
                const alts = [...ev.results[0]].map(a => a.transcript);
                const ok = alts.some(a => clean(a) === clean(w.word));
                attempts++;
                if (ok) {
                    finished = true;
                    fb.innerHTML = `✅ Верно! (попытка ${attempts})`;
                    recordDrillAnswer(item, true);
                    later(nextPracticeStep, 1200);
                } else if (attempts >= CFG.pronounce.attempts) {
                    finished = true;
                    fb.innerHTML = `❌ Услышано: «${esc(alts[0])}». Попытки закончились. Слово: <b>${esc(w.word)}</b>`;
                    recordDrillAnswer(item, false);
                    showNextButton('pr-fb');
                } else {
                    fb.innerHTML = `Услышано: «${esc(alts[0])}». Попробуйте ещё раз (${attempts} из ${CFG.pronounce.attempts}).`;
                }
            };
            rec.onerror = (ev) => {
                const code = ev.error;
                if (code === 'not-allowed' || code === 'service-not-allowed') {
                    finished = true;
                    fb.innerHTML = '<span class="trainer-warn">Нет доступа к микрофону. Разрешите его в браузере или пропустите слово.</span>';
                } else if (code === 'no-speech') {
                    fb.textContent = 'Ничего не услышал. Попробуйте ещё раз (попытка не потрачена).';
                } else if (code !== 'aborted') {
                    fb.innerHTML = `<span class="trainer-warn">Ошибка распознавания (${esc(code)}). Попробуйте ещё раз или пропустите.</span>`;
                }
            };
            rec.onend = () => {
                if (!got && !finished) { /* ошибка или тишина уже показана */ }
                mic.disabled = finished;
                mic.textContent = '🎤 Говорить';
            };
            try { rec.start(); } catch (e) { mic.disabled = false; mic.textContent = '🎤 Говорить'; }
        };
    }

    // ---------- 9. «Синонимы и антонимы» ----------
    function translationTokens(t) {
        return String(t || '').toLowerCase().replace(/\([^)]*\)/g, '').split(/[,;]/).map(s => s.trim()).filter(s => s && s.split(/\s+/).length <= 2);
    }

    // Данные берутся из synonyms.js (SYN_DATA[часть речи][слово] = [синонимы, антонимы]): только прилагательные,
    // наречия и глаголы, и только там, где пара уместна. У остальных слов (в том числе своих) связей нет.
    // Если у слова есть собственные массивы synonyms/antonyms, они тоже используются.
    function relationsOf(w) {
        const g = catGroup(w.category);
        const lw = w.word.toLowerCase();
        const syn = new Map(), ant = new Map();
        const own = (arr) => (Array.isArray(arr) ? arr : []);
        own(w.synonyms).forEach(s => syn.set(String(s).toLowerCase(), { word: String(s) }));
        own(w.antonyms).forEach(s => ant.set(String(s).toLowerCase(), { word: String(s) }));
        const rec = !w.custom && window.SYN_DATA && window.SYN_DATA[g] && window.SYN_DATA[g][lw];
        if (rec) {
            (rec[0] || []).forEach(s => syn.set(s, { word: s }));
            (rec[1] || []).forEach(s => ant.set(s, { word: s }));
        }
        return { syn: [...syn.values()], ant: [...ant.values()] };
    }
    function buildSynonyms(pool) {
        const items = [];
        for (const w of shuffle(pool)) {
            const rel = relationsOf(w);
            if (rel.syn.length || rel.ant.length) items.push({ wordObj: w, taskType: 'synonyms', rel });
        }
        window.__lastSynCount = items.length;
        if (items.length < CFG.synonyms.minWords) {
            showToast(`Недостаточно слов с синонимами (найдено ${items.length}, нужно ${CFG.synonyms.minWords}).`, 'error');
            return null;
        }
        return items.slice(0, CFG.synonyms.questions);
    }

    function renderSynonyms(item, arena) {
        const w = item.wordObj;
        const rel = item.rel;
        const kinds = [];
        if (rel.syn.length) kinds.push('syn');
        if (rel.ant.length) kinds.push('ant');
        const kind = kinds[Math.floor(Math.random() * kinds.length)];
        const correct = shuffle(kind === 'syn' ? rel.syn : rel.ant)[0];
        const relatedTexts = new Set([...rel.syn, ...rel.ant].map(x => x.word.toLowerCase()).concat([w.word.toLowerCase()]));
        const myTokens = new Set(translationTokens(w.translation));
        const g = catGroup(w.category);
        const pool = shuffle(allWords().filter(x => !x.custom && !/\s/.test(x.word) && catGroup(x.category) === g &&
            !relatedTexts.has(x.word.toLowerCase()) && !translationTokens(x.translation).some(t => myTokens.has(t))));
        const distract = pool.slice(0, 3).map(x => x.word);
        if (distract.length < 3) { arena.innerHTML = '<p>Недостаточно слов для вариантов.</p>'; showSkipButton(arena); return; }
        const options = shuffle([correct.word, ...distract]);
        arena.innerHTML = `
            ${wordHead(w)}
            <p style="color:var(--text-muted);">${esc(w.translation)}</p>
            <h3 style="margin:12px 0;">${kind === 'syn' ? 'Выберите синоним' : 'Выберите антоним'}</h3>
            <div class="quiz-options">${options.map(o => `<button class="quiz-opt-btn" data-w="${esc(o)}">${esc(o)}</button>`).join('')}</div>
            <div id="sy-fb" style="margin-top:12px;font-weight:600;"></div>`;
        arena.querySelectorAll('.quiz-opt-btn').forEach(btn => btn.addEventListener('click', () => {
            const ok = btn.dataset.w === correct.word;
            arena.querySelectorAll('.quiz-opt-btn').forEach(b => { b.disabled = true; if (b.dataset.w === correct.word) b.classList.add('correct'); });
            if (!ok) btn.classList.add('wrong');
            const all = (kind === 'syn' ? rel.syn : rel.ant).map(x => x.word).slice(0, 4).join(', ');
            document.getElementById('sy-fb').innerHTML = (ok ? '✅ Верно. ' : '❌ ') + `${kind === 'syn' ? 'Синонимы' : 'Антонимы'}: ${esc(all)}`;
            recordDrillAnswer(item, ok);
            if (ok) later(nextPracticeStep, 1500); else showNextButton('sy-fb');
        }));
    }

    // ---------- 10. «Мини-история» ----------
    function buildStory(pool) {
        const n = Math.min(CFG.story.words, pool.length);
        if (n < 3) { showToast('Для мини-истории нужно минимум 3 слова в выборке.', 'error'); return null; }
        const list = pickWords(pool, n);
        return [{ wordObj: list[0], words: list, taskType: 'story' }];
    }

    function renderStory(item, arena) {
        const list = item.words;
        arena.innerHTML = `
            <h3 style="margin-bottom:6px;">Напишите короткую историю (2–4 предложения)</h3>
            <p class="trainer-hint">Используйте все слова. Допустимы формы с -s, -ed, -ing.</p>
            <div style="display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin:12px 0;">
                ${list.map(w => `<span class="story-chip" data-speak="${esc(w.word)}" title="${esc(w.translation)}"><b>${esc(w.word)}</b> <small>${esc(w.translation)}</small></span>`).join('')}
            </div>
            <textarea id="story-text" rows="6" placeholder="Write your story here..." style="width:100%;" ${NO_AUTOCORRECT}></textarea>
            <div id="story-fb" style="margin-top:12px;text-align:left;"></div>
            <div style="margin-top:12px;display:flex;gap:8px;justify-content:center;">
                <button class="btn-primary" id="story-check">Проверить</button>
            </div>`;
        const area = arena.querySelector('#story-text');
        arena.querySelector('#story-check').onclick = () => {
            const text = area.value.trim();
            const fb = arena.querySelector('#story-fb');
            const count = text.split(/\s+/).filter(Boolean).length;
            if (count < CFG.story.minWords) {
                fb.innerHTML = `<span style="color:var(--status-0);">Слишком коротко: ${count} слов, нужно минимум ${CFG.story.minWords}.</span>`;
                return;
            }
            const used = new Map(list.map(w => [w.id, wordRegex(w.word, 'i').test(text)]));
            // подсветка всех найденных форм
            let html = esc(text);
            list.forEach(w => {
                if (!used.get(w.id)) return;
                const re = new RegExp(`(^|[^A-Za-z])(${w.word.trim().split(/\s+/).map(formPattern).join('\\s+')})(?![A-Za-z])`, 'gi');
                html = html.replace(re, (m, pre, form) => `${pre}<mark class="story-mark">${form}</mark>`);
            });
            const usedCount = [...used.values()].filter(Boolean).length;
            fb.innerHTML = `
                <div class="story-result">${html.replace(/\n/g, '<br>')}</div>
                <ul style="list-style:none;margin:10px 0;padding:0;">
                    ${list.map(w => `<li>${used.get(w.id) ? '✅' : '❌'} <b>${esc(w.word)}</b> — ${esc(w.translation)}</li>`).join('')}
                </ul>
                <p style="font-weight:700;">Использовано слов: ${usedCount} из ${list.length}. Проверка локальная: она ищет слова, грамматику не оценивает.</p>`;
            arena.querySelector('#story-check').disabled = true;
            list.forEach(w => recordMulti(w, used.get(w.id) ? 'correct' : 'wrong'));
            if (window.Sound) Sound.feedback(list.every(w => used.get(w.id)) ? 'correct' : 'wrong');
            const wrap = document.createElement('div');
            wrap.style.marginTop = '12px';
            wrap.innerHTML = '<button class="btn-primary" onclick="nextPracticeStep()">Дальше →</button>';
            arena.appendChild(wrap);
        };
    }

    // ---------- «Расширенная» большая тренировка ----------
    // К 4 этапам классической добавляются «На слух», «Собери фразу» и финальный «Найди пары» для всех слов.
    window.extendBigQueue = function (queue, picked) {
        shuffle(picked).forEach(w => queue.push({ wordObj: w, taskType: 'listen' }));
        shuffle(picked).forEach(w => { if (hasPhraseExample(w)) queue.push({ wordObj: w, taskType: 'phrase' }); });
        if (picked.length >= 2) queue.push({ wordObj: picked[0], words: picked.slice(), taskType: 'pairs' });
    };

    // ---------- пометки на карточках режимов ----------
    window.updateTrainerAvailability = function () {
        const syn = document.getElementById('note-synonyms');
        const pr = document.getElementById('note-pronounce');
        if (pr) pr.textContent = getRecognitionCtor() ? '' : 'Нет поддержки в этом браузере';
        if (!syn) return;
        const tab = document.getElementById('tab-practice');
        if (!tab || !tab.classList.contains('active')) return;
        let pool = [];
        try { pool = buildPracticePool(currentDeck, readPracticeFilters()); } catch (e) { pool = []; }
        let n = 0;
        for (const w of pool) { const r = relationsOf(w); if (r.syn.length || r.ant.length) { n++; if (n >= CFG.synonyms.minWords) break; } }
        syn.textContent = n < CFG.synonyms.minWords ? 'Недостаточно слов с синонимами' : '';
    };

    window.buildTrainerQueue = function (mode, pool) { return TRAINER_MODES[mode].build(pool); };
})();
