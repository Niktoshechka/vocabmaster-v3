// progress.js — расширенная страница «Прогресс» (VocabMaster)
// Рисуется в #progress-extra под прежней статистикой (renderStats вызывает renderProgressExtra).
// Источники: words/userWords (статус, nextReview, wrongCount), vm_daily (Daily.info), vm_level_history, vm_dialogs,
// грамматика — GrammarUI.stats() (vm_grammar).
// Графики — чистый HTML/CSS (без библиотек), цвета из переменных темы.
(function () {
    'use strict';

    const DAYS_SHOWN = 30;
    const HARD_LIMIT = 10;
    const HARD_MIN = typeof HARD_MIN_ERRORS === 'number' ? HARD_MIN_ERRORS : 2;
    const DAY_MS = 24 * 60 * 60 * 1000;
    const CATS = [
        ['noun', 'Существительные'], ['verb', 'Глаголы'], ['adj', 'Прилагательные'],
        ['adv', 'Наречия'], ['collocation', 'Словосочетания'], ['idiom', 'Идиомы'], ['ielts', 'IELTS']
    ];

    function catGroup(c) {
        const s = String(c || '').toLowerCase();
        return s === 'adjective' ? 'adj' : (s === 'adverb' ? 'adv' : s);
    }

    function dayKey(d) {
        return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
    }

    function statusBar(list) {
        const t = list.length || 1;
        const pct = s => (list.filter(w => w.status === s).length / t * 100).toFixed(1);
        return `<div class="progress-track">
            <div style="width:${pct(3)}%; background: var(--status-3);"></div>
            <div style="width:${pct(2)}%; background: var(--status-2);"></div>
            <div style="width:${pct(1)}%; background: var(--status-1);"></div>
            <div style="width:${pct(0)}%; background: var(--status-0);"></div></div>`;
    }

    // --- блоки ---
    function summaryBlock(all) {
        const learned = all.filter(w => w.status >= 2).length;
        const reviewedWeek = all.filter(w => w.lastReviewed && Date.now() - w.lastReviewed < 7 * DAY_MS).length;
        const d = window.Daily ? Daily.info() : { streak: 0, best: 0, today: 0, goal: 0 };
        const box = (num, label, color) => `<div class="stat-box"><div class="stat-num" style="color:${color};">${num}</div><div>${label}</div></div>`;
        return `<div class="stats-overview">
            ${box('🔥 ' + d.streak, `серия дней (рекорд ${d.best})`, 'var(--status-1)')}
            ${box(`${d.today} / ${d.goal}`, 'выучено слов сегодня (цель)', 'var(--primary)')}
            ${box(learned, 'слов на «Хорошо знаю» и выше', 'var(--status-2)')}
            ${box(reviewedWeek, 'слов повторено за 7 дней', 'var(--status-3)')}</div>`;
    }

    function activityBlock() {
        const d = window.Daily ? Daily.info() : null;
        const raw = readStored('vm_daily');
        const days = raw && raw.days ? raw.days : {};
        const today = new Date();
        const items = [];
        for (let i = DAYS_SHOWN - 1; i >= 0; i--) {
            const dt = new Date(today.getFullYear(), today.getMonth(), today.getDate() - i);
            const k = dayKey(dt);
            const e = days[k];
            items.push({ k, n: e && typeof e.w === 'number' ? e.w : 0, min: e && e.sec ? Math.round(e.sec / 60) : 0, met: Boolean(e && e.met), label: `${dt.getDate()}.${dt.getMonth() + 1}` });
        }
        const goal = d ? d.goal : 5;
        const max = Math.max(goal, ...items.map(x => x.n), 1);
        const total = items.reduce((s, x) => s + x.n, 0);
        const active = items.filter(x => x.n > 0).length;
        const minTotal = items.reduce((s, x) => s + x.min, 0);
        const bars = items.map(x => `<div class="pg-col" title="${x.label}: выучено слов ${x.n}, занятий ${x.min} мин">
            <div class="pg-bar${x.met ? ' met' : ''}" style="height:${Math.round(x.n / max * 100)}%"></div></div>`).join('');
        const goalPos = Math.round(goal / max * 100);
        return `<h3>Активность за ${DAYS_SHOWN} дней</h3>
            <div class="pg-chart"><div class="pg-goal" style="bottom:${goalPos}%" title="Цель дня: ${goal}"></div>${bars}</div>
            <div class="pg-axis"><span>${items[0].label}</span><span>сегодня</span></div>
            <p class="hint">Выучено слов: ${total}, минут занятий: ${minTotal}, активных дней: ${active} из ${DAYS_SHOWN}. Зелёные столбцы: цель дня выполнена, линия: цель (${goal}).</p>`;
    }

    function categoryBlock(all) {
        const rows = CATS.map(([key, label]) => {
            const list = all.filter(w => !w.custom && catGroup(w.category) === key);
            if (!list.length) return '';
            const known = list.filter(w => w.status >= 2).length;
            return `<div class="level-bar-card">
                <div style="display:flex; justify-content:space-between;"><strong>${label}</strong>
                <span>${known} / ${list.length} (${Math.round(known / list.length * 100)}%)</span></div>${statusBar(list)}</div>`;
        }).join('');
        const custom = all.filter(w => w.custom);
        const customRow = custom.length ? `<div class="level-bar-card"><div style="display:flex; justify-content:space-between;"><strong>Свои слова</strong>
            <span>${custom.filter(w => w.status >= 2).length} / ${custom.length}</span></div>${statusBar(custom)}</div>` : '';
        return `<h3>По частям речи</h3>${rows}${customRow}`;
    }

    function forecastBlock(all) {
        const now = Date.now();
        const sched = all.filter(w => w.nextReview && w.status >= 1);
        const overdue = sched.filter(w => w.nextReview <= now).length;
        const start = new Date(); start.setHours(0, 0, 0, 0);
        const days = [];
        for (let i = 0; i < 7; i++) {
            const from = start.getTime() + i * DAY_MS;
            const to = from + DAY_MS;
            const n = sched.filter(w => w.nextReview > now && w.nextReview >= from && w.nextReview < to).length;
            days.push({ n, label: i === 0 ? 'сегодня' : (i === 1 ? 'завтра' : `${new Date(from).getDate()}.${new Date(from).getMonth() + 1}`) });
        }
        const later = sched.filter(w => w.nextReview >= start.getTime() + 7 * DAY_MS).length;
        const max = Math.max(1, overdue, ...days.map(x => x.n));
        const cell = (n, label, cls) => `<div class="pg-fc"><div class="pg-fc-bar${cls ? ' ' + cls : ''}" style="height:${Math.round(n / max * 100)}%"></div>
            <div class="pg-fc-n">${n}</div><div class="pg-fc-l">${label}</div></div>`;
        return `<h3>Прогноз повторений</h3>
            <div class="pg-forecast">${cell(overdue, 'пора', 'late')}${days.map(x => cell(x.n, x.label, '')).join('')}</div>
            <p class="hint">Слова с расписанием: ${sched.length}. Просрочено сейчас: ${overdue}, позже чем через неделю: ${later}.</p>`;
    }

    function hardBlock(all) {
        const hardAll = all.filter(w => typeof isHardWord === 'function' && isHardWord(w))
            .sort((a, b) => (b.wrongCount - a.wrongCount) || (a.status - b.status));
        const hard = hardAll.slice(0, HARD_LIMIT);
        if (!hard.length) return '<h3>Самые трудные слова</h3><p class="hint">Пока нет. Слово попадает сюда, когда ошибок в нём на ' + HARD_MIN + ' больше, чем верных ответов.</p>';
        const st = ['🔴', '🟡', '🔵', '🟢'];
        return `<h3>Самые трудные слова</h3><div class="pg-hard">${hard.map(w => `
            <div class="set-word-row"><div><b>${esc(w.word)}</b> <span class="set-word-meta">${esc(w.level === 'none' ? 'своё' : w.level)} ${st[w.status] || ''}</span><br>
            <span class="set-word-tr">${esc(w.translation)}</span></div>
            <div class="pg-err" title="Ошибок минус верные ответы">✖ ${w.wrongCount}</div></div>`).join('')}</div>
            <p class="hint">Показано ${hard.length} из ${hardAll.length}. Число ошибок уменьшается на каждый верный ответ: слово уйдёт из списка, когда вы его закрепите. Верный ответ на такое слово засчитывается за 0.5 шага: чтобы повысить статус, нужно ответить верно дважды.</p>
            <button class="btn-primary" onclick="repeatHardWords()">🔥 Потренировать трудные слова (${hardAll.length})</button>`;
    }

    function examBlock() {
        if (typeof getExamStatus !== 'function') return '';
        const st = getExamStatus();
        if (!st) return '';
        const need = 80;   // порог предложения экзамена (EXAM_UNLOCK_RATIO в placement.js)
        const pct = Math.round(st.ratio * 100);
        const action = st.ready && st.enough ? '<button class="btn-primary" data-exam-open>Пройти экзамен</button>' : '';
        const note = !st.ready ? `Следующий уровень (${esc(st.next || '—')}) ещё не готов.` :
            `Экзамен ${esc(st.level)} → ${esc(st.next)} предлагается при ${need}% слов уровня на «Хорошо знаю» и выше.`;
        return `<h3>Готовность к экзамену</h3><div class="level-bar-card">
            <div style="display:flex; justify-content:space-between;"><strong>Уровень ${esc(st.level)}</strong><span>${st.known} / ${st.total} (${pct}%)</span></div>
            <div class="progress-track"><div style="width:${Math.min(100, pct)}%; background: var(--primary);"></div></div>
            <p class="hint">${note}</p>${action}</div>`;
    }

    function historyBlock() {
        const h = typeof getLevelHistory === 'function' ? getLevelHistory().slice(-8).reverse() : [];
        const dlg = readStored('vm_dialogs') || {};
        const stars = Object.values(dlg).reduce((s, x) => s + (Number(x) || 0), 0);
        const scenes = (window.DIALOG_SCENES || []).length;
        const rows = h.map(e => {
            const date = new Date(e.at).toLocaleDateString('ru-RU');
            const text = e.type === 'exam' ? `Экзамен ${e.from} → ${e.to}: ${e.correct}/${e.total}, ${e.passed ? 'сдан' : 'не сдан'}`
                : (e.type === 'exam-promote' ? `Переход на уровень ${e.to}` : `Тест уровня: ${e.to}${e.plus ? '+' : ''}`);
            return `<div class="pg-hist"><span>${date}</span><span>${esc(text)}</span></div>`;
        }).join('');
        return `<h3>История и диалоги</h3>${rows || '<p class="hint">Тестов и экзаменов пока не было.</p>'}
            <p class="hint">Диалоги: ${Object.keys(dlg).length} из ${scenes} сцен пройдено, сердечек: ${stars}.</p>`;
    }

    function dialogsBlock() {
        if (!window.DialogsUI || !DialogsUI.stats) return '';
        const rows = DialogsUI.stats();
        if (!rows.length) return '';
        const sum = { good: 0, ok: 0, rude: 0 };
        rows.forEach(r => { sum.good += r.tones.good; sum.ok += r.tones.ok; sum.rude += r.tones.rude; });
        const total = sum.good + sum.ok + sum.rude;
        const pct = n => total ? Math.round(n / total * 100) : 0;
        const list = rows.map(r => {
            const badge = DialogsUI.charBadge(r.id);
            return `<div class="level-bar-card"><div style="display:flex; justify-content:space-between;">
                <strong>${r.emoji} ${esc(r.name)} ${badge ? `<span class="badge">${badge}</span>` : ''}</strong>
                <span>❤️ ${r.hearts} / ${r.max} • диалогов ${r.done} / ${r.scenes}</span></div>
                <div class="progress-track"><div style="width:${Math.round(r.hearts / r.max * 100)}%; background: var(--primary);"></div></div></div>`;
        }).join('');
        const tones = total ? `<p class="hint">Ваши тона в диалогах: 💛 тёплый ${pct(sum.good)}%, 😐 сдержанный ${pct(sum.ok)}%, 🧊 прямой ${pct(sum.rude)}%.</p>`
            : '<p class="hint">Пройдите диалог, и здесь появится статистика ваших тонов.</p>';
        return `<h3>Диалоги по героям</h3>${list}${tones}`;
    }

    function grammarBlock() {
        if (!window.GrammarUI || !GrammarUI.stats) return '';
        const s = GrammarUI.stats();
        if (!s.total) return '';
        const pct = Math.round(s.passed / s.total * 100);
        const rows = s.chapters.map(c => `<div class="level-bar-card pg-gr-ch">
            <div style="display:flex; justify-content:space-between; gap:8px;"><strong>${c.n}. ${esc(c.title)}</strong>
            <span>${c.passed} / ${c.total}${c.good === c.total ? ' ✅' : ''} · ${c.avg}%</span></div>
            <div class="progress-track"><div style="width:${c.avg}%; background: var(--primary);"></div></div></div>`).join('');
        return `<h3>📐 Грамматика</h3>
            <div class="level-bar-card">
                <div style="display:flex; justify-content:space-between;"><strong>Пройдено тем</strong><span>${s.passed} / ${s.total} (${pct}%)</span></div>
                <div class="progress-track"><div style="width:${pct}%; background: var(--status-2);"></div></div>
                <p class="hint">Средний лучший результат по всем темам: ${s.avg}%. На 90% и выше: ${s.good}, на 100%: ${s.perfect}. Глав освоено целиком (все темы на 80%+): ${s.chaptersDone} из ${s.chapters.length}.</p>
            </div>
            <details class="pg-gr-details"><summary>По главам</summary>${rows}</details>
            <p class="hint">Повторение по расписанию: тем к повторению сегодня — ${s.due}, в ближайшие 7 дней — ${s.dueWeek}. Слабых заданий (ошибка ещё не исправлена): ${s.weak}. Темы возвращаются через 1, 3, 7, 14, 30, 60 и 120 дней; ошибка сокращает интервал.</p>
            ${s.due + s.weak ? `<button class="btn-primary" onclick="GrammarUI.startReview()">🔁 Повторение дня по грамматике</button>` : ''}`;
    }

    function render() {
        const el = document.getElementById('progress-extra');
        if (!el) return;
        const all = typeof allWords === 'function' ? allWords() : [];
        el.innerHTML = summaryBlock(all) + activityBlock() + forecastBlock(all) + categoryBlock(all) + hardBlock(all) + examBlock() + grammarBlock() + dialogsBlock() + historyBlock();
    }

    window.renderProgressExtra = render;
})();
