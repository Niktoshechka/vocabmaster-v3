# Картинки для тем VocabMaster: запросы для Gemini

Три темы: 🎄 Новогодняя, 🌊 Морская, 🌿 Лесная. Для каждой нужны 5 картинок (A–E).
Запросы на английском: так нейросеть понимает их точнее. Копируйте блок целиком.

## Как генерировать

1. Начинайте каждый запрос с **общего стиля** (ниже), тогда все картинки темы будут в одной манере.
2. Если картинка не понравилась, просто сгенерируйте ещё раз или допишите в конце, что исправить
   (например: `make it lighter`, `fewer objects`, `bigger empty space in the center`).
3. **Прозрачный фон Gemini обычно не умеет** (рисует «шахматку» вместо прозрачности).
   Поэтому всё, что должно быть без фона, просим **на чисто белом фоне**: фон я вырежу сам.
4. Сохраняйте файлы под именами из таблиц в папку `themes/<тема>/`, например
   `themes/newyear/A-bg-light.png`. Формат и размер любые: сожму и подгоню сам.
5. Рядом сохраните `prompts-used.txt`: какой запрос и когда (на случай вопросов, откуда картинка).
6. Если в углу есть значок-звёздочка Gemini, ничего страшного: я обрежу край.

## Общий стиль (вставлять в начало каждого запроса)

```
Flat vector illustration for a friendly language-learning app. Cute, soft rounded shapes,
clean edges, gentle colors, consistent line weight, no text, no letters, no logos, no watermark,
no realistic photo details, no harsh shadows.
```

## Что нужно для каждой темы

| Файл | Что это | Где будет в приложении |
|---|---|---|
| A-bg-light | бледный бесшовный узор | фон всего приложения в светлом варианте |
| B-bg-dark | тот же узор на тёмном | фон, если включён тёмный режим |
| C-stickers | лист из 9 отдельных наклеек | украшения по углам, пустые экраны, награды |
| D-strip | длинная горизонтальная полоса | украшение под шапкой (как гирлянда сейчас) |
| E-hero | одна большая сценка | карточка «Большая тренировка», приветствие гайда |

---

## 🎄 Новогодняя (`themes/newyear/`)

Палитра: красный `#c62828`, ёлочный зелёный `#15803d`, золотой `#f5b70a`, снежно-голубой `#dbeafe`, белый.

**A-bg-light: фон**
```
[общий стиль] Seamless tileable pattern, New Year and winter theme: small snowflakes of different
shapes, tiny Christmas trees, baubles, stars, mittens, candy canes, scattered evenly with lots of
empty space. Very light pastel colors on an off-white background (#f4f8fd), low contrast, so that
dark text on top stays easy to read. Square, the left/right and top/bottom edges must match.
```

**B-bg-dark: тёмный фон**
```
[общий стиль] The same seamless tileable pattern of snowflakes, tiny Christmas trees, baubles and
stars, but on a dark navy background (#0f172a), drawn in muted, slightly lighter navy and soft
gold tones, very subtle and low contrast. Square, edges must match.
```

**C-stickers: наклейки**
```
[общий стиль] A sticker sheet of 9 separate New Year items in a 3x3 grid on a pure white
background, with wide white gaps between them, nothing touching: 1) a tall green fir tree with
red and gold baubles and a star, 2) a small round snowy fir tree, 3) a stylised triangle fir tree
made of garland lights, 4) a snowman with a red scarf, 5) a gift box with a ribbon,
6) a set of three hanging baubles, 7) a big decorative snowflake, 8) a gingerbread house,
9) a sleigh bell with holly leaves. Each item centred in its cell, same size, same style.
```

**D-strip: гирлянда**
```
[общий стиль] A long horizontal decorative border on a pure white background, very wide
panoramic format (about 8:1): a festive garland of fir branches with small baubles, stars and
light bulbs hanging slightly down. The left and right ends must connect seamlessly when repeated.
```

**E-hero: сценка**
```
[общий стиль] A cosy winter scene: a happy hedgehog in a knitted hat and scarf reading an open
book under a decorated Christmas tree, gifts around, snow falling softly. Warm and friendly.
Pure white background around the scene, square format, the scene fills about 70% of the image.
```

---

## 🌊 Морская (`themes/ocean/`)

Палитра: бирюза `#0e7490`, морская синь `#2563eb`, песок `#f4dcb0`, коралловый `#f97362`, пена `#e6f6fa`.

