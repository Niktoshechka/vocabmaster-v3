// daily.js — серия дней и цель дня (VocabMaster)
// Цель дня считается в выученных словах: слово засчитывается (один раз в день), когда его статус вырос
// (например, «Незнакомо» → «Знакомо»). Плюс считается время занятий (активные минуты).
// День попадает в серию, когда выучено нужное число слов. Число слов зависит от выбранных минут в день.
// localStorage: vm_daily = { minutes, chosen, days: { 'ГГГГ-ММ-ДД': { n, w, ids, sec, met } }, best }
//   n — верные ответы, w — выученные слова, ids — их id (чтобы не считать дважды), sec — секунды занятий.
// API: Daily.learned(id); Daily.add(); Daily.info(); Daily.render(); Daily.setMinutes(m); Daily.isChosen();
//      Daily.sessionSize() — сколько слов брать в «Большую тренировку»; Daily.resetProgress().
(function () {
    'use strict';

    const KEY = 'vm_daily';
    // минуты в день → цель по новым словам за день и размер одной «Большой тренировки»
    const PLANS = {
        5: { goal: 3, session: 3 },
        10: { goal: 5, session: 5 },
        15: { goal: 8, session: 8 },
        20: { goal: 10, session: 10 },
        30: { goal: 15, session: 10 }
    };
    const MINUTES = [5, 10, 15, 20, 30];
    const DEFAULT_MINUTES = 10;
    const KEEP_DAYS = 120;
    const TICK_MS = 5000;          // шаг учёта времени
    const IDLE_MS = 30000;         // без действий дольше этого время не идёт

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
        const data = { minutes: DEFAULT_MINUTES, chosen: false, days: {}, best: 0 };
        if (v && typeof v === 'object') {
            if (MINUTES.includes(v.minutes)) { data.minutes = v.minutes; data.chosen = Boolean(v.chosen); }
            if (v.days && typeof v.days === 'object') {
                Object.keys(v.days).forEach(k => {
                    const e = v.days[k];
                    if (/^\d{4}-\d{2}-\d{2}$/.test(k) && e && typeof e.n === 'number') {
                        data.days[k] = {
                            n: e.n,
                            w: typeof e.w === 'number' ? e.w : 0,
                            ids: Array.isArray(e.ids) ? e.ids.filter(x => typeof x === 'string') : [],
                            sec: typeof e.sec === 'number' ? e.sec : 0,
                            met: Boolean(e.met)
                        };
                    }
                });
            }
            if (typeof v.best === 'number') data.best = v.best;
        }
        return data;
    }

    function save(data) {
        const keys = Object.keys(data.days).sort();
        keys.slice(0, Math.max(0, keys.length - KEEP_DAYS)).forEach(k => delete data.days[k]);
        // id выученных слов нужны только за сегодня
        const today = dayKey();
        keys.forEach(k => { if (k !== today && data.days[k]) data.days[k].ids = []; });
        try { localStorage.setItem(KEY, JSON.stringify(data)); } catch (e) { /* ignore */ }
    }

    function todayEntry(data) {
        const today = dayKey();
        return data.days[today] || (data.days[today] = { n: 0, w: 0, ids: [], sec: 0, met: false });
    }

    // Серия: подряд идущие дни с выполненной целью. Сегодняшний день ещё не обязан быть выполнен:
    // если он не выполнен, серия считается до вчерашнего дня и не сгорает до конца суток.
    function streakOf(data, today) {
        let key = data.days[today] && data.days[today].met ? today : shiftDay(today, -1);
        let n = 0;
        while (data.days[key] && data.days[key].met) { n++; key = shiftDay(key, -1); }
        return n;
    }

    // ---------- время и слова текущей сессии (с открытия страницы) ----------
    let session = { sec: 0, words: 0 };
    let pendingSec = 0;       // накоплено, но ещё не записано
    let lastAct = Date.now();

    function flushTime() {
        if (!pendingSec) return;
        const data = load();
        const e = todayEntry(data);
        e.sec += pendingSec;
        pendingSec = 0;
        save(data);
    }

    function info() {
        const data = load();
        const today = dayKey();
        const t = data.days[today] || { n: 0, w: 0, sec: 0, met: false };
        const plan = PLANS[data.minutes];
        const week = [];
        for (let i = 6; i >= 0; i--) {
            const k = shiftDay(today, -i);
            const e = data.days[k];
            week.push({ key: k, met: Boolean(e && e.met), n: e ? e.n : 0, w: e ? e.w : 0, today: i === 0 });
        }
        const streak = streakOf(data, today);
        return {
            minutes: data.minutes, chosen: data.chosen,
            goal: plan.goal, sessionSize: plan.session,
            today: t.w, answers: t.n, met: t.met,
            sec: t.sec + pendingSec, session: { sec: session.sec, words: session.words },
            streak, best: Math.max(data.best, streak), week
        };
    }

    function afterChange(data, justMet) {
        const s = streakOf(data, dayKey());
        if (s > data.best) data.best = s;
        save(data);
        if (justMet) {
            if (window.Sound) Sound.play('done');
            if (typeof showToast === 'function') showToast(`🎯 Цель дня выполнена! Серия: ${s} ${plural(s)}`, 'success');
        }
        render();
    }

    // Слово выучено (статус вырос): считаем один раз за день
    function learned(id) {
        if (!id) return;
        const data = load();
        const e = todayEntry(data);
        if (e.ids.includes(id)) return;
        e.ids.push(id);
        e.w = e.ids.length;
        session.words++;
        let justMet = false;
        if (!e.met && e.w >= PLANS[data.minutes].goal) { e.met = true; justMet = true; }
        afterChange(data, justMet);
    }

    // Верный ответ или реплика в диалоге: учитываем в статистике, цель дня от них не зависит
    function add(count) {
        const data = load();
        todayEntry(data).n += count || 1;
        save(data);
    }

    function setMinutes(m) {
        m = Number(m);
        if (!MINUTES.includes(m)) return;
        const data = load();
        data.minutes = m;
        data.chosen = true;
        const e = data.days[dayKey()];
        if (e) e.met = e.w >= PLANS[m].goal;   // сегодняшний день пересчитываем под новую цель
        afterChange(data, false);
    }

    function isChosen() { return load().chosen; }

    // Полный сброс прогресса: дни, серия, рекорд. Выбранные минуты остаются.
    function resetProgress() {
        const data = load();
        data.days = {};
        data.best = 0;
        pendingSec = 0;
        session = { sec: 0, words: 0 };
        save(data);
        render();
    }

    function plural(n) {
        const m10 = n % 10, m100 = n % 100;
        if (m10 === 1 && m100 !== 11) return 'день';
        if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'дня';
        return 'дней';
    }

    function pluralWords(n) {
        const m10 = n % 10, m100 = n % 100;
        if (m10 === 1 && m100 !== 11) return 'слово';
        if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return 'слова';
        return 'слов';
    }

    function fmtMin(sec) {
        const m = Math.floor(sec / 60);
        return m < 1 ? '<1' : String(m);
    }

    function render() {
        const el = document.getElementById('daily-panel');
        const sel = document.getElementById('daily-goal-select');
        const i = info();
        if (sel && Number(sel.value) !== i.minutes) sel.value = String(i.minutes);
        document.querySelectorAll('[data-big-size]').forEach(n => { n.textContent = String(i.sessionSize); });
        if (!el) return;
        const pct = Math.min(100, Math.round(i.today / i.goal * 100));
        const timePct = Math.min(100, Math.round(i.sec / 60 / i.minutes * 100));
        const dots = i.week.map(d =>
            `<span class="daily-dot${d.met ? ' met' : ''}${d.today ? ' today' : ''}" title="${d.key}: ${d.w} ${pluralWords(d.w)}"></span>`).join('');
        el.innerHTML = `
            <div class="daily-row">
                <div class="daily-streak">🔥 <b>${i.streak}</b> ${plural(i.streak)}<small>рекорд ${i.best}</small></div>
                <div class="daily-goal">
                    <div class="daily-label">Цель дня: выучено <b>${Math.min(i.today, 9999)}</b> / ${i.goal} ${pluralWords(i.goal)} ${i.met ? '✅' : ''}</div>
                    <div class="daily-bar"><div class="daily-fill${i.met ? ' done' : ''}" style="width:${pct}%"></div></div>
                    <div class="daily-sub">⏱ ${fmtMin(i.sec)} / ${i.minutes} мин · за эту сессию: ${i.session.words} ${pluralWords(i.session.words)}, ${fmtMin(i.session.sec)} мин</div>
                    <div class="daily-bar daily-bar-time"><div class="daily-fill time" style="width:${timePct}%"></div></div>
                </div>
                <div class="daily-week" title="Последние 7 дней">${dots}</div>
            </div>`;
    }

    // ---------- учёт времени: идёт только когда страница открыта и были действия ----------
    ['pointerdown', 'keydown', 'touchstart', 'scroll'].forEach(ev =>
        document.addEventListener(ev, () => { lastAct = Date.now(); }, { passive: true, capture: true }));
    let tickCount = 0;
    setInterval(() => {
        if (document.hidden || Date.now() - lastAct > IDLE_MS) return;
        const step = TICK_MS / 1000;
        pendingSec += step;
        session.sec += step;
        tickCount++;
        if (tickCount % 6 === 0) { flushTime(); render(); }   // раз в 30 секунд
    }, TICK_MS);
    document.addEventListener('visibilitychange', () => { if (document.hidden) flushTime(); });
    window.addEventListener('pagehide', flushTime);

    window.Daily = { add, learned, info, render, setMinutes, isChosen, resetProgress, MINUTES, PLANS, pluralWords, sessionSize: () => info().sessionSize };

    const sel = document.getElementById('daily-goal-select');
    if (sel) {
        sel.innerHTML = MINUTES.map(m => `<option value="${m}">${m} минут в день (≈${PLANS[m].goal} ${pluralWords(PLANS[m].goal)})</option>`).join('');
        sel.addEventListener('change', () => setMinutes(Number(sel.value)));
    }
    render();
    if (typeof window.askDailyTime === 'function') window.askDailyTime();   // первый запуск: спросить минуты в день
})();
