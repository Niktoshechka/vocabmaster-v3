// theme.js — тема оформления (Настройки → Тема). Подключается в <head>, чтобы тема включилась до отрисовки.
// localStorage vm_theme: auto (как в системе: обычная или тёмная) | normal | light | dark | newyear | ocean | sakura | forest.
// Цвета тем — в style.css (html[data-theme="…"]).
(function () {
    'use strict';
    const KEY = 'vm_theme';
    const THEMES = ['auto', 'normal', 'light', 'dark', 'newyear', 'ocean', 'sakura', 'forest'];
    // цвет строки состояния телефона = цвет шапки
    const BAR = { normal: '#ffffff', light: '#ffffff', dark: '#1e293b', newyear: '#ffffff', ocean: '#ffffff', sakura: '#ffffff', forest: '#ffffff' };
    const darkMq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;

    function saved() {
        let t = null;
        try { t = localStorage.getItem(KEY); } catch (e) { /* ignore */ }
        return THEMES.includes(t) ? t : 'normal';
    }

    function apply(choice) {
        const t = choice === 'auto' ? (darkMq && darkMq.matches ? 'dark' : 'normal') : choice;
        const root = document.documentElement;
        if (t === 'normal') root.removeAttribute('data-theme'); else root.dataset.theme = t;
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.content = BAR[t] || '#ffffff';
    }

    apply(saved());
    if (darkMq && darkMq.addEventListener) darkMq.addEventListener('change', () => { if (saved() === 'auto') apply('auto'); });

    document.addEventListener('DOMContentLoaded', () => {
        const select = document.getElementById('theme-select');
        if (!select) return;
        select.value = saved();
        select.addEventListener('change', () => {
            try { localStorage.setItem(KEY, select.value); } catch (e) { /* ignore */ }
            apply(select.value);
        });
    });
})();
