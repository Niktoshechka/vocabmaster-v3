// guide.js — гайд «Как пользоваться приложением» (VocabMaster)
// Затемнение экрана, подсвеченный элемент и плашка с текстом; шаги — STEPS (target — CSS-селектор,
// tab — какую вкладку открыть перед шагом; без target плашка по центру).
// Кому и когда:
//   - начинающим «с нуля» (vm_user_level.zero) — сам, сразу после выбора уровня и времени занятий;
//   - остальным новым пользователям — один раз предложение «Показать, как пользоваться?»;
//   - всем — кнопка в настройках (Guide.start()).
// localStorage: vm_guide = { done: true } — гайд пройден или пропущен; { offered: true } — предложение показано.
// API: Guide.start(), Guide.maybeStart() — вызывает placement.js в конце первого запуска.
(function () {
    'use strict';

    const KEY = 'vm_guide';
    const STEPS = [
        { title: '👋 Добро пожаловать!',
            text: 'Здесь вы учите английские слова понемногу каждый день. Покажем за минуту, куда нажимать. Пропустить можно в любой момент.' },
        { tab: 'dictionary', target: '#words-list .word-card .word-top', title: '📚 Карточка слова',
            text: 'Слово, его перевод и примеры. 🔊 — послушать, как оно звучит. Плюсик ＋ отмечает слово, чтобы выучить его в тренировке.' },
        { target: '.main-nav [data-tab="topics"]', title: '🧭 Темы — начните отсюда',
            text: 'Слова собраны по темам: семья, еда, дом, город. Откройте простую тему и отметьте плюсиком 5 слов, которые хотите выучить.' },
        { tab: 'practice', target: '.big-card', title: '🔥 Большая тренировка',
            text: 'Главная кнопка. Отмеченные слова пройдут несколько простых заданий, пока не запомнятся. Заходите сюда каждый день.' },
        { tab: 'practice', target: '#daily-panel', title: '🎯 Цель дня',
            text: 'Здесь видно, сколько слов выучено сегодня и сколько дней подряд вы занимаетесь. Цель можно поменять в настройках.' },
        { target: '.main-nav [data-tab="grammar"]', title: '📐 Грамматика',
            text: 'Короткие объяснения правил с упражнениями. Идите по темам по порядку, начиная с первой.' },
        { target: '.header-content .icon-btn', title: '⚙️ Настройки',
            text: 'Крупный шрифт, голос и скорость озвучки, ваш уровень. Там же кнопка, чтобы посмотреть эти подсказки ещё раз.' },
        { title: '✅ Готово!',
            text: 'Начните с «Тем»: выберите тему и отметьте плюсиком первые слова. Потом — «Большая тренировка».',
            finish: 'Открыть темы' }
    ];

    let i = 0, layer = null, hole = null, box = null, target = null;

    const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) { return {}; } };
    const write = v => { try { localStorage.setItem(KEY, JSON.stringify(Object.assign(read(), v))); } catch (e) { /* ignore */ } };
    const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

    function openTab(tab) {
        const b = document.querySelector(`.main-nav .nav-btn[data-tab="${tab}"]`);
        if (b && !b.classList.contains('active')) b.click();
    }

    function build() {
        if (layer) return;
        layer = document.createElement('div');
        layer.className = 'guide-layer';
        layer.innerHTML = '<div class="guide-hole"></div><div class="guide-box" role="dialog" aria-modal="true" aria-live="polite"></div>';
        document.body.appendChild(layer);
        hole = layer.querySelector('.guide-hole');
        box = layer.querySelector('.guide-box');
        box.addEventListener('click', e => {
            const b = e.target.closest('[data-g]');
            if (!b) return;
            if (b.dataset.g === 'next') go(i + 1);
            else if (b.dataset.g === 'back') go(i - 1);
            else if (b.dataset.g === 'finish') { stop(); openTab('topics'); }
            else stop();
        });
        window.addEventListener('resize', place);
        window.addEventListener('scroll', place, true);
        document.addEventListener('keydown', onKey);
    }

    function onKey(e) {
        if (!layer) return;
        if (e.key === 'Escape') stop();
        else if (e.key === 'ArrowRight' || e.key === 'Enter') { e.preventDefault(); STEPS[i].finish ? (stop(), openTab('topics')) : go(i + 1); }
        else if (e.key === 'ArrowLeft' && i > 0) go(i - 1);
    }

    function go(n) {
        i = Math.max(0, Math.min(STEPS.length - 1, n));
        const s = STEPS[i];
        if (s.tab) openTab(s.tab);
        // элемент может появиться не сразу (вкладка дорисовывается) — ждём немного
        // (не requestAnimationFrame: в фоновой вкладке он не срабатывает, и шаги отстают)
        clearTimeout(go.t);
        go.t = setTimeout(() => {
            if (!box) return;
            target = s.target ? document.querySelector(s.target) : null;
            if (target && !target.offsetParent) target = null;   // скрыт — показываем плашку по центру
            if (target) {
                // в ленте вкладок — прокрутить ленту, остальное — страницу
                target.scrollIntoView({ block: 'center', inline: 'center' });
            }
            const last = i === STEPS.length - 1;
            box.innerHTML = `
                ${(i === 0 || last) && window.themeHero ? themeHero() : ''}
                <div class="guide-step">${i + 1} / ${STEPS.length}</div>
                <h3>${esc(s.title)}</h3>
                <p>${esc(s.text)}</p>
                <div class="guide-row">
                    ${last ? '' : '<button class="guide-skip" data-g="skip">Пропустить</button>'}
                    <span class="guide-sp"></span>
                    ${i > 0 ? '<button class="btn-secondary" data-g="back">←</button>' : ''}
                    ${last ? `<button class="btn-secondary" data-g="close">Закрыть</button><button class="btn-primary" data-g="finish">${esc(s.finish)}</button>`
                        : `<button class="btn-primary" data-g="next">${i === 0 ? 'Показать' : 'Дальше →'}</button>`}
                </div>`;
            place();
            const f = box.querySelector('.btn-primary');
            if (f) f.focus({ preventScroll: true });
        }, 40);
    }

    // подсветка — «дырка» с огромной тенью вокруг элемента; плашка под ним, если не влезает — над ним
    function place() {
        if (!layer) return;
        const vw = window.innerWidth, vh = window.innerHeight, pad = 6, gap = 12;
        hole.classList.toggle('guide-none', !target);
        if (!target) {
            hole.style.cssText = `left:${vw / 2}px;top:${vh / 2}px;width:0;height:0;`;
            box.classList.add('guide-center');
            box.style.left = box.style.top = '';
            return;
        }
        box.classList.remove('guide-center');
        const r = target.getBoundingClientRect();
        const x = Math.max(4, r.left - pad), y = Math.max(4, r.top - pad);
        const w = Math.min(vw - 8, r.right + pad) - x, h = Math.min(vh - 8, r.bottom + pad) - y;
        hole.style.cssText = `left:${x}px;top:${y}px;width:${w}px;height:${h}px;`;
        const bw = box.offsetWidth, bh = box.offsetHeight;
        let top = y + h + gap;
        if (top + bh > vh - 8) top = y - gap - bh;                 // не влезает снизу — сверху
        if (top < 8) top = Math.max(8, vh - bh - 8);               // и сверху нет места — прижимаем к низу экрана
        const left = Math.min(Math.max(8, x + w / 2 - bw / 2), vw - bw - 8);
        box.style.left = left + 'px';
        box.style.top = top + 'px';
    }

    function start() {
        if (typeof closeSettings === 'function') closeSettings();
        hideOffer();
        build();
        document.body.classList.add('guide-open');
        go(0);
    }

    function stop() {
        write({ done: true });
        if (!layer) return;
        window.removeEventListener('resize', place);
        window.removeEventListener('scroll', place, true);
        document.removeEventListener('keydown', onKey);
        layer.remove();
        layer = hole = box = target = null;
        document.body.classList.remove('guide-open');
    }

    // ---------- предложение для новых пользователей (не «с нуля») ----------
    let offer = null;
    function showOffer() {
        if (offer) return;
        write({ offered: true });
        offer = document.createElement('div');
        offer.className = 'guide-offer';
        offer.innerHTML = `<span>🧭 Показать за минуту, как пользоваться приложением?</span>
            <button class="btn-primary" data-go="yes">Показать</button><button class="btn-secondary" data-go="no">Не нужно</button>`;
        offer.addEventListener('click', e => {
            const b = e.target.closest('[data-go]');
            if (!b) return;
            if (b.dataset.go === 'yes') start(); else { write({ done: true }); hideOffer(); }
        });
        document.body.appendChild(offer);
    }
    function hideOffer() { if (offer) { offer.remove(); offer = null; } }

    // конец выбора уровня и времени (placement.js); firstRun — это первый запуск приложения
    function maybeStart(firstRun) {
        const g = read();
        if (g.done || layer) return;
        const lvl = typeof window.getUserLevelInfo === 'function' ? window.getUserLevelInfo() : null;
        // окно выбора уровня или времени ещё открыто — подождём, placement.js вызовет снова
        if (document.body.classList.contains('placement-open')) return;
        setTimeout(() => {
            if (read().done || layer || document.body.classList.contains('placement-open')) return;
            if (lvl && lvl.zero) start();
            else if (firstRun && !g.offered) showOffer();
        }, 600);
    }

    window.Guide = { start, maybeStart };
    const btn = document.getElementById('guide-open-btn');
    if (btn) btn.addEventListener('click', start);
})();