**A-bg-light: фон**
```
[общий стиль] Seamless tileable pattern, sea theme: small seashells, starfish, little fish,
bubbles, tiny turtles, waves and seaweed, scattered evenly with lots of empty space. Very light
pastel aqua and sand colors on a very pale aqua background (#eef7f9), low contrast, so that dark
text on top stays easy to read. Square, edges must match.
```

**B-bg-dark: тёмный фон**
```
[общий стиль] The same seamless tileable sea pattern of shells, starfish, small fish, bubbles and
turtles, but on a deep navy-teal background (#0f1f2a), drawn in muted teal tones, very subtle and
low contrast. Square, edges must match.
```

**C-stickers: наклейки**
```
[общий стиль] A sticker sheet of 9 separate sea creatures and items in a 3x3 grid on a pure white
background, with wide white gaps between them, nothing touching: 1) a smiling sea turtle,
2) a spiral seashell, 3) a scallop shell, 4) an orange clownfish-style striped fish (original
design), 5) a friendly octopus, 6) a pink starfish, 7) a small whale spouting water,
8) a coral branch with seaweed, 9) an anchor with a rope. Each item centred, same size, same style.
```

**D-strip: волны**
```
[общий стиль] A long horizontal decorative border on a pure white background, very wide panoramic
format (about 8:1): soft rolling waves with foam, with tiny fish, bubbles and a few shells along
the line. The left and right ends must connect seamlessly when repeated.
```

**E-hero: сценка**
```
[общий стиль] An underwater scene: a cheerful sea turtle wearing small glasses reads a book while
little fish and an octopus listen, bubbles rising, corals and seashells on the sand. Friendly and
calm. Pure white background around the scene, square format, the scene fills about 70%.
```

---

## 🌿 Лесная (`themes/forest/`)

Палитра: лесной зелёный `#2f7d4a`, хвоя `#0f766e`, кора `#8a5a3b`, рыжий `#e07b39`, мох `#e9f4ec`.

**A-bg-light: фон**
```
[общий стиль] Seamless tileable pattern, forest theme: small fir trees, leaves, acorns,
mushrooms, pine cones, berries and tiny hedgehogs, scattered evenly with lots of empty space.
Very light pastel greens and browns on a pale off-white green background (#f2f6f1), low contrast,
so that dark text on top stays easy to read. Square, edges must match.
```

**B-bg-dark: тёмный фон**
```
[общий стиль] The same seamless tileable forest pattern of small fir trees, leaves, acorns,
mushrooms and pine cones, but on a dark forest-green background (#10201a), drawn in muted green
tones, very subtle and low contrast. Square, edges must match.
```

**C-stickers: наклейки**
```
[общий стиль] A sticker sheet of 9 separate forest animals and items in a 3x3 grid on a pure
white background, with wide white gaps between them, nothing touching: 1) a cute hedgehog
carrying an apple, 2) a red squirrel holding an acorn, 3) a little fox sitting, 4) a wise owl on
a branch, 5) a red mushroom with white dots, 6) a pine cone, 7) a tall fir tree, 8) a round
leafy tree, 9) a bunch of autumn leaves with berries. Each item centred, same size, same style.
```

**D-strip: опушка**
```
[общий стиль] A long horizontal decorative border on a pure white background, very wide panoramic
format (about 8:1): a row of small fir trees of different heights, bushes, mushrooms and grass,
with a hedgehog and a squirrel hiding in it. The left and right ends must connect seamlessly.
```

**E-hero: сценка**
```
[общий стиль] A forest clearing: a hedgehog and a squirrel sit on a tree stump and read a book
together, a fox peeks from behind a fir tree, mushrooms and leaves around. Warm and friendly.
Pure white background around the scene, square format, the scene fills about 70%.
```

---

## Ещё темы по тому же шаблону

Заменить предметы и палитру — и готово:
- 🎃 Хэллоуин: тыквы, летучие мыши, привидения (добрые), паутина, луна, конфеты. Фон тёмно-фиолетовый.
- 🌸 Весна / Сакура: ветки сакуры, лепестки, птички, бабочки, тюльпаны.
- ☀️ Лето: солнце, арбуз, мороженое, пальмы, сёрфинг, панамка.
- 🍂 Осень: листья, зонтики, жёлуди, чашка какао, шарф.
- 💝 День святого Валентина: сердечки, конверты, цветы.

Нельзя: известные персонажи и узнаваемые стили (Disney, Pixar, Гринч, Санта из рекламы Coca-Cola и т.п.).
