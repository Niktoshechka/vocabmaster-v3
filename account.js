// account.js — аккаунт и облачная синхронизация прогресса (VocabMaster)
// Вход: Google и почта с паролем (Firebase Authentication). Хранение: один документ Firestore users/{uid}
// с полем payload (JSON прогресса). Прогресс на устройствах объединяется (см. mergeSnapshots), ничего не теряется.
// Без настроенного firebase-config.js приложение работает как раньше: всё только в браузере.
// Firebase SDK подгружается с серверов Google только когда нужен вход или пользователь уже входил на этом устройстве.
// localStorage: vm_cloud_meta = { uid, epoch, lastSync }
// API: Account.open(), Account.signedIn(), Account.touch(), Account.afterReset(); для тестов: Account._t.
(function () {
    'use strict';

    const META_KEY = 'vm_cloud_meta';
    const SDK = 'https://www.gstatic.com/firebasejs/10.14.1/';
    const MAX_PAYLOAD = 900000;     // у документа Firestore лимит 1 МиБ
    const PUSH_DELAY_MS = 45000;    // изменения уходят в облако не чаще раза в 45 секунд

    // ---------- снимок прогресса ----------
    const LS_KEYS = { daily: 'vm_daily', dialogs: 'vm_dialogs', dialogStats: 'vm_dialog_stats', levelHistory: 'vm_level_history', userLevel: 'vm_user_level', achv: 'vm_achv', deleted: 'vm_deleted', grammar: 'vm_grammar' };

    function buildSnapshot(epoch) {
        const wd = buildWordsDelta();
        const verbs = {};
        irregularVerbs.forEach(v => { if (v.status) verbs[v.id] = v.status; });
        const snap = { v: 1, epoch: epoch || 0, at: Date.now(), words: { d: wd.d, x: wd.x }, userWords: userWords, userSets: userSets, verbs };
        Object.keys(LS_KEYS).forEach(k => { snap[k] = readStored(LS_KEYS[k]); });
        return JSON.parse(JSON.stringify(snap));
    }

    // ---------- объединение двух снимков (чистые функции) ----------
    const num = v => Number(v) || 0;

    function pickWordRecord(a, b) {
        if (!a) return b;
        if (!b) return a;
        const ta = num(a.lastReviewed), tb = num(b.lastReviewed);
        if (ta !== tb) return ta > tb ? a : b;
        return num(a.status) >= num(b.status) ? a : b;
    }

    function mergeWordDelta(da, db) {
        const out = {};
        const ids = new Set(Object.keys(da || {}).concat(Object.keys(db || {})));
        ids.forEach(id => { out[id] = pickWordRecord((da || {})[id], (db || {})[id]); });
        return out;
    }

    function mergeById(la, lb) {
        const map = new Map();
        (la || []).forEach(x => x && x.id && map.set(x.id, x));
        (lb || []).forEach(x => {
            if (!x || !x.id) return;
            const cur = map.get(x.id);
            map.set(x.id, cur ? pickWordRecord(cur, x) : x);
        });
        return Array.from(map.values());
    }

    function mergeSets(la, lb) {
        const map = new Map();
        (la || []).concat(lb || []).forEach(s => {
            if (!s || !s.id) return;
            const cur = map.get(s.id);
            if (!cur) map.set(s.id, { ...s, wordIds: Array.from(new Set(s.wordIds || [])) });
            else cur.wordIds = Array.from(new Set(cur.wordIds.concat(s.wordIds || [])));
        });
        return Array.from(map.values());
    }

    function mergeDaily(a, b) {
        if (!a) return b || null;
        if (!b) return a;
        const out = { minutes: a.chosen ? a.minutes : (b.minutes || a.minutes), chosen: Boolean(a.chosen || b.chosen), best: Math.max(num(a.best), num(b.best)), days: {} };
        const keys = new Set(Object.keys(a.days || {}).concat(Object.keys(b.days || {})));
        keys.forEach(k => {
            const x = (a.days || {})[k] || {}, y = (b.days || {})[k] || {};
            out.days[k] = {
                n: Math.max(num(x.n), num(y.n)), w: Math.max(num(x.w), num(y.w)), sec: Math.max(num(x.sec), num(y.sec)),
                ids: Array.from(new Set((x.ids || []).concat(y.ids || []))), met: Boolean(x.met || y.met)
            };
        });
        return out;
    }

    function mergeMaxMap(a, b) {
        const out = { ...(a || {}) };
        Object.keys(b || {}).forEach(k => { out[k] = Math.max(num(out[k]), num(b[k])); });
        return out;
    }

    function mergeDialogStats(a, b) {
        const out = { ...(a || {}) };
        Object.keys(b || {}).forEach(k => { if (!out[k] || num(b[k].plays) > num(out[k].plays)) out[k] = b[k]; });
        return out;
    }

    function mergeHistory(a, b) {
        const seen = new Set();
        const all = (a || []).concat(b || []).filter(h => { const k = JSON.stringify(h); if (seen.has(k)) return false; seen.add(k); return true; });
        return all.sort((x, y) => num(x.at) - num(y.at)).slice(-100);
    }

    function mergeAchv(a, b) {
        if (!a) return b || null;
        if (!b) return a;
        const u = { ...(a.u || {}) };
        Object.keys(b.u || {}).forEach(k => { u[k] = u[k] ? Math.min(u[k], b.u[k]) : b.u[k]; });
        const s = mergeMaxMap(a.s, b.s);
        s.combo = 0;
        return { u, s, seen: { ...(a.seen || {}), ...(b.seen || {}) } };
    }

    function mergeDeleted(a, b) {
        const out = { w: { ...((a || {}).w || {}) }, s: { ...((a || {}).s || {}) } };
        ['w', 's'].forEach(k => Object.keys(((b || {})[k]) || {}).forEach(id => { out[k][id] = Math.max(num(out[k][id]), num(b[k][id])); }));
        return out;
    }

    // удалённые слова и наборы убираем из списков (и слова из наборов)
    function dropDeleted(userWords, userSets, del) {
        const dw = del.w || {}, ds = del.s || {};
        return {
            userWords: userWords.filter(w => !dw[w.id]),
            userSets: userSets.filter(s => !ds[s.id]).map(s => ({ ...s, wordIds: (s.wordIds || []).filter(id => !dw[id]) }))
        };
    }

    function mergeSnapshots(a, b) {
        const del = mergeDeleted(a.deleted, b.deleted);
        const kept = dropDeleted(mergeById(a.userWords, b.userWords), mergeSets(a.userSets, b.userSets), del);
        return {
            v: 1, epoch: Math.max(num(a.epoch), num(b.epoch)), at: Date.now(),
            words: { d: mergeWordDelta(a.words && a.words.d, b.words && b.words.d), x: mergeById(a.words && a.words.x, b.words && b.words.x) },
            deleted: del,
            userWords: kept.userWords,
            userSets: kept.userSets,
            verbs: mergeMaxMap(a.verbs, b.verbs),
            daily: mergeDaily(a.daily, b.daily),
            dialogs: mergeMaxMap(a.dialogs, b.dialogs),
            dialogStats: mergeDialogStats(a.dialogStats, b.dialogStats),
            levelHistory: mergeHistory(a.levelHistory, b.levelHistory),
            userLevel: (a.userLevel && b.userLevel) ? (num(a.userLevel.at) >= num(b.userLevel.at) ? a.userLevel : b.userLevel) : (a.userLevel || b.userLevel || null),
            achv: mergeAchv(a.achv, b.achv),
            grammar: window.GrammarUI ? GrammarUI.merge(a.grammar, b.grammar) : (a.grammar || b.grammar || null)
        };
    }

    // сравнение снимков без поля времени
    const same = (a, b) => JSON.stringify({ ...a, at: 0 }) === JSON.stringify({ ...b, at: 0 });

    // ---------- применение снимка к приложению ----------
    function applySnapshot(s) {
        const d = (s.words && s.words.d) || {};
        words.forEach(w => { if (d[w.id]) Object.assign(w, clone(d[w.id])); });
        const have = new Set(words.map(w => w.id));
        ((s.words && s.words.x) || []).forEach(w => { if (!have.has(w.id)) { const n = normalizeWord(clone(w)); if (n) words.unshift(n); } });
        if (Array.isArray(s.userWords)) userWords = normalizeList(clone(s.userWords), normalizeUserWord);
        if (Array.isArray(s.userSets)) userSets = normalizeList(clone(s.userSets), normalizeUserSet);
        const v = s.verbs || {};
        irregularVerbs.forEach(x => { if (v[x.id] !== undefined) x.status = v[x.id]; });
        Object.keys(LS_KEYS).forEach(k => {
            try {
                if (s[k] === undefined) return;   // в старом снимке такого поля нет: локальное не трогаем
                if (s[k] === null) localStorage.removeItem(LS_KEYS[k]);
                else localStorage.setItem(LS_KEYS[k], JSON.stringify(s[k]));
            } catch (e) { /* ignore */ }
        });
        saveData();
        if (window.Achv && Achv.reload) Achv.reload();
        refreshUi();
    }

    function refreshUi() {
        try {
            if (typeof renderDictionary === 'function') renderDictionary(true);
            if (typeof renderVerbsList === 'function') renderVerbsList();
            if (typeof updateDeckBadges === 'function') updateDeckBadges();
            if (typeof refreshLevelSettings === 'function') refreshLevelSettings();
            if (window.Daily) Daily.render();
            if (window.Topics) Topics.renderHome();
            const tab = id => { const e = document.getElementById('tab-' + id); return e && e.classList.contains('active'); };
            if (tab('achv') && window.Achv) Achv.render();
            if (tab('stats') && typeof renderStats === 'function') renderStats();
            if (tab('dialogs') && window.DialogsUI) DialogsUI.renderTab();
            if (tab('grammar') && window.GrammarUI) GrammarUI.renderTab();
        } catch (e) { /* ignore */ }
    }

    // ---------- метаданные ----------
    function readMeta() { const m = readStored(META_KEY); return m && typeof m === 'object' ? m : null; }
    function writeMeta(m) { try { localStorage.setItem(META_KEY, JSON.stringify(m)); } catch (e) { /* ignore */ } }

    // ---------- Firebase ----------
    let fb = null;           // { auth, db }
    let user = null;
    let syncing = false;
    let lastError = '';
    let busy = false;
    let deleting = false;

    const cfg = () => (window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey && window.FIREBASE_CONFIG.projectId) ? window.FIREBASE_CONFIG : null;

    function loadScript(src) {
        return new Promise((res, rej) => {
            const s = document.createElement('script');
            s.src = src; s.onload = res; s.onerror = () => rej(new Error('sdk'));
            document.head.appendChild(s);
        });
    }

    async function ensureFirebase() {
        if (fb) return fb;
        if (!cfg()) throw new Error('not-configured');
        if (!navigator.onLine) throw new Error('offline');
        await loadScript(SDK + 'firebase-app-compat.js');
        await loadScript(SDK + 'firebase-auth-compat.js');
        await loadScript(SDK + 'firebase-firestore-compat.js');
        firebase.initializeApp(cfg());
        const auth = firebase.auth();
        auth.languageCode = 'ru';
        fb = { auth, db: firebase.firestore() };
        auth.onAuthStateChanged(u => {
            user = u;
            updateButton();
            if (u) { handleSignedIn(); }
            renderModal();
        });
        return fb;
    }

    const ERR = {
        'auth/invalid-email': 'Некорректный адрес почты.',
        'auth/missing-password': 'Введите пароль.',
        'auth/weak-password': 'Пароль слишком простой: нужно минимум 6 символов.',
        'auth/email-already-in-use': 'Этот адрес уже зарегистрирован. Нажмите «Войти».',
        'auth/user-not-found': 'Аккаунта с такой почтой нет. Нажмите «Создать аккаунт».',
        'auth/wrong-password': 'Неверный пароль.',
        'auth/invalid-credential': 'Неверная почта или пароль.',
        'auth/too-many-requests': 'Слишком много попыток. Подождите немного и повторите.',
        'auth/network-request-failed': 'Нет связи с сервером. Проверьте интернет.',
        'auth/popup-closed-by-user': 'Окно входа закрыто.',
        'auth/cancelled-popup-request': 'Окно входа закрыто.',
        'auth/unauthorized-domain': 'Этот адрес сайта не разрешён в настройках Firebase (Authentication → Settings → Authorized domains).',
        'auth/user-mismatch': 'Это другой аккаунт Google. Выберите тот, под которым вы вошли.',
        'auth/popup-blocked': 'Браузер не дал открыть окно Google. Разрешите всплывающие окна или откройте сайт в обычном браузере.',
        'auth/operation-not-allowed':'Этот способ входа не включён в консоли Firebase.',
        'permission-denied': 'Нет доступа к облаку: проверьте правила Firestore.',
        'offline': 'Нет интернета. Вход и синхронизация возможны только онлайн.',
        'sdk': 'Не удалось загрузить службу входа (нужен интернет).',
        'not-configured': 'Вход ещё не настроен.'
    };
    const errText = e => ERR[e && (e.code || e.message)] || `Не получилось: ${(e && e.message) || 'неизвестная ошибка'}`;

    // ---------- синхронизация ----------
    async function sync(opts) {
        opts = opts || {};
        if (!user || !fb || syncing || deleting) return false;
        syncing = true;
        lastError = '';
        renderModal();
        try {
            const ref = fb.db.collection('users').doc(user.uid);
            const doc = await ref.get();
            let meta = readMeta();
            if (!meta || meta.uid !== user.uid) meta = { uid: user.uid, epoch: 0, lastSync: 0 };
            // документ пропал, хотя раньше синхронизировались: возможно, аккаунт удалили на другом устройстве.
            // reload() тогда выдаст ошибку, и мы не создадим «осиротевший» документ заново
            if (!doc.exists && meta.lastSync) {
                try { await user.reload(); } catch (e) {
                    if (e.code === 'auth/user-not-found' || e.code === 'auth/user-token-expired') await fb.auth.signOut();
                    throw e;
                }
            }
            const local = buildSnapshot(meta.epoch);
            let target = local;
            let cloud = null;
            if (doc.exists) {
                try { cloud = JSON.parse(doc.data().payload); } catch (e) { cloud = null; }
            }
            if (cloud) {
                if (num(cloud.epoch) > num(meta.epoch)) {
                    // на другом устройстве прогресс сбросили: здесь он тоже обнуляется
                    if (typeof wipeProgress === 'function') wipeProgress();
                    target = cloud;
                    applySnapshot(cloud);
                } else {
                    target = mergeSnapshots(local, cloud);
                    if (!same(target, local)) applySnapshot(target);
                }
            }
            meta.epoch = num(target.epoch);
            const payload = JSON.stringify(target);
            if (payload.length > MAX_PAYLOAD) throw Object.assign(new Error('Слишком много данных для облака'), { code: 'too-big' });
            if (!cloud || !same(target, cloud)) {
                await ref.set({ payload, epoch: meta.epoch, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
            }
            meta.lastSync = Date.now();
            writeMeta(meta);
            if (!opts.silent && typeof showToast === 'function') showToast('☁️ Прогресс синхронизирован', 'success');
            return true;
        } catch (e) {
            lastError = errText(e);
            if (!opts.silent && typeof showToast === 'function') showToast(lastError, 'error');
            return false;
        } finally {
            syncing = false;
            updateButton();
            renderModal();
        }
    }

    function handleSignedIn() {
        const meta = readMeta();
        if (!meta || meta.uid !== (user && user.uid)) writeMeta({ uid: user.uid, epoch: 0, lastSync: 0 });
        sync({ silent: false });
    }

    let pushTimer = null;
    function touch() {
        if (!user) return;
        clearTimeout(pushTimer);
        pushTimer = setTimeout(() => sync({ silent: true }), PUSH_DELAY_MS);
    }

    // после полного сброса: новое «поколение» в облаке, остальные устройства тоже обнулятся
    async function afterReset() {
        const meta = readMeta();
        if (!user || !fb || !meta) return;
        try {
            const ref = fb.db.collection('users').doc(user.uid);
            const doc = await ref.get();
            let cloudEpoch = 0;
            if (doc.exists) { try { cloudEpoch = num(JSON.parse(doc.data().payload).epoch); } catch (e) { /* ignore */ } }
            meta.epoch = Math.max(num(meta.epoch), cloudEpoch) + 1;
            const snap = buildSnapshot(meta.epoch);
            await ref.set({ payload: JSON.stringify(snap), epoch: meta.epoch, updatedAt: firebase.firestore.FieldValue.serverTimestamp() });
            meta.lastSync = Date.now();
            writeMeta(meta);
        } catch (e) { /* ignore: при следующей синхронизации сброс не потеряется только если облако не успели обновить */ }
    }

    document.addEventListener('visibilitychange', () => { if (document.hidden && user) { clearTimeout(pushTimer); sync({ silent: true }); } });

    // ---------- вход ----------
    async function signInGoogle() {
        const { auth } = await ensureFirebase();
        const provider = new firebase.auth.GoogleAuthProvider();
        try {
            await auth.signInWithPopup(provider);
        } catch (e) {
            if (e.code === 'auth/popup-blocked' || e.code === 'auth/operation-not-supported-in-this-environment') {
                await auth.signInWithRedirect(provider);   // окна запрещены (часто в приложении на экране «Домой»)
                return;
            }
            throw e;
        }
    }

    async function emailAuth(mode, email, pass) {
        const { auth } = await ensureFirebase();
        if (mode === 'signup') {
            const cred = await auth.createUserWithEmailAndPassword(email, pass);
            try { await cred.user.sendEmailVerification(); } catch (e) { /* не критично */ }
            if (typeof showToast === 'function') showToast('Аккаунт создан. Мы отправили письмо для подтверждения почты.', 'success');
        } else {
            await auth.signInWithEmailAndPassword(email, pass);
        }
    }

    async function resetPassword(email) {
        const { auth } = await ensureFirebase();
        await auth.sendPasswordResetEmail(email);
        if (typeof showToast === 'function') showToast('Письмо для смены пароля отправлено, проверьте почту (и папку «Спам»).', 'success');
    }

    async function signOut() {
        if (fb) await fb.auth.signOut();
        user = null;
        updateButton();
        renderModal();
    }

    // ---------- удаление аккаунта ----------
    // Сначала повторный вход (Firebase требует его для удаления), потом документ с прогрессом, потом сам аккаунт.
    // Прогресс в браузере этого устройства остаётся.
    const hasGoogle = u => (u.providerData || []).some(p => p.providerId === 'google.com');

    async function deleteAccount(pass) {
        if (!navigator.onLine) throw new Error('offline');
        const u = fb.auth.currentUser;
        if (hasGoogle(u)) {
            await u.reauthenticateWithPopup(new firebase.auth.GoogleAuthProvider());
        } else {
            if (!pass) throw Object.assign(new Error('missing-password'), { code: 'auth/missing-password' });
            await u.reauthenticateWithCredential(firebase.auth.EmailAuthProvider.credential(u.email, pass));
        }
        deleting = true;
        clearTimeout(pushTimer);
        try {
            while (syncing) await new Promise(r => setTimeout(r, 100));
            await fb.db.collection('users').doc(u.uid).delete();
            await u.delete();
            try { localStorage.removeItem(META_KEY); } catch (e) { /* ignore */ }
            confirmDelete = false;
            user = null;
            updateButton();
            if (typeof showToast === 'function') showToast('Аккаунт и данные в облаке удалены.', 'success');
        } finally {
            deleting = false;
        }
    }

    // ---------- интерфейс ----------
    let modal = null;
    let confirmDelete = false;
    let msg = '';
    let mode = 'signin';     // 'signin' | 'signup'

    function updateButton() {
        const b = document.getElementById('account-btn');
        if (!b) return;
        b.classList.toggle('signed', Boolean(user));
        b.title = user ? `Аккаунт: ${user.email || 'вход выполнен'}` : 'Войти в аккаунт';
        b.textContent = user ? '☁️' : '👤';
    }

    function agoText(ts) {
        if (!ts) return 'ещё не было';
        const m = Math.round((Date.now() - ts) / 60000);
        if (m < 1) return 'только что';
        if (m < 60) return `${m} мин назад`;
        const h = Math.round(m / 60);
        return h < 24 ? `${h} ч назад` : new Date(ts).toLocaleDateString('ru-RU');
    }

    function renderModal() {
        if (!modal) return;
        const box = modal.querySelector('.modal-content');
        const m = msg ? `<p class="acc-msg">${esc(msg)}</p>` : '';
        let body;
        if (!cfg()) {
            body = `<h3>👤 Аккаунт</h3>
                <p>Вход через Google и почту пока не подключён к этому сайту. Приложение работает как обычно, прогресс хранится в браузере этого устройства.</p>
                <p class="hint">Для владельца сайта: настройка описана в файле <b>FIREBASE_SETUP.md</b>.</p>
                <button class="btn-secondary" data-acc="close">Закрыть</button>`;
        } else if (user && confirmDelete) {
            body = `<h3>🗑 Удалить аккаунт?</h3>
                <p>Аккаунт <b>${esc(user.email || '')}</b> и прогресс в облаке будут удалены <b>навсегда</b>. Прогресс в этом браузере останется.</p>
                ${hasGoogle(user)
                    ? '<p class="hint">Для подтверждения откроется окно входа Google.</p>'
                    : '<input type="password" id="acc-del-pass" placeholder="Ваш пароль для подтверждения" autocomplete="current-password">'}
                ${m}
                <button class="btn-danger-outline" data-acc="delete-yes" ${busy ? 'disabled' : ''}>Да, удалить навсегда</button>
                <button class="btn-secondary" data-acc="delete-no">Отмена</button>`;
        } else if (user) {
            const meta = readMeta() || {};
            body = `<h3>☁️ Ваш аккаунт</h3>
                <p class="acc-who"><b>${esc(user.displayName || user.email || 'Вы вошли')}</b>${user.displayName && user.email ? `<br><small>${esc(user.email)}</small>` : ''}</p>
                ${user.emailVerified === false && user.providerData && user.providerData[0] && user.providerData[0].providerId === 'password' ? '<p class="hint">Почта пока не подтверждена: загляните в письмо от Firebase.</p>' : ''}
                <p class="hint">Прогресс (слова, диалоги, серия, награды) объединяется между устройствами. Последняя синхронизация: ${syncing ? 'идёт…' : agoText(meta.lastSync)}.</p>
                ${m}
                <button class="btn-primary" data-acc="sync" ${syncing ? 'disabled' : ''}>🔄 Синхронизировать сейчас</button>
                <p class="hint"><a href="privacy.html" target="_blank" rel="noopener">Политика конфиденциальности</a></p>
                <button class="btn-secondary" data-acc="signout">Выйти</button>
                <button class="btn-secondary" data-acc="close">Закрыть</button>
                <button class="placement-link" data-acc="delete">Удалить аккаунт…</button>`;
        } else {
            body = `<h3>👤 ${mode === 'signup' ? 'Создать аккаунт' : 'Вход'}</h3>
                <p class="hint">Аккаунт нужен, чтобы прогресс был одинаковым на телефоне и компьютере. Без него всё продолжит работать на этом устройстве.</p>
                <button class="btn-secondary acc-google" data-acc="google"><span class="acc-g">G</span> Продолжить с Google</button>
                <div class="acc-or"><span>или по почте</span></div>
                <form id="acc-form" autocomplete="on">
                    <input type="email" id="acc-email" placeholder="Электронная почта" autocomplete="email" required>
                    <input type="password" id="acc-pass" placeholder="Пароль (минимум 6 символов)" autocomplete="${mode === 'signup' ? 'new-password' : 'current-password'}" required minlength="6">
                    ${m}
                    <button class="btn-primary" type="submit" ${busy ? 'disabled' : ''}>${mode === 'signup' ? 'Создать аккаунт' : 'Войти'}</button>
                </form>
                <div class="acc-links">
                    <button class="placement-link" data-acc="toggle">${mode === 'signup' ? 'У меня уже есть аккаунт' : 'Создать аккаунт'}</button>
                    ${mode === 'signin' ? '<button class="placement-link" data-acc="forgot">Забыли пароль?</button>' : ''}
                </div>
                <p class="hint acc-privacy">Мы храним только ваш прогресс и адрес почты в Google Firebase. Пароль мы не видим. Подробнее: <a href="privacy.html" target="_blank" rel="noopener">политика конфиденциальности</a>.</p>
                <button class="btn-secondary" data-acc="close">Закрыть</button>`;
        }
        box.innerHTML = `<button class="close-modal" data-acc="close" aria-label="Закрыть">✕</button>${body}`;
    }

    async function guard(fn) {
        msg = ''; busy = true; renderModal();
        try { await fn(); } catch (e) { msg = errText(e); }
        busy = false; renderModal();
    }

    function open() {
        if (!modal) {
            modal = document.createElement('div');
            modal.id = 'account-modal';
            modal.className = 'modal hidden';
            modal.innerHTML = '<div class="modal-content" style="max-width: 420px;"></div>';
            document.body.appendChild(modal);
            modal.addEventListener('click', e => {
                if (e.target === modal) { close(); return; }
                const a = e.target.closest('[data-acc]');
                if (!a) return;
                const act = a.dataset.acc;
                if (act === 'close') close();
                else if (act === 'toggle') { mode = mode === 'signup' ? 'signin' : 'signup'; msg = ''; renderModal(); }
                else if (act === 'google') guard(signInGoogle);
                else if (act === 'sync') sync({ silent: false });
                else if (act === 'signout') signOut();
                else if (act === 'delete') { confirmDelete = true; msg = ''; renderModal(); }
                else if (act === 'delete-no') { confirmDelete = false; msg = ''; renderModal(); }
                else if (act === 'delete-yes') {
                    const pass = (document.getElementById('acc-del-pass') || {}).value || '';
                    guard(() => deleteAccount(pass));
                }
                else if (act === 'forgot') {
                    const email = (document.getElementById('acc-email') || {}).value;
                    if (!email) { msg = 'Введите почту в поле выше, и мы отправим письмо для смены пароля.'; renderModal(); return; }
                    guard(() => resetPassword(email.trim()));
                }
            });
            modal.addEventListener('submit', e => {
                e.preventDefault();
                const email = document.getElementById('acc-email').value.trim();
                const pass = document.getElementById('acc-pass').value;
                guard(() => emailAuth(mode, email, pass));
            });
        }
        msg = '';
        confirmDelete = false;
        renderModal();
        modal.classList.remove('hidden');
        if (cfg() && !fb) ensureFirebase().catch(e => { msg = errText(e); renderModal(); });
    }

    function close() { if (modal) modal.classList.add('hidden'); }

    // ---------- запуск ----------
    function init() {
        const hdr = document.querySelector('.voice-controls');
        if (hdr && !document.getElementById('account-btn')) {
            const b = document.createElement('button');
            b.id = 'account-btn';
            b.className = 'icon-btn';
            b.setAttribute('aria-label', 'Аккаунт');
            b.textContent = '👤';
            b.addEventListener('click', open);
            hdr.appendChild(b);
        }
        updateButton();
        // уже входили на этом устройстве: тихо поднимаем вход, чтобы работала синхронизация
        if (cfg() && readMeta() && navigator.onLine) ensureFirebase().catch(() => {});
    }

    window.Account = {
        open, signedIn: () => Boolean(user), touch, afterReset, sync,
        _t: { buildSnapshot, mergeSnapshots, applySnapshot, same }
    };
    init();
})();
