// daily.js — серия дней и цель дня (VocabMaster)
// Считает правильные ответы за день. День засчитывается в серию, когда выполнена цель (по умолчанию 10).
// localStorage: vm_daily = { goal, days: { 'ГГГГ-ММ-ДД': { n, met } }, best }
// API: Daily.add() — +1 правильный ответ; Daily.info(); Daily.render(); Daily.setGoal(n).
(function () {
    'use strict';

    const KEY = 'vm_daily';
    const GOALS = [5, 10, 20, 30, 50];
    const DEFAULT_GOAL = 10;
    const KEEP_DAYS = 120;

    function dayKey(d) {
        const x = d || new Date();
        return `${x.getFullYear()}-${String(x.getMonth() + 1).padStart(2, '0')}-${String(x.getDate()).padStart(2, '0')}`;
    }

    function shiftDay(key, delta) {
        const [y, m, d] = key.split('-').map(Number);
        return dayKey(new Date(y, m - 1, d + delta));
    }

    function load() {
        const v = readStored(KEY);
        const data = { goal: DEFAULT_GOAL, days: {}, best: 0 };
        if (v && typeof v === 'object') {
            if (GOALS.includes(v.goal)) data.goal = v.goal;
            if (v.days && typeof v.days === 'object') {
                Object.keys(v.days).forEach(k => {
                    const e = v.days[k];
                    if (/^\d{4}-\d{2}-\d{2}$/.test(k) && e && typeof e.n === 'number') data.days[k] = { n: e.n, met: Boolean(e.met) };
                });
            }
            if (typeof v.best === 'number') data.best = v.best;
        }
        return data;
    }

    function save(data) {
        const keys = Object.keys(data.days).sort();
        keys.slice(0, Math.max(0, keys.length - KEEP_DAYS)).forEach(k => delete data.days[k]);
        try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* ignore */ }
    }

    // Серия: подряд идущие дни с выполненной целью. Сегодняшний день ещё не обязан быть выполнен:
    // если он не выполнен, серия считается до вчерашнего дня и не сгорает до конца суток.
    function streakOf(data, today) {
        let key = data.days[today] && data.days[today].met ? today : shiftDay(today, -1);
        let n = 0;
        while (data.days[key] && data.days[key].met) { n++; key = shiftDay(key, -1); }
        return n;
    }

    function info() {
        const data = load();
        const today = dayKey();
        const t = data.days[today] || { n: 0, met: false };
        const week = [];
        for (let i = 6; i >= 0; i--) {
            const k = shiftDay(today, -i);
            week.push({ key: k, met: Boolean(data.days[k] && data.days[k].met), n: data.days[k] ? data.days[k].n : 0, today: i === 0 });
        }
        const streak = streakOf(data, today);
        return { goal: data.goal, today: t.n, met: t.met, streak, best: Math.max(data.best, streak), week };
    }

    function add(count) {
        const data = load();
        const today = dayKey();
        const e = data.days[today] || (data.days[today] = { n: 0, met: false });
        e.n += count || 1;
        let justMet = false;
        if (!e.met && e.n >= data.goal) { e.met = true; justMet = true; }
        const s = streakOf(data, today);
        if (s > data.best) data.best = s;
        save(data);
        if (justMet) {
            if (window.Sound) Sound.play('done');
            if (typeof showToast === 'function') showToast(`🎯 Цель дня выполнена! Серия: ${s} ${plural(s)}`, 'success');
        }
        render();
    }

    function setGoal(goal) {
        if (!GOALS.includes(goal)) return;
        const data = load();
        data.goal = goal;
        const e = data.days[dayKey()];
        if (e) e.met = e.n >= goal;   // сегодняшний день пересчитываем под новую цель
        save(data);
        render();
    }

    function plural(n) {
        const m10 = n % 10, m100 = n % 100;
        if (m10 === 1 && m100 !== 11) return 'день';
        if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'дня';
        return 'дней';
    }

    function render() {
        const el = document.getElementById('daily-panel');
        const sel = document.getElementById('daily-goal-select');
        const i = info();
        if (sel && Number(sel.value) !== i.goal) sel.value = String(i.goal);
        if (!el) return;
        const pct = Math.min(100, Math.round(i.today / i.goal * 100));
        const dots = i.week.map(d =>
            `<span class="daily-dot${d.met ? ' met' : ''}${d.today ? ' today' : ''}" title="${d.key}: ${d.n}"></span>`).join('');
        el.innerHTML = `
            <div class="daily-row">
                <div class="daily-streak">🔥 <b>${i.streak}</b> ${plural(i.streak)}<small>рекорд ${i.best}</small></div>
                <div class="daily-goal">
                    <div class="daily-label">Цель дня: <b>${Math.min(i.today, 9999)}</b> / ${i.goal} ${i.met ? '✅' : ''}</div>
                    <div class="daily-bar"><div class="daily-fill${i.met ? ' done' : ''}" style="width:${pct}%"></div></div>
                </div>
                <div class="daily-week" title="Последние 7 дней">${dots}</div>
            </div>`;
    }

    window.Daily = { add, info, render, setGoal, GOALS };

    const sel = document.getElementById('daily-goal-select');
    if (sel) {
        sel.innerHTML = GOALS.map(g => `<option value="${g}">${g} верных ответов в день</option>`).join('');
        sel.addEventListener('change', () => setGoal(Number(sel.value)));
    }
    render();
})();
