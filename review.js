// review.js — «Повторение дня» (VocabMaster)
// Собирает слова, у которых наступил срок повторения (интервальная система из app.js), по всем уровням:
// сначала самые просроченные. Размер порции зависит от выбранных минут в день. После порции — итог.
// Слабые задания по грамматике (GrammarUI.startReview) предлагаются после слов или вместо них, если слов нет.
// API: Review.start(), Review.record(word, result), Review.finish(), Review.active(), Review.info().
// Статистика повторений хранится в vm_achv (через Achv.onReview), здесь только сама сессия.
(function () {
    'use strict';

    const SIZES = { 5: 8, 10: 12, 15: 18, 20: 24, 30: 30 };   // слов за порцию по минутам в день
    const SEC_PER_WORD = 25;                                   // для оценки времени
    let session = null;

    function minutes() { return window.Daily ? Daily.info().minutes : 10; }
    function batchSize() { return SIZES[minutes()] || 12; }

    function dueAll() {
        const now = Date.now();
        return allWords()
            .filter(w => isWordDue(w, now))
            .sort((a, b) => (a.nextReview || a.lastReviewed || 0) - (b.nextReview || b.lastReviewed || 0));
    }

    // грамматика к повторению: слабые задания + темы, у которых подошёл срок (идут после слов)
    function grammarWeak() { return window.GrammarUI && GrammarUI.reviewInfo ? GrammarUI.reviewInfo().any : 0; }

    function info() {
        const n = dueAll().length;
        const take = Math.min(n, batchSize());
        return { due: n, batch: take, minutes: Math.max(1, Math.round(take * SEC_PER_WORD / 60)), grammar: grammarWeak() };
    }

    // Чем выше ступень слова, тем труднее задание: выбор → написание → слово в предложении
    function taskFor(w) {
        const step = Number(w.srsStep) || 0;
        const phrase = w.word.includes(' ');
        if (step >= 4 && hasMatchingContext(w)) return 'context';
        if (step >= 2 && !phrase) return 'spelling';
        return 'quiz';
    }

    function start() {
        const list = dueAll();
        if (!list.length) {
            // слова повторять не нужно — переходим к слабым заданиям по грамматике, если есть
            if (grammarWeak()) {
                if (typeof showToast === 'function') showToast('Слова сегодня повторять не нужно. Повторим грамматику 📐', 'success');
                GrammarUI.startReview();
                return;
            }
            if (typeof showToast === 'function') showToast('Сегодня повторять нечего, всё идёт по расписанию ✨', 'success');
            return;
        }
        const pick = list.slice(0, batchSize());
        const nav = document.querySelector('.nav-btn[data-tab="practice"]');
        if (nav) nav.click();
        currentMode = 'review';
        bigSession.active = false;
        practiceQueue = pick.map(w => ({ wordObj: w, taskType: taskFor(w) }));
        currentPracticeIndex = 0;
        session = {
            total: pick.length, correct: 0, wrong: 0, hint: 0,
            wrongWords: [], before: new Map(pick.map(w => [w.id, w.status])),
            ids: pick.map(w => w.id), remaining: list.length - pick.length
        };
        document.getElementById('practice-setup').classList.add('hidden');
        document.getElementById('practice-arena').classList.remove('hidden');
        renderPracticeCard();
    }

    function active() { return Boolean(session) && currentMode === 'review'; }

    function record(word, result) {
        if (!active() || !word) return;
        if (result === 'correct') session.correct++;
        else if (result === 'wrong') { session.wrong++; if (!session.wrongWords.includes(word.word)) session.wrongWords.push(word.word); }
        else session.hint++;
    }

    function tomorrowCount() {
        const limit = Date.now() + 24 * 60 * 60 * 1000;
        return allWords().filter(w => w.nextReview && w.status >= 1 && w.nextReview > Date.now() && w.nextReview <= limit).length;
    }

    function ring(pct) {
        const r = 52, c = 2 * Math.PI * r, off = c * (1 - pct / 100);
        const col = pct >= 90 ? 'var(--status-3)' : pct >= 60 ? 'var(--primary)' : 'var(--status-1)';
        return `<svg class="rv-ring" viewBox="0 0 120 120" width="130" height="130" aria-hidden="true">
            <circle cx="60" cy="60" r="${r}" fill="none" stroke="var(--border)" stroke-width="10"/>
            <circle class="rv-ring-fill" cx="60" cy="60" r="${r}" fill="none" stroke="${col}" stroke-width="10" stroke-linecap="round"
                stroke-dasharray="${c.toFixed(1)}" stroke-dashoffset="${off.toFixed(1)}" transform="rotate(-90 60 60)" style="--rv-from:${c.toFixed(1)}"/>
            <text x="60" y="68" text-anchor="middle" font-size="26" font-weight="800" fill="currentColor">${pct}%</text></svg>`;
    }

    function finish() {
        if (!session) return;
        const s = session;
        const graded = s.correct + s.wrong;
        const pct = graded ? Math.round(s.correct / graded * 100) : 100;
        const ups = s.ids.reduce((n, id) => { const w = findWordById(id); return n + (w && w.status > (s.before.get(id) || 0) ? 1 : 0); }, 0);
        const perfect = s.wrong === 0 && s.total >= 8;
        if (window.Sound) Sound.play(perfect ? 'fan_silver' : 'done');
        if (window.Achv) Achv.onReview({ total: s.total, correct: s.correct, wrong: s.wrong, perfect });
        const left = dueAll().length;
        const tomorrow = tomorrowCount();
        const gw = grammarWeak();
        const verdict = perfect ? '🏅 Идеально, ни одной ошибки!' : pct >= 80 ? '👍 Отличная работа' : pct >= 50 ? '💪 Неплохо, закрепляем' : '🌱 Эти слова вернутся завтра, это нормально';
        document.getElementById('arena-content').innerHTML = `
            <h2>🔁 Повторение дня завершено</h2>
            <div class="rv-summary">${ring(pct)}
                <div class="rv-stats">
                    <div><b>${s.total}</b> слов повторено</div>
                    <div>✅ верно: <b>${s.correct}</b>, ❌ ошибок: <b>${s.wrong}</b>${s.hint ? `, 💡 с подсказкой: <b>${s.hint}</b>` : ''}</div>
                    <div>📈 поднялись в статусе: <b>${ups}</b></div>
                </div></div>
            <p class="rv-verdict">${verdict}</p>
            ${s.wrongWords.length ? `<p class="hint">Вернутся завтра: ${s.wrongWords.map(esc).join(', ')}</p>` : ''}
            <p class="hint">${left ? `Ещё просрочено: ${left}. ` : 'На сегодня всё. '}Завтра по расписанию: ${tomorrow}.</p>
            <div style="display:flex; gap:10px; flex-wrap:wrap; margin-top:16px;">
                ${left ? `<button class="btn-primary" style="flex:1;" onclick="Review.start()">🔁 Ещё порция (${Math.min(left, batchSize())})</button>` : ''}
                ${gw ? `<button class="${left ? 'btn-secondary' : 'btn-primary'}" style="flex:1;" onclick="GrammarUI.startReview()">📐 Грамматика: к повторению ${gw}</button>` : ''}
                <button class="btn-secondary" style="flex:1;" onclick="exitPractice()">К выбору режима</button>
            </div>`;
        session = null;
    }

    window.Review = { start, record, finish, active, info };
})();
