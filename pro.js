// pro.js — подписка «Про» (VocabMaster)
// Источник правды: документ Firestore entitlements/{uid} ({ pro, until, source }). Клиент его только читает,
// записывает сервер после проверки оплаты (см. PRO_SETUP.md и firestore.rules). Поэтому флаг «Про» нельзя
// выставить себе из консоли браузера: без документа в облаке сервер не отдаст платное.
// Для работы без интернета последний ответ запоминается в localStorage (vm_pro) и действует до конца
// оплаченного периода плюс 3 дня запаса. Это защита «от случайного», а не от взломщика: файлы приложения
// лежат у пользователя, поэтому по-настоящему платное (озвучка, ИИ-проверка) держите на сервере.
// API: Pro.isPro(), Pro.until(), Pro.refresh(), Pro.gate(название, действие), Pro.paywall(название),
//      Pro.statusHtml(), Pro.onAuth(user). Событие 'vm-pro-change' на window при смене статуса.
// Ограничения для бесплатных включает флаг window.VM_PRO_ENFORCE = true (firebase-config.js); пока он выключен,
// Pro.can() всегда true и ни один гейт ничего не закрывает. Состав бесплатного — объект FREE ниже.
(function () {
    'use strict';

    const KEY = 'vm_pro';
    const GRACE_MS = 3 * 24 * 3600 * 1000;
    const MIN_REFRESH_MS = 60 * 1000;

    function read() {
        try {
            const v = JSON.parse(localStorage.getItem(KEY) || 'null');
            return v && typeof v === 'object' && v.uid ? v : null;
        } catch (e) { return null; }
    }
    function write(v) {
        try { if (v) localStorage.setItem(KEY, JSON.stringify(v)); else localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
    }

    let state = read();      // { uid, until, at } или null
    let lastRefresh = 0;
    let refreshing = false;

    const emit = () => { try { window.dispatchEvent(new CustomEvent('vm-pro-change')); } catch (e) { /* ignore */ } };

    function until() { return state && state.until > 0 ? state.until : 0; }

    function isPro() {
        if (!state || !state.until) return false;
        const u = window.Account && Account.user ? Account.user() : null;
        if (u && u.uid !== state.uid) return false;   // запись от другого аккаунта
        if (!u) {
            // вход ещё поднимается или нет сети: верим запомненному, только если на устройстве есть этот вход
            let meta = null;
            try { meta = JSON.parse(localStorage.getItem('vm_cloud_meta') || 'null'); } catch (e) { /* ignore */ }
            if (!meta || meta.out || meta.uid !== state.uid) return false;
        }
        return Date.now() < state.until + GRACE_MS;
    }

    function toMs(v) {
        if (typeof v === 'number') return v;
        if (v && typeof v.toMillis === 'function') return v.toMillis();
        return 0;
    }

    async function refresh(force) {
        const u = window.Account && Account.user ? Account.user() : null;
        if (!u || refreshing) return isPro();
        if (!force && Date.now() - lastRefresh < MIN_REFRESH_MS) return isPro();
        refreshing = true;
        const was = isPro();
        try {
            const { db } = await Account.firebase();
            const doc = await db.collection('entitlements').doc(u.uid).get();
            const d = doc.exists ? doc.data() : null;
            const end = d && d.pro === true ? toMs(d.until) : 0;
            state = { uid: u.uid, until: end, at: Date.now() };
            write(state);
            lastRefresh = Date.now();
        } catch (e) {
            // нет сети или облако не ответило: остаётся запомненный статус
        } finally {
            refreshing = false;
        }
        if (was !== isPro()) emit();
        return isPro();
    }

    // вызывается из account.js при смене состояния входа
    function onAuth(u) {
        decorate();
        if (!u) {
            const meta = (function () { try { return JSON.parse(localStorage.getItem('vm_cloud_meta') || 'null'); } catch (e) { return null; } })();
            // сам вышел: статус не храним; сессия слетела: оставляем запомненный до повторного входа
            if (!meta || meta.out) { const was = isPro(); state = null; write(null); if (was) emit(); }
            return;
        }
        if (state && state.uid !== u.uid) { state = null; write(null); emit(); }
        refresh(true);
    }

    function dateText(ms) { return new Date(ms).toLocaleDateString('ru-RU'); }

    function statusHtml() {
        if (isPro()) {
            const e = until();
            const lapsed = e && Date.now() > e;
            return `<p class="pro-status pro-on">⭐ <b>Про</b> ${lapsed ? 'истёк ' + dateText(e) + ' (проверьте подключение к интернету)' : 'до ' + dateText(e)}</p>`;
        }
        return '<p class="pro-status">⭐ Про: не подключён</p>';
    }

    // Окно «это в Про». Кнопки оплаты добавятся, когда подключится приём платежей (см. PRO_SETUP.md).
    function paywall(feature) {
        let box = document.getElementById('pro-modal');
        if (box) box.remove();
        box = document.createElement('div');
        box.id = 'pro-modal';
        box.className = 'modal';
        const signed = window.Account && Account.signedIn && Account.signedIn();
        box.innerHTML = `<div class="modal-content" style="max-width: 420px;">
            <button class="close-modal" data-pro="close" aria-label="Закрыть">✕</button>
            <h3>⭐ Это входит в Про</h3>
            <p>${feature ? '«' + String(feature).replace(/[<>&"]/g, '') + '» доступно по подписке Про.' : 'Эта возможность доступна по подписке Про.'}</p>
            <p class="hint">Подписка привязывается к аккаунту и работает на всех ваших устройствах.${signed ? '' : ' Сначала войдите в аккаунт.'}</p>
            ${signed ? '' : '<button class="btn-primary" data-pro="login">Войти в аккаунт</button>'}
            <button class="btn-secondary" data-pro="close">Закрыть</button>
        </div>`;
        box.addEventListener('click', e => {
            if (e.target === box) { box.remove(); return; }
            const a = e.target.closest('[data-pro]');
            if (!a) return;
            box.remove();
            if (a.dataset.pro === 'login' && window.Account) Account.open();
        });
        document.body.appendChild(box);
    }

    // ---------- что бесплатно, что в Про ----------
    // Ограничения ВЫКЛЮЧЕНЫ, пока в firebase-config.js не стоит window.VM_PRO_ENFORCE = true. Гейты расставлены
    // заранее: при выключенном флаге они всех пропускают и ничего не меняют. Преподаватель (VM_ADMIN_UID) может
    // включить «просмотр как бесплатный пользователь» у себя в окне аккаунта, не трогая флаг.
    const FREE = {
        dailyWords: 20,                                                       // новых слов в день без Про
        modes: ['flashcards', 'quiz', 'spelling', 'scramble', 'blitz', 'mixed'], // бесплатные тренировки (mixed: классическая)
        ieltsSubs: ['guide', 'types']                                        // бесплатные разделы IELTS: «О тесте» и «Типы заданий»
    };
    const MODE_NAMES = {
        context: 'Контекст', odd: 'Лишнее слово', pairs: 'Найди пары', listen: 'На слух', revctx: 'Обратный контекст',
        phrase: 'Собери фразу', audioctx: 'Аудио-контекст', pronounce: 'Произношение', synonyms: 'Синонимы и антонимы', story: 'Мини-история'
    };
    const PREVIEW_KEY = 'vm_pro_preview';

    function previewFree() {
        try { return isAdmin() && localStorage.getItem(PREVIEW_KEY) === '1'; } catch (e) { return false; }
    }
    function setPreviewFree(on) {
        try { if (on) localStorage.setItem(PREVIEW_KEY, '1'); else localStorage.removeItem(PREVIEW_KEY); } catch (e) { /* ignore */ }
        decorate();
        emit();
    }
    const enforced = () => window.VM_PRO_ENFORCE === true || previewFree();
    // можно ли пользоваться платным: ограничения выключены, есть Про, либо это преподаватель (кроме режима просмотра)
    function can() { return !enforced() || isPro() || (isAdmin() && !previewFree()); }

    // Pro.gate('Экзамен IELTS', () => start()): выполняет действие для подписчика, остальным показывает окно
    function gate(feature, fn) {
        if (can()) { return fn(); }
        paywall(feature);
        return undefined;
    }

    // тренировка слов: true — можно запускать
    function allowMode(mode) {
        if (can()) return true;
        if (mode === 'mixed') {
            const v = document.querySelector('input[name="big-variant"]:checked');
            if (v && v.value === 'extended') { paywall('Расширенная большая тренировка'); return false; }
            const today = window.Daily && Daily.info ? Daily.info().today : 0;
            if (today >= FREE.dailyWords) { paywall('Больше ' + FREE.dailyWords + ' новых слов в день'); return false; }
            return true;
        }
        if (FREE.modes.includes(mode)) return true;
        paywall('Тренировка «' + (MODE_NAMES[mode] || mode) + '»');
        return false;
    }

    // IELTS: true — переход закрыт (окно уже показано); ds — dataset нажатого элемента
    function ieltsLocked(ds) {
        if (can()) return false;
        const locked = Boolean(ds.ieTrain || ds.ieSet || ds.ieVocab !== undefined || (ds.ieSub && !FREE.ieltsSubs.includes(ds.ieSub)));
        if (locked) paywall('Расширенный IELTS: практика, фразы, тренажёры');
        return locked;
    }

    // значок «⭐ Про» на закрытых тренировках (только когда ограничения действуют и Про нет)
    function decorate() {
        const lock = !can();
        document.querySelectorAll('[onclick^="startPractice("]').forEach(el => {
            const m = /startPractice\('([a-z]+)'\)/.exec(el.getAttribute('onclick') || '');
            if (!m || FREE.modes.includes(m[1])) return;
            el.classList.toggle('pro-lock', lock);
            const has = el.querySelector('.pro-badge');
            if (lock && !has) { const b = document.createElement('span'); b.className = 'pro-badge'; b.textContent = '⭐ Про'; el.appendChild(b); }
            else if (!lock && has) has.remove();
        });
        const ext = document.querySelector('input[name="big-variant"][value="extended"]');
        const lab = ext && ext.closest('label');
        if (lab) {
            lab.classList.toggle('pro-lock', lock);
            const has = lab.querySelector('.pro-badge');
            if (lock && !has) { const b = document.createElement('span'); b.className = 'pro-badge'; b.textContent = '⭐ Про'; lab.appendChild(b); }
            else if (!lock && has) has.remove();
        }
    }
    window.addEventListener('vm-pro-change', decorate);
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', decorate); else decorate();

    document.addEventListener('visibilitychange', () => { if (!document.hidden) refresh(false); });

    // ---------- панель преподавателя: бесплатный Про ученикам ----------
    // Кнопка видна только аккаунту с uid из window.VM_ADMIN_UID (firebase-config.js); писать в облако
    // разрешают только правила Firestore (isAdmin в firestore.rules), так что подделать интерфейс бесполезно.
    // Ученик присылает свой код друга (6 символов), панель находит его аккаунт и пишет entitlements/{uid} с source 'gift'.
    const DAY = 864e5;
    const E = s => (typeof esc === 'function' ? esc(s) : String(s).replace(/[<>&"]/g, ''));

    function isAdmin() {
        const u = window.Account && Account.user ? Account.user() : null;
        return Boolean(u && window.VM_ADMIN_UID && u.uid === window.VM_ADMIN_UID);
    }

    const normCode = raw => String(raw || '').toUpperCase().replace(/[^A-Z0-9]/g, '');

    async function adminDb() { return (await Account.firebase()).db; }

    // строки вида «КОД имя ученика»; возвращает отчёт по каждой строке
    async function adminGrant(text, days) {
        const db = await adminDb();
        const report = [];
        const lines = String(text || '').split('\n').map(l => l.trim()).filter(Boolean);
        for (const line of lines) {
            const m = /^(\S+)\s*(.*)$/.exec(line);
            const code = normCode(m[1]);
            const note = m[2].trim().slice(0, 40);
            if (code.length !== 6) { report.push({ ok: false, text: `«${line}»: код должен состоять из 6 символов` }); continue; }
            try {
                const c = await db.collection('codes').doc(code).get();
                if (!c.exists) { report.push({ ok: false, text: `${code}: такого кода нет` }); continue; }
                const uid = c.data().uid;
                const ref = db.collection('entitlements').doc(uid);
                const cur = await ref.get();
                const d = cur.exists ? cur.data() : null;
                if (d && d.source !== 'gift') { report.push({ ok: false, text: `${code}: у ученика уже платная подписка, подарок не нужен` }); continue; }
                const base = Math.max(Date.now(), d && d.pro ? toMs(d.until) : 0);
                const end = base + days * DAY;
                await ref.set({ pro: true, until: end, source: 'gift', note: note || (d && d.note) || '', code, at: Date.now() });
                report.push({ ok: true, text: `${code}${note ? ' (' + note + ')' : ''}: Про до ${dateText(end)}` });
            } catch (e) {
                report.push({ ok: false, text: `${code}: ${e && e.code === 'permission-denied' ? 'нет прав (проверьте uid в firestore.rules)' : 'не получилось, проверьте интернет'}` });
            }
        }
        return report;
    }

    async function adminList() {
        const db = await adminDb();
        const snap = await db.collection('entitlements').where('source', '==', 'gift').get();
        const rows = [];
        for (const doc of snap.docs) {
            const d = doc.data();
            let name = d.note || '';
            if (!name) {
                try { const p = await db.collection('profiles').doc(doc.id).get(); name = p.exists ? (p.data().name || '') : ''; } catch (e) { /* ignore */ }
            }
            rows.push({ uid: doc.id, name, code: d.code || '', until: toMs(d.until), pro: d.pro === true });
        }
        return rows.sort((a, b) => b.until - a.until);
    }

    async function adminExtend(uid, days) {
        const db = await adminDb();
        const ref = db.collection('entitlements').doc(uid);
        const cur = await ref.get();
        if (!cur.exists) return;
        const d = cur.data();
        const base = Math.max(Date.now(), d.pro ? toMs(d.until) : 0);
        await ref.set({ pro: true, until: base + days * DAY, source: 'gift', note: d.note || '', code: d.code || '', at: Date.now() });
    }

    async function adminRevoke(uid) {
        await (await adminDb()).collection('entitlements').doc(uid).delete();
    }

    async function openAdmin() {
        if (!isAdmin()) return;
        let box = document.getElementById('pro-admin-modal');
        if (box) box.remove();
        box = document.createElement('div');
        box.id = 'pro-admin-modal';
        box.className = 'modal';
        document.body.appendChild(box);
        let rows = null, report = [], err = '', busy = false, days = 90, draft = '';

        const render = () => {
            const now = Date.now();
            const list = rows === null ? '<p class="hint">Загружаю список…</p>'
                : rows.length === 0 ? '<p class="hint">Пока никому не выдано.</p>'
                : `<div class="pro-adm-list">${rows.map(r => {
                    const active = r.pro && r.until > now;
                    return `<div class="pro-adm-row"><div><b>${E(r.name || 'без имени')}</b> <small>${E(r.code)}</small><br><small>${active ? 'до ' + dateText(r.until) : 'закончился ' + dateText(r.until)}</small></div>
                        <div class="pro-adm-btns"><button class="btn-secondary" data-adm="extend" data-uid="${E(r.uid)}" ${busy ? 'disabled' : ''}>+ срок</button><button class="btn-secondary" data-adm="revoke" data-uid="${E(r.uid)}" ${busy ? 'disabled' : ''}>Отозвать</button></div></div>`;
                }).join('')}</div>`;
            box.innerHTML = `<div class="modal-content" style="max-width: 520px; max-height: 92vh; overflow-y: auto;">
                <button class="close-modal" data-adm="close" aria-label="Закрыть">✕</button>
                <h3>🎓 Преподаватель: бесплатный Про</h3>
                <p class="hint">Ученик открывает «Друзья» и присылает вам свой код (6 символов). Вставьте коды по одному в строке, после кода можно написать имя.</p>
                <textarea id="pro-adm-codes" rows="5" placeholder="K7M2QX Анна&#10;P4T9LZ Игорь">${E(draft)}</textarea>
                <label class="setting-label" for="pro-adm-days">На какой срок (добавляется к текущему)</label>
                <select id="pro-adm-days">
                    ${[[30, '1 месяц'], [90, '3 месяца'], [180, '6 месяцев'], [365, '1 год']].map(([n, t]) => `<option value="${n}" ${n === days ? 'selected' : ''}>${t}</option>`).join('')}
                </select>
                <button class="btn-primary" data-adm="grant" ${busy ? 'disabled' : ''}>Выдать Про</button>
                ${err ? `<p class="acc-msg">${E(err)}</p>` : ''}
                ${report.map(r => `<p class="${r.ok ? 'pro-adm-ok' : 'acc-msg'}">${r.ok ? '✅' : '⚠️'} ${E(r.text)}</p>`).join('')}
                <h4>Выданные доступы</h4>
                ${list}
            </div>`;
        };

        const reload = async () => {
            try { rows = await adminList(); err = ''; } catch (e) { rows = []; err = e && e.code === 'permission-denied' ? 'Нет прав: проверьте uid в firestore.rules и опубликуйте правила.' : 'Не удалось загрузить список. Проверьте интернет.'; }
            render();
        };

        box.addEventListener('click', async e => {
            if (e.target === box) { box.remove(); return; }
            const a = e.target.closest('[data-adm]');
            if (!a || busy) return;
            const act = a.dataset.adm;
            if (act === 'close') { box.remove(); return; }
            const ta = box.querySelector('#pro-adm-codes');
            const sel = box.querySelector('#pro-adm-days');
            if (ta) draft = ta.value;
            if (sel) days = Number(sel.value) || 90;
            busy = true; err = '';
            try {
                if (act === 'grant') {
                    report = await adminGrant(draft, days);
                    if (report.every(r => r.ok)) draft = '';
                } else if (act === 'extend') {
                    await adminExtend(a.dataset.uid, days); report = [];
                } else if (act === 'revoke') {
                    if (!confirm('Отозвать бесплатный Про у этого ученика?')) { busy = false; return; }
                    await adminRevoke(a.dataset.uid); report = [];
                }
            } catch (ex) { err = ex && ex.code === 'permission-denied' ? 'Нет прав.' : 'Не получилось. Проверьте интернет.'; }
            busy = false;
            render();
            await reload();
        });
        render();
        reload();
    }

    window.Pro = {
        isPro, until, refresh, onAuth, gate, paywall, statusHtml, isAdmin, openAdmin,
        can, enforced, allowMode, ieltsLocked, previewFree, setPreviewFree, FREE,
        _t: { read, GRACE_MS, normCode }
    };
})();
