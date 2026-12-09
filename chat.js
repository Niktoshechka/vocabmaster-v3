// chat.js — чат между друзьями (VocabMaster). Работает поверх friends.js (Friends.api).
// Писать можно только друзьям (правила Firestore проверяют дружбу). Есть быстрые реакции,
// фильтр грубых слов, жалоба (уходит владельцу сайта в Firestore reports) и блокировка.
// Firestore: chats/{uid1_uid2} = { players: [uid1, uid2], last: { from, text, at } } (uid по алфавиту)
//            chats/{пара}/messages/{id} = { from, text, at }
//            reports/{id} = { from, about, reason, text, messages, at } — читает только владелец в консоли
// localStorage: vm_chat_read = { пара: время последнего прочтения }
(function () {
    'use strict';

    const MAX_LEN = 500;
    const HISTORY = 100;
    const READ_KEY = 'vm_chat_read';
    const QUICK = ['👋 Привет!', '🔥 Молодец!', '⚔️ Давай дуэль!', '💪 Давай позанимаемся', '🏆 Поздравляю!', '😅 Ещё чуть-чуть'];

    const F = () => window.Friends && Friends.api;
    const st = { chats: {}, unsub: null, open: null };   // open = { uid, pair, unsub, msgs }

    const pairId = (a, b) => [a, b].sort().join('_');
    const ms = v => !v ? 0 : v.toMillis ? v.toMillis() : (v.seconds ? v.seconds * 1000 : new Date(v).getTime() || 0);
    const readMap = () => { try { return JSON.parse(localStorage.getItem(READ_KEY) || '{}') || {}; } catch (e) { return {}; } };
    function markRead(pair) {
        const m = readMap();
        m[pair] = Date.now();
        try { localStorage.setItem(READ_KEY, JSON.stringify(m)); } catch (e) { /* ignore */ }
    }

    // ---------- грубые слова: заменяются звёздочками у отправителя ----------
    const BAD = [
        'ху[йяеёи]\\S*', 'пизд\\S*', 'еба\\S*', 'ёба\\S*', 'ебл\\S*', 'бля\\S*', 'муда\\S*', 'мудак\\S*', 'сук[аи]\\S*', 'гандон\\S*', 'пидор\\S*', 'пидар\\S*', 'залуп\\S*', 'шлюх\\S*', 'дебил\\S*',
        'fuck\\S*', 'shit\\S*', 'bitch\\S*', 'cunt\\S*', 'asshole\\S*', 'dick\\S*', 'whore\\S*', 'faggot\\S*', 'nigg\\S*'
    ];
    const BAD_RE = new RegExp(`(^|[^\\p{L}])(${BAD.join('|')})`, 'giu');
    const clean = s => String(s || '').replace(BAD_RE, (m, pre, w) => pre + w.charAt(0) + '*'.repeat(Math.max(2, w.length - 1)));

    // ---------- список чатов (для непрочитанных) ----------
    async function load() {
        const u = F().me();
        if (!u || st.unsub) return;
        const d = await F().db();
        await new Promise((resolve, reject) => {
            let first = true;
            st.unsub = d.collection('chats').where('players', 'array-contains', u.uid).onSnapshot(snap => {
                st.chats = {};
                snap.docs.forEach(x => { st.chats[x.id] = x.data({ serverTimestamps: 'estimate' }); });
                if (st.open) markRead(st.open.pair);
                F().updateBadge();
                if (!first) F().render();
                if (first) { first = false; resolve(); }
            }, err => { st.unsub = null; if (first) { first = false; reject(err); } });
        });
    }

    function reset() {
        if (st.unsub) { try { st.unsub(); } catch (e) { /* ignore */ } }
        st.unsub = null; st.chats = {};
        close();
    }

    function unreadWith(uid) {
        const u = F() && F().me();
        if (!u) return 0;
        const pair = pairId(u.uid, uid);
        const c = st.chats[pair];
        if (!c || !c.last || c.last.from === u.uid) return 0;
        if (st.open && st.open.pair === pair) return 0;
        // last.n — сколько сообщений подряд прислал отправитель (считает send); в старых чатах поля нет → 1
        return ms(c.last.at) > (readMap()[pair] || 0) ? Math.max(1, Math.min(99, Number(c.last.n) || 1)) : 0;
    }

    // непрочитанные чаты: [{ uid, n, text, at }], самые свежие первыми (для блока «Новые сообщения»)
    function inbox() {
        const u = F() && F().me();
        if (!u) return [];
        return Object.keys(st.chats).map(pair => {
            const other = pair.split('_').find(x => x !== u.uid);
            const n = other && F().friendOf(other) ? unreadWith(other) : 0;
            const c = st.chats[pair];
            return n ? { uid: other, n, text: (c.last && c.last.text) || '', at: ms(c.last && c.last.at) } : null;
        }).filter(Boolean).sort((a, b) => b.at - a.at);
    }

    function unreadTotal() {
        const u = F() && F().me();
        if (!u) return 0;
        return Object.keys(st.chats).reduce((n, pair) => {
            const other = pair.split('_').find(x => x !== u.uid);
            return n + (other && F().friendOf(other) ? unreadWith(other) : 0);
        }, 0);
    }

    // ---------- окно чата ----------
    function close() {
        if (st.open && st.open.unsub) { try { st.open.unsub(); } catch (e) { /* ignore */ } }
        st.open = null;
        const m = document.getElementById('chat-modal');
        if (m) m.remove();
        if (F()) { F().updateBadge(); F().render(); }
    }

    function timeText(t) {
        if (!t) return '';
        const d = new Date(t);
        const today = new Date();
        const hm = `${String(d.getHours()).padStart(2, '0')}:${String(d.getMinutes()).padStart(2, '0')}`;
        if (d.toDateString() === today.toDateString()) return hm;
        return `${d.getDate()}.${String(d.getMonth() + 1).padStart(2, '0')} ${hm}`;
    }

    function linkify(s) {
        return esc(s).replace(/\n/g, '<br>');
    }

    function renderMsgs() {
        const box = document.getElementById('chat-msgs');
        if (!box || !st.open) return;
        const u = F().me();
        const atBottom = box.scrollHeight - box.scrollTop - box.clientHeight < 80;
        box.innerHTML = st.open.msgs.length ? st.open.msgs.map(m => `<div class="ch-msg ${m.from === u.uid ? 'mine' : 'theirs'}">
                <div class="ch-bubble">${linkify(m.text)}</div><small>${timeText(m.t)}</small></div>`).join('')
            : '<p class="hint ch-empty">Сообщений пока нет. Напишите первым или отправьте быструю реакцию 👇</p>';
        if (atBottom || st.open.firstRender) { box.scrollTop = box.scrollHeight; st.open.firstRender = false; }
    }

    async function open(uid) {
        const api = F();
        const u = api.me();
        const f = api.friendOf(uid);
        if (!u || !f) return showToast('Писать можно только друзьям.', 'error');
        close();
        const pair = pairId(u.uid, uid);
        st.open = { uid, pair, msgs: [], unsub: null, firstRender: true };
        markRead(pair);
        const name = (f.p && f.p.name) || 'Друг';
        const box = document.createElement('div');
        box.id = 'chat-modal';
        box.className = 'modal ch-modal';
        box.innerHTML = `<div class="modal-content ch-box">
            <div class="ch-head">
                ${api.avatarHtml(f.p || { name }, 38)}
                <b class="ch-name">${esc(name)}</b>
                <button class="fr-link" data-ch="menu" aria-label="Ещё">⋯</button>
                <button class="fr-close" data-ch="close" aria-label="Закрыть">✕</button>
            </div>
            <div class="ch-menu hidden" id="ch-menu">
                <button data-ch="duel">⚔️ Вызвать на дуэль</button>
                <button data-ch="report">⚠️ Пожаловаться</button>
                <button data-ch="block">🚫 Заблокировать</button>
            </div>
            <div class="ch-msgs" id="chat-msgs"><p class="hint ch-empty">Загружаю…</p></div>
            <div class="ch-quick">${QUICK.map(q => `<button data-ch="quick">${esc(q)}</button>`).join('')}</div>
            <div class="ch-input">
                <textarea id="chat-text" rows="1" maxlength="${MAX_LEN}" placeholder="Сообщение…"></textarea>
                <button class="btn-primary" data-ch="send" aria-label="Отправить">➤</button>
            </div>
            <p class="ch-note">Общайтесь вежливо. Грубые слова скрываются автоматически.</p>
        </div>`;
        document.body.appendChild(box);
        box.addEventListener('click', onClick);
        const ta = box.querySelector('#chat-text');
        ta.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); send(ta.value); } });
        ta.addEventListener('input', () => { ta.style.height = 'auto'; ta.style.height = Math.min(120, ta.scrollHeight) + 'px'; });
        if (window.matchMedia && !matchMedia('(pointer: coarse)').matches) setTimeout(() => ta.focus(), 50);
        api.updateBadge();

        try {
            const d = await api.db();
            const cur = st.open;
            cur.unsub = d.collection('chats').doc(pair).collection('messages').orderBy('at').limitToLast(HISTORY)
                .onSnapshot(snap => {
                    if (st.open !== cur) return;
                    cur.msgs = snap.docs.map(x => { const v = x.data({ serverTimestamps: 'estimate' }); return { id: x.id, from: v.from, text: v.text, t: ms(v.at) }; });
                    markRead(pair);
                    renderMsgs();
                }, err => {
                    const el = document.getElementById('chat-msgs');
                    if (el) el.innerHTML = `<p class="hint ch-empty">${err && err.code === 'permission-denied' ? 'Нет доступа к чату: нужно обновить правила Firestore (FIREBASE_SETUP.md).' : 'Не удалось загрузить сообщения.'}</p>`;
                });
        } catch (e) { /* нет сети: окно покажет «Загружаю…» */ }
    }

    async function send(raw) {
        const api = F();
        const u = api.me();
        const o = st.open;
        const text = clean(String(raw || '').replace(/\s+$/g, '').replace(/^\s+/g, '')).slice(0, MAX_LEN);
        if (!o || !text) return;
        const ta = document.getElementById('chat-text');
        if (ta) { ta.value = ''; ta.style.height = 'auto'; }
        try {
            const d = await api.db();
            const ref = d.collection('chats').doc(o.pair);
            const b = d.batch();
            b.set(ref.collection('messages').doc(), { from: u.uid, text, at: api.ts() });
            // n: сообщений подряд от меня — у друга покажется «3 новых сообщения»
            const prev = st.chats[o.pair] && st.chats[o.pair].last;
            const n = (prev && prev.from === u.uid ? Math.min(99, Number(prev.n) || 1) : 0) + 1;
            b.set(ref, { players: o.pair.split('_'), last: { from: u.uid, text: text.slice(0, 120), at: api.ts(), n } });
            await b.commit();
        } catch (e) {
            if (ta && !ta.value) ta.value = text;
            showToast(e && e.code === 'permission-denied' ? 'Сообщение не отправлено: писать можно только друзьям (или нужно обновить правила Firestore).' : 'Сообщение не отправлено. Проверьте интернет.', 'error');
        }
    }

    function onClick(e) {
        const m = document.getElementById('chat-modal');
        if (e.target === m) return close();
        const b = e.target.closest('[data-ch]');
        if (!b) return;
        const a = b.dataset.ch;
        const o = st.open;
        if (a === 'close') close();
        else if (a === 'send') send(document.getElementById('chat-text').value);
        else if (a === 'quick') send(b.textContent);
        else if (a === 'menu') document.getElementById('ch-menu').classList.toggle('hidden');
        else if (a === 'duel' && o) { const uid = o.uid; close(); if (window.Duels) Duels.challengeDuel(uid); }
        else if (a === 'report' && o) report(o.uid);
        else if (a === 'block' && o) {
            const f = F().friendOf(o.uid);
            const name = (f && f.p && f.p.name) || '';
            if (confirm(`Заблокировать ${name || 'этого пользователя'}? Он пропадёт из друзей и не сможет писать вам и присылать заявки.`)) {
                if (window.Friends && Friends._block) Friends._block(o.uid, name);
            }
        }
    }

    // ---------- жалоба ----------
    function report(uid) {
        const f = F().friendOf(uid);
        const name = (f && f.p && f.p.name) || 'пользователь';
        const old = document.getElementById('report-modal');
        if (old) old.remove();
        const box = document.createElement('div');
        box.id = 'report-modal';
        box.className = 'modal';
        box.innerHTML = `<div class="modal-content" style="max-width: 440px;">
            <h3>⚠️ Пожаловаться: ${esc(name)}</h3>
            <p class="hint">Жалобу получит владелец приложения. Вместе с ней отправятся последние сообщения этого человека в вашем чате, чтобы было понятно, что случилось.</p>
            <select id="rep-reason">
                <option value="rude">Грубость, оскорбления</option>
                <option value="spam">Спам, реклама</option>
                <option value="adult">Неприличное содержание</option>
                <option value="danger">Угрозы, опасное поведение</option>
                <option value="other">Другое</option>
            </select>
            <textarea id="rep-text" rows="3" maxlength="1000" placeholder="Что произошло (необязательно)" style="margin-top:8px"></textarea>
            <label class="checkbox-label" style="margin-top:8px"><input type="checkbox" id="rep-block" checked> Сразу заблокировать</label>
            <div class="reset-actions">
                <button class="btn-secondary" data-rep="cancel">Отмена</button>
                <button class="btn-danger" data-rep="send">Отправить жалобу</button>
            </div></div>`;
        document.body.appendChild(box);
        box.addEventListener('click', async e => {
            if (e.target === box) return box.remove();
            const b = e.target.closest('[data-rep]');
            if (!b) return;
            if (b.dataset.rep === 'cancel') return box.remove();
            b.disabled = true;
            const api = F();
            const u = api.me();
            const pair = pairId(u.uid, uid);
            let messages = [];
            if (st.open && st.open.pair === pair) {
                messages = st.open.msgs.filter(m => m.from === uid).slice(-10).map(m => String(m.text).slice(0, 500));
            } else {
                try {
                    const d = await api.db();
                    const snap = await d.collection('chats').doc(pair).collection('messages').orderBy('at').limitToLast(30).get();
                    messages = snap.docs.map(x => x.data()).filter(m => m.from === uid).slice(-10).map(m => String(m.text).slice(0, 500));
                } catch (er) { /* без сообщений */ }
            }
            try {
                const d = await api.db();
                await d.collection('reports').add({
                    from: u.uid, about: uid, reason: document.getElementById('rep-reason').value,
                    text: document.getElementById('rep-text').value.slice(0, 1000), messages, at: api.ts()
                });
                const blockToo = document.getElementById('rep-block').checked;
                box.remove();
                showToast('Жалоба отправлена. Спасибо!', 'success');
                if (blockToo && window.Friends && Friends._block) Friends._block(uid, name);
            } catch (er) {
                b.disabled = false;
                showToast('Не удалось отправить жалобу. Проверьте интернет.', 'error');
            }
        });
    }

    // ---------- удаление аккаунта: свои сообщения и чаты ----------
    async function wipe() {
        const u = F().me();
        if (!u) return;
        const d = await F().db();
        const chats = await d.collection('chats').where('players', 'array-contains', u.uid).get();
        for (const c of chats.docs) {
            try {
                const mine = await c.ref.collection('messages').where('from', '==', u.uid).get();
                await Promise.all(mine.docs.map(x => x.ref.delete().catch(() => {})));
                await c.ref.delete();
            } catch (e) { /* ignore */ }
        }
        reset();
    }

    window.Chat = { load, reset, open, close, report, unreadWith, unreadTotal, inbox, wipe, _t: { clean, pairId, st } };
})();
