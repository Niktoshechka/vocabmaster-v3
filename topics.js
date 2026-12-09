// topics.js — вкладка «Темы»: тематические словари (VocabMaster).
// Подключается после userwords.js. Список тем в topics_data.js.
// Добавленные пользователем слова хранятся как набор с id "topic_<тема>" в vm_user_sets,
// поэтому они попадают в резервную копию и синхронизацию вместе с наборами.
(function () {
    'use strict';

    const PAGE = 30;
    const PREFIX = 'topic_';
    const ui = { openId: '', shown: PAGE, search: '', topicSearch: '' };

    const root = () => document.getElementById('topics-root');
    const norm = s => String(s || '').trim().toLowerCase();
    const topicById = id => (window.TOPICS || []).find(t => t.id === id) || null;
    const ownSet = t => userSets.find(s => s.id === PREFIX + t.id) || null;

    function ensureSet(t) {
        let s = ownSet(t);
        if (!s) {
            s = { id: PREFIX + t.id, name: `Тема: ${t.title}`, wordIds: [] };
            userSets.push(s);
        }
        return s;
    }

    function wordIds(t) {
        const s = ownSet(t);
        return new Set(t.wordIds.concat(s ? s.wordIds : []));
    }

    function wordsOf(t) {
        const ids = wordIds(t);
        const order = w => { const i = LEVELS.indexOf(w.level); return i < 0 ? LEVELS.length : i; };
        return allWords().filter(w => ids.has(w.id))
            .sort((a, b) => order(a) - order(b) || a.word.localeCompare(b.word));
    }

    // ---------- отрисовка ----------
    function statsHtml(list) {
        const known = list.filter(w => w.status >= 1).length;
        const learned = list.filter(w => w.status >= 3).length;
        const pct = list.length ? Math.round(known / list.length * 100) : 0;
        return `<div class="topic-bar"><span style="width:${pct}%"></span></div>
            <div class="set-word-meta">${list.length} слов · знакомо ${known} · выучено ${learned}</div>`;
    }

    function renderGrid() {
        return `<h2 class="topics-title">🧭 Темы</h2>
            <input type="text" id="topics-filter" class="topic-search" placeholder="Найти тему (по-русски или по-английски)" value="${esc(ui.topicSearch)}" autocomplete="off">
            <div id="topics-groups">${groupsHtml()}</div>`;
    }

    function groupsHtml() {
        const q = norm(ui.topicSearch);
        const card = t => `
            <button class="topic-card" data-topic-act="open" data-id="${t.id}">
                <span class="topic-icon">${t.icon}</span>
                <b>${esc(t.title)}</b>
                <span class="set-word-meta">${esc(t.en)}</span>
                ${statsHtml(wordsOf(t))}
            </button>`;
        return (window.TOPIC_GROUPS || []).map(g => {
            const list = (window.TOPICS || []).filter(t => t.group === g.id &&
                (!q || [t.title, t.en, g.title].some(s => norm(s).includes(q))));
            return list.length ? `<h3 class="topics-group">${esc(g.title)}</h3>
                <div class="topics-grid">${list.map(card).join('')}</div>` : '';
        }).join('') || '<p class="hint">Такой темы пока нет.</p>';
    }

    // ---------- офлайн: озвучка слов темы в отдельном кэше (sw.js не удаляет его при обновлении) ----------
    // -2: записи переозвучены 2026-12-09 (не съедалось начало слов); старый кэш 'vm-audio' удаляет sw.js
    const AUDIO_CACHE = 'vm-audio-2';
    let downloading = '';   // id темы, которая скачивается сейчас

    const audioUrls = t => Array.from(new Set(wordsOf(t).map(w => recordedUrl(w.word)).filter(Boolean)));

    async function missingAudio(t) {
        const urls = audioUrls(t);
        const found = await Promise.all(urls.map(u => caches.match(u)));
        return { urls, missing: urls.filter((u, i) => !found[i]) };
    }

    async function updateOfflineButton(t) {
        const btn = document.getElementById('topic-offline');
        if (!btn || downloading === t.id) return;
        const { urls, missing } = await missingAudio(t);
        if (!btn.isConnected || ui.openId !== t.id) return;
        const accent = settings.accent === 'en-GB' ? 'UK' : 'US';
        btn.disabled = !urls.length || !missing.length;
        btn.textContent = !urls.length ? '📥 Озвучка ещё загружается…'
            : missing.length ? `📥 Скачать озвучку ${accent} для офлайна (${missing.length})`
                : `✅ Озвучка ${accent} доступна офлайн`;
    }

    async function downloadAudio(t) {
        if (downloading) return showToast('Дождитесь окончания предыдущей загрузки.', 'error');
        if (!navigator.onLine) return showToast('Нет интернета: скачать не получится.', 'error');
        downloading = t.id;
        let done = 0, failed = 0;
        try {
            const cache = await caches.open(AUDIO_CACHE);
            const { missing } = await missingAudio(t);
            const queue = missing.slice();
            const worker = async () => {
                while (queue.length) {
                    const url = queue.shift();
                    try { await cache.add(url); } catch (e) { failed++; }
                    done++;
                    const btn = ui.openId === t.id && document.getElementById('topic-offline');
                    if (btn) { btn.disabled = true; btn.textContent = `⏳ Скачиваю ${done} из ${missing.length}…`; }
                }
            };
            await Promise.all(Array.from({ length: 6 }, worker));
            showToast(failed ? `Не скачалось файлов: ${failed}. Попробуйте ещё раз.` : `Тема «${t.title}» доступна офлайн.`, failed ? 'error' : 'success');
        } catch (e) {
            showToast('Не удалось сохранить: проверьте свободное место.', 'error');
        } finally {
            downloading = '';
            const open = topicById(ui.openId);
            if (open) updateOfflineButton(open);
        }
    }

    // ---------- блок на главной (вкладка «Словарь») ----------
    function renderHome() {
        const el = document.getElementById('topics-home');
        if (!el) return;
        const started = (window.TOPICS || []).map(t => {
            const list = wordsOf(t);
            return {
                t, list,
                known: list.filter(w => w.status >= 1).length,
                done: list.every(w => w.status >= 3),
                last: list.reduce((max, w) => Math.max(max, w.lastReviewed || 0), 0)
            };
        }).filter(x => x.known && !x.done)
            .sort((a, b) => b.last - a.last || b.known / b.list.length - a.known / a.list.length)
            .slice(0, 3);
        el.innerHTML = started.length
            ? `<h3 class="topics-group">🧭 Продолжить темы</h3><div class="topics-grid">${started.map(x => `
                <button class="topic-card" data-topic-home="${x.t.id}">
                    <b>${x.t.icon} ${esc(x.t.title)}</b>${statsHtml(x.list)}
                </button>`).join('')}</div>`
            : '<button class="placement-link" data-topic-home="">🧭 Учить слова по темам →</button>';
    }

    function renderTopic(t) {
        const list = wordsOf(t);
        const own = ownSet(t);
        return `<button class="btn-secondary topics-back" data-topic-act="back">← Все темы</button>
            <div class="sets-panel">
                <h2>${t.icon} ${esc(t.title)}</h2>
                ${statsHtml(list)}
                <div class="sets-row">
                    <button class="btn-primary" data-topic-act="practice" data-mode="mixed">🔥 Большая тренировка</button>
                    <button class="btn-secondary" data-topic-act="practice" data-mode="flashcards">🗂️ Карточки</button>
                    <button class="btn-secondary" data-topic-act="practice" data-mode="quiz">✅ Тест</button>
                    <button class="btn-secondary" data-topic-act="practice" data-mode="">🎯 Другие режимы</button>
                    ${window.caches ? '<button class="btn-secondary" id="topic-offline" data-topic-act="offline">📥 Скачать для офлайна</button>' : ''}
                </div>
            </div>
            <details class="sets-panel topic-add">
                <summary>➕ Добавить слово в тему</summary>
                <input type="text" id="topic-add-word" placeholder="Английское слово" autocomplete="off">
                <div id="topic-add-hits"></div>
                <div class="sets-row">
                    <input type="text" id="topic-add-translation" placeholder="Перевод (для нового слова)" autocomplete="off">
                    <button class="btn-primary" data-topic-act="add-new">Добавить</button>
                </div>
                <p id="topic-add-error" class="sets-error"></p>
                ${own && own.wordIds.length ? `<h4>Добавлено вами</h4>${own.wordIds.map(findWordById).filter(Boolean).map(w => addRow(w,
                    `<button class="btn-secondary" data-topic-act="remove" data-id="${esc(w.id)}">Убрать</button>`)).join('')}` : ''}
            </details>
            <input type="text" id="topic-search" class="topic-search" placeholder="Поиск в теме..." value="${esc(ui.search)}" autocomplete="off">
            <div id="topic-words" class="words-grid"></div>
            <div id="topic-more" class="topic-more"></div>`;
    }

    function addRow(w, action) {
        return `<div class="set-word-row">
            <div><b>${esc(w.word)}</b> <span class="set-word-meta">${w.custom ? 'своё' : esc(w.level)}</span><br>
            <span class="set-word-tr">${esc(w.translation)}</span></div>${action}</div>`;
    }

    function renderWords() {
        const t = topicById(ui.openId);
        const box = document.getElementById('topic-words');
        if (!t || !box) return;
        const q = norm(ui.search);
        const list = wordsOf(t).filter(w => !q || norm(w.word).includes(q) || norm(w.translation).includes(q));
        const study = new Set(studyIds());
        box.innerHTML = list.slice(0, ui.shown).map(w => buildWordCardHtml(w,
            { lockStatus: true, study: true, studyOn: study.has(w.id) })).join('') ||
            '<p class="hint">Ничего не найдено.</p>';
        const rest = list.length - ui.shown;
        document.getElementById('topic-more').innerHTML = rest > 0
            ? `<button class="btn-secondary" data-topic-act="more">⬇️ Показать ещё ${Math.min(rest, PAGE)} (осталось ${rest})</button>` : '';
    }

    function renderTab() {
        const el = root();
        if (!el) return;
        const t = topicById(ui.openId);
        el.innerHTML = t ? renderTopic(t) : renderGrid();
        if (t) { renderWords(); if (window.caches) updateOfflineButton(t); }
        renderStudyBar();
    }

    // ---------- «В изучение»: плюсик на карточке и панель снизу ----------
    // vm_study_list = { ids: [...], at }: слова, которые пользователь отметил для большой тренировки.
    // Хранится и синхронизируется с облаком (account.js), чтобы выбор не пропадал при перезагрузке.
    const STUDY_KEY = 'vm_study_list';

    function studyIds() {
        try {
            const v = JSON.parse(localStorage.getItem(STUDY_KEY) || 'null');
            return v && Array.isArray(v.ids) ? v.ids.filter(id => findWordById(id)) : [];
        } catch (e) { return []; }
    }

    function saveStudy(ids) {
        try { localStorage.setItem(STUDY_KEY, JSON.stringify({ ids, at: Date.now() })); } catch (e) { /* ignore */ }
        if (window.Account && Account.touch) Account.touch();
        renderStudyBar();
    }

    function toggleStudy(id, btn) {
        const ids = studyIds();
        const on = !ids.includes(id);
        saveStudy(on ? ids.concat(id) : ids.filter(x => x !== id));
        if (btn) {
            btn.classList.toggle('on', on);
            btn.textContent = on ? '✓' : '+';
            btn.title = on ? 'Убрать из изучения' : 'Добавить в изучение';
            btn.setAttribute('aria-pressed', on ? 'true' : 'false');
        }
    }

    // панель видна во вкладках «Темы» и «Словарь», где на карточках есть плюсик
    const topicsTabActive = () => ['tab-topics', 'tab-dictionary'].some(id => {
        const tab = document.getElementById(id);
        return Boolean(tab && tab.classList.contains('active'));
    });

    function renderStudyBar() {
        let bar = document.getElementById('study-bar');
        const ids = studyIds();
        const show = ids.length > 0 && topicsTabActive();
        if (!show) { if (bar) bar.remove(); document.body.classList.remove('has-study-bar'); return; }
        if (!bar) {
            bar = document.createElement('div');
            bar.id = 'study-bar';
            bar.className = 'study-bar';
            document.body.appendChild(bar);
        }
        document.body.classList.add('has-study-bar');
        const n = ids.length;
        const names = ids.slice(0, 3).map(id => findWordById(id)).filter(Boolean).map(w => esc(w.word)).join(', ');
        bar.innerHTML = `<div class="study-bar-info"><b>В изучении: ${n} ${wordsRu(n)}</b>
                <span>${names}${n > 3 ? ' и ещё ' + (n - 3) : ''}</span></div>
            <div class="study-bar-actions">
                <button class="btn-secondary" data-study-act="clear" title="Снять все плюсики">Очистить</button>
                <button class="btn-primary" data-study-act="start">🔥 Добавить в большую тренировку</button>
            </div>`;
    }

    function startStudy() {
        const list = studyIds().map(findWordById).filter(Boolean);
        if (!list.length) return;
        saveStudy([]);   // слова ушли в тренировку, дальше их ведут повторения
        startBigWithWords(list);
    }

    document.addEventListener('click', e => {
        const tgl = e.target.closest('[data-study]');
        if (tgl) { toggleStudy(tgl.dataset.study, tgl); return; }
        const act = e.target.closest('[data-study-act]');
        if (!act) return;
        if (act.dataset.studyAct === 'clear') {
            saveStudy([]);
            document.querySelectorAll('.study-toggle.on').forEach(b => {
                b.classList.remove('on'); b.textContent = '+';
                b.title = 'Добавить в изучение'; b.setAttribute('aria-pressed', 'false');
            });
        }
        else if (act.dataset.studyAct === 'start') startStudy();
    });

    window.Study = { ids: studyIds, renderBar: renderStudyBar };
    document.addEventListener('click', e => { if (e.target.closest('.nav-btn')) setTimeout(renderStudyBar, 0); });

    // ---------- действия ----------
    function changed() {
        saveData();
        if (typeof refreshPracticeSetOptions === 'function') refreshPracticeSetOptions();
        if (typeof renderSetsTab === 'function') renderSetsTab();
        renderTab();
        const d = root().querySelector('.topic-add');
        if (d) d.open = true;
    }

    function addExisting(t, id) {
        const s = ensureSet(t);
        if (!s.wordIds.includes(id)) s.wordIds.push(id);
        changed();
        const w = findWordById(id);
        if (w) showToast(`«${w.word}» добавлено в тему.`, 'success');
    }

    function addNew(t) {
        const word = document.getElementById('topic-add-word').value.trim();
        const translation = document.getElementById('topic-add-translation').value.trim();
        const error = text => { document.getElementById('topic-add-error').textContent = text; };
        if (!word) return error('Введите английское слово.');
        const dup = UserWords.findDuplicate(word);
        if (dup) {
            if (wordIds(t).has(dup.id)) return error(`Слово «${dup.word}» уже есть в этой теме.`);
            return addExisting(t, dup.id);
        }
        const set = ensureSet(t);
        UserWords.ui.draft = { word, translation, level: 'none', ex1: '', ex2: '', setId: set.id };
        const res = UserWords.submitWord();
        UserWords.ui.error = '';
        if (!res.ok) return error(res.message);
        changed();
    }

    // Открывает вкладку «Тренировка» с выбранной темой; mode пустой — только выбрать тему
    function practice(t, mode) {
        document.querySelector('.nav-btn[data-tab="practice"]').click();
        if (typeof exitPractice === 'function') exitPractice();
        refreshPracticeSetOptions();
        document.getElementById('practice-set').value = PREFIX + t.id;
        document.getElementById('practice-category').value = 'all';
        selectPracticeDeck('default');
        updateDeckBadges();
        if (mode) startPractice(mode);
    }

    document.addEventListener('click', e => {
        const btn = e.target.closest('[data-topic-act]');
        if (!btn || !root() || !root().contains(btn)) return;
        const act = btn.dataset.topicAct;
        const t = topicById(ui.openId);
        if (act === 'open') { ui.openId = btn.dataset.id; ui.shown = PAGE; ui.search = ''; renderTab(); window.scrollTo(0, 0); }
        else if (act === 'back') { ui.openId = ''; renderTab(); }
        else if (!t) return;
        else if (act === 'more') { ui.shown += PAGE; renderWords(); }
        else if (act === 'practice') practice(t, btn.dataset.mode);
        else if (act === 'offline') downloadAudio(t);
        else if (act === 'add') addExisting(t, btn.dataset.id);
        else if (act === 'add-new') addNew(t);
        else if (act === 'remove') {
            const s = ownSet(t);
            if (s) { s.wordIds = s.wordIds.filter(x => x !== btn.dataset.id); changed(); }
        }
    });

    document.addEventListener('input', e => {
        if (e.target.id === 'topics-filter') {
            ui.topicSearch = e.target.value;
            document.getElementById('topics-groups').innerHTML = groupsHtml();
        }
        if (e.target.id === 'topic-search') { ui.search = e.target.value; ui.shown = PAGE; renderWords(); }
        if (e.target.id === 'topic-add-word') {
            const t = topicById(ui.openId);
            const q = norm(e.target.value);
            const have = wordIds(t);
            const hits = q.length < 2 ? [] : allWords()
                .filter(w => !have.has(w.id) && norm(w.word).startsWith(q)).slice(0, 5);
            document.getElementById('topic-add-error').textContent = '';
            document.getElementById('topic-add-hits').innerHTML = hits.map(w => addRow(w,
                `<button class="btn-secondary" data-topic-act="add" data-id="${esc(w.id)}">+ В тему</button>`)).join('');
        }
    });

    document.addEventListener('click', e => {
        const card = e.target.closest('[data-topic-home]');
        if (card) {
            ui.openId = card.dataset.topicHome; ui.shown = PAGE; ui.search = '';
            document.querySelector('.nav-btn[data-tab="topics"]').click();
            window.scrollTo(0, 0);
        } else if (e.target.closest('.nav-btn[data-tab="dictionary"]')) renderHome();
    });

    document.addEventListener('change', e => {
        if (e.target.classList.contains('status-selector')) renderHome();
        const open = e.target.id === 'accent-select' && topicById(ui.openId);
        if (open && window.caches) updateOfflineButton(open);
    });

    window.Topics = {
        PREFIX,
        renderTab,
        renderHome,
        list: () => window.TOPICS || [],
        wordIdsForSet(setId) {
            const t = setId.startsWith(PREFIX) ? topicById(setId.slice(PREFIX.length)) : null;
            return t ? wordIds(t) : null;
        }
    };

    refreshPracticeSetOptions();
    renderSetsTab();
    renderHome();
    renderStudyBar();
})();
