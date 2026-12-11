// userwords.js — «Мои наборы» и свои слова (VocabMaster, Этап 7)
// Подключается после app.js и trainers.js. Использует глобальные userWords, userSets, words,
// saveData, esc, showToast, normalizeUserWord, LEVELS, safeId и trainerWordRegex.
//
// Хранение: vm_user_words (свои слова), vm_user_sets (наборы: { id, name, wordIds }).
// Словари dict/* не затрагиваются. Свои слова: custom:true, category 'custom', level 'none' или A1–C2.
(function () {
    'use strict';

    const MAX_EXAMPLES = 2;
    const EXPORT_FORMAT = 'vocabmaster-sets';

    const ui = {
        openSetId: '',          // набор, открытый для редактирования
        dupWord: null,          // слово базы, найденное при проверке дубликата
        error: '',
        draft: { word: '', translation: '', level: 'none', ex1: '', ex2: '', setId: '' }
    };

    const root = () => document.getElementById('sets-root');
    const norm = s => String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');

    function newId(prefix) {
        return `${prefix}${Date.now().toString(36)}_${Math.floor(Math.random() * 1e6).toString(36)}`;
    }

    function findSet(id) { return userSets.find(s => s.id === id) || null; }

    // Наборы с id "topic_*" — это слова, добавленные в темы; в «Моих наборах» их не показываем
    const ownSets = () => userSets.filter(s => !s.id.startsWith('topic_'));

    // ---------- работа со словами ----------
    function findDuplicate(word) {
        const k = norm(word);
        return words.find(w => norm(w.word) === k) || userWords.find(w => norm(w.word) === k) || null;
    }

    // Пример должен содержать слово (с учётом -s/-ed/-ing и т.п.)
    function exampleHasWord(word, sentence) {
        if (typeof trainerWordRegex === 'function') return trainerWordRegex(word, 'i').test(sentence);
        return typeof findFormInSentence === 'function' && Boolean(findFormInSentence(word, sentence));
    }

    function addToSet(set, wordId) {
        if (!set.wordIds.includes(wordId)) set.wordIds.push(wordId);
    }

    function deleteCustomWord(id) {
        const i = userWords.findIndex(w => w.id === id);
        if (i < 0) return;
        userWords.splice(i, 1);
        userSets.forEach(s => { s.wordIds = s.wordIds.filter(x => x !== id); });
        markDeleted('w', id);   // чтобы при синхронизации слово не вернулось с другого устройства
        saveData();
    }

    // Возвращает { ok, message, dup }. Ничего не сохраняет при ошибке.
    function submitWord() {
        const d = ui.draft;
        const word = d.word.trim().replace(/\s+/g, ' ');
        const translation = d.translation.trim();
        ui.dupWord = null;
        if (!word) return fail('Введите английское слово.');
        if (!translation) return fail('Введите перевод.');
        if (!/[A-Za-z]/.test(word)) return fail('Слово должно быть написано латиницей.');

        const dup = findDuplicate(word);
        if (dup) {
            ui.dupWord = dup;
            return fail(`Слово «${dup.word}» уже есть ${dup.custom ? 'среди ваших слов' : 'в базе'}` +
                ` (${dup.custom ? 'без уровня' : dup.level}: ${dup.translation}). Новое слово не создано.`);
        }

        const examples = [];
        for (const raw of [d.ex1, d.ex2].slice(0, MAX_EXAMPLES)) {
            const en = raw.trim();
            if (!en) continue;
            if (!exampleHasWord(word, en)) return fail('Пример не содержит слово');
            examples.push({ en, ru: '' });
        }

        const level = d.level === 'none' || !LEVELS.includes(d.level) ? 'none' : d.level;
        const w = normalizeUserWord({
            id: newId('u_'), word, transcription: '', translation, level,
            category: 'custom', status: 0, examples, family: []
        });
        if (!w) return fail('Не удалось сохранить слово.');
        userWords.push(w);
        const set = d.setId ? findSet(d.setId) : null;
        if (set) addToSet(set, w.id);
        if (!saveData()) { userWords.pop(); if (set) set.wordIds = set.wordIds.filter(x => x !== w.id); return fail('Не удалось сохранить: нет места в хранилище.'); }
        ui.draft = { word: '', translation: '', level: d.level, ex1: '', ex2: '', setId: d.setId };
        ui.error = '';
        showToast(`Слово «${w.word}» добавлено${set ? ` в набор «${set.name}»` : ''}.`, 'success');
        return { ok: true };
    }

    function fail(message) {
        ui.error = message;
        return { ok: false, message };
    }

    // ---------- наборы ----------
    function createSet(name) {
        const n = String(name || '').trim();
        if (!n) { showToast('Введите название набора.', 'error'); return null; }
        if (userSets.some(s => norm(s.name) === norm(n))) { showToast('Набор с таким названием уже есть.', 'error'); return null; }
        const s = { id: newId('set_'), name: n, wordIds: [] };
        userSets.push(s);
        saveData();
        return s;
    }

    function renameSet(id, name) {
        const s = findSet(id);
        const n = String(name || '').trim();
        if (!s || !n) return false;
        if (userSets.some(x => x.id !== id && norm(x.name) === norm(n))) { showToast('Набор с таким названием уже есть.', 'error'); return false; }
        s.name = n;
        saveData();
        return true;
    }

    function deleteSet(id) {
        const i = userSets.findIndex(s => s.id === id);
        if (i < 0) return;
        userSets.splice(i, 1);   // слова остаются в «Моих словах», удаляется только набор
        markDeleted('s', id);
        if (ui.openSetId === id) ui.openSetId = '';
        if (ui.draft.setId === id) ui.draft.setId = '';
        saveData();
    }

    // ---------- экспорт и импорт ----------
    function exportSets() {
        const ref = id => {
            const w = findWordById(id);
            if (!w) return null;
            return w.custom ? { custom: true, id: w.id } : { word: w.word, category: w.category, level: w.level };
        };
        const customIds = new Set();
        const sets = userSets.map(s => ({
            name: s.name,
            words: s.wordIds.map(ref).filter(Boolean)
        }));
        sets.forEach(s => s.words.forEach(r => { if (r.custom) customIds.add(r.id); }));
        const payload = {
            format: EXPORT_FORMAT,
            version: 1,
            exportedAt: new Date().toISOString(),
            customWords: userWords.map(w => ({
                id: w.id, word: w.word, translation: w.translation, level: w.level,
                examples: w.examples, status: w.status
            })),
            sets
        };
        const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(blob);
        a.download = `fluentmaster-sets-${new Date().toISOString().slice(0, 10)}.json`;
        document.body.appendChild(a);
        a.click();
        setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 500);
    }

    // Импорт: свои слова добавляются, если такого слова ещё нет; наборы создаются заново
    // (при совпадении названия добавляется « (импорт)»). Прогресс базовых слов не меняется.
    function importSets(text) {
        let data;
        try { data = JSON.parse(text); } catch (e) { return { ok: false, message: 'Файл не похож на JSON.' }; }
        if (!data || data.format !== EXPORT_FORMAT || !Array.isArray(data.sets)) {
            return { ok: false, message: 'Это не файл наборов FluentMaster.' };
        }
        const idMap = new Map();     // id из файла -> id в приложении
        let addedWords = 0;
        (Array.isArray(data.customWords) ? data.customWords : []).forEach(raw => {
            if (!raw || typeof raw.word !== 'string' || typeof raw.translation !== 'string') return;
            const dup = findDuplicate(raw.word);
            if (dup) { idMap.set(raw.id, dup.id); return; }
            const examples = (Array.isArray(raw.examples) ? raw.examples : [])
                .filter(e => e && typeof e.en === 'string' && exampleHasWord(raw.word, e.en))
                .slice(0, MAX_EXAMPLES).map(e => ({ en: e.en, ru: typeof e.ru === 'string' ? e.ru : '' }));
            const w = normalizeUserWord({
                id: newId('u_'), word: raw.word.trim(), transcription: '', translation: raw.translation.trim(),
                level: LEVELS.includes(raw.level) ? raw.level : 'none', category: 'custom',
                status: Number(raw.status) || 0, examples, family: []
            });
            if (!w) return;
            userWords.push(w);
            idMap.set(raw.id, w.id);
            addedWords++;
        });
        let addedSets = 0;
        let missing = 0;
        data.sets.forEach(rs => {
            if (!rs || typeof rs.name !== 'string' || !rs.name.trim()) return;
            let name = rs.name.trim();
            while (userSets.some(s => norm(s.name) === norm(name))) name += ' (импорт)';
            const set = { id: newId('set_'), name, wordIds: [] };
            (Array.isArray(rs.words) ? rs.words : []).forEach(r => {
                let w = null;
                if (r && r.custom) w = findWordById(idMap.get(r.id));
                else if (r && typeof r.word === 'string') {
                    w = words.find(x => norm(x.word) === norm(r.word) && x.category === r.category && x.level === r.level) ||
                        words.find(x => norm(x.word) === norm(r.word));
                }
                if (w) addToSet(set, w.id); else missing++;
            });
            userSets.push(set);
            addedSets++;
        });
        saveData();
        return { ok: true, message: `Импортировано наборов: ${addedSets}, новых слов: ${addedWords}` + (missing ? `, не найдено слов: ${missing}` : '') + '.' };
    }

    // ---------- отрисовка ----------
    function levelOptions(selected) {
        return ['none'].concat(LEVELS).map(l =>
            `<option value="${l}"${l === selected ? ' selected' : ''}>${l === 'none' ? 'без уровня' : l}</option>`).join('');
    }

    function setOptions(selected, withNone) {
        return (withNone ? `<option value="">без набора</option>` : '') +
            ownSets().map(s => `<option value="${esc(s.id)}"${s.id === selected ? ' selected' : ''}>${esc(s.name)}</option>`).join('');
    }

    function wordRow(w, actionHtml) {
        return `<div class="set-word-row">
            <div><b>${esc(w.word)}</b> <span class="set-word-meta">${w.custom ? 'своё' : esc(w.level)}</span><br>
            <span class="set-word-tr">${esc(w.translation)}</span></div>${actionHtml}</div>`;
    }

    function renderSetsTab() {
        const el = root();
        if (!el) return;
        const d = ui.draft;
        const open = ui.openSetId ? findSet(ui.openSetId) : null;
        if (ui.openSetId && !open) ui.openSetId = '';

        let dupHtml = '';
        if (ui.dupWord) {
            const canAdd = ownSets().length > 0;
            dupHtml = `<div class="sets-dup">
                ${canAdd ? `Добавить существующее слово «${esc(ui.dupWord.word)}» в набор:
                <select id="dup-set-select">${setOptions(d.setId || ui.openSetId, false)}</select>
                <button class="btn-secondary" data-sets-act="dup-add">Добавить в набор</button>` :
                    'Создайте набор, чтобы добавить в него существующее слово.'}
            </div>`;
        }

        const openHtml = open ? `
            <div class="sets-panel">
                <h4>Набор «${esc(open.name)}» · ${open.wordIds.length} сл.</h4>
                <div class="sets-row">
                    <input type="text" id="set-rename-input" value="${esc(open.name)}" maxlength="60">
                    <button class="btn-secondary" data-sets-act="rename">Переименовать</button>
                    <button class="btn-secondary" data-sets-act="close-set">Закрыть</button>
                </div>
                <div id="set-words">${open.wordIds.map(id => findWordById(id)).filter(Boolean).map(w =>
                    wordRow(w, `<button class="btn-secondary" data-sets-act="remove-from-set" data-id="${esc(w.id)}">Убрать</button>`)).join('') ||
                    '<p class="hint">В наборе пока нет слов.</p>'}</div>
                <h4>Добавить слово из словаря</h4>
                <input type="text" id="set-search-input" placeholder="Начните вводить слово или перевод" autocomplete="off">
                <div id="set-search-results"></div>
            </div>` : '';

        el.innerHTML = `
            <div class="sets-panel">
                <h3>🗂 Мои наборы</h3>
                <div class="sets-row">
                    <input type="text" id="new-set-name" placeholder="Название нового набора" maxlength="60">
                    <button class="btn-primary" data-sets-act="create">Создать набор</button>
                </div>
                <div class="sets-row">
                    <button class="btn-secondary" data-sets-act="export">⬇ Экспорт (JSON)</button>
                    <button class="btn-secondary" data-sets-act="import">⬆ Импорт (JSON)</button>
                    <input type="file" id="sets-import-file" accept="application/json,.json" class="hidden">
                </div>
                <div id="sets-list">${ownSets().map(s => `
                    <div class="set-card${s.id === ui.openSetId ? ' open' : ''}">
                        <div><b>${esc(s.name)}</b> <span class="set-word-meta">${s.wordIds.length} сл.</span></div>
                        <div class="sets-row">
                            <button class="btn-secondary" data-sets-act="open-set" data-id="${esc(s.id)}">Открыть</button>
                            <button class="btn-secondary" data-sets-act="delete-set" data-id="${esc(s.id)}">Удалить</button>
                        </div>
                    </div>`).join('') || '<p class="hint">Наборов пока нет. Создайте первый.</p>'}</div>
            </div>
            ${openHtml}
            <div class="sets-panel">
                <h4>➕ Добавить своё слово</h4>
                <div class="sets-form">
                    <input type="text" id="uw-word" placeholder="Английское слово *" value="${esc(d.word)}" autocomplete="off">
                    <input type="text" id="uw-translation" placeholder="Перевод *" value="${esc(d.translation)}" autocomplete="off">
                    <label class="sets-label">Уровень <select id="uw-level">${levelOptions(d.level)}</select></label>
                    <input type="text" id="uw-ex1" placeholder="Пример 1 (с этим словом, необязательно)" value="${esc(d.ex1)}">
                    <input type="text" id="uw-ex2" placeholder="Пример 2 (необязательно)" value="${esc(d.ex2)}">
                    <label class="sets-label">В набор <select id="uw-set">${setOptions(d.setId || ui.openSetId, true)}</select></label>
                    ${ui.error ? `<p class="sets-error">${esc(ui.error)}</p>` : ''}
                    ${dupHtml}
                    <button class="btn-primary" data-sets-act="add-word">Сохранить слово</button>
                </div>
            </div>
            <div class="sets-panel">
                <h4>Мои слова · ${userWords.length}</h4>
                <div id="user-words-list">${userWords.map(w => wordRow(w,
                    `<button class="btn-secondary" data-sets-act="delete-word" data-id="${esc(w.id)}">Удалить</button>`)).join('') ||
                    '<p class="hint">Своих слов пока нет.</p>'}</div>
            </div>`;
        bindSearch();
    }
    window.renderSetsTab = renderSetsTab;

    function readDraft() {
        const v = id => { const e = document.getElementById(id); return e ? e.value : ''; };
        if (!document.getElementById('uw-word')) return;
        ui.draft = {
            word: v('uw-word'), translation: v('uw-translation'), level: v('uw-level') || 'none',
            ex1: v('uw-ex1'), ex2: v('uw-ex2'), setId: v('uw-set')
        };
    }

    function bindSearch() {
        const input = document.getElementById('set-search-input');
        if (!input) return;
        input.addEventListener('input', () => {
            const q = norm(input.value);
            const out = document.getElementById('set-results') || document.getElementById('set-search-results');
            const set = findSet(ui.openSetId);
            if (!q || !set) { out.innerHTML = ''; return; }
            const hits = allWords().filter(w =>
                !set.wordIds.includes(w.id) &&
                (norm(w.word).includes(q) || norm(w.translation).includes(q))).slice(0, 10);
            out.innerHTML = hits.map(w => wordRow(w,
                `<button class="btn-secondary" data-sets-act="add-to-set" data-id="${esc(w.id)}">+ В набор</button>`)).join('') ||
                '<p class="hint">Ничего не найдено.</p>';
        });
    }

    function afterChange() {
        renderSetsTab();
        if (typeof refreshPracticeSetOptions === 'function') refreshPracticeSetOptions();
        if (typeof updateDeckBadges === 'function') updateDeckBadges();
    }

    // ---------- события ----------
    document.addEventListener('click', e => {
        const btn = e.target.closest('[data-sets-act]');
        if (!btn || !root() || !root().contains(btn)) return;
        const act = btn.dataset.setsAct;
        const id = btn.dataset.id;
        if (act !== 'add-word') readDraft();
        if (act !== 'add-word' && act !== 'dup-add') { ui.error = ''; ui.dupWord = null; }

        if (act === 'create') {
            const inp = document.getElementById('new-set-name');
            const s = createSet(inp ? inp.value : '');
            if (s) { ui.openSetId = s.id; afterChange(); }
        } else if (act === 'open-set') { ui.openSetId = id; renderSetsTab(); }
        else if (act === 'close-set') { ui.openSetId = ''; renderSetsTab(); }
        else if (act === 'rename') {
            const inp = document.getElementById('set-rename-input');
            if (renameSet(ui.openSetId, inp ? inp.value : '')) { showToast('Набор переименован.', 'success'); afterChange(); }
        } else if (act === 'delete-set') {
            const s = findSet(id);
            if (s && confirm(`Удалить набор «${s.name}»? Слова из него останутся в словаре.`)) { deleteSet(id); afterChange(); }
        } else if (act === 'remove-from-set') {
            const s = findSet(ui.openSetId);
            if (s) { s.wordIds = s.wordIds.filter(x => x !== id); saveData(); afterChange(); }
        } else if (act === 'add-to-set') {
            const s = findSet(ui.openSetId);
            if (s) { addToSet(s, id); saveData(); afterChange(); }
        } else if (act === 'add-word') {
            readDraft();
            submitWord();
            afterChange();
        } else if (act === 'dup-add') {
            const sel = document.getElementById('dup-set-select');
            const s = sel ? findSet(sel.value) : null;
            if (s && ui.dupWord) {
                addToSet(s, ui.dupWord.id);
                saveData();
                showToast(`«${ui.dupWord.word}» добавлено в набор «${s.name}».`, 'success');
                ui.dupWord = null;
                ui.error = '';
                ui.draft.word = ui.draft.translation = ui.draft.ex1 = ui.draft.ex2 = '';
                afterChange();
            }
        } else if (act === 'delete-word') {
            const w = userWords.find(x => x.id === id);
            if (w && confirm(`Удалить слово «${w.word}»? Оно исчезнет и из всех наборов.`)) { deleteCustomWord(id); afterChange(); }
        } else if (act === 'export') {
            exportSets();
        } else if (act === 'import') {
            const f = document.getElementById('sets-import-file');
            if (f) f.click();
        }
    });

    document.addEventListener('change', e => {
        if (e.target && e.target.id === 'sets-import-file') {
            const file = e.target.files && e.target.files[0];
            if (!file) return;
            const reader = new FileReader();
            reader.onload = () => {
                const res = importSets(String(reader.result || ''));
                showToast(res.message, res.ok ? 'success' : 'error');
                afterChange();
            };
            reader.readAsText(file);
            e.target.value = '';
        }
    });

    // Список наборов в фильтрах тренировки
    window.refreshPracticeSetOptions = function () {
        const sel = document.getElementById('practice-set');
        if (!sel) return;
        const cur = sel.value;
        const topics = window.Topics ? Topics.list() : [];
        sel.innerHTML = '<option value="none">Без набора</option>' +
            ownSets().map(s => `<option value="${esc(s.id)}">${esc(s.name)} (${s.wordIds.length})</option>`).join('') +
            (topics.length ? `<optgroup label="Темы">${topics.map(t =>
                `<option value="topic_${t.id}">${t.icon} ${esc(t.title)}</option>`).join('')}</optgroup>` : '');
        sel.value = Array.from(sel.options).some(o => o.value === cur) ? cur : 'none';
    };

    // для проверок и тестов
    window.UserWords = { submitWord, createSet, renameSet, deleteSet, exportSets, importSets, findDuplicate, ui };

    refreshPracticeSetOptions();
    renderSetsTab();
})();
