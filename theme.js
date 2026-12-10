// theme.js — тема оформления (Настройки → Тема). Подключается в <head>, чтобы тема включилась до отрисовки.
// localStorage vm_theme: auto (как в системе: обычная или тёмная) | normal | light | dark | sakura
//   | newyear | ocean | forest (с картинками) и их тёмные варианты newyear-dark | ocean-dark | forest-dark.
// На <html>: data-theme — палитра (цвета в style.css), data-deco — набор картинок из themes/<deco>/
// (фон, полоса под шапкой, сценка, наклейки s1…s9). Тёмный вариант = палитра dark + картинки темы.
(function () {
    'use strict';
    const KEY = 'vm_theme';
    const DECO = ['newyear', 'ocean', 'forest'];
    const THEMES = ['auto', 'normal', 'light', 'dark', 'sakura', ...DECO, ...DECO.map(d => d + '-dark')];
    // цвет строки состояния телефона = цвет шапки
    const DARK_BAR = { dark: '#1e293b', newyear: '#1e293b', ocean: '#15303d', forest: '#1a2e27' };
    const darkMq = window.matchMedia ? matchMedia('(prefers-color-scheme: dark)') : null;

    function saved() {
        let t = null;
        try { t = localStorage.getItem(KEY); } catch (e) { /* ignore */ }
        return THEMES.includes(t) ? t : 'normal';
    }

    function apply(choice) {
        let t = choice === 'auto' ? (darkMq && darkMq.matches ? 'dark' : 'normal') : choice;
        let deco = null;
        if (/-dark$/.test(t)) { deco = t.replace(/-dark$/, ''); t = 'dark'; }
        else if (DECO.includes(t)) deco = t;
        const root = document.documentElement;
        if (t === 'normal') root.removeAttribute('data-theme'); else root.dataset.theme = t;
        if (deco) root.dataset.deco = deco; else root.removeAttribute('data-deco');
        const meta = document.querySelector('meta[name="theme-color"]');
        if (meta) meta.content = t === 'dark' ? DARK_BAR[deco || 'dark'] : '#ffffff';
    }

    // наклейка текущей темы для экранов «готово» (пустая строка, если у темы нет картинок)
    window.themeSticker = function () {
        const deco = document.documentElement.dataset.deco;
        if (!deco) return '';
        const n = 1 + Math.floor(Math.random() * 9);
        return `<img class="theme-sticker" src="themes/${deco}/s${n}.webp" alt="" aria-hidden="true">`;
    };
    window.themeHero = function () {
        const deco = document.documentElement.dataset.deco;
        return deco ? `<img class="guide-hero" src="themes/${deco}/hero.webp" alt="" aria-hidden="true">` : '';
    };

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
