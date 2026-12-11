// grammar.js — вкладка «📐 Грамматика» (VocabMaster)
// Темы берутся из grammar_data.js (window.GRAMMAR_TOPICS). Экраны: список тем → тема (объяснение,
// примеры, частые ошибки) → тренажёр (7 типов заданий, подсказки в 3 шага, разбор со ссылкой на правило).
// localStorage: vm_grammar = { t: { topicId: { best, runs, last, step, due } }, w: { 'topicId#индекс': число ошибок } }
//   best — лучший результат тренировки в %, w — «слабые» задания для смешанной тренировки и повторения.
//   step / due — интервальное повторение темы: ступень (INTERVALS) и когда повторить (мс).
//   Тренировка темы на 80%+ поднимает ступень (если срок подошёл), ниже 60% — сбрасывает на 1 день.
//   В «Повторении дня» по PER_TOPIC заданий из тем со сроком: все верно — ступень выше, есть ошибка — ниже.
// API: GrammarUI.renderTab(), GrammarUI.merge(a, b) (для синхронизации), GrammarUI.KEY,
//   GrammarUI.stats() (награды, «Прогресс»), GrammarUI.weakCount(), GrammarUI.reviewInfo() и
//   GrammarUI.startReview() («Повторение дня»: слабые задания + темы со сроком).
(function () {
    'use strict';

    const KEY = 'vm_grammar';
    const SESSION_SIZE = 10;
    // интервальное повторение тем: ступень → через сколько дней повторить
    const INTERVALS = [1, 3, 7, 14, 30, 60, 120];
    const DAY = 24 * 60 * 60 * 1000;
    const PER_TOPIC = 2;   // заданий из каждой темы, у которой подошёл срок
    const LEVELS_ORDER = ['A1', 'A2', 'B1', 'B2', 'C1', 'C2'];
    const TYPE_LABEL = {
        choice: 'Выберите вариант', gap: 'Впишите пропущенное', order: 'Соберите предложение',
        error: 'Найдите ошибку', transform: 'Преобразуйте', translate: 'Переведите', listen: 'Аудио-диктант'
    };

    const topics = () => window.GRAMMAR_TOPICS || [];
    const byId = id => topics().find(t => t.id === id);
    // главы из grammar_data.js; если их нет — одна общая глава из готовых тем
    const chapters = () => window.GRAMMAR_CHAPTERS || [{ n: 1, title: 'Темы', topics: topics().map(t => ({ id: t.id, title: t.title, level: t.level })) }];
    const chapterOf = id => chapters().find(c => c.topics.some(r => r.id === id));
    const openChapters = new Set();   // раскрытые главы (пока открыта страница)
    let chaptersInit = false;
    const h = s => (typeof esc === 'function' ? esc(s) : String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])));

    // ---------- хранение ----------
    function load() {
        const v = (typeof readStored === 'function') ? readStored(KEY) : null;
        const d = { t: {}, w: {} };
        if (v && typeof v === 'object') {
            if (v.t && typeof v.t === 'object') d.t = v.t;
            if (v.w && typeof v.w === 'object') d.w = v.w;
        }
        return d;
    }
    function save(d) {
        try { localStorage.setItem(KEY, JSON.stringify(d)); } catch (e) { /* ignore */ }
        if (window.Account && Account.touch) Account.touch();
    }

    // объединение двух снимков (облако / другое устройство): берём лучшее
    function merge(a, b) {
        if (!a) return b || null;
        if (!b) return a;
        const n = x => Number(x) || 0;
        const out = { t: { ...(a.t || {}) }, w: { ...(a.w || {}) } };
        Object.keys(b.t || {}).forEach(id => {
            const x = out.t[id] || {}, y = b.t[id] || {};
            const fresh = n(y.last) > n(x.last) ? y : x;   // расписание — с устройства, где занимались позже
            const rec = { best: Math.max(n(x.best), n(y.best)), runs: Math.max(n(x.runs), n(y.runs)), last: Math.max(n(x.last), n(y.last)) };
            if (fresh.due) { rec.step = n(fresh.step); rec.due = n(fresh.due); }
            out.t[id] = rec;
        });
        Object.keys(b.w || {}).forEach(k => { out.w[k] = Math.max(n(out.w[k]), n(b.w[k])); });
        Object.keys(out.w).forEach(k => { if (!out.w[k]) delete out.w[k]; });
        return out;
    }

    // слабые задания (были ошибки, ещё не закреплены): [{ tid, i, n }]
    function weakList(d) {
        return Object.keys(d.w).filter(k => d.w[k] > 0)
            .map(k => { const [tid, i] = k.split('#'); return { tid, i: Number(i), n: Number(d.w[k]) || 0 }; })
            .filter(q => byId(q.tid) && byId(q.tid).ex[q.i]);
    }
    const weakCount = () => weakList(load()).length;

    // ---------- интервальное повторение тем ----------
    // срок темы; у старых записей без расписания — через день после последней тренировки
    function dueOf(p) {
        if (!p || !(Number(p.runs) > 0)) return 0;
        return Number(p.due) || (Number(p.last) || 0) + DAY;
    }
    function dueTopics(d, now) {
        const t = now || Date.now();
        return topics().filter(tp => { const due = dueOf(d.t[tp.id]); return due && due <= t; })
            .sort((a, b) => dueOf(d.t[a.id]) - dueOf(d.t[b.id]));
    }
    function schedule(p, up, down) {
        let step = Number.isFinite(Number(p.step)) && p.due ? Number(p.step) : -1;
        if (down) step = Math.max(0, step - 1);
        else if (up) step = Math.min(INTERVALS.length - 1, step + 1);
        else step = Math.max(0, step);
        p.step = step;
        p.due = Date.now() + INTERVALS[step] * DAY;
    }
    // что ждёт в «Повторении дня»: слабые задания и темы со сроком
    function reviewInfo() {
        const d = load();
        const weak = weakList(d).length, due = dueTopics(d).length;
        return { weak, topics: due, any: weak + due };
    }
    function dueText(p) {
        const due = dueOf(p);
        if (!due) return '';
        const days = Math.ceil((due - Date.now()) / DAY);
        return days <= 0 ? 'повторить сегодня' : days === 1 ? 'повторение завтра' : `повторение через ${days} ${plural(days, 'день', 'дня', 'дней')}`;
    }
    const plural = (n, one, few, many) => { const m = n % 10, c = n % 100; return m === 1 && c !== 11 ? one : m >= 2 && m <= 4 && (c < 12 || c > 14) ? few : many; };

    // сводка для наград и вкладки «Прогресс»
    // пройдена = была хотя бы одна завершённая тренировка по теме; глава освоена = все её темы на 80%+
    function stats() {
        const d = load();
        const ts = topics();
        const best = id => (d.t[id] ? Number(d.t[id].best) || 0 : 0);
        const passed = id => Boolean(d.t[id] && Number(d.t[id].runs) > 0);
        const avg = ids => (ids.length ? Math.round(ids.reduce((s, id) => s + best(id), 0) / ids.length) : 0);
        const chs = chapters().map(c => {
            const ids = c.topics.map(r => r.id).filter(id => byId(id));
            return { n: c.n, title: c.title, total: ids.length, passed: ids.filter(passed).length, good: ids.filter(id => best(id) >= 80).length, avg: avg(ids) };
        }).filter(c => c.total);
        const ids = ts.map(t => t.id);
        return {
            total: ids.length,
            passed: ids.filter(passed).length,
            good: ids.filter(id => best(id) >= 90).length,
            perfect: ids.filter(id => best(id) >= 100).length,
            avg: avg(ids),
            chapters: chs,
            chaptersDone: chs.filter(c => c.good === c.total).length,
            weak: weakList(d).length,
            due: dueTopics(d).length,
            dueWeek: ids.filter(id => { const x = dueOf(d.t[id]); return x && x <= Date.now() + 7 * DAY; }).length
        };
    }

    // ---------- проверка ответов ----------
    function norm(s) {
        return String(s ?? '').toLowerCase().replace(/[’‘`´]/g, "'")
            .replace(/[.,!?;:"«»()]/g, ' ').replace(/\s+/g, ' ').trim();
    }
    // все варианты строки с раскрытыми сокращениями (he's = he is / he has)
    function variants(s) {
        // забытый апостроф (dont, isnt, im) — опечатка, а не грамматическая ошибка
        const base = (' ' + norm(s) + ' ')
            .replace(/ (do|does|did|is|are|was|were|has|have|had|ca|wo|could|should|would)nt /g, (m, w) => ` ${w}n't `)
            .replace(/ im /g, " i'm ").replace(/ ive /g, " i've ");
        let x = base.replace(/ can't /g, ' can not ').replace(/ cannot /g, ' can not ').replace(/ won't /g, ' will not ')
            .replace(/n't /g, ' not ').replace(/'m /g, ' am ').replace(/'re /g, ' are ')
            .replace(/'ve /g, ' have ').replace(/'ll /g, ' will ').replace(/'d /g, ' would ');
        const out = new Set();
        if (x.includes("'s ")) { out.add(x.replace(/'s /g, ' is ')); out.add(x.replace(/'s /g, ' has ')); }
        else out.add(x);
        return Array.from(out).map(v => v.replace(/\s+/g, ' ').trim());
    }
    function matches(input, answers) {
        const iv = variants(input);
        if (!iv[0]) return false;
        return answers.some(a => variants(a).some(v => iv.includes(v)));
    }
    const words = s => String(s).trim().split(/\s+/);
    const stripEnd = s => String(s).trim().replace(/[.?!]+$/, '');

    // ---------- состояние экранов ----------
    let root = null;
    let view = { screen: 'home', topicId: null };
    let run = null;   // { title, queue: [{tid, i}], pos, first: Map, results, retry: Set, hint, answered, built }

    function el() { return root || (root = document.getElementById('grammar-root')); }

    function userLevel() {
        const v = typeof readStored === 'function' ? readStored('vm_user_level') : null;
        return v && LEVELS_ORDER.includes(v.level) ? v.level : null;
    }

    // ---------- главный экран ----------
    function renderHome() {
        view = { screen: 'home', topicId: null };
        const d = load();
        const lvl = userLevel();
        const weak = weakList(d).length;
        const dueSet = new Set(dueTopics(d).map(t => t.id));
        const dueNow = dueSet.size;
        const started = topics().filter(t => d.t[t.id]).length;
        if (!chaptersInit) {   // по умолчанию раскрыты главы, где уже есть готовые темы
            chapters().forEach(c => { if (c.topics.some(r => byId(r.id))) openChapters.add(c.n); });
            chaptersInit = true;
        }
        const plannedTotal = chapters().reduce((s, c) => s + c.topics.length, 0);
        const card = (ref, i) => {
            const t = byId(ref.id);
            const lvlBadge = `<span class="gr-lvl${lvl === ref.level ? ' mine' : ''}">${ref.level}</span>`;
            if (!t) return `<div class="gr-topic soon"><span class="gr-topic-title"><span class="gr-num">${i}</span>${h(ref.title)}</span>
                <span class="gr-topic-meta">${lvlBadge} скоро</span></div>`;
            const p = d.t[t.id];
            const best = p ? p.best : 0;
            const mark = !p ? '' : best >= 90 ? '🟢' : best >= 60 ? '🟡' : '🔴';
            return `<button class="gr-topic" data-gr-open="${t.id}">
                <span class="gr-topic-title"><span class="gr-num">${i}</span>${mark} ${h(t.title)}</span>
                <span class="gr-topic-sub">${h(t.sub)}</span>
                <span class="gr-topic-meta">${lvlBadge} ${t.ex.length} заданий${p ? ` · лучший результат ${best}%` : ' · не начато'}${dueSet.has(t.id) ? ' · <span class="gr-due">🔁 пора повторить</span>' : ''}</span>
                <span class="gr-bar"><span class="gr-fill" style="width:${best}%"></span></span>
            </button>`;
        };
        let num = 0;
        const chapterHtml = c => {
            const ready = c.topics.filter(r => byId(r.id));
            const done = ready.filter(r => d.t[r.id] && d.t[r.id].best >= 60).length;
            const pct = c.topics.length ? Math.round(c.topics.reduce((s, r) => s + (d.t[r.id] ? Number(d.t[r.id].best) || 0 : 0), 0) / c.topics.length) : 0;
            const open = openChapters.has(c.n);
            const cards = c.topics.map(r => card(r, ++num)).join('');
            return `<details class="gr-chapter" data-gr-chapter="${c.n}"${open ? ' open' : ''}>
                <summary>
                    <span class="gr-ch-title">Глава ${c.n}. ${h(c.title)}</span>
                    <span class="gr-ch-meta">${ready.length ? `освоено ${done} из ${c.topics.length}` : `${c.topics.length} тем · скоро`}</span>
                    <span class="gr-bar gr-ch-bar"><span class="gr-fill" style="width:${pct}%"></span></span>
                </summary>
                <div class="gr-topics">${cards}</div>
            </details>`;
        };
        el().innerHTML = `
            <div class="gr-head">
                <h2>📐 Грамматика</h2>
                <p class="hint">Короткое объяснение по-русски, примеры с озвучкой, типичные ошибки и тренажёр. ${chapters().length} глав, ${plannedTotal} тем; готово ${topics().length}, начато ${started}.${lvl ? ` Темы вашего уровня (${lvl}) отмечены цветом.` : ''}</p>
            </div>
            <div class="gr-actions">
                <button class="btn-primary" data-gr-mixed ${started ? '' : 'disabled'}>🔀 Смешанная тренировка${weak ? ` · слабых заданий: ${weak}` : ''}</button>
                ${weak + dueNow ? `<button class="btn-secondary" data-gr-review>🔁 Повторение дня${dueNow ? ` · тем по расписанию: ${dueNow}` : ''}${weak ? ` · слабых: ${weak}` : ''}</button>` : ''}
            </div>
            ${!started ? '<p class="hint">Смешанная тренировка откроется после первой пройденной темы.</p>' : ''}
            <div class="gr-chapters">${chapters().map(chapterHtml).join('')}</div>`;
        el().querySelectorAll('details.gr-chapter').forEach(det => det.addEventListener('toggle', () => {
            const n = Number(det.dataset.grChapter);
            if (det.open) openChapters.add(n); else openChapters.delete(n);
        }));
    }

    // ---------- экран темы ----------
    function renderTopic(id, sectionR) {
        const t = byId(id);
        if (!t) return renderHome();
        view = { screen: 'topic', topicId: id };
        const p = load().t[id];
        el().innerHTML = `
            <div class="arena-header"><button class="btn-secondary" data-gr-home>← Все темы</button><span class="badge">${t.level}</span></div>
            <article class="gr-article">
                ${chapterOf(id) ? `<p class="gr-topic-label">Глава ${chapterOf(id).n}. ${h(chapterOf(id).title)}</p>` : ''}
                <h2>${h(t.title)}</h2>
                <p class="gr-intro">${t.intro}</p>
                <nav class="gr-toc">${t.sections.map(s => `<a href="#" data-gr-goto="${s.r}">${h(s.h)}</a>`).join('')}</nav>
                ${t.sections.map(s => `<section class="gr-sec" id="gr-sec-${t.id}-${s.r}">
                    <h3>${h(s.h)}</h3>
                    <p class="gr-sum">📌 ${h(s.sum)}</p>
                    ${s.html}
                </section>`).join('')}
                <section class="gr-sec">
                    <h3>🔊 Примеры</h3>
                    <ul class="gr-examples">${t.examples.map(e => `<li><button class="speak-inline gr-say" data-speak="${h(e.en)}" aria-label="Озвучить">🔊</button><span><b>${h(e.en)}</b><br><small>${h(e.ru)}</small></span></li>`).join('')}</ul>
                </section>
                <section class="gr-sec">
                    <h3>⚠️ Частые ошибки</h3>
                    <ul class="gr-mistakes">${t.mistakes.map(m => `<li><s>${h(m.bad)}</s> → <b>${h(m.good)}</b><br><small>${h(m.why)}</small></li>`).join('')}</ul>
                </section>
                <div class="gr-train-btns">
                    <button class="btn-primary" data-gr-train="${t.id}">🎯 Тренировка (${Math.min(SESSION_SIZE, t.ex.length)} заданий)</button>
                    <button class="btn-secondary" data-gr-train-all="${t.id}">📋 Все задания (${t.ex.length})</button>
                </div>
                ${p ? `<p class="hint">Лучший результат: ${p.best}% · тренировок: ${p.runs}${dueText(p) ? ` · ${dueText(p)}` : ''}</p>` : ''}
            </article>`;
        if (sectionR) scrollToSection(t.id, sectionR);
        else window.scrollTo({ top: 0 });
    }

    function scrollToSection(tid, r) {
        const s = document.getElementById(`gr-sec-${tid}-${r}`);
        if (!s) return;
        s.scrollIntoView({ behavior: 'smooth', block: 'start' });
        s.classList.remove('gr-flash'); void s.offsetWidth; s.classList.add('gr-flash');
    }

    // ---------- запуск тренировки ----------
    function startTopic(id, all) {
        const t = byId(id);
        if (!t) return;
        let idx = t.ex.map((_, i) => i);
        idx = shuffle(idx);
        if (!all) idx = idx.slice(0, SESSION_SIZE);
        begin(`${t.title}`, idx.map(i => ({ tid: id, i })), [id]);
    }

    function startMixed() {
        const d = load();
        const weak = weakList(d).map(q => ({ tid: q.tid, i: q.i }));
        const startedIds = topics().filter(t => d.t[t.id]).map(t => t.id);
        const pool = [];
        startedIds.forEach(tid => byId(tid).ex.forEach((_, i) => pool.push({ tid, i })));
        const picked = shuffle(weak).slice(0, SESSION_SIZE);
        const have = new Set(picked.map(q => q.tid + '#' + q.i));
        shuffle(pool).forEach(q => { if (picked.length < SESSION_SIZE && !have.has(q.tid + '#' + q.i)) { picked.push(q); have.add(q.tid + '#' + q.i); } });
        if (!picked.length) { showToast('Сначала пройдите хотя бы одну тему', 'info'); return; }
        begin('Смешанная тренировка', shuffle(picked), []);
    }

    // «Повторение дня»: слабые задания (сначала с наибольшим числом ошибок) и по PER_TOPIC заданий
    // из тем, у которых подошёл срок (сначала самые просроченные). Всего до SESSION_SIZE.
    function startReview() {
        const d = load();
        const weak = weakList(d).sort((a, b) => b.n - a.n);
        const due = dueTopics(d);
        if (!weak.length && !due.length) { showToast('По грамматике сегодня повторять нечего ✨', 'success'); return false; }
        const picked = [], have = new Set();
        const add = q => { const k = q.tid + '#' + q.i; if (picked.length < SESSION_SIZE && !have.has(k)) { picked.push({ tid: q.tid, i: q.i }); have.add(k); return true; } return false; };
        // половина порции — слабым заданиям, остальное — темам со сроком, потом добираем слабыми
        const weakShare = due.length ? Math.ceil(SESSION_SIZE / 2) : SESSION_SIZE;
        weak.slice(0, weakShare).forEach(add);
        const reviewTopics = [];
        due.forEach(t => {
            if (picked.length >= SESSION_SIZE) return;
            const idx = shuffle(t.ex.map((_, i) => i));
            let n = 0;
            idx.forEach(i => { if (n < PER_TOPIC && add({ tid: t.id, i })) n++; });
            if (n) reviewTopics.push(t.id);
        });
        weak.forEach(add);
        const nav = document.querySelector('.nav-btn[data-tab="grammar"]');
        if (nav && !nav.classList.contains('active')) nav.click();
        begin('🔁 Повторение дня: грамматика', shuffle(picked), [], true);
        run.reviewTopics = reviewTopics;
        window.scrollTo({ top: 0 });
        return true;
    }

    function shuffle(a) {
        if (typeof shuffleArray === 'function') return shuffleArray(a);
        const b = a.slice();
        for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; }
        return b;
    }

    function begin(title, queue, topicIds, review) {
        run = { title, queue, total: queue.length, pos: 0, first: new Map(), retry: new Set(), topicIds, mistakes: [], review: Boolean(review) };
        view = { screen: 'train', topicId: view.topicId };
        if (window.Sound && Sound.resetStreak) Sound.resetStreak();
        renderTask();
    }

    // ---------- задание ----------
    function cur() {
        const q = run.queue[run.pos];
        return { q, t: byId(q.tid), ex: byId(q.tid).ex[q.i], key: q.tid + '#' + q.i };
    }

    function renderTask() {
        if (run.pos >= run.queue.length) return renderResults();
        const { t, ex, key } = cur();
        run.hint = 0; run.answered = false; run.built = [];
        const isRetry = run.first.has(key);
        const n = Math.min(run.pos + 1, run.total);
        let body = '';
        if (ex.t === 'choice') {
            body = `<p class="gr-q">${fmtGap(ex.q)}</p>
                <div class="quiz-options">${ex.opts.map((o, i) => `<button class="quiz-opt-btn" data-gr-opt="${i}">${o === '—' ? '— (без артикля)' : h(o)}</button>`).join('')}</div>`;
        } else if (ex.t === 'gap') {
            body = `<p class="gr-q">${fmtGap(ex.q)}</p>${inputHtml('Пропущенное слово…')}`;
        } else if (ex.t === 'transform') {
            body = `<p class="gr-task">${h(ex.task)}:</p><p class="gr-q">${h(ex.q)}</p>${inputHtml('Ваш вариант…')}`;
        } else if (ex.t === 'translate') {
            body = `<p class="gr-q">🇷🇺 ${h(ex.ru)}</p>${inputHtml('По-английски…')}`;
        } else if (ex.t === 'listen') {
            body = `<div class="gr-listen"><button class="btn-secondary" data-gr-play>🔊 Прослушать</button><button class="btn-secondary" data-gr-play-slow>🐢 Медленнее</button></div>${inputHtml('Запишите, что услышали…')}`;
        } else if (ex.t === 'order') {
            const tokens = shuffle(words(stripEnd(ex.a)).map((w, i) => ({ w, i })));
            run.tokens = tokens;
            body = `<p class="gr-q">🇷🇺 ${h(ex.ru)}</p>
                <div class="gr-built" id="gr-built"><span class="gr-placeholder">Нажимайте на слова по порядку</span></div>
                <div class="gr-bank" id="gr-bank">${tokens.map((tk, k) => `<button class="gr-chip" data-gr-chip="${k}">${h(tk.w)}</button>`).join('')}</div>
                <div class="gr-row"><button class="btn-secondary" data-gr-undo>↶ Убрать слово</button><button class="btn-primary" data-gr-check>Проверить</button></div>`;
        } else if (ex.t === 'error') {
            body = `<p class="gr-task">Нажмите на слово с ошибкой:</p>
                <p class="gr-q gr-err-line">${words(ex.q).map((w, i) => `<button class="gr-word" data-gr-word="${i}">${h(w)}</button>`).join(' ')}</p>`;
        }
        el().innerHTML = `
            <div class="arena-header">
                <button class="btn-secondary" data-gr-quit>← Выйти</button>
                <span class="badge">${h(TYPE_LABEL[ex.t])}${isRetry ? ' · повтор ошибки' : ''}</span>
                <span>${isRetry ? '↻' : `${n} / ${run.total}`}</span>
            </div>
            <div class="arena-card gr-card" id="gr-card">
                <p class="gr-topic-label">${h(t.title)}</p>
                ${body}
                <div class="gr-hint-box" id="gr-hint"></div>
                <div class="gr-row"><button class="btn-secondary gr-hint-btn" data-gr-hint>💡 Подсказка</button></div>
                <div id="gr-feedback"></div>
            </div>`;
        const inp = document.getElementById('gr-input');
        if (inp) setTimeout(() => inp.focus(), 50);
        if (ex.t === 'listen') setTimeout(() => say(ex.a), 250);
    }

    function inputHtml(ph) {
        return `<input type="text" id="gr-input" class="gr-input" placeholder="${h(ph)}" autocomplete="off" autocapitalize="off" spellcheck="false">
            <div class="gr-row"><button class="btn-primary" data-gr-check>Проверить</button></div>`;
    }
    const fmtGap = q => h(q).replace(/_{2,}/g, '<span class="gr-blank">_____</span>');

    function say(text, slow) {
        if (!slow) { speakText(text); return; }
        if ('speechSynthesis' in window) window.speechSynthesis.cancel();
        if (typeof playRecorded === 'function' && playRecorded(text, 0.7)) return;   // запись Piper медленнее
        if (typeof fallbackSpeak !== 'function' || typeof settings === 'undefined') { speakText(text); return; }
        const r = settings.rate;
        settings.rate = Math.max(0.5, r * 0.7);
        try { fallbackSpeak(text); } finally { settings.rate = r; }
    }

    function correctText(ex) {
        if (ex.t === 'choice') return ex.opts[ex.a] === '—' ? 'без артикля' : ex.opts[ex.a];
        if (ex.t === 'error') {
            const w = words(ex.q);
            const s = ex.a.map((i, k) => (k && i !== ex.a[k - 1] + 1 ? '… ' : '') + w[i]).join(' ').replace(/[.,!?]+$/, '');
            return `«${s}» → ${ex.fix}`;
        }
        if (ex.t === 'order' || ex.t === 'listen') return ex.a;
        return ex.a[0];
    }

    function ruleOf(t, ex) { return t.sections.find(s => s.r === ex.r); }

    function showHint() {
        if (run.answered) return;
        const { t, ex } = cur();
        run.hint = Math.min(3, run.hint + 1);
        const box = document.getElementById('gr-hint');
        const rule = ruleOf(t, ex);
        const parts = [];
        if (run.hint >= 1) parts.push(`<p>💡 ${h(ex.hint)}</p>`);
        if (run.hint >= 2 && rule) parts.push(`<p>📌 <b>${h(rule.h)}:</b> ${h(rule.sum)}</p>`);
        if (run.hint >= 3) parts.push(`<p>✅ Ответ: <b>${h(correctText(ex))}</b> <small>(задание засчитается как ошибка и вернётся в конце)</small></p>`);
        box.innerHTML = parts.join('');
        const btn = el().querySelector('[data-gr-hint]');
        if (btn) btn.textContent = run.hint === 1 ? '💡 Правило' : run.hint === 2 ? '💡 Показать ответ' : '💡 Подсказки закончились';
        if (run.hint >= 3) { if (btn) btn.disabled = true; finish(false, null, true); }
        else if (window.Sound) Sound.play('hint');
    }

    // ---------- проверка ----------
    function check(userValue) {
        if (run.answered) return;
        const { ex } = cur();
        let ok = false, shown = userValue;
        if (ex.t === 'choice') ok = Number(userValue) === ex.a;
        else if (ex.t === 'error') ok = ex.a.includes(Number(userValue));
        else if (ex.t === 'order') { shown = run.built.map(k => run.tokens[k].w).join(' '); ok = norm(shown) === norm(stripEnd(ex.a)); }
        else if (ex.t === 'listen') ok = matches(userValue, [ex.a]);
        else ok = matches(userValue, ex.a);
        if (!ok && ['gap', 'transform', 'translate', 'listen'].includes(ex.t) && !norm(userValue)) { showToast('Введите ответ', 'info'); return; }
        finish(ok, shown, false);
    }

    function finish(ok, shown, gaveUp) {
        const { t, ex, key } = cur();
        run.answered = true;
        const firstTry = !run.first.has(key);
        if (firstTry) run.first.set(key, ok && run.hint < 3);
        const d = load();
        if (ok && !gaveUp) { if (d.w[key]) { d.w[key] = Math.max(0, d.w[key] - 1); if (!d.w[key]) delete d.w[key]; } }
        else { d.w[key] = (Number(d.w[key]) || 0) + 1; if (!run.retry.has(key)) { run.retry.add(key); run.queue.push(run.queue[run.pos]); } if (firstTry) run.mistakes.push({ tid: t.id, i: cur().q.i }); }
        save(d);
        if (window.Sound) Sound.feedback(ok ? 'correct' : 'wrong', document.getElementById('gr-card'));
        if (window.Achv && Achv.answer) Achv.answer(ok ? 'correct' : 'wrong');
        if (ok && window.Daily) Daily.add();

        // подсветка
        if (ex.t === 'choice') el().querySelectorAll('[data-gr-opt]').forEach(b => {
            const i = Number(b.dataset.grOpt); b.disabled = true;
            if (i === ex.a) b.classList.add('correct'); else if (String(i) === String(shown)) b.classList.add('wrong');
        });
        if (ex.t === 'error') el().querySelectorAll('[data-gr-word]').forEach(b => {
            const i = Number(b.dataset.grWord); b.disabled = true;
            if (ex.a.includes(i)) b.classList.add('correct'); else if (String(i) === String(shown)) b.classList.add('wrong');
        });
        el().querySelectorAll('[data-gr-chip],[data-gr-undo],[data-gr-check],[data-gr-hint]').forEach(b => { b.disabled = true; });
        const inp = document.getElementById('gr-input');
        if (inp) { inp.disabled = true; inp.classList.add(ok ? 'ok' : 'bad'); }

        const rule = ruleOf(t, ex);
        const fb = document.getElementById('gr-feedback');
        fb.innerHTML = `<div class="gr-fb ${ok ? 'ok' : 'bad'}">
                <p class="gr-fb-title">${ok ? '✅ Верно!' : gaveUp ? '👀 Ответ показан' : '❌ Не совсем'}</p>
                ${!ok || ['transform', 'translate', 'listen', 'order'].includes(ex.t) ? `<p>Правильно: <b>${h(correctText(ex))}</b>${['listen', 'order', 'transform', 'translate'].includes(ex.t) ? ` <button class="speak-inline" data-speak="${h(ex.t === 'order' || ex.t === 'listen' ? ex.a : ex.a[0])}">🔊</button>` : ''}</p>` : ''}
                <p class="gr-why">${h(ex.why)}</p>
                ${rule && !ok ? `<p class="gr-rule">📌 ${h(rule.sum)} <a href="#" data-gr-rule="${t.id}|${rule.r}">Открыть правило</a></p>` : ''}
            </div>
            <div class="gr-row"><button class="btn-primary" data-gr-next id="gr-next">Дальше →</button></div>`;
        setTimeout(() => { const n = document.getElementById('gr-next'); if (n) n.focus(); }, 30);
    }

    // ---------- окно с правилом (не прерывая тренировку) ----------
    function openRuleModal(tid, r) {
        const t = byId(tid);
        const s = t && t.sections.find(x => x.r === r);
        if (!s) return;
        let box = document.getElementById('gr-rule-modal');
        if (box) box.remove();
        box = document.createElement('div');
        box.id = 'gr-rule-modal';
        box.className = 'modal';
        box.innerHTML = `<div class="modal-content gr-article" style="max-width:560px">
            <button class="close-modal" data-gr-close>✕</button>
            <p class="gr-topic-label">${h(t.title)}</p><h3>${h(s.h)}</h3><p class="gr-sum">📌 ${h(s.sum)}</p>${s.html}</div>`;
        box.addEventListener('click', e => { if (e.target === box || e.target.closest('[data-gr-close]')) box.remove(); });
        document.body.appendChild(box);
    }

    // ---------- итоги ----------
    function renderResults() {
        const total = run.total;
        const firstKeys = Array.from(run.first.keys()).slice(0, total);
        const right = firstKeys.filter(k => run.first.get(k)).length;
        const pct = total ? Math.round(right / total * 100) : 0;
        const d = load();
        const now = Date.now();
        run.topicIds.forEach(id => {
            const p = d.t[id] || { best: 0, runs: 0, last: 0 };
            const rec = { ...p, best: Math.max(Number(p.best) || 0, pct), runs: (Number(p.runs) || 0) + 1, last: now };
            // интервалы: хорошо и срок подошёл (или первый раз) — ступень выше; плохо — сначала
            const wasDue = !p.due || p.due <= now;
            if (pct >= 80) schedule(rec, wasDue, false);
            else if (pct < 60) { rec.step = 0; rec.due = now + INTERVALS[0] * DAY; }
            else schedule(rec, false, false);
            d.t[id] = rec;
        });
        // повторение: темы со сроком — по их заданиям в этой порции (первая попытка)
        const moved = [];
        (run.reviewTopics || []).forEach(id => {
            const keys = Array.from(run.first.keys()).filter(k => k.split('#')[0] === id);
            if (!keys.length || !d.t[id]) return;
            const allOk = keys.every(k => run.first.get(k));
            schedule(d.t[id], allOk, !allOk);
            d.t[id].last = now;
            moved.push({ id, ok: allOk, text: dueText(d.t[id]) });
        });
        // смешанная тренировка: отметить затронутые темы как начатые
        if (!run.topicIds.length) run.queue.forEach(q => { if (!d.t[q.tid]) d.t[q.tid] = { best: 0, runs: 0, last: Date.now() }; });
        save(d);
        if (window.Sound) Sound.play(pct >= 80 ? 'done' : 'hint');
        // повторение грамматики считается в счётчик «Повторений дня» (слова в нём не учитываются)
        if (run.review && window.Achv && Achv.onReview) Achv.onReview({ total: 0, correct: right, wrong: total - right, perfect: false });
        else if (window.Achv && Achv.schedule) Achv.schedule();   // награды за темы
        const left = weakList(d).length + dueTopics(d).length;   // что ещё осталось на сегодня
        const movedHtml = moved.length ? `<div class="gr-mist-list"><h3>Темы по расписанию</h3><ul>${moved.map(m =>
            `<li>${m.ok ? '✅' : '↩️'} ${h(byId(m.id).title)}<br><small>${m.ok ? 'Закреплено' : 'Была ошибка'} · ${h(m.text)}</small></li>`).join('')}</ul></div>` : '';
        const topicNext = backTopic0(d);
        const msg = pct === 100 ? '🏆 Без единой ошибки!' : pct >= 80 ? '🎉 Отлично!' : pct >= 50 ? '👍 Неплохо, ещё немного практики' : '📚 Стоит перечитать правила и попробовать снова';
        const mistakes = run.mistakes.map(m => {
            const t = byId(m.tid), ex = t.ex[m.i], rule = ruleOf(t, ex);
            const q = ex.q || ex.ru || '🎧 диктант';
            return `<li><span>${h(q)}</span><br><small>Правильно: <b>${h(correctText(ex))}</b>${rule ? ` · <a href="#" data-gr-rule="${t.id}|${rule.r}">${h(rule.h)}</a>` : ''}</small></li>`;
        }).join('');
        const backTopic = run.topicIds.length === 1 ? run.topicIds[0] : null;
        el().innerHTML = `
            <div class="arena-card gr-card">
                <h2>${msg}</h2>
                <p class="gr-score">${right} / ${total} <small>с первой попытки (${pct}%)</small></p>
                <p class="hint">${h(run.title)}${run.review ? (left ? ` · на сегодня ещё осталось: ${left}` : ' · на сегодня по грамматике всё ✨') : ''}${topicNext ? ` · ${h(topicNext)}` : ''}</p>
                ${movedHtml}
                ${mistakes ? `<div class="gr-mist-list"><h3>Над чем поработать</h3><ul>${mistakes}</ul></div>` : ''}
                <div class="gr-row gr-row-wrap">
                    ${backTopic ? `<button class="btn-primary" data-gr-train="${backTopic}">🔁 Ещё раз</button><button class="btn-secondary" data-gr-open="${backTopic}">📖 К теме</button>`
                        : run.review ? (left ? `<button class="btn-primary" data-gr-review>🔁 Ещё порция (${left})</button>` : '')
                        : `<button class="btn-primary" data-gr-mixed>🔁 Ещё раз</button>`}
                    <button class="btn-secondary" data-gr-home>Все темы</button>
                </div>
            </div>`;
        run = null;
    }

    // для тренировки одной темы: когда её повторить
    function backTopic0(d) {
        if (!run || run.topicIds.length !== 1) return '';
        return dueText(d.t[run.topicIds[0]]);
    }

    // ---------- события ----------
    function onClick(e) {
        const a = e.target.closest('[data-gr-open],[data-gr-home],[data-gr-goto],[data-gr-train],[data-gr-train-all],[data-gr-mixed],[data-gr-review],[data-gr-opt],[data-gr-word],[data-gr-chip],[data-gr-undo],[data-gr-check],[data-gr-hint],[data-gr-next],[data-gr-quit],[data-gr-play],[data-gr-play-slow],[data-gr-rule]');
        if (!a || a.disabled) return;
        const ds = a.dataset;
        if (ds.grOpen) return renderTopic(ds.grOpen);
        if ('grHome' in ds) return renderHome();
        if (ds.grGoto) { e.preventDefault(); return scrollToSection(view.topicId, ds.grGoto); }
        if (ds.grTrain) return startTopic(ds.grTrain, false);
        if (ds.grTrainAll) {
            const tid = ds.grTrainAll;   // расширенная практика темы: платная
            return window.Pro ? Pro.gate('Расширенная практика по теме', () => startTopic(tid, true)) : startTopic(tid, true);
        }
        if ('grMixed' in ds) return startMixed();
        if ('grReview' in ds) return startReview();
        if (ds.grRule) { e.preventDefault(); const [tid, r] = ds.grRule.split('|'); return openRuleModal(tid, r); }
        if (!run) return;
        const { ex } = cur();
        if (ds.grOpt !== undefined) return check(ds.grOpt);
        if (ds.grWord !== undefined) return check(ds.grWord);
        if (ds.grChip !== undefined) { const k = Number(ds.grChip); if (!run.built.includes(k)) { run.built.push(k); a.classList.add('used'); a.disabled = true; drawBuilt(); } return; }
        if ('grUndo' in ds) { const k = run.built.pop(); if (k !== undefined) { const b = el().querySelector(`[data-gr-chip="${k}"]`); if (b) { b.disabled = false; b.classList.remove('used'); } drawBuilt(); } return; }
        if ('grCheck' in ds) {
            if (ex.t === 'order') { if (run.built.length < run.tokens.length) { showToast('Используйте все слова', 'info'); return; } return check(); }
            const inp = document.getElementById('gr-input');
            return check(inp ? inp.value : '');
        }
        if ('grHint' in ds) return showHint();
        if ('grNext' in ds) { run.pos++; return renderTask(); }
        if ('grPlay' in ds) return say(ex.a);
        if ('grPlaySlow' in ds) return say(ex.a, true);
        if ('grQuit' in ds) {
            const done = run.first.size;
            if (done && !confirm('Выйти из тренировки? Результат не сохранится.')) return;
            const tid = run.topicIds.length === 1 ? run.topicIds[0] : null;
            run = null;
            return tid ? renderTopic(tid) : renderHome();
        }
    }

    function drawBuilt() {
        const box = document.getElementById('gr-built');
        if (!box) return;
        box.innerHTML = run.built.length
            ? run.built.map(k => `<span class="gr-chip in">${h(run.tokens[k].w)}</span>`).join(' ')
            : '<span class="gr-placeholder">Нажимайте на слова по порядку</span>';
    }

    function onKey(e) {
        if (!run || view.screen !== 'train') return;
        const tab = document.getElementById('tab-grammar');
        if (!tab || !tab.classList.contains('active')) return;
        if (e.key !== 'Enter') return;
        if (document.getElementById('gr-rule-modal')) return;
        e.preventDefault();
        if (run.answered) { run.pos++; renderTask(); return; }
        if (e.target && e.target.id === 'gr-input') check(e.target.value);
        else if (cur().ex.t === 'order' && run.built.length === run.tokens.length) check();
    }

    function renderTab() {
        if (!el()) return;
        if (view.screen === 'train' && run) return;          // не сбрасывать идущую тренировку
        if (view.screen === 'topic' && view.topicId) return renderTopic(view.topicId);
        renderHome();
    }

    document.addEventListener('DOMContentLoaded', () => { el(); });
    if (el()) el().addEventListener('click', onClick);
    else document.addEventListener('DOMContentLoaded', () => el() && el().addEventListener('click', onClick));
    document.addEventListener('keydown', onKey);

    window.GrammarUI = { renderTab, merge, KEY, stats, weakCount, reviewInfo, startReview, _t: { variants, matches, norm } };
})();
