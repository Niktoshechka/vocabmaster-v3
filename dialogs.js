// dialogs.js — вкладка «Диалоги»: галерея персонажей, история персонажа, сцены с озвучкой (VocabMaster)
// Подключается после dialog_chars.js и файлов сцен (dialog_scenes*.js, dialog_tones.js, dialog_ext.js). Не зависит от тренажёров.
// Навигация: галерея → страница персонажа (описание, темы, список диалогов) → диалог.
// В диалогах нет правильных и неправильных ответов, есть тон реплики (ключи q в сценах: good, ok, rude).
(function () {
    'use strict';

    const STORE_KEY = 'vm_dialogs';
    const VOICE_KEY = 'vm_dialog_voice';
    const SLOW_KEY = 'vm_dialog_slow';       // озвучка медленнее
    const SPEAK_KEY = 'vm_dialog_speak';     // режим «говорю сам»
    const UNLOCK_KEY = 'vm_dialog_unlock';   // открыть все диалоги без последовательности
    const STATS_KEY = 'vm_dialog_stats';     // выбранные тона по персонажам
    const getFlag = k => { try { return localStorage.getItem(k) === '1'; } catch (e) { return false; } };
    const setFlag = (k, on) => { try { localStorage.setItem(k, on ? '1' : '0'); } catch (e) { /* ignore */ } };

    // Тон двигает «симпатию» собеседника (0–100, старт 50). Размер шага зависит от длины сцены: base / число реплик.
    const TONES = {
        good: { name: 'Тёплый тон', icon: '💛', base: 60, hint: 'симпатия растёт' },
        ok:   { name: 'Сдержанный тон', icon: '😐', base: 15, hint: 'симпатия почти не меняется' },
        rude: { name: 'Прямой тон', icon: '🧊', base: -30, hint: 'симпатия немного снижается' }
    };
    const SYM_START = 50;
    const HEART_AT = [75, 45];          // симпатия для 3 и 2 сердечек (иначе 1)
    const YOU_EMOTION = { good: 'happy', ok: 'neutral', rude: 'neutral' };       // Бо в момент своей реплики
    const YOU_AFTER = { good: 'happy', ok: 'neutral', rude: 'embarrassed' };     // Бо после реакции собеседника
    // Мимика Бо: как он слушает реплику собеседника и как реагирует на его ответ
    const BO_LISTEN = { happy: 'happy', sad: 'sad', angry: 'surprised', surprised: 'surprised', embarrassed: 'embarrassed', neutral: 'neutral' };
    function boMirror(npcEmotion, q) {
        if (npcEmotion === 'happy') return 'happy';
        if (npcEmotion === 'surprised') return 'surprised';
        if (npcEmotion === 'angry' || npcEmotion === 'embarrassed') return 'embarrassed';
        if (npcEmotion === 'sad') return q === 'good' ? 'sad' : 'embarrassed';
        return YOU_AFTER[q] || 'neutral';
    }
    // Лёгкая анимация лица: радость подпрыгивает, смущение покачивается
    function animateBo(arena, emotion) {
        const face = arena.querySelector('.dlg-char:last-child .dlg-face');
        if (!face) return;
        if (emotion === 'happy') face.classList.add('dlg-bounce');
        else if (emotion === 'embarrassed' || emotion === 'sad') face.classList.add('dlg-sway');
        else if (emotion === 'surprised') face.classList.add('dlg-pop-in');
    }
    const END_NOTE = {
        3: 'Отличный контакт: собеседник расположен к вам.',
        2: 'Нормальный контакт: разговор прошёл ровно.',
        1: 'Разговор вышел прохладным. Попробуйте другой тон и посмотрите, как изменится реакция.'
    };
    const YOU = 'bo';
    const LEVEL_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];

    const art = () => window.DialogArt;
    const chars = () => window.DIALOG_CHARS || {};
    const faceSvg = (id, emotion) => (art() ? art().charSvg(id, emotion) : '');
    const el = id => document.getElementById(id);

    // ---------- голоса ----------
    // Профиль голоса: пол (f/m), высота и скорость. Реальный голос выбирается из установленных в системе английских.
    const PROFILES = {
        mia: { g: 'f', pitch: 1.15, rate: 1.0 }, max: { g: 'm', pitch: 0.95, rate: 1.08 }, rosa: { g: 'f', pitch: 0.88, rate: 0.9 },
        leo: { g: 'm', pitch: 1.15, rate: 1.05 }, sofia: { g: 'f', pitch: 1.05, rate: 1.0 }, kristofer: { g: 'm', pitch: 0.72, rate: 0.95 },
        karl: { g: 'm', pitch: 1.0, rate: 1.1 }, zara: { g: 'f', pitch: 1.22, rate: 1.05 }, robert: { g: 'm', pitch: 0.85, rate: 0.95 },
        oliver: { g: 'm', pitch: 0.68, rate: 0.85 }, bo: { g: 'm', pitch: 1.35, rate: 1.0 }
    };
    const FEMALE_RE = /female|zira|aria|jenny|samantha|hazel|susan|libby|sonia|emma|karen|moira|tessa|victoria|serena|fiona|catherine|heather|michelle|natasha|ava\b|allison|joanna|kendra|kimberly|salli|ivy|amy|nicky|martha|google us english|google uk english female/i;
    const MALE_RE = /\bmale\b|david|mark|guy|ryan|daniel|george|james|alex|fred|thomas|oliver|arthur|brian|eric|christopher|roger|steffan|aaron|gordon|matthew|justin|joey|kevin|google uk english male/i;

    // Шуточные («поющие», «космические») и роботизированные голоса Apple: в диалогах не используем.
    // Проверяем и voiceURI: на русском iPhone названия таких голосов могут быть переведены.
    const ODD_URI_RE = /com\.apple\.eloquence|com\.apple\.speech\.synthesis\.voice\.(?!alex)/i;
    const ODD_NAME_RE = /\b(albert|bad news|bahh|bells|boing|bubbles|cellos|eddy|flo|fred|good news|grandma|grandpa|jester|junior|kathy|organ|ralph|reed|rocko|sandy|shelley|superstar|trinoids|whisper|wobble|zarvox)\b/i;
    const isOddVoice = v => ODD_URI_RE.test(v.voiceURI || '') || ODD_NAME_RE.test(v.name || '');

    // Обычные голоса Apple, Windows, Edge и Chrome. Если на устройстве есть хоть один из них, берём только такие.
    // На Android названия другие: там читает голос по умолчанию.
    const STANDARD_RE = /\b(samantha|daniel|karen|moira|tessa|aaron|arthur|catherine|gordon|martha|nicky|alex|david|zira|mark|hazel|susan|george|aria|jenny|guy|ryan|sonia|libby)\b|google (us|uk) english/i;

    function voiceOn() { try { return localStorage.getItem(VOICE_KEY) !== '0'; } catch (e) { return true; } }
    function setVoiceOn(on) { try { localStorage.setItem(VOICE_KEY, on ? '1' : '0'); } catch (e) { /* ignore */ } if (!on) stopSpeech(); }
    function stopSpeech() {
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        if (recAudio) { const a = recAudio; recAudio = null; a.pause(); if (a._fin) a._fin(); }
    }

    // ---------- записанные голоса (Piper, VCTK) ----------
    // audio/dialogs/<FNV-1a от "<герой>|<текст>">.mp3, список в manifest.json (делает D:\piper-work\gen_dialogs.py).
    // Голоса закреплены за героями: по умолчанию всегда звучат записи. Переключатель «📱 Голос устройства»
    // (vm_dialog_device = '1', в шапке диалога и в настройках) включает голоса телефона — на случай, если записи
    // не грузятся. Реплику без записи или с ошибкой загрузки и так читает голос устройства.
    const DEVICE_KEY = 'vm_dialog_device';
    const deviceMode = () => getFlag(DEVICE_KEY);
    function setDeviceMode(on) { setFlag(DEVICE_KEY, on); stopSpeech(); const cb = document.getElementById('dialog-device-voice'); if (cb) cb.checked = on; }
    const hasRecorded = () => Boolean(recSet && recSet.size);
    const useDevice = () => deviceMode() || !hasRecorded();
    let recSet = null, recAudio = null;
    function loadRecorded() {
        if (recSet) return;
        recSet = new Set();
        fetch('audio/dialogs/manifest.json').then(r => r.ok ? r.json() : []).then(list => { recSet = new Set(list); }).catch(() => {});
    }
    function recUrl(text, id) {
        if (useDevice() || typeof recordedHash !== 'function') return null;
        const h = recordedHash(id + '|' + String(text).trim());
        return recSet.has(h) ? `audio/dialogs/${h}.mp3${typeof RECORDED_V === 'string' ? RECORDED_V : ''}` : null;
    }
    // Promise: true — запись отыграла, false — не получилось (тогда читает голос устройства)
    function playRec(url, rate) {
        return new Promise(resolve => {
            let a;
            try { a = new Audio(url); } catch (e) { resolve(false); return; }
            let done = false, started = false;
            const fin = ok => { if (done) return; done = true; if (recAudio === a) recAudio = null; resolve(ok); };
            a._fin = () => fin(true);   // остановили вручную: дальше не читаем
            a.playbackRate = Math.min(2, Math.max(0.5, rate));
            a.onplaying = () => { started = true; };
            a.onended = () => fin(true);
            a.onerror = () => fin(started);
            recAudio = a;
            const p = a.play();
            if (p && p.catch) p.catch(() => fin(false));
        });
    }
    const hash = s => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };

    // Голоса, которые на этом устройстве молчат (есть в списке, но не скачаны или сломаны): больше не назначаем.
    const BAD_KEY = 'vm_dialog_badvoices';
    function badVoices() { try { return new Set(JSON.parse(localStorage.getItem(BAD_KEY)) || []); } catch (e) { return new Set(); } }
    function setBadVoice(uri, bad) {
        if (!uri) return;
        const s = badVoices();
        if (bad) s.add(uri); else s.delete(uri);
        try { localStorage.setItem(BAD_KEY, JSON.stringify(Array.from(s))); } catch (e) { /* ignore */ }
    }

    function voicePool(gender) {
        if (!('speechSynthesis' in window)) return [];
        const accent = (typeof settings !== 'undefined' && settings && settings.accent) ? String(settings.accent).toLowerCase() : 'en-us';
        const bad = badVoices();
        let all = window.speechSynthesis.getVoices().filter(v => String(v.lang).replace('_', '-').toLowerCase().startsWith('en') && !bad.has(v.voiceURI));
        const normal = all.filter(v => !isOddVoice(v));
        if (normal.length) all = normal;
        const standard = all.filter(v => STANDARD_RE.test(v.name));
        if (!standard.length) return [];   // незнакомые голоса не назначаем: пусть читает голос телефона по умолчанию
        all = standard;
        const same = all.filter(v => String(v.lang).replace('_', '-').toLowerCase() === accent);
        if (same.length) all = same.concat(all.filter(v => !same.includes(v)));
        const f = all.filter(v => FEMALE_RE.test(v.name));
        const m = all.filter(v => !FEMALE_RE.test(v.name) && MALE_RE.test(v.name));
        const pool = gender === 'f' ? f : m;
        return pool.length ? pool : all;
    }

    // Голос, выбранный вручную для персонажа (хранится на этом устройстве)
    const CHOICE_KEY = 'vm_dialog_voices';
    function voiceChoices() { try { return JSON.parse(localStorage.getItem(CHOICE_KEY)) || {}; } catch (e) { return {}; } }
    function setVoiceChoice(id, uri) {
        const all = voiceChoices();
        if (uri) all[id] = uri; else delete all[id];
        try { localStorage.setItem(CHOICE_KEY, JSON.stringify(all)); } catch (e) { /* ignore */ }
        setBadVoice(uri, false);   // выбран вручную: даём голосу ещё один шанс
    }
    // Что предлагать в списке: все английские голоса устройства, кроме шуточных
    function listVoices() {
        if (!('speechSynthesis' in window)) return [];
        return window.speechSynthesis.getVoices()
            .filter(v => String(v.lang).toLowerCase().startsWith('en') && !isOddVoice(v))
            .sort((a, b) => a.name.localeCompare(b.name));
    }

    function voiceFor(id, avoid) {
        const uri = voiceChoices()[id];
        const chosen = uri && !badVoices().has(uri) ? listVoices().find(v => v.voiceURI === uri) : null;
        if (chosen) return chosen;
        const p = PROFILES[id] || PROFILES.mia;
        let pool = voicePool(p.g);
        if (avoid) pool = pool.filter(v => v !== avoid);
        if (!pool.length) pool = voicePool(p.g);
        return pool.length ? pool[hash(id) % pool.length] : null;
    }

    // Озвучивает реплику голосом персонажа. Возвращает Promise, который завершается по окончании (или по таймауту).
    function say(text, id, avoid) {
        if (!voiceOn() || !text) return Promise.resolve();
        stopSpeech();
        const url = recUrl(text, id);
        if (url) {
            // запись: темп как в настройках и «Медленно»; свой темп героя уже заложен в записи
            const rate = ((typeof settings !== 'undefined' && settings && settings.rate) || 1) * (getFlag(SLOW_KEY) ? 0.7 : 1);
            return playRec(url, rate).then(ok => ok ? undefined : sayTts(text, id, avoid));
        }
        return sayTts(text, id, avoid);
    }

    function sayTts(text, id, avoid) {
        return new Promise(resolve => {
            if (!('speechSynthesis' in window)) { resolve(); return; }
            const synth = window.speechSynthesis;
            synth.cancel();
            const p = PROFILES[id] || {};
            const v = voiceFor(id, avoid);
            const accent = (typeof settings !== 'undefined' && settings && settings.accent) || 'en-US';
            const rate = (p.rate || 1) * ((typeof settings !== 'undefined' && settings && settings.rate) || 1) * (getFlag(SLOW_KEY) ? 0.7 : 1);
            let done = false, timer = null, watch = null;
            const fin = () => { if (!done) { done = true; clearTimeout(timer); clearTimeout(watch); resolve(); } };
            timer = setTimeout(fin, 2500 + text.length * 95);   // запасной выход: в некоторых браузерах onend не приходит

            // voice: голос или null (голос телефона по умолчанию). badIfOk: этот голос молчал — если без него
            // речь пошла, значит виноват голос: запоминаем и больше его не назначаем.
            function speak(voice, badIfOk) {
                const u = new SpeechSynthesisUtterance(text);
                u.lang = voice ? voice.lang : accent;
                if (voice) u.voice = voice;
                u.pitch = 1;   // сдвиг высоты на части телефонов даёт «пение» и электрический звук
                u.rate = rate;
                let started = false;
                const t0 = Date.now();
                const ok = () => { if (!started) { started = true; clearTimeout(watch); if (badIfOk) setBadVoice(badIfOk, true); } };
                // голос молчит: ошибка до начала, мгновенный «конец» без начала или тишина 2 с
                const failed = () => {
                    clearTimeout(watch);
                    if (done || started) return;
                    if (voice) { retrying = true; synth.cancel(); speak(null, voice.voiceURI); } else fin();
                };
                let retrying = false;
                u.onstart = ok;
                u.onend = () => { if (retrying) return; if (!started && voice && Date.now() - t0 < 400) failed(); else { ok(); fin(); } };
                u.onerror = e => {
                    const err = e && e.error;
                    if (err === 'interrupted' || err === 'canceled') { if (!retrying) fin(); return; }   // прервали: следующая реплика или наш повтор
                    if (!started && voice && err !== 'not-allowed') failed(); else fin();
                };
                if (voice) watch = setTimeout(() => { if (!started && !synth.speaking) failed(); }, 2000);
                synth.speak(u);
            }
            speak(v, null);
        });
    }

    // ---------- данные и прогресс ----------
    function loadProgress() { const v = readStored(STORE_KEY); return v && typeof v === 'object' ? v : {}; }
    function saveStars(id, stars) {
        const p = loadProgress();
        if (!p[id] || p[id] < stars) p[id] = stars;
        try { localStorage.setItem(STORE_KEY, JSON.stringify(p)); } catch (e) { /* ignore */ }
        if (window.Achv) Achv.schedule();
    }
    function heartsFor(sym) { return sym >= HEART_AT[0] ? 3 : (sym >= HEART_AT[1] ? 2 : 1); }
    const clampSym = v => Math.max(0, Math.min(100, v));
    const heartsText = n => '❤️'.repeat(n) + '🤍'.repeat(3 - n);
    const toneDelta = (q, turns) => Math.round((TONES[q] || TONES.ok).base / Math.max(1, turns));

    function validScene(s) {
        return s && Array.isArray(s.turns) && s.turns.length > 0 && chars()[s.npc] &&
            s.turns.every(t => t.npc && t.npc.text && Array.isArray(t.options) && t.options.length >= 2);
    }
    function allScenes() { return (window.DIALOG_SCENES || []).filter(validScene); }
    function levelsOfUser() { return typeof userPoolLevels === 'function' ? userPoolLevels() : null; }
    const levelRank = l => LEVEL_ORDER.indexOf(l);

    // ---------- отрисовка сцены ----------
    let runId = 0;
    let curChar = '';

    let kwRe = null;     // слова текущей сцены для подсветки
    let kwWords = [];

    function setKeywords(words) {
        kwWords = (Array.isArray(words) ? words : []).map(w => String(w).toLowerCase()).filter(Boolean);
        kwRe = kwWords.length
            ? new RegExp('\\b(?:' + kwWords.map(w => w.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')).join('|') + ')\\w*', 'gi')
            : null;
    }
    function highlight(text) {
        const safe = esc(text);
        if (!kwRe) return safe;
        return safe.replace(kwRe, m => {
            const low = m.toLowerCase();
            const base = kwWords.find(w => low.startsWith(w)) || low;
            return `<span class="dlg-kw" data-kw="${esc(base)}" title="Слово сцены: нажмите, чтобы узнать перевод">${m}</span>`;
        });
    }
    function dictTranslation(base) {
        if (typeof allWords !== 'function') return '';
        const w = allWords().find(x => !x.custom && String(x.word).toLowerCase() === base);
        return w ? w.translation : '';
    }

    function bubble(text, ru, who, showRu) {
        const side = who.indexOf('you') !== -1 ? 'you' : 'npc';
        return `<div class="dlg-bubble ${who}">
            <div class="dlg-text">${highlight(text)}
                <button class="speak-btn" data-replay="${esc(text)}" data-who="${side}" title="Повторить голосом героя">🔁</button></div>
            ${ru ? `<div class="dlg-ru${showRu ? '' : ' hidden'}">${esc(ru)}</div>` : ''}</div>`;
    }

    function stageHtml(scene, speaker, emo) {
        // speaker: 'npc' | 'you'; говорящий крупнее, слушающий приглушён; фон принадлежит собеседнику
        const e = emo || {};
        const npc = chars()[scene.npc] || { name: '' };
        const mk = (id, who, emotion, label) => `<div class="dlg-char ${speaker === who ? 'speaking' : 'listening'}">
            ${faceSvg(id, emotion)}<div class="dlg-name">${esc(label)}</div></div>`;
        return `<div class="dlg-stage">${art() ? art().bgSvg(scene.npc) : ''}
            ${mk(scene.npc, 'npc', e.npc, npc.name)}${mk(YOU, 'you', e.you, 'Бо (вы)')}</div>`;
    }

    // opts (для сериала, series.js): { onFinish(hearts), exitLabel, outro: { text, ru } }
    function renderDialog(scene, arena, onExit, opts) {
        opts = opts || {};
        const my = ++runId;
        const alive = () => my === runId && arena.isConnected;
        const showRu = ['A1', 'A2'].includes(scene.level);
        const st = { turn: 0, sym: SYM_START, picks: [] };
        const npcInfo = chars()[scene.npc];
        const total = scene.turns.length;
        let npcVoice = voiceFor(scene.npc);
        let voicesOpen = false;
        let ruOn = showRu;
        stopSpeech();
        setKeywords(scene.words);
        arena.onclick = ev => {
            const t = ev.target.closest ? ev.target.closest('[data-replay], .dlg-kw') : null;
            if (!t) return;
            if (t.dataset.replay) {
                const you = t.dataset.who === 'you';
                say(t.dataset.replay, you ? YOU : scene.npc, you ? npcVoice : undefined);
            } else if (t.dataset.kw) {
                const tr = dictTranslation(t.dataset.kw);
                if (typeof showToast === 'function') showToast(tr ? `${t.dataset.kw} — ${tr}` : t.dataset.kw, 'info');
                say(t.dataset.kw, scene.npc);
            }
        };

        function voicePanelHtml() {
            const list = listVoices(), saved = voiceChoices();
            if (!list.length) return '<p class="trainer-hint">На этом устройстве не нашлось английских голосов для выбора.</p>';
            const row = (id, label) => `<label class="dlg-voice-row"><span>${esc(label)}</span>
                <select data-voice-for="${esc(id)}"><option value="">Авто</option>${list.map(v =>
                    `<option value="${esc(v.voiceURI)}"${saved[id] === v.voiceURI ? ' selected' : ''}>${esc(v.name)} (${esc(v.lang)})</option>`).join('')}</select></label>`;
            return row(scene.npc, npcInfo.name) + row(YOU, 'Бо (вы)') + '<p class="trainer-hint">Выберите голос, и он сразу произнесёт пример.</p>';
        }

        function head() {
            return `<div class="dlg-head"><span class="badge">${esc(scene.level)} • ${scene.emoji || '💬'} ${esc(scene.title)}</span>
                <span class="dlg-step">${esc(npcInfo.name)} • реплика ${Math.min(st.turn + 1, total)} / ${total}</span>
                <span class="dlg-head-btns">
                    <button class="btn-secondary dlg-mini" id="dlg-voice-toggle">${voiceOn() ? '🔊 Голос: вкл' : '🔇 Голос: выкл'}</button>
                    <button class="btn-secondary dlg-mini" id="dlg-slow-toggle">${getFlag(SLOW_KEY) ? '🐢 Медленно: вкл' : '🐢 Медленно'}</button>
                    <button class="btn-secondary dlg-mini" id="dlg-speak-toggle">${getFlag(SPEAK_KEY) ? '🎤 Говорю сам: вкл' : '🎤 Говорю сам'}</button>
                    ${hasRecorded() ? `<button class="btn-secondary dlg-mini" id="dlg-device-toggle" title="Если записи не грузятся (нет интернета), включите голос устройства">${deviceMode() ? '📱 Голос устройства' : '🎧 Записанные голоса'}</button>` : ''}
                    ${useDevice() ? '<button class="btn-secondary dlg-mini" id="dlg-voices-btn">🎙 Выбрать голос</button>' : ''}
                    <button class="btn-secondary dlg-mini" id="dlg-ru-toggle">${ruOn ? 'Скрыть перевод' : 'Показать перевод'}</button></span></div>
                <div id="dlg-voices" class="dlg-voices${voicesOpen ? '' : ' hidden'}">${voicesOpen ? voicePanelHtml() : ''}</div>
                <div class="dlg-sym" title="Насколько вы нравитесь собеседнику">
                    <span class="dlg-sym-label">❤ Симпатия: ${esc(npcInfo.name)}</span>
                    <span class="dlg-sym-bar"><span class="dlg-sym-fill" style="width:${st.sym}%"></span></span></div>
                <div class="dlg-progress"><span style="width:${Math.round(st.turn / total * 100)}%"></span></div>`;
        }

        function bindVoiceSelects() {
            arena.querySelectorAll('select[data-voice-for]').forEach(sel => {
                sel.onchange = () => {
                    const id = sel.dataset.voiceFor;
                    setVoiceChoice(id, sel.value);
                    npcVoice = voiceFor(scene.npc);
                    // «Записанный голос»: пример — первая реплика сцены (она записана), иначе фраза голосом устройства
                    say(id === YOU ? 'Hi! This is my new voice.' : `Hi! I am ${scene.npc[0].toUpperCase() + scene.npc.slice(1)}. This is my new voice.`, id, id === YOU ? npcVoice : undefined);
                };
            });
        }

        function bindCommon() {
            const dv = arena.querySelector('#dlg-device-toggle');
            if (dv) dv.onclick = () => {
                setDeviceMode(!deviceMode());
                voicesOpen = false;
                npcVoice = voiceFor(scene.npc);
                // перерисовываем шапку: кнопка «Выбрать голос» есть только в режиме голоса устройства
                const old = arena.querySelector('.dlg-head'), panel = arena.querySelector('#dlg-voices');
                const tmp = document.createElement('div');
                tmp.innerHTML = head();
                if (old) old.replaceWith(tmp.querySelector('.dlg-head'));
                if (panel) panel.replaceWith(tmp.querySelector('#dlg-voices'));
                bindCommon();
                if (window.showToast) showToast(deviceMode() ? 'Диалоги читает голос устройства. Голос каждому герою можно выбрать кнопкой «🎙 Выбрать голос».' : 'Включены записанные голоса героев.', 'info');
            };
            const vb = arena.querySelector('#dlg-voices-btn');
            const panel = arena.querySelector('#dlg-voices');
            if (vb && panel) vb.onclick = () => {
                voicesOpen = !voicesOpen;
                panel.innerHTML = voicesOpen ? voicePanelHtml() : '';
                panel.classList.toggle('hidden', !voicesOpen);
                bindVoiceSelects();
            };
            bindVoiceSelects();
            const t = arena.querySelector('#dlg-ru-toggle');
            if (t) t.onclick = () => {
                ruOn = !ruOn;
                arena.querySelectorAll('.dlg-ru').forEach(x => x.classList.toggle('hidden', !ruOn));
                t.textContent = ruOn ? 'Скрыть перевод' : 'Показать перевод';
            };
            const v = arena.querySelector('#dlg-voice-toggle');
            if (v) v.onclick = () => {
                setVoiceOn(!voiceOn());
                v.textContent = voiceOn() ? '🔊 Голос: вкл' : '🔇 Голос: выкл';
            };
            const sl = arena.querySelector('#dlg-slow-toggle');
            if (sl) sl.onclick = () => {
                setFlag(SLOW_KEY, !getFlag(SLOW_KEY));
                sl.textContent = getFlag(SLOW_KEY) ? '🐢 Медленно: вкл' : '🐢 Медленно';
            };
            const sp = arena.querySelector('#dlg-speak-toggle');
            if (sp) sp.onclick = () => {
                setFlag(SPEAK_KEY, !getFlag(SPEAK_KEY));
                sp.textContent = getFlag(SPEAK_KEY) ? '🎤 Говорю сам: вкл' : '🎤 Говорю сам';
                if (arena.querySelector('.dlg-options, .dlg-say')) showTurn();   // сразу меняем вид текущей реплики
            };
        }

        // Режим «говорю сам»: ответ произносят или печатают, приложение подбирает ближайший вариант
        const normWords = s => String(s).toLowerCase().replace(/[^a-z' ]+/g, ' ').split(/\s+/).filter(Boolean);
        function matchOption(said, options) {
            const a = normWords(said);
            if (!a.length) return null;
            let best = null, score = 0;
            options.forEach(o => {
                const b = normWords(o.text), set = new Set(b);
                const sc = 2 * a.filter(w => set.has(w)).length / (a.length + b.length);
                if (sc > score) { score = sc; best = o; }
            });
            return score >= 0.4 ? best : null;
        }
        function sayBlock() {
            const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
            return `<div class="dlg-say"><p class="dlg-prompt">Скажите ответ по-английски (можно своими словами, близкий вариант будет найден).</p>
                <div class="dlg-say-row">${SR ? '<button class="btn-secondary" id="dlg-mic">🎤 Говорить</button>' : ''}
                <input type="text" id="dlg-say-input" placeholder="Или напишите ответ..." autocomplete="off">
                <button class="btn-primary" id="dlg-say-go">Ответить</button></div>
                <p class="hint" id="dlg-say-msg"></p>
                <button class="btn-secondary dlg-mini" id="dlg-hints">💡 Показать варианты</button></div>`;
        }
        function bindSay(turn) {
            const input = arena.querySelector('#dlg-say-input'), msg = arena.querySelector('#dlg-say-msg');
            if (!input) return;
            const submit = text => {
                const o = matchOption(text, turn.options);
                if (!o) { msg.textContent = 'Не нашёл похожего варианта. Попробуйте ещё раз или откройте подсказки.'; return; }
                choose(turn, o);
            };
            arena.querySelector('#dlg-say-go').onclick = () => submit(input.value);
            input.onkeydown = ev => { if (ev.key === 'Enter') submit(input.value); };
            arena.querySelector('#dlg-hints').onclick = () => {
                const opts = shuffle(turn.options.map((o, i) => ({ o, i })));
                arena.querySelector('.dlg-say').insertAdjacentHTML('beforeend', `<div class="dlg-options">${opts.map(({ o, i }) =>
                    `<button class="dlg-opt" data-i="${i}"><span>${esc(o.text)}</span>${o.ru ? `<small class="dlg-ru">${esc(o.ru)}</small>` : ''}</button>`).join('')}</div>`);
                arena.querySelectorAll('.dlg-opt').forEach(btn => btn.onclick = () => choose(turn, turn.options[Number(btn.dataset.i)]));
                arena.querySelector('#dlg-hints').disabled = true;
            };
            const mic = arena.querySelector('#dlg-mic');
            if (mic) mic.onclick = () => {
                const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
                try {
                    const rec = new SR();
                    rec.lang = 'en-US'; rec.interimResults = false; rec.maxAlternatives = 3;
                    mic.disabled = true; mic.textContent = '🎙 Слушаю...';
                    stopSpeech();
                    rec.onresult = e => { const t = e.results[0][0].transcript; input.value = t; submit(t); };
                    rec.onerror = () => { msg.textContent = 'Не удалось распознать речь. Напишите ответ или откройте подсказки.'; };
                    rec.onend = () => { mic.disabled = false; mic.textContent = '🎤 Говорить'; };
                    rec.start();
                } catch (e) { msg.textContent = 'Микрофон недоступен. Напишите ответ.'; }
            };
        }

        function showTurn() {
            const turn = scene.turns[st.turn];
            const opts = shuffle(turn.options.map((o, i) => ({ o, i })));
            arena.innerHTML = `${head()}
                ${stageHtml(scene, 'npc', { npc: turn.npc.emotion, you: BO_LISTEN[turn.npc.emotion] || 'neutral' })}
                ${bubble(turn.npc.text, turn.npc.ru, 'npc', ruOn)}
                ${getFlag(SPEAK_KEY) ? sayBlock() : `<p class="dlg-prompt">Что ответите?</p>
                <div class="dlg-options">${opts.map(({ o, i }) =>
                    `<button class="dlg-opt" data-i="${i}"><span>${esc(o.text)}</span>${o.ru ? `<small class="dlg-ru${ruOn ? '' : ' hidden'}">${esc(o.ru)}</small>` : ''}</button>`).join('')}</div>`}`;
            bindCommon();
            animateBo(arena, BO_LISTEN[turn.npc.emotion]);
            if (getFlag(SPEAK_KEY)) bindSay(turn);
            arena.querySelectorAll('.dlg-opt').forEach(btn => btn.onclick = () => choose(turn, turn.options[Number(btn.dataset.i)]));
            say(turn.npc.text, scene.npc);   // реплика собеседника звучит сразу
        }

        function choose(turn, opt) {
            arena.querySelectorAll('.dlg-opt').forEach(b => { b.disabled = true; });
            st.sym = clampSym(st.sym + toneDelta(opt.q, total));
            st.picks.push(opt.q);
            if (window.Daily) Daily.add();   // любая реплика в диалоге: это практика речи, а не тест
            arena.innerHTML = `${head()}
                ${stageHtml(scene, 'you', { npc: 'neutral', you: YOU_EMOTION[opt.q] || 'neutral' })}
                ${bubble(turn.npc.text, turn.npc.ru, 'npc dim', ruOn)}
                ${bubble(opt.text, opt.ru, 'you', ruOn)}`;
            bindCommon();
            // ваш ответ звучит голосом Бо (другим, чем у собеседника); реакция идёт после него
            Promise.all([say(opt.text, YOU, npcVoice), new Promise(r => setTimeout(r, 700))])
                .then(() => { if (alive()) react(turn, opt); });
        }

        function react(turn, opt) {
            const r = opt.react || { text: '', emotion: 'neutral' };
            if (window.Sound) Sound.play(opt.q === 'good' ? 'warm' : 'pop');   // без звука ошибки
            const tone = TONES[opt.q] || TONES.ok;
            const last = st.turn >= total - 1;
            arena.innerHTML = `${head()}
                ${stageHtml(scene, 'npc', { npc: r.emotion, you: boMirror(r.emotion, opt.q) })}
                ${bubble(opt.text, opt.ru, 'you dim', ruOn)}
                ${bubble(r.text, r.ru, 'npc', ruOn)}
                <div class="dlg-feedback tone-${opt.q}"><b>${tone.icon} ${tone.name}</b> <span class="dlg-delta">${tone.hint}</span>${opt.why ? `<br>${esc(opt.why)}` : ''}</div>
                <div style="margin-top:14px;"><button class="btn-primary" id="dlg-next">${last ? 'Результат →' : 'Дальше →'}</button></div>`;
            bindCommon();
            const face = arena.querySelector('.dlg-char.speaking .dlg-face');
            if (face && (r.emotion === 'angry' || r.emotion === 'sad')) face.classList.add('dlg-shake');
            animateBo(arena, boMirror(r.emotion, opt.q));
            arena.querySelector('#dlg-next').onclick = () => { stopSpeech(); st.turn++; if (last) finish(); else showTurn(); };
            say(r.text, scene.npc);
        }

        function finish() {
            const hearts = heartsFor(st.sym);
            if (opts.onFinish) opts.onFinish(hearts);   // серия сериала: свой учёт, в прогресс диалогов не пишем
            else saveStars(scene.id, hearts);   // лучший результат: число сердечек 1–3 (ключ vm_dialogs прежний)
            recordStats(scene.npc, st.picks);
            if (window.Sound) Sound.play('done');
            const emo = hearts === 3 ? 'happy' : (hearts === 2 ? 'neutral' : 'embarrassed');
            // «Как ещё можно сказать»: все три тона каждой реплики, ваш выбор отмечен
            const alt = scene.turns.map((t, i) => `<div class="dlg-alt-turn"><div class="dlg-alt-npc">${esc(npcInfo.name)}: ${esc(t.npc.text)}</div>
                ${['good', 'ok', 'rude'].map(q => t.options.filter(o => o.q === q).map(o => `<div class="dlg-alt tone-${q}${st.picks[i] === q ? ' picked' : ''}">
                    <span class="dlg-alt-tone">${TONES[q].icon} ${TONES[q].name}${st.picks[i] === q ? ' • ваш выбор' : ''}</span>
                    <span class="dlg-alt-text">${esc(o.text)} <button class="speak-btn" data-speak="${esc(o.text)}" title="Прослушать">🔊</button></span>
                    ${o.ru ? `<span class="dlg-ru">${esc(o.ru)}</span>` : ''}</div>`).join('')).join('')}</div>`).join('');
            arena.innerHTML = `
                <h2>${scene.emoji || '💬'} ${esc(scene.title)}: сцена пройдена</h2>
                ${stageHtml(scene, 'npc', { npc: emo, you: hearts === 3 ? 'happy' : (hearts === 2 ? 'neutral' : 'embarrassed') })}
                <p class="dlg-stars${hearts === 3 ? ' dlg-pop' : ''}">${heartsText(hearts)}</p>
                <p>Симпатия: <b>${st.sym}</b> из 100. ${END_NOTE[hearts]}</p>
                ${opts.outro ? `<div class="ser-outro"><p>${esc(opts.outro.ru)}</p>${opts.outro.text ? `<p class="ser-en">${esc(opts.outro.text)}</p>` : ''}</div>` : badgeNote(scene.npc)}
                ${Array.isArray(scene.words) && scene.words.length ? `<p class="trainer-hint">Слова сцены: ${scene.words.map(w => { const tr = dictTranslation(String(w).toLowerCase()); return `<b>${esc(w)}</b>${tr ? ` (${esc(tr)})` : ''}`; }).join(', ')}</p>` : ''}
                <details class="dlg-alts"><summary>Как ещё можно сказать</summary>${alt}</details>
                <div class="dlg-end-actions"><button class="btn-primary" id="dlg-again">Ещё раз другим тоном</button>
                <button class="btn-secondary" id="dlg-save">💾 Фразы в «Мои наборы»</button>
                <button class="btn-secondary" id="dlg-words">📌 Слова сцены в набор</button>
                <button class="btn-secondary" id="dlg-home">${esc(opts.exitLabel || 'К диалогам персонажа')}</button></div>`;
            animateBo(arena, hearts === 3 ? 'happy' : (hearts === 1 ? 'embarrassed' : ''));
            arena.querySelector('#dlg-again').onclick = () => renderDialog(scene, arena, onExit, opts);
            arena.querySelector('#dlg-home').onclick = () => onExit();
            arena.querySelector('#dlg-save').onclick = ev => { if (savePhrases(scene)) ev.currentTarget.disabled = true; };
            arena.querySelector('#dlg-words').onclick = ev => { if (saveSceneWords(scene)) ev.currentTarget.disabled = true; };
        }

        showTurn();
    }

    // Сохраняет тёплые варианты реплик сцены как свои слова в набор «Фразы из диалогов» (дубликаты пропускаются)
    function savePhrases(scene) {
        if (typeof userWords === 'undefined' || typeof userSets === 'undefined' || typeof normalizeUserWord !== 'function') {
            showToast('Раздел «Мои наборы» недоступен.', 'error');
            return false;
        }
        const NAME = 'Фразы из диалогов';
        let set = userSets.find(s => s.name === NAME);
        if (!set) {
            set = { id: 'set_dlg_' + Date.now().toString(36), name: NAME, wordIds: [] };
            userSets.push(set);
        }
        let added = 0;
        scene.turns.forEach((t, i) => {
            const o = t.options.find(x => x.q === 'good');
            if (!o || !o.text) return;
            const id = `u_dlg_${scene.id}_${i}`;
            const exists = userWords.find(w => w.id === id);
            if (exists) { if (!set.wordIds.includes(id)) set.wordIds.push(id); return; }
            if (window.UserWords && UserWords.findDuplicate(o.text)) return;
            const w = normalizeUserWord({ id, word: o.text, transcription: '', translation: o.ru || '', level: 'none', category: 'custom', status: 0, examples: [], family: [] });
            if (!w) return;
            userWords.push(w);
            set.wordIds.push(id);
            added++;
        });
        saveData();
        showToast(added ? `Сохранено фраз: ${added}. Набор «${NAME}» во вкладке «Мои наборы».` : 'Эти фразы уже сохранены.', added ? 'success' : 'info');
        return true;
    }

    // Слова сцены из основного словаря → набор «Слова из диалогов» (в наборе ссылки на слова базы, статусы не меняются)
    function saveSceneWords(scene) {
        if (typeof userSets === 'undefined' || typeof allWords !== 'function') { showToast('Раздел «Мои наборы» недоступен.', 'error'); return false; }
        const NAME = 'Слова из диалогов';
        const found = (scene.words || []).map(w => allWords().find(x => !x.custom && String(x.word).toLowerCase() === String(w).toLowerCase())).filter(Boolean);
        if (!found.length) { showToast('Этих слов нет в основной базе.', 'info'); return false; }
        let set = userSets.find(s => s.name === NAME);
        if (!set) { set = { id: 'set_dlgw_' + Date.now().toString(36), name: NAME, wordIds: [] }; userSets.push(set); }
        let added = 0;
        found.forEach(w => { if (!set.wordIds.includes(w.id)) { set.wordIds.push(w.id); added++; } });
        saveData();
        showToast(added ? `Добавлено слов: ${added}. Набор «${NAME}» во вкладке «Мои наборы».` : 'Эти слова уже в наборе.', added ? 'success' : 'info');
        return true;
    }

    // Какие сцены используют слово (для ссылки из словаря)
    function scenesWithWord(word) {
        const w = String(word || '').toLowerCase();
        return allScenes().filter(s => (s.words || []).some(x => String(x).toLowerCase() === w));
    }

    // ---------- статистика тонов и бейджи ----------
    function recordStats(npc, picks) {
        const all = readStored(STATS_KEY) || {};
        const e = all[npc] || { good: 0, ok: 0, rude: 0, plays: 0 };
        picks.forEach(q => { if (e[q] !== undefined) e[q]++; });
        e.plays++;
        all[npc] = e;
        try { localStorage.setItem(STATS_KEY, JSON.stringify(all)); } catch (e2) { /* ignore */ }
    }
    function stats() {
        const prog = loadProgress(), raw = readStored(STATS_KEY) || {};
        return Object.keys(chars()).filter(id => id !== YOU).map(id => {
            const list = allScenes().filter(s => s.npc === id);
            const hearts = list.reduce((s, x) => s + (prog[x.id] || 0), 0);
            const t = raw[id] || { good: 0, ok: 0, rude: 0, plays: 0 };
            return { id, name: chars()[id].name, emoji: chars()[id].emoji, scenes: list.length, done: list.filter(x => prog[x.id]).length, hearts, max: list.length * 3, tones: t };
        }).filter(r => r.scenes);
    }
    function charBadge(id) {
        const prog = loadProgress(), list = allScenes().filter(s => s.npc === id);
        if (!list.length || !list.every(s => prog[s.id])) return '';
        return list.every(s => prog[s.id] === 3) ? '🏆 Подружились' : '🤝 Знакомы';
    }
    function badgeNote(id) {
        const b = charBadge(id);
        return b ? `<p class="dlg-badge-note">${b}: вы прошли все диалоги героя ${esc(chars()[id].name)}.</p>` : '';
    }

    // Диалог открыт, если он первый, предыдущий пройден, либо включено «открыть все»
    function isOpen(list, i, prog) {
        return i === 0 || getFlag(UNLOCK_KEY) || Boolean(prog[list[i - 1].id]) || Boolean(prog[list[i].id]);
    }

    // ---------- навигация: галерея → история персонажа → диалог ----------
    function show(which) {
        ['dialogs-home', 'dialogs-char', 'dialogs-play'].forEach(id => { const n = el(id); if (n) n.classList.toggle('hidden', id !== which); });
    }

    function startScene(id) {
        const scene = allScenes().find(s => s.id === id);
        const arena = el('dialogs-arena');
        if (!scene || !arena) return;
        curChar = scene.npc;
        show('dialogs-play');
        const root = el('dialogs-root');
        if (root) root.scrollIntoView({ block: 'start' });
        renderDialog(scene, arena, () => showChar(curChar));
    }

    function showHome() {
        runId++; stopSpeech();
        if (!el('dialogs-home')) return;
        show('dialogs-home');
        renderHome();
    }

    function showChar(id) {
        runId++; stopSpeech();
        if (!el('dialogs-char') || !chars()[id]) { showHome(); return; }
        curChar = id;
        show('dialogs-char');
        renderChar(id);
        const root = el('dialogs-root');
        if (root) root.scrollIntoView({ block: 'start' });
    }

    function sceneList(id) {
        return allScenes().filter(s => s.npc === id).sort((a, b) => levelRank(a.level) - levelRank(b.level));
    }

    // Диапазон уровней считается по сценам героя (а не по INFO.levels), чтобы не расходиться с содержимым
    function levelRange(c) {
        const id = Object.keys(chars()).find(k => chars()[k] === c);
        const lv = id ? sceneList(id).map(s => s.level) : [];
        const list = lv.length ? [lv[0], lv[lv.length - 1]] : c.levels;
        return list.length > 1 && list[0] !== list[list.length - 1] ? `${list[0]}–${list[list.length - 1]}` : (list[0] || '');
    }

    // Подсказка по уровню: какие диалоги подходят пользователю (для C2 диалогов пока нет, берём C1)
    function levelHintHtml(scenes) {
        const info = typeof getUserLevelInfo === 'function' ? getUserLevelInfo() : null;
        if (!info) {
            return `<div class="dlg-level-hint">🧭 Уровень не выбран, поэтому все диалоги показаны вместе. Пройдите короткий тест, и приложение подскажет, с каких диалогов начать. <button class="btn-primary" data-level-test>Пройти тест</button></div>`;
        }
        let mine = levelsOfUser() || [info.level];
        let note = '';
        if (!scenes.some(s => mine.includes(s.level))) { mine = ['C1']; note = ` Диалогов уровня ${esc(info.level)} пока нет, поэтому рекомендуем самые сложные: C1.`; }
        const cnt = scenes.filter(s => mine.includes(s.level)).length;
        const label = `${info.level}${info.plus ? '+' : ''}`;
        return `<div class="dlg-level-hint">🎯 Ваш уровень <b>${esc(label)}</b>. Диалоги ${esc(mine.join(' и '))} (всего ${cnt}) отмечены ⭐: в них слова и обороты как раз по вам. Лёгкие диалоги подойдут для разминки, трудные для вызова.${note}</div>`;
    }

    function renderHome() {
        const home = el('dialogs-home');
        const prog = loadProgress();
        const scenes = allScenes();
        let mine = levelsOfUser();
        if (mine && !scenes.some(s => mine.includes(s.level))) mine = ['C1'];
        const ids = art() ? art().ids : [];
        const minLevel = id => Math.min(...scenes.filter(s => s.npc === id).map(s => levelRank(s.level)).concat([9]));
        const sorted = ids.slice().sort((a, b) => minLevel(a) - minLevel(b));
        const hearts = Object.values(prog).reduce((s, x) => s + (Number(x) || 0), 0);
        const rec = mine ? scenes.filter(s => mine.includes(s.level)) : scenes;

        home.innerHTML = `
            <p class="trainer-hint">Выберите героя и откройте его историю. У каждого свой характер, темы и диалоги. Вы играете за Бо. Правильных ответов нет: у каждой реплики свой тон (тёплый, сдержанный, прямой), и собеседник по-своему на него отвечает.
            Пройдено диалогов: ${Object.keys(prog).length} из ${scenes.length}, сердечек: ${hearts}.</p>
            ${levelHintHtml(scenes)}
            <div class="dlg-toolbar"><button class="btn-primary" id="dlg-random">🎲 Случайный диалог${mine ? ' для моего уровня' : ''}</button></div>
            <div class="dlg-gallery">${sorted.map(id => charCard(id, scenes, prog)).join('')}</div>`;
        const rnd = el('dlg-random');
        if (rnd) rnd.onclick = () => {
            const pool = rec.length ? rec : scenes;
            if (!pool.length) return;
            const lowest = pool.slice().sort((a, b) => (prog[a.id] || 0) - (prog[b.id] || 0));
            const best = lowest.filter(s => (prog[s.id] || 0) === (prog[lowest[0].id] || 0));
            startScene(shuffle(best)[0].id);
        };
        home.querySelectorAll('[data-char]').forEach(b => b.onclick = () => showChar(b.dataset.char));
    }

    function charCard(id, scenes, prog) {
        const c = chars()[id];
        const list = scenes.filter(s => s.npc === id);
        const done = list.filter(s => prog[s.id]).length;
        return `<button class="dlg-card" data-char="${esc(id)}" aria-label="Открыть историю: ${esc(c.name)}">
            <div class="dlg-card-art">${art().bgSvg(id)}<div class="dlg-card-face">${faceSvg(id, 'happy')}</div></div>
            <div class="dlg-card-body">
                <h3>${c.emoji} ${esc(c.name)} <span class="badge">${esc(levelRange(c))}</span>${charBadge(id) ? ` <span class="badge dlg-medal">${charBadge(id)}</span>` : ''}</h3>
                <div class="dlg-role">${esc(c.role)}</div>
                <div class="dlg-tags">${c.topics.map(t => `<span class="dlg-tag">${esc(t)}</span>`).join('')}</div>
                <p class="dlg-lore">${esc(c.lore)}</p>
                <div class="dlg-card-foot"><span>${list.length} диалогов • пройдено ${done}</span><span class="dlg-open">Открыть →</span></div>
            </div></button>`;
    }

    function renderChar(id) {
        const box = el('dialogs-char');
        const c = chars()[id];
        const prog = loadProgress();
        let mine = levelsOfUser();
        const list = sceneList(id);
        if (mine && !list.some(s => mine.includes(s.level))) {
            const top = list.length ? list[list.length - 1].level : null;
            mine = levelRank(mine[0]) > levelRank(top || 'A1') ? (top ? [top] : null) : mine;
        }
        const myCnt = mine ? list.filter(s => mine.includes(s.level)).length : 0;
        const nextMine = mine ? list.find((s, i) => mine.includes(s.level) && !prog[s.id] && isOpen(list, i, prog)) : null;
        const charHint = mine
            ? `<p class="dlg-level-hint">⭐ Для вашего уровня здесь ${myCnt} диалог(ов)${nextMine ? `. Следующий по уровню: «${esc(nextMine.title)}»` : (myCnt ? '. Все доступные вам уже пройдены, отлично' : '. Подходящих по уровню нет, пройдите ближайшие')}.</p>`
            : `<p class="dlg-level-hint">🧭 Уровень не выбран. <button class="btn-primary" data-level-test>Пройти тест уровня</button></p>`;
        const done = list.filter(s => prog[s.id]).length;
        box.innerHTML = `
            <div class="arena-header"><button class="btn-secondary" id="dlg-char-back">← Все персонажи</button></div>
            <article class="dlg-story">
                <div class="dlg-hero">${art().bgSvg(id)}<div class="dlg-hero-face">${faceSvg(id, 'happy')}</div></div>
                <div class="dlg-story-body">
                    <h2>${c.emoji} ${esc(c.name)} <span class="badge">${esc(levelRange(c))}</span> ${charBadge(id) ? `<span class="badge dlg-medal">${charBadge(id)}</span>` : ''}</h2>
                    <div class="dlg-role">${esc(c.role)}</div>
                    <p class="dlg-lore dlg-lore-big">${esc(c.lore)}</p>
                    <h3>О чём говорит ${esc(c.name)}</h3>
                    <div class="dlg-tags">${c.topics.map(t => `<span class="dlg-tag">${esc(t)}</span>`).join('')}</div>
                    <h3>Диалоги (${list.length}) <small class="hint">пройдено ${done}</small></h3>
                    ${charHint}
                    <div class="dlg-scenes">${list.map((s, i) => {
                        const n = prog[s.id] || 0;
                        const my = mine && mine.includes(s.level);
                        const open = isOpen(list, i, prog);
                        return `<button class="dlg-scene-btn${my ? ' mine' : ''}${open ? '' : ' locked'}" data-scene="${esc(s.id)}"${open ? '' : ' disabled title="Сначала пройдите предыдущий диалог"'}>
                            <span class="badge">${esc(s.level)}</span>${my ? ' <span class="dlg-star" title="Для вашего уровня">⭐</span>' : ''} <span class="dlg-scene-title">${open ? (s.emoji || '💬') : '🔒'} ${esc(s.title)}</span>
                            <span class="dlg-scene-meta">${s.turns.length} реплик</span>
                            <span class="dlg-scene-stars">${n ? '❤️'.repeat(n) + '🤍'.repeat(3 - n) : (open ? '▶' : '')}</span></button>`;
                    }).join('') || '<span class="hint">Диалоги скоро появятся</span>'}</div>
                    <p class="hint">История идёт по порядку: следующий диалог открывается после предыдущего.
                    <label class="dlg-unlock"><input type="checkbox" id="dlg-unlock"${getFlag(UNLOCK_KEY) ? ' checked' : ''}> Открыть все диалоги сразу</label></p>
                </div></article>`;
        el('dlg-char-back').onclick = showHome;
        box.querySelectorAll('[data-scene]').forEach(b => b.onclick = () => startScene(b.dataset.scene));
        const un = el('dlg-unlock');
        if (un) un.onchange = () => { setFlag(UNLOCK_KEY, un.checked); renderChar(id); };
    }

    // ---------- подключение ----------
    function renderTab() {
        if (!el('dialogs-root')) return;
        if (!el('dialogs-play').classList.contains('hidden')) return;   // идёт диалог: не сбрасываем
        if (!el('dialogs-char').classList.contains('hidden') && curChar) { renderChar(curChar); return; }
        showHome();
    }
    document.addEventListener('click', ev => {
        if (ev.target && ev.target.id === 'dialogs-back') showChar(curChar);
        const link = ev.target && ev.target.closest ? ev.target.closest('[data-dlg-scene]') : null;
        if (link) {   // переход из словаря в диалог
            const tab = document.querySelector('[data-tab="dialogs"]');
            if (tab) tab.click();
            startScene(link.dataset.dlgScene);
        }
    });
    if ('speechSynthesis' in window) window.speechSynthesis.getVoices();   // прогрев списка голосов
    loadRecorded();
    // настройка в окне ⚙️
    const devCb = document.getElementById('dialog-device-voice');
    if (devCb) { devCb.checked = deviceMode(); devCb.addEventListener('change', () => setDeviceMode(devCb.checked)); }
    // словарь мог отрисоваться до загрузки диалогов: перерисовываем, чтобы появились ссылки «В диалоге»
    window.addEventListener('load', () => { if (typeof renderDictionary === 'function') { try { renderDictionary(true); } catch (e) { /* ignore */ } } });
    // серия сериала в своей «арене» (series.js)
    function playEpisode(scene, arena, onExit, opts) {
        if (!validScene(scene) || !arena) return false;
        renderDialog(scene, arena, onExit, opts);
        return true;
    }

    window.DialogsUI = { stats, scenesWithWord, charBadge, faceSvg, heartsFor, renderTab, startScene, allScenes, showChar, voiceFor, say, playEpisode, stop() { runId++; stopSpeech(); }, EMOTIONS: ['neutral', 'happy', 'surprised', 'sad', 'angry', 'embarrassed'] };
})();
