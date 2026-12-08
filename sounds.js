// sounds.js — звуковые эффекты и анимации обратной связи (VocabMaster)
// Звуки синтезируются Web Audio API (файлов нет, работает офлайн). Подключается после app.js.
// Настройки: settings.sound (вкл/выкл), settings.volume (0–1), settings.vibrate (вибрация на телефонах).
// API: Sound.feedback('correct'|'wrong'|'hint'), Sound.play(имя), Sound.resetStreak().
(function () {
    'use strict';

    const STREAK_STEP = 5;          // «серия» отмечается каждые 5 верных подряд
    const MASTER_GAIN = 0.28;       // общий запас громкости, чтобы звук не бил по ушам

    // Ноты: [частота Гц, длительность с, задержка с]; тип волны и огибающая задаются в play()
    const SOUNDS = {
        correct: { type: 'triangle', notes: [[659, 0.09, 0], [880, 0.16, 0.08]] },
        wrong:   { type: 'sawtooth', notes: [[196, 0.14, 0], [147, 0.24, 0.12]], gain: 0.7 },
        hint:    { type: 'sine', notes: [[523, 0.16, 0]], gain: 0.8 },
    pop:     { type: 'sine', notes: [[440, 0.07, 0], [494, 0.09, 0.05]], gain: 0.7 },          // нейтральный отклик в диалогах
    warm:    { type: 'triangle', notes: [[523, 0.08, 0], [659, 0.08, 0.07], [784, 0.16, 0.14]], gain: 0.8 },   // тёплый ответ в диалогах
        streak:  { type: 'triangle', notes: [[523, 0.09, 0], [659, 0.09, 0.08], [784, 0.09, 0.16], [1047, 0.22, 0.24]] },
        done:    { type: 'triangle', notes: [[523, 0.12, 0], [659, 0.12, 0.12], [784, 0.12, 0.24], [1047, 0.34, 0.36]] },
        level:   { type: 'triangle', notes: [[523, 0.12, 0], [659, 0.12, 0.12], [784, 0.12, 0.24], [1047, 0.12, 0.36], [784, 0.12, 0.48], [1047, 0.12, 0.6], [1319, 0.45, 0.72]] }
    };
    // Фанфары наград: 4-й элемент ноты задаёт тип волны, 5-й её громкость (аккорды = одинаковая задержка)
    const T = 'triangle', Q = 'square', S = 'sine';
    Object.assign(SOUNDS, {
        // бронза: короткий взлёт
        fan_bronze: { type: T, notes: [[523, 0.1, 0], [659, 0.1, 0.1], [784, 0.1, 0.2], [1047, 0.4, 0.3], [523, 0.4, 0.3, S, 0.6], [784, 0.4, 0.3, S, 0.5]] },
        // серебро: арпеджио и аккорд
        fan_silver: { type: T, notes: [[523, 0.1, 0], [659, 0.1, 0.1], [784, 0.1, 0.2], [1047, 0.12, 0.3], [784, 0.1, 0.42], [1047, 0.55, 0.52],
            [523, 0.55, 0.52, S, 0.6], [659, 0.55, 0.52, S, 0.5], [784, 0.55, 0.52, S, 0.5]] },
        // золото: классическая фанфара «та-та-та-ТААА»
        fan_gold: { type: Q, gain: 0.55, notes: [[392, 0.13, 0], [392, 0.13, 0.16], [392, 0.13, 0.32], [523, 0.55, 0.48],
            [523, 0.2, 0.48, T, 1.3], [659, 0.18, 1.05], [784, 0.18, 1.2], [1047, 0.9, 1.38],
            [523, 0.9, 1.38, T, 1.2], [659, 0.9, 1.38, T, 1.1], [784, 0.9, 1.38, T, 1.1], [1319, 0.9, 1.38, S, 0.5]] },
        // эпик: восходящая гамма и сияющий финал
        fan_epic: { type: Q, gain: 0.5, notes: [[392, 0.1, 0], [440, 0.1, 0.1], [494, 0.1, 0.2], [523, 0.1, 0.3], [587, 0.1, 0.4], [659, 0.1, 0.5], [784, 0.14, 0.6], [1047, 0.2, 0.74],
            [784, 0.14, 0.98], [1047, 0.14, 1.12], [1319, 1.1, 1.28],
            [523, 1.1, 1.28, T, 1.3], [659, 1.1, 1.28, T, 1.2], [784, 1.1, 1.28, T, 1.1], [1047, 1.1, 1.28, T, 1.0],
            [2093, 0.12, 1.5, S, 0.4], [2637, 0.12, 1.65, S, 0.4], [3136, 0.4, 1.8, S, 0.35]] },
        // легенда: самая торжественная, с долгим аккордом
        fan_legend: { type: Q, gain: 0.5, notes: [[392, 0.12, 0], [392, 0.12, 0.18], [392, 0.12, 0.36], [523, 0.4, 0.54], [659, 0.14, 1.05], [784, 0.14, 1.22], [1047, 0.4, 1.4],
            [784, 0.14, 1.9], [1047, 0.14, 2.06], [1319, 0.14, 2.22], [1568, 1.6, 2.4],
            [523, 1.6, 2.4, T, 1.3], [659, 1.6, 2.4, T, 1.2], [784, 1.6, 2.4, T, 1.1], [1047, 1.6, 2.4, T, 1.1], [262, 1.6, 2.4, T, 1.3],
            [2093, 0.15, 2.6, S, 0.4], [2637, 0.15, 2.75, S, 0.4], [3136, 0.15, 2.9, S, 0.4], [4186, 0.5, 3.05, S, 0.3]] },
        // совет «получилось с первого раза»: мягкий «дзынь»
        sparkle: { type: S, gain: 0.8, notes: [[1568, 0.1, 0], [2093, 0.1, 0.07], [2637, 0.25, 0.14]] }
    });

    let ctx = null;
    let streak = 0;

    function cfg() {
        const s = (typeof settings !== 'undefined' && settings) ? settings : {};
        return {
            sound: s.sound !== false,
            volume: typeof s.volume === 'number' ? Math.min(1, Math.max(0, s.volume)) : 0.6,
            vibrate: s.vibrate !== false
        };
    }

    function getCtx() {
        if (ctx) return ctx;
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        try { ctx = new AC(); } catch (e) { ctx = null; }
        return ctx;
    }

    function play(name) {
        const c = cfg();
        const def = SOUNDS[name];
        if (!c.sound || !def || c.volume <= 0) return;
        const ac = getCtx();
        if (!ac) return;
        if (ac.state === 'suspended') ac.resume().catch(() => {});
        // во время озвучки слова эффект тише, чтобы не заглушать голос
        const speaking = 'speechSynthesis' in window && window.speechSynthesis.speaking;
        const peak = MASTER_GAIN * c.volume * (def.gain || 1) * (speaking ? 0.5 : 1);
        const t0 = ac.currentTime + 0.01;
        def.notes.forEach(([freq, dur, delay, type, vol]) => {
            const osc = ac.createOscillator();
            const g = ac.createGain();
            osc.type = type || def.type;
            osc.frequency.setValueAtTime(freq, t0 + delay);
            g.gain.setValueAtTime(0.0001, t0 + delay);
            g.gain.exponentialRampToValueAtTime(Math.max(0.0002, peak * (vol || 1)), t0 + delay + 0.012);
            g.gain.exponentialRampToValueAtTime(0.0001, t0 + delay + dur);
            osc.connect(g).connect(ac.destination);
            osc.start(t0 + delay);
            osc.stop(t0 + delay + dur + 0.02);
        });
    }

    function vibrate(pattern) {
        if (!cfg().vibrate || !navigator.vibrate) return;
        if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return;   // браузер блокирует вибрацию до первого касания
        try { navigator.vibrate(pattern); } catch (e) { /* ignore */ }
    }

    // Анимация карточки: класс fx-ok / fx-bad на 600 мс
    function flash(el, ok) {
        if (!el) return;
        el.classList.remove('fx-ok', 'fx-bad');
        void el.offsetWidth;   // перезапуск анимации
        el.classList.add(ok ? 'fx-ok' : 'fx-bad');
        clearTimeout(el._fxTimer);
        el._fxTimer = setTimeout(() => el.classList.remove('fx-ok', 'fx-bad'), 650);
    }

    function streakPopup(n) {
        const el = document.createElement('div');
        el.className = 'streak-pop';
        el.textContent = `🔥 ${n} подряд!`;
        document.body.appendChild(el);
        setTimeout(() => el.remove(), 1400);
    }

    // Единая точка обратной связи на ответ
    function feedback(result, target) {
        const arena = target || document.getElementById('arena-content');
        if (result === 'correct') {
            streak++;
            const milestone = streak % STREAK_STEP === 0;
            play(milestone ? 'streak' : 'correct');
            vibrate(15);
            flash(arena, true);
            if (milestone) streakPopup(streak);
        } else if (result === 'wrong') {
            streak = 0;
            play('wrong');
            vibrate([40, 30, 40]);
            flash(arena, false);
        } else {
            play('hint');
        }
    }

    window.Sound = { play, feedback, flash, resetStreak() { streak = 0; }, vibrate };

    // ---------- настройки ----------
    function syncSettingsUi() {
        const c = cfg();
        const on = document.getElementById('sound-toggle');
        const vol = document.getElementById('sound-volume');
        const vib = document.getElementById('vibrate-toggle');
        if (on) on.checked = c.sound;
        if (vol) vol.value = c.volume;
        if (vib) {
            const supported = Boolean(navigator.vibrate);
            vib.checked = supported && c.vibrate;
            vib.disabled = !supported;
            const note = document.getElementById('vibrate-note');
            if (note) note.classList.toggle('hidden', supported);
        }
    }

    function bindSettings() {
        const on = document.getElementById('sound-toggle');
        const vol = document.getElementById('sound-volume');
        const vib = document.getElementById('vibrate-toggle');
        const save = () => { if (typeof saveSettings === 'function') saveSettings(); };
        if (on) on.addEventListener('change', () => { settings.sound = on.checked; save(); if (on.checked) play('correct'); });
        if (vol) {
            vol.addEventListener('input', () => { settings.volume = Number(vol.value); });
            vol.addEventListener('change', () => { save(); play('correct'); });
        }
        if (vib) vib.addEventListener('change', () => { settings.vibrate = vib.checked; save(); if (vib.checked) vibrate(30); });
        const test = document.getElementById('sound-test-btn');
        if (test) test.addEventListener('click', () => { play('correct'); setTimeout(() => play('wrong'), 450); });
        if (typeof openSettings === 'function') {
            const original = openSettings;
            window.openSettings = function () { original.apply(this, arguments); syncSettingsUi(); };
        }
    }

    bindSettings();
    syncSettingsUi();
})();
