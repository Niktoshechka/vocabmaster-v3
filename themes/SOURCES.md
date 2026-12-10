# Откуда картинки тем

Все картинки в `themes/newyear`, `themes/ocean`, `themes/forest` сгенерированы в Google Gemini 2026-12-10
по запросам из [PROMPTS.md](PROMPTS.md) (A — bg, B — bg-dark, C — наклейки s1…s9, D — strip, E — hero).
Обработка (Claude, тот же день): сжатие в WebP, белый фон у наклеек, полосы и сценки сделан прозрачным,
лист наклеек разрезан на 9 файлов. Исходники Gemini (1024×1024 и 2816×352, .webp) лежали в «Загрузках»:

| Тема | A (bg) | B (bg-dark) | C (наклейки) | D (strip) | E (hero) |
|---|---|---|---|---|---|
| newyear | 06f38f82 | 89221a13 | fd694de3 | 172acdcc | bb46e71b |
| ocean | 438ec3c4 | 1c45c036 | 81df6e96 | b86893b7 | ec9120d5 |
| forest | f29feb97 | 3833f948 | 3f5f7675 | ac9aee8d | 2a175823 |

Новые темы: картинки по тому же шаблону в `themes/<тема>/`, затем строки `html[data-deco="<тема>"]` в style.css
и название темы в DECO (theme.js) и в списке #theme-select (index.html).
