// grammar_data.js — темы раздела «Грамматика» (VocabMaster)
// Порядок тем ориентирован на типичный курс A1–B1; все объяснения, примеры и упражнения написаны с нуля.
//
// Тема: { id, level, title, sub, intro, sections: [{ r, h, sum, html }], examples: [{ en, ru }],
//         mistakes: [{ bad, good, why }], ex: [упражнения] }
//   sections[].r   — ключ раздела правила; упражнения ссылаются на него полем r (подсказка «правило» и разбор ошибки)
//   sections[].sum — правило в одну строку (показывается в подсказке и в разборе)
//
// Упражнение: общие поля { t, r, hint, why }
//   choice    { q, opts, a }            — выбрать вариант (a — индекс верного; '—' значит «без артикля»)
//   gap       { q, a: [] }              — вписать пропуск (a — допустимые ответы)
//   order     { ru, a }                 — собрать предложение из слов (a — эталон)
//   error     { q, a: [], fix }         — нажать на слово с ошибкой (a — индексы слов, считая с 0)
//   transform { task, q, a: [] }        — преобразовать предложение
//   translate { ru, a: [] }             — перевести на английский
//   listen    { a }                     — аудио-диктант: услышать и записать
(function () {
    'use strict';

    const T = [];

    // =====================================================================
    T.push({
        id: 'be', level: 'A1',
        title: 'Глагол to be: am / is / are',
        sub: 'Я студент, она дома, мы не устали',
        intro: 'В русском мы говорим «Я врач», «Она дома» — без глагола. В английском предложение без глагола не бывает, и в таких фразах его роль играет <b>to be</b> (быть). У него три формы в настоящем времени.',
        sections: [
            { r: 'forms', h: 'Три формы', sum: 'I → am; he / she / it и одно лицо или предмет → is; you / we / they и множественное число → are.',
              html: `<table class="gr-table"><tr><th>Кто</th><th>Форма</th><th>Сокращение</th></tr>
                <tr><td>I</td><td>am</td><td>I'm</td></tr>
                <tr><td>he / she / it, my mum, the car</td><td>is</td><td>he's, she's, it's</td></tr>
                <tr><td>you / we / they, my friends, the cars</td><td>are</td><td>you're, we're, they're</td></tr></table>
                <p>Сокращения — обычная разговорная норма, а не «ошибка» или сленг.</p>` },
            { r: 'ru', h: 'Где нужен to be', sum: 'Там, где в русском «есть» пропускается (кто? какой? где?), в английском нужен am / is / are. С обычными глаголами (like, work, agree) be не ставится.',
              html: `<p>Be нужен, когда мы говорим, <b>кто</b> кто-то, <b>какой</b> он или <b>где</b> находится:</p>
                <ul><li>Я врач → I <b>am</b> a doctor.</li><li>Она устала → She <b>is</b> tired.</li><li>Ключи на столе → The keys <b>are</b> on the table.</li></ul>
                <p>Но если в предложении уже есть обычный глагол, be не нужен: <i>I agree</i> (не <s>I am agree</s>), <i>I like it</i> (не <s>I am like it</s>).</p>` },
            { r: 'neg', h: 'Отрицание', sum: 'Not ставится сразу после am / is / are: I am not, she isn\'t, they aren\'t.',
              html: `<p>Not идёт <b>после</b> глагола: I'm <b>not</b> ready. He <b>isn't</b> (= is not) at home. We <b>aren't</b> (= are not) late.</p>
                <p>Сокращения <i>amn't</i> нет — только <i>I'm not</i>.</p>` },
            { r: 'q', h: 'Вопрос', sum: 'В вопросе am / is / are встаёт перед подлежащим: Are you…? Is she…? Where is…?',
              html: `<p>Меняем местами подлежащее и глагол: You <b>are</b> tired → <b>Are</b> you tired?</p>
                <p>Вопросительное слово — в самом начале: <b>Where are</b> my keys? <b>How old is</b> your son?</p>` },
            { r: 'short', h: 'Краткие ответы', sum: 'Краткий ответ: Yes, I am / No, I\'m not. В утвердительном кратком ответе форму не сокращают.',
              html: `<p>Are you hungry? — Yes, I <b>am</b>. / No, I'm not.<br>Is it far? — Yes, it <b>is</b>. / No, it isn't.</p>
                <p>Нельзя: <s>Yes, I'm.</s> <s>Yes, it's.</s></p>` }
        ],
        examples: [
            { en: "I'm from Novosibirsk, and my wife is from Minsk.", ru: 'Я из Новосибирска, а моя жена из Минска.' },
            { en: 'The shops are closed on Sunday.', ru: 'В воскресенье магазины закрыты.' },
            { en: "Is this seat free? — No, it isn't, sorry.", ru: 'Это место свободно? — Нет, извините.' },
            { en: "We aren't late, the film starts at eight.", ru: 'Мы не опаздываем, фильм начинается в восемь.' },
            { en: 'Where are the children? — They are in the garden.', ru: 'Где дети? — В саду.' }
        ],
        mistakes: [
            { bad: 'My brother engineer.', good: 'My brother is an engineer.', why: 'В английском нельзя пропустить глагол: нужен is (и артикль перед профессией).' },
            { bad: 'I am agree.', good: 'I agree.', why: 'Agree — уже глагол, be с ним не нужен.' },
            { bad: 'The news are good.', good: 'The news is good.', why: 'News — единственное число, хотя оканчивается на -s.' },
            { bad: 'Yes, I\'m.', good: 'Yes, I am.', why: 'В кратком утвердительном ответе не сокращают.' }
        ],
        ex: [
            { t: 'choice', r: 'forms', q: 'My sister ___ a nurse.', opts: ['is', 'are', 'am'], a: 0, hint: 'Сестра — одно лицо, «она».', why: 'My sister = she → is.' },
            { t: 'choice', r: 'forms', q: 'We ___ from Kazan.', opts: ['are', 'is', 'am'], a: 0, hint: 'We — «мы», множественное.', why: 'С we всегда are.' },
            { t: 'gap', r: 'neg', q: 'I ___ (be, отрицание) tired, just hungry.', a: ['am not', "'m not"], hint: 'С I — только одна форма, и not идёт после неё.', why: 'I am not (сокращённо I\'m not). Формы amn\'t нет.' },
            { t: 'choice', r: 'q', q: '___ your parents at home?', opts: ['Are', 'Is', 'Am'], a: 0, hint: 'Parents — сколько их?', why: 'Your parents = they → Are … ?' },
            { t: 'error', r: 'forms', q: 'The children is in the garden.', a: [2], fix: 'are', hint: 'Children — это один ребёнок или несколько?', why: 'Children — множественное число (child → children), поэтому are.' },
            { t: 'translate', r: 'ru', ru: 'Я голоден.', a: ['I am hungry', "I'm hungry"], hint: 'В русском глагола нет, а в английском?', why: 'I am hungry: «какой я?» — нужен am.' },
            { t: 'transform', r: 'q', task: 'Сделайте вопрос', q: 'It is cold today.', a: ['Is it cold today?'], hint: 'Поменяйте местами it и is.', why: 'Is встаёт перед подлежащим: Is it cold today?' },
            { t: 'order', r: 'q', ru: 'Где твои ключи?', a: 'Where are your keys?', hint: 'Вопросительное слово — первым, затем глагол.', why: 'Where + are + your keys: ключи — множественное число.' },
            { t: 'choice', r: 'short', q: 'Are you a student? — Yes, I ___.', opts: ['am', "'m", 'is'], a: 0, hint: 'Краткий ответ «да».', why: 'Yes, I am. В утвердительном кратком ответе форму не сокращают.' },
            { t: 'gap', r: 'neg', q: 'This book ___ (be, отрицание) interesting.', a: ["isn't", 'is not'], hint: 'Book — одна книга.', why: 'This book = it → is not / isn\'t.' },
            { t: 'error', r: 'ru', q: 'I am agree with you.', a: [1], fix: '(лишнее слово — убрать am)', hint: 'Agree — это глагол?', why: 'Agree — обычный глагол «соглашаться», be с ним не ставится: I agree with you.' },
            { t: 'listen', r: 'q', a: 'Is your office far from here?', hint: 'Вопрос начинается с формы be.', why: 'Is your office…? — вопрос: is перед подлежащим.' },
            { t: 'translate', r: 'neg', ru: 'Они не дома.', a: ["They aren't at home", 'They are not at home', "They're not at home", "They aren't home", 'They are not home', "They're not home"], hint: 'Они → they → ?', why: 'They are not at home: not после are.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'present-simple', level: 'A1',
        title: 'Present Simple',
        sub: 'Обычно, каждый день, всегда',
        intro: 'Present Simple — время для того, что происходит <b>регулярно</b> или <b>всегда верно</b>: привычки, работа, факты, расписания. Главная ловушка — окончание <b>-s</b> у he / she / it и вспомогательные do / does.',
        sections: [
            { r: 'use', h: 'Когда используется', sum: 'Регулярные действия, привычки, факты и расписания: every day, usually, often, sometimes, never.',
              html: `<ul><li>Привычки: I <b>drink</b> tea in the morning.</li><li>Факты: Water <b>boils</b> at 100 °C.</li><li>Работа, жизнь: She <b>works</b> in a hospital.</li><li>Расписания: The train <b>leaves</b> at 7:15.</li></ul>
                <p>Если действие идёт прямо сейчас — это уже Present Continuous (I'm drinking tea now).</p>` },
            { r: 's', h: 'Окончание -s', sum: 'С he / she / it к глаголу добавляется -s / -es: works, watches, goes, studies, has.',
              html: `<table class="gr-table"><tr><th>Правило</th><th>Пример</th></tr>
                <tr><td>обычно + s</td><td>work → works, play → plays</td></tr>
                <tr><td>после s, ss, sh, ch, x, o + es</td><td>watch → watches, go → goes, fix → fixes</td></tr>
                <tr><td>согласная + y → ies</td><td>study → studies (но play → plays)</td></tr>
                <tr><td>исключение</td><td>have → has</td></tr></table>` },
            { r: 'neg', h: 'Отрицание', sum: 'Don\'t / doesn\'t + глагол без -s: I don\'t know, she doesn\'t know.',
              html: `<p>I / you / we / they <b>don't</b> + глагол; he / she / it <b>doesn't</b> + глагол.</p>
                <p>Окончание -s «переходит» в does, поэтому у самого глагола его нет: She <b>doesn't</b> like (не <s>doesn't likes</s>).</p>` },
            { r: 'q', h: 'Вопрос', sum: 'Do / Does + подлежащее + глагол без -s: Do you…? Does he…? Where does she…?',
              html: `<p><b>Do</b> you live here? <b>Does</b> your brother drive? <b>What time does</b> the shop open?</p>
                <p>После does глагол снова без -s: <s>Does he works?</s> → Does he work?</p>` },
            { r: 'adv', h: 'Слова частоты', sum: 'Always, usually, often, sometimes, never стоят перед смысловым глаголом, но после am / is / are.',
              html: `<p>I <b>usually</b> get up at seven. We <b>never</b> eat meat.</p>
                <p>С be — после него: She <b>is always</b> late.</p>` },
            { r: 'be', h: 'Не смешивайте с be', sum: 'В Present Simple с обычным глаголом am / is / are не нужны: I work, а не I am work.',
              html: `<p>Частая ошибка — перенести be из фраз вроде «I am a teacher»: <s>I am work in an office</s> → I <b>work</b> in an office.</p>` }
        ],
        examples: [
            { en: 'My dad gets up at six and goes for a run.', ru: 'Папа встаёт в шесть и идёт на пробежку.' },
            { en: "She doesn't eat meat, but she eats fish.", ru: 'Она не ест мясо, но ест рыбу.' },
            { en: 'Do you often travel for work?', ru: 'Ты часто ездишь в командировки?' },
            { en: 'The museum opens at ten.', ru: 'Музей открывается в десять.' },
            { en: 'He never drinks coffee after lunch.', ru: 'Он никогда не пьёт кофе после обеда.' }
        ],
        mistakes: [
            { bad: 'He work in a bank.', good: 'He works in a bank.', why: 'С he / she / it нужно -s.' },
            { bad: 'She doesn\'t likes it.', good: 'She doesn\'t like it.', why: 'После doesn\'t глагол без -s.' },
            { bad: 'I am live in Moscow.', good: 'I live in Moscow.', why: 'Be с обычным глаголом не ставится.' },
            { bad: 'You like pizza?', good: 'Do you like pizza?', why: 'В вопросе нужен do / does (интонационный вопрос без do — только в разговоре).' }
        ],
        ex: [
            { t: 'choice', r: 's', q: 'My dad ___ coffee every morning.', opts: ['drinks', 'drink', 'drinking'], a: 0, hint: 'Dad = he.', why: 'He → глагол с -s: drinks.' },
            { t: 'gap', r: 's', q: 'She ___ (watch) TV in the evening.', a: ['watches'], hint: 'Глагол оканчивается на -ch.', why: 'После ch добавляем -es: watches.' },
            { t: 'choice', r: 'neg', q: 'They ___ live in London.', opts: ["don't", "doesn't", "aren't"], a: 0, hint: 'They — множественное, а live — обычный глагол.', why: 'They + don\'t + глагол.' },
            { t: 'error', r: 'neg', q: "He don't like spicy food.", a: [1], fix: "doesn't", hint: 'Что меняется у he?', why: 'С he нужно doesn\'t.' },
            { t: 'choice', r: 'q', q: '___ your brother play football?', opts: ['Does', 'Do', 'Is'], a: 0, hint: 'Brother = he, а play — обычный глагол.', why: 'Does + he + play.' },
            { t: 'transform', r: 'neg', task: 'Сделайте отрицание', q: 'Anna speaks French.', a: ["Anna doesn't speak French.", 'Anna does not speak French.'], hint: 'Anna = she. Куда «уходит» -s?', why: 'Doesn\'t + speak (без -s).' },
            { t: 'order', r: 'adv', ru: 'Я обычно встаю в семь.', a: 'I usually get up at seven.', hint: 'Usually — перед глаголом.', why: 'Слово частоты стоит перед смысловым глаголом: I usually get up.' },
            { t: 'error', r: 'q', q: 'Does she works on Saturdays?', a: [2], fix: 'work', hint: 'Сколько раз нужно показать «-s»?', why: 'После does глагол без -s: Does she work…?' },
            { t: 'translate', r: 's', ru: 'Он работает в банке.', a: ['He works in a bank', 'He works at a bank'], hint: 'He → окончание?', why: 'He works in a bank.' },
            { t: 'gap', r: 's', q: 'Tom ___ (study) at university.', a: ['studies'], hint: 'Согласная + y на конце.', why: 'study → studies.' },
            { t: 'choice', r: 'use', q: 'Water ___ at 100 degrees.', opts: ['boils', 'is boiling', 'boil'], a: 0, hint: 'Это факт, а не то, что происходит сейчас.', why: 'Факты — Present Simple, water = it → boils.' },
            { t: 'error', r: 'be', q: 'I am work in an office.', a: [1], fix: '(лишнее слово — убрать am)', hint: 'Сколько глаголов в предложении?', why: 'Work — обычный глагол, be не нужен: I work in an office.' },
            { t: 'listen', r: 'q', a: 'What time does the shop open?', hint: 'Вопрос с does.', why: 'What time + does + the shop + open.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'articles', level: 'A1',
        title: 'Артикли a / an / the',
        sub: 'Какой-то, этот, без артикля',
        intro: 'В русском артиклей нет, поэтому их легко пропустить. Упрощённо: <b>a / an</b> — «один, какой-то», <b>the</b> — «тот самый, понятно какой». Перед множественным числом и неисчисляемым в общем смысле артикль часто не нужен.',
        sections: [
            { r: 'a', h: 'A / an: «один из»', sum: 'A / an — с исчисляемым в единственном числе: один из многих, упоминаем впервые, профессия: a cat, an engineer.',
              html: `<ul><li>Впервые: There is <b>a</b> cat in the garden.</li><li>Один из многих: Can I have <b>a</b> pen?</li><li>Профессия: She is <b>a</b> doctor.</li></ul>` },
            { r: 'an', h: 'A или an', sum: 'An — перед гласным ЗВУКОМ: an apple, an hour. A — перед согласным звуком: a university, a European.',
              html: `<p>Решает не буква, а <b>звук</b>:</p>
                <table class="gr-table"><tr><th>an</th><th>a</th></tr>
                <tr><td>an apple, an idea, an engineer</td><td>a car, a big apple</td></tr>
                <tr><td>an hour (h не читается)</td><td>a house (h читается)</td></tr>
                <tr><td>an umbrella</td><td>a university ([juː] — звук «й»)</td></tr></table>` },
            { r: 'the', h: 'The: «тот самый»', sum: 'The — когда понятно, о каком предмете речь: уже упоминали, он единственный (the sun) или его уточняют.',
              html: `<ul><li>Уже упоминали: I bought a dress and a hat. <b>The</b> dress is red.</li><li>Единственный: <b>the</b> sun, <b>the</b> moon, <b>the</b> sky.</li><li>Понятно из ситуации: Close <b>the</b> door, please.</li><li>Уточнили: <b>the</b> book on the table.</li></ul>` },
            { r: 'zero', h: 'Без артикля', sum: 'Без артикля — множественное и неисчисляемое в общем смысле (I like dogs), имена, города и большинство стран.',
              html: `<ul><li>В общем: I like <b>dogs</b>. <b>Water</b> is important.</li><li>Имена, города, большинство стран: Anna, Paris, Spain.</li><li>Но: <b>the</b> USA, <b>the</b> UK, <b>the</b> Netherlands.</li></ul>` },
            { r: 'plural', h: 'A / an не бывает…', sum: 'A / an не ставят перед множественным числом и неисчисляемыми: water, money, advice, information.',
              html: `<p><s>a water</s> → water / some water / a glass of water. <s>an advice</s> → some advice / a piece of advice.</p>` }
        ],
        examples: [
            { en: "I've got an idea: let's take a taxi.", ru: 'У меня идея: давай возьмём такси.' },
            { en: 'The sun is very bright today.', ru: 'Солнце сегодня очень яркое.' },
            { en: 'She is an architect and he is a nurse.', ru: 'Она архитектор, а он медбрат.' },
            { en: 'We saw a film last night. The film was boring.', ru: 'Вчера мы смотрели фильм. Фильм был скучный.' },
            { en: 'Children usually love animals.', ru: 'Дети обычно любят животных.' }
        ],
        mistakes: [
            { bad: 'She is doctor.', good: 'She is a doctor.', why: 'Перед профессией в единственном числе нужен a / an.' },
            { bad: 'a hour', good: 'an hour', why: 'H не читается, слово начинается с гласного звука.' },
            { bad: 'Can you give me an advice?', good: 'Can you give me some advice?', why: 'Advice неисчисляемое.' },
            { bad: 'I love the music.', good: 'I love music.', why: 'Говорим о музыке вообще — без артикля.' }
        ],
        ex: [
            { t: 'choice', r: 'an', q: 'She is ___ engineer.', opts: ['an', 'a', 'the'], a: 0, hint: 'С какого звука начинается engineer?', why: 'Engineer начинается с гласного звука → an.' },
            { t: 'choice', r: 'the', q: 'I bought a dress and a hat. ___ dress is red.', opts: ['The', 'A', '—'], a: 0, hint: 'Платье уже упоминали.', why: 'Второе упоминание — the.' },
            { t: 'choice', r: 'the', q: 'Look at ___ moon!', opts: ['the', 'a', '—'], a: 0, hint: 'Сколько лун на нашем небе?', why: 'Единственный в своём роде предмет — the moon.' },
            { t: 'choice', r: 'an', q: 'We waited for ___ hour.', opts: ['an', 'a', 'the'], a: 0, hint: 'Читается ли h в слове hour?', why: 'H не читается → гласный звук → an hour.' },
            { t: 'choice', r: 'an', q: 'He studies at ___ university in Tomsk.', opts: ['a', 'an', 'the'], a: 0, hint: 'Произнесите university вслух: какой первый звук?', why: 'University начинается со звука [j] → a university.' },
            { t: 'error', r: 'plural', q: 'Can I have a water, please?', a: [3], fix: '(убрать a) / some water', hint: 'Воду можно посчитать «одна, две»?', why: 'Water неисчисляемое: some water или a glass of water.' },
            { t: 'gap', r: 'an', q: 'I have ___ idea!', a: ['an'], hint: 'Idea начинается с гласного.', why: 'An перед гласным звуком.' },
            { t: 'choice', r: 'zero', q: 'I like ___ dogs.', opts: ['—', 'the', 'a'], a: 0, hint: 'Речь о собаках вообще.', why: 'Множественное число в общем смысле — без артикля.' },
            { t: 'translate', r: 'an', ru: 'Это яблоко.', a: ['It is an apple', "It's an apple", 'This is an apple'], hint: 'Яблоко — одно, первый звук гласный.', why: 'An apple.' },
            { t: 'error', r: 'zero', q: 'She lives in the Spain.', a: [3], fix: '(убрать the)', hint: 'Нужен ли артикль перед названием этой страны?', why: 'Большинство стран — без артикля: in Spain.' },
            { t: 'order', r: 'the', ru: 'Солнце встаёт на востоке.', a: 'The sun rises in the east.', hint: 'Солнце и восток — единственные.', why: 'The sun, the east — единственные в своём роде.' },
            { t: 'gap', r: 'a', q: 'There is ___ cat in the garden.', a: ['a'], hint: 'Кошка упоминается впервые.', why: 'Впервые, одна из многих → a cat.' },
            { t: 'listen', r: 'the', a: 'Could you open the window, please?', hint: 'Какое окно — понятно из ситуации.', why: 'The window — понятно, о каком окне речь.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'past-simple', level: 'A2',
        title: 'Past Simple',
        sub: 'Вчера, на прошлой неделе, год назад',
        intro: 'Past Simple рассказывает о <b>законченных</b> действиях в прошлом — особенно когда понятно <b>когда</b>: yesterday, last week, in 2015, two days ago. Правильные глаголы получают <b>-ed</b>, неправильные нужно знать (2-я форма).',
        sections: [
            { r: 'use', h: 'Когда используется', sum: 'Законченное действие в прошлом, обычно с указанием времени: yesterday, last…, …ago, in 2010.',
              html: `<p>I <b>called</b> her yesterday. We <b>moved</b> here in 2019. They <b>met</b> ten years <b>ago</b>.</p>` },
            { r: 'ed', h: 'Правильные глаголы', sum: 'Правильные глаголы + -ed: worked, lived (e + d), stopped (удвоение), studied (y → ied).',
              html: `<table class="gr-table"><tr><th>Правило</th><th>Пример</th></tr>
                <tr><td>+ ed</td><td>work → worked</td></tr>
                <tr><td>на -e: + d</td><td>live → lived</td></tr>
                <tr><td>краткий ударный слог: удвоить согласную</td><td>stop → stopped, plan → planned</td></tr>
                <tr><td>согласная + y → ied</td><td>study → studied (но play → played)</td></tr></table>` },
            { r: 'irr', h: 'Неправильные глаголы', sum: 'Неправильные глаголы используют 2-ю форму: go → went, see → saw, buy → bought.',
              html: `<p>go → <b>went</b>, see → <b>saw</b>, buy → <b>bought</b>, have → <b>had</b>, make → <b>made</b>, take → <b>took</b>.</p>
                <p>Все формы — на вкладке ⚡ «Неправильные глаголы».</p>` },
            { r: 'neg', h: 'Отрицание', sum: 'Didn\'t + глагол в начальной форме: I didn\'t go (не didn\'t went).',
              html: `<p>Для всех лиц — <b>didn't</b>. Прошедшее время уже «сидит» в did, поэтому глагол — в начальной форме: She <b>didn't come</b>.</p>` },
            { r: 'q', h: 'Вопрос', sum: 'Did + подлежащее + глагол в начальной форме: Did you see…? Where did they go?',
              html: `<p><b>Did</b> you <b>see</b> the match? <b>Where did</b> they <b>go</b>? (не <s>Did you saw</s>)</p>` },
            { r: 'be', h: 'Was / were', sum: 'Прошедшее от be: I / he / she / it was, you / we / they were. В вопросе и отрицании did не нужен.',
              html: `<p>I <b>was</b> tired. They <b>were</b> at home. <b>Were</b> you there? It <b>wasn't</b> easy.</p>` }
        ],
        examples: [
            { en: 'We went to the seaside last summer.', ru: 'Прошлым летом мы ездили на море.' },
            { en: "I didn't see your message, sorry.", ru: 'Я не видел твоё сообщение, прости.' },
            { en: 'Did you enjoy the concert?', ru: 'Тебе понравился концерт?' },
            { en: 'She was very tired after the trip.', ru: 'После поездки она очень устала.' },
            { en: 'They moved to Kazan three years ago.', ru: 'Они переехали в Казань три года назад.' }
        ],
        mistakes: [
            { bad: 'I didn\'t went.', good: 'I didn\'t go.', why: 'После didn\'t глагол в начальной форме.' },
            { bad: 'Did you saw it?', good: 'Did you see it?', why: 'После did — начальная форма.' },
            { bad: 'Did you were there?', good: 'Were you there?', why: 'С was / were did не используется.' },
            { bad: 'I have seen him yesterday.', good: 'I saw him yesterday.', why: 'С yesterday — только Past Simple.' }
        ],
        ex: [
            { t: 'choice', r: 'irr', q: 'We ___ to the cinema last night.', opts: ['went', 'go', 'goed'], a: 0, hint: 'Go — неправильный глагол.', why: 'go → went.' },
            { t: 'gap', r: 'ed', q: 'She ___ (stop) the car.', a: ['stopped'], hint: 'Короткий слог, одна гласная + согласная.', why: 'stop → stopped: согласная удваивается.' },
            { t: 'error', r: 'neg', q: "I didn't saw him yesterday.", a: [2], fix: 'see', hint: 'Сколько раз нужно показать прошедшее время?', why: 'После didn\'t — начальная форма: didn\'t see.' },
            { t: 'choice', r: 'q', q: '___ you call her?', opts: ['Did', 'Do', 'Were'], a: 0, hint: 'Действие в прошлом, call — обычный глагол.', why: 'Did + you + call.' },
            { t: 'choice', r: 'be', q: 'They ___ at home on Sunday.', opts: ['were', 'was', 'did'], a: 0, hint: 'They — множественное.', why: 'They → were.' },
            { t: 'transform', r: 'irr', task: 'Поставьте в прошедшее время', q: 'I buy bread.', a: ['I bought bread.'], hint: 'Buy — неправильный глагол.', why: 'buy → bought.' },
            { t: 'gap', r: 'ed', q: 'He ___ (study) all night.', a: ['studied'], hint: 'Согласная + y.', why: 'study → studied.' },
            { t: 'translate', r: 'neg', ru: 'Я не знал.', a: ["I didn't know", 'I did not know'], hint: 'Отрицание в прошлом — через did.', why: 'I didn\'t know: глагол know в начальной форме.' },
            { t: 'order', r: 'q', ru: 'Где ты провёл отпуск?', a: 'Where did you spend your holiday?', hint: 'Where + did + …', why: 'Where did you spend…? После did — начальная форма spend.' },
            { t: 'error', r: 'q', q: 'Did she went to school?', a: [2], fix: 'go', hint: 'Что стоит после did?', why: 'Did she go…?' },
            { t: 'choice', r: 'be', q: 'It ___ very cold yesterday.', opts: ['was', 'were', 'is'], a: 0, hint: 'It + прошедшее время.', why: 'It → was.' },
            { t: 'transform', r: 'q', task: 'Сделайте вопрос', q: 'He left early.', a: ['Did he leave early?'], hint: 'Left — 2-я форма leave. В вопросе нужен did.', why: 'Did he leave early? — left возвращается к leave.' },
            { t: 'listen', r: 'use', a: 'We met two years ago.', hint: 'Meet — неправильный глагол.', why: 'meet → met, ago — признак Past Simple.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'present-perfect', level: 'A2',
        title: 'Present Perfect',
        sub: 'Уже, только что, когда-нибудь, с тех пор',
        intro: 'Present Perfect связывает прошлое с <b>настоящим</b>: важен результат или опыт, а не точный момент. В русском такого времени нет, поэтому главное — научиться отличать его от Past Simple.',
        sections: [
            { r: 'form', h: 'Форма', sum: 'Have / has + 3-я форма глагола (V3): I have seen, she has finished, they have gone.',
              html: `<table class="gr-table"><tr><th></th><th>Пример</th></tr>
                <tr><td>+</td><td>I <b>have</b> (I've) finished. She <b>has</b> (she's) gone.</td></tr>
                <tr><td>−</td><td>We <b>haven't</b> seen it. He <b>hasn't</b> called.</td></tr>
                <tr><td>?</td><td><b>Have</b> you eaten? <b>Has</b> she arrived?</td></tr></table>
                <p>V3 правильных глаголов = -ed (worked), неправильных — 3-я форма (go → gone, see → seen).</p>` },
            { r: 'use', h: 'Когда используется', sum: 'Результат к настоящему моменту (I\'ve lost my keys) и жизненный опыт без даты (Have you ever…? I\'ve never…).',
              html: `<ul><li>Результат сейчас: I've lost my keys (и сейчас их нет).</li><li>Опыт: Have you <b>ever</b> been to Italy? I've <b>never</b> tried sushi.</li><li>Новости: The president has arrived in Paris.</li></ul>` },
            { r: 'vs', h: 'Present Perfect или Past Simple', sum: 'Если названо время в прошлом (yesterday, last week, in 2019, ago) — только Past Simple.',
              html: `<p>I <b>have seen</b> this film. (когда — неважно)<br>I <b>saw</b> this film <b>last week</b>. (время названо)</p>
                <p>Вопрос с when — тоже Past Simple: <b>When did</b> you arrive? (не <s>When have you arrived?</s>)</p>` },
            { r: 'words', h: 'Just, already, yet', sum: 'Just и already — между have и глаголом; yet — в конце, в вопросах и отрицаниях.',
              html: `<p>She has <b>just</b> left. I've <b>already</b> paid.<br>Have you finished <b>yet</b>? We haven't decided <b>yet</b>.</p>` },
            { r: 'for', h: 'For и since', sum: '«Я живу здесь 5 лет» = I have lived here for five years. For + период, since + начальная точка.',
              html: `<p>Если действие началось в прошлом и <b>продолжается</b>, по-русски — настоящее время, а по-английски — Present Perfect:</p>
                <ul><li>I've lived here <b>for</b> five years (в течение).</li><li>I've lived here <b>since</b> 2020 (с какого момента).</li><li>How long <b>have</b> you <b>known</b> her?</li></ul>` }
        ],
        examples: [
            { en: "I've just finished my report.", ru: 'Я только что закончил отчёт.' },
            { en: 'Have you ever been to Baikal?', ru: 'Ты когда-нибудь был на Байкале?' },
            { en: "She hasn't replied yet.", ru: 'Она ещё не ответила.' },
            { en: "We've known each other since school.", ru: 'Мы знакомы со школы.' },
            { en: "I've lost my phone. Can I use yours?", ru: 'Я потерял телефон. Можно твой?' }
        ],
        mistakes: [
            { bad: 'I have seen him yesterday.', good: 'I saw him yesterday.', why: 'Время названо → Past Simple.' },
            { bad: 'I live here for five years.', good: 'I have lived here for five years.', why: 'Длится до сих пор — Present Perfect, хотя по-русски «живу».' },
            { bad: 'He has went.', good: 'He has gone.', why: 'Нужна 3-я форма: go → went → gone.' },
            { bad: 'When have you arrived?', good: 'When did you arrive?', why: 'Вопрос «когда» — Past Simple.' }
        ],
        ex: [
            { t: 'choice', r: 'form', q: "She ___ her keys. She can't open the door.", opts: ['has lost', 'have lost', 'losted'], a: 0, hint: 'She — значит have или has?', why: 'She → has + V3 (lost).' },
            { t: 'gap', r: 'use', q: 'I ___ (never / be) to Japan.', a: ['have never been', "'ve never been"], hint: 'Опыт в жизни. Never стоит между have и глаголом.', why: 'I have never been: be → been.' },
            { t: 'choice', r: 'vs', q: 'I ___ him yesterday.', opts: ['saw', 'have seen', 'has seen'], a: 0, hint: 'Обратите внимание на yesterday.', why: 'Yesterday — точное время в прошлом → Past Simple.' },
            { t: 'error', r: 'form', q: 'He has went home.', a: [2], fix: 'gone', hint: 'Какая форма нужна после has?', why: 'Has + V3: go → went → gone.' },
            { t: 'choice', r: 'words', q: 'Have you finished ___?', opts: ['yet', 'already', 'just'], a: 0, hint: 'Слово стоит в конце вопроса.', why: 'Yet — в конце вопросов и отрицаний.' },
            { t: 'choice', r: 'for', q: 'We have known each other ___ 2015.', opts: ['since', 'for', 'from'], a: 0, hint: '2015 — это период или точка отсчёта?', why: 'Since + начальная точка.' },
            { t: 'translate', r: 'for', ru: 'Я живу здесь три года.', a: ['I have lived here for three years', "I've lived here for three years", 'I have been living here for three years', "I've been living here for three years"], hint: 'По-русски «живу», но действие началось в прошлом.', why: 'I have lived here for three years.' },
            { t: 'order', r: 'words', ru: 'Она только что пришла.', a: 'She has just arrived.', hint: 'Just — между has и глаголом.', why: 'She has just arrived.' },
            { t: 'error', r: 'vs', q: 'I have seen this film last week.', a: [1, 2], fix: 'saw', hint: 'Last week — конфликт с каким временем?', why: 'С last week — Past Simple: I saw this film last week.' },
            { t: 'transform', r: 'form', task: 'Сделайте вопрос', q: 'She has visited Paris.', a: ['Has she visited Paris?', 'Has she ever visited Paris?'], hint: 'Has встаёт перед подлежащим.', why: 'Has she visited Paris?' },
            { t: 'gap', r: 'words', q: 'They ___ (not / finish) the project yet.', a: ["haven't finished", 'have not finished'], hint: 'They + отрицание + V3.', why: 'They haven\'t finished… yet.' },
            { t: 'choice', r: 'for', q: 'How long ___ you known her?', opts: ['have', 'did', 'do'], a: 0, hint: 'Вы знакомы до сих пор.', why: 'How long have you known…? — длится до сих пор.' },
            { t: 'listen', r: 'use', a: 'Have you ever eaten sushi?', hint: 'Вопрос об опыте.', why: 'Have you ever + V3 — вопрос об опыте.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'present-continuous', level: 'A1',
        title: 'Present Continuous: I am doing',
        sub: 'Сейчас, в этот момент, на этой неделе',
        intro: 'Present Continuous показывает действие, которое <b>идёт прямо сейчас</b> или временно происходит в этот период. По-русски это обычное настоящее время («я читаю»), а в английском у такого «читаю» отдельная форма: <b>am / is / are + глагол с -ing</b>.',
        sections: [
            { r: 'form', h: 'Форма', sum: 'Am / is / are + глагол с -ing: I am working, she is reading, they are playing.',
              html: `<table class="gr-table"><tr><th>Кто</th><th>Форма</th></tr>
                <tr><td>I</td><td>am ('m) working</td></tr>
                <tr><td>he / she / it</td><td>is ('s) working</td></tr>
                <tr><td>you / we / they</td><td>are ('re) working</td></tr></table>
                <p>Нужны <b>обе</b> части: и am / is / are, и -ing.</p>` },
            { r: 'ing', h: 'Как добавить -ing', sum: 'Обычно + ing (read → reading); немое -e убираем (make → making); краткий ударный слог — удваиваем согласную (run → running); ie → ying (lie → lying).',
              html: `<table class="gr-table"><tr><th>Правило</th><th>Пример</th></tr>
                <tr><td>обычно + ing</td><td>read → reading, play → playing</td></tr>
                <tr><td>немое -e убираем</td><td>make → making, write → writing (но see → seeing)</td></tr>
                <tr><td>одна гласная + одна согласная в ударном слоге: удвоить</td><td>run → running, sit → sitting, swim → swimming</td></tr>
                <tr><td>ie → y</td><td>lie → lying, die → dying</td></tr></table>` },
            { r: 'use', h: 'Когда используется', sum: 'Действие прямо сейчас (now, at the moment, Look!, Listen!) и временное в этот период (today, this week, these days).',
              html: `<ul><li>Прямо сейчас: Be quiet, the baby <b>is sleeping</b>. Look! It's <b>raining</b>.</li>
                <li>Временно, в этот период (не обязательно в эту секунду): I'm <b>reading</b> a great book this week. Anna <b>is working</b> from home these days.</li></ul>
                <p>Сигналы: now, right now, at the moment, today, this week, Look!, Listen!</p>` },
            { r: 'neg', h: 'Отрицание', sum: 'Not после am / is / are: I\'m not working, he isn\'t sleeping, they aren\'t listening.',
              html: `<p>I'm <b>not</b> watching TV. She <b>isn't</b> (is not) listening. We <b>aren't</b> (are not) going.</p>
                <p>Do / does здесь не нужны: <s>I don't watching</s>.</p>` },
            { r: 'q', h: 'Вопрос', sum: 'Am / is / are встаёт перед подлежащим: Are you listening? What is she doing?',
              html: `<p><b>Are</b> you listening? <b>Is</b> it raining? <b>What are</b> you doing? <b>Why is</b> he laughing?</p>
                <p>Нельзя оставлять порядок как в утверждении: <s>What you are doing?</s></p>` },
            { r: 'be', h: 'Обе части обязательны', sum: 'Без am / is / are нельзя (I working ✗), без -ing тоже нельзя (I am work ✗).',
              html: `<p><s>I reading now</s> → I <b>am</b> reading now.<br><s>She is cook</s> → She is <b>cooking</b>.<br><s>Somebody sing</s> → Somebody <b>is singing</b>.</p>` }
        ],
        examples: [
            { en: "I'm sorry, I can't talk now. I'm driving.", ru: 'Извини, не могу сейчас говорить. Я за рулём.' },
            { en: 'Look! The kids are building a snowman.', ru: 'Смотри! Дети лепят снеговика.' },
            { en: 'What are you reading? — A detective story.', ru: 'Что ты читаешь? — Детектив.' },
            { en: "He isn't working this week, he's on holiday.", ru: 'На этой неделе он не работает, он в отпуске.' },
            { en: 'Why are you smiling?', ru: 'Почему ты улыбаешься?' }
        ],
        mistakes: [
            { bad: 'I reading now.', good: "I'm reading now.", why: 'Нужен am / is / are.' },
            { bad: 'She is siting.', good: 'She is sitting.', why: 'Sit — краткий ударный слог, t удваивается.' },
            { bad: 'Is she work?', good: 'Is she working?', why: 'Нужна форма с -ing.' },
            { bad: 'What you are doing?', good: 'What are you doing?', why: 'В вопросе are перед подлежащим.' }
        ],
        ex: [
            { t: 'choice', r: 'use', q: 'Be quiet! The baby ___.', opts: ['is sleeping', 'sleeps', 'are sleeping'], a: 0, hint: 'Это происходит прямо сейчас.', why: 'Действие в этот момент → is sleeping (baby = it).' },
            { t: 'gap', r: 'form', q: 'Look! It ___ (snow).', a: ['is snowing', "'s snowing"], hint: 'Look! — значит прямо сейчас. Нужны две части.', why: 'It is snowing: is + snow + ing.' },
            { t: 'gap', r: 'ing', q: 'We ___ (swim) in the lake right now.', a: ['are swimming', "'re swimming"], hint: 'Swim — одна гласная + одна согласная.', why: 'We are swimming: m удваивается.' },
            { t: 'choice', r: 'neg', q: "I ___ watching TV, I'm reading.", opts: ["'m not", "don't", "isn't"], a: 0, hint: 'Отрицание в Continuous — через be.', why: 'I\'m not watching: not после am, do здесь не нужен.' },
            { t: 'error', r: 'ing', q: 'She is siting next to the window.', a: [2], fix: 'sitting', hint: 'Проверьте, как пишется форма с -ing.', why: 'Sit → sitting: краткий ударный слог, t удваивается.' },
            { t: 'choice', r: 'q', q: '___ they playing football now?', opts: ['Are', 'Do', 'Is'], a: 0, hint: 'They + Continuous.', why: 'Are they playing…? — are перед подлежащим.' },
            { t: 'error', r: 'be', q: 'Listen! Somebody sing in the street.', a: [2], fix: 'is singing', hint: 'Listen! — значит сейчас. Хватает ли частей у глагола?', why: 'Somebody is singing: нужны is и -ing.' },
            { t: 'transform', r: 'q', task: 'Сделайте вопрос', q: 'He is cooking dinner.', a: ['Is he cooking dinner?'], hint: 'Is встаёт на первое место.', why: 'Is he cooking dinner?' },
            { t: 'order', r: 'q', ru: 'Что ты сейчас делаешь?', a: 'What are you doing now?', hint: 'What + are + you + …', why: 'What are you doing now? — are перед you.' },
            { t: 'translate', r: 'form', ru: 'Я жду автобус.', a: ['I am waiting for the bus', "I'm waiting for the bus", 'I am waiting for a bus', "I'm waiting for a bus"], hint: 'Ждать кого-то — wait for. Действие сейчас.', why: 'I\'m waiting for the bus.' },
            { t: 'gap', r: 'use', q: "Sorry, I can't talk. I ___ (drive).", a: ['am driving', "'m driving"], hint: 'Drive оканчивается на немое -e.', why: 'I am driving: e убираем, + ing.' },
            { t: 'choice', r: 'use', q: 'This week Anna ___ from home.', opts: ['is working', 'working', 'are working'], a: 0, hint: 'Временная ситуация, Anna = she.', why: 'This week — временно → is working.' },
            { t: 'listen', r: 'q', a: 'Why are you laughing?', hint: 'Вопрос со словом why.', why: 'Why + are + you + laughing.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'simple-vs-continuous', level: 'A1',
        title: 'Present Simple или Continuous',
        sub: 'Я работаю (обычно) или я работаю (сейчас)?',
        intro: 'По-русски «я работаю» может значить и «вообще, обычно», и «прямо сейчас». В английском это два разных времени: <b>I work</b> — обычно, регулярно; <b>I\'m working</b> — сейчас или временно. Плюс есть глаголы, которые почти никогда не бывают в Continuous.',
        sections: [
            { r: 'main', h: 'Главное различие', sum: 'Simple — регулярно, обычно, всегда (I work every day). Continuous — сейчас или временно (I\'m working now).',
              html: `<table class="gr-table"><tr><th>Present Simple</th><th>Present Continuous</th></tr>
                <tr><td>I <b>work</b> in a bank. (это моя работа)</td><td>I'<b>m working</b> at home today. (сегодня, временно)</td></tr>
                <tr><td>She <b>plays</b> the piano. (умеет, играет вообще)</td><td>She'<b>s playing</b> the piano. (сейчас)</td></tr>
                <tr><td>It often <b>rains</b> here.</td><td>Look! It'<b>s raining</b>.</td></tr></table>` },
            { r: 'markers', h: 'Слова-подсказки', sum: 'Simple: every day, usually, often, never, on Mondays. Continuous: now, right now, at the moment, Look!, Listen!, today, this week.',
              html: `<p><b>Simple:</b> always, usually, often, sometimes, never, every day, on Mondays, once a week.</p>
                <p><b>Continuous:</b> now, right now, at the moment, today, this week, these days, Look!, Listen!</p>
                <p>Подсказки помогают, но главное — смысл: привычка или «сейчас».</p>` },
            { r: 'state', h: 'Глаголы состояния', sum: 'Know, like, love, want, need, understand, believe, remember, mean, prefer, belong обычно не используются в Continuous: I know (не I\'m knowing).',
              html: `<p>Эти глаголы описывают не действие, а состояние, поэтому даже «прямо сейчас» — Present Simple:</p>
                <p>know, understand, believe, remember, mean · like, love, hate, want, need, prefer · belong, own, seem</p>
                <p>I <b>understand</b> you now (не <s>I'm understanding</s>). I <b>want</b> a coffee (не <s>I'm wanting</s>).</p>` },
            { r: 'think', h: 'Think и have: два значения', sum: 'Think = считать → Simple; think = обдумывать → Continuous. Have = иметь → Simple; have = есть, пить, принимать душ → может быть Continuous.',
              html: `<table class="gr-table"><tr><th>Состояние (Simple)</th><th>Действие (можно Continuous)</th></tr>
                <tr><td>I <b>think</b> it's a good idea. (считаю)</td><td>I'<b>m thinking</b> about it. (обдумываю)</td></tr>
                <tr><td>She <b>has</b> a dog. (у неё есть)</td><td>She'<b>s having</b> lunch. (обедает)</td></tr></table>` },
            { r: 'q', h: 'В вопросах', sum: 'What do you do? = кем ты работаешь. What are you doing? = что ты сейчас делаешь.',
              html: `<p><b>What do you do?</b> — I'm a designer. (профессия)<br><b>What are you doing?</b> — I'm making coffee. (сейчас)</p>
                <p><b>Do you live</b> here? (вообще) / <b>Are you staying</b> at a hotel? (временно)</p>` }
        ],
        examples: [
            { en: "I usually walk to work, but today I'm taking a taxi.", ru: 'Обычно я хожу на работу пешком, но сегодня еду на такси.' },
            { en: 'What do you do? — I teach maths.', ru: 'Кем ты работаешь? — Я преподаю математику.' },
            { en: "Don't call him now, he's having dinner.", ru: 'Не звони ему сейчас, он ужинает.' },
            { en: 'I know what you mean.', ru: 'Я понимаю, что ты имеешь в виду.' },
            { en: "I think you're right, but I'm still thinking about it.", ru: 'Думаю, ты прав, но я ещё обдумываю.' }
        ],
        mistakes: [
            { bad: "I'm knowing him.", good: 'I know him.', why: 'Know — глагол состояния, Continuous не бывает.' },
            { bad: 'Look! It rains.', good: "Look! It's raining.", why: 'Look! — прямо сейчас → Continuous.' },
            { bad: "I'm going to the gym every day.", good: 'I go to the gym every day.', why: 'Every day — регулярно → Simple.' },
            { bad: 'What do you do now?', good: 'What are you doing now?', why: '«Что делаешь сейчас» — Continuous.' }
        ],
        ex: [
            { t: 'choice', r: 'markers', q: 'I usually ___ to work by bus.', opts: ['go', 'am going', 'goes'], a: 0, hint: 'Usually — это привычка или «сейчас»?', why: 'Usually → регулярно → Present Simple: I go.' },
            { t: 'choice', r: 'markers', q: 'Look! The bus ___.', opts: ['is coming', 'comes', 'come'], a: 0, hint: 'Look! — что-то происходит на глазах.', why: 'Look! → прямо сейчас → is coming.' },
            { t: 'choice', r: 'state', q: 'I ___ what you mean.', opts: ['understand', 'am understanding', 'understands'], a: 0, hint: 'Understand — действие или состояние?', why: 'Understand — глагол состояния → Present Simple.' },
            { t: 'gap', r: 'main', q: 'Tom ___ (play) tennis every Saturday.', a: ['plays'], hint: 'Every Saturday — регулярно, Tom = he.', why: 'Регулярно → Present Simple с -s: plays.' },
            { t: 'gap', r: 'main', q: 'Shh! Mum ___ (talk) on the phone.', a: ['is talking', "'s talking"], hint: 'Shh! — она говорит прямо сейчас.', why: 'Сейчас → Present Continuous: is talking.' },
            { t: 'error', r: 'state', q: "I'm wanting a cup of tea.", a: [1], fix: 'want', hint: 'Want бывает в Continuous?', why: 'Want — глагол состояния: I want a cup of tea.' },
            { t: 'choice', r: 'q', q: "What ___? — I'm a teacher.", opts: ['do you do', 'are you doing', 'you do'], a: 0, hint: 'Ответ — профессия.', why: 'What do you do? — вопрос о работе.' },
            { t: 'choice', r: 'think', q: 'I ___ about your idea. Give me a minute.', opts: ["'m thinking", 'think', 'thinks'], a: 0, hint: 'Здесь think — «считаю» или «обдумываю»?', why: 'Обдумываю прямо сейчас → I\'m thinking.' },
            { t: 'error', r: 'think', q: 'She is having a dog and two cats.', a: [1, 2], fix: 'has', hint: 'Have здесь — «иметь» или действие?', why: 'Have = иметь — состояние → She has a dog.' },
            { t: 'translate', r: 'think', ru: 'Он сейчас обедает.', a: ['He is having lunch now', "He's having lunch now", 'He is having lunch', "He's having lunch", 'He is eating lunch now', "He's eating lunch now"], hint: 'Обедать — have lunch, и это действие сейчас.', why: 'He\'s having lunch now: have как действие бывает в Continuous.' },
            { t: 'transform', r: 'main', task: 'Перепишите так, чтобы действие происходило сейчас (добавьте now)', q: 'I read a book.', a: ['I am reading a book now.', "I'm reading a book now.", 'Now I am reading a book.', "Now I'm reading a book."], hint: 'Am + -ing.', why: 'I\'m reading a book now.' },
            { t: 'order', r: 'markers', ru: 'Она никогда не пьёт кофе вечером.', a: 'She never drinks coffee in the evening.', hint: 'Never — привычка, never стоит перед глаголом.', why: 'Never → Present Simple: She never drinks.' },
            { t: 'listen', r: 'main', a: 'He usually walks, but today he is driving.', hint: 'Две части: обычно и сегодня.', why: 'Usually → walks; today → is driving.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'have-got', level: 'A1',
        title: 'Have и have got',
        sub: 'У меня есть…',
        intro: '«У меня есть машина» по-английски — <b>I have a car</b> или <b>I\'ve got a car</b>. Смысл одинаковый, но вопросы и отрицания строятся по-разному. А когда have означает действие (have breakfast), got не добавляют.',
        sections: [
            { r: 'meaning', h: 'Значение', sum: 'Have и have got значат «иметь»: вещи, семья, внешность, болезни. I have a car = I\'ve got a car.',
              html: `<ul><li>Вещи: I <b>have</b> / I'<b>ve got</b> a new phone.</li><li>Семья: She <b>has</b> / She'<b>s got</b> two sisters.</li><li>Внешность: He <b>has</b> / He'<b>s got</b> blue eyes.</li><li>Болезни: I'<b>ve got</b> a headache.</li></ul>
                <p>Have got чаще в британском разговорном, have — везде.</p>` },
            { r: 'forms', h: 'Формы have got', sum: 'I / you / we / they have got (\'ve got); he / she / it has got (\'s got).',
              html: `<table class="gr-table"><tr><th>Кто</th><th>have got</th><th>have</th></tr>
                <tr><td>I / you / we / they</td><td>have got ('ve got)</td><td>have</td></tr>
                <tr><td>he / she / it</td><td>has got ('s got)</td><td>has</td></tr></table>` },
            { r: 'neg-q', h: 'Вопрос и отрицание', sum: 'Have got — без do: I haven\'t got, Have you got…? Have — с do: I don\'t have, Do you have…?',
              html: `<table class="gr-table"><tr><th></th><th>have got</th><th>have</th></tr>
                <tr><td>−</td><td>I <b>haven't got</b> a car.</td><td>I <b>don't have</b> a car.</td></tr>
                <tr><td>?</td><td><b>Have</b> you <b>got</b> a car?</td><td><b>Do</b> you <b>have</b> a car?</td></tr>
                <tr><td>краткий ответ</td><td>Yes, I have. / No, I haven't.</td><td>Yes, I do. / No, I don't.</td></tr></table>` },
            { r: 'mix', h: 'Не смешивайте', sum: 'Либо Do you have…?, либо Have you got…? — но не Do you have got…?',
              html: `<p><s>Do you have got a pen?</s> → <b>Do you have</b> a pen? / <b>Have you got</b> a pen?</p>
                <p><s>She doesn't have got</s> → She <b>doesn't have</b> / She <b>hasn't got</b>.</p>` },
            { r: 'action', h: 'Have как действие', sum: 'Have breakfast, have a shower, have a good time — это действия: только have, без got; можно в Continuous (I\'m having lunch).',
              html: `<p>have breakfast / lunch / dinner, have a coffee, have a shower, have a rest, have a good time, have a party</p>
                <p>We <b>have</b> dinner at seven (не <s>have got dinner</s>). She'<b>s having</b> a shower right now.</p>` },
            { r: 'past', h: 'В прошлом', sum: 'В прошедшем — had; вопрос и отрицание: Did you have…? / I didn\'t have.',
              html: `<p>I <b>had</b> a bike when I was a child. <b>Did</b> you <b>have</b> a pet? We <b>didn't have</b> a car.</p>
                <p>Had got в этом значении не используют.</p>` }
        ],
        examples: [
            { en: "I've got two brothers and a sister.", ru: 'У меня два брата и сестра.' },
            { en: 'Do you have any questions?', ru: 'У вас есть вопросы?' },
            { en: "She hasn't got time today.", ru: 'У неё сегодня нет времени.' },
            { en: "We're having breakfast, can I call you back?", ru: 'Мы завтракаем, могу перезвонить?' },
            { en: "I had a dog when I was a child.", ru: 'В детстве у меня была собака.' }
        ],
        mistakes: [
            { bad: 'Do you have got a pen?', good: 'Have you got a pen? / Do you have a pen?', why: 'Не смешивайте do и got.' },
            { bad: 'She have got a brother.', good: 'She has got a brother.', why: 'С she — has.' },
            { bad: 'I have got breakfast at 8.', good: 'I have breakfast at 8.', why: 'Have как действие — без got.' },
            { bad: 'I haven\'t a car.', good: 'I don\'t have a car. / I haven\'t got a car.', why: 'Форма без do и без got звучит устаревше.' }
        ],
        ex: [
            { t: 'choice', r: 'forms', q: 'She ___ got two brothers.', opts: ['has', 'have', 'is'], a: 0, hint: 'She — he / she / it.', why: 'She has got.' },
            { t: 'choice', r: 'neg-q', q: '___ you got a pen?', opts: ['Have', 'Do', 'Are'], a: 0, hint: 'В вопросе есть got.', why: 'Have you got…? — с got do не нужен.' },
            { t: 'choice', r: 'neg-q', q: '___ you have a car?', opts: ['Do', 'Have', 'Are'], a: 0, hint: 'Got нет — какой вспомогательный нужен?', why: 'Do you have…? — have без got ведёт себя как обычный глагол.' },
            { t: 'gap', r: 'neg-q', q: 'I ___ (not / have got) time today.', a: ["haven't got", 'have not got'], hint: 'Отрицание у have got — без do.', why: 'I haven\'t got time.' },
            { t: 'error', r: 'mix', q: 'Do you have got any brothers?', a: [0, 3], fix: 'Do you have…? или Have you got…?', hint: 'Сколько вспомогательных в вопросе?', why: 'Либо do + have, либо have + got: Do you have any brothers? / Have you got any brothers?' },
            { t: 'gap', r: 'forms', q: 'My sister ___ (have) long hair.', a: ['has', 'has got'], hint: 'Sister = she.', why: 'She has (has got) long hair.' },
            { t: 'translate', r: 'meaning', ru: 'У меня есть собака.', a: ['I have a dog', 'I have got a dog', "I've got a dog"], hint: '«У меня есть» = I have.', why: 'I have a dog / I\'ve got a dog.' },
            { t: 'transform', r: 'neg-q', task: 'Сделайте отрицание (с do)', q: 'He has a laptop.', a: ["He doesn't have a laptop.", 'He does not have a laptop.'], hint: 'He → does. После doesn\'t — начальная форма.', why: 'He doesn\'t have a laptop: has → have.' },
            { t: 'transform', r: 'neg-q', task: 'Сделайте вопрос (с got)', q: 'They have got a garden.', a: ['Have they got a garden?'], hint: 'Have встаёт перед подлежащим.', why: 'Have they got a garden?' },
            { t: 'error', r: 'action', q: 'We have got dinner at seven.', a: [2], fix: '(лишнее слово — убрать got)', hint: 'Ужинать — это владение или действие?', why: 'Have dinner — действие, без got: We have dinner at seven.' },
            { t: 'choice', r: 'action', q: "Sorry, she can't come to the phone. She ___ a shower.", opts: ["'s having", 'has got', 'have'], a: 0, hint: 'Принимать душ — действие прямо сейчас.', why: 'Have a shower — действие → She\'s having a shower.' },
            { t: 'choice', r: 'past', q: 'When I was a child, I ___ a bike.', opts: ['had', 'have got', 'had got'], a: 0, hint: 'Это в прошлом.', why: 'В прошедшем — had.' },
            { t: 'order', r: 'neg-q', ru: 'У тебя есть братья или сёстры?', a: 'Have you got any brothers or sisters?', hint: 'Have + you + got…', why: 'Have you got any brothers or sisters?' },
            { t: 'listen', r: 'meaning', a: "I've got a headache.", hint: 'Болезнь — тоже «у меня есть».', why: 'I\'ve got a headache = I have a headache.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'was-were', level: 'A1',
        title: 'Was / were',
        sub: 'Я был дома, они были заняты',
        intro: 'Was и were — прошедшее время глагола <b>to be</b>. Они нужны там же, где am / is / are, только в прошлом: «Я был дома», «Было холодно», «Где вы были?». Глагол did с ними не нужен.',
        sections: [
            { r: 'forms', h: 'Две формы', sum: 'I / he / she / it и единственное число → was; you / we / they и множественное число → were.',
              html: `<table class="gr-table"><tr><th>Сейчас</th><th>В прошлом</th></tr>
                <tr><td>I am / he, she, it is</td><td><b>was</b></td></tr>
                <tr><td>you / we / they are</td><td><b>were</b></td></tr></table>
                <p>I <b>was</b> at home. The weather <b>was</b> nice. My friends <b>were</b> late.</p>` },
            { r: 'neg', h: 'Отрицание', sum: 'Was not = wasn\'t, were not = weren\'t: I wasn\'t ready, they weren\'t there.',
              html: `<p>It <b>wasn't</b> easy. We <b>weren't</b> at home. Not ставится сразу после was / were.</p>` },
            { r: 'q', h: 'Вопрос', sum: 'Was / were встаёт перед подлежащим: Were you at home? Where was she?',
              html: `<p><b>Were</b> you tired? <b>Was</b> the film good? <b>Where were</b> you yesterday? <b>Why was</b> he angry?</p>` },
            { r: 'short', h: 'Краткие ответы', sum: 'Yes, I was / No, I wasn\'t; Yes, they were / No, they weren\'t.',
              html: `<p>Was it expensive? — Yes, it <b>was</b>. / No, it <b>wasn't</b>.<br>Were they at school? — Yes, they <b>were</b>. / No, they <b>weren't</b>.</p>` },
            { r: 'did', h: 'Без did', sum: 'С was / were did не используется: Were you tired? (не Did you be / Did you were).',
              html: `<p>Did нужен обычным глаголам (Did you go?). У be своё прошедшее время, и вопрос строится перестановкой: <s>Did you were at home?</s> → <b>Were</b> you at home?</p>` },
            { r: 'special', h: 'I was born, there was / were', sum: '«Я родился» = I was born (не I born). «Там был / были» = there was / there were.',
              html: `<p>I <b>was born</b> in 1998. Where <b>were</b> you <b>born</b>?</p>
                <p><b>There was</b> a problem. <b>There were</b> a lot of people.</p>` }
        ],
        examples: [
            { en: 'I was at home all day yesterday.', ru: 'Вчера я весь день был дома.' },
            { en: "The museum was closed, so we weren't able to go in.", ru: 'Музей был закрыт, поэтому мы не смогли зайти.' },
            { en: 'Were you nervous before the exam?', ru: 'Ты нервничал перед экзаменом?' },
            { en: 'She was born in Kaliningrad.', ru: 'Она родилась в Калининграде.' },
            { en: 'There were five people in the room.', ru: 'В комнате было пять человек.' }
        ],
        mistakes: [
            { bad: 'I born in 1998.', good: 'I was born in 1998.', why: '«Родиться» — was / were born.' },
            { bad: 'Did you were at home?', good: 'Were you at home?', why: 'С was / were did не нужен.' },
            { bad: 'They was late.', good: 'They were late.', why: 'They → were.' },
            { bad: 'We wasn\'t ready.', good: 'We weren\'t ready.', why: 'We → were → weren\'t.' }
        ],
        ex: [
            { t: 'choice', r: 'forms', q: 'I ___ tired yesterday.', opts: ['was', 'were', 'am'], a: 0, hint: 'I + прошедшее время.', why: 'I → was.' },
            { t: 'choice', r: 'forms', q: 'My parents ___ in Sochi last week.', opts: ['were', 'was', 'are'], a: 0, hint: 'Родители = they, и это прошлое.', why: 'They → were.' },
            { t: 'gap', r: 'neg', q: 'The film ___ (be, отрицание) very good.', a: ["wasn't", 'was not'], hint: 'Film = it.', why: 'It was not / wasn\'t.' },
            { t: 'choice', r: 'q', q: '___ you at the party on Saturday?', opts: ['Were', 'Was', 'Did'], a: 0, hint: 'You + be в прошлом.', why: 'Were you…? — с be did не нужен.' },
            { t: 'error', r: 'did', q: 'Did you were at home last night?', a: [0, 2], fix: 'Were you at home last night?', hint: 'Нужен ли did вместе с be?', why: 'Did с was / were не используется: Were you at home last night?' },
            { t: 'translate', r: 'special', ru: 'Я родился в Омске.', a: ['I was born in Omsk'], hint: '«Родиться» по-английски — be born.', why: 'I was born in Omsk.' },
            { t: 'choice', r: 'short', q: 'Was it cold? — Yes, it ___.', opts: ['was', 'did', 'were'], a: 0, hint: 'Краткий ответ повторяет глагол из вопроса.', why: 'Was it…? — Yes, it was.' },
            { t: 'transform', r: 'forms', task: 'Поставьте в прошедшее время', q: 'We are at work.', a: ['We were at work.'], hint: 'Are → ?', why: 'Are → were.' },
            { t: 'error', r: 'forms', q: 'They was very happy.', a: [1], fix: 'were', hint: 'They — единственное или множественное?', why: 'They → were.' },
            { t: 'order', r: 'q', ru: 'Где ты был вчера?', a: 'Where were you yesterday?', hint: 'Where + were + you…', why: 'Where were you yesterday?' },
            { t: 'gap', r: 'special', q: 'There ___ (be) a lot of people in the park.', a: ['were'], hint: 'A lot of people — много.', why: 'Множественное число → there were.' },
            { t: 'transform', r: 'q', task: 'Сделайте вопрос', q: 'She was at school.', a: ['Was she at school?'], hint: 'Was встаёт первым.', why: 'Was she at school?' },
            { t: 'listen', r: 'q', a: 'Why were you late?', hint: 'Вопрос со словом why.', why: 'Why + were + you + late.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'past-continuous', level: 'A2',
        title: 'Past Continuous и Past Simple',
        sub: 'Я шёл домой, когда начался дождь',
        intro: 'Past Continuous (<b>was / were + -ing</b>) — действие, которое было <b>в процессе</b> в какой-то момент прошлого. Часто оно служит фоном, а Past Simple — коротким событием, которое его прервало: <i>I was walking home when it started to rain.</i>',
        sections: [
            { r: 'form', h: 'Форма', sum: 'Was / were + глагол с -ing: I was reading, they were playing.',
              html: `<table class="gr-table"><tr><th>Кто</th><th>Форма</th></tr>
                <tr><td>I / he / she / it</td><td>was working</td></tr>
                <tr><td>you / we / they</td><td>were working</td></tr></table>
                <p>Как и в Present Continuous, нужны обе части: <s>I was walk</s> → I was walk<b>ing</b>.</p>` },
            { r: 'use', h: 'Процесс в момент прошлого', sum: 'Действие шло в определённый момент прошлого: At 8 pm I was having dinner. This time yesterday I was flying.',
              html: `<p>At eight o'clock yesterday I <b>was having</b> dinner. (начал раньше, закончил позже)<br>This time last year we <b>were living</b> in Kazan.</p>` },
            { r: 'vs', h: 'Фон и событие', sum: 'Длинное фоновое действие — Past Continuous, короткое событие, которое его прервало, — Past Simple.',
              html: `<p>I <b>was walking</b> home when it <b>started</b> to rain.<br>She <b>was cooking</b> when the phone <b>rang</b>.</p>
                <p>По-русски часто помогает вид глагола: «шёл, готовила» (процесс) → Continuous; «начался, зазвонил» (событие) → Simple.</p>` },
            { r: 'when-while', h: 'When и while', sum: 'While + длинное действие (Continuous); when — чаще с коротким событием (Simple).',
              html: `<p><b>While</b> I was cooking, the lights went out.<br>The lights went out <b>when</b> I was cooking.</p>
                <p>During — предлог, после него существительное, а не предложение: <b>during</b> the film.</p>` },
            { r: 'seq', h: 'Цепочка или параллель', sum: 'Действия одно за другим — Past Simple (I got up, had a shower and left). Два процесса одновременно — Past Continuous (I was reading while he was watching TV).',
              html: `<p>Одно за другим: She <b>got</b> up, <b>had</b> breakfast and <b>left</b>.<br>Одновременно: I <b>was reading</b> while he <b>was watching</b> TV.</p>` },
            { r: 'neg-q', h: 'Отрицание и вопрос', sum: 'Wasn\'t / weren\'t + -ing; Was / Were + подлежащее + -ing: What were you doing?',
              html: `<p>I <b>wasn't listening</b>. They <b>weren't working</b>.<br><b>Were</b> you <b>sleeping</b>? <b>What were</b> you <b>doing</b> at 7?</p>` },
            { r: 'state', h: 'Глаголы состояния', sum: 'Know, want, like, understand и т. п. не используются в Continuous: I knew (не I was knowing).',
              html: `<p><s>I was knowing the answer</s> → I <b>knew</b> the answer. <s>She was wanting</s> → She <b>wanted</b>.</p>` }
        ],
        examples: [
            { en: 'I was driving to work when I saw the accident.', ru: 'Я ехал на работу, когда увидел аварию.' },
            { en: 'What were you doing at midnight?', ru: 'Что ты делал в полночь?' },
            { en: 'While we were having lunch, it started to snow.', ru: 'Пока мы обедали, пошёл снег.' },
            { en: "Sorry, I wasn't listening. Can you repeat that?", ru: 'Извини, я не слушал. Повтори, пожалуйста.' },
            { en: 'He came home, had a shower and went to bed.', ru: 'Он пришёл домой, принял душ и лёг спать.' }
        ],
        mistakes: [
            { bad: 'When the phone rang, I cooked.', good: 'When the phone rang, I was cooking.', why: 'Готовка шла в момент звонка → Continuous.' },
            { bad: 'I was walk home.', good: 'I was walking home.', why: 'Нужна форма с -ing.' },
            { bad: 'While I cooked, he called.', good: 'While I was cooking, he called.', why: 'После while — длинное действие в Continuous.' },
            { bad: 'I was knowing the answer.', good: 'I knew the answer.', why: 'Know — глагол состояния.' }
        ],
        ex: [
            { t: 'choice', r: 'use', q: "At 9 o'clock last night I ___ TV.", opts: ['was watching', 'watched', 'am watching'], a: 0, hint: 'Что происходило в тот момент?', why: 'Процесс в момент прошлого → was watching.' },
            { t: 'gap', r: 'vs', q: 'They ___ (play) football when it started to rain.', a: ['were playing'], hint: 'Игра — фон, дождь — событие.', why: 'Фоновое действие → They were playing.' },
            { t: 'choice', r: 'vs', q: 'I was having a shower when the phone ___.', opts: ['rang', 'was ringing', 'rings'], a: 0, hint: 'Звонок — короткое событие.', why: 'Короткое событие, прервавшее процесс → Past Simple: rang.' },
            { t: 'choice', r: 'when-while', q: '___ I was cooking, the lights went out.', opts: ['While', 'During', 'For'], a: 0, hint: 'Дальше идёт целое предложение с длинным действием.', why: 'While + длинное действие; during — только с существительным.' },
            { t: 'error', r: 'form', q: 'I was walk home when I saw her.', a: [2], fix: 'walking', hint: 'Хватает ли у глагола обеих частей?', why: 'Was + walking.' },
            { t: 'choice', r: 'neg-q', q: 'What ___ you doing at 7 pm yesterday?', opts: ['were', 'did', 'was'], a: 0, hint: 'You + -ing в прошлом.', why: 'What were you doing…?' },
            { t: 'transform', r: 'neg-q', task: 'Сделайте отрицание', q: 'She was sleeping.', a: ["She wasn't sleeping.", 'She was not sleeping.'], hint: 'Not после was.', why: 'She wasn\'t sleeping.' },
            { t: 'error', r: 'state', q: 'I was knowing the answer.', a: [1, 2], fix: 'knew', hint: 'Know бывает в Continuous?', why: 'Know — глагол состояния: I knew the answer.' },
            { t: 'choice', r: 'seq', q: 'She got up, ___ breakfast and left.', opts: ['had', 'was having', 'has'], a: 0, hint: 'Действия идут одно за другим.', why: 'Цепочка событий → Past Simple: had.' },
            { t: 'translate', r: 'vs', ru: 'Когда я пришёл, они ужинали.', a: ['When I came, they were having dinner', 'When I arrived, they were having dinner', 'When I came home, they were having dinner', 'When I got home, they were having dinner', 'They were having dinner when I came', 'They were having dinner when I arrived', 'When I came, they were eating dinner', 'When I arrived, they were eating dinner'], hint: '«Пришёл» — событие, «ужинали» — процесс.', why: 'When I came, they were having dinner.' },
            { t: 'order', r: 'seq', ru: 'Пока я читал, он смотрел телевизор.', a: 'While I was reading, he was watching TV.', hint: 'Два процесса одновременно. Начните с while.', why: 'While I was reading, he was watching TV.' },
            { t: 'gap', r: 'vs', q: 'It ___ (snow) when we left the house.', a: ['was snowing'], hint: 'Снег уже шёл, когда мы вышли.', why: 'Фон → It was snowing.' },
            { t: 'listen', r: 'vs', a: 'What were you doing when I called?', hint: 'Процесс и событие в одном вопросе.', why: 'were doing — процесс, called — событие.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'used-to', level: 'A2',
        title: 'Used to',
        sub: 'Раньше я…, а теперь нет',
        intro: '<b>Used to</b> + глагол — то, что было <b>раньше</b> регулярно или долго, но <b>теперь</b> уже не так: <i>I used to play football</i> (раньше играл, сейчас нет). По-русски обычно «раньше…».',
        sections: [
            { r: 'meaning', h: 'Значение', sum: 'Used to + глагол — раньше было (регулярно или долго), а теперь нет: I used to smoke.',
              html: `<p>I <b>used to</b> smoke. (раньше курил, сейчас нет)<br>We <b>used to</b> live in Tula. (жили, теперь живём в другом месте)</p>` },
            { r: 'form', h: 'Форма', sum: 'Used to + начальная форма глагола, одинаково для всех лиц: I / she / they used to live.',
              html: `<p>I / you / he / she / we / they <b>used to</b> + глагол: She <b>used to work</b> here.</p>
                <p>Пишется с -d: <s>I use to</s> → I <b>used</b> to.</p>` },
            { r: 'neg-q', h: 'Отрицание и вопрос', sum: 'Didn\'t use to, Did you use to…? — после did пишется use, без -d.',
              html: `<p>I <b>didn't use to</b> like vegetables. <b>Did</b> you <b>use to</b> play the piano?</p>
                <p>После did глагол в начальной форме, поэтому <b>use</b>: <s>Did you used to</s>.</p>` },
            { r: 'vs-past', h: 'Не для одного раза', sum: 'Used to — про повторявшееся или длительное. Для одного события — Past Simple: I went to Paris in 2019.',
              html: `<p>Одно событие: I <b>went</b> to Italy in 2018 (не <s>used to go</s>).<br>Привычка в прошлом: I <b>used to go</b> to Italy every summer.</p>` },
            { r: 'states', h: 'Состояния', sum: 'Used to подходит и для состояний: I used to have long hair. There used to be a cinema here.',
              html: `<p>I <b>used to have</b> long hair. He <b>used to be</b> shy. <b>There used to be</b> a park here.</p>` },
            { r: 'present', h: 'А сейчас — usually', sum: 'Для привычек в настоящем — usually + Present Simple, а не use to: I usually get up at 7.',
              html: `<p><s>I use to get up at seven</s> → I <b>usually get up</b> at seven.</p>` },
            { r: 'be-used', h: 'Не путать с be used to', sum: 'Be used to + -ing = «привык к»: I\'m used to getting up early. Это другое выражение.',
              html: `<p>I <b>used to</b> get up early. (раньше вставал рано)<br>I'<b>m used to getting up</b> early. (привык вставать рано)</p>` }
        ],
        examples: [
            { en: 'I used to hate coffee, but now I love it.', ru: 'Раньше я терпеть не мог кофе, а теперь обожаю.' },
            { en: 'There used to be a bakery on this corner.', ru: 'Раньше на этом углу была пекарня.' },
            { en: 'Did you use to have a pet?', ru: 'У тебя раньше было домашнее животное?' },
            { en: "We didn't use to travel much.", ru: 'Раньше мы мало путешествовали.' },
            { en: 'My grandpa used to tell me stories every night.', ru: 'Дедушка раньше рассказывал мне истории каждый вечер.' }
        ],
        mistakes: [
            { bad: 'I use to play tennis (раньше).', good: 'I used to play tennis.', why: 'О прошлом — used с -d.' },
            { bad: 'Did you used to…?', good: 'Did you use to…?', why: 'После did — use без -d.' },
            { bad: 'I used to go to Paris last year.', good: 'I went to Paris last year.', why: 'Один раз — Past Simple.' },
            { bad: 'I use to get up at 7 (сейчас).', good: 'I usually get up at 7.', why: 'О настоящем — usually.' }
        ],
        ex: [
            { t: 'choice', r: 'meaning', q: 'I ___ live in a small village, but now I live in Moscow.', opts: ['used to', 'use to', 'was used to'], a: 0, hint: 'Раньше — да, сейчас — нет.', why: 'Used to + live — раньше жил.' },
            { t: 'choice', r: 'neg-q', q: 'Did you ___ play the piano?', opts: ['use to', 'used to', 'using to'], a: 0, hint: 'Что стоит после did?', why: 'После did — use to (без -d).' },
            { t: 'gap', r: 'neg-q', q: 'She ___ (not / use to) like coffee, but now she drinks it every day.', a: ["didn't use to", 'did not use to'], hint: 'Отрицание через did.', why: 'She didn\'t use to like coffee.' },
            { t: 'error', r: 'form', q: 'We use to go fishing when I was a child.', a: [1], fix: 'used', hint: 'Это про прошлое.', why: 'О прошлом — used to: We used to go fishing.' },
            { t: 'choice', r: 'states', q: 'There ___ a cinema here, but they closed it.', opts: ['used to be', 'use to be', 'used to being'], a: 0, hint: 'Раньше был, теперь нет.', why: 'There used to be + существительное.' },
            { t: 'choice', r: 'vs-past', q: 'I ___ to Italy in 2018.', opts: ['went', 'used to go', 'use to go'], a: 0, hint: 'Это было один раз.', why: 'Одно событие → Past Simple: went.' },
            { t: 'error', r: 'neg-q', q: 'Did he used to work here?', a: [2], fix: 'use', hint: 'Какая форма после did?', why: 'Did he use to work here?' },
            { t: 'transform', r: 'form', task: 'Перепишите с used to', q: 'He wore glasses (but not now).', a: ['He used to wear glasses.'], hint: 'Used to + начальная форма.', why: 'He used to wear glasses: wore → wear.' },
            { t: 'translate', r: 'states', ru: 'Раньше у меня были длинные волосы.', a: ['I used to have long hair'], hint: '«Раньше… а теперь нет».', why: 'I used to have long hair.' },
            { t: 'choice', r: 'present', q: 'I ___ get up at seven these days.', opts: ['usually', 'use to', 'used to'], a: 0, hint: 'These days — это про сейчас.', why: 'Привычка в настоящем → usually + Present Simple.' },
            { t: 'order', r: 'meaning', ru: 'Раньше мы жили рядом с морем.', a: 'We used to live near the sea.', hint: 'We + used to + глагол…', why: 'We used to live near the sea.' },
            { t: 'transform', r: 'neg-q', task: 'Сделайте вопрос', q: 'She used to work in a bank.', a: ['Did she use to work in a bank?'], hint: 'Did + she + use to…', why: 'Did she use to work in a bank?' },
            { t: 'choice', r: 'be-used', q: "Don't worry, I'm used to ___ early.", opts: ['getting up', 'get up', 'got up'], a: 0, hint: 'Be used to = «привык к», после него -ing.', why: 'I\'m used to getting up early.' },
            { t: 'listen', r: 'states', a: 'I used to be afraid of dogs.', hint: 'Раньше боялся, теперь нет.', why: 'Used to be — состояние в прошлом.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'pp-how-long', level: 'A2',
        title: 'How long, for, since, ago',
        sub: 'Живу здесь пять лет, знаю его с детства',
        intro: '«Я живу здесь пять лет», «Мы знакомы со школы» — по-русски это настоящее время, а по-английски <b>Present Perfect</b>: действие началось в прошлом и продолжается до сих пор. Плюс три маленьких слова, которые легко перепутать: <b>for</b>, <b>since</b> и <b>ago</b>.',
        sections: [
            { r: 'ru', h: 'Русское «живу … лет»', sum: 'Началось в прошлом и длится до сих пор → Present Perfect: I\'ve lived here for five years (не I live here for…).',
              html: `<table class="gr-table"><tr><th>По-русски</th><th>По-английски</th></tr>
                <tr><td>Я живу здесь пять лет.</td><td>I'<b>ve lived</b> here for five years.</td></tr>
                <tr><td>Я знаю его с детства.</td><td>I'<b>ve known</b> him since childhood.</td></tr>
                <tr><td>Они женаты десять лет.</td><td>They'<b>ve been</b> married for ten years.</td></tr></table>
                <p><s>I live here for five years</s> — частая ошибка: Present Simple не умеет «тянуть» действие из прошлого.</p>` },
            { r: 'how-long', h: 'How long…?', sum: 'Вопрос «сколько времени уже?» — How long have you + V3…? : How long have you lived here?',
              html: `<p><b>How long have</b> you <b>lived</b> here? — For three years.<br><b>How long has</b> she <b>been</b> ill? — Since Monday.</p>
                <p><s>How long do you live here?</s> — так не говорят.</p>` },
            { r: 'for', h: 'For — в течение', sum: 'For + период времени: for two hours, for a week, for ten years, for a long time, for ages.',
              html: `<p>for five minutes · for two days · for a month · for years · for a long time</p>
                <p>«Уже два часа» = <b>for</b> two hours, а не <s>since two hours</s>.</p>` },
            { r: 'since', h: 'Since — с тех пор как', sum: 'Since + момент начала: since Monday, since 2020, since 8 o\'clock, since I was a child.',
              html: `<p>since 9 o'clock · since Monday · since May · since 2015 · since my birthday · since I was ten</p>` },
            { r: 'ago', h: 'Ago — назад', sum: 'Ago = «тому назад», ставится после периода и идёт с Past Simple: I met her two years ago.',
              html: `<p>I <b>met</b> her two years <b>ago</b>. (не <s>before two years</s>, не <s>have met … ago</s>)</p>
                <p>Сравните: I met her two years ago = I've known her <b>for</b> two years.</p>` },
            { r: 'continuous', h: 'Have been doing', sum: 'С действиями (wait, work, learn, rain) часто Present Perfect Continuous: I\'ve been waiting for an hour. С состояниями (know, be, have) — только have known / have been.',
              html: `<p>Действие, которое длится: I'<b>ve been waiting</b> for an hour. It'<b>s been raining</b> since morning. She'<b>s been learning</b> Spanish for a year.</p>
                <p>Состояние: I'<b>ve known</b> her for years (не <s>have been knowing</s>).</p>` }
        ],
        examples: [
            { en: "I've lived in Samara since 2016.", ru: 'Я живу в Самаре с 2016 года.' },
            { en: 'How long have you known each other?', ru: 'Сколько вы уже знакомы?' },
            { en: "We've been waiting for the bus for twenty minutes.", ru: 'Мы ждём автобус уже двадцать минут.' },
            { en: 'I started this job three months ago.', ru: 'Я начал работать здесь три месяца назад.' },
            { en: "She hasn't called me since Friday.", ru: 'Она не звонила мне с пятницы.' }
        ],
        mistakes: [
            { bad: 'I live here for five years.', good: "I've lived here for five years.", why: 'Длится до сих пор — Present Perfect.' },
            { bad: "I've been here since two hours.", good: "I've been here for two hours.", why: 'Период — for, точка начала — since.' },
            { bad: 'I met her before two years.', good: 'I met her two years ago.', why: '«Назад» = ago после периода.' },
            { bad: 'How long do you work here?', good: 'How long have you worked here?', why: 'How long + Present Perfect.' }
        ],
        ex: [
            { t: 'choice', r: 'for', q: 'I have lived in this flat ___ six years.', opts: ['for', 'since', 'ago'], a: 0, hint: 'Six years — это период или точка начала?', why: 'Период → for.' },
            { t: 'choice', r: 'since', q: 'She has worked here ___ 2019.', opts: ['since', 'for', 'ago'], a: 0, hint: '2019 — момент, с которого всё началось.', why: 'Точка начала → since.' },
            { t: 'choice', r: 'ago', q: 'We met five years ___.', opts: ['ago', 'for', 'since'], a: 0, hint: 'Met — Past Simple, «пять лет назад».', why: '«Назад» → ago.' },
            { t: 'gap', r: 'how-long', q: 'How long ___ (you / know) her?', a: ['have you known'], hint: 'How long + have + you + V3.', why: 'How long have you known her? — know → known.' },
            { t: 'error', r: 'ru', q: 'I know him since we were at school.', a: [1], fix: "have known ('ve known)", hint: 'Знаю с тех пор и до сих пор — какое время?', why: 'I have known him since we were at school.' },
            { t: 'choice', r: 'for', q: 'They have been married ___ a long time.', opts: ['for', 'since', 'ago'], a: 0, hint: 'A long time — период.', why: 'For a long time.' },
            { t: 'translate', r: 'continuous', ru: 'Я жду тебя уже час.', a: ["I've been waiting for you for an hour", 'I have been waiting for you for an hour', "I've been waiting for an hour", 'I have been waiting for an hour', 'I have waited for you for an hour', "I've waited for you for an hour"], hint: 'Ждать кого-то — wait for. Ожидание длится до сих пор.', why: 'I\'ve been waiting for you for an hour.' },
            { t: 'error', r: 'for', q: "I've been here since two hours.", a: [3], fix: 'for', hint: 'Two hours — период или момент?', why: 'Период → for two hours.' },
            { t: 'transform', r: 'ago', task: 'Перепишите с know и for', q: 'I met her three years ago.', a: ['I have known her for three years.', "I've known her for three years."], hint: 'Познакомились три года назад = знаю три года.', why: 'I\'ve known her for three years.' },
            { t: 'choice', r: 'how-long', q: 'How long ___ here?', opts: ['have you been', 'are you', 'do you be'], a: 0, hint: 'Вопрос о том, сколько уже длится.', why: 'How long have you been here?' },
            { t: 'order', r: 'continuous', ru: 'Я учу английский с прошлого лета.', a: 'I have been learning English since last summer.', hint: 'Учу до сих пор — have been + -ing, затем since.', why: 'I have been learning English since last summer.' },
            { t: 'gap', r: 'continuous', q: 'It ___ (rain) since the morning.', a: ['has been raining', "'s been raining", 'has rained'], hint: 'Дождь идёт с утра и до сих пор.', why: 'It has been raining since the morning.' },
            { t: 'error', r: 'ago', q: 'I bought this car before two years.', a: [4], fix: 'two years ago', hint: 'Как по-английски «два года назад»?', why: 'I bought this car two years ago.' },
            { t: 'listen', r: 'since', a: "We've known each other since childhood.", hint: 'Знакомы с детства.', why: 'Have known + since + момент начала.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'pp-vs-past', level: 'A2',
        title: 'Present Perfect или Past Simple',
        sub: 'Я потерял ключи / я потерял их вчера',
        intro: 'Оба времени по-русски переводятся прошедшим: «я потерял», «я видел». Главный вопрос: <b>важен ли момент в прошлом?</b> Если он назван или понятен — Past Simple. Если важен результат сейчас или опыт без даты — Present Perfect.',
        sections: [
            { r: 'main', h: 'Главное различие', sum: 'Present Perfect — связь с настоящим, время не названо. Past Simple — законченное прошлое, понятно когда.',
              html: `<table class="gr-table"><tr><th>Present Perfect</th><th>Past Simple</th></tr>
                <tr><td>I'<b>ve lost</b> my keys. (их нет сейчас)</td><td>I <b>lost</b> my keys yesterday. (вчера)</td></tr>
                <tr><td>She'<b>s been</b> to Japan. (опыт)</td><td>She <b>went</b> to Japan in 2019.</td></tr>
                <tr><td>Have you <b>finished</b>?</td><td>When <b>did</b> you <b>finish</b>?</td></tr></table>` },
            { r: 'time', h: 'Точное время — Past Simple', sum: 'Yesterday, last…, …ago, in 2010, when I was…, вопрос When / What time…? — только Past Simple.',
              html: `<p>I <b>saw</b> him yesterday / last week / two days ago / in May.<br><b>When did</b> you arrive? (не <s>When have you arrived?</s>)</p>` },
            { r: 'finished', h: 'Период закончился или ещё идёт', sum: 'Закончившийся период (yesterday, last year) — Past Simple; незакончившийся (today, this week, this year) — можно Present Perfect.',
              html: `<p>I'<b>ve had</b> three coffees <b>today</b>. (день ещё идёт)<br>I <b>had</b> three coffees <b>yesterday</b>. (день закончился)</p>
                <p>Yet, already, just, ever, never — чаще с Present Perfect: I haven't had lunch <b>yet</b>.</p>` },
            { r: 'story', h: 'Новость, а потом детали', sum: 'Сначала новость — Present Perfect, потом подробности (где, когда, как) — Past Simple.',
              html: `<p>I'<b>ve lost</b> my wallet! — Oh no! Where <b>did</b> you <b>lose</b> it? — I <b>left</b> it on the bus.</p>` },
            { r: 'alive', h: 'Опыт в жизни', sum: 'Опыт без даты — Present Perfect (Have you ever…? I\'ve never…). О людях, которых уже нет, и закрытых периодах — Past Simple.',
              html: `<p>Have you <b>ever been</b> to Baikal? I'<b>ve never tried</b> sushi.<br>Pushkin <b>wrote</b> many poems. (не <s>has written</s> — его период жизни закончился)</p>` },
            { r: 'been-gone', h: 'Been или gone', sum: 'Has been to — был и вернулся. Has gone to — уехал и ещё там.',
              html: `<p>She'<b>s been</b> to Paris. (бывала, сейчас дома)<br>She'<b>s gone</b> to Paris. (уехала, сейчас там)</p>` }
        ],
        examples: [
            { en: "I've already seen this film. I saw it last month.", ru: 'Я уже видел этот фильм. Смотрел в прошлом месяце.' },
            { en: 'Have you ever been to Georgia? — Yes, I went there in 2021.', ru: 'Ты был в Грузии? — Да, ездил в 2021-м.' },
            { en: "Where's Max? — He's gone to the gym.", ru: 'Где Макс? — Ушёл в спортзал.' },
            { en: "I've drunk two litres of water today.", ru: 'Сегодня я выпил два литра воды.' },
            { en: 'When did you start your new job?', ru: 'Когда ты начал работать на новом месте?' }
        ],
        mistakes: [
            { bad: "I've seen him yesterday.", good: 'I saw him yesterday.', why: 'Yesterday → Past Simple.' },
            { bad: 'When have you arrived?', good: 'When did you arrive?', why: 'When → Past Simple.' },
            { bad: 'Tolstoy has written many books.', good: 'Tolstoy wrote many books.', why: 'Жизнь автора закончилась → Past Simple.' },
            { bad: 'Have you been to the cinema last night?', good: 'Did you go to the cinema last night?', why: 'Last night → Past Simple.' }
        ],
        ex: [
            { t: 'choice', r: 'main', q: "Oh no! I ___ my wallet! (кошелька сейчас нет)", opts: ['have lost', 'did lose', 'had lost'], a: 0, hint: 'Важен результат сейчас, время не названо.', why: 'Результат в настоящем → have lost.' },
            { t: 'choice', r: 'time', q: 'We ___ to Spain last summer.', opts: ['went', 'have gone', 'have been'], a: 0, hint: 'Last summer — время названо.', why: 'Last summer → Past Simple: went.' },
            { t: 'choice', r: 'time', q: 'When ___ you start learning English?', opts: ['did', 'have', 'do'], a: 0, hint: 'Вопрос с when.', why: 'When → Past Simple: When did you start…?' },
            { t: 'choice', r: 'alive', q: '___ you ever tried Georgian food?', opts: ['Have', 'Has', 'Were'], a: 0, hint: 'Опыт в жизни, ever, you.', why: 'Have you ever tried…? — опыт → Present Perfect.' },
            { t: 'error', r: 'time', q: 'I have seen this film two days ago.', a: [1, 2], fix: 'saw', hint: 'Two days ago — какое время?', why: 'С ago — Past Simple: I saw this film two days ago.' },
            { t: 'choice', r: 'finished', q: 'I ___ three cups of coffee today.', opts: ["'ve had", 'has had', 'having'], a: 0, hint: 'Today ещё не закончился. I → have.', why: 'Незакончившийся период → I\'ve had.' },
            { t: 'choice', r: 'alive', q: 'Shakespeare ___ many plays.', opts: ['wrote', 'has written', 'have written'], a: 0, hint: 'Шекспир жил давно.', why: 'Период жизни закончен → Past Simple: wrote.' },
            { t: 'choice', r: 'been-gone', q: "Where is Kate? — She ___ to the shop. She'll be back soon.", opts: ['has gone', 'has been', 'is been'], a: 0, hint: 'Кейт сейчас в магазине.', why: 'Ушла и ещё там → has gone.' },
            { t: 'gap', r: 'alive', q: 'I ___ (never / be) to Africa.', a: ['have never been', "'ve never been"], hint: 'Опыт в жизни, never — между have и V3.', why: 'I have never been to Africa.' },
            { t: 'transform', r: 'time', task: 'Перепишите, добавив yesterday', q: "I've finished the report.", a: ['I finished the report yesterday.', 'Yesterday I finished the report.'], hint: 'С yesterday нужно другое время.', why: 'Yesterday → Past Simple: I finished the report yesterday.' },
            { t: 'translate', r: 'time', ru: 'Когда ты приехал?', a: ['When did you arrive?', 'When did you come?', 'When did you get here?'], hint: 'Вопрос с «когда».', why: 'When did you arrive?' },
            { t: 'order', r: 'finished', ru: 'Я ещё не обедал.', a: "I haven't had lunch yet.", hint: 'Yet — в конце, Present Perfect.', why: 'I haven\'t had lunch yet.' },
            { t: 'error', r: 'time', q: 'Have you been to the cinema last night?', a: [0, 2], fix: 'Did you go…?', hint: 'Last night — какое время?', why: 'Last night → Past Simple: Did you go to the cinema last night?' },
            { t: 'listen', r: 'story', a: "I've lost my wallet. I think I left it on the bus.", hint: 'Новость, потом подробность.', why: 'Новость — Present Perfect, деталь — Past Simple.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'future-plans', level: 'A2',
        title: 'Планы: Present Continuous и going to',
        sub: 'Я встречаюсь с Анной в пятницу, я собираюсь учить испанский',
        intro: 'Когда мы говорим о <b>планах</b>, will используют реже, чем кажется. Если уже договорились (время, место, билеты) — <b>Present Continuous</b>: <i>I\'m meeting Anna on Friday</i>. Если просто решили и собираемся — <b>going to</b>: <i>I\'m going to learn Spanish</i>.',
        sections: [
            { r: 'cont', h: 'Договорённости — Present Continuous', sum: 'Уже договорились, назначено (время, место, билеты) → Present Continuous: I\'m meeting Anna on Friday.',
              html: `<p>I'<b>m meeting</b> Anna on Friday. We'<b>re flying</b> to Minsk on Saturday. <b>What are</b> you <b>doing</b> tonight?</p>
                <p>Обычно рядом есть время в будущем: tonight, tomorrow, on Friday, next week.</p>` },
            { r: 'going', h: 'Намерения — going to', sum: 'Решили заранее, собираемся → going to + глагол: I\'m going to learn Spanish.',
              html: `<p>I'<b>m going to</b> learn Spanish. (решил, но ещё ни о чём не договорился)<br>She'<b>s going to</b> sell her car.</p>
                <p>По-русски — «собираюсь», «буду».</p>` },
            { r: 'form', h: 'Форма going to', sum: 'Am / is / are + going to + начальная форма: She is going to buy. Отрицание: I\'m not going to. Вопрос: Are you going to…?',
              html: `<table class="gr-table"><tr><th></th><th>Пример</th></tr>
                <tr><td>+</td><td>I'<b>m going to</b> call him. They'<b>re going to</b> move.</td></tr>
                <tr><td>−</td><td>I'<b>m not going to</b> wait. He <b>isn't going to</b> come.</td></tr>
                <tr><td>?</td><td><b>Are</b> you <b>going to</b> tell her? <b>What is</b> she <b>going to</b> do?</td></tr></table>
                <p>После to — начальная форма: <s>going to buying</s>. И не забывайте am / is / are: <s>He going to</s>.</p>` },
            { r: 'evidence', h: 'Прогноз по признакам', sum: 'Going to — когда будущее «уже видно» по тому, что происходит сейчас: Look at those clouds! It\'s going to rain.',
              html: `<p>Look at those clouds! It'<b>s going to</b> rain.<br>Careful! The glass <b>is going to</b> fall!</p>` },
            { r: 'simple', h: 'Расписания — Present Simple', sum: 'Расписания транспорта, кино, уроков → Present Simple: The train leaves at 6.',
              html: `<p>The train <b>leaves</b> at 6:45. The film <b>starts</b> at eight. What time <b>does</b> the shop <b>open</b> tomorrow?</p>` },
            { r: 'go', h: 'Going to go', sum: 'Вместо going to go обычно говорят просто going: I\'m going to the cinema tonight.',
              html: `<p>I'm going to go to the cinema → чаще просто I'<b>m going</b> to the cinema tonight.</p>` }
        ],
        examples: [
            { en: "I'm having dinner with my parents on Sunday.", ru: 'В воскресенье я ужинаю с родителями.' },
            { en: "We're going to paint the kitchen next month.", ru: 'В следующем месяце мы собираемся покрасить кухню.' },
            { en: 'What are you doing this weekend?', ru: 'Что ты делаешь на выходных?' },
            { en: "Look at the sky! It's going to snow.", ru: 'Посмотри на небо! Сейчас пойдёт снег.' },
            { en: 'The concert starts at seven, so let’s meet at half past six.', ru: 'Концерт начинается в семь, давай встретимся в половине седьмого.' }
        ],
        mistakes: [
            { bad: 'I meet my friend tomorrow.', good: "I'm meeting my friend tomorrow.", why: 'Договорённость — Present Continuous.' },
            { bad: "I'm going to buying.", good: "I'm going to buy.", why: 'После to — начальная форма.' },
            { bad: 'She going to call.', good: "She's going to call.", why: 'Нужен is.' },
            { bad: 'Look! It will fall!', good: "Look! It's going to fall!", why: 'Будущее видно по признакам — going to.' }
        ],
        ex: [
            { t: 'choice', r: 'cont', q: "I ___ my dentist at 4 o'clock tomorrow. It's in my diary.", opts: ['am seeing', 'see', 'saw'], a: 0, hint: 'Время назначено, записано в ежедневнике.', why: 'Договорённость → Present Continuous: I\'m seeing.' },
            { t: 'choice', r: 'going', q: 'We ___ to buy a new car next year.', opts: ['are going', 'go', 'will going'], a: 0, hint: 'Решили, собираемся.', why: 'Намерение → are going to buy.' },
            { t: 'gap', r: 'form', q: 'She ___ (going to / start) a new job in May.', a: ['is going to start', "'s going to start"], hint: 'She → is.', why: 'She is going to start.' },
            { t: 'choice', r: 'evidence', q: 'Look at those black clouds! It ___ rain.', opts: ['is going to', 'goes to', 'is raining to'], a: 0, hint: 'Будущее видно по тому, что происходит сейчас.', why: 'Прогноз по признакам → is going to.' },
            { t: 'error', r: 'form', q: "I'm going to buying a new phone.", a: [3], fix: 'buy', hint: 'Что идёт после to?', why: 'Going to + начальная форма: buy.' },
            { t: 'choice', r: 'cont', q: "What ___ this evening? — I'm meeting friends.", opts: ['are you doing', 'do you do', 'did you do'], a: 0, hint: 'Спрашиваем о планах на вечер.', why: 'Планы → What are you doing this evening?' },
            { t: 'transform', r: 'form', task: 'Сделайте вопрос', q: 'They are going to move to Kazan.', a: ['Are they going to move to Kazan?'], hint: 'Are встаёт первым.', why: 'Are they going to move to Kazan?' },
            { t: 'choice', r: 'simple', q: 'The train ___ at 6:45 tomorrow morning.', opts: ['leaves', 'is leave', 'leaving'], a: 0, hint: 'Это расписание.', why: 'Расписание → Present Simple: leaves.' },
            { t: 'error', r: 'form', q: 'He going to call you later.', a: [1], fix: "is going ('s going)", hint: 'Не хватает одного слова перед going.', why: 'He is going to call you later.' },
            { t: 'translate', r: 'going', ru: 'Я собираюсь учить испанский.', a: ["I'm going to learn Spanish", 'I am going to learn Spanish', "I'm going to study Spanish", 'I am going to study Spanish'], hint: '«Собираюсь» — going to.', why: 'I\'m going to learn Spanish.' },
            { t: 'gap', r: 'form', q: "We ___ (not / going to / stay) at a hotel. We're staying with friends.", a: ["aren't going to stay", 'are not going to stay', "'re not going to stay"], hint: 'We → are, not после are.', why: 'We aren\'t going to stay at a hotel.' },
            { t: 'order', r: 'form', ru: 'Что ты собираешься делать на выходных?', a: 'What are you going to do at the weekend?', hint: 'What + are + you + going to…', why: 'What are you going to do at the weekend?' },
            { t: 'listen', r: 'cont', a: "We're flying to Minsk on Saturday.", hint: 'Билеты уже куплены.', why: 'Договорённость → Present Continuous.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'will', level: 'A2',
        title: 'Will и shall',
        sub: 'Я помогу! Думаю, будет дождь',
        intro: '<b>Will</b> — это будущее «здесь и сейчас»: решение в момент разговора (<i>I\'ll get it!</i>), обещание, предложение помощи, мнение о будущем (<i>I think it will rain</i>). <b>Shall</b> сегодня почти только в вопросах-предложениях: <i>Shall I open the window?</i>',
        sections: [
            { r: 'form', h: 'Форма', sum: 'Will + начальная форма, одинаково для всех: I\'ll help, she won\'t come, Will you…?',
              html: `<table class="gr-table"><tr><th></th><th>Пример</th></tr>
                <tr><td>+</td><td>I <b>will</b> ('ll) help. She'<b>ll</b> be fine.</td></tr>
                <tr><td>−</td><td>I <b>won't</b> (will not) tell anyone.</td></tr>
                <tr><td>?</td><td><b>Will</b> you be at home?</td></tr></table>
                <p>После will — без to и без -s: <s>will to help</s>, <s>will helps</s>.</p>` },
            { r: 'decision', h: 'Решение в момент речи', sum: 'Решаем прямо сейчас → will (The phone\'s ringing. — I\'ll get it!). Решили заранее → going to.',
              html: `<p>The phone's ringing. — I'<b>ll</b> get it!<br>I'm hungry. — I'<b>ll</b> make you a sandwich.</p>
                <p>Сравните: I'<b>m going to</b> study medicine. (решил давно)</p>` },
            { r: 'predict', h: 'Мнение о будущем', sum: 'Прогноз-мнение: I think / I\'m sure / probably + will. «Думаю, не…» = I don\'t think … will.',
              html: `<p>I think it <b>will</b> rain. You'<b>ll</b> probably like it. I'm sure she'<b>ll</b> pass.</p>
                <p>«Думаю, он не придёт» = I <b>don't think</b> he'll come (так естественнее, чем I think he won't come).</p>` },
            { r: 'offers', h: 'Обещания, предложения, просьбы', sum: 'I\'ll help you (предложение), I won\'t tell anyone (обещание), Will you…? (просьба).',
              html: `<p>Предложение: I'<b>ll</b> carry that for you.<br>Обещание: I <b>won't</b> be late, I promise.<br>Просьба: <b>Will</b> you close the door, please?</p>` },
            { r: 'shall', h: 'Shall I / Shall we', sum: 'Shall I…? / Shall we…? — предложить что-то сделать или спросить совета: Shall I open the window? Where shall we go?',
              html: `<p><b>Shall I</b> help you? <b>Shall we</b> go for a walk? <b>What shall we</b> do tonight?</p>
                <p><s>Will I open the window?</s> — так предложение не звучит.</p>` },
            { r: 'no-will', h: 'После when / if — без will', sum: 'После when, if, as soon as, before, after о будущем — Present Simple: When I get home, I\'ll call you.',
              html: `<p><b>When</b> I <b>get</b> home, I'll call you. (не <s>when I will get</s>)<br><b>If</b> it <b>rains</b>, we'll stay in.</p>` }
        ],
        examples: [
            { en: "It's cold. — I'll close the window.", ru: 'Холодно. — Сейчас закрою окно.' },
            { en: "I think you'll love this book.", ru: 'Думаю, тебе очень понравится эта книга.' },
            { en: "Don't worry, I won't forget.", ru: 'Не волнуйся, я не забуду.' },
            { en: 'Shall we order a pizza?', ru: 'Закажем пиццу?' },
            { en: "I'll text you as soon as I arrive.", ru: 'Напишу, как только приеду.' }
        ],
        mistakes: [
            { bad: 'I will to help you.', good: "I'll help you.", why: 'После will — без to.' },
            { bad: "When I will arrive, I'll call.", good: "When I arrive, I'll call.", why: 'После when — Present Simple.' },
            { bad: "The phone's ringing. — I'm going to answer it.", good: "I'll answer it.", why: 'Решение в момент речи — will.' },
            { bad: 'Will I open the window?', good: 'Shall I open the window?', why: 'Предложение помощи — Shall I…?' }
        ],
        ex: [
            { t: 'choice', r: 'decision', q: "It's cold in here. — I ___ close the window.", opts: ["'ll", "'m going to", 'am'], a: 0, hint: 'Решение принимается прямо сейчас.', why: 'Решение в момент речи → I\'ll close.' },
            { t: 'choice', r: 'predict', q: 'I think Brazil ___ win the match.', opts: ['will', 'is winning', 'wins'], a: 0, hint: 'Это мнение о будущем.', why: 'I think + will.' },
            { t: 'error', r: 'form', q: 'I will to help you with your homework.', a: [2], fix: '(лишнее слово — убрать to)', hint: 'Что стоит после will?', why: 'Will + начальная форма без to: I will help you.' },
            { t: 'choice', r: 'shall', q: '___ I carry your bag?', opts: ['Shall', 'Will', 'Do'], a: 0, hint: 'Предлагаете помощь.', why: 'Shall I…? — предложение.' },
            { t: 'gap', r: 'offers', q: "Don't worry, I ___ (not / tell) anyone.", a: ["won't tell", 'will not tell'], hint: 'Обещание. Will not = ?', why: 'I won\'t tell anyone.' },
            { t: 'error', r: 'no-will', q: 'When I will get home, I will call you.', a: [2], fix: '(убрать will): When I get home', hint: 'Что бывает после when о будущем?', why: 'После when — Present Simple: When I get home, I will call you.' },
            { t: 'choice', r: 'predict', q: 'I ___ think it will rain today.', opts: ["don't", 'not', "won't"], a: 0, hint: '«Не думаю, что…»', why: 'I don\'t think it will rain.' },
            { t: 'transform', r: 'form', task: 'Сделайте отрицание', q: 'She will be at home tonight.', a: ["She won't be at home tonight.", 'She will not be at home tonight.'], hint: 'Will + not = ?', why: 'She won\'t be at home tonight.' },
            { t: 'choice', r: 'offers', q: '___ you help me with this box, please?', opts: ['Will', 'Shall', 'Are'], a: 0, hint: 'Это просьба к собеседнику.', why: 'Просьба → Will you…?' },
            { t: 'translate', r: 'offers', ru: 'Я позвоню тебе завтра.', a: ["I'll call you tomorrow", 'I will call you tomorrow', "I'll phone you tomorrow", 'I will phone you tomorrow', "I'll ring you tomorrow"], hint: 'Обещание.', why: 'I\'ll call you tomorrow.' },
            { t: 'choice', r: 'decision', q: "I've already decided. I ___ study medicine.", opts: ["'m going to", "'ll", 'shall'], a: 0, hint: 'Решение принято заранее.', why: 'Решили раньше → going to.' },
            { t: 'order', r: 'shall', ru: 'Куда пойдём сегодня вечером?', a: 'Where shall we go tonight?', hint: 'Where + shall + we…', why: 'Where shall we go tonight?' },
            { t: 'gap', r: 'no-will', q: 'If it ___ (rain) tomorrow, we will stay at home.', a: ['rains'], hint: 'После if — без will.', why: 'If it rains: Present Simple, it → -s.' },
            { t: 'listen', r: 'predict', a: "I'm sure you'll pass the exam.", hint: 'Уверенность в будущем.', why: 'I\'m sure + will.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'might', level: 'A2',
        title: 'Might и may',
        sub: 'Возможно, может быть',
        intro: '<b>Might</b> и <b>may</b> значат «возможно, может быть» — когда мы не уверены: <i>I might go to the party</i> (может, пойду, а может, нет). Will — уверены, might — пятьдесят на пятьдесят.',
        sections: [
            { r: 'meaning', h: 'Значение', sum: 'Might / may + глагол = возможно, может быть: It might rain. I may be late.',
              html: `<p>It <b>might</b> rain later. (возможно, пойдёт дождь)<br>I <b>may</b> be a bit late. (возможно, опоздаю)</p>
                <p>Might и may в этом значении почти не отличаются; might чуть чаще в разговоре.</p>` },
            { r: 'form', h: 'Форма', sum: 'Might + начальная форма: без -s, без to, без will: She might come.',
              html: `<p>I / you / he / she / they <b>might come</b>.</p>
                <p>Нельзя: <s>she mights</s>, <s>might to come</s>, <s>might will come</s>.</p>` },
            { r: 'neg', h: 'Отрицание', sum: 'Might not / may not = возможно, не: I might not have time.',
              html: `<p>I <b>might not</b> have time. She <b>may not</b> know about it.</p>
                <p>Mightn't встречается, но реже.</p>` },
            { r: 'vs-will', h: 'Will или might', sum: 'Will — уверен (I\'ll be late). Might — не уверен (I might be late).',
              html: `<p>I'<b>ll</b> be there. (точно)<br>I <b>might</b> be there. (возможно)<br>I <b>won't</b> be there. (точно нет)</p>` },
            { r: 'maybe', h: 'Maybe', sum: 'Maybe (одним словом) + обычное предложение = might: Maybe I\'ll go = I might go.',
              html: `<p><b>Maybe</b> she'll call tonight = She <b>might</b> call tonight.</p>
                <p>Maybe пишется слитно и стоит в начале. <s>May be I'll go</s> — это ошибка.</p>` },
            { r: 'may-permission', h: 'May I…?', sum: 'May также — вежливое разрешение: May I come in? May I use your phone?',
              html: `<p><b>May</b> I come in? <b>May</b> I ask you a question? — Yes, of course.</p>
                <p>Чтобы спросить о вероятности, обычно говорят Do you think…?, а не Might…?</p>` }
        ],
        examples: [
            { en: 'Take a jacket, it might get cold in the evening.', ru: 'Возьми куртку, вечером может похолодать.' },
            { en: "I'm not sure yet, I might stay at home.", ru: 'Я ещё не решил, может, останусь дома.' },
            { en: "She may not know the answer.", ru: 'Она может не знать ответа.' },
            { en: 'May I sit here?', ru: 'Можно мне сесть здесь?' },
            { en: "Maybe we'll go to the lake on Sunday.", ru: 'Может, в воскресенье поедем на озеро.' }
        ],
        mistakes: [
            { bad: 'She mights come.', good: 'She might come.', why: 'У might нет -s.' },
            { bad: 'I might to go.', good: 'I might go.', why: 'После might — без to.' },
            { bad: "May be I'll come.", good: "Maybe I'll come.", why: '«Может быть» — maybe одним словом.' },
            { bad: 'I might will come.', good: 'I might come.', why: 'Might и will вместе не ставят.' }
        ],
        ex: [
            { t: 'choice', r: 'meaning', q: 'Take an umbrella. It ___ rain later.', opts: ['might', 'mights', 'might to'], a: 0, hint: 'Возможно, пойдёт дождь. Без -s и без to.', why: 'It might rain.' },
            { t: 'error', r: 'form', q: 'He might to be at home now.', a: [2], fix: '(лишнее слово — убрать to)', hint: 'Что идёт после might?', why: 'Might + начальная форма без to: He might be at home now.' },
            { t: 'choice', r: 'vs-will', q: "I'm not sure, but I ___ go to the party.", opts: ['might', 'will', 'must'], a: 0, hint: '«Не уверен».', why: 'Не уверен → might.' },
            { t: 'gap', r: 'neg', q: 'We ___ (might / not) have enough time.', a: ['might not', "mightn't"], hint: 'Not после might.', why: 'We might not have enough time.' },
            { t: 'choice', r: 'may-permission', q: '___ I come in? — Yes, of course.', opts: ['May', 'Might', 'Will'], a: 0, hint: 'Вежливо просим разрешения.', why: 'May I come in? — вежливая просьба.' },
            { t: 'transform', r: 'maybe', task: 'Перепишите с might', q: 'Maybe she will call tonight.', a: ['She might call tonight.', 'She may call tonight.'], hint: 'Maybe + will = might.', why: 'She might call tonight.' },
            { t: 'error', r: 'form', q: 'She mights be late.', a: [1], fix: 'might', hint: 'Бывает ли у might окончание -s?', why: 'She might be late.' },
            { t: 'translate', r: 'meaning', ru: 'Возможно, я опоздаю.', a: ['I might be late', 'I may be late', "Maybe I'll be late", 'Maybe I will be late'], hint: '«Возможно» — might.', why: 'I might be late.' },
            { t: 'choice', r: 'maybe', q: '___ it will snow tomorrow.', opts: ['Maybe', 'May be', 'Might'], a: 0, hint: 'После пропуска — целое предложение с will.', why: 'Maybe + предложение; пишется слитно.' },
            { t: 'choice', r: 'vs-will', q: "I ___ come with you. I haven't decided yet.", opts: ['might', 'will definitely', 'am'], a: 0, hint: 'Ещё не решил.', why: 'Не решил → might.' },
            { t: 'order', r: 'neg', ru: 'Возможно, они не придут.', a: 'They might not come.', hint: 'Might + not + глагол.', why: 'They might not come.' },
            { t: 'error', r: 'form', q: 'I might will visit you next week.', a: [2], fix: '(лишнее слово — убрать will)', hint: 'Нужны ли might и will вместе?', why: 'I might visit you next week.' },
            { t: 'listen', r: 'neg', a: "I might not have time today.", hint: 'Возможно, не будет времени.', why: 'Might not + have.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'can-could', level: 'A1',
        title: 'Can и could',
        sub: 'Умею, могу, можно?',
        intro: '<b>Can</b> — «умею, могу», а также «можно?». <b>Could</b> — то же в прошлом («умел, мог») и более вежливая просьба. У этих глаголов нет -s, после них нет to, и вопросы строятся без do.',
        sections: [
            { r: 'form', h: 'Форма', sum: 'Can + начальная форма для всех лиц, без -s и без to; can\'t / cannot; вопрос — Can you…? (без do).',
              html: `<table class="gr-table"><tr><th></th><th>Пример</th></tr>
                <tr><td>+</td><td>I / she / they <b>can</b> swim.</td></tr>
                <tr><td>−</td><td>He <b>can't</b> (cannot) drive.</td></tr>
                <tr><td>?</td><td><b>Can</b> you cook? — Yes, I can. / No, I can't.</td></tr></table>
                <p>Нельзя: <s>she cans</s>, <s>can to swim</s>, <s>Do you can…?</s></p>` },
            { r: 'ability', h: 'Умение и возможность', sum: 'Can = умею (I can swim) или есть возможность (I can see the sea from here).',
              html: `<p>Умение: I <b>can</b> play the guitar. She <b>can't</b> swim.<br>Возможность: You <b>can</b> buy tickets online. I <b>can</b> see the sea from my window.</p>` },
            { r: 'could-past', h: 'Could — в прошлом', sum: 'Could = умел, мог в прошлом: I could read when I was four. Couldn\'t = не мог.',
              html: `<p>I <b>could</b> read when I was four. I <b>couldn't</b> sleep last night. <b>Could</b> you swim when you were a child?</p>` },
            { r: 'requests', h: 'Просьбы и разрешение', sum: 'Can I…? / Could I…? — можно мне? Can you…? / Could you…? — не могли бы вы? Could вежливее.',
              html: `<p><b>Can I</b> open the window? <b>Could I</b> use your phone?<br><b>Can you</b> help me? <b>Could you</b> repeat that, please?</p>` },
            { r: 'be-able', h: 'Be able to', sum: 'В будущем и Present Perfect вместо can — be able to: I\'ll be able to come (не will can).',
              html: `<p>I'<b>ll be able to</b> help you tomorrow. (не <s>will can</s>)<br>I <b>haven't been able to</b> sleep this week.</p>` },
            { r: 'sense', h: 'Can с see, hear, understand', sum: 'С глаголами восприятия по-английски часто нужен can: I can\'t hear you (по-русски «не слышу»).',
              html: `<p>I <b>can't hear</b> you. <b>Can</b> you <b>see</b> that bird? I <b>can understand</b> a little Spanish.</p>` }
        ],
        examples: [
            { en: 'I can speak English and a little French.', ru: 'Я говорю по-английски и немного по-французски.' },
            { en: "Sorry, I can't come tonight.", ru: 'Извини, сегодня я не смогу прийти.' },
            { en: 'Could you speak a bit slower, please?', ru: 'Не могли бы вы говорить чуть медленнее?' },
            { en: "When I was a kid, I couldn't swim.", ru: 'В детстве я не умел плавать.' },
            { en: "Can I pay by card?", ru: 'Можно оплатить картой?' }
        ],
        mistakes: [
            { bad: 'She cans swim.', good: 'She can swim.', why: 'У can нет -s.' },
            { bad: 'I can to drive.', good: 'I can drive.', why: 'После can — без to.' },
            { bad: 'I will can help.', good: 'I will be able to help.', why: 'Will и can вместе не ставят.' },
            { bad: 'Do you can swim?', good: 'Can you swim?', why: 'Вопрос с can — без do.' }
        ],
        ex: [
            { t: 'choice', r: 'form', q: 'My little brother ___ swim yet.', opts: ["can't", "doesn't can", 'not can'], a: 0, hint: 'Отрицание у can — без do.', why: 'He can\'t swim.' },
            { t: 'choice', r: 'form', q: '___ you speak German?', opts: ['Can', 'Do', 'Are'], a: 0, hint: 'Спрашиваем об умении.', why: 'Can you speak…?' },
            { t: 'error', r: 'form', q: 'She cans play the guitar.', a: [1], fix: 'can', hint: 'Бывает ли у can окончание -s?', why: 'She can play the guitar.' },
            { t: 'choice', r: 'could-past', q: 'When I was five, I ___ ride a bike.', opts: ['could', 'can', 'can to'], a: 0, hint: 'Это было в прошлом.', why: 'Умел в прошлом → could.' },
            { t: 'gap', r: 'sense', q: "Sorry, I ___ (can, отрицание) hear you. The music is too loud.", a: ["can't", 'cannot', 'can not'], hint: '«Не слышу» — с can.', why: 'I can\'t hear you.' },
            { t: 'choice', r: 'requests', q: '___ you pass me the salt, please?', opts: ['Could', 'Did', 'Are'], a: 0, hint: 'Вежливая просьба.', why: 'Could you…? — вежливая просьба.' },
            { t: 'error', r: 'be-able', q: 'I will can help you tomorrow.', a: [1, 2], fix: 'will be able to', hint: 'Можно ли ставить will и can вместе?', why: 'I will be able to help you tomorrow.' },
            { t: 'transform', r: 'form', task: 'Сделайте вопрос', q: 'He can drive.', a: ['Can he drive?'], hint: 'Can встаёт первым.', why: 'Can he drive?' },
            { t: 'translate', r: 'ability', ru: 'Я не умею плавать.', a: ["I can't swim", 'I cannot swim', 'I can not swim'], hint: '«Не умею» = can\'t.', why: 'I can\'t swim.' },
            { t: 'gap', r: 'be-able', q: 'Next year I ___ (be able to / speak) English well.', a: ['will be able to speak', "'ll be able to speak"], hint: 'Будущее — will be able to.', why: 'I will be able to speak.' },
            { t: 'order', r: 'requests', ru: 'Можно мне открыть окно?', a: 'Can I open the window?', hint: 'Can + I + …', why: 'Can I open the window?' },
            { t: 'error', r: 'form', q: 'Do you can come to my party?', a: [0, 2], fix: 'Can you come…?', hint: 'Нужен ли do с can?', why: 'Can you come to my party?' },
            { t: 'listen', r: 'could-past', a: "I couldn't sleep last night.", hint: 'Не мог — в прошлом.', why: 'Couldn\'t = не мог.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'must-have-to', level: 'A2',
        title: 'Must, have to, don\'t need to',
        sub: 'Нужно, нельзя, необязательно',
        intro: '<b>Must</b> и <b>have to</b> — «нужно, обязан». А вот отрицания у них совсем разные: <b>mustn\'t</b> — «нельзя», <b>don\'t have to</b> — «не нужно, необязательно». Это одна из самых частых ловушек.',
        sections: [
            { r: 'must', h: 'Must', sum: 'Must + глагол = нужно, обязательно (часто сам считаю нужным или так велит правило): I must call my mum.',
              html: `<p>I <b>must</b> call my mum. (сам так считаю)<br>Passengers <b>must</b> wear seatbelts. (правило)</p>` },
            { r: 'have-to', h: 'Have to', sum: 'Have to = приходится, вынужден (так сложились обстоятельства): I have to get up at six. She has to… Do you have to…?',
              html: `<p>I <b>have to</b> get up at six for work. She <b>has to</b> wear a uniform.<br><b>Do</b> you <b>have to</b> work on Saturdays? He <b>doesn't have to</b>…</p>` },
            { r: 'past-future', h: 'В прошлом и будущем', sum: 'У must нет прошедшего и будущего — используем had to и will have to: I had to work yesterday.',
              html: `<p>I <b>had to</b> work yesterday. (не <s>musted</s>)<br>We'<b>ll have to</b> wait. (не <s>will must</s>)</p>` },
            { r: 'mustnt', h: 'Mustn\'t — нельзя', sum: 'Mustn\'t = нельзя, запрещено: You mustn\'t smoke here.',
              html: `<p>You <b>mustn't</b> smoke here. You <b>mustn't</b> tell anyone. (нельзя!)</p>` },
            { r: 'dont-have', h: 'Don\'t have to — не нужно', sum: 'Don\'t have to / don\'t need to = не нужно, необязательно (можно, но не обязательно): You don\'t have to come.',
              html: `<table class="gr-table"><tr><th>mustn't</th><th>don't have to / don't need to</th></tr>
                <tr><td>You <b>mustn't</b> go. (нельзя идти)</td><td>You <b>don't have to</b> go. (можешь не идти)</td></tr></table>
                <p>Needn't — то же, что don't need to: You <b>needn't</b> worry.</p>` },
            { r: 'form', h: 'Форма', sum: 'Must / mustn\'t — без -s и без to. Have to — has to для he / she / it, вопросы и отрицания через do / does.',
              html: `<p>He <b>must</b> go (не <s>musts</s>, не <s>must to</s>).<br>He <b>has to</b> go. <b>Does</b> he <b>have to</b> go? He <b>doesn't have to</b> go.</p>` }
        ],
        examples: [
            { en: 'I must remember to buy bread.', ru: 'Надо не забыть купить хлеб.' },
            { en: 'We have to leave at seven to catch the train.', ru: 'Нам нужно выйти в семь, чтобы успеть на поезд.' },
            { en: "You mustn't park here.", ru: 'Здесь нельзя парковаться.' },
            { en: "You don't have to bring anything, we've got everything.", ru: 'Ничего не нужно приносить, у нас всё есть.' },
            { en: 'I had to wait for an hour.', ru: 'Мне пришлось ждать целый час.' }
        ],
        mistakes: [
            { bad: 'I must to go.', good: 'I must go.', why: 'После must — без to.' },
            { bad: 'I musted work yesterday.', good: 'I had to work yesterday.', why: 'Прошедшее — had to.' },
            { bad: "You mustn't come if you're busy.", good: "You don't have to come if you're busy.", why: '«Необязательно» — don\'t have to, а mustn\'t = нельзя.' },
            { bad: 'She have to work.', good: 'She has to work.', why: 'She → has to.' }
        ],
        ex: [
            { t: 'choice', r: 'mustnt', q: "You ___ smoke in the hospital. It's forbidden.", opts: ["mustn't", "don't have to", 'must'], a: 0, hint: 'Запрещено.', why: 'Нельзя → mustn\'t.' },
            { t: 'choice', r: 'dont-have', q: "It's Sunday tomorrow, so I ___ get up early.", opts: ["don't have to", "mustn't", 'must'], a: 0, hint: 'Рано вставать необязательно, но и не запрещено.', why: 'Необязательно → don\'t have to.' },
            { t: 'choice', r: 'past-future', q: 'I ___ work late yesterday.', opts: ['had to', 'must', 'musted'], a: 0, hint: 'Yesterday — у must нет прошедшего.', why: 'В прошлом → had to.' },
            { t: 'error', r: 'form', q: 'You must to wear a helmet.', a: [2], fix: '(лишнее слово — убрать to)', hint: 'Что идёт после must?', why: 'You must wear a helmet.' },
            { t: 'gap', r: 'have-to', q: 'She ___ (have to) wear a uniform at work.', a: ['has to'], hint: 'She → ?', why: 'She has to.' },
            { t: 'choice', r: 'have-to', q: '___ you have to work on Saturdays?', opts: ['Do', 'Are', 'Must'], a: 0, hint: 'Have to в вопросе — как обычный глагол.', why: 'Do you have to…?' },
            { t: 'transform', r: 'past-future', task: 'Поставьте в прошедшее время', q: 'I must finish the report.', a: ['I had to finish the report.'], hint: 'Must в прошлом → ?', why: 'I had to finish the report.' },
            { t: 'translate', r: 'dont-have', ru: 'Тебе не нужно приходить завтра.', a: ["You don't have to come tomorrow", 'You do not have to come tomorrow', "You don't need to come tomorrow", 'You do not need to come tomorrow', "You needn't come tomorrow"], hint: '«Не нужно» — не mustn\'t!', why: 'You don\'t have to come tomorrow.' },
            { t: 'error', r: 'form', q: 'He have to leave at six.', a: [1], fix: 'has', hint: 'He → have или has?', why: 'He has to leave at six.' },
            { t: 'gap', r: 'past-future', q: 'We ___ (will / have to) wait for the next bus.', a: ['will have to', "'ll have to"], hint: 'Will must не бывает.', why: 'We will have to wait.' },
            { t: 'choice', r: 'mustnt', q: "Students ___ use phones during the exam. It's against the rules.", opts: ["mustn't", "don't have to", "needn't"], a: 0, hint: 'Против правил — значит запрещено.', why: 'Запрет → mustn\'t.' },
            { t: 'order', r: 'must', ru: 'Мне нужно позвонить маме.', a: 'I must call my mum.', hint: 'I + must + глагол.', why: 'I must call my mum.' },
            { t: 'listen', r: 'dont-have', a: "You don't have to pay, it's free.", hint: 'Платить не нужно.', why: 'Don\'t have to = необязательно.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'should', level: 'A2',
        title: 'Should',
        sub: 'Тебе стоит, следует',
        intro: '<b>Should</b> — для советов и мнений: «тебе стоит», «следует», «лучше бы». Это мягче, чем must: <i>You should see a doctor</i> — совет, а не приказ.',
        sections: [
            { r: 'advice', h: 'Совет', sum: 'Should + глагол = стоит, следует: You should see a doctor.',
              html: `<p>You <b>should</b> see a doctor. You <b>should</b> try this cake. We <b>should</b> leave now.</p>` },
            { r: 'form', h: 'Форма', sum: 'Should для всех лиц, без -s и без to; отрицание shouldn\'t; вопрос Should I…?',
              html: `<p>He <b>should</b> rest (не <s>shoulds</s>, не <s>should to</s>).<br>You <b>shouldn't</b> drink so much coffee.<br><b>Should</b> I call her?</p>` },
            { r: 'opinion', h: 'I think / I don\'t think', sum: 'Мнение: I think you should… «Думаю, не стоит» = I don\'t think you should…',
              html: `<p>I <b>think</b> you <b>should</b> apologise.<br>I <b>don't think</b> you <b>should</b> buy it. (так естественнее, чем I think you shouldn't)</p>` },
            { r: 'ask', h: 'Спросить совета', sum: 'Should I…? What should I do? — без do: не Do I should…?',
              html: `<p><b>Should I</b> take an umbrella? <b>What should I</b> wear? <b>Where should we</b> go?</p>` },
            { r: 'vs-must', h: 'Should или must / have to', sum: 'Should — совет (можно не слушаться). Must / have to — обязательно, правило, закон.',
              html: `<p>You <b>should</b> wear a hat, it's cold. (совет)<br>You <b>have to</b> wear a helmet on a motorbike. (закон)</p>` },
            { r: 'ought', h: 'Ought to', sum: 'Ought to = should, звучит чуть официальнее и встречается реже: You ought to rest.',
              html: `<p>You <b>ought to</b> rest = You <b>should</b> rest.</p>` }
        ],
        examples: [
            { en: 'You should try the local food.', ru: 'Тебе стоит попробовать местную кухню.' },
            { en: "You shouldn't work so late.", ru: 'Не стоит тебе так поздно работать.' },
            { en: 'Should I bring anything?', ru: 'Мне что-нибудь принести?' },
            { en: "I don't think we should wait any longer.", ru: 'Думаю, не стоит больше ждать.' },
            { en: 'What should I say to her?', ru: 'Что мне ей сказать?' }
        ],
        mistakes: [
            { bad: 'You should to sleep more.', good: 'You should sleep more.', why: 'После should — без to.' },
            { bad: 'He shoulds study.', good: 'He should study.', why: 'У should нет -s.' },
            { bad: 'Do I should call her?', good: 'Should I call her?', why: 'Вопрос — без do.' },
            { bad: 'You should going.', good: 'You should go.', why: 'После should — начальная форма.' }
        ],
        ex: [
            { t: 'choice', r: 'form', q: 'You look tired. You ___ go to bed.', opts: ['should', 'shoulds', 'should to'], a: 0, hint: 'Без -s и без to.', why: 'You should go to bed.' },
            { t: 'choice', r: 'form', q: "You ___ eat so much sugar. It's bad for you.", opts: ["shouldn't", 'should', "don't should"], a: 0, hint: 'Совет «не стоит».', why: 'You shouldn\'t eat so much sugar.' },
            { t: 'error', r: 'form', q: 'You should to see a doctor.', a: [2], fix: '(лишнее слово — убрать to)', hint: 'Что идёт после should?', why: 'You should see a doctor.' },
            { t: 'choice', r: 'ask', q: '___ I tell her the truth?', opts: ['Should', 'Do', 'Am'], a: 0, hint: 'Спрашиваем совета.', why: 'Should I…?' },
            { t: 'gap', r: 'opinion', q: 'I think you ___ (should / apologise).', a: ['should apologise', 'should apologize'], hint: 'Should + начальная форма.', why: 'I think you should apologise.' },
            { t: 'choice', r: 'opinion', q: "I don't think you ___ buy that car. It's too expensive.", opts: ['should', "shouldn't", 'must not'], a: 0, hint: 'Отрицание уже есть в I don\'t think.', why: 'I don\'t think you should…' },
            { t: 'error', r: 'ask', q: 'Do I should call him?', a: [0, 2], fix: 'Should I call him?', hint: 'Нужен ли do с should?', why: 'Should I call him?' },
            { t: 'transform', r: 'advice', task: 'Дайте совет с should (sleep more)', q: "I'm always tired.", a: ['You should sleep more.'], hint: 'You + should + …', why: 'You should sleep more.' },
            { t: 'translate', r: 'advice', ru: 'Тебе стоит больше читать.', a: ['You should read more', 'You ought to read more'], hint: '«Стоит» = should.', why: 'You should read more.' },
            { t: 'choice', r: 'vs-must', q: "You ___ have a passport to fly abroad. It's the law.", opts: ['have to', 'should', 'might'], a: 0, hint: 'Это закон, а не совет.', why: 'Обязательно → have to.' },
            { t: 'order', r: 'ask', ru: 'Что мне делать?', a: 'What should I do?', hint: 'What + should + I…', why: 'What should I do?' },
            { t: 'gap', r: 'ought', q: 'You ___ to rest more. (= should)', a: ['ought'], hint: 'Синоним should с to.', why: 'You ought to rest more.' },
            { t: 'listen', r: 'form', a: "You shouldn't drink coffee before bed.", hint: 'Совет «не стоит».', why: 'Shouldn\'t + drink.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'requests', level: 'A1',
        title: 'Would like, повелительное наклонение, Let\'s',
        sub: 'Я бы хотел…, садитесь, давай пойдём',
        intro: 'Как вежливо попросить, предложить и позвать: <b>I\'d like</b> (я бы хотел), <b>Would you like…?</b> (не хотите ли), повелительное наклонение (<i>Sit down. Don\'t worry.</i>) и <b>Let\'s</b> (давай).',
        sections: [
            { r: 'would-like', h: 'I\'d like', sum: 'Would like = хотел бы (вежливо): I\'d like a coffee. I\'d like to book a table (с to перед глаголом).',
              html: `<p>I'<b>d like</b> a coffee, please. I'<b>d like to</b> book a table.</p>
                <p>Перед глаголом — to: <s>I would like go</s> → I'd like <b>to</b> go.</p>` },
            { r: 'like-vs', h: 'Like или would like', sum: 'I like = мне нравится вообще. I\'d like = хочу сейчас.',
              html: `<p>I <b>like</b> tea. (вообще люблю)<br>I'<b>d like</b> a tea, please. (сейчас хочу)<br>Do you like coffee? (нравится ли вообще) / Would you like a coffee? (предложение)</p>` },
            { r: 'offer', h: 'Would you like…?', sum: 'Предложение: Would you like + существительное или + to + глагол: Would you like some tea? Would you like to come?',
              html: `<p><b>Would you like</b> some tea? — Yes, please. / No, thank you.<br><b>Would you like to</b> come to dinner?</p>` },
            { r: 'imperative', h: 'Повелительное наклонение', sum: 'Начальная форма глагола: Sit down. Отрицание — Don\'t + глагол: Don\'t worry.',
              html: `<p><b>Sit</b> down. <b>Open</b> the door, please. <b>Don't worry</b>. <b>Don't be</b> late.</p>
                <p>Please смягчает просьбу: Please <b>wait</b> here.</p>` },
            { r: 'lets', h: 'Let\'s', sum: 'Let\'s + глагол = давай(те): Let\'s go. Отрицание — Let\'s not…',
              html: `<p><b>Let's</b> go. <b>Let's</b> have a break. <b>Let's not</b> argue.</p>
                <p>Нельзя: <s>Let's to go</s>, <s>Let's we go</s>.</p>` },
            { r: 'polite', h: 'Вежливые просьбы', sum: 'Вместо «Give me…» — Can I have…? / Could I have…? / Could you…?',
              html: `<p><b>Can I have</b> the bill, please? <b>Could I have</b> a glass of water? <b>Could you</b> call me back?</p>` }
        ],
        examples: [
            { en: "I'd like a cappuccino and a croissant, please.", ru: 'Мне капучино и круассан, пожалуйста.' },
            { en: 'Would you like to go for a walk?', ru: 'Хочешь прогуляться?' },
            { en: "Don't forget your keys!", ru: 'Не забудь ключи!' },
            { en: "Let's meet at the station at ten.", ru: 'Давай встретимся на вокзале в десять.' },
            { en: 'Could I have the menu, please?', ru: 'Можно меню, пожалуйста?' }
        ],
        mistakes: [
            { bad: 'I would like go.', good: "I'd like to go.", why: 'Перед глаголом нужно to.' },
            { bad: 'Do you like a coffee? (предлагая)', good: 'Would you like a coffee?', why: 'Предложение — Would you like…?' },
            { bad: 'Not worry!', good: "Don't worry!", why: 'Отрицание — Don\'t.' },
            { bad: "Let's to go.", good: "Let's go.", why: 'После let\'s — без to.' }
        ],
        ex: [
            { t: 'choice', r: 'would-like', q: 'I ___ a cup of tea, please.', opts: ["'d like", 'like', "'m like"], a: 0, hint: 'Вежливо прошу сейчас.', why: 'I\'d like a cup of tea.' },
            { t: 'choice', r: 'offer', q: '___ you like some more cake?', opts: ['Would', 'Do', 'Are'], a: 0, hint: 'Предлагаем.', why: 'Would you like…? — предложение.' },
            { t: 'error', r: 'would-like', q: 'I would like go to Paris.', a: [3], fix: 'to go', hint: 'Что нужно перед глаголом после would like?', why: 'I would like to go to Paris.' },
            { t: 'choice', r: 'imperative', q: "___ worry, everything will be fine.", opts: ["Don't", 'Not', 'No'], a: 0, hint: 'Отрицание в повелительном.', why: 'Don\'t worry.' },
            { t: 'choice', r: 'lets', q: "It's late. ___ go home.", opts: ["Let's", 'Let us to', "Let's to"], a: 0, hint: '«Давай» + глагол без to.', why: 'Let\'s go home.' },
            { t: 'error', r: 'lets', q: "Let's to watch a film.", a: [1], fix: '(лишнее слово — убрать to)', hint: 'Нужно ли to после let\'s?', why: 'Let\'s watch a film.' },
            { t: 'choice', r: 'like-vs', q: '___ coffee? — Yes, I drink it every day.', opts: ['Do you like', 'Would you like', 'You like'], a: 0, hint: 'Ответ — про привычку, а не про «сейчас».', why: 'Нравится ли вообще → Do you like…?' },
            { t: 'transform', r: 'would-like', task: 'Сделайте вежливой с would like', q: 'I want a table for two.', a: ["I'd like a table for two.", 'I would like a table for two.'], hint: 'Want → \'d like.', why: 'I\'d like a table for two.' },
            { t: 'translate', r: 'imperative', ru: 'Не открывай окно.', a: ["Don't open the window", 'Do not open the window', "Please don't open the window", "Don't open the window, please"], hint: 'Don\'t + глагол.', why: 'Don\'t open the window.' },
            { t: 'gap', r: 'offer', q: 'Would you like ___ (come) to dinner on Friday?', a: ['to come'], hint: 'После would like перед глаголом нужно…', why: 'Would you like to come…?' },
            { t: 'order', r: 'lets', ru: 'Давай не будем спорить.', a: "Let's not argue.", hint: 'Let\'s + not + глагол.', why: 'Let\'s not argue.' },
            { t: 'choice', r: 'polite', q: '___ I have the bill, please?', opts: ['Can', 'Do', 'Would'], a: 0, hint: 'Вежливая просьба «можно мне…».', why: 'Can I have the bill, please?' },
            { t: 'listen', r: 'offer', a: 'Would you like to join us?', hint: 'Приглашение.', why: 'Would you like to + глагол.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'passive-simple', level: 'A2',
        title: 'Пассив: is done / was done',
        sub: 'Дом построили, здесь говорят по-английски',
        intro: 'Пассив нужен, когда важно <b>что сделали</b>, а не <b>кто</b>: <i>The house was built in 1990</i> — «дом построили (был построен) в 1990-м». По-русски это часто безличное «построили, говорят, сделано». Формула простая: <b>be + 3-я форма глагола</b>.',
        sections: [
            { r: 'idea', h: 'Зачем пассив', sum: 'Пассив — когда важен предмет и действие, а исполнитель неважен или неизвестен: The office is cleaned every day.',
              html: `<p>Актив: Someone <b>cleans</b> the office every day. (кто-то убирает)<br>Пассив: The office <b>is cleaned</b> every day. (офис убирают)</p>
                <p>Русские «убирают, построили, говорят» без подлежащего часто переводятся пассивом.</p>` },
            { r: 'form-pres', h: 'Настоящее: am / is / are + V3', sum: 'Present Simple Passive: am / is / are + V3: English is spoken here. Cars are made here.',
              html: `<p>English <b>is spoken</b> here. These phones <b>are made</b> in Korea. I <b>am paid</b> every month.</p>
                <p>Is или are — по подлежащему: The window <b>is</b> cleaned / The windows <b>are</b> cleaned.</p>` },
            { r: 'form-past', h: 'Прошедшее: was / were + V3', sum: 'Past Simple Passive: was / were + V3: The bridge was built in 1900. We were invited.',
              html: `<p>The bridge <b>was built</b> in 1900. We <b>were invited</b> to the wedding. I <b>was born</b> in Tver.</p>` },
            { r: 'v3', h: '3-я форма глагола', sum: 'V3: правильные глаголы + -ed (cleaned), неправильные — 3-я форма (written, built, made, stolen).',
              html: `<p>clean → clean<b>ed</b>, invite → invit<b>ed</b><br>write → <b>written</b>, build → <b>built</b>, make → <b>made</b>, steal → <b>stolen</b>, speak → <b>spoken</b></p>
                <p>Не путайте 2-ю и 3-ю формы: <s>was stole</s> → was <b>stolen</b>.</p>` },
            { r: 'by', h: 'By — кем', sum: 'Если исполнитель важен — by: The book was written by Tolstoy.',
              html: `<p>"War and Peace" was written <b>by</b> Tolstoy. The film was directed <b>by</b> a young director.</p>
                <p>Не <s>from</s> и не <s>of</s>.</p>` },
            { r: 'neg-q', h: 'Отрицание и вопрос', sum: 'Isn\'t / wasn\'t + V3; вопрос — is / was перед подлежащим: When was it built?',
              html: `<p>The letter <b>wasn't sent</b>. Breakfast <b>isn't included</b>.<br><b>Is</b> breakfast <b>included</b>? <b>When was</b> this church <b>built</b>? <b>Where were</b> you <b>born</b>?</p>` }
        ],
        examples: [
            { en: 'This cathedral was built in the 15th century.', ru: 'Этот собор построили в XV веке.' },
            { en: 'Is breakfast included in the price?', ru: 'Завтрак входит в стоимость?' },
            { en: 'The meeting was cancelled because of the snow.', ru: 'Встречу отменили из-за снегопада.' },
            { en: 'Russian is spoken by about 250 million people.', ru: 'На русском говорят около 250 миллионов человек.' },
            { en: 'My wallet was stolen on the metro.', ru: 'У меня украли кошелёк в метро.' }
        ],
        mistakes: [
            { bad: 'The house built in 1990.', good: 'The house was built in 1990.', why: 'Нужен was — без be пассива нет.' },
            { bad: 'English is speak here.', good: 'English is spoken here.', why: 'Нужна 3-я форма.' },
            { bad: 'It was written from Tolstoy.', good: 'It was written by Tolstoy.', why: 'Исполнитель — by.' },
            { bad: 'My phone was stole.', good: 'My phone was stolen.', why: 'Steal → stole → stolen.' }
        ],
        ex: [
            { t: 'choice', r: 'form-past', q: 'This bridge ___ in 1905.', opts: ['was built', 'built', 'is build'], a: 0, hint: 'Мост сам себя не строил, и это было давно.', why: 'Пассив в прошлом: was built.' },
            { t: 'choice', r: 'form-pres', q: 'English ___ in many countries.', opts: ['is spoken', 'speaks', 'is speaking'], a: 0, hint: 'Язык не говорит сам — на нём говорят.', why: 'Present Simple Passive: is spoken.' },
            { t: 'gap', r: 'form-pres', q: 'These cars ___ (make) in Germany.', a: ['are made'], hint: 'Cars — множественное, make — неправильный.', why: 'These cars are made in Germany.' },
            { t: 'error', r: 'v3', q: 'My bike was stole yesterday.', a: [3], fix: 'stolen', hint: 'Какая форма нужна после was?', why: 'Steal → stole → stolen: was stolen.' },
            { t: 'choice', r: 'by', q: 'The book was written ___ a young teacher.', opts: ['by', 'from', 'of'], a: 0, hint: 'Кем написана?', why: 'Исполнитель — by.' },
            { t: 'transform', r: 'idea', task: 'Перепишите в пассиве', q: 'Someone cleans the office every day.', a: ['The office is cleaned every day.'], hint: 'Начните с the office.', why: 'The office is cleaned every day.' },
            { t: 'choice', r: 'neg-q', q: 'When ___ this church built?', opts: ['was', 'did', 'is'], a: 0, hint: 'Пассив в прошлом, вопрос.', why: 'When was it built?' },
            { t: 'translate', r: 'form-past', ru: 'Этот дом построили в 1980 году.', a: ['This house was built in 1980', 'The house was built in 1980'], hint: '«Построили» без подлежащего — пассив.', why: 'This house was built in 1980.' },
            { t: 'error', r: 'form-pres', q: 'The windows is cleaned every week.', a: [2], fix: 'are', hint: 'Windows — сколько их?', why: 'The windows are cleaned.' },
            { t: 'gap', r: 'form-past', q: 'We ___ (invite) to the wedding last month.', a: ['were invited'], hint: 'We, прошлое, пассив.', why: 'We were invited.' },
            { t: 'transform', r: 'neg-q', task: 'Сделайте отрицание', q: 'The letter was sent.', a: ["The letter wasn't sent.", 'The letter was not sent.'], hint: 'Not после was.', why: 'The letter wasn\'t sent.' },
            { t: 'order', r: 'by', ru: 'Эту картину написал Пикассо.', a: 'This picture was painted by Picasso.', hint: 'Картина — подлежащее, Пикассо — после by.', why: 'This picture was painted by Picasso.' },
            { t: 'choice', r: 'form-pres', q: 'Paper ___ from wood.', opts: ['is made', 'makes', 'made'], a: 0, hint: 'Бумагу делают из дерева.', why: 'Paper is made from wood.' },
            { t: 'listen', r: 'form-past', a: 'The museum was opened in 2010.', hint: 'Музей открыли.', why: 'Was opened — пассив в прошлом.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'passive-other', level: 'B1',
        title: 'Пассив: is being done / has been done',
        sub: 'Машину ремонтируют, комнату уже убрали',
        intro: 'Пассив бывает в любом времени: «сейчас ремонтируют» — <b>is being repaired</b>, «уже убрали» — <b>has been cleaned</b>, «можно сделать» — <b>can be done</b>, «доставят» — <b>will be delivered</b>. Схема та же: нужная форма <b>be</b> + V3.',
        sections: [
            { r: 'cont', h: 'Сейчас: is being done', sum: 'Am / is / are being + V3 — делают прямо сейчас: My car is being repaired.',
              html: `<p>My car <b>is being repaired</b>. (сейчас ремонтируют)<br>A new road <b>is being built</b>.</p>
                <p>Без being получится «машина ремонтирует»: <s>My car is repairing</s>.</p>` },
            { r: 'perfect', h: 'Уже: has been done', sum: 'Have / has been + V3 — уже сделано, важен результат: The room has been cleaned.',
              html: `<p>The room <b>has been cleaned</b>. Your order <b>has been sent</b>. The tickets <b>have</b> already <b>been sold</b>.</p>` },
            { r: 'past-cont', h: 'Тогда: was being done', sum: 'Was / were being + V3 — делали в тот момент в прошлом: The road was being repaired.',
              html: `<p>The road <b>was being repaired</b> when we drove past.</p>` },
            { r: 'modal', h: 'С will, can, must', sum: 'Will / can / must / should + be + V3: It will be delivered. It can be done. It must be finished.',
              html: `<p>The parcel <b>will be delivered</b> tomorrow. This <b>can be done</b> online. The report <b>must be finished</b> by Friday.</p>
                <p>После be — V3: <s>can be do</s> → can be <b>done</b>.</p>` },
            { r: 'compare', h: 'Сводная таблица', sum: 'Пассив = be в нужном времени + V3: is done, was done, is being done, has been done, will be done.',
              html: `<table class="gr-table"><tr><th>Время</th><th>Пассив</th></tr>
                <tr><td>Present Simple</td><td>It <b>is made</b></td></tr>
                <tr><td>Past Simple</td><td>It <b>was made</b></td></tr>
                <tr><td>Present Continuous</td><td>It <b>is being made</b></td></tr>
                <tr><td>Present Perfect</td><td>It <b>has been made</b></td></tr>
                <tr><td>will / can / must</td><td>It <b>will / can / must be made</b></td></tr></table>` }
        ],
        examples: [
            { en: 'The kitchen is being painted, so we eat in the living room.', ru: 'На кухне идёт покраска, поэтому едим в гостиной.' },
            { en: 'Your package has been delivered.', ru: 'Ваша посылка доставлена.' },
            { en: 'The results will be announced next week.', ru: 'Результаты объявят на следующей неделе.' },
            { en: 'This can be done in five minutes.', ru: 'Это можно сделать за пять минут.' },
            { en: 'I felt like I was being watched.', ru: 'У меня было чувство, что за мной следят.' }
        ],
        mistakes: [
            { bad: 'My car is repairing.', good: 'My car is being repaired.', why: 'Машину ремонтируют — нужен being + V3.' },
            { bad: 'The room has cleaned.', good: 'The room has been cleaned.', why: 'Нужен been.' },
            { bad: 'It can be do.', good: 'It can be done.', why: 'После be — V3.' },
            { bad: 'It will finished tomorrow.', good: 'It will be finished tomorrow.', why: 'Нужен be.' }
        ],
        ex: [
            { t: 'choice', r: 'cont', q: "Sorry, the lift isn't working. It ___ repaired.", opts: ['is being', 'has', 'is'], a: 0, hint: 'Ремонтируют прямо сейчас.', why: 'Is being repaired — пассив в Continuous.' },
            { t: 'choice', r: 'perfect', q: 'Good news! Your order ___ sent.', opts: ['has been', 'has being', 'is been'], a: 0, hint: 'Уже отправлен, важен результат.', why: 'Has been sent.' },
            { t: 'gap', r: 'cont', q: 'A new school ___ (build) in our street at the moment.', a: ['is being built'], hint: 'At the moment + пассив.', why: 'Is being built.' },
            { t: 'error', r: 'cont', q: 'My car is repairing at the garage.', a: [3], fix: 'being repaired', hint: 'Машина сама себя ремонтирует?', why: 'My car is being repaired.' },
            { t: 'choice', r: 'modal', q: 'This problem can ___ solved easily.', opts: ['be', 'been', 'being'], a: 0, hint: 'После can — начальная форма.', why: 'Can be solved.' },
            { t: 'gap', r: 'perfect', q: 'The tickets ___ (already / sell).', a: ['have already been sold'], hint: 'Have + already + been + V3.', why: 'The tickets have already been sold.' },
            { t: 'transform', r: 'perfect', task: 'Перепишите в пассиве', q: 'They have cancelled the flight.', a: ['The flight has been cancelled.', 'The flight has been canceled.'], hint: 'Flight — подлежащее, has been + V3.', why: 'The flight has been cancelled.' },
            { t: 'error', r: 'modal', q: 'The report must be finish by Friday.', a: [4], fix: 'finished', hint: 'Какая форма после be?', why: 'Must be finished.' },
            { t: 'choice', r: 'past-cont', q: 'The road ___ being repaired when we drove past.', opts: ['was', 'is', 'has'], a: 0, hint: 'Это было в прошлом.', why: 'Was being repaired.' },
            { t: 'translate', r: 'modal', ru: 'Посылку доставят завтра.', a: ['The parcel will be delivered tomorrow', 'The package will be delivered tomorrow'], hint: '«Доставят» без подлежащего — пассив с will.', why: 'The parcel will be delivered tomorrow.' },
            { t: 'transform', r: 'perfect', task: 'Сделайте вопрос', q: 'The room has been cleaned.', a: ['Has the room been cleaned?'], hint: 'Has встаёт первым.', why: 'Has the room been cleaned?' },
            { t: 'order', r: 'cont', ru: 'За нами следят.', a: 'We are being watched.', hint: 'Следят прямо сейчас.', why: 'We are being watched.' },
            { t: 'choice', r: 'perfect', q: "All the cake ___ eaten. There's nothing left.", opts: ['has been', 'is being', 'was be'], a: 0, hint: 'Результат — ничего не осталось.', why: 'Has been eaten.' },
            { t: 'listen', r: 'perfect', a: 'Your application has been accepted.', hint: 'Заявку уже приняли.', why: 'Has been accepted.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'aux-verbs', level: 'A2',
        title: 'Be, have, do как вспомогательные',
        sub: 'Do you…? Are you…? Have you…?',
        intro: 'Вопросы и отрицания в английском строятся с помощью <b>вспомогательного глагола</b>. Какой взять — зависит от времени: <b>do / does / did</b> для Simple, <b>be</b> для Continuous и пассива, <b>have</b> для Perfect. Если это понять, большинство ошибок в вопросах исчезает.',
        sections: [
            { r: 'which', h: 'Какой вспомогательный', sum: 'Do / does / did — Present и Past Simple; am / is / are / was / were — Continuous и пассив; have / has — Perfect.',
              html: `<table class="gr-table"><tr><th>Время</th><th>Вопрос</th><th>Отрицание</th></tr>
                <tr><td>Present / Past Simple</td><td><b>Do</b> you work? <b>Did</b> you go?</td><td>I <b>don't</b> know. He <b>didn't</b> come.</td></tr>
                <tr><td>Continuous</td><td><b>Are</b> you working?</td><td>She <b>isn't</b> listening.</td></tr>
                <tr><td>Perfect</td><td><b>Have</b> you seen it?</td><td>We <b>haven't</b> decided.</td></tr>
                <tr><td>Пассив</td><td><b>Was</b> it built?</td><td>It <b>isn't</b> made here.</td></tr></table>` },
            { r: 'simple', h: 'Simple — do / does / did', sum: 'В Present и Past Simple вопросы и отрицания — с do / does / did, глагол в начальной форме.',
              html: `<p><b>Do</b> you like it? <b>Does</b> she work here? <b>Did</b> they call?<br>I <b>don't</b> know. He <b>doesn't</b> eat meat. We <b>didn't</b> see it.</p>` },
            { r: 'cont', h: 'Continuous — be', sum: 'В Continuous вспомогательный — am / is / are / was / were, глагол с -ing; do не нужен.',
              html: `<p><b>Are</b> you listening? <b>Was</b> it raining? He <b>isn't</b> working today.</p>
                <p><s>Does he working?</s> → <b>Is</b> he working?</p>` },
            { r: 'perfect', h: 'Perfect — have', sum: 'В Perfect вспомогательный — have / has, глагол в 3-й форме.',
              html: `<p><b>Have</b> you <b>seen</b> my keys? She <b>hasn't called</b>. <b>Has</b> he <b>finished</b>?</p>
                <p><s>Have you saw</s> → Have you <b>seen</b>.</p>` },
            { r: 'be-main', h: 'Be как основной глагол', sum: 'Если be — основной глагол (Are you tired? I wasn\'t there), do не нужен.',
              html: `<p><b>Are</b> you tired? <b>Was</b> she at home? I <b>wasn't</b> there.</p>
                <p><s>Do you are tired?</s> <s>Did you were…?</s></p>` },
            { r: 'one', h: 'Время показывает только вспомогательный', sum: 'После do / does / did глагол без -s и без прошедшего времени: Does she work? Did you go?',
              html: `<p><s>Does she works?</s> → Does she <b>work</b>?<br><s>Did you went?</s> → Did you <b>go</b>?</p>` }
        ],
        examples: [
            { en: 'Do you know what time it is?', ru: 'Ты знаешь, который час?' },
            { en: "She isn't answering her phone.", ru: 'Она не отвечает на звонки.' },
            { en: "Have you ever been to Murmansk?", ru: 'Ты когда-нибудь был в Мурманске?' },
            { en: "We didn't have time to say goodbye.", ru: 'Мы не успели попрощаться.' },
            { en: 'Was the hotel expensive?', ru: 'Отель был дорогой?' }
        ],
        mistakes: [
            { bad: 'Do you are tired?', good: 'Are you tired?', why: 'С be do не нужен.' },
            { bad: 'Did she went?', good: 'Did she go?', why: 'После did — начальная форма.' },
            { bad: 'Does he working?', good: 'Is he working?', why: 'Continuous — с be.' },
            { bad: 'Have you saw it?', good: 'Have you seen it?', why: 'После have — 3-я форма.' }
        ],
        ex: [
            { t: 'choice', r: 'simple', q: '___ you like spicy food?', opts: ['Do', 'Are', 'Have'], a: 0, hint: 'Like — Present Simple.', why: 'Present Simple → Do you like…?' },
            { t: 'choice', r: 'cont', q: '___ she working today?', opts: ['Is', 'Does', 'Has'], a: 0, hint: 'Глагол с -ing.', why: 'Continuous → Is she working?' },
            { t: 'choice', r: 'perfect', q: '___ they finished yet?', opts: ['Have', 'Did', 'Are'], a: 0, hint: 'Finished + yet — какое время?', why: 'Present Perfect → Have they finished?' },
            { t: 'choice', r: 'be-main', q: '___ you at home yesterday?', opts: ['Were', 'Did', 'Had'], a: 0, hint: 'Здесь нет другого глагола, кроме be.', why: 'Be — основной глагол → Were you…?' },
            { t: 'error', r: 'cont', q: 'Does he working now?', a: [0], fix: 'Is', hint: 'Working — какое время?', why: 'Continuous → Is he working now?' },
            { t: 'gap', r: 'simple', q: 'I ___ (not) understand this word.', a: ["don't", 'do not'], hint: 'Present Simple, I.', why: 'I don\'t understand.' },
            { t: 'gap', r: 'cont', q: 'She ___ (not) listening to me.', a: ["isn't", 'is not', "'s not"], hint: 'Listening — Continuous.', why: 'She isn\'t listening.' },
            { t: 'error', r: 'perfect', q: 'Have you saw my keys?', a: [2], fix: 'seen', hint: 'Какая форма после have?', why: 'Have you seen my keys?' },
            { t: 'transform', r: 'simple', task: 'Сделайте вопрос', q: 'They live in Omsk.', a: ['Do they live in Omsk?'], hint: 'Present Simple → do.', why: 'Do they live in Omsk?' },
            { t: 'transform', r: 'perfect', task: 'Сделайте вопрос', q: 'He has lost his phone.', a: ['Has he lost his phone?'], hint: 'Has встаёт первым.', why: 'Has he lost his phone?' },
            { t: 'translate', r: 'perfect', ru: 'Она (ещё) не звонила.', a: ["She hasn't called", 'She has not called', "She hasn't called yet", 'She has not called yet', "She hasn't phoned", "She hasn't rung"], hint: 'Результат к настоящему моменту.', why: 'She hasn\'t called.' },
            { t: 'order', r: 'simple', ru: 'Где ты работаешь?', a: 'Where do you work?', hint: 'Where + do + you + …', why: 'Where do you work?' },
            { t: 'error', r: 'one', q: 'Did you went to the party?', a: [2], fix: 'go', hint: 'Прошедшее время уже показал did.', why: 'Did you go to the party?' },
            { t: 'listen', r: 'simple', a: "Why didn't you tell me?", hint: 'Вопрос с why и отрицанием.', why: 'Why + didn\'t + you + tell.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'short-answers', level: 'A2',
        title: 'Краткие ответы и переспросы: I am / Are you?',
        sub: 'Yes, I do. — Правда? — Do you?',
        intro: 'По-английски на вопрос редко отвечают просто «Yes» или полным предложением. Обычно — <b>кратким ответом</b> с вспомогательным глаголом: <i>Do you like it? — Yes, I do.</i> Тот же приём работает в переспросах (<i>Are you?</i> — «Правда?») и чтобы не повторять глагол.',
        sections: [
            { r: 'short', h: 'Краткий ответ', sum: 'Yes / No + подлежащее + вспомогательный глагол из вопроса: Do you like it? — Yes, I do. Have you finished? — No, I haven\'t.',
              html: `<table class="gr-table"><tr><th>Вопрос</th><th>Ответ</th></tr>
                <tr><td>Do you speak English?</td><td>Yes, I <b>do</b>. / No, I <b>don't</b>.</td></tr>
                <tr><td>Is she at home?</td><td>Yes, she <b>is</b>. / No, she <b>isn't</b>.</td></tr>
                <tr><td>Have you seen it?</td><td>Yes, I <b>have</b>. / No, I <b>haven't</b>.</td></tr>
                <tr><td>Can you swim?</td><td>Yes, I <b>can</b>. / No, I <b>can't</b>.</td></tr></table>` },
            { r: 'no-short', h: '«Да» без сокращений', sum: 'В утвердительном кратком ответе не сокращают: Yes, I am / Yes, she has (не Yes, I\'m).',
              html: `<p>Are you ready? — Yes, I <b>am</b>. (не <s>Yes, I'm</s>)<br>Has she left? — Yes, she <b>has</b>. (не <s>Yes, she's</s>)</p>` },
            { r: 'echo', h: 'Переспрос «Правда?»', sum: 'Реакция-переспрос: вспомогательный + подлежащее: I\'m tired. — Are you? She\'s got a new job. — Has she?',
              html: `<p>I'm tired. — <b>Are you</b>?<br>I like jazz. — <b>Do you</b>? Me too!<br>Kate has got a new job. — <b>Has she</b>? Great!<br>I didn't sleep at all. — <b>Didn't you</b>?</p>` },
            { r: 'avoid-repeat', h: 'Без повтора глагола', sum: 'Чтобы не повторять глагол, хватает вспомогательного: I don\'t like tea, but my wife does. He can swim, but I can\'t.',
              html: `<p>I don't eat meat, but my brother <b>does</b>.<br>She can drive, but I <b>can't</b>.<br>They haven't been to Italy, but we <b>have</b>.</p>` },
            { r: 'think', h: 'I think so / I hope not', sum: 'Ответы без повтора: I think so, I hope so, I hope not, I\'m afraid not, I don\'t think so.',
              html: `<p>Is it going to rain? — I <b>hope not</b>.<br>Will she come? — I <b>think so</b>. / I <b>don't think so</b>.<br>Is there any milk left? — I'm <b>afraid not</b>.</p>` },
            { r: 'tags', h: 'Хвостики …, aren\'t you?', sum: 'Хвостик «не так ли?»: утверждение → отрицательный хвост (You\'re tired, aren\'t you?), отрицание → положительный (She doesn\'t smoke, does she?).',
              html: `<p>You're from Kazan, <b>aren't you</b>? It's cold today, <b>isn't it</b>?<br>She doesn't smoke, <b>does she</b>? You haven't seen it, <b>have you</b>?</p>` }
        ],
        examples: [
            { en: "Do you need help? — No, I don't, thanks.", ru: 'Тебе помочь? — Нет, спасибо.' },
            { en: "I've never been to the sea. — Haven't you? Really?", ru: 'Я никогда не был на море. — Правда?' },
            { en: "I can't come tomorrow, but Anna can.", ru: 'Я завтра не могу прийти, а Анна может.' },
            { en: "Is the shop still open? — I think so.", ru: 'Магазин ещё открыт? — Думаю, да.' },
            { en: "It's a beautiful day, isn't it?", ru: 'Чудесный день, правда?' }
        ],
        mistakes: [
            { bad: 'Do you like it? — Yes, I like.', good: 'Yes, I do.', why: 'Краткий ответ — с вспомогательным.' },
            { bad: 'Are you ready? — Yes, I\'m.', good: 'Yes, I am.', why: 'В «да»-ответе не сокращают.' },
            { bad: "I'm hungry. — Do you?", good: 'Are you?', why: 'Переспрос повторяет глагол фразы: am → are.' },
            { bad: 'Have you got a car? — Yes, I do.', good: 'Yes, I have.', why: 'Вопрос с have got → ответ с have.' }
        ],
        ex: [
            { t: 'choice', r: 'short', q: 'Do you speak French? — Yes, I ___.', opts: ['do', 'speak', 'am'], a: 0, hint: 'Какой вспомогательный в вопросе?', why: 'Do you…? — Yes, I do.' },
            { t: 'choice', r: 'short', q: 'Is she your sister? — No, she ___.', opts: ["isn't", "doesn't", 'not'], a: 0, hint: 'Вопрос с is.', why: 'Is she…? — No, she isn\'t.' },
            { t: 'choice', r: 'no-short', q: 'Have you finished? — Yes, I ___.', opts: ['have', "'ve", 'did'], a: 0, hint: 'В «да»-ответе не сокращают.', why: 'Yes, I have.' },
            { t: 'choice', r: 'echo', q: "I'm really tired. — ___ you? Go to bed then.", opts: ['Are', 'Do', 'Have'], a: 0, hint: 'Фраза с am → переспрос с…', why: 'I\'m tired. — Are you?' },
            { t: 'choice', r: 'echo', q: "Kate has got a new job. — ___ she? That's great!", opts: ['Has', 'Does', 'Is'], a: 0, hint: 'Фраза с has got.', why: 'Has she?' },
            { t: 'error', r: 'short', q: 'Can you swim? — Yes, I swim.', a: [6], fix: 'can', hint: 'Какой глагол был в вопросе?', why: 'Can you swim? — Yes, I can.' },
            { t: 'gap', r: 'avoid-repeat', q: "I don't eat meat, but my brother ___.", a: ['does'], hint: 'Не повторяйте eats — замените вспомогательным.', why: '…but my brother does.' },
            { t: 'gap', r: 'short', q: 'Did you see the match? — No, I ___.', a: ["didn't", 'did not'], hint: 'Вопрос с did.', why: 'No, I didn\'t.' },
            { t: 'choice', r: 'tags', q: "You're from Kazan, ___?", opts: ["aren't you", "don't you", "isn't it"], a: 0, hint: 'Утверждение с are → отрицательный хвост.', why: 'You\'re…, aren\'t you?' },
            { t: 'choice', r: 'think', q: 'Is it going to rain? — I hope ___.', opts: ['not', 'no', "don't"], a: 0, hint: '«Надеюсь, нет».', why: 'I hope not.' },
            { t: 'transform', r: 'short', task: 'Дайте краткий утвердительный ответ', q: 'Does she work here?', a: ['Yes, she does.'], hint: 'Yes + she + вспомогательный.', why: 'Yes, she does.' },
            { t: 'transform', r: 'short', task: 'Дайте краткий отрицательный ответ', q: 'Were they at home?', a: ["No, they weren't.", 'No, they were not.'], hint: 'No + they + were + not.', why: 'No, they weren\'t.' },
            { t: 'order', r: 'avoid-repeat', ru: 'Она умеет водить, а я нет.', a: "She can drive, but I can't.", hint: 'Во второй части хватит can\'t.', why: 'She can drive, but I can\'t.' },
            { t: 'listen', r: 'echo', a: "I love this song. — Do you? I don't.", hint: 'Переспрос и краткий ответ.', why: 'Do you? — переспрос; I don\'t — без повтора глагола.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'so-neither', level: 'A2',
        title: 'Too / either, so am I / neither do I',
        sub: 'Я тоже. Я тоже нет.',
        intro: 'Русское «тоже» в английском бывает разным. В утверждениях — <b>too</b> или <b>So do I</b>, в отрицаниях — <b>either</b> или <b>Neither do I</b>. А вспомогательный глагол берётся из фразы собеседника.',
        sections: [
            { r: 'too', h: 'Too — тоже', sum: 'Too — «тоже» в утвердительном предложении, ставится в конце: I\'m hungry too.',
              html: `<p>I'm hungry. — I'm hungry <b>too</b>.<br>She likes jazz, and I like it <b>too</b>.</p>` },
            { r: 'either', h: 'Either — тоже не', sum: 'Either — «тоже не» в отрицательном предложении: I don\'t like it either (не too).',
              html: `<p>I don't like horror films. — I don't like them <b>either</b>.<br>He can't swim, and I can't <b>either</b>.</p>
                <p><s>I don't like it too</s> — ошибка.</p>` },
            { r: 'so', h: 'So + вспомогательный + I', sum: '«Я тоже»: So + вспомогательный + подлежащее: So am I, So do I, So have I.',
              html: `<p>I'm tired. — <b>So am I</b>.<br>I like jazz. — <b>So do I</b>.<br>I've been to Rome. — <b>So have I</b>.</p>
                <p>Порядок обратный: <s>So I do</s> → So <b>do I</b>.</p>` },
            { r: 'neither', h: 'Neither + вспомогательный + I', sum: '«Я тоже не»: Neither / Nor + вспомогательный + подлежащее: Neither can I, Neither did I.',
              html: `<p>I can't swim. — <b>Neither can I</b>.<br>I didn't go. — <b>Neither did I</b>.<br>I haven't seen it. — <b>Nor have I</b>.</p>
                <p>После neither глагол утвердительный: <s>Neither can't I</s>.</p>` },
            { r: 'aux', h: 'Какой вспомогательный', sum: 'Вспомогательный берём из фразы собеседника: am → am, like → do, went → did, can → can, have been → have.',
              html: `<table class="gr-table"><tr><th>Собеседник</th><th>«Я тоже» / «Я тоже нет»</th></tr>
                <tr><td>I'm cold.</td><td>So <b>am</b> I.</td></tr>
                <tr><td>I live here.</td><td>So <b>do</b> I.</td></tr>
                <tr><td>She works here.</td><td>So <b>does</b> he.</td></tr>
                <tr><td>I went home.</td><td>So <b>did</b> I.</td></tr>
                <tr><td>We were late.</td><td>So <b>were</b> we.</td></tr>
                <tr><td>I can't drive.</td><td>Neither <b>can</b> I.</td></tr></table>` },
            { r: 'me-too', h: 'Me too / Me neither', sum: 'В разговоре можно проще: Me too («я тоже») и Me neither («я тоже нет»).',
              html: `<p>I love pizza. — <b>Me too</b>!<br>I don't like Mondays. — <b>Me neither</b>.</p>` }
        ],
        examples: [
            { en: "I'm a bit nervous. — So am I.", ru: 'Я немного нервничаю. — Я тоже.' },
            { en: "I don't eat sugar. — Neither do I.", ru: 'Я не ем сахар. — Я тоже.' },
            { en: "My sister lives in Perm, and my parents do too.", ru: 'Сестра живёт в Перми, и родители тоже.' },
            { en: "I haven't finished either.", ru: 'Я тоже ещё не закончил.' },
            { en: "I didn't like the film. — Me neither.", ru: 'Мне фильм не понравился. — Мне тоже.' }
        ],
        mistakes: [
            { bad: "I don't like it too.", good: "I don't like it either.", why: 'В отрицании — either.' },
            { bad: 'I like tea. — So I do.', good: 'So do I.', why: 'После so — обратный порядок.' },
            { bad: "I can't drive. — Neither I can.", good: 'Neither can I.', why: 'После neither — обратный порядок.' },
            { bad: "I'm cold. — So do I.", good: 'So am I.', why: 'Вспомогательный — из фразы собеседника (am).' }
        ],
        ex: [
            { t: 'choice', r: 'aux', q: "I'm hungry. — So ___ I.", opts: ['am', 'do', 'have'], a: 0, hint: 'У собеседника — am.', why: 'I\'m… — So am I.' },
            { t: 'choice', r: 'aux', q: 'I like this film. — So ___ I.', opts: ['do', 'am', 'like'], a: 0, hint: 'Like — Present Simple.', why: 'Present Simple → So do I.' },
            { t: 'choice', r: 'neither', q: "I can't swim. — Neither ___ I.", opts: ['can', "can't", 'do'], a: 0, hint: 'После neither — без not.', why: 'Neither can I.' },
            { t: 'choice', r: 'neither', q: "I didn't sleep well. — Neither ___ I.", opts: ['did', "didn't", 'was'], a: 0, hint: 'Didn\'t → после neither без not.', why: 'Neither did I.' },
            { t: 'choice', r: 'either', q: "She doesn't eat fish, and I don't eat it ___.", opts: ['either', 'too', 'neither'], a: 0, hint: 'Предложение отрицательное.', why: 'В отрицании — either.' },
            { t: 'error', r: 'either', q: "I don't like horror films too.", a: [5], fix: 'either', hint: 'Предложение отрицательное.', why: 'I don\'t like horror films either.' },
            { t: 'gap', r: 'aux', q: "I've been to Paris. — So ___ I.", a: ['have'], hint: 'У собеседника — have been.', why: 'So have I.' },
            { t: 'error', r: 'aux', q: "I'm cold. — So do I.", a: [4], fix: 'am', hint: 'Какой глагол у собеседника?', why: 'I\'m cold. — So am I.' },
            { t: 'choice', r: 'aux', q: 'We were late. — So ___ we.', opts: ['were', 'was', 'did'], a: 0, hint: 'Were → ?', why: 'So were we.' },
            { t: 'transform', r: 'so', task: 'Ответьте «я тоже» с so', q: 'I live in Moscow.', a: ['So do I.'], hint: 'Live — Present Simple.', why: 'So do I.' },
            { t: 'transform', r: 'neither', task: 'Ответьте «я тоже нет» с neither', q: "I haven't seen it.", a: ['Neither have I.', 'Nor have I.'], hint: 'Haven\'t → have, обратный порядок.', why: 'Neither have I.' },
            { t: 'order', r: 'either', ru: 'Я тоже не знаю.', a: "I don't know either.", hint: '«Тоже не» в конце предложения.', why: 'I don\'t know either.' },
            { t: 'listen', r: 'so', a: 'I love winter. — So do I!', hint: '«Я тоже!»', why: 'Love — Present Simple → So do I.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'questions', level: 'A1',
        title: 'Вопросы и отрицания: порядок слов',
        sub: 'Где ты живёшь? Почему она плачет?',
        intro: 'В русском вопрос можно задать одной интонацией: «Ты работаешь?». В английском так нельзя — нужен <b>вспомогательный глагол перед подлежащим</b>: <i>Do you work?</i> Порядок слов в вопросе — главное, что нужно запомнить.',
        sections: [
            { r: 'order', h: 'Общий вопрос (да / нет)', sum: 'Вспомогательный + подлежащее + глагол: Do you work? Is she coming? Have they left? Can you swim?',
              html: `<table class="gr-table"><tr><th>Вспом.</th><th>Подлежащее</th><th>Глагол…</th></tr>
                <tr><td>Do</td><td>you</td><td>work here?</td></tr>
                <tr><td>Is</td><td>she</td><td>coming?</td></tr>
                <tr><td>Have</td><td>they</td><td>left?</td></tr>
                <tr><td>Can</td><td>you</td><td>swim?</td></tr></table>` },
            { r: 'wh', h: 'Вопрос со словом where, why…', sum: 'Вопросительное слово + вспомогательный + подлежащее + глагол: Where do you live? Why is she crying?',
              html: `<p><b>Where do</b> you live? <b>What is</b> she doing? <b>When did</b> they arrive? <b>Why have</b> you stopped?</p>
                <p><s>Where you live?</s> <s>Why she is crying?</s> — вспомогательный обязательно перед подлежащим.</p>` },
            { r: 'neg', h: 'Отрицание', sum: 'Подлежащее + вспомогательный + not + глагол: I don\'t know. She isn\'t coming. We haven\'t decided.',
              html: `<p>I <b>don't</b> know. She <b>isn't</b> coming. We <b>haven't</b> decided. He <b>can't</b> swim.</p>
                <p><s>I not know</s> — not не ставится без вспомогательного.</p>` },
            { r: 'neg-q', h: 'Отрицательный вопрос', sum: 'Don\'t you…? Isn\'t she…? — «Разве не…?», удивление. Отвечаем по факту: Don\'t you like it? — No (не нравится).',
              html: `<p><b>Don't you</b> like coffee? (Разве ты не любишь кофе?) — No, I don't. (не люблю)<br><b>Isn't</b> she coming? <b>Haven't</b> you finished yet?</p>` },
            { r: 'intonation', h: 'Интонационный вопрос', sum: 'Русский вопрос интонацией «Ты любишь кофе?» по-английски — со вспомогательным: Do you like coffee?',
              html: `<p>«Ты любишь кофе?» → <b>Do</b> you like coffee?<br>«Он дома?» → <b>Is</b> he at home?</p>
                <p>«You like coffee?» встречается в живой речи как удивлённый переспрос, но обычный вопрос — с do.</p>` }
        ],
        examples: [
            { en: 'Where do your parents live?', ru: 'Где живут твои родители?' },
            { en: 'Why is the shop closed today?', ru: 'Почему магазин сегодня закрыт?' },
            { en: "I don't know where he is.", ru: 'Я не знаю, где он.' },
            { en: "Haven't you seen this film? It's great!", ru: 'Ты не видел этот фильм? Он отличный!' },
            { en: 'What did you have for breakfast?', ru: 'Что ты ел на завтрак?' }
        ],
        mistakes: [
            { bad: 'Where you live?', good: 'Where do you live?', why: 'Нужен вспомогательный do.' },
            { bad: 'Why she is crying?', good: 'Why is she crying?', why: 'Is перед подлежащим.' },
            { bad: 'You like coffee?', good: 'Do you like coffee?', why: 'Обычный вопрос — с do.' },
            { bad: 'I not know.', good: "I don't know.", why: 'Not — только со вспомогательным.' }
        ],
        ex: [
            { t: 'choice', r: 'wh', q: 'Where ___?', opts: ['do you live', 'you live', 'you do live'], a: 0, hint: 'Вспомогательный — перед подлежащим.', why: 'Where do you live?' },
            { t: 'choice', r: 'wh', q: 'Why ___ crying?', opts: ['is she', 'she is', 'does she'], a: 0, hint: 'Crying — Continuous.', why: 'Why is she crying?' },
            { t: 'error', r: 'wh', q: 'What time you get up?', a: [2], fix: 'do you', hint: 'Чего не хватает перед you?', why: 'What time do you get up?' },
            { t: 'choice', r: 'order', q: '___ you finished your homework?', opts: ['Have', 'Do', 'Are'], a: 0, hint: 'Finished — 3-я форма.', why: 'Have you finished…?' },
            { t: 'order', r: 'wh', ru: 'Когда они приехали?', a: 'When did they arrive?', hint: 'When + did + they + …', why: 'When did they arrive?' },
            { t: 'error', r: 'neg', q: 'I not know the answer.', a: [1], fix: "don't", hint: 'Not без вспомогательного?', why: 'I don\'t know the answer.' },
            { t: 'transform', r: 'order', task: 'Сделайте вопрос', q: 'She works in a hospital.', a: ['Does she work in a hospital?'], hint: 'Does + she + work.', why: 'Does she work in a hospital?' },
            { t: 'transform', r: 'wh', task: 'Задайте вопрос со словом where', q: 'They live in Kazan.', a: ['Where do they live?'], hint: 'Where + do + they…', why: 'Where do they live?' },
            { t: 'translate', r: 'intonation', ru: 'Ты любишь кофе?', a: ['Do you like coffee?', 'Do you love coffee?'], hint: 'Нужен вспомогательный.', why: 'Do you like coffee?' },
            { t: 'choice', r: 'neg-q', q: "___ you like it? I thought you loved pizza!", opts: ["Don't", "Aren't", 'Not'], a: 0, hint: '«Разве тебе не нравится?» — like, Present Simple.', why: 'Don\'t you like it?' },
            { t: 'gap', r: 'neg', q: 'We ___ (not / decide) yet.', a: ["haven't decided", 'have not decided'], hint: 'Yet → Present Perfect.', why: 'We haven\'t decided yet.' },
            { t: 'order', r: 'wh', ru: 'Что она делает?', a: 'What is she doing?', hint: 'What + is + she…', why: 'What is she doing?' },
            { t: 'listen', r: 'wh', a: 'Where did you buy this jacket?', hint: 'Вопрос с where в прошедшем.', why: 'Where + did + you + buy.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'subject-questions', level: 'A2',
        title: 'Who saw you? Who did you see? Предлог в конце вопроса',
        sub: 'Кто тебе звонил? Кому ты звонил? С кем ты говоришь?',
        intro: 'Если who или what — <b>подлежащее</b> («кто?», «что?»), вспомогательный не нужен: <i>Who called you?</i> Если это <b>дополнение</b> («кого?», «что?») — обычный вопрос с do / did: <i>Who did you call?</i> А предлог в английском вопросе обычно уходит в конец: <i>Who are you talking to?</i>',
        sections: [
            { r: 'subject', h: 'Вопрос к подлежащему', sum: 'Who / what = подлежащее (кто? что?) → без do / did, порядок как в утверждении: Who called you? What happened?',
              html: `<p><b>Who called</b> you? <b>What happened</b>? <b>Who broke</b> the window? <b>Which bus goes</b> to the centre?</p>
                <p><s>Who did call you?</s> <s>What did happen?</s></p>` },
            { r: 'object', h: 'Вопрос к дополнению', sum: 'Who / what = дополнение (кого? что?) → обычный вопрос: Who did you call? What did Tom find?',
              html: `<p><b>Who did</b> you <b>call</b>? <b>What did</b> she <b>buy</b>? <b>Who are</b> you <b>meeting</b>?</p>` },
            { r: 'compare', h: 'Сравните', sum: 'Anna called Max. Who called Max? — Anna (подлежащее). Who did Anna call? — Max (дополнение).',
              html: `<p><b>Anna</b> called <b>Max</b>.</p>
                <table class="gr-table"><tr><th>Вопрос</th><th>Ответ</th></tr>
                <tr><td><b>Who called</b> Max? (кто?)</td><td>Anna.</td></tr>
                <tr><td><b>Who did</b> Anna <b>call</b>? (кому?)</td><td>Max.</td></tr></table>` },
            { r: 's', h: '-s в вопросе к подлежащему', sum: 'В Present Simple who / what = he / she / it → глагол с -s: Who lives here? Who wants tea?',
              html: `<p><b>Who lives</b> in this flat? <b>Who wants</b> more tea? <b>What makes</b> you happy?</p>` },
            { r: 'prep', h: 'Предлог в конце', sum: 'В вопросе предлог обычно в конце: Who are you talking to? What are you looking at? Where are you from?',
              html: `<p><b>Who</b> are you talking <b>to</b>? <b>What</b> are you looking <b>at</b>? <b>Where</b> are you <b>from</b>? <b>What</b> is it <b>for</b>?</p>
                <p>«С кем», «о чём», «на что» — предлог уходит в конец.</p>` },
            { r: 'like', h: 'What is it like?', sum: 'What is it like? = Какой он? Как там? (описание). Не путать с What do you like? (что тебе нравится).',
              html: `<p><b>What's</b> your new boss <b>like</b>? — She's very friendly.<br><b>What was</b> the weather <b>like</b>? — Cold and rainy.</p>
                <p><s>How is your boss like?</s></p>` }
        ],
        examples: [
            { en: 'Who told you about it?', ru: 'Кто тебе об этом сказал?' },
            { en: 'Who did you invite to the party?', ru: 'Кого ты пригласил на вечеринку?' },
            { en: 'What happened to your phone?', ru: 'Что случилось с твоим телефоном?' },
            { en: 'What are you thinking about?', ru: 'О чём ты думаешь?' },
            { en: "What's the new café like?", ru: 'Как там новое кафе?' }
        ],
        mistakes: [
            { bad: 'Who did call you?', good: 'Who called you?', why: 'Вопрос к подлежащему — без did.' },
            { bad: 'What did happen?', good: 'What happened?', why: 'What = подлежащее.' },
            { bad: 'To who are you talking?', good: 'Who are you talking to?', why: 'Предлог — в конец.' },
            { bad: 'How is your new boss like?', good: "What's your new boss like?", why: 'Описание — What … like?' }
        ],
        ex: [
            { t: 'choice', r: 'subject', q: 'Who ___ you? — My mum called me.', opts: ['called', 'did call', 'does call'], a: 0, hint: 'Ответ — «мама» (кто звонил), это подлежащее.', why: 'Вопрос к подлежащему → Who called you?' },
            { t: 'choice', r: 'object', q: 'Who ___ you call? — I called my mum.', opts: ['did', 'was', 'has'], a: 0, hint: 'Ответ — «маме» (кому), это дополнение.', why: 'Вопрос к дополнению → Who did you call?' },
            { t: 'error', r: 'subject', q: 'What did happen yesterday?', a: [1], fix: '(убрать did): What happened', hint: 'What здесь — подлежащее?', why: 'What happened yesterday?' },
            { t: 'choice', r: 's', q: 'Who ___ in this flat?', opts: ['lives', 'does live', 'live'], a: 0, hint: 'Who = he / she.', why: 'Who lives…?' },
            { t: 'choice', r: 'prep', q: 'Who are you waiting ___?', opts: ['for', 'to', 'at'], a: 0, hint: 'Ждать кого-то — wait …', why: 'Wait for → Who are you waiting for?' },
            { t: 'order', r: 'prep', ru: 'С кем ты разговариваешь?', a: 'Who are you talking to?', hint: 'Предлог — в самом конце.', why: 'Who are you talking to?' },
            { t: 'choice', r: 'like', q: "What's your new flat ___? — It's small but cosy.", opts: ['like', 'likes', 'as'], a: 0, hint: 'Просят описать квартиру.', why: 'What\'s it like? — описание.' },
            { t: 'error', r: 'subject', q: 'Who did break the window?', a: [1], fix: 'broke (Who broke…?)', hint: 'Who — подлежащее?', why: 'Who broke the window?' },
            { t: 'transform', r: 'subject', task: 'Задайте вопрос к подлежащему (who)', q: 'Tom found my keys.', a: ['Who found my keys?'], hint: 'Who вместо Tom, остальное без изменений.', why: 'Who found my keys?' },
            { t: 'transform', r: 'object', task: 'Задайте вопрос к дополнению (what)', q: 'Anna bought a new car.', a: ['What did Anna buy?'], hint: 'What + did + Anna + buy.', why: 'What did Anna buy?' },
            { t: 'translate', r: 'prep', ru: 'Откуда ты?', a: ['Where are you from?', 'Where do you come from?'], hint: 'Предлог from — в конце.', why: 'Where are you from?' },
            { t: 'choice', r: 'prep', q: 'What ___ you looking at?', opts: ['are', 'do', 'is'], a: 0, hint: 'Looking — Continuous, you.', why: 'What are you looking at?' },
            { t: 'listen', r: 'subject', a: 'Who told you about the party?', hint: 'Вопрос к подлежащему.', why: 'Who + told — без did.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'wh-words', level: 'A2',
        title: 'What, which, how; How long does it take…?',
        sub: 'Какой? Который? Сколько? Как долго?',
        intro: 'What или which? How much или how many? И как спросить «сколько времени занимает дорога» — <b>How long does it take…?</b> Разбираем вопросительные слова, на которых чаще всего ошибаются.',
        sections: [
            { r: 'what-which', h: 'What или which', sum: 'What — вообще, из многих вариантов; which — из небольшого известного набора: Which bus — 5 or 7?',
              html: `<p><b>What</b>'s your favourite film? (любой фильм на свете)<br><b>Which</b> bus goes to the centre, 5 or 7? (из двух)</p>
                <p>«Как тебя зовут?» = <b>What</b>'s your name? (не <s>How is your name</s>)</p>` },
            { r: 'what-noun', h: 'What + существительное', sum: 'What / which + существительное: What colour…? What time…? What kind of…? Which way…?',
              html: `<p><b>What time</b> is it? <b>What colour</b> is your car? <b>What kind of</b> music do you like? <b>Which way</b> is the station?</p>` },
            { r: 'which-one', h: 'Which one / which of', sum: 'Which one(s)? Which of…? — выбрать из конкретных: Which one do you want? Which of these is yours?',
              html: `<p>There are two jackets. <b>Which one</b> do you prefer?<br><b>Which of</b> these books have you read?</p>` },
            { r: 'how', h: 'How + прилагательное', sum: 'How old / tall / far / often / long / big…? — «насколько?»: How far is it? How often do you…?',
              html: `<p><b>How old</b> are you? <b>How tall</b> is he? <b>How far</b> is the station? <b>How often</b> do you go there? <b>How long</b> is the film?</p>` },
            { r: 'how-much-many', h: 'How much / how many', sum: 'How much + неисчисляемое и цена (money, time, How much is it?); how many + множественное (people, books).',
              html: `<p><b>How much</b> money / time / water? <b>How much</b> is it? (сколько стоит)<br><b>How many</b> people / books / times?</p>` },
            { r: 'take', h: 'How long does it take…?', sum: 'Сколько времени занимает: How long does it take to…? — It takes (me) two hours to get there.',
              html: `<p><b>How long does it take</b> to get to the airport? — <b>It takes</b> about an hour.<br><b>It took me</b> three years <b>to learn</b> Spanish.</p>
                <p><s>How long time…?</s> — так не говорят.</p>` }
        ],
        examples: [
            { en: 'What kind of books do you like?', ru: 'Какие книги ты любишь?' },
            { en: 'Which platform does the train leave from?', ru: 'С какой платформы отходит поезд?' },
            { en: 'How many languages do you speak?', ru: 'На скольких языках ты говоришь?' },
            { en: 'How long does it take to walk to the river?', ru: 'Сколько идти пешком до реки?' },
            { en: 'How often do you see your parents?', ru: 'Как часто ты видишься с родителями?' }
        ],
        mistakes: [
            { bad: 'How is your name?', good: 'What is your name?', why: '«Как зовут» — what.' },
            { bad: 'How much people?', good: 'How many people?', why: 'People — исчисляемое.' },
            { bad: 'How long time does it take?', good: 'How long does it take?', why: 'How long уже значит «сколько времени».' },
            { bad: 'It takes me two hours for get there.', good: 'It takes me two hours to get there.', why: 'It takes … to + глагол.' }
        ],
        ex: [
            { t: 'choice', r: 'what-which', q: '___ is your name?', opts: ['What', 'How', 'Which'], a: 0, hint: '«Как тебя зовут» по-английски — «что твоё имя».', why: 'What is your name?' },
            { t: 'choice', r: 'which-one', q: 'There are two jackets. ___ one do you prefer?', opts: ['Which', 'What', 'How'], a: 0, hint: 'Выбор из двух.', why: 'Which one…? — из конкретных вариантов.' },
            { t: 'choice', r: 'how', q: '___ old is your daughter?', opts: ['How', 'What', 'Which'], a: 0, hint: '«Сколько лет» = «насколько старая».', why: 'How old…?' },
            { t: 'choice', r: 'how-much-many', q: 'How ___ people came to the party?', opts: ['many', 'much', 'long'], a: 0, hint: 'People можно посчитать.', why: 'How many people.' },
            { t: 'choice', r: 'how-much-many', q: 'How ___ does it cost?', opts: ['much', 'many', 'long'], a: 0, hint: 'Цена, деньги.', why: 'How much does it cost?' },
            { t: 'error', r: 'what-which', q: 'How is your phone number?', a: [0], fix: 'What', hint: 'Номер — это «какой?», а не «как?».', why: 'What is your phone number?' },
            { t: 'gap', r: 'take', q: 'How long ___ it take to get to the airport?', a: ['does'], hint: 'It + Present Simple в вопросе.', why: 'How long does it take…?' },
            { t: 'gap', r: 'take', q: 'It ___ (take) me forty minutes to get to work.', a: ['takes'], hint: 'It + Present Simple.', why: 'It takes me forty minutes.' },
            { t: 'choice', r: 'what-noun', q: '___ time does the film start?', opts: ['What', 'Which', 'How'], a: 0, hint: '«Во сколько» = «какое время».', why: 'What time…?' },
            { t: 'translate', r: 'how', ru: 'Как часто ты ходишь в спортзал?', a: ['How often do you go to the gym?'], hint: '«Как часто» = how often.', why: 'How often do you go to the gym?' },
            { t: 'error', r: 'how-much-many', q: 'How much books have you got?', a: [1], fix: 'many', hint: 'Книги можно посчитать?', why: 'How many books…?' },
            { t: 'order', r: 'take', ru: 'Сколько времени занимает дорога до школы?', a: 'How long does it take to get to school?', hint: 'How long + does + it + take + to…', why: 'How long does it take to get to school?' },
            { t: 'choice', r: 'what-noun', q: '___ kind of music do you like?', opts: ['What', 'How', 'Who'], a: 0, hint: '«Какую музыку» = what kind of.', why: 'What kind of music…?' },
            { t: 'listen', r: 'how', a: 'How far is the station from here?', hint: '«Как далеко».', why: 'How far…? — о расстоянии.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'indirect-questions', level: 'B1',
        title: 'Косвенные вопросы: Do you know where…?',
        sub: 'Не подскажете, где…? Я не знаю, что…',
        intro: 'Когда вопрос «спрятан» внутри другой фразы (<i>Do you know…? Can you tell me…? I don\'t know…</i>), порядок слов становится <b>как в утверждении</b>, а do / does / did исчезают: <i>Where is the station?</i> → <i>Do you know where <b>the station is</b>?</i>',
        sections: [
            { r: 'idea', h: 'Что это', sum: 'Косвенный вопрос — вопрос внутри фразы: Do you know…? Can you tell me…? I don\'t know… I wonder…',
              html: `<p>Прямой: Where is the bank?<br>Косвенный: <b>Do you know</b> where the bank is? <b>I don't know</b> where the bank is.</p>` },
            { r: 'order', h: 'Прямой порядок', sum: 'После вопросительного слова — подлежащее, потом глагол: Do you know where the station is? (не where is the station)',
              html: `<p>Where <b>is the station</b>? → Do you know where <b>the station is</b>?<br>How old <b>is he</b>? → I don't know how old <b>he is</b>.</p>` },
            { r: 'no-do', h: 'Без do / does / did', sum: 'Do / does / did пропадают, глагол получает обычную форму: Where does she live? → Do you know where she lives?',
              html: `<p>Where <b>does</b> she <b>live</b>? → Do you know where she <b>lives</b>?<br>What time <b>does</b> it <b>open</b>? → Can you tell me what time it <b>opens</b>?<br>What <b>did</b> he <b>say</b>? → I don't know what he <b>said</b>.</p>` },
            { r: 'if', h: 'If / whether для «да / нет»', sum: 'Вопрос «да / нет» → if или whether: Is it open? → Do you know if it is open?',
              html: `<p>Is the museum open? → Do you know <b>if</b> the museum is open?<br>Will he come? → I'm not sure <b>whether</b> he will come.</p>` },
            { r: 'polite', h: 'Вежливость', sum: 'Косвенный вопрос звучит вежливее: Could you tell me what time it is?',
              html: `<p>What time is it? → <b>Could you tell me</b> what time it is?<br>Where is the toilet? → <b>Do you know</b> where the toilet is?</p>` },
            { r: 'punct', h: 'Знак вопроса', sum: 'Знак вопроса — только если вся фраза вопрос: Do you know where he is? Но: I don\'t know where he is.',
              html: `<p>Do you know where he is<b>?</b><br>I don't know where he is<b>.</b></p>` }
        ],
        examples: [
            { en: 'Excuse me, do you know where the nearest pharmacy is?', ru: 'Извините, не подскажете, где ближайшая аптека?' },
            { en: 'Could you tell me how much this costs?', ru: 'Не подскажете, сколько это стоит?' },
            { en: "I don't know what she wants.", ru: 'Я не знаю, чего она хочет.' },
            { en: 'Do you know if the bus stops here?', ru: 'Не знаете, автобус здесь останавливается?' },
            { en: 'I wonder why he left so early.', ru: 'Интересно, почему он ушёл так рано.' }
        ],
        mistakes: [
            { bad: 'Do you know where is the station?', good: 'Do you know where the station is?', why: 'Прямой порядок.' },
            { bad: 'Can you tell me what time does it open?', good: 'Can you tell me what time it opens?', why: 'Без does.' },
            { bad: "I don't know where does he live.", good: "I don't know where he lives.", why: 'Без does, глагол с -s.' },
            { bad: 'Do you know is she at home?', good: 'Do you know if she is at home?', why: 'Вопрос «да / нет» → if.' }
        ],
        ex: [
            { t: 'choice', r: 'order', q: 'Do you know where ___?', opts: ['the station is', 'is the station', 'does the station'], a: 0, hint: 'Порядок как в утверждении.', why: 'Do you know where the station is?' },
            { t: 'choice', r: 'no-do', q: 'Can you tell me what time ___?', opts: ['the bank opens', 'does the bank open', 'opens the bank'], a: 0, hint: 'Does пропадает.', why: 'Can you tell me what time the bank opens?' },
            { t: 'error', r: 'order', q: 'Do you know where is the post office?', a: [4], fix: 'the post office is', hint: 'Где должен стоять is?', why: 'Do you know where the post office is?' },
            { t: 'choice', r: 'if', q: "I don't know ___ she is at home.", opts: ['if', 'that', 'what'], a: 0, hint: 'Прямой вопрос был бы «Is she at home?».', why: 'Вопрос «да / нет» → if.' },
            { t: 'transform', r: 'no-do', task: 'Начните с «Do you know…»', q: 'Where does Anna live?', a: ['Do you know where Anna lives?'], hint: 'Does пропадает, у live появляется -s.', why: 'Do you know where Anna lives?' },
            { t: 'transform', r: 'order', task: 'Начните с «Can you tell me…»', q: 'How much is this?', a: ['Can you tell me how much this is?'], hint: 'Is уходит в конец.', why: 'Can you tell me how much this is?' },
            { t: 'transform', r: 'if', task: 'Начните с «Do you know…»', q: 'Is the museum open today?', a: ['Do you know if the museum is open today?', 'Do you know whether the museum is open today?'], hint: 'Нужно if.', why: 'Do you know if the museum is open today?' },
            { t: 'error', r: 'no-do', q: 'I wonder what does he want.', a: [3], fix: '(убрать does): what he wants', hint: 'Нужен ли does в косвенном вопросе?', why: 'I wonder what he wants.' },
            { t: 'translate', r: 'order', ru: 'Ты не знаешь, где мой телефон?', a: ['Do you know where my phone is?'], hint: 'Do you know + where + подлежащее + is.', why: 'Do you know where my phone is?' },
            { t: 'order', r: 'polite', ru: 'Не подскажете, который час?', a: 'Could you tell me what time it is?', hint: 'Could you tell me + what time + it is.', why: 'Could you tell me what time it is?' },
            { t: 'choice', r: 'if', q: "I'm not sure ___ he will come.", opts: ['whether', 'what', 'which'], a: 0, hint: 'Придёт или нет — «да / нет».', why: 'Whether = if.' },
            { t: 'choice', r: 'order', q: 'Do you know how old ___?', opts: ['he is', 'is he', 'he does'], a: 0, hint: 'Прямой порядок.', why: 'Do you know how old he is?' },
            { t: 'listen', r: 'no-do', a: 'Do you know what time the train leaves?', hint: 'Без does, leaves с -s.', why: 'What time the train leaves — прямой порядок.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'there-is', level: 'A1',
        title: 'There is / are / was / will be',
        sub: 'Рядом есть кафе, на столе лежат книги',
        intro: 'Когда мы сообщаем, что что-то <b>есть, находится, имеется</b> — «Рядом есть кафе», «В комнате два окна», — по-английски начинаем с <b>there is / there are</b>: <i>There is a café near my house.</i> Русский порядок «В моём городе есть парк» дословно не переводится.',
        sections: [
            { r: 'idea', h: 'Когда нужен there is', sum: '«Есть, имеется, находится» (сообщаем о наличии) → There is / are + что + где: There is a park in my town.',
              html: `<p>«В моём городе есть большой парк» → <b>There is</b> a big park in my town.<br>«На столе лежат книги» → <b>There are</b> some books on the table.</p>
                <p>Нельзя начинать с места без there: <s>In my town is a park</s>.</p>` },
            { r: 'is-are', h: 'Is или are', sum: 'There is + единственное или неисчисляемое; there are + множественное: There is some milk. There are two cafés.',
              html: `<table class="gr-table"><tr><th>there is ('s)</th><th>there are</th></tr>
                <tr><td>There's a bank. There's some milk.</td><td>There are two banks. There are a lot of people.</td></tr></table>` },
            { r: 'neg-q', h: 'Отрицание и вопрос', sum: 'There isn\'t / aren\'t (any); Is there…? Are there…? — Yes, there is / No, there aren\'t. How many … are there?',
              html: `<p>There <b>isn't</b> any milk. There <b>aren't</b> any shops here.<br><b>Is there</b> a bank near here? — Yes, there is. / No, there isn't.<br><b>How many</b> people <b>are there</b> in your family?</p>` },
            { r: 'tenses', h: 'В других временах', sum: 'There was / were (было), there has / have been (было, есть), there will be (будет).',
              html: `<p><b>There was</b> a storm last night. <b>There were</b> a lot of people.<br><b>There has been</b> an accident. <b>There have been</b> many changes.<br><b>There will be</b> a meeting tomorrow. (не <s>There will a meeting</s>)</p>` },
            { r: 'vs-it', h: 'There is или it is', sum: 'There is — сообщаем впервые, что что-то есть; it — говорим об уже упомянутом: There\'s a new café. It\'s very nice.',
              html: `<p><b>There's</b> a new café on our street. <b>It's</b> very nice.<br><b>There's</b> a letter for you. <b>It's</b> on the table.</p>` }
        ],
        examples: [
            { en: "There's a great bakery around the corner.", ru: 'За углом отличная пекарня.' },
            { en: 'There are twelve months in a year.', ru: 'В году двенадцать месяцев.' },
            { en: 'Is there anything I can do?', ru: 'Я могу чем-нибудь помочь?' },
            { en: "There wasn't enough time to finish.", ru: 'Не хватило времени, чтобы закончить.' },
            { en: 'There will be snow tomorrow.', ru: 'Завтра будет снег.' }
        ],
        mistakes: [
            { bad: 'In my town is a big park.', good: 'There is a big park in my town.', why: 'Сообщаем о наличии — there is.' },
            { bad: 'There is two cafés.', good: 'There are two cafés.', why: 'Множественное — are.' },
            { bad: 'Is a bank near here?', good: 'Is there a bank near here?', why: 'В вопросе нужен there.' },
            { bad: 'There will a party.', good: 'There will be a party.', why: 'Нужен be.' }
        ],
        ex: [
            { t: 'choice', r: 'is-are', q: '___ a supermarket near my house.', opts: ['There is', 'There are', 'It is'], a: 0, hint: 'Сообщаем, что он есть; supermarket — один.', why: 'There is a supermarket.' },
            { t: 'choice', r: 'is-are', q: 'There ___ three bedrooms in the flat.', opts: ['are', 'is', 'be'], a: 0, hint: 'Three bedrooms — множественное.', why: 'There are three bedrooms.' },
            { t: 'choice', r: 'neg-q', q: '___ a bank near here? — Yes, there is.', opts: ['Is there', 'There is', 'Are there'], a: 0, hint: 'Вопрос, bank — один.', why: 'Is there a bank…?' },
            { t: 'error', r: 'idea', q: 'In my street is a nice café.', a: [3], fix: 'there is', hint: 'Как сообщить, что что-то есть?', why: 'There is a nice café in my street.' },
            { t: 'gap', r: 'neg-q', q: 'There ___ (be, отрицание) any milk in the fridge.', a: ["isn't", 'is not'], hint: 'Milk — неисчисляемое.', why: 'There isn\'t any milk.' },
            { t: 'choice', r: 'tenses', q: 'There ___ a terrible storm last night.', opts: ['was', 'were', 'is'], a: 0, hint: 'Last night, storm — один.', why: 'There was a storm.' },
            { t: 'gap', r: 'tenses', q: 'There ___ (will / be) a meeting at ten tomorrow.', a: ['will be'], hint: 'Will + be.', why: 'There will be a meeting.' },
            { t: 'choice', r: 'vs-it', q: "There's a new café on our street. ___ very popular.", opts: ["It's", "There's", "They're"], a: 0, hint: 'Кафе уже упомянули.', why: 'Об уже известном — it.' },
            { t: 'translate', r: 'idea', ru: 'В комнате два окна.', a: ['There are two windows in the room', 'In the room there are two windows', 'The room has two windows'], hint: 'There are + что + где.', why: 'There are two windows in the room.' },
            { t: 'error', r: 'is-are', q: 'There is many people in the park.', a: [1], fix: 'are', hint: 'People — сколько их?', why: 'There are many people.' },
            { t: 'transform', r: 'neg-q', task: 'Сделайте вопрос', q: 'There are some eggs in the fridge.', a: ['Are there any eggs in the fridge?', 'Are there eggs in the fridge?', 'Are there some eggs in the fridge?'], hint: 'Are встаёт перед there; some в вопросе обычно → any.', why: 'Are there any eggs in the fridge?' },
            { t: 'order', r: 'neg-q', ru: 'Сколько учеников в вашем классе?', a: 'How many students are there in your class?', hint: 'How many + students + are there…', why: 'How many students are there in your class?' },
            { t: 'gap', r: 'tenses', q: 'There ___ (be) a lot of changes since 2020.', a: ['have been'], hint: 'Since → Present Perfect, changes — множественное.', why: 'There have been a lot of changes.' },
            { t: 'listen', r: 'neg-q', a: 'Is there a pharmacy near here?', hint: 'Вопрос «Есть ли…?»', why: 'Is there…?' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'it', level: 'A2',
        title: 'Безличное it',
        sub: 'Холодно. Уже поздно. Приятно познакомиться.',
        intro: 'В русском бывают предложения без подлежащего: «Холодно», «Уже семь часов», «Трудно сказать». В английском подлежащее нужно всегда, и в таких фразах его роль играет <b>it</b>: <i>It\'s cold. It\'s seven o\'clock. It\'s hard to say.</i>',
        sections: [
            { r: 'idea', h: 'Зачем it', sum: 'В английском у предложения всегда есть подлежащее; если в русском его нет («Холодно», «Поздно») — ставим it.',
              html: `<p>«Холодно» → <b>It's</b> cold. «Уже поздно» → <b>It's</b> late. «Тихо» → <b>It's</b> quiet.</p>
                <p><s>Is cold</s> — без it нельзя.</p>` },
            { r: 'weather', h: 'Погода', sum: 'Погода — с it: It\'s raining. It\'s sunny. It was windy.',
              html: `<p><b>It's</b> raining. <b>It's</b> snowing. <b>It's</b> sunny / cloudy / windy. <b>It was</b> very hot yesterday.</p>` },
            { r: 'time', h: 'Время, даты, расстояние', sum: 'Время, дни, даты и расстояние — с it: It\'s 5 o\'clock. It\'s Monday. How far is it to…?',
              html: `<p>What time is <b>it</b>? — <b>It's</b> half past six.<br><b>It's</b> Monday. <b>It's</b> the 3rd of May.<br>How far is <b>it</b> to the station? — <b>It's</b> about 2 km.</p>` },
            { r: 'opinion', h: 'It\'s + прилагательное + to…', sum: 'Оценка действия: It\'s nice to see you. It\'s hard to learn Chinese. It\'s important to sleep.',
              html: `<p><b>It's</b> nice <b>to</b> meet you. <b>It's</b> difficult <b>to</b> say. <b>It's</b> important <b>to</b> drink water.</p>
                <p>Так звучит естественнее, чем To learn Chinese is hard.</p>` },
            { r: 'take', h: 'It takes…', sum: 'Сколько времени занимает: It takes (me) 20 minutes to get there.',
              html: `<p><b>It takes</b> twenty minutes to walk there. <b>It took me</b> a year to learn to drive.</p>` },
            { r: 'vs-there', h: 'It или there', sum: 'It — о погоде, времени, уже известном; there is — «имеется, есть»: It\'s snowy, but There\'s a lot of snow.',
              html: `<p><b>It's</b> foggy today. / <b>There's</b> a lot of fog today.<br><b>It's</b> very crowded here. / <b>There are</b> a lot of people here.</p>` },
            { r: 'this-it', h: 'Who is it? — It\'s me', sum: 'Когда стучат или звонят: Who is it? — It\'s me / It\'s Anna.',
              html: `<p>(стук в дверь) <b>Who is it</b>? — <b>It's me</b>, Anna.<br>(по телефону) Hi, <b>it's</b> Max.</p>` }
        ],
        examples: [
            { en: "It's freezing outside!", ru: 'На улице мороз!' },
            { en: "It's almost midnight, let's go to bed.", ru: 'Почти полночь, пойдём спать.' },
            { en: "It's hard to believe it's already December.", ru: 'Трудно поверить, что уже декабрь.' },
            { en: 'It takes me ten minutes to get to the office.', ru: 'До офиса я добираюсь за десять минут.' },
            { en: "Who is it? — It's the delivery.", ru: 'Кто там? — Доставка.' }
        ],
        mistakes: [
            { bad: 'Is cold today.', good: "It's cold today.", why: 'Нужно подлежащее it.' },
            { bad: 'Is very nice to meet you.', good: "It's very nice to meet you.", why: 'Нужно it.' },
            { bad: "It's a lot of snow.", good: "There's a lot of snow.", why: '«Имеется много снега» — there is.' },
            { bad: 'Is 7 o\'clock.', good: "It's 7 o'clock.", why: 'Время — с it.' }
        ],
        ex: [
            { t: 'choice', r: 'weather', q: '___ cold today. Put on a hat.', opts: ["It's", 'Is', "There's"], a: 0, hint: 'Погода, нужно подлежащее.', why: 'It\'s cold today.' },
            { t: 'choice', r: 'time', q: "What time is ___? — It's half past six.", opts: ['it', 'this', 'there'], a: 0, hint: 'Время — с …', why: 'What time is it?' },
            { t: 'error', r: 'opinion', q: 'Is very important to sleep well.', a: [0], fix: "It's", hint: 'Есть ли в предложении подлежащее?', why: 'It\'s very important to sleep well.' },
            { t: 'choice', r: 'weather', q: '___ raining. Take an umbrella.', opts: ["It's", "There's", 'Is'], a: 0, hint: 'Погода.', why: 'It\'s raining.' },
            { t: 'choice', r: 'time', q: 'How far ___ to the station? — About two kilometres.', opts: ['is it', 'it is', 'is there'], a: 0, hint: 'Расстояние, вопрос.', why: 'How far is it…?' },
            { t: 'choice', r: 'vs-there', q: '___ a lot of snow in the mountains.', opts: ["There's", "It's", 'Is'], a: 0, hint: '«Имеется много снега».', why: 'There\'s a lot of snow.' },
            { t: 'gap', r: 'opinion', q: '___ nice to see you again!', a: ["It's", 'It is'], hint: 'Подлежащее + be.', why: 'It\'s nice to see you again!' },
            { t: 'transform', r: 'opinion', task: 'Перепишите, начиная с It', q: 'To learn Chinese is difficult.', a: ["It's difficult to learn Chinese.", 'It is difficult to learn Chinese.'], hint: 'It\'s + difficult + to…', why: 'It\'s difficult to learn Chinese.' },
            { t: 'translate', r: 'idea', ru: 'Уже поздно.', a: ["It's late", 'It is late', "It's already late", 'It is already late', "It's getting late"], hint: 'Нужно подлежащее.', why: 'It\'s late.' },
            { t: 'error', r: 'vs-there', q: "It's a lot of people here today.", a: [0], fix: 'There are', hint: '«Здесь много людей» — сообщаем о наличии.', why: 'There are a lot of people here today.' },
            { t: 'order', r: 'time', ru: 'Сегодня понедельник.', a: "It's Monday today.", hint: 'День недели — с it.', why: 'It\'s Monday today.' },
            { t: 'gap', r: 'take', q: '___ takes about an hour to get there.', a: ['It'], hint: 'Сколько времени занимает…', why: 'It takes about an hour.' },
            { t: 'choice', r: 'this-it', q: "Who is ___? — It's me, Anna.", opts: ['it', 'he', 'this one'], a: 0, hint: 'Стучат в дверь.', why: 'Who is it?' },
            { t: 'listen', r: 'weather', a: 'It was very windy yesterday.', hint: 'Погода в прошлом.', why: 'It was windy.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'reported-speech', level: 'B1',
        title: 'Косвенная речь: said и told',
        sub: 'Она сказала, что устала',
        intro: 'Когда пересказываем чужие слова, по-русски время не меняется: «Она сказала, что <b>устала</b>». В английском после <b>said / told</b> время обычно <b>сдвигается в прошлое</b>: <i>"I\'m tired." → She said she <b>was</b> tired.</i> И ещё одна ловушка — said и told нельзя менять местами.',
        sections: [
            { r: 'idea', h: 'Прямая и косвенная речь', sum: 'Прямая: "I\'m tired," she said. Косвенная: She said (that) she was tired. That можно опустить.',
              html: `<p>Прямая речь: "I'm tired," she said.<br>Косвенная: She said (<b>that</b>) she <b>was</b> tired.</p>` },
            { r: 'backshift', h: 'Сдвиг времён', sum: 'После said / told: am / is → was, Present Simple → Past Simple, will → would, can → could, Present Perfect и Past Simple → had + V3.',
              html: `<table class="gr-table"><tr><th>Сказал</th><th>Пересказ</th></tr>
                <tr><td>"I <b>am</b> hungry."</td><td>He said he <b>was</b> hungry.</td></tr>
                <tr><td>"I <b>like</b> jazz."</td><td>She said she <b>liked</b> jazz.</td></tr>
                <tr><td>"I <b>will</b> call you."</td><td>She said she <b>would</b> call me.</td></tr>
                <tr><td>"I <b>can</b> swim."</td><td>He said he <b>could</b> swim.</td></tr>
                <tr><td>"I <b>have lost</b> my keys." / "I <b>lost</b> them."</td><td>She said she <b>had lost</b> her keys.</td></tr></table>
                <p>Если слова до сих пор верны, сдвиг иногда не делают: She said she lives in Moscow.</p>` },
            { r: 'pronouns', h: 'Местоимения и слова времени', sum: 'Меняются местоимения (I → he / she, my → his / her) и слова: here → there, today → that day, tomorrow → the next day.',
              html: `<p>"<b>My</b> car is broken." → He said <b>his</b> car was broken.<br>"I'm leaving <b>tomorrow</b>." → She said she was leaving <b>the next day</b>.<br>today → that day, yesterday → the day before, here → there</p>` },
            { r: 'say-tell', h: 'Say или tell', sum: 'Tell + кому: She told me (that)… Say — без «кому»: She said (that)… или said to me.',
              html: `<p>She <b>told me</b> she was busy. (tell обязательно с «кому»)<br>She <b>said</b> she was busy. / She said <b>to me</b>…</p>
                <p><s>She said me</s>, <s>He told that…</s> — ошибки.</p>` },
            { r: 'commands', h: 'Просьбы и приказы', sum: 'Пересказ просьбы: tell / ask + кому + to do; запрет — not to do: He told me to wait. She told me not to worry.',
              html: `<p>"Wait here." → He <b>told me to wait</b> there.<br>"Don't worry." → She <b>told me not to worry</b>.<br>"Please help me." → She <b>asked me to help</b> her.</p>` }
        ],
        examples: [
            { en: "She said she was too tired to come.", ru: 'Она сказала, что слишком устала, чтобы прийти.' },
            { en: 'He told me he would be late.', ru: 'Он сказал мне, что опоздает.' },
            { en: 'The doctor told me to stay in bed.', ru: 'Врач велел мне лежать в постели.' },
            { en: "They said they had already eaten.", ru: 'Они сказали, что уже поели.' },
            { en: 'My mum told me not to forget my scarf.', ru: 'Мама сказала мне не забыть шарф.' }
        ],
        mistakes: [
            { bad: 'She said me that…', good: 'She told me that…', why: '«Кому» — с tell.' },
            { bad: 'He told that he was tired.', good: 'He said that he was tired.', why: 'Без «кому» — say.' },
            { bad: 'He said he will come.', good: 'He said he would come.', why: 'Will → would.' },
            { bad: "She told me don't worry.", good: 'She told me not to worry.', why: 'Запрет — not to.' }
        ],
        ex: [
            { t: 'choice', r: 'say-tell', q: 'She ___ me that she was busy.', opts: ['told', 'said', 'say'], a: 0, hint: 'После пропуска — «кому» (me).', why: 'Tell + кому: She told me.' },
            { t: 'choice', r: 'say-tell', q: 'He ___ that he was tired.', opts: ['said', 'told', 'tell'], a: 0, hint: 'Не сказано, кому.', why: 'Без «кому» — said.' },
            { t: 'choice', r: 'backshift', q: '"I am hungry." → Tom said he ___ hungry.', opts: ['was', 'is', 'were'], a: 0, hint: 'После said время сдвигается.', why: 'Am → was.' },
            { t: 'choice', r: 'backshift', q: '"I will call you." → She said she ___ call me.', opts: ['would', 'will', 'can'], a: 0, hint: 'Will в прошлом → ?', why: 'Will → would.' },
            { t: 'error', r: 'say-tell', q: 'She said me that she was ill.', a: [1, 2], fix: 'told me', hint: 'Можно ли сказать said me?', why: 'She told me that she was ill.' },
            { t: 'transform', r: 'backshift', task: 'Передайте в косвенной речи, начните с «Anna said…»', q: '"I like jazz."', a: ['Anna said she liked jazz.', 'Anna said that she liked jazz.'], hint: 'I → she, like → liked.', why: 'Anna said she liked jazz.' },
            { t: 'transform', r: 'backshift', task: 'Передайте в косвенной речи, начните с «He said…»', q: '"I can swim."', a: ['He said he could swim.', 'He said that he could swim.'], hint: 'Can → could.', why: 'He said he could swim.' },
            { t: 'gap', r: 'commands', q: '"Wait here," the guide said. → The guide told us ___ there.', a: ['to wait'], hint: 'Told + кому + to…', why: 'The guide told us to wait there.' },
            { t: 'error', r: 'commands', q: "He told me don't be late.", a: [3], fix: 'not to (not to be late)', hint: 'Как передать запрет?', why: 'He told me not to be late.' },
            { t: 'choice', r: 'pronouns', q: '"I\'m leaving tomorrow." → She said she was leaving ___.', opts: ['the next day', 'tomorrow day', 'yesterday'], a: 0, hint: 'Tomorrow в пересказе → ?', why: 'Tomorrow → the next day.' },
            { t: 'translate', r: 'backshift', ru: 'Он сказал, что устал.', a: ['He said he was tired', 'He said that he was tired'], hint: 'Said + сдвиг времени.', why: 'He said he was tired.' },
            { t: 'order', r: 'commands', ru: 'Она сказала мне не волноваться.', a: 'She told me not to worry.', hint: 'Told + me + not to…', why: 'She told me not to worry.' },
            { t: 'choice', r: 'pronouns', q: '"My car is broken." → He said ___ car was broken.', opts: ['his', 'my', 'your'], a: 0, hint: 'My → чья машина в пересказе?', why: 'My → his.' },
            { t: 'listen', r: 'backshift', a: 'She told me she had lost her keys.', hint: 'Lost → had lost.', why: 'Present Perfect / Past → had + V3.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'ing-or-to', level: 'A2',
        title: 'To do или -ing после глаголов',
        sub: 'I enjoy reading, I want to read',
        intro: 'Когда один глагол идёт за другим, второй принимает форму <b>to + глагол</b> (<i>I want to go</i>) или <b>глагол + -ing</b> (<i>I enjoy going</i>). Какую — решает первый глагол, и это надо просто запомнить. Хорошая новость: самых частых глаголов немного.',
        sections: [
            { r: 'ing', h: 'Глаголы + -ing', sum: 'После enjoy, finish, mind, stop, avoid, suggest, keep, imagine, practise — -ing: I enjoy reading.',
              html: `<p>enjoy, finish, mind, stop, avoid, suggest, keep, imagine, practise, can't stand</p>
                <p>I <b>enjoy reading</b>. Have you <b>finished eating</b>? Do you <b>mind waiting</b>? He <b>keeps calling</b> me.</p>` },
            { r: 'to', h: 'Глаголы + to', sum: 'После want, decide, hope, plan, promise, agree, refuse, learn, need, offer, forget — to + глагол: I want to go.',
              html: `<p>want, decide, hope, plan, promise, agree, refuse, learn, need, offer, forget, manage, expect</p>
                <p>I <b>want to go</b>. She <b>decided to stay</b>. We <b>hope to see</b> you. He <b>promised to call</b>.</p>` },
            { r: 'both', h: 'Можно и так, и так', sum: 'Like, love, hate, start, begin, continue — и -ing, и to: I like swimming / I like to swim.',
              html: `<p>I like <b>swimming</b> / I like <b>to swim</b>.<br>It started <b>raining</b> / It started <b>to rain</b>.</p>` },
            { r: 'would-like', h: 'Would like — только to', sum: 'Would like / would love / would prefer — только to: I\'d like to come (не I\'d like coming).',
              html: `<p>I like cooking. (вообще)<br>I'<b>d like to cook</b> dinner tonight. (хочу сейчас)</p>` },
            { r: 'prep', h: 'После предлога — -ing', sum: 'После любого предлога (at, for, of, about, before, after, without) — -ing: I\'m good at cooking. Thanks for coming.',
              html: `<p>I'm good <b>at cooking</b>. Thanks <b>for coming</b>. I'm tired <b>of waiting</b>. <b>Before leaving</b>, close the window.</p>` },
            { r: 'special', h: 'Stop doing / stop to do; go -ing', sum: 'Stop doing = перестать; stop to do = остановиться, чтобы. Go + -ing для занятий: go swimming, go shopping.',
              html: `<p>He <b>stopped smoking</b>. (бросил курить)<br>He <b>stopped to smoke</b>. (остановился, чтобы покурить)</p>
                <p><b>go</b> swimming / skiing / shopping / fishing</p>` }
        ],
        examples: [
            { en: 'I really enjoy cooking for friends.', ru: 'Я очень люблю готовить для друзей.' },
            { en: 'We decided to take the train.', ru: 'Мы решили поехать на поезде.' },
            { en: "Would you mind turning the music down?", ru: 'Не могли бы вы сделать музыку потише?' },
            { en: "I'd love to visit Altai one day.", ru: 'Я бы хотел когда-нибудь побывать на Алтае.' },
            { en: 'Thanks for helping me move.', ru: 'Спасибо, что помог с переездом.' }
        ],
        mistakes: [
            { bad: 'I enjoy to read.', good: 'I enjoy reading.', why: 'После enjoy — -ing.' },
            { bad: 'I want going.', good: 'I want to go.', why: 'После want — to.' },
            { bad: "I'd like going.", good: "I'd like to go.", why: 'Would like — только to.' },
            { bad: 'Thank you for help me.', good: 'Thank you for helping me.', why: 'После предлога — -ing.' }
        ],
        ex: [
            { t: 'choice', r: 'ing', q: 'I enjoy ___ in the morning.', opts: ['running', 'to run', 'run'], a: 0, hint: 'Enjoy + ?', why: 'Enjoy + -ing.' },
            { t: 'choice', r: 'to', q: 'We decided ___ at home.', opts: ['to stay', 'staying', 'stay'], a: 0, hint: 'Decide + ?', why: 'Decide + to.' },
            { t: 'choice', r: 'ing', q: 'Do you mind ___ the window?', opts: ['closing', 'to close', 'close'], a: 0, hint: 'Mind + ?', why: 'Mind + -ing.' },
            { t: 'error', r: 'to', q: 'I want going to the cinema.', a: [2], fix: 'to go', hint: 'Какая форма после want?', why: 'I want to go to the cinema.' },
            { t: 'gap', r: 'to', q: 'She promised ___ (help) me.', a: ['to help'], hint: 'Promise + ?', why: 'Promise + to: to help.' },
            { t: 'gap', r: 'ing', q: 'Have you finished ___ (write) the report?', a: ['writing'], hint: 'Finish + ?', why: 'Finish + -ing: writing.' },
            { t: 'choice', r: 'would-like', q: "I'd like ___ a table for two.", opts: ['to book', 'booking', 'book'], a: 0, hint: 'Would like — только с…', why: 'I\'d like to book.' },
            { t: 'error', r: 'prep', q: 'Thank you for help me.', a: [3], fix: 'helping', hint: 'Что идёт после предлога for?', why: 'Thank you for helping me.' },
            { t: 'gap', r: 'both', q: 'It started ___ (rain) when we left.', a: ['raining', 'to rain'], hint: 'После start подходят обе формы.', why: 'Started raining / started to rain.' },
            { t: 'choice', r: 'special', q: 'He stopped ___ ten years ago and feels much better now.', opts: ['smoking', 'to smoke', 'smoke'], a: 0, hint: 'Бросил курить.', why: 'Stop doing = перестать.' },
            { t: 'translate', r: 'to', ru: 'Я надеюсь скоро тебя увидеть.', a: ['I hope to see you soon'], hint: 'Hope + to.', why: 'I hope to see you soon.' },
            { t: 'order', r: 'prep', ru: 'Она хорошо умеет готовить.', a: 'She is good at cooking.', hint: 'Good at + -ing.', why: 'She is good at cooking.' },
            { t: 'choice', r: 'special', q: "Let's go ___ this weekend.", opts: ['skiing', 'to ski', 'ski'], a: 0, hint: 'Go + занятие.', why: 'Go skiing.' },
            { t: 'listen', r: 'ing', a: 'I avoid eating late at night.', hint: 'Avoid + -ing.', why: 'Avoid + eating.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'want-you-to', level: 'A2',
        title: 'I want you to…; to для цели',
        sub: 'Я хочу, чтобы ты… Я пошёл в магазин, чтобы…',
        intro: 'Два русских «чтобы» по-английски строятся через <b>to</b>: «Я хочу, <b>чтобы</b> ты помог» → <i>I want you <b>to help</b></i> (не <s>I want that you help</s>); «Я пошёл в магазин, <b>чтобы</b> купить хлеб» → <i>I went to the shop <b>to buy</b> bread</i> (не <s>for buy</s>).',
        sections: [
            { r: 'want-you', h: 'Want / ask / tell + кого + to', sum: 'Want / would like / ask / tell / expect + кого + to + глагол: I want you to help me.',
              html: `<p>I <b>want you to help</b> me. (не <s>I want that you help me</s>)<br>She <b>asked me to close</b> the door. I'<b>d like you to meet</b> my sister.</p>` },
            { r: 'object-pronoun', h: 'Me, him, them', sum: 'После want — me / him / her / us / them (не I / he / she): She wants me to stay.',
              html: `<p>She wants <b>me</b> to stay. (не <s>I</s>) My parents want <b>us</b> to visit them.</p>` },
            { r: 'make-let', h: 'Make и let — без to', sum: 'Make (заставить) и let (позволить) — без to: He made me wait. Let me help.',
              html: `<p>My mum <b>made me clean</b> my room. (не <s>made me to clean</s>)<br><b>Let me help</b> you. They <b>let us stay</b> late.</p>` },
            { r: 'purpose', h: 'To для цели', sum: 'Цель «чтобы»: to + глагол: I went to the shop to buy milk (не for buy).',
              html: `<p>I went to the shop <b>to buy</b> milk. She's learning English <b>to get</b> a better job.</p>
                <p><s>for buy</s>, <s>for to buy</s> — ошибки.</p>` },
            { r: 'for-noun', h: 'For + существительное', sum: 'For + существительное: I went to the shop for some milk. For + глагол — нельзя.',
              html: `<p>I went out <b>for a walk</b>. Let's meet <b>for coffee</b>. I went to the shop <b>for some milk</b>.</p>` },
            { r: 'so-that', h: 'So that', sum: 'So that + предложение (часто с can / could): I left early so that I could catch the train.',
              html: `<p>I left early <b>so that</b> I <b>could</b> catch the train.<br>Speak louder <b>so that</b> everyone <b>can</b> hear you.</p>` }
        ],
        examples: [
            { en: 'I want you to be honest with me.', ru: 'Я хочу, чтобы ты был со мной честен.' },
            { en: 'The teacher asked us to read the text.', ru: 'Учитель попросил нас прочитать текст.' },
            { en: "My dad didn't let me go to the party.", ru: 'Папа не пустил меня на вечеринку.' },
            { en: "I'm saving money to buy a car.", ru: 'Я коплю деньги, чтобы купить машину.' },
            { en: "Let's go out for dinner tonight.", ru: 'Давай сходим куда-нибудь поужинать сегодня.' }
        ],
        mistakes: [
            { bad: 'I want that you help me.', good: 'I want you to help me.', why: 'Want + кого + to.' },
            { bad: 'She wants I stay.', good: 'She wants me to stay.', why: 'Me + to.' },
            { bad: 'I came here for learn English.', good: 'I came here to learn English.', why: 'Цель — to.' },
            { bad: 'He made me to wait.', good: 'He made me wait.', why: 'После make — без to.' }
        ],
        ex: [
            { t: 'choice', r: 'want-you', q: 'I want ___ me.', opts: ['you to help', 'that you help', 'you help'], a: 0, hint: 'Want + кого + to…', why: 'I want you to help me.' },
            { t: 'choice', r: 'object-pronoun', q: 'My parents want ___ to study medicine.', opts: ['me', 'I', 'my'], a: 0, hint: 'После want — объектная форма.', why: 'Want me to…' },
            { t: 'error', r: 'want-you', q: 'I want that you come to my party.', a: [2], fix: '(убрать that): I want you to come', hint: 'Нужно ли that после want?', why: 'I want you to come to my party.' },
            { t: 'choice', r: 'purpose', q: 'I went to the bakery ___ some bread.', opts: ['to buy', 'for buy', 'for buying'], a: 0, hint: 'Цель — «чтобы купить».', why: 'Цель → to buy.' },
            { t: 'gap', r: 'want-you', q: 'She asked me ___ (close) the door.', a: ['to close'], hint: 'Ask + кого + to…', why: 'She asked me to close the door.' },
            { t: 'choice', r: 'make-let', q: 'My boss made me ___ late.', opts: ['work', 'to work', 'working'], a: 0, hint: 'После make — без to.', why: 'Made me work.' },
            { t: 'error', r: 'purpose', q: 'I came here for learn English.', a: [3], fix: 'to', hint: 'Цель с глаголом — for или to?', why: 'I came here to learn English.' },
            { t: 'choice', r: 'make-let', q: '___ me help you with that bag.', opts: ['Let', 'Make', 'Allow'], a: 0, hint: '«Давай я помогу».', why: 'Let me help.' },
            { t: 'transform', r: 'want-you', task: 'Перепишите с «I would like you…»', q: 'Can you help me?', a: ['I would like you to help me.', "I'd like you to help me."], hint: 'Would like + you + to…', why: 'I\'d like you to help me.' },
            { t: 'translate', r: 'purpose', ru: 'Я пошёл в магазин, чтобы купить молоко.', a: ['I went to the shop to buy milk', 'I went to the shop to buy some milk', 'I went to the store to buy milk', 'I went to the store to buy some milk'], hint: '«Чтобы купить» = to buy.', why: 'I went to the shop to buy milk.' },
            { t: 'choice', r: 'for-noun', q: 'I went to the shop ___ some milk.', opts: ['for', 'to', 'for to'], a: 0, hint: 'После пропуска — существительное.', why: 'For + существительное.' },
            { t: 'order', r: 'want-you', ru: 'Учитель попросил нас прочитать текст.', a: 'The teacher asked us to read the text.', hint: 'Asked + us + to…', why: 'The teacher asked us to read the text.' },
            { t: 'gap', r: 'so-that', q: 'I left early so that I ___ (can) catch the train.', a: ['could'], hint: 'Прошлое, so that + …', why: 'So that I could catch the train.' },
            { t: 'listen', r: 'want-you', a: 'Do you want me to call you back?', hint: 'Want + me + to.', why: 'Do you want me to…?' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'go', level: 'A2',
        title: 'Go to / on / for / -ing',
        sub: 'Пойти домой, в отпуск, погулять, поплавать',
        intro: 'Go — один из самых частых глаголов, и после него бывают разные слова: <b>go to</b> work, <b>go on</b> holiday, <b>go for</b> a walk, <b>go</b> swimming. По-русски везде «пойти / поехать», поэтому сочетания проще всего выучить группами.',
        sections: [
            { r: 'to', h: 'Go to + место', sum: 'Go to + место: go to work, go to the cinema, go to Paris. Но без to: go home, go there, go abroad.',
              html: `<p>go <b>to</b> work / school / the cinema / the doctor / Paris</p>
                <p>Без to: go <b>home</b>, go <b>there</b>, go <b>abroad</b>, go <b>downstairs</b>. <s>go to home</s> — ошибка.</p>` },
            { r: 'on', h: 'Go on + поездка', sum: 'Go on + поездка: go on holiday, go on a trip, go on a tour, go on a cruise.',
              html: `<p>go <b>on</b> holiday · go <b>on</b> a trip · go <b>on</b> a tour · go <b>on</b> a cruise · go <b>on</b> a business trip</p>` },
            { r: 'for', h: 'Go for + занятие', sum: 'Go for + существительное-занятие: go for a walk, go for a run, go for a swim, go for a coffee, go for dinner.',
              html: `<p>go <b>for</b> a walk · go <b>for</b> a run · go <b>for</b> a swim · go <b>for</b> a coffee · go <b>for</b> dinner</p>` },
            { r: 'ing', h: 'Go + -ing', sum: 'Спорт и занятия — go + -ing без предлога: go swimming, go shopping, go skiing, go fishing.',
              html: `<p>go swimming · go shopping · go skiing · go fishing · go dancing · go camping</p>
                <p><s>go to swimming</s>, <s>go for shopping</s> — ошибки.</p>` },
            { r: 'went-been', h: 'Went, gone, been', sum: 'Прошедшее — went; Present Perfect — gone (уехал и там) или been (был и вернулся): I\'ve been skiing.',
              html: `<p>We <b>went</b> skiing last winter.<br>She's <b>gone</b> shopping. (сейчас в магазине)<br>I've never <b>been</b> skiing. (опыт)</p>` },
            { r: 'go-out', h: 'Go out, go back, go away', sum: 'Go out — выйти, сходить развлечься; go back — вернуться; go away — уйти, уехать.',
              html: `<p>Are you <b>going out</b> tonight? (куда-то сходить)<br>I want to <b>go back</b> to Sochi. <b>Go away</b>! We're <b>going away</b> for the weekend.</p>` }
        ],
        examples: [
            { en: "I'm tired, I think I'll go home.", ru: 'Я устал, пожалуй, пойду домой.' },
            { en: "We're going on holiday to Turkey in June.", ru: 'В июне мы едем в отпуск в Турцию.' },
            { en: "Let's go for a walk in the park.", ru: 'Пойдём погуляем в парке.' },
            { en: 'She goes swimming twice a week.', ru: 'Она ходит плавать два раза в неделю.' },
            { en: 'Are you going out tonight?', ru: 'Ты сегодня куда-нибудь идёшь?' }
        ],
        mistakes: [
            { bad: 'I go to home.', good: 'I go home.', why: 'Перед home — без to.' },
            { bad: "Let's go to swimming.", good: "Let's go swimming.", why: 'Go + -ing — без предлога.' },
            { bad: 'We went in holiday.', good: 'We went on holiday.', why: 'Поездка — on.' },
            { bad: "Let's go to a walk.", good: "Let's go for a walk.", why: 'Занятие — for.' }
        ],
        ex: [
            { t: 'choice', r: 'to', q: "It's late. Let's go ___.", opts: ['home', 'to home', 'at home'], a: 0, hint: 'Перед home предлог не нужен.', why: 'Go home.' },
            { t: 'choice', r: 'on', q: "We're going ___ holiday next week.", opts: ['on', 'in', 'for'], a: 0, hint: 'Поездка, отпуск.', why: 'Go on holiday.' },
            { t: 'choice', r: 'for', q: "Let's go ___ a walk after dinner.", opts: ['for', 'to', 'on'], a: 0, hint: 'Занятие с существительным.', why: 'Go for a walk.' },
            { t: 'error', r: 'ing', q: 'I usually go to swimming on Fridays.', a: [3], fix: '(лишнее слово — убрать to)', hint: 'Go + -ing — с предлогом или без?', why: 'I usually go swimming.' },
            { t: 'choice', r: 'ing', q: 'She goes ___ every Saturday.', opts: ['shopping', 'to shopping', 'for shopping'], a: 0, hint: 'Go + -ing.', why: 'Go shopping.' },
            { t: 'gap', r: 'to', q: 'They went ___ Spain last summer.', a: ['to'], hint: 'Go + место.', why: 'Go to Spain.' },
            { t: 'choice', r: 'for', q: 'Do you want to go ___ a coffee?', opts: ['for', 'to', 'on'], a: 0, hint: 'Сходить выпить кофе.', why: 'Go for a coffee.' },
            { t: 'error', r: 'on', q: 'We went in a trip to Altai.', a: [2], fix: 'on', hint: 'Поездка — какой предлог?', why: 'We went on a trip.' },
            { t: 'translate', r: 'for', ru: 'Давай сходим на пробежку.', a: ["Let's go for a run", "Let's go running", 'Let us go for a run'], hint: 'Go for a run.', why: 'Let\'s go for a run.' },
            { t: 'choice', r: 'go-out', q: 'Are you going ___ tonight? — Yes, to a party.', opts: ['out', 'away', 'back'], a: 0, hint: 'Сходить куда-то развлечься.', why: 'Go out.' },
            { t: 'order', r: 'to', ru: 'Он пошёл домой в шесть.', a: 'He went home at six.', hint: 'Went + home.', why: 'He went home at six.' },
            { t: 'gap', r: 'went-been', q: "I've never ___ (go) skiing.", a: ['been', 'gone'], hint: 'Опыт — был и вернулся.', why: 'I\'ve never been skiing.' },
            { t: 'choice', r: 'to', q: "Let's go ___ the cinema.", opts: ['to', 'for', 'on'], a: 0, hint: 'Место.', why: 'Go to the cinema.' },
            { t: 'listen', r: 'ing', a: "We're going fishing at the weekend.", hint: 'Go + -ing.', why: 'Go fishing.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'get', level: 'A2',
        title: 'Get',
        sub: 'Получить, стать, добраться',
        intro: '<b>Get</b> — глагол-хамелеон: <i>get a letter</i> (получить), <i>get tired</i> (устать, стать усталым), <i>get home</i> (добраться домой), <i>get up</i> (встать). Значение зависит от того, что идёт после.',
        sections: [
            { r: 'receive', h: 'Get + существительное', sum: 'Get + существительное = получить, купить, достать: I got a letter. Can you get some bread?',
              html: `<p>I <b>got</b> a message from Anna. (получил)<br>Can you <b>get</b> some bread? (купить)<br>I need to <b>get</b> a ticket. (достать)</p>` },
            { r: 'become', h: 'Get + прилагательное', sum: 'Get + прилагательное = становиться: get tired, get cold, get dark, get better, get married.',
              html: `<p>It's <b>getting dark</b>. I'm <b>getting hungry</b>. She <b>got married</b> last year. I hope you <b>get better</b> soon.</p>
                <p>В разговоре get естественнее, чем become.</p>` },
            { r: 'move', h: 'Get + место', sum: 'Get to + место = добраться: get to work. Без to: get home, get here, get there.',
              html: `<p>How do you <b>get to</b> work? What time did you <b>get home</b>? When did you <b>get here</b>?</p>
                <p><s>get to home</s>, <s>get to here</s> — ошибки.</p>` },
            { r: 'in-out', h: 'Транспорт', sum: 'Get in / out of — машина, такси. Get on / off — автобус, поезд, самолёт, велосипед.',
              html: `<table class="gr-table"><tr><th>машина, такси</th><th>автобус, поезд, самолёт</th></tr>
                <tr><td>get <b>in</b> / get <b>out of</b></td><td>get <b>on</b> / get <b>off</b></td></tr></table>
                <p>Get <b>in</b> the taxi! Get <b>off</b> at the next stop.</p>` },
            { r: 'phrases', h: 'Частые выражения', sum: 'Get up (встать), get dressed (одеться), get ready (собраться), get lost (заблудиться), get on with (ладить).',
              html: `<p>I <b>get up</b> at seven. <b>Get dressed</b>, we're late! <b>Get ready</b>! We <b>got lost</b>. I <b>get on</b> well <b>with</b> my boss.</p>` }
        ],
        examples: [
            { en: 'I got a nice present for my birthday.', ru: 'На день рождения мне подарили отличный подарок.' },
            { en: "It's getting cold, let's go inside.", ru: 'Холодает, пойдём внутрь.' },
            { en: 'What time did you get home last night?', ru: 'Во сколько ты вчера вернулся домой?' },
            { en: 'Get off the bus at the second stop.', ru: 'Выходи на второй остановке.' },
            { en: 'We got lost in the old town.', ru: 'Мы заблудились в старом городе.' }
        ],
        mistakes: [
            { bad: 'I get to home at 7.', good: 'I get home at 7.', why: 'Перед home — без to.' },
            { bad: 'Get off the car.', good: 'Get out of the car.', why: 'Машина — get out of.' },
            { bad: 'I got in the bus.', good: 'I got on the bus.', why: 'Автобус — get on.' },
            { bad: 'When did you get to here?', good: 'When did you get here?', why: 'Перед here — без to.' }
        ],
        ex: [
            { t: 'choice', r: 'move', q: 'What time do you usually ___ home?', opts: ['get', 'get to', 'get at'], a: 0, hint: 'Перед home предлог не нужен.', why: 'Get home.' },
            { t: 'choice', r: 'become', q: "It's ___ dark. Let's go home.", opts: ['getting', 'get', 'got to'], a: 0, hint: 'Становится темно — прямо сейчас.', why: 'It\'s getting dark.' },
            { t: 'choice', r: 'in-out', q: 'Take bus number 5 and get ___ at the third stop.', opts: ['off', 'out', 'down'], a: 0, hint: 'Выходить из автобуса.', why: 'Get off the bus.' },
            { t: 'error', r: 'in-out', q: 'I got in the bus at the station.', a: [2], fix: 'on', hint: 'Автобус — in или on?', why: 'I got on the bus.' },
            { t: 'gap', r: 'become', q: 'She ___ (get) married last year.', a: ['got'], hint: 'Last year — прошедшее.', why: 'She got married.' },
            { t: 'choice', r: 'receive', q: 'Can you ___ some milk on your way home?', opts: ['get', 'become', 'arrive'], a: 0, hint: 'Купить.', why: 'Get some milk.' },
            { t: 'error', r: 'move', q: 'When did you get to here?', a: [4], fix: '(лишнее слово — убрать to)', hint: 'Нужен ли to перед here?', why: 'When did you get here?' },
            { t: 'choice', r: 'in-out', q: 'Quick! Get ___ the taxi!', opts: ['in', 'on', 'at'], a: 0, hint: 'Такси — как машина.', why: 'Get in the taxi.' },
            { t: 'translate', r: 'phrases', ru: 'Я обычно встаю в семь.', a: ['I usually get up at seven', 'I usually get up at 7'], hint: 'Вставать — get up.', why: 'I usually get up at seven.' },
            { t: 'choice', r: 'receive', q: 'I ___ a message from Anna an hour ago.', opts: ['got', 'get', 'getted'], a: 0, hint: 'Прошедшее время get.', why: 'Get → got.' },
            { t: 'order', r: 'phrases', ru: 'Я заблудился в лесу.', a: 'I got lost in the forest.', hint: 'Заблудиться — get lost.', why: 'I got lost in the forest.' },
            { t: 'gap', r: 'phrases', q: 'Hurry up and ___ ready!', a: ['get'], hint: 'Собраться — … ready.', why: 'Get ready!' },
            { t: 'choice', r: 'move', q: 'How do you get ___ work? — By metro.', opts: ['to', 'at', 'in'], a: 0, hint: 'Добраться до работы.', why: 'Get to work.' },
            { t: 'listen', r: 'become', a: "It's getting colder every day.", hint: 'Становится холоднее.', why: 'Get + прилагательное = становиться.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'do-make', level: 'A2',
        title: 'Do или make',
        sub: 'Сделать домашку или приготовить кофе?',
        intro: 'По-русски и то и другое — «делать», а по-английски <b>do</b> и <b>make</b> различаются. Грубо: <b>do</b> — выполнять действие, работу, обязанность; <b>make</b> — создавать, производить что-то новое. Но надёжнее всего выучить устойчивые сочетания.',
        sections: [
            { r: 'do', h: 'Do — действие, работа', sum: 'Do — выполнять работу и обязанности: do homework, do the housework, do the shopping, do the dishes, do exercise, do your best.',
              html: `<p>do homework · do the housework · do the shopping · do the cooking · do the dishes · do exercise · do a job · do business · do your best · do someone a favour</p>` },
            { r: 'make', h: 'Make — создать, результат', sum: 'Make — создать, получить результат: make a cake, make coffee, make a mistake, make a decision, make money, make friends, make a noise.',
              html: `<p>make a cake · make coffee / tea · make dinner · make a mistake · make a decision · make a plan · make money · make friends · make a noise · make a phone call · make the bed</p>` },
            { r: 'what', h: 'Do = делать вообще', sum: 'Когда не уточняем, что именно, — do: What do you do? What are you doing? Do something / nothing.',
              html: `<p><b>What do you do</b>? (кем работаешь) <b>What are you doing</b>? I have nothing to <b>do</b>. Let's <b>do</b> something fun.</p>` },
            { r: 'phrases', h: 'Запомнить парами', sum: 'Устойчивые пары: make the bed, make a phone call, do the dishes, do your best — их лучше учить целиком.',
              html: `<table class="gr-table"><tr><th>do</th><th>make</th></tr>
                <tr><td>homework, housework</td><td>a cake, coffee, dinner</td></tr>
                <tr><td>the shopping, the cooking</td><td>a mistake, a decision</td></tr>
                <tr><td>the dishes, the washing</td><td>money, friends</td></tr>
                <tr><td>exercise, sport</td><td>a noise, a mess</td></tr>
                <tr><td>your best, a favour</td><td>a phone call, the bed</td></tr></table>` }
        ],
        examples: [
            { en: "I'll do the dishes if you make dinner.", ru: 'Я помою посуду, если ты приготовишь ужин.' },
            { en: "Don't worry, everyone makes mistakes.", ru: 'Не переживай, все ошибаются.' },
            { en: 'She does yoga every morning.', ru: 'Она каждое утро занимается йогой.' },
            { en: 'We need to make a decision by Friday.', ru: 'Нам нужно принять решение к пятнице.' },
            { en: 'Could you do me a favour?', ru: 'Можешь сделать мне одолжение?' }
        ],
        mistakes: [
            { bad: 'I made my homework.', good: 'I did my homework.', why: 'Homework — do.' },
            { bad: 'I did a mistake.', good: 'I made a mistake.', why: 'Mistake — make.' },
            { bad: 'She does a lot of money.', good: 'She makes a lot of money.', why: 'Money — make.' },
            { bad: 'Can you do me a coffee?', good: 'Can you make me a coffee?', why: 'Приготовить — make.' }
        ],
        ex: [
            { t: 'choice', r: 'do', q: 'Have you ___ your homework?', opts: ['done', 'made', 'did'], a: 0, hint: 'Homework — do или make? И нужна 3-я форма.', why: 'Do homework → have done.' },
            { t: 'choice', r: 'make', q: "I'm sorry, I ___ a mistake.", opts: ['made', 'did', 'done'], a: 0, hint: 'Mistake — с каким глаголом?', why: 'Make a mistake.' },
            { t: 'choice', r: 'do', q: 'Who ___ the cooking in your family?', opts: ['does', 'makes', 'do'], a: 0, hint: 'The cooking — обязанность.', why: 'Do the cooking.' },
            { t: 'error', r: 'make', q: 'Can you do me a cup of tea?', a: [2], fix: 'make', hint: 'Приготовить чай.', why: 'Make me a cup of tea.' },
            { t: 'gap', r: 'make', q: 'We need to ___ a decision today.', a: ['make'], hint: 'Принять решение.', why: 'Make a decision.' },
            { t: 'choice', r: 'do', q: 'I ___ the shopping on Saturdays.', opts: ['do', 'make', 'does'], a: 0, hint: 'The shopping — обязанность, I.', why: 'I do the shopping.' },
            { t: 'error', r: 'make', q: 'She does a lot of money.', a: [1], fix: 'makes', hint: 'Зарабатывать деньги.', why: 'She makes a lot of money.' },
            { t: 'choice', r: 'make', q: "Please don't ___ so much noise!", opts: ['make', 'do', 'doing'], a: 0, hint: 'Шуметь.', why: 'Make a noise.' },
            { t: 'translate', r: 'phrases', ru: 'Я застелю кровать.', a: ["I'll make the bed", 'I will make the bed'], hint: 'Застелить кровать — устойчивое выражение.', why: 'I\'ll make the bed.' },
            { t: 'choice', r: 'do', q: 'I try to ___ exercise every day.', opts: ['do', 'make', 'have'], a: 0, hint: 'Делать упражнения.', why: 'Do exercise.' },
            { t: 'gap', r: 'make', q: "It's easy to ___ friends here.", a: ['make'], hint: 'Заводить друзей.', why: 'Make friends.' },
            { t: 'order', r: 'phrases', ru: 'Ты сделал всё возможное.', a: 'You did your best.', hint: 'Do your best.', why: 'You did your best.' },
            { t: 'choice', r: 'what', q: "What do you ___? — I'm a nurse.", opts: ['do', 'make', 'work'], a: 0, hint: 'Вопрос о профессии.', why: 'What do you do?' },
            { t: 'listen', r: 'phrases', a: "I'll do the dishes and you make the coffee.", hint: 'Do the dishes, make the coffee.', why: 'Посуда — do, кофе — make.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'have-action', level: 'A2',
        title: 'Have как действие: have breakfast, have a shower',
        sub: 'Завтракать, принимать душ, хорошо проводить время',
        intro: 'Have значит не только «иметь». В выражениях вроде <b>have breakfast</b> (завтракать), <b>have a shower</b> (принимать душ), <b>have a good time</b> (хорошо проводить время) это <b>действие</b>. И тогда have ведёт себя как обычный глагол: вопросы с do, можно Continuous, got не добавляют.',
        sections: [
            { r: 'idea', h: 'Have = действие', sum: 'В выражениях have breakfast, have a shower, have a good time have — действие, а не «иметь».',
              html: `<p>I <b>have breakfast</b> at eight. (завтракаю)<br>She's <b>having a shower</b>. (принимает душ)<br>We <b>had a great time</b>. (отлично провели время)</p>` },
            { r: 'food', h: 'Еда и напитки', sum: 'Have breakfast / lunch / dinner, have a coffee, have a sandwich, have something to eat.',
              html: `<p>have breakfast / lunch / dinner · have a coffee / a tea · have a sandwich · have something to eat · have a drink</p>
                <p>Вместо eat / drink в разговоре часто говорят have.</p>` },
            { r: 'other', h: 'Другие выражения', sum: 'Have a shower, a rest, a break, a party, a good time, a look, a chat, a try.',
              html: `<p>have a shower / a bath · have a rest / a break · have a party · have a good time / fun · have a look · have a chat · have a try</p>` },
            { r: 'forms', h: 'Как обычный глагол', sum: 'Вопросы и отрицания — с do / does / did: Do you have lunch at work? Бывает Continuous: I\'m having lunch.',
              html: `<p><b>Do</b> you <b>have</b> lunch at work? What time <b>did</b> you <b>have</b> dinner? We <b>don't have</b> breakfast on weekdays.</p>
                <p>Sorry, I'<b>m having</b> lunch. They'<b>re having</b> a party on Saturday.</p>
                <p><s>Have you lunch at work?</s></p>` },
            { r: 'no-got', h: 'Без got', sum: 'В значении действия got не используется: We have dinner at 7 (не have got dinner).',
              html: `<p><s>I have got breakfast at 8</s> → I <b>have</b> breakfast at 8.<br>Сравните: I'<b>ve got</b> a car. (владение — можно с got)</p>` }
        ],
        examples: [
            { en: 'We usually have dinner at seven.', ru: 'Обычно мы ужинаем в семь.' },
            { en: "I'm having a shower, can you answer the door?", ru: 'Я в душе, можешь открыть дверь?' },
            { en: 'Did you have a good weekend?', ru: 'Хорошо провёл выходные?' },
            { en: "Let's have a break and get some coffee.", ru: 'Давай сделаем перерыв и возьмём кофе.' },
            { en: 'Can I have a look at your new phone?', ru: 'Можно посмотреть твой новый телефон?' }
        ],
        mistakes: [
            { bad: 'I have got breakfast at 8.', good: 'I have breakfast at 8.', why: 'Действие — без got.' },
            { bad: 'Have you lunch at work?', good: 'Do you have lunch at work?', why: 'Вопрос — с do.' },
            { bad: 'She has a shower now.', good: "She's having a shower now.", why: 'Прямо сейчас — Continuous.' },
            { bad: 'We had a fun.', good: 'We had fun.', why: 'Fun — без a (или had a good time).' }
        ],
        ex: [
            { t: 'choice', r: 'food', q: 'What time do you ___ breakfast?', opts: ['have', 'eat a', 'take'], a: 0, hint: 'Завтракать = … breakfast.', why: 'Have breakfast.' },
            { t: 'choice', r: 'forms', q: "Sorry, I can't talk. I ___ lunch.", opts: ["'m having", 'have got', 'has'], a: 0, hint: 'Прямо сейчас.', why: 'I\'m having lunch.' },
            { t: 'error', r: 'no-got', q: 'I have got a shower every morning.', a: [2], fix: '(лишнее слово — убрать got)', hint: 'Душ — владение или действие?', why: 'I have a shower every morning.' },
            { t: 'choice', r: 'forms', q: '___ you have lunch at work?', opts: ['Do', 'Have', 'Are'], a: 0, hint: 'Have-действие в вопросе — как обычный глагол.', why: 'Do you have lunch…?' },
            { t: 'gap', r: 'other', q: 'We ___ (have) a great time at the party yesterday.', a: ['had'], hint: 'Yesterday.', why: 'We had a great time.' },
            { t: 'choice', r: 'other', q: "Let's ___ a break. I'm tired.", opts: ['have', 'do', 'make'], a: 0, hint: 'Сделать перерыв.', why: 'Have a break.' },
            { t: 'error', r: 'forms', q: 'Have you dinner with your family?', a: [0], fix: 'Do you have…?', hint: 'Как строится вопрос с have-действием?', why: 'Do you have dinner with your family?' },
            { t: 'choice', r: 'other', q: 'Can I ___ a look at your photos?', opts: ['have', 'do', 'make'], a: 0, hint: 'Посмотреть = … a look.', why: 'Have a look.' },
            { t: 'translate', r: 'other', ru: 'Я принимаю душ каждое утро.', a: ['I have a shower every morning', 'I take a shower every morning'], hint: 'Have a shower.', why: 'I have a shower every morning.' },
            { t: 'transform', r: 'forms', task: 'Сделайте вопрос', q: 'She had a good time.', a: ['Did she have a good time?'], hint: 'Did + she + have.', why: 'Did she have a good time?' },
            { t: 'order', r: 'food', ru: 'Давай выпьем кофе.', a: "Let's have a coffee.", hint: 'Let\'s + have…', why: 'Let\'s have a coffee.' },
            { t: 'gap', r: 'forms', q: 'They ___ (have) a party next Saturday. (уже договорились)', a: ['are having', "'re having"], hint: 'Договорённость — Present Continuous.', why: 'They are having a party.' },
            { t: 'choice', r: 'no-got', q: 'We ___ dinner at seven every day.', opts: ['have', 'have got', 'are having'], a: 0, hint: 'Каждый день, действие.', why: 'We have dinner at seven.' },
            { t: 'listen', r: 'forms', a: 'Did you have a nice weekend?', hint: 'Вопрос с did.', why: 'Did you have…?' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'pronouns', level: 'A1',
        title: 'I / me / my / mine',
        sub: 'Личные и притяжательные местоимения',
        intro: 'У каждого местоимения четыре формы: <b>I</b> (кто? — подлежащее), <b>me</b> (кого? кому? — после глагола и предлога), <b>my</b> (мой + существительное) и <b>mine</b> (мой — без существительного). По-русски «мой» одно, а в английском выбор зависит от того, стоит ли после него существительное.',
        sections: [
            { r: 'subject', h: 'I, you, he… — кто делает', sum: 'Перед глаголом, в роли подлежащего: I, you, he, she, it, we, they.',
              html: `<table class="gr-table"><tr><th>кто?</th><th>кого? кому?</th><th>чей? + сущ.</th><th>чей? без сущ.</th></tr>
                <tr><td>I</td><td>me</td><td>my</td><td>mine</td></tr>
                <tr><td>you</td><td>you</td><td>your</td><td>yours</td></tr>
                <tr><td>he</td><td>him</td><td>his</td><td>his</td></tr>
                <tr><td>she</td><td>her</td><td>her</td><td>hers</td></tr>
                <tr><td>it</td><td>it</td><td>its</td><td>—</td></tr>
                <tr><td>we</td><td>us</td><td>our</td><td>ours</td></tr>
                <tr><td>they</td><td>them</td><td>their</td><td>theirs</td></tr></table>
                <p><b>She</b> works in a bank. <b>They</b> live near us.</p>` },
            { r: 'object', h: 'Me, him, them — после глагола и предлога', sum: 'После глагола и после предлога: Call me. Look at them. This is for him.',
              html: `<p>Can you help <b>me</b>? I saw <b>her</b> yesterday. Look at <b>them</b>! This present is for <b>you</b>.</p>
                <p>В коротком ответе тоже объектная форма: Who wants tea? — <b>Me!</b></p>` },
            { r: 'my', h: 'My, your, his… + существительное', sum: 'Перед существительным: my bag, her husband, their house.',
              html: `<p><b>My</b> name is Alex. Is this <b>your</b> phone? Tom lives with <b>his</b> parents. <b>Our</b> flat is small.</p>
                <p>His — если владелец мужчина, her — если женщина: Anna and <b>her</b> brother.</p>` },
            { r: 'mine', h: 'Mine, yours, hers… — без существительного', sum: 'Вместо «my + сущ.», когда существительное не повторяем: It\'s mine. A friend of mine.',
              html: `<p>Is this your bag? — Yes, it's <b>mine</b>. (= my bag)<br>That isn't my coat. <b>Mine</b> is black.</p>
                <p>«Один из моих друзей» — <b>a friend of mine</b>, a colleague of <b>hers</b>.</p>` },
            { r: 'its', h: 'Its и it\'s', sum: 'Its — «его/её» про предмет или животное (без апострофа). It\'s = it is / it has.',
              html: `<p>The cat is eating <b>its</b> food. The company changed <b>its</b> name.</p>
                <p><b>It's</b> cold today. (= it is) <s>The dog wants it's ball.</s></p>` }
        ],
        examples: [
            { en: 'My sister lives in London with her husband.', ru: 'Моя сестра живёт в Лондоне с мужем.' },
            { en: "Can you call me tomorrow?", ru: 'Можешь позвонить мне завтра?' },
            { en: "Is this umbrella yours? — No, mine is blue.", ru: 'Это твой зонт? — Нет, мой синий.' },
            { en: 'We know them, but they don\'t know us.', ru: 'Мы их знаем, а они нас — нет.' },
            { en: 'Lisa is an old friend of mine.', ru: 'Лиза — моя старая подруга.' }
        ],
        mistakes: [
            { bad: 'Me and Tom are friends.', good: 'Tom and I are friends.', why: 'Подлежащее — I (и себя называют вторым).' },
            { bad: 'This book is my.', good: 'This book is mine.', why: 'Без существительного — mine.' },
            { bad: 'Anna and his brother.', good: 'Anna and her brother.', why: 'Владелец — женщина: her.' },
            { bad: 'The dog wants it\'s ball.', good: 'The dog wants its ball.', why: 'Its — без апострофа.' }
        ],
        ex: [
            { t: 'choice', r: 'subject', q: '___ is my brother. His name is Max.', opts: ['He', 'Him', 'His'], a: 0, hint: 'Кто? — перед глаголом.', why: 'He is my brother.' },
            { t: 'choice', r: 'object', q: "Can you help ___? I'm lost.", opts: ['me', 'I', 'my'], a: 0, hint: 'Помочь кому? — после глагола.', why: 'Help me.' },
            { t: 'choice', r: 'my', q: 'This is Anna and that is ___ husband.', opts: ['her', 'she', 'hers'], a: 0, hint: 'Чей муж? Перед существительным.', why: 'Her husband.' },
            { t: 'choice', r: 'mine', q: "Is this your bag? — No, it isn't ___.", opts: ['mine', 'my', 'me'], a: 0, hint: 'После нет существительного.', why: "It isn't mine." },
            { t: 'error', r: 'object', q: 'My parents love I very much.', a: [3], fix: 'me', hint: 'Любят кого? Какая форма после глагола?', why: 'My parents love me very much.' },
            { t: 'error', r: 'mine', q: 'This phone is my, not yours.', a: [3], fix: 'mine', hint: 'После «my» нет существительного.', why: 'This phone is mine, not yours.' },
            { t: 'error', r: 'its', q: "The dog is eating it's dinner.", a: [4], fix: 'its', hint: "It's = it is. А здесь «его ужин».", why: 'The dog is eating its dinner.' },
            { t: 'gap', r: 'my', q: "I know Tom, but I don't know ___ (he) sister.", a: ['his'], hint: 'Чья сестра? Перед существительным.', why: 'His sister.' },
            { t: 'gap', r: 'object', q: "Where are my keys? I can't find ___ (they).", a: ['them'], hint: 'Найти кого/что? — после глагола.', why: "I can't find them." },
            { t: 'transform', r: 'mine', task: 'Ответьте «да» с притяжательным местоимением (mine, hers…)', q: "Is this Kate's coat?", a: ["Yes, it's hers.", 'Yes, it is hers.'], hint: 'Kate — она. Без существительного.', why: "Yes, it's hers." },
            { t: 'translate', r: 'my', ru: 'Это мой друг, а это его жена.', a: ['This is my friend and this is his wife', 'This is my friend and that is his wife'], hint: 'My friend… his wife.', why: 'This is my friend and this is his wife.' },
            { t: 'order', r: 'object', ru: 'Ты можешь позвонить мне завтра?', a: 'Can you call me tomorrow?', hint: 'Can you call + кого…', why: 'Can you call me tomorrow?' },
            { t: 'choice', r: 'mine', q: 'Sam is a good friend of ___.', opts: ['mine', 'my', 'me'], a: 0, hint: 'A friend of … — без существительного.', why: 'A friend of mine.' },
            { t: 'choice', r: 'its', q: 'The company changed ___ name last year.', opts: ['its', "it's", 'it'], a: 0, hint: 'Чьё имя? Про компанию.', why: 'Its name.' },
            { t: 'listen', r: 'mine', a: 'Is this pen yours or mine?', hint: 'Yours… mine.', why: 'Yours or mine.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'myself', level: 'A2',
        title: 'Myself, yourself, themselves',
        sub: 'Возвратные местоимения и each other',
        intro: 'Русскому «себя / -ся» в английском соответствует <b>myself, yourself, himself…</b> — но далеко не всегда. Их ставят, когда человек делает что-то <b>с самим собой</b> (I cut myself) или <b>сам, без помощи</b> (I did it myself). А многие «-ся» глаголы (одеваться, расслабляться, встречаться) обходятся без них.',
        sections: [
            { r: 'forms', h: 'Формы', sum: 'Myself, yourself, himself, herself, itself, ourselves, yourselves, themselves.',
              html: `<table class="gr-table"><tr><th>I</th><td>myself</td><th>we</th><td>ourselves</td></tr>
                <tr><th>you (один)</th><td>yourself</td><th>you (много)</th><td>yourselves</td></tr>
                <tr><th>he / she / it</th><td>himself / herself / itself</td><th>they</th><td>themselves</td></tr></table>
                <p>Во множественном — <b>-selves</b>. Слов <s>hisself, theirselves</s> нет.</p>` },
            { r: 'same', h: 'Действие на самого себя', sum: 'Когда тот, кто делает, и тот, с кем делают, — одно лицо: I hurt myself. She looked at herself.',
              html: `<p>I <b>hurt myself</b>. (ушибся) Be careful, don't <b>cut yourself</b>!<br>She looked at <b>herself</b> in the mirror.</p>
                <p>Сравните: She looked at <b>her</b>. (на другую женщину)</p>` },
            { r: 'phrases', h: 'Сам; by myself; enjoy yourself', sum: 'Сам, без помощи: I did it myself. Один: by myself. Enjoy yourself! Help yourself!',
              html: `<p>I painted the room <b>myself</b>. (сам) Did you make this cake <b>yourself</b>?</p>
                <p><b>by myself</b> = один, без компании: He lives <b>by himself</b>.</p>
                <p><b>Enjoy yourself!</b> (Хорошо проведи время!) <b>Help yourself!</b> (Угощайся!) <b>Make yourself at home.</b></p>` },
            { r: 'not', h: 'Где НЕ нужно', sum: 'Без myself: get dressed, wash, shave, relax, feel, concentrate, meet.',
              html: `<p>I <b>get dressed</b> (<s>dress myself</s>), have a shower, <b>relax</b>, <b>feel</b> better, <b>concentrate</b>, <b>meet</b> at six.</p>
                <p><s>I feel myself tired.</s> → I feel tired.</p>` },
            { r: 'each-other', h: 'Each other — друг друга', sum: 'Each other — друг друга (взаимно): They love each other. Themselves — каждый себя.',
              html: `<p>Tom and Anna love <b>each other</b>. (он её, она его)<br>We send messages to <b>each other</b>.</p>
                <p>Сравните: They looked at <b>themselves</b>. (каждый на себя) — They looked at <b>each other</b>. (друг на друга)</p>` }
        ],
        examples: [
            { en: 'I cut myself while I was cooking.', ru: 'Я порезался, пока готовил.' },
            { en: 'Did you build this table yourself?', ru: 'Ты сам сделал этот стол?' },
            { en: 'She went to Paris by herself.', ru: 'Она поехала в Париж одна.' },
            { en: 'Enjoy yourselves and see you tomorrow!', ru: 'Хорошо вам повеселиться, до завтра!' },
            { en: "We've known each other for ten years.", ru: 'Мы знаем друг друга десять лет.' }
        ],
        mistakes: [
            { bad: 'I feel myself tired.', good: 'I feel tired.', why: 'Feel — без myself.' },
            { bad: 'Let\'s meet ourselves at 6.', good: "Let's meet at 6.", why: 'Meet — без ourselves.' },
            { bad: 'They did it theirselves.', good: 'They did it themselves.', why: 'Только themselves.' },
            { bad: 'They often help themselves. (= друг другу)', good: 'They often help each other.', why: 'Друг другу — each other.' }
        ],
        ex: [
            { t: 'choice', r: 'same', q: 'She looked at ___ in the mirror.', opts: ['herself', 'himself', 'themselves'], a: 0, hint: 'She — какая форма?', why: 'She looked at herself.' },
            { t: 'choice', r: 'phrases', q: 'Did you enjoy ___ at the party, guys?', opts: ['yourselves', 'yourself', 'themselves'], a: 0, hint: 'Guys — вас много.', why: 'Enjoy yourselves.' },
            { t: 'error', r: 'not', q: 'I feel myself much better today.', a: [2], fix: '(лишнее слово — убрать myself)', hint: 'Feel по-английски без «себя».', why: 'I feel much better today.' },
            { t: 'choice', r: 'phrases', q: 'He lives by ___ in a small flat.', opts: ['himself', 'him', 'his'], a: 0, hint: 'Один = by + …self.', why: 'He lives by himself.' },
            { t: 'choice', r: 'each-other', q: 'Tom and Anna love ___. They are married.', opts: ['each other', 'themselves', 'them'], a: 0, hint: 'Он её, а она его.', why: 'They love each other.' },
            { t: 'error', r: 'forms', q: 'They built the house theirselves.', a: [4], fix: 'themselves', hint: 'Такого слова нет.', why: 'They built the house themselves.' },
            { t: 'gap', r: 'same', q: "Be careful! Don't cut ___ (you).", a: ['yourself'], hint: 'Говорим одному человеку.', why: "Don't cut yourself." },
            { t: 'gap', r: 'phrases', q: "We didn't join a group. We travelled by ___ (we).", a: ['ourselves'], hint: 'We → …selves.', why: 'By ourselves.' },
            { t: 'choice', r: 'not', q: 'I usually ___ before breakfast.', opts: ['get dressed', 'dress me', 'dress myself up'], a: 0, hint: 'Одеваться — обычное выражение без myself.', why: 'I get dressed.' },
            { t: 'error', r: 'each-other', q: 'We send messages to ourselves every day.', a: [4], fix: 'each other', hint: 'Пишем друг другу.', why: 'We send messages to each other.' },
            { t: 'translate', r: 'phrases', ru: 'Угощайся!', a: ['Help yourself!', 'Help yourselves!'], hint: 'Help + …self.', why: 'Help yourself!' },
            { t: 'transform', r: 'phrases', task: 'Ответьте, что она сделала это сама (herself)', q: 'Did someone cut her hair for her?', a: ['No, she cut it herself.', 'No, she cut her hair herself.'], hint: 'No, she cut it …', why: 'No, she cut it herself.' },
            { t: 'order', r: 'phrases', ru: 'Он сам починил машину.', a: 'He fixed the car himself.', hint: 'Himself — в конце.', why: 'He fixed the car himself.' },
            { t: 'choice', r: 'same', q: 'I hurt ___ when I fell off my bike.', opts: ['myself', 'me', 'my'], a: 0, hint: 'Ушиб себя.', why: 'I hurt myself.' },
            { t: 'listen', r: 'phrases', a: 'Make yourself at home.', hint: 'Будь как дома.', why: 'Make yourself at home.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'possessive-s', level: 'A1',
        title: '\'s и whose',
        sub: 'Чей? Tom\'s car, my parents\' house',
        intro: 'Чтобы сказать «машина Тома», в английском владельца ставят <b>впереди</b> и добавляют <b>\'s</b>: <b>Tom\'s car</b>. Так говорят про людей и животных. Про предметы обычно используют <b>of</b>: the end of the film. Спросить «чей?» — <b>whose</b>.',
        sections: [
            { r: 'people', h: 'Tom\'s car', sum: 'Владелец (человек, животное) + \'s + предмет: Tom\'s car, my mother\'s job, the dog\'s bed.',
              html: `<p><b>Kate's</b> brother · my <b>father's</b> car · the <b>cat's</b> food · <b>James's</b> idea</p>
                <p>Порядок обратный русскому: «машина отца» → <b>my father's car</b>. <s>the car of my father</s></p>` },
            { r: 'plural', h: 'Parents\' и children\'s', sum: 'Множественное на -s — только апостроф: my parents\' house. Без -s — \'s: children\'s, men\'s.',
              html: `<p>my <b>parents'</b> house · the <b>students'</b> books · the <b>girls'</b> room (двух девочек)</p>
                <p>Но: the <b>children's</b> toys · <b>men's</b> clothes · <b>people's</b> names</p>` },
            { r: 'two', h: 'Tom and Ann\'s', sum: 'Если владельцев двое (общее) — \'s только у последнего: Tom and Ann\'s wedding.',
              html: `<p><b>Tom and Ann's</b> wedding (одна свадьба на двоих)<br>my <b>aunt and uncle's</b> house</p>` },
            { r: 'place', h: 'At my sister\'s, at the doctor\'s', sum: 'Дом или место можно не называть: at Anna\'s (у Анны дома), at the dentist\'s (у зубного).',
              html: `<p>I stayed <b>at my sister's</b>. (= at my sister's house)<br>I'm going to the <b>dentist's</b> / the <b>hairdresser's</b>.</p>` },
            { r: 'of', h: 'Of — для предметов', sum: 'Про предметы и места чаще of: the end of the film, the name of the street.',
              html: `<p>the <b>end of</b> the film · the <b>name of</b> the street · the <b>top of</b> the page · the <b>door of</b> the car</p>
                <p><s>the street's name</s> звучит неестественно.</p>` },
            { r: 'whose', h: 'Whose — чей?', sum: 'Whose + сущ. — чей? Whose bag is this? Не путать с who\'s = who is.',
              html: `<p><b>Whose</b> bag is this? — It's Anna's. <b>Whose</b> are these keys? — Mine.</p>
                <p><b>Who's</b> = who is: <b>Who's</b> that man? <s>Who's bag is this?</s></p>` }
        ],
        examples: [
            { en: "My brother's wife is a teacher.", ru: 'Жена моего брата — учительница.' },
            { en: "Whose car is parked outside?", ru: 'Чья машина стоит у дома?' },
            { en: "We spent the weekend at my parents'.", ru: 'Мы провели выходные у родителей.' },
            { en: "The children's room is next to ours.", ru: 'Детская рядом с нашей комнатой.' },
            { en: 'I fell asleep before the end of the film.', ru: 'Я заснул до конца фильма.' }
        ],
        mistakes: [
            { bad: 'the car of my father', good: "my father's car", why: 'Про людей — \'s.' },
            { bad: "Who's phone is this?", good: 'Whose phone is this?', why: "Who's = who is; «чей» — whose." },
            { bad: "the childrens' toys", good: "the children's toys", why: 'Children без -s → \'s.' },
            { bad: "Tom's and Ann's wedding", good: "Tom and Ann's wedding", why: 'Общее — \'s только у последнего.' }
        ],
        ex: [
            { t: 'choice', r: 'people', q: 'This is ___ car. He bought it last year.', opts: ["my father's", 'my fathers', 'of my father'], a: 0, hint: 'Владелец + \'s + предмет.', why: "My father's car." },
            { t: 'choice', r: 'plural', q: 'I have two daughters. The ___ bedroom is upstairs.', opts: ["girls'", "girl's", 'girls'], a: 0, hint: 'Девочек две, слово уже на -s.', why: "The girls' bedroom." },
            { t: 'choice', r: 'plural', q: 'This shop sells ___ clothes.', opts: ["children's", "childrens'", 'childrens'], a: 0, hint: 'Children — без -s на конце.', why: "Children's clothes." },
            { t: 'error', r: 'whose', q: "Who's bag is this?", a: [0], fix: 'Whose', hint: "Who's = who is.", why: 'Whose bag is this?' },
            { t: 'error', r: 'people', q: 'This is the bag of Anna.', a: [2, 3, 4, 5], fix: "Anna's bag", hint: 'Про человека — другой порядок.', why: "This is Anna's bag." },
            { t: 'choice', r: 'of', q: "I don't know the ___.", opts: ['name of the street', "street's name", 'name street'], a: 0, hint: 'Про предметы и места — of.', why: 'The name of the street.' },
            { t: 'gap', r: 'people', q: 'Kate has a brother. ___ (Kate) brother is a doctor.', a: ["Kate's"], hint: 'Kate + \'s.', why: "Kate's brother." },
            { t: 'gap', r: 'whose', q: '___ phone is ringing? — Mine.', a: ['Whose'], hint: 'Чей?', why: 'Whose phone…?' },
            { t: 'choice', r: 'two', q: 'We went to ___ wedding in June.', opts: ["Tom and Lisa's", "Tom's and Lisa's", 'Tom and Lisa'], a: 0, hint: 'Одна свадьба на двоих.', why: "Tom and Lisa's wedding." },
            { t: 'choice', r: 'place', q: "I'm going to the ___. I have a toothache.", opts: ["dentist's", 'dentists', 'dentist of'], a: 0, hint: 'К зубному = to the dentist\'s.', why: "To the dentist's." },
            { t: 'transform', r: 'plural', task: 'Перепишите с апострофом', q: 'The car of my parents is new.', a: ["My parents' car is new."], hint: 'Parents уже на -s.', why: "My parents' car is new." },
            { t: 'translate', r: 'whose', ru: 'Чья это куртка?', a: ['Whose jacket is this?', 'Whose jacket is it?', 'Whose is this jacket?'], hint: 'Whose jacket…', why: 'Whose jacket is this?' },
            { t: 'order', r: 'people', ru: 'Это комната моего брата.', a: "This is my brother's room.", hint: "My brother's + room.", why: "This is my brother's room." },
            { t: 'error', r: 'plural', q: "The childrens' toys are everywhere.", a: [1], fix: "children's", hint: 'Children и так множественное.', why: "The children's toys." },
            { t: 'listen', r: 'whose', a: 'Whose keys are these?', hint: 'Whose…', why: 'Whose keys are these?' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'plural', level: 'A1',
        title: 'Единственное и множественное число',
        sub: 'Cats, boxes, children, jeans',
        intro: 'Обычно множественное число образуется окончанием <b>-s</b>: a cat → cats. Но есть правила написания (box<b>es</b>, bab<b>ies</b>, lea<b>ves</b>), горстка неправильных слов (men, children, feet) и слова, которые в английском всегда во множественном (jeans, glasses), хотя по-русски бывают и в единственном.',
        sections: [
            { r: 'rules', h: '-s, -es, -ies, -ves', sum: 'Обычно -s. После s, x, sh, ch — -es. Согласная + y → -ies. Многие на -f / -fe → -ves.',
              html: `<table class="gr-table"><tr><th>обычно</th><td>cat → cat<b>s</b>, car → car<b>s</b></td></tr>
                <tr><th>-s, -x, -sh, -ch</th><td>bus → bus<b>es</b>, box → box<b>es</b>, dish → dish<b>es</b>, watch → watch<b>es</b></td></tr>
                <tr><th>согласная + y</th><td>baby → bab<b>ies</b>, city → cit<b>ies</b> (но day → day<b>s</b>)</td></tr>
                <tr><th>-f / -fe</th><td>leaf → lea<b>ves</b>, knife → kni<b>ves</b>, wife → wi<b>ves</b></td></tr></table>` },
            { r: 'irregular', h: 'Неправильные', sum: 'Man → men, woman → women, child → children, foot → feet, tooth → teeth, mouse → mice, person → people.',
              html: `<p>man → <b>men</b> · woman → <b>women</b> · child → <b>children</b> · foot → <b>feet</b> · tooth → <b>teeth</b> · mouse → <b>mice</b> · person → <b>people</b></p>
                <p>Не меняются: fish → fish, sheep → sheep.</p>` },
            { r: 'pair', h: 'Jeans, glasses, scissors', sum: 'Парные предметы всегда во множественном: jeans are, my glasses are. Одна штука — a pair of.',
              html: `<p>trousers, jeans, shorts, pyjamas, glasses, scissors — всегда <b>are</b>:<br>My jeans <b>are</b> new. Where <b>are</b> my glasses?</p>
                <p>«Одни джинсы» — <b>a pair of</b> jeans. <s>a jean, a trouser</s></p>` },
            { r: 'verb', h: 'People are, news is', sum: 'People и police — с are. News — с is (несмотря на -s).',
              html: `<p>The <b>people</b> here <b>are</b> friendly. The <b>police are</b> coming.</p>
                <p>The <b>news is</b> good. (news — одно неисчисляемое слово)</p>` }
        ],
        examples: [
            { en: 'There are two buses every hour.', ru: 'Автобус ходит дважды в час.' },
            { en: 'Our children love the parks in this city.', ru: 'Наши дети любят парки этого города.' },
            { en: 'These trousers are too long for me.', ru: 'Эти брюки мне длинноваты.' },
            { en: 'I bought a pair of sunglasses.', ru: 'Я купил солнцезащитные очки.' },
            { en: 'How many people work here?', ru: 'Сколько человек здесь работает?' }
        ],
        mistakes: [
            { bad: 'two childs', good: 'two children', why: 'Неправильная форма.' },
            { bad: 'My jeans is dirty.', good: 'My jeans are dirty.', why: 'Jeans — всегда множественное.' },
            { bad: 'The people is nice.', good: 'The people are nice.', why: 'People — с are.' },
            { bad: 'The news are bad.', good: 'The news is bad.', why: 'News — с is.' }
        ],
        ex: [
            { t: 'choice', r: 'rules', q: 'There are three ___ on the table.', opts: ['boxes', 'boxs', 'box'], a: 0, hint: 'После x — -es.', why: 'Boxes.' },
            { t: 'gap', r: 'rules', q: 'Two ___ (baby) are sleeping in the next room.', a: ['babies'], hint: 'Согласная + y → -ies.', why: 'Babies.' },
            { t: 'choice', r: 'irregular', q: 'How many ___ have you got? — Two, a boy and a girl.', opts: ['children', 'childs', 'childrens'], a: 0, hint: 'Неправильная форма от child.', why: 'Children.' },
            { t: 'error', r: 'irregular', q: 'My foots hurt after the long walk.', a: [1], fix: 'feet', hint: 'Foot — неправильное слово.', why: 'My feet hurt.' },
            { t: 'choice', r: 'pair', q: 'These jeans ___ too small for me.', opts: ['are', 'is', 'am'], a: 0, hint: 'Jeans — всегда множественное.', why: 'These jeans are…' },
            { t: 'error', r: 'verb', q: 'The people in this town is very friendly.', a: [5], fix: 'are', hint: 'People — множественное.', why: 'The people… are very friendly.' },
            { t: 'gap', r: 'rules', q: 'In autumn the ___ (leaf) fall from the trees.', a: ['leaves'], hint: '-f → -ves.', why: 'Leaves.' },
            { t: 'choice', r: 'pair', q: "Where are my ___? I can't read without them.", opts: ['glasses', 'glass', 'glasse'], a: 0, hint: 'Очки — парный предмет.', why: 'My glasses.' },
            { t: 'gap', r: 'irregular', q: 'The dentist checked all my ___ (tooth).', a: ['teeth'], hint: 'Tooth — как foot.', why: 'Teeth.' },
            { t: 'choice', r: 'verb', q: 'The news ___ really good today!', opts: ['is', 'are', 'were'], a: 0, hint: 'News — неисчисляемое.', why: 'The news is good.' },
            { t: 'transform', r: 'irregular', task: 'Поставьте во множественное число', q: 'The woman is a teacher.', a: ['The women are teachers.'], hint: 'Woman → women, is → are, a teacher → teachers.', why: 'The women are teachers.' },
            { t: 'translate', r: 'pair', ru: 'Мои новые брюки чёрные.', a: ['My new trousers are black', 'My new pants are black'], hint: 'Trousers + are.', why: 'My new trousers are black.' },
            { t: 'order', r: 'irregular', ru: 'В парке много людей.', a: 'There are a lot of people in the park.', hint: 'There are a lot of…', why: 'There are a lot of people in the park.' },
            { t: 'error', r: 'rules', q: 'We visited many citys in Spain.', a: [3], fix: 'cities', hint: 'Согласная + y.', why: 'Many cities.' },
            { t: 'listen', r: 'irregular', a: 'Two men and three women are waiting outside.', hint: 'Men… women.', why: 'Men, women.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'countable', level: 'A1',
        title: 'Исчисляемые и неисчисляемые',
        sub: 'A chair или furniture, many или much',
        intro: 'Исчисляемые существительные можно посчитать: <b>a chair, two chairs</b>. Неисчисляемые — нет: <b>water, money, advice</b>. У них нет a / an и множественного числа, а глагол — в единственном. Главная ловушка: часть слов исчисляемы по-русски, но не по-английски (advice, information, furniture, news).',
        sections: [
            { r: 'count', h: 'Исчисляемые', sum: 'Можно посчитать: a / an в единственном, -s во множественном, many, a few: a chair, three chairs, many friends.',
              html: `<p><b>a</b> chair → two chair<b>s</b> · <b>an</b> apple → some apple<b>s</b> · <b>many</b> friends · <b>a few</b> questions</p>
                <p>В единственном числе одно не стоит: <s>I have car</s> → I have <b>a</b> car.</p>` },
            { r: 'uncount', h: 'Неисчисляемые', sum: 'Без a / an и без -s, глагол в единственном: water, money, advice, information, furniture, news, hair, work.',
              html: `<p>water, milk, bread, rice, money, music, time, weather, work, homework, <b>advice, information, furniture, luggage, news, hair</b></p>
                <p>The money <b>is</b> on the table. Your hair <b>looks</b> nice.<br><s>an advice, informations, furnitures</s></p>` },
            { r: 'some', h: 'Some, much, many', sum: 'Some / any — с обоими. Many / How many — с исчисляемыми, much / How much — с неисчисляемыми.',
              html: `<table class="gr-table"><tr><th></th><th>исчисляемые</th><th>неисчисляемые</th></tr>
                <tr><td>сколько?</td><td>How <b>many</b> eggs?</td><td>How <b>much</b> milk?</td></tr>
                <tr><td>немного</td><td><b>a few</b> eggs</td><td><b>a little</b> milk</td></tr>
                <tr><td>оба</td><td colspan="2">some, any, a lot of</td></tr></table>` },
            { r: 'piece', h: 'A piece of, a glass of', sum: 'Чтобы посчитать неисчисляемое: a piece of advice, a glass of water, a bottle of milk, a loaf of bread.',
              html: `<p><b>a piece of</b> advice / information / furniture · <b>a glass of</b> water · <b>a cup of</b> tea · <b>a bottle of</b> milk · <b>a loaf of</b> bread · <b>a bar of</b> chocolate</p>` },
            { r: 'both', h: 'И так, и так', sum: 'Некоторые слова меняют смысл: coffee (напиток) — a coffee (чашка), chicken (мясо) — a chicken (птица), paper — a paper (газета).',
              html: `<p>I like <b>coffee</b>. — Can I have <b>a coffee</b>? (чашку)<br><b>chicken</b> (курятина) — <b>a chicken</b> (курица)<br><b>paper</b> (бумага) — <b>a paper</b> (газета) · <b>hair</b> (волосы) — <b>a hair</b> (один волос)</p>` }
        ],
        examples: [
            { en: 'Can you give me some advice?', ru: 'Можешь дать мне совет?' },
            { en: "How much luggage do you have?", ru: 'Сколько у вас багажа?' },
            { en: 'There are a few eggs and a little milk.', ru: 'Есть несколько яиц и немного молока.' },
            { en: 'We need some new furniture for the kitchen.', ru: 'Нам нужна новая мебель на кухню.' },
            { en: "I'd like two coffees and a piece of cake.", ru: 'Мне две чашки кофе и кусок торта.' }
        ],
        mistakes: [
            { bad: 'an advice', good: 'some advice / a piece of advice', why: 'Advice — неисчисляемое.' },
            { bad: 'How many money?', good: 'How much money?', why: 'Money — неисчисляемое → much.' },
            { bad: 'Your hairs are long.', good: 'Your hair is long.', why: 'Волосы на голове — hair, единственное.' },
            { bad: 'informations', good: 'information', why: 'Без -s.' }
        ],
        ex: [
            { t: 'choice', r: 'uncount', q: 'Can you give me some ___?', opts: ['advice', 'advices', 'an advice'], a: 0, hint: 'Advice — неисчисляемое.', why: 'Some advice.' },
            { t: 'choice', r: 'uncount', q: 'Your hair ___ lovely today.', opts: ['looks', 'look', 'are looking'], a: 0, hint: 'Hair — единственное число.', why: 'Your hair looks lovely.' },
            { t: 'error', r: 'uncount', q: 'I need an information about the trains.', a: [2], fix: 'some', hint: 'Information не бывает с an.', why: 'I need some information.' },
            { t: 'choice', r: 'some', q: 'How ___ money have you got?', opts: ['much', 'many', 'a lot'], a: 0, hint: 'Money — неисчисляемое.', why: 'How much money?' },
            { t: 'choice', r: 'some', q: 'How ___ people came to the party?', opts: ['many', 'much', 'lot'], a: 0, hint: 'People можно посчитать.', why: 'How many people?' },
            { t: 'gap', r: 'piece', q: 'Can I have a ___ of water, please?', a: ['glass', 'bottle', 'cup'], hint: 'Стакан воды.', why: 'A glass of water.' },
            { t: 'error', r: 'uncount', q: 'We bought new furnitures for the flat.', a: [3], fix: 'furniture', hint: 'Furniture без -s.', why: 'New furniture.' },
            { t: 'choice', r: 'both', q: "I'd like ___ coffee, please. With milk.", opts: ['a', 'an', 'many'], a: 0, hint: 'Одна чашка.', why: 'A coffee = a cup of coffee.' },
            { t: 'choice', r: 'uncount', q: 'The money ___ on the kitchen table.', opts: ['is', 'are', 'were'], a: 0, hint: 'Money — единственное.', why: 'The money is…' },
            { t: 'gap', r: 'piece', q: 'She gave me a good piece ___ advice.', a: ['of'], hint: 'A piece … advice.', why: 'A piece of advice.' },
            { t: 'choice', r: 'count', q: 'There are too many ___ in this small room.', opts: ['chairs', 'furniture', 'furnitures'], a: 0, hint: 'Many + исчисляемое во множественном.', why: 'Too many chairs.' },
            { t: 'transform', r: 'piece', task: 'Перепишите с a piece of', q: 'I have some news for you.', a: ['I have a piece of news for you.', "I've got a piece of news for you."], hint: 'A piece of news.', why: 'I have a piece of news for you.' },
            { t: 'translate', r: 'uncount', ru: 'У меня много работы.', a: ['I have a lot of work', "I've got a lot of work", 'I have lots of work'], hint: 'Work — неисчисляемое: a lot of work.', why: 'I have a lot of work.' },
            { t: 'order', r: 'some', ru: 'Сколько у тебя багажа?', a: 'How much luggage do you have?', hint: 'How much + luggage…', why: 'How much luggage do you have?' },
            { t: 'listen', r: 'piece', a: 'Could I have some bread and a glass of milk?', hint: 'Some bread… a glass of…', why: 'A glass of milk.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'the-or-zero', level: 'A2',
        title: 'The или без артикля',
        sub: 'Go home, I like music, the Volga, play the piano',
        intro: 'Тема дополняет «Артикли a / an / the». Здесь — устойчивые случаи: когда говорим <b>в общем</b> (I like music) — без the, о конкретном (the music in this film) — с the. Плюс выражения без артикля (go home, at work, by bus), географические названия и музыкальные инструменты.',
        sections: [
            { r: 'general', h: 'В общем или конкретно', sum: 'В общем — без the: I like music, Dogs are clever. Конкретное — с the: the music in this café, the dogs next door.',
              html: `<p>I love <b>music</b>. — <b>The music</b> in this film is great.<br><b>Children</b> need sleep. — <b>The children</b> are in the garden. (наши)</p>
                <p><s>I like the coffee.</s> (если речь о кофе вообще)</p>` },
            { r: 'places', h: 'Go home, at work, to bed', sum: 'Без артикля: go home, at home, at / to work, to school, to bed, in hospital (как пациент).',
              html: `<p>go <b>home</b> (без to!) · be <b>at home</b> · go <b>to work</b> · be <b>at work</b> · go <b>to school</b> · go <b>to bed</b></p>
                <p>Но если речь о здании: Dad went to <b>the school</b> to meet the teacher.</p>` },
            { r: 'routine', h: 'By bus, at night, on Monday', sum: 'Без артикля: by bus / car / train, have breakfast / lunch, at night, on Monday, next week, last year.',
              html: `<p>go <b>by bus</b> / <b>by car</b> · have <b>breakfast</b> · <b>at night</b> · <b>on Monday</b> · <b>next week</b> · <b>last year</b></p>` },
            { r: 'geo', h: 'Географические названия', sum: 'The: реки, моря, океаны, горные цепи, the USA / UK. Без the: страны, города, континенты, отдельные горы, улицы.',
              html: `<table class="gr-table"><tr><th>с the</th><th>без артикля</th></tr>
                <tr><td>the Volga, the Thames, the Black Sea, the Pacific, the Alps, the USA, the UK</td><td>France, Moscow, Europe, Everest, Lake Baikal, Oxford Street</td></tr></table>` },
            { r: 'free', h: 'Инструменты, спорт, кино', sum: 'Play the piano / the guitar, но play football / tennis. Go to the cinema / the theatre, но watch TV.',
              html: `<p>play <b>the</b> piano / <b>the</b> guitar — play football / tennis (без the)</p>
                <p>go to <b>the</b> cinema / <b>the</b> theatre, listen to <b>the</b> radio — watch <b>TV</b> (без the)</p>` }
        ],
        examples: [
            { en: "I'm tired. Let's go home.", ru: 'Я устал. Пошли домой.' },
            { en: 'She works at night and sleeps during the day.', ru: 'Она работает ночью, а спит днём.' },
            { en: 'Life is short, so enjoy it.', ru: 'Жизнь коротка, так что наслаждайся.' },
            { en: 'The Thames flows through London.', ru: 'Темза протекает через Лондон.' },
            { en: 'My brother plays the drums and I play tennis.', ru: 'Брат играет на барабанах, а я — в теннис.' }
        ],
        mistakes: [
            { bad: 'go to home', good: 'go home', why: 'Home — без to и без артикля.' },
            { bad: 'I like the music.', good: 'I like music.', why: 'Музыка вообще — без the.' },
            { bad: 'play piano', good: 'play the piano', why: 'Инструменты — с the.' },
            { bad: 'We visited the France.', good: 'We visited France.', why: 'Страны обычно без the.' }
        ],
        ex: [
            { t: 'choice', r: 'general', q: "I don't like ___ horror films. They scare me.", opts: ['без артикля', 'the', 'a'], a: 0, hint: 'Фильмы ужасов вообще.', why: "I don't like horror films." },
            { t: 'choice', r: 'general', q: '___ music in this café is too loud.', opts: ['The', 'без артикля', 'A'], a: 0, hint: 'Конкретная музыка — в этом кафе.', why: 'The music in this café…' },
            { t: 'error', r: 'places', q: 'I usually go to the home at six.', a: [3, 4], fix: '(лишние слова — убрать: go home)', hint: 'Домой — устойчивое выражение.', why: 'I usually go home at six.' },
            { t: 'choice', r: 'places', q: "Kids, it's late! Time to go to ___ bed.", opts: ['без артикля', 'the', 'a'], a: 0, hint: 'Ложиться спать — устойчивое выражение.', why: 'Go to bed.' },
            { t: 'choice', r: 'places', q: 'Dad went to ___ school to talk to my teacher.', opts: ['the', 'без артикля', 'a'], a: 0, hint: 'Папа не учится — он пришёл в здание.', why: 'Went to the school (здание).' },
            { t: 'choice', r: 'routine', q: 'We usually go to work by ___ bus.', opts: ['без артикля', 'the', 'a'], a: 0, hint: 'By + транспорт.', why: 'By bus.' },
            { t: 'error', r: 'geo', q: 'Last year we went to the France.', a: [5], fix: '(лишнее слово — убрать the)', hint: 'Страны обычно без артикля.', why: 'We went to France.' },
            { t: 'choice', r: 'geo', q: 'The longest river in Europe is ___ Volga.', opts: ['the', 'без артикля', 'a'], a: 0, hint: 'Реки — с the.', why: 'The Volga.' },
            { t: 'choice', r: 'free', q: 'Do you play ___ guitar?', opts: ['the', 'без артикля', 'a'], a: 0, hint: 'Инструмент.', why: 'Play the guitar.' },
            { t: 'choice', r: 'free', q: 'They play ___ tennis every Sunday.', opts: ['без артикля', 'the', 'a'], a: 0, hint: 'Спорт.', why: 'Play tennis.' },
            { t: 'gap', r: 'places', q: "I was at ___ (работа) all day, so I'm tired.", a: ['work'], hint: 'Без артикля.', why: 'At work.' },
            { t: 'transform', r: 'general', task: 'Скажите то же о собаках вообще', q: 'I like the dogs in this park.', a: ['I like dogs.'], hint: 'В общем — без the.', why: 'I like dogs.' },
            { t: 'translate', r: 'free', ru: 'Он смотрит телевизор по вечерам.', a: ['He watches TV in the evening', 'He watches TV in the evenings', 'He watches television in the evening', 'He watches television in the evenings'], hint: 'Watch TV — без the.', why: 'He watches TV in the evening.' },
            { t: 'order', r: 'free', ru: 'Она играет на пианино.', a: 'She plays the piano.', hint: 'Play the + инструмент.', why: 'She plays the piano.' },
            { t: 'listen', r: 'free', a: 'We went to the cinema on Friday night.', hint: 'The cinema… on Friday.', why: 'Go to the cinema.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'this-that', level: 'A1',
        title: 'This / that / these / those, one / ones',
        sub: 'Этот, тот, вот этот красный',
        intro: '<b>This / these</b> — то, что рядом (этот / эти), <b>that / those</b> — то, что дальше (тот / те). Чтобы не повторять существительное, говорят <b>one</b> (один предмет) или <b>ones</b> (несколько): this one, the red ones.',
        sections: [
            { r: 'near', h: 'This / these — рядом', sum: 'This + единственное, these + множественное — то, что близко: this bag, these shoes.',
              html: `<p><b>This</b> bag is heavy. (в моей руке)<br><b>These</b> shoes are new. (на мне)</p>` },
            { r: 'far', h: 'That / those — дальше', sum: 'That + единственное, those + множественное — то, что далеко: that house, those people.',
              html: `<p>Look at <b>that</b> house! (вон тот)<br>Who are <b>those</b> people over there?</p>
                <table class="gr-table"><tr><th></th><th>рядом</th><th>дальше</th></tr>
                <tr><td>одно</td><td>this</td><td>that</td></tr><tr><td>много</td><td>these</td><td>those</td></tr></table>` },
            { r: 'pron', h: 'Без существительного', sum: 'This is Anna (знакомим). Hello, this is Tom (телефон). That\'s great / That\'s right (реакция на сказанное).',
              html: `<p><b>This is</b> my friend Anna. <b>These are</b> my parents.<br>По телефону: Hello, <b>this is</b> Tom.</p>
                <p>Реакция на слова собеседника — <b>that</b>: I passed! — <b>That's</b> great! <b>That's</b> right.</p>` },
            { r: 'one', h: 'One / ones', sum: 'Вместо повторного существительного: one — один предмет, ones — несколько: this one, the black ones.',
              html: `<p>Which jacket? — <b>The black one</b>. (= the black jacket)<br>I don't like these cups. I prefer <b>the green ones</b>.</p>
                <p><b>This one</b> or <b>that one</b>? <s>I need new one.</s> → I need <b>a new one</b>.</p>` }
        ],
        examples: [
            { en: 'This coffee is too hot.', ru: 'Этот кофе слишком горячий.' },
            { en: 'Can you pass me those books, please?', ru: 'Передай мне, пожалуйста, те книги.' },
            { en: "Hi, Mum, this is Ben, my new friend.", ru: 'Мам, привет, это Бен, мой новый друг.' },
            { en: "I don't want this phone. I want that one.", ru: 'Я не хочу этот телефон, я хочу вон тот.' },
            { en: "My old boots are broken, so I bought new ones.", ru: 'Старые ботинки порвались, и я купил новые.' }
        ],
        mistakes: [
            { bad: 'This apples are sweet.', good: 'These apples are sweet.', why: 'Много → these.' },
            { bad: 'Those is my car.', good: 'That is my car.', why: 'Одна машина → that.' },
            { bad: 'I like the red.', good: 'I like the red one.', why: 'После прилагательного нужен one.' },
            { bad: 'I need new one.', good: 'I need a new one.', why: 'One — как существительное, нужен a.' }
        ],
        ex: [
            { t: 'choice', r: 'near', q: "___ shoes are very comfortable. I'm wearing them now.", opts: ['These', 'This', 'That'], a: 0, hint: 'Рядом и много.', why: 'These shoes.' },
            { t: 'choice', r: 'far', q: 'Look at ___ birds in the sky!', opts: ['those', 'this', 'that'], a: 0, hint: 'Далеко и много.', why: 'Those birds.' },
            { t: 'error', r: 'near', q: 'This apples are delicious.', a: [0], fix: 'These', hint: 'Apples — много.', why: 'These apples.' },
            { t: 'choice', r: 'one', q: 'Which jacket do you want? — The black ___.', opts: ['one', 'ones', 'it'], a: 0, hint: 'Одна куртка.', why: 'The black one.' },
            { t: 'choice', r: 'one', q: "I don't like the blue cups. I prefer the green ___.", opts: ['ones', 'one', 'them'], a: 0, hint: 'Чашек несколько.', why: 'The green ones.' },
            { t: 'gap', r: 'far', q: 'Who are ___ (те) people over there?', a: ['those'], hint: 'Далеко и много.', why: 'Those people.' },
            { t: 'choice', r: 'pron', q: 'Hello, ___ is Tom speaking.', opts: ['this', 'these', 'those'], a: 0, hint: 'Представляемся по телефону.', why: 'This is Tom.' },
            { t: 'error', r: 'one', q: 'My shoes are dirty. I need new one.', a: [7], fix: 'ones', hint: 'Shoes — много.', why: 'I need new ones.' },
            { t: 'gap', r: 'near', q: '___ (эти) are my children, Ben and Lucy.', a: ['These'], hint: 'Знакомим с двумя детьми.', why: 'These are my children.' },
            { t: 'choice', r: 'pron', q: 'I passed my exam! — ___ great!', opts: ["That's", 'Those are', 'These are'], a: 0, hint: 'Реакция на слова собеседника.', why: "That's great!" },
            { t: 'transform', r: 'near', task: 'Поставьте во множественное число', q: 'This book is interesting.', a: ['These books are interesting.'], hint: 'This → these, is → are.', why: 'These books are interesting.' },
            { t: 'translate', r: 'one', ru: 'Можно посмотреть вон тот красный?', a: ['Can I see that red one?', 'Can I look at that red one?', 'Can I have a look at that red one?', 'Could I see that red one?'], hint: 'That red one.', why: 'Can I see that red one?' },
            { t: 'order', r: 'far', ru: 'Те дома очень старые.', a: 'Those houses are very old.', hint: 'Those + houses…', why: 'Those houses are very old.' },
            { t: 'listen', r: 'one', a: 'Do you want this one or that one?', hint: 'This one… that one.', why: 'This one or that one.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'some-any', level: 'A1',
        title: 'Some, any, no, none',
        sub: 'Немного, нисколько, ни одного',
        intro: '<b>Some</b> и <b>any</b> означают «какое-то количество, немного», часто не переводятся. Правило по умолчанию: <b>some</b> — в утверждениях, <b>any</b> — в отрицаниях и вопросах. Но в предложениях и просьбах (Would you like some…?) — тоже some. <b>No</b> = not any, <b>none</b> — «ни одного» без существительного.',
        sections: [
            { r: 'pos', h: 'Some — в утверждениях', sum: 'Some — в утвердительных предложениях: There are some apples. I need some help.',
              html: `<p>There are <b>some</b> apples in the fridge. I bought <b>some</b> bread. I need <b>some</b> help.</p>
                <p>Some — и с исчисляемыми во множественном, и с неисчисляемыми.</p>` },
            { r: 'neg-q', h: 'Any — в отрицаниях и вопросах', sum: 'Any — в отрицаниях и вопросах: We haven\'t got any milk. Have you got any brothers?',
              html: `<p>We haven't got <b>any</b> milk. I didn't buy <b>any</b> vegetables.<br>Have you got <b>any</b> brothers or sisters? Are there <b>any</b> questions?</p>` },
            { r: 'offer', h: 'Some в предложениях и просьбах', sum: 'Предлагаем или просим — some даже в вопросе: Would you like some tea? Can I have some water?',
              html: `<p><b>Would you like some</b> tea? <b>Can I have some</b> water, please?</p>
                <p>Мы ждём ответа «да», поэтому some. <s>Can I have any water?</s></p>` },
            { r: 'no', h: 'No и none', sum: 'No + сущ. = not any: There\'s no milk. None — без сущ.: How many? — None. Двойного отрицания нет.',
              html: `<p>There's <b>no</b> milk. = There isn't <b>any</b> milk.<br>How many eggs are there? — <b>None</b>. (ни одного)</p>
                <p>Одно отрицание на предложение: <s>There isn't no milk.</s></p>` },
            { r: 'any-every', h: 'Any = любой', sum: 'В утверждении any значит «любой»: Call me any time. Take any seat.',
              html: `<p>You can call me <b>any</b> time. Take <b>any</b> seat you like. <b>Any</b> bus goes to the centre.</p>` }
        ],
        examples: [
            { en: "I've got some good news for you.", ru: 'У меня для тебя хорошие новости.' },
            { en: "Are there any shops near the hotel?", ru: 'Рядом с отелем есть магазины?' },
            { en: 'Would you like some cake?', ru: 'Хочешь торта?' },
            { en: "Sorry, there's no coffee left.", ru: 'Извини, кофе не осталось.' },
            { en: 'You can sit at any table.', ru: 'Можете сесть за любой столик.' }
        ],
        mistakes: [
            { bad: "There isn't no bread.", good: "There isn't any bread.", why: 'Двойного отрицания нет.' },
            { bad: 'I have any friends here.', good: 'I have some friends here.', why: 'Утверждение — some.' },
            { bad: 'Would you like any tea?', good: 'Would you like some tea?', why: 'Предложение — some.' },
            { bad: 'How many? — No.', good: 'How many? — None.', why: 'Без существительного — none.' }
        ],
        ex: [
            { t: 'choice', r: 'pos', q: 'There are ___ apples in the fridge.', opts: ['some', 'any', 'none'], a: 0, hint: 'Утверждение.', why: 'There are some apples.' },
            { t: 'choice', r: 'neg-q', q: "We haven't got ___ milk.", opts: ['any', 'some', 'no'], a: 0, hint: 'Отрицание.', why: "We haven't got any milk." },
            { t: 'choice', r: 'neg-q', q: 'Have you got ___ brothers or sisters?', opts: ['any', 'some', 'none'], a: 0, hint: 'Обычный вопрос.', why: 'Have you got any brothers?' },
            { t: 'choice', r: 'offer', q: 'Would you like ___ coffee?', opts: ['some', 'any', 'none'], a: 0, hint: 'Предлагаем.', why: 'Would you like some coffee?' },
            { t: 'error', r: 'no', q: "There isn't no bread left.", a: [2], fix: 'any', hint: 'Отрицание уже есть в isn\'t.', why: "There isn't any bread left." },
            { t: 'choice', r: 'no', q: 'How many eggs are there? — ___. We need to buy some.', opts: ['None', 'No', 'Any'], a: 0, hint: 'Ответ без существительного.', why: 'None.' },
            { t: 'gap', r: 'neg-q', q: "I didn't buy ___ vegetables at the market.", a: ['any'], hint: 'Отрицание.', why: "I didn't buy any vegetables." },
            { t: 'transform', r: 'no', task: 'Перепишите с no вместо not any', q: "There aren't any chairs in the room.", a: ['There are no chairs in the room.'], hint: 'Aren\'t any → are no.', why: 'There are no chairs.' },
            { t: 'choice', r: 'any-every', q: "You can call me ___ time. I'm always at home.", opts: ['any', 'some', 'no'], a: 0, hint: 'В любое время.', why: 'Any time.' },
            { t: 'error', r: 'offer', q: 'Can I have any water, please?', a: [3], fix: 'some', hint: 'Это просьба.', why: 'Can I have some water?' },
            { t: 'gap', r: 'pos', q: 'I need ___ help with my homework.', a: ['some'], hint: 'Утверждение.', why: 'I need some help.' },
            { t: 'translate', r: 'no', ru: 'У меня нет денег.', a: ['I have no money', "I don't have any money", "I haven't got any money", "I've got no money"], hint: 'No money или not any money.', why: "I have no money / I don't have any money." },
            { t: 'order', r: 'neg-q', ru: 'Есть ли в городе хорошие рестораны?', a: 'Are there any good restaurants in the town?', hint: 'Are there any…', why: 'Are there any good restaurants in the town?' },
            { t: 'listen', r: 'no', a: 'There is some cheese but no butter.', hint: 'Some… no…', why: 'Some cheese, no butter.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'somebody', level: 'A2',
        title: 'Somebody, anything, nobody, nowhere',
        sub: 'Кто-то, что-нибудь, никто, нигде',
        intro: 'Слова вроде <b>somebody, anything, nowhere</b> собраны из двух частей: some- / any- / no- / every- плюс -body (-one) / -thing / -where. Первая часть работает как some / any / no: some- в утверждениях, any- в отрицаниях и вопросах, no- уже содержит отрицание.',
        sections: [
            { r: 'table', h: 'Как собираются', sum: 'Some- / any- / no- / every- + -body (-one), -thing, -where: somebody, anything, nowhere, everyone.',
              html: `<table class="gr-table"><tr><th></th><th>-body / -one (кто)</th><th>-thing (что)</th><th>-where (где)</th></tr>
                <tr><td>some-</td><td>somebody / someone</td><td>something</td><td>somewhere</td></tr>
                <tr><td>any-</td><td>anybody / anyone</td><td>anything</td><td>anywhere</td></tr>
                <tr><td>no-</td><td>nobody / no one</td><td>nothing</td><td>nowhere</td></tr>
                <tr><td>every-</td><td>everybody / everyone</td><td>everything</td><td>everywhere</td></tr></table>
                <p>Everybody — с глаголом в единственном: Everybody <b>is</b> here.</p>` },
            { r: 'some', h: 'Some- — кто-то, что-то', sum: 'В утверждениях и предложениях: There\'s somebody at the door. Would you like something to drink?',
              html: `<p>There's <b>somebody</b> at the door. I left my keys <b>somewhere</b>.<br>Would you like <b>something</b> to drink?</p>` },
            { r: 'any', h: 'Any- — кто-нибудь, ничего (в отрицании)', sum: 'В вопросах и отрицаниях: Did you see anybody? I can\'t see anything.',
              html: `<p>Did you go <b>anywhere</b>? Is there <b>anything</b> to eat?<br>I can't see <b>anything</b>. I didn't meet <b>anybody</b>.</p>` },
            { r: 'no', h: 'No- — никто, ничего', sum: 'No-слова — с утвердительным глаголом: Nobody came. I said nothing (= I didn\'t say anything).',
              html: `<p><b>Nobody</b> called. <b>Nothing</b> happened. Where are you going? — <b>Nowhere</b>.</p>
                <p>По-русски «я ничего не сказал» — два отрицания, по-английски одно:<br>I said <b>nothing</b>. = I <b>didn't</b> say <b>anything</b>. <s>I didn't say nothing.</s></p>` },
            { r: 'else', h: 'Else и прилагательное', sum: 'Else — «ещё / другой»: somebody else, anything else. Прилагательное — после: something nice.',
              html: `<p><b>somebody else</b> (кто-то другой) · Anything <b>else</b>? (Что-нибудь ещё?)</p>
                <p>Прилагательное ставят после: something <b>nice</b>, somewhere <b>warm</b>, nothing <b>new</b>.</p>` }
        ],
        examples: [
            { en: 'Somebody took my umbrella.', ru: 'Кто-то взял мой зонт.' },
            { en: "Is there anything I can do for you?", ru: 'Могу я что-нибудь для тебя сделать?' },
            { en: 'Nobody knows the answer.', ru: 'Никто не знает ответа.' },
            { en: "Let's go somewhere quiet.", ru: 'Давай пойдём куда-нибудь, где тихо.' },
            { en: 'Everybody was happy.', ru: 'Все были довольны.' }
        ],
        mistakes: [
            { bad: "I didn't see nobody.", good: "I didn't see anybody.", why: 'Двойного отрицания нет.' },
            { bad: 'Everybody are here.', good: 'Everybody is here.', why: 'Everybody — единственное число.' },
            { bad: 'nice something', good: 'something nice', why: 'Прилагательное — после.' },
            { bad: 'somebody other', good: 'somebody else', why: '«Кто-то другой» — else.' }
        ],
        ex: [
            { t: 'choice', r: 'some', q: "There's ___ at the door. Can you open it?", opts: ['somebody', 'anybody', 'nobody'], a: 0, hint: 'Утверждение: кто-то.', why: "There's somebody at the door." },
            { t: 'choice', r: 'any', q: "I can't see ___. It's too dark.", opts: ['anything', 'something', 'nothing'], a: 0, hint: 'Отрицание уже есть в can\'t.', why: "I can't see anything." },
            { t: 'error', r: 'no', q: "I didn't say nothing.", a: [3], fix: 'anything', hint: 'Отрицание уже есть в didn\'t.', why: "I didn't say anything." },
            { t: 'choice', r: 'no', q: '___ called while you were out. The phone was silent all day.', opts: ['Nobody', 'Anybody', 'Somebody'], a: 0, hint: 'Никто.', why: 'Nobody called.' },
            { t: 'choice', r: 'any', q: 'Did you go ___ at the weekend?', opts: ['anywhere', 'somewhere', 'nowhere'], a: 0, hint: 'Обычный вопрос.', why: 'Did you go anywhere?' },
            { t: 'gap', r: 'no', q: "Where are you going? — ___ (никуда). I'm staying at home.", a: ['Nowhere'], hint: 'No- + where.', why: 'Nowhere.' },
            { t: 'choice', r: 'else', q: "I'd like to do ___ this weekend.", opts: ['something different', 'different something', 'anything different'], a: 0, hint: 'Прилагательное — после, утверждение.', why: 'Something different.' },
            { t: 'error', r: 'else', q: 'This seat is taken. Ask somebody other.', a: [6], fix: 'else', hint: '«Кто-то другой».', why: 'Ask somebody else.' },
            { t: 'choice', r: 'table', q: '___ was at the party — the whole class came.', opts: ['Everybody', 'Anybody', 'Somebody'], a: 0, hint: 'Весь класс = все.', why: 'Everybody was at the party.' },
            { t: 'gap', r: 'any', q: 'Is there ___ (что-нибудь) to eat?', a: ['anything'], hint: 'Вопрос.', why: 'Is there anything to eat?' },
            { t: 'transform', r: 'no', task: 'Перепишите с nobody', q: "I don't know anybody here.", a: ['I know nobody here.', 'I know no one here.'], hint: "Don't know anybody → know nobody.", why: 'I know nobody here.' },
            { t: 'translate', r: 'some', ru: 'Кто-то оставил здесь сумку.', a: ['Somebody left a bag here', 'Someone left a bag here', 'Somebody has left a bag here', 'Someone has left a bag here'], hint: 'Somebody + left…', why: 'Somebody left a bag here.' },
            { t: 'order', r: 'else', ru: 'Я хочу сказать тебе кое-что важное.', a: 'I want to tell you something important.', hint: 'Something + important.', why: 'I want to tell you something important.' },
            { t: 'listen', r: 'any', a: 'Is there anybody here who speaks English?', hint: 'Is there anybody…', why: 'Anybody — в вопросе.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'every-all', level: 'A2',
        title: 'Every, all, most, both, either, neither',
        sub: 'Каждый, все, большинство, оба, ни один',
        intro: 'Все эти слова говорят «сколько из группы». <b>Every / each</b> — каждый (с единственным числом), <b>all</b> — все (с множественным), <b>most</b> — большинство. Для двух предметов отдельный набор: <b>both</b> (оба), <b>either</b> (любой из двух), <b>neither</b> (ни один из двух).',
        sections: [
            { r: 'every', h: 'Every — каждый', sum: 'Every + существительное в единственном, глагол тоже в единственном: Every room has a TV. Every day.',
              html: `<p><b>Every</b> student <b>has</b> a book. I go swimming <b>every</b> Monday. <b>every</b> day / week / year</p>
                <p><s>every students</s></p>` },
            { r: 'all', h: 'All — все, весь', sum: 'All + множественное: all students, all my friends. All day = весь день (every day = каждый день).',
              html: `<p><b>All</b> (the) students passed. <b>All</b> my friends live here. <b>All of us</b> were tired.</p>
                <p>I worked <b>all day</b>. (весь день) — I work <b>every day</b>. (каждый день)</p>` },
            { r: 'each', h: 'Each — каждый по отдельности', sum: 'Each — каждый по отдельности, часто о небольшой группе: Each child got a present.',
              html: `<p><b>Each</b> child got a different present. The teacher spoke to <b>each</b> of us.</p>
                <p>Every и each часто взаимозаменяемы; each подчёркивает «по одному».</p>` },
            { r: 'most', h: 'Most — большинство', sum: 'Most people (вообще), но most of the / my / them: Most of my friends.',
              html: `<p><b>Most</b> people like music. (вообще)<br><b>Most of</b> my friends / <b>most of the</b> students / <b>most of</b> them</p>
                <p><s>Most of people</s> · <s>The most people</s></p>` },
            { r: 'both', h: 'Both, either, neither — про двоих', sum: 'Both — оба, either — любой из двух, neither — ни один из двух: Both are good. Either is fine. Neither of them came.',
              html: `<p><b>Both</b> my brothers are doctors. / <b>Both of them</b> are doctors.<br>Tea or coffee? — <b>Either</b> is fine. (любое)<br><b>Neither of</b> the shops had my size. (ни в одном)</p>
                <p>Neither уже отрицательное: <s>Neither of them didn't come.</s></p>` }
        ],
        examples: [
            { en: 'Every child needs love.', ru: 'Каждому ребёнку нужна любовь.' },
            { en: 'We stayed at home all weekend.', ru: 'Мы просидели дома все выходные.' },
            { en: 'Most of the shops close at nine.', ru: 'Большинство магазинов закрываются в девять.' },
            { en: 'Both of my parents are teachers.', ru: 'Оба моих родителя — учителя.' },
            { en: "Neither answer is correct.", ru: 'Ни один из двух ответов не верен.' }
        ],
        mistakes: [
            { bad: 'Every students has a book.', good: 'Every student has a book.', why: 'Every + единственное.' },
            { bad: 'Most of people agree.', good: 'Most people agree.', why: 'Без of, если нет the / my.' },
            { bad: 'All of two', good: 'Both', why: 'Про двоих — both.' },
            { bad: "Neither of them didn't call.", good: 'Neither of them called.', why: 'Neither уже отрицание.' }
        ],
        ex: [
            { t: 'choice', r: 'every', q: '___ student has a book.', opts: ['Every', 'All', 'Both'], a: 0, hint: 'Student — единственное, has.', why: 'Every student has…' },
            { t: 'error', r: 'every', q: 'Every children likes ice cream.', a: [1], fix: 'child', hint: 'Every + единственное.', why: 'Every child likes ice cream.' },
            { t: 'choice', r: 'all', q: '___ my friends live in this city.', opts: ['All', 'Every', 'Each'], a: 0, hint: 'Friends — множественное.', why: 'All my friends.' },
            { t: 'choice', r: 'all', q: 'I was so busy. I worked ___ day yesterday.', opts: ['all', 'every', 'each'], a: 0, hint: 'Весь день.', why: 'All day.' },
            { t: 'choice', r: 'most', q: '___ people like music.', opts: ['Most', 'Most of', 'The most'], a: 0, hint: 'Люди вообще.', why: 'Most people.' },
            { t: 'error', r: 'most', q: 'Most of people here speak English.', a: [1], fix: '(лишнее слово — убрать of)', hint: 'Нет the / my после of.', why: 'Most people here speak English.' },
            { t: 'choice', r: 'both', q: 'I have two brothers. ___ of them are doctors.', opts: ['Both', 'All', 'Either'], a: 0, hint: 'Оба из двух.', why: 'Both of them.' },
            { t: 'choice', r: 'both', q: 'Tea or coffee? — ___ is fine. I like both.', opts: ['Either', 'Neither', 'Both'], a: 0, hint: 'Любое из двух.', why: 'Either is fine.' },
            { t: 'choice', r: 'both', q: 'I tried two shops, but ___ of them had my size.', opts: ['neither', 'either', 'both'], a: 0, hint: 'Ни в одном из двух.', why: 'Neither of them.' },
            { t: 'gap', r: 'each', q: 'The teacher gave ___ (каждому) student a different task.', a: ['each', 'every'], hint: 'Каждому по отдельности.', why: 'Each student.' },
            { t: 'gap', r: 'every', q: 'I go to the gym ___ (каждый) Monday.', a: ['every'], hint: 'Каждый понедельник.', why: 'Every Monday.' },
            { t: 'transform', r: 'every', task: 'Перепишите с every', q: 'All the rooms have a TV.', a: ['Every room has a TV.'], hint: 'Every + единственное, has.', why: 'Every room has a TV.' },
            { t: 'translate', r: 'both', ru: 'Мы оба любим кино.', a: ['We both love films', 'We both like films', 'We both love movies', 'We both like movies', 'Both of us love films', 'Both of us like films'], hint: 'We both…', why: 'We both love films.' },
            { t: 'order', r: 'most', ru: 'Большинство моих друзей живут в Москве.', a: 'Most of my friends live in Moscow.', hint: 'Most of my…', why: 'Most of my friends live in Moscow.' },
            { t: 'listen', r: 'both', a: 'Both of them were late every day.', hint: 'Both… every…', why: 'Both of them.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'much-many', level: 'A1',
        title: 'A lot, much, many, (a) little, (a) few',
        sub: 'Много, мало, немного',
        intro: '«Много» в английском — <b>a lot of</b> (подходит всегда), <b>many</b> (исчисляемые) и <b>much</b> (неисчисляемые). «Немного» — <b>a few</b> / <b>a little</b>, а без a — <b>few</b> / <b>little</b> — уже «мало, недостаточно». Одна буква a меняет настроение фразы.',
        sections: [
            { r: 'lot', h: 'A lot of — универсальное «много»', sum: 'A lot of / lots of — с любыми существительными, особенно в утверждениях: a lot of friends, a lot of time.',
              html: `<p>She has <b>a lot of</b> friends. We spent <b>a lot of</b> money. <b>Lots of</b> people came.</p>
                <p>Без существительного — без of: I eat <b>a lot</b>.</p>` },
            { r: 'much-many', h: 'Much и many', sum: 'Many — с исчисляемыми, much — с неисчисляемыми; чаще в вопросах и отрицаниях: How many…? I don\'t have much time.',
              html: `<p><b>many</b> + books, people, cars · <b>much</b> + time, money, water</p>
                <p>How <b>many</b> books? How <b>much</b> money? I don't have <b>much</b> time. Are there <b>many</b> tourists?</p>
                <p>В утверждении much звучит книжно: лучше I have <b>a lot of</b> time.</p>` },
            { r: 'few', h: 'A few / a little — немного', sum: 'A few + исчисляемые, a little + неисчисляемые — «немного, достаточно»: a few minutes, a little sugar.',
              html: `<p><b>a few</b> minutes / friends / days · <b>a little</b> sugar / money / time</p>
                <p>I have <b>a few</b> friends here. (несколько — и это хорошо)</p>` },
            { r: 'fewl', h: 'Few / little — мало', sum: 'Без a — «мало, почти нет» (недостаточно): few people came, very little time.',
              html: `<p><b>Few</b> people came. (почти никто) We have very <b>little</b> time. (почти нет)</p>
                <p>Сравните: I have <b>a little</b> money. (немного есть) — I have <b>little</b> money. (почти нет)</p>` },
            { r: 'too', h: 'Too much / too many', sum: 'Слишком много: too many + исчисляемые, too much + неисчисляемые: too many cars, too much noise.',
              html: `<p><b>too many</b> cars / people · <b>too much</b> noise / sugar / work</p>` }
        ],
        examples: [
            { en: 'There are a lot of cafés in this street.', ru: 'На этой улице много кафе.' },
            { en: "How much time do we have?", ru: 'Сколько у нас времени?' },
            { en: "We're going away for a few days.", ru: 'Мы уезжаем на несколько дней.' },
            { en: 'Could I have a little more tea?', ru: 'Можно мне ещё немного чаю?' },
            { en: 'You eat too much sugar.', ru: 'Ты ешь слишком много сахара.' }
        ],
        mistakes: [
            { bad: 'How much books?', good: 'How many books?', why: 'Books — исчисляемое.' },
            { bad: 'a little friends', good: 'a few friends', why: 'Friends — исчисляемое.' },
            { bad: 'too much cars', good: 'too many cars', why: 'Cars — исчисляемое.' },
            { bad: 'I eat a lot of.', good: 'I eat a lot.', why: 'Без существительного — без of.' }
        ],
        ex: [
            { t: 'choice', r: 'lot', q: 'She has ___ friends in London.', opts: ['a lot of', 'much', 'a little'], a: 0, hint: 'Утверждение, friends.', why: 'A lot of friends.' },
            { t: 'choice', r: 'much-many', q: "I don't have ___ time today.", opts: ['much', 'many', 'few'], a: 0, hint: 'Time — неисчисляемое.', why: "I don't have much time." },
            { t: 'choice', r: 'much-many', q: 'Are there ___ tourists here in winter?', opts: ['many', 'much', 'little'], a: 0, hint: 'Tourists — исчисляемое.', why: 'Many tourists.' },
            { t: 'choice', r: 'few', q: 'I need ___ minutes to finish. Wait, please.', opts: ['a few', 'a little', 'much'], a: 0, hint: 'Minutes — исчисляемое, немного.', why: 'A few minutes.' },
            { t: 'choice', r: 'few', q: 'Can I have ___ sugar in my tea?', opts: ['a little', 'a few', 'many'], a: 0, hint: 'Sugar — неисчисляемое.', why: 'A little sugar.' },
            { t: 'choice', r: 'fewl', q: 'The film was boring, so ___ people came. The cinema was almost empty.', opts: ['few', 'a few', 'much'], a: 0, hint: 'Почти никто.', why: 'Few people came.' },
            { t: 'error', r: 'too', q: 'There are too much cars in the city centre.', a: [3], fix: 'many', hint: 'Cars — исчисляемое.', why: 'Too many cars.' },
            { t: 'error', r: 'much-many', q: 'How much books have you got?', a: [1], fix: 'many', hint: 'Books можно посчитать.', why: 'How many books?' },
            { t: 'gap', r: 'fewl', q: 'Hurry up! We have very ___ time.', a: ['little'], hint: 'Почти нет времени.', why: 'Very little time.' },
            { t: 'gap', r: 'lot', q: 'He drinks a lot ___ coffee.', a: ['of'], hint: 'A lot … + существительное.', why: 'A lot of coffee.' },
            { t: 'transform', r: 'lot', task: 'Перепишите с a lot of', q: "We don't have much money.", a: ["We don't have a lot of money.", "We haven't got a lot of money."], hint: 'Much → a lot of.', why: "We don't have a lot of money." },
            { t: 'translate', r: 'much-many', ru: 'У меня здесь не много друзей.', a: ["I don't have many friends here", "I haven't got many friends here", "I don't have a lot of friends here"], hint: "Don't have many…", why: "I don't have many friends here." },
            { t: 'order', r: 'much-many', ru: 'Сколько воды нам нужно?', a: 'How much water do we need?', hint: 'How much + water…', why: 'How much water do we need?' },
            { t: 'listen', r: 'few', a: 'There were only a few people and a little food.', hint: 'A few… a little…', why: 'A few people, a little food.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'adj-adv', level: 'A2',
        title: 'Прилагательные и наречия: quick / quickly',
        sub: 'Какой? и как?',
        intro: '<b>Прилагательное</b> описывает предмет или человека (какой?): a <b>quick</b> lunch. <b>Наречие</b> описывает действие (как?): eat <b>quickly</b>. Обычно наречие = прилагательное + <b>-ly</b>. Но после look, feel, smell, sound, taste ставят прилагательное, а good → <b>well</b>.',
        sections: [
            { r: 'adj', h: 'Прилагательное — какой?', sum: 'Перед существительным и после be: a careful driver, She is careful.',
              html: `<p>a <b>careful</b> driver · a <b>quiet</b> street · The test was <b>easy</b>. She is <b>happy</b>.</p>` },
            { r: 'adv', h: 'Наречие — как?', sum: 'Описывает действие, обычно +ly: drive carefully, speak quietly. Easy → easily, happy → happily.',
              html: `<p>She drives <b>carefully</b>. Speak <b>quietly</b>, please. He passed the test <b>easily</b>.</p>
                <p>quick → quick<b>ly</b> · careful → careful<b>ly</b> · easy → eas<b>ily</b> · terrible → terrib<b>ly</b></p>` },
            { r: 'irregular', h: 'Good → well, fast, hard', sum: 'Good → well. Fast, hard, late, early — без -ly. Hardly = почти не (не «усердно»).',
              html: `<p>She is a <b>good</b> singer. → She sings <b>well</b>.<br>He runs <b>fast</b>. I work <b>hard</b>. We arrived <b>late</b>.</p>
                <p><b>hardly</b> = почти не: I can <b>hardly</b> hear you. <s>I work hardly.</s></p>` },
            { r: 'feel', h: 'Look, feel, smell + прилагательное', sum: 'После look, feel, smell, taste, sound, seem — прилагательное: You look tired. It smells good.',
              html: `<p>You <b>look tired</b>. I <b>feel good</b>. This soup <b>smells delicious</b>. That <b>sounds interesting</b>.</p>
                <p>Они описывают не действие, а состояние предмета. <s>You look sadly.</s></p>` },
            { r: 'ed-ing', h: 'Bored или boring', sum: '-ed — что чувствует человек (I\'m bored), -ing — какой предмет (The film is boring).',
              html: `<p>I'm <b>bored</b>. (мне скучно) — The film is <b>boring</b>. (фильм скучный)<br>She's <b>interested</b> in art. — Art is <b>interesting</b>.<br><b>tired / tiring</b>, <b>excited / exciting</b>, <b>surprised / surprising</b></p>` }
        ],
        examples: [
            { en: 'He answered the question quickly.', ru: 'Он быстро ответил на вопрос.' },
            { en: 'You speak English really well!', ru: 'Ты очень хорошо говоришь по-английски!' },
            { en: 'This cake tastes amazing.', ru: 'Этот торт потрясающе вкусный.' },
            { en: 'I was so tired that I could hardly walk.', ru: 'Я так устал, что едва мог идти.' },
            { en: 'The trip was exciting, but very tiring.', ru: 'Поездка была захватывающей, но очень утомительной.' }
        ],
        mistakes: [
            { bad: 'He speaks very good.', good: 'He speaks very well.', why: 'Как говорит? — well.' },
            { bad: 'Drive careful!', good: 'Drive carefully!', why: 'Действие — наречие.' },
            { bad: 'You look nicely.', good: 'You look nice.', why: 'После look — прилагательное.' },
            { bad: 'I am boring at work.', good: 'I am bored at work.', why: 'Что чувствую — -ed.' }
        ],
        ex: [
            { t: 'choice', r: 'adv', q: 'Please drive ___. The road is wet.', opts: ['carefully', 'careful', 'care'], a: 0, hint: 'Как вести машину?', why: 'Drive carefully.' },
            { t: 'choice', r: 'adj', q: 'She is a very ___ driver.', opts: ['careful', 'carefully', 'care'], a: 0, hint: 'Какой водитель?', why: 'A careful driver.' },
            { t: 'error', r: 'irregular', q: 'He speaks English very good.', a: [4], fix: 'well', hint: 'Как говорит?', why: 'He speaks English very well.' },
            { t: 'choice', r: 'irregular', q: 'He can run very ___.', opts: ['fast', 'fastly', 'fasting'], a: 0, hint: 'Fast — без -ly.', why: 'Run fast.' },
            { t: 'choice', r: 'feel', q: 'This soup smells ___.', opts: ['delicious', 'deliciously', 'delicacy'], a: 0, hint: 'После smell — прилагательное.', why: 'Smells delicious.' },
            { t: 'error', r: 'irregular', q: 'I work hardly every day.', a: [2], fix: 'hard', hint: 'Hardly = почти не.', why: 'I work hard.' },
            { t: 'choice', r: 'ed-ing', q: 'The film was so ___ that I fell asleep.', opts: ['boring', 'bored', 'bore'], a: 0, hint: 'Какой фильм?', why: 'A boring film.' },
            { t: 'choice', r: 'ed-ing', q: "I'm very ___ in history.", opts: ['interested', 'interesting', 'interest'], a: 0, hint: 'Что я чувствую?', why: "I'm interested in history." },
            { t: 'gap', r: 'adv', q: 'She sings ___ (beautiful).', a: ['beautifully'], hint: 'Как поёт? +ly.', why: 'She sings beautifully.' },
            { t: 'gap', r: 'adv', q: 'Please speak ___ (quiet). The baby is sleeping.', a: ['quietly'], hint: 'Как говорить?', why: 'Speak quietly.' },
            { t: 'transform', r: 'adv', task: 'Перепишите с глаголом и наречием', q: 'He is a slow walker.', a: ['He walks slowly.'], hint: 'Walker → walks, slow → slowly.', why: 'He walks slowly.' },
            { t: 'translate', r: 'feel', ru: 'Ты выглядишь усталым.', a: ['You look tired'], hint: 'Look + прилагательное.', why: 'You look tired.' },
            { t: 'order', r: 'irregular', ru: 'Она очень хорошо готовит.', a: 'She cooks very well.', hint: 'Very well — в конце.', why: 'She cooks very well.' },
            { t: 'error', r: 'feel', q: 'You look sadly today.', a: [2], fix: 'sad', hint: 'После look — прилагательное.', why: 'You look sad.' },
            { t: 'listen', r: 'adv', a: 'Everything happened so quickly.', hint: 'So quickly.', why: 'Quickly — наречие.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'comparative', level: 'A2',
        title: 'Сравнительная степень и as … as',
        sub: 'Bigger, more expensive, as tall as',
        intro: 'Чтобы сравнить два предмета: короткие прилагательные получают <b>-er</b> (big → bigger), длинные — <b>more</b> (more expensive), а после — <b>than</b> (чем). Если предметы одинаковы — <b>as … as</b>, если нет — <b>not as … as</b>.',
        sections: [
            { r: 'short', h: 'Короткие: -er', sum: 'Односложные и на -y: + er. Big → bigger (удвоение), nice → nicer, easy → easier.',
              html: `<p>tall → tall<b>er</b> · cheap → cheap<b>er</b> · nice → nice<b>r</b><br>big → bi<b>gger</b> · hot → ho<b>tter</b> (гласная + согласная — удвоение)<br>easy → eas<b>ier</b> · happy → happ<b>ier</b> · funny → funn<b>ier</b></p>` },
            { r: 'long', h: 'Длинные: more', sum: 'Два слога и больше (кроме -y): more + прилагательное: more expensive, more interesting.',
              html: `<p><b>more</b> expensive · <b>more</b> interesting · <b>more</b> beautiful · <b>more</b> careful</p>
                <p><s>expensiver</s>, <s>more cheaper</s></p>` },
            { r: 'irregular', h: 'Better, worse, further', sum: 'Good → better, bad → worse, far → further / farther. More к ним не добавляют.',
              html: `<p>good → <b>better</b> · bad → <b>worse</b> · far → <b>further / farther</b> · much / many → <b>more</b></p>
                <p><s>more better</s>, <s>badder</s></p>` },
            { r: 'than', h: 'Than и much / a bit', sum: 'Than — «чем»: older than me. Усиление: much / far / a bit + сравнительная: much faster.',
              html: `<p>She is older <b>than</b> me. (= than I am)</p>
                <p><b>much</b> faster (намного) · <b>a bit</b> cheaper (немного) · <b>far</b> better<br><s>very faster</s></p>` },
            { r: 'asas', h: 'As … as, not as … as', sum: 'Одинаково — as tall as. Меньше — not as big as. «Такой же, как» — the same as.',
              html: `<p>Tom is <b>as tall as</b> his father. (одного роста)<br>Kazan is <b>not as big as</b> Moscow. (меньше)<br>My phone is <b>the same as</b> yours. <s>the same like</s></p>` }
        ],
        examples: [
            { en: 'This bag is cheaper than that one.', ru: 'Эта сумка дешевле той.' },
            { en: 'English is easier than I thought.', ru: 'Английский проще, чем я думал.' },
            { en: "The second film was much better.", ru: 'Второй фильм был намного лучше.' },
            { en: "I'm not as busy as last week.", ru: 'Я не так занят, как на прошлой неделе.' },
            { en: 'Could you speak a bit slower, please?', ru: 'Вы не могли бы говорить чуть медленнее?' }
        ],
        mistakes: [
            { bad: 'more better', good: 'better', why: 'Better уже сравнительная.' },
            { bad: 'She is older then me.', good: 'She is older than me.', why: '«Чем» — than.' },
            { bad: 'very bigger', good: 'much bigger', why: 'Усиление — much, а не very.' },
            { bad: 'the same like', good: 'the same as', why: 'The same as.' }
        ],
        ex: [
            { t: 'choice', r: 'short', q: 'My brother is ___ than me.', opts: ['taller', 'more tall', 'tallest'], a: 0, hint: 'Короткое слово.', why: 'Taller than me.' },
            { t: 'choice', r: 'long', q: 'This hotel is ___ than that one.', opts: ['more expensive', 'expensiver', 'most expensive'], a: 0, hint: 'Длинное слово.', why: 'More expensive.' },
            { t: 'gap', r: 'short', q: 'Today is ___ (hot) than yesterday.', a: ['hotter'], hint: 'Удвоение согласной.', why: 'Hotter.' },
            { t: 'gap', r: 'short', q: 'This exercise is ___ (easy) than the last one.', a: ['easier'], hint: '-y → -ier.', why: 'Easier.' },
            { t: 'choice', r: 'irregular', q: 'My cold is ___ today. I feel terrible.', opts: ['worse', 'badder', 'more bad'], a: 0, hint: 'Bad — неправильное.', why: 'Worse.' },
            { t: 'error', r: 'irregular', q: 'Your English is more better than mine.', a: [3], fix: '(лишнее слово — убрать more)', hint: 'Better уже сравнительная.', why: 'Your English is better than mine.' },
            { t: 'error', r: 'than', q: 'She is older then me.', a: [3], fix: 'than', hint: '«Чем».', why: 'Older than me.' },
            { t: 'choice', r: 'than', q: 'The train is ___ faster than the bus.', opts: ['much', 'very', 'more'], a: 0, hint: 'Намного.', why: 'Much faster.' },
            { t: 'choice', r: 'asas', q: 'Tom is as tall ___ his father.', opts: ['as', 'than', 'like'], a: 0, hint: 'As … as.', why: 'As tall as.' },
            { t: 'choice', r: 'asas', q: "The film wasn't ___ good as the book.", opts: ['as', 'so much', 'more'], a: 0, hint: 'Not as … as.', why: 'Not as good as.' },
            { t: 'error', r: 'asas', q: 'My phone is the same like yours.', a: [5], fix: 'as', hint: 'The same …', why: 'The same as yours.' },
            { t: 'transform', r: 'asas', task: 'Перепишите с not as … as', q: 'Moscow is bigger than Kazan.', a: ['Kazan is not as big as Moscow.', "Kazan isn't as big as Moscow."], hint: 'Kazan isn\'t as…', why: "Kazan isn't as big as Moscow." },
            { t: 'translate', r: 'short', ru: 'Сегодня холоднее, чем вчера.', a: ["It's colder today than yesterday", 'It is colder today than yesterday', 'Today is colder than yesterday'], hint: 'Colder than…', why: "It's colder today than yesterday." },
            { t: 'order', r: 'than', ru: 'Моя квартира намного меньше твоей.', a: 'My flat is much smaller than yours.', hint: 'Much smaller than…', why: 'My flat is much smaller than yours.' },
            { t: 'listen', r: 'than', a: 'This road is a bit longer but much quieter.', hint: 'A bit… much…', why: 'A bit longer, much quieter.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'superlative', level: 'A2',
        title: 'Превосходная степень',
        sub: 'The biggest, the most beautiful, the best',
        intro: 'Самый-самый из группы: <b>the</b> + <b>-est</b> для коротких (the biggest) и <b>the most</b> для длинных (the most beautiful). Правила написания те же, что у сравнительной степени. После — <b>in</b> + место / группа (in the world, in my class).',
        sections: [
            { r: 'short', h: 'The -est', sum: 'Короткие и на -y: the + -est: the tallest, the biggest, the easiest.',
              html: `<p>tall → <b>the tallest</b> · big → <b>the biggest</b> · nice → <b>the nicest</b> · happy → <b>the happiest</b></p>
                <p>The обязателен: <s>He is tallest.</s></p>` },
            { r: 'long', h: 'The most', sum: 'Длинные: the most + прилагательное: the most expensive, the most interesting.',
              html: `<p><b>the most</b> expensive · <b>the most</b> beautiful · <b>the most</b> popular<br><s>the most cheap</s> → the cheapest</p>` },
            { r: 'irregular', h: 'The best, the worst', sum: 'Good → the best, bad → the worst, far → the furthest.',
              html: `<p>good → better → <b>the best</b> · bad → worse → <b>the worst</b> · far → further → <b>the furthest</b></p>` },
            { r: 'in-of', h: 'In или of', sum: 'In + место или группа (in the world, in my class), of + период или «из всех» (of the year, of all).',
              html: `<p>the highest mountain <b>in</b> the world · the best student <b>in</b> the class<br>the best day <b>of</b> my life · the youngest <b>of</b> all</p>` },
            { r: 'ever', h: 'I\'ve ever…, one of the…', sum: 'The best film I\'ve ever seen. One of the + превосходная + множественное: one of the best players.',
              html: `<p>It's <b>the best</b> film <b>I've ever seen</b>. (из всех, что видел)<br>He's <b>one of the best players</b> in the team. (множественное!)</p>` }
        ],
        examples: [
            { en: 'This is the cheapest café in the area.', ru: 'Это самое дешёвое кафе в районе.' },
            { en: 'What is the most popular sport in your country?', ru: 'Какой самый популярный вид спорта в твоей стране?' },
            { en: "That was the worst day of my holiday.", ru: 'Это был худший день моего отпуска.' },
            { en: "She's one of the kindest people I know.", ru: 'Она один из самых добрых людей, кого я знаю.' },
            { en: "It's the best pizza I've ever eaten.", ru: 'Это лучшая пицца, что я когда-либо ел.' }
        ],
        mistakes: [
            { bad: 'He is tallest in the class.', good: 'He is the tallest in the class.', why: 'Нужен the.' },
            { bad: 'the most cheap', good: 'the cheapest', why: 'Короткое слово — -est.' },
            { bad: 'the best of the world', good: 'the best in the world', why: 'Место — in.' },
            { bad: 'one of the best player', good: 'one of the best players', why: 'One of + множественное.' }
        ],
        ex: [
            { t: 'choice', r: 'short', q: 'Mount Everest is the ___ mountain in the world.', opts: ['highest', 'higher', 'most high'], a: 0, hint: 'Самая высокая.', why: 'The highest.' },
            { t: 'choice', r: 'long', q: 'This is the ___ restaurant in town.', opts: ['most expensive', 'expensivest', 'more expensive'], a: 0, hint: 'Длинное слово.', why: 'The most expensive.' },
            { t: 'gap', r: 'irregular', q: 'It was the ___ (good) day of my life.', a: ['best'], hint: 'Good — неправильное.', why: 'The best day.' },
            { t: 'gap', r: 'irregular', q: "That was the ___ (bad) meal I've ever had.", a: ['worst'], hint: 'Bad — неправильное.', why: 'The worst meal.' },
            { t: 'error', r: 'in-of', q: 'She is the best student of our class.', a: [5], fix: 'in', hint: 'Группа / место — in.', why: 'The best student in our class.' },
            { t: 'error', r: 'short', q: 'This is the most cheap shop in the city.', a: [3, 4], fix: 'cheapest', hint: 'Cheap — короткое слово.', why: 'The cheapest shop.' },
            { t: 'choice', r: 'ever', q: "It's the most beautiful place I've ___ visited.", opts: ['ever', 'never', 'already'], a: 0, hint: 'Когда-либо.', why: "I've ever visited." },
            { t: 'choice', r: 'ever', q: 'He is one of the best ___ in the team.', opts: ['players', 'player', 'playing'], a: 0, hint: 'One of + множественное.', why: 'One of the best players.' },
            { t: 'gap', r: 'short', q: 'January is the ___ (cold) month here.', a: ['coldest'], hint: 'The + -est.', why: 'The coldest.' },
            { t: 'gap', r: 'short', q: 'Who is the ___ (funny) person you know?', a: ['funniest'], hint: '-y → -iest.', why: 'The funniest.' },
            { t: 'choice', r: 'in-of', q: "It's the oldest building ___ Europe.", opts: ['in', 'of', 'from'], a: 0, hint: 'Место.', why: 'In Europe.' },
            { t: 'transform', r: 'short', task: 'Перепишите с превосходной степенью', q: 'No river in Europe is longer than the Volga.', a: ['The Volga is the longest river in Europe.'], hint: 'The Volga is the …', why: 'The Volga is the longest river in Europe.' },
            { t: 'translate', r: 'long', ru: 'Это самый интересный фильм в этом году.', a: ['This is the most interesting film this year', 'This is the most interesting film of the year', "It's the most interesting film this year", 'This is the most interesting movie this year'], hint: 'The most interesting…', why: 'This is the most interesting film this year.' },
            { t: 'order', r: 'ever', ru: 'Это лучшая книга, которую я когда-либо читал.', a: "This is the best book I've ever read.", hint: "The best book + I've ever…", why: "This is the best book I've ever read." },
            { t: 'listen', r: 'in-of', a: 'What is the biggest city in your country?', hint: 'The biggest… in…', why: 'The biggest city in…' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'enough-too', level: 'A2',
        title: 'Enough и too',
        sub: 'Достаточно и слишком',
        intro: '<b>Too</b> — «слишком» (больше, чем нужно): too hot. <b>Enough</b> — «достаточно»: big enough, enough money. Главное — порядок слов: enough стоит <b>после</b> прилагательного, но <b>перед</b> существительным.',
        sections: [
            { r: 'too', h: 'Too — слишком', sum: 'Too + прилагательное / наречие: too hot, too fast. Too many / too much + существительное.',
              html: `<p>The tea is <b>too hot</b>. You drive <b>too fast</b>.<br><b>too many</b> people · <b>too much</b> noise</p>` },
            { r: 'enough-adj', h: 'Прилагательное + enough', sum: 'Enough ПОСЛЕ прилагательного или наречия: old enough, well enough.',
              html: `<p>She isn't <b>old enough</b> to drive. You speak <b>well enough</b>.<br><s>enough old</s></p>` },
            { r: 'enough-n', h: 'Enough + существительное', sum: 'Enough ПЕРЕД существительным: enough money, enough chairs.',
              html: `<p>I don't have <b>enough money</b>. Have we got <b>enough chairs</b>?<br><s>money enough</s></p>` },
            { r: 'very', h: 'Too или very', sum: 'Very — просто «очень», too — «слишком», с проблемой: It\'s very hot (приятно), It\'s too hot (невыносимо).',
              html: `<p>It's <b>very</b> hot today. Let's go to the beach! (очень)<br>It's <b>too</b> hot. I can't sleep. (слишком — проблема)</p>
                <p><s>The weather is too nice!</s> → very nice</p>` },
            { r: 'for', h: 'For кого-то, to сделать', sum: 'Too / enough + for + человек + to + глагол: too heavy for me to carry, old enough to vote.',
              html: `<p>The box is too heavy <b>for me</b>. It's too heavy <b>to carry</b>.<br>He's old enough <b>to drive</b>. Is it warm enough <b>for you</b>?</p>` }
        ],
        examples: [
            { en: "This coffee is too strong for me.", ru: 'Этот кофе для меня слишком крепкий.' },
            { en: "Is your room big enough?", ru: 'Твоя комната достаточно большая?' },
            { en: "We don't have enough time to see everything.", ru: 'У нас недостаточно времени, чтобы всё посмотреть.' },
            { en: "It's too late to call him now.", ru: 'Звонить ему сейчас уже слишком поздно.' },
            { en: 'There are too many cars in the city.', ru: 'В городе слишком много машин.' }
        ],
        mistakes: [
            { bad: 'He is enough tall.', good: 'He is tall enough.', why: 'Enough — после прилагательного.' },
            { bad: 'We have money enough.', good: 'We have enough money.', why: 'Enough — перед существительным.' },
            { bad: 'The party was too good!', good: 'The party was very good!', why: 'Too — с оттенком проблемы.' },
            { bad: 'too much people', good: 'too many people', why: 'People — исчисляемое.' }
        ],
        ex: [
            { t: 'choice', r: 'too', q: "I can't drink this tea. It's ___ hot.", opts: ['too', 'enough', 'very much'], a: 0, hint: 'Слишком.', why: 'Too hot.' },
            { t: 'choice', r: 'enough-adj', q: "She can't drive. She isn't old ___.", opts: ['enough', 'too', 'very'], a: 0, hint: 'Достаточно взрослая.', why: 'Old enough.' },
            { t: 'error', r: 'enough-adj', q: 'He is enough tall to play basketball.', a: [2, 3], fix: 'tall enough', hint: 'Где стоит enough с прилагательным?', why: 'He is tall enough.' },
            { t: 'choice', r: 'enough-n', q: 'Have we got ___ chairs for everybody?', opts: ['enough', 'too', 'very'], a: 0, hint: 'Достаточно стульев.', why: 'Enough chairs.' },
            { t: 'error', r: 'very', q: 'The weather is too nice today!', a: [3], fix: 'very', hint: 'Проблемы нет — просто «очень».', why: 'The weather is very nice.' },
            { t: 'choice', r: 'for', q: 'This box is too heavy ___ me to carry.', opts: ['for', 'to', 'of'], a: 0, hint: 'Для кого?', why: 'Too heavy for me.' },
            { t: 'gap', r: 'enough-n', q: "I didn't have ___ money to buy the coat.", a: ['enough'], hint: 'Достаточно денег.', why: 'Enough money.' },
            { t: 'gap', r: 'too', q: 'The music is ___ loud. Turn it down!', a: ['too'], hint: 'Слишком.', why: 'Too loud.' },
            { t: 'choice', r: 'too', q: "There are ___ people here. Let's go somewhere else.", opts: ['too many', 'too much', 'enough'], a: 0, hint: 'People — исчисляемое.', why: 'Too many people.' },
            { t: 'error', r: 'enough-n', q: 'We have time enough to finish.', a: [2, 3], fix: 'enough time', hint: 'Где стоит enough с существительным?', why: 'We have enough time.' },
            { t: 'transform', r: 'too', task: 'Перепишите с too', q: "He isn't old enough to vote.", a: ['He is too young to vote.', "He's too young to vote."], hint: 'Not old enough = too young.', why: 'He is too young to vote.' },
            { t: 'translate', r: 'for', ru: 'Эта куртка мне слишком мала.', a: ['This jacket is too small for me', "This jacket's too small for me"], hint: 'Too small for me.', why: 'This jacket is too small for me.' },
            { t: 'order', r: 'enough-adj', ru: 'Ты достаточно хорошо говоришь, чтобы работать здесь.', a: 'You speak well enough to work here.', hint: 'Well enough to…', why: 'You speak well enough to work here.' },
            { t: 'listen', r: 'for', a: "It's too cold to swim today.", hint: 'Too cold to…', why: 'Too cold to swim.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'word-order', level: 'A2',
        title: 'Порядок слов и место наречий',
        sub: 'I like music very much; I always go…',
        intro: 'В русском слова можно переставлять почти как угодно, в английском — нет. Глагол и дополнение стоят <b>рядом</b> (speak English well), место идёт <b>перед</b> временем (to work every day), а always, never, also — <b>перед</b> смысловым глаголом.',
        sections: [
            { r: 'svo', h: 'Глагол + дополнение рядом', sum: 'Между глаголом и дополнением ничего не ставят: I like music very much (не like very much music).',
              html: `<p>I <b>like music</b> very much. She <b>speaks English</b> well. He <b>read the letter</b> slowly.</p>
                <p><s>I like very much music.</s> <s>She speaks well English.</s></p>` },
            { r: 'place-time', h: 'Место, потом время', sum: 'Сначала где / куда, потом когда: I go to work every day. She was born in London in 1990.',
              html: `<p>I go <b>to work</b> <b>every day</b>. We went <b>to the cinema</b> <b>last night</b>.<br>She was born <b>in London</b> <b>in 1990</b>.</p>
                <p>Время можно вынести в начало: <b>Last night</b> we went to the cinema.</p>` },
            { r: 'freq', h: 'Always, never, also — перед глаголом', sum: 'Always, usually, often, sometimes, never, also — перед смысловым глаголом, но после am / is / are.',
              html: `<p>I <b>usually drink</b> coffee. He <b>always goes</b> to bed at ten. We <b>also like</b> jazz.</p>
                <p>С be — после: She <b>is never</b> late. They <b>are often</b> tired.</p>` },
            { r: 'aux', h: 'С двумя глаголами', sum: 'Если глаголов два (have been, can swim, will go) — наречие между ними: I have never been, She can also swim.',
              html: `<p>I <b>have never</b> been to Japan. She <b>can also</b> speak French. We <b>will probably</b> come.<br>В отрицании: I <b>don't usually</b> eat meat.</p>` },
            { r: 'give', h: 'Give me the book / give it to me', sum: 'Give / send / show someone something или something to someone: give me the salt = give the salt to me.',
              html: `<p>Give <b>me the salt</b>. = Give <b>the salt to me</b>.<br>I sent <b>my sister the photos</b>. = I sent <b>the photos to my sister</b>.</p>
                <p>С it / them — только второй вариант: Give <b>it to me</b>. <s>Give me it.</s></p>` }
        ],
        examples: [
            { en: 'I really enjoyed the party.', ru: 'Мне очень понравилась вечеринка.' },
            { en: 'We usually have lunch at one.', ru: 'Обычно мы обедаем в час.' },
            { en: "I've never seen this film.", ru: 'Я никогда не видел этот фильм.' },
            { en: 'She walks to school every morning.', ru: 'Каждое утро она ходит в школу пешком.' },
            { en: 'Could you show me the way to the station?', ru: 'Не покажете мне дорогу до вокзала?' }
        ],
        mistakes: [
            { bad: 'I like very much tea.', good: 'I like tea very much.', why: 'Глагол и дополнение рядом.' },
            { bad: 'He goes always to work by bus.', good: 'He always goes to work by bus.', why: 'Always — перед глаголом.' },
            { bad: 'She never is late.', good: 'She is never late.', why: 'С be — после.' },
            { bad: 'Give me it.', good: 'Give it to me.', why: 'С it — it to me.' }
        ],
        ex: [
            { t: 'choice', r: 'svo', q: 'I ___. I listen to it all day.', opts: ['like music very much', 'like very much music', 'music like very much'], a: 0, hint: 'Глагол и дополнение рядом.', why: 'I like music very much.' },
            { t: 'error', r: 'svo', q: 'She speaks very well English.', a: [2, 3, 4], fix: 'English very well', hint: 'Что стоит сразу после speaks?', why: 'She speaks English very well.' },
            { t: 'choice', r: 'place-time', q: 'We went ___.', opts: ['to the cinema last night', 'last night to the cinema', 'the cinema to last night'], a: 0, hint: 'Место, потом время.', why: 'To the cinema last night.' },
            { t: 'choice', r: 'freq', q: 'She ___ late for work.', opts: ['is never', 'never is', 'never'], a: 0, hint: 'С be — наречие после.', why: 'She is never late.' },
            { t: 'choice', r: 'freq', q: 'I ___ coffee in the morning.', opts: ['usually drink', 'drink usually', 'usually am drinking'], a: 0, hint: 'Перед смысловым глаголом.', why: 'I usually drink coffee.' },
            { t: 'error', r: 'freq', q: 'He goes always to bed at ten.', a: [2], fix: 'He always goes…', hint: 'Always — перед глаголом.', why: 'He always goes to bed at ten.' },
            { t: 'choice', r: 'aux', q: 'I ___ been to Japan.', opts: ['have never', 'never have', "haven't never"], a: 0, hint: 'Между have и been.', why: 'I have never been.' },
            { t: 'error', r: 'aux', q: 'We also have been to Rome.', a: [1], fix: 'have also been', hint: 'Глаголов два — наречие между ними.', why: 'We have also been to Rome.' },
            { t: 'choice', r: 'give', q: 'Can you give ___, please?', opts: ['me the salt', 'the salt me', 'to me the salt'], a: 0, hint: 'Кому + что.', why: 'Give me the salt.' },
            { t: 'gap', r: 'give', q: 'I sent the photos ___ my sister.', a: ['to'], hint: 'Что + to + кому.', why: 'Sent the photos to my sister.' },
            { t: 'transform', r: 'give', task: 'Перепишите с to', q: 'She gave her friend a present.', a: ['She gave a present to her friend.'], hint: 'Что + to + кому.', why: 'She gave a present to her friend.' },
            { t: 'translate', r: 'place-time', ru: 'Я родился в Москве в 1995 году.', a: ['I was born in Moscow in 1995'], hint: 'Место, потом время.', why: 'I was born in Moscow in 1995.' },
            { t: 'order', r: 'freq', ru: 'Мы иногда ходим в театр.', a: 'We sometimes go to the theatre.', hint: 'Sometimes — перед go.', why: 'We sometimes go to the theatre.' },
            { t: 'listen', r: 'aux', a: 'He has always lived in this town.', hint: 'Has always lived.', why: 'Always — между has и lived.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'still-yet', level: 'A2',
        title: 'Still, yet, already',
        sub: 'Всё ещё, уже, ещё не',
        intro: 'Три слова о том, как ситуация связана с «сейчас». <b>Still</b> — всё ещё продолжается. <b>Yet</b> — ждём, что случится (в вопросах и отрицаниях, в конце). <b>Already</b> — уже случилось, возможно, раньше, чем ждали. Противоположность still — <b>not any more</b>.',
        sections: [
            { r: 'still', h: 'Still — всё ещё', sum: 'Ситуация продолжается: He\'s still in bed. Перед глаголом, после be; в отрицании — перед haven\'t: I still haven\'t…',
              html: `<p>It's 10 a.m. and he's <b>still</b> in bed. Do you <b>still</b> live in Kazan?</p>
                <p>«До сих пор не» — still перед отрицанием: They <b>still haven't</b> replied.</p>` },
            { r: 'yet', h: 'Yet — уже? / ещё не', sum: 'В вопросах (уже?) и отрицаниях (ещё не), в конце предложения: Has it started yet? I haven\'t finished yet.',
              html: `<p>Has the film started <b>yet</b>? (уже?)<br>I haven't finished <b>yet</b>. (ещё не)</p>
                <p>Обычно с Present Perfect, yet — в самом конце.</p>` },
            { r: 'already', h: 'Already — уже', sum: 'Уже случилось (часто раньше, чем ждали): I\'ve already bought it. Между have и третьей формой.',
              html: `<p>You don't need to buy bread. I'<b>ve already</b> bought some.<br>Is he <b>already</b> here? Wow, that was quick!</p>
                <p><s>I have finished already my work.</s> → I have <b>already finished</b> my work.</p>` },
            { r: 'anymore', h: 'Not any more / no longer', sum: 'Больше не: I don\'t smoke any more. She no longer works here.',
              html: `<p>I <b>don't</b> smoke <b>any more</b> (anymore). — She <b>no longer</b> works here.</p>
                <p>Сравните: He <b>still</b> works here. (всё ещё) — He doesn't work here <b>any more</b>. (уже нет)</p>` }
        ],
        examples: [
            { en: 'Are you still at the office?', ru: 'Ты всё ещё в офисе?' },
            { en: "I haven't decided yet.", ru: 'Я ещё не решил.' },
            { en: "She's already left, sorry.", ru: 'Извините, она уже ушла.' },
            { en: 'Have you read the book yet?', ru: 'Ты уже прочитал книгу?' },
            { en: "We don't live there any more.", ru: 'Мы там больше не живём.' }
        ],
        mistakes: [
            { bad: 'Do you live yet in Moscow?', good: 'Do you still live in Moscow?', why: '«Всё ещё» — still.' },
            { bad: 'I have finished already my work.', good: 'I have already finished my work.', why: 'Already — между have и глаголом.' },
            { bad: "I didn't finish yet.", good: "I haven't finished yet.", why: 'Yet — обычно с Present Perfect.' },
            { bad: "I don't smoke still.", good: "I don't smoke any more.", why: '«Больше не» — not any more.' }
        ],
        ex: [
            { t: 'choice', r: 'still', q: "It's 10 o'clock and he is ___ in bed.", opts: ['still', 'yet', 'already'], a: 0, hint: 'Всё ещё.', why: "He's still in bed." },
            { t: 'choice', r: 'yet', q: 'Has the film started ___?', opts: ['yet', 'still', 'already'], a: 0, hint: 'Вопрос, в конце.', why: 'Has it started yet?' },
            { t: 'choice', r: 'already', q: "You don't need to buy bread. I've ___ bought some.", opts: ['already', 'yet', 'still'], a: 0, hint: 'Уже случилось.', why: "I've already bought some." },
            { t: 'choice', r: 'yet', q: "I haven't finished my homework ___.", opts: ['yet', 'already', 'still'], a: 0, hint: 'Отрицание, в конце.', why: "I haven't finished yet." },
            { t: 'error', r: 'still', q: 'Do you live yet in the same flat?', a: [3], fix: 'still (Do you still live…?)', hint: '«Всё ещё».', why: 'Do you still live in the same flat?' },
            { t: 'error', r: 'already', q: 'I have finished already my work.', a: [3], fix: 'have already finished', hint: 'Already — между have и глаголом.', why: 'I have already finished my work.' },
            { t: 'choice', r: 'anymore', q: 'She ___ works here. She left last year.', opts: ['no longer', 'still', 'yet'], a: 0, hint: 'Больше не.', why: 'She no longer works here.' },
            { t: 'error', r: 'anymore', q: "I don't smoke still.", a: [3], fix: 'any more', hint: '«Больше не».', why: "I don't smoke any more." },
            { t: 'gap', r: 'still', q: 'Are you ___ angry with me?', a: ['still'], hint: 'Всё ещё.', why: 'Are you still angry?' },
            { t: 'gap', r: 'yet', q: 'Is dinner ready ___?', a: ['yet'], hint: 'Уже? — в конце вопроса.', why: 'Is dinner ready yet?' },
            { t: 'transform', r: 'still', task: 'Ответьте, что это продолжается (still)', q: 'Is it raining?', a: ["Yes, it's still raining.", 'Yes, it is still raining.'], hint: "Yes, it's still…", why: "Yes, it's still raining." },
            { t: 'translate', r: 'already', ru: 'Я уже позавтракал.', a: ["I've already had breakfast", 'I have already had breakfast', "I've had breakfast already", 'I already had breakfast'], hint: 'Have already had…', why: "I've already had breakfast." },
            { t: 'order', r: 'yet', ru: 'Ты уже нашёл работу?', a: 'Have you found a job yet?', hint: 'Yet — в конце.', why: 'Have you found a job yet?' },
            { t: 'listen', r: 'still', a: "They still haven't replied to my email.", hint: "Still haven't…", why: "Still haven't replied." }
        ]
    });

    // =====================================================================
    T.push({
        id: 'prep-time', level: 'A1',
        title: 'Предлоги времени: at / on / in, since, for, during',
        sub: 'At 5, on Monday, in May',
        intro: 'Основная схема: <b>at</b> — точка (время на часах), <b>on</b> — день (дни недели, даты), <b>in</b> — период длиннее дня (месяц, год, сезон, часть дня). Перед this / next / last / every предлог не нужен. Для длительности — <b>for</b>, для «во время чего-то» — <b>during</b>.',
        sections: [
            { r: 'at', h: 'At — точное время', sum: 'At + время на часах и некоторые выражения: at 5 o\'clock, at night, at noon, at the weekend, at Christmas.',
              html: `<p><b>at</b> 5 o'clock · <b>at</b> half past six · <b>at</b> noon · <b>at</b> night · <b>at</b> the weekend · <b>at</b> Christmas · <b>at</b> the moment</p>` },
            { r: 'on', h: 'On — дни и даты', sum: 'On + день недели, дата, конкретный день: on Monday, on 5 May, on my birthday, on Friday evening.',
              html: `<p><b>on</b> Monday · <b>on</b> Sundays (по воскресеньям) · <b>on</b> 12 March · <b>on</b> my birthday · <b>on</b> Friday evening</p>` },
            { r: 'in', h: 'In — месяцы, годы, части дня', sum: 'In + месяц, год, сезон, век, часть дня: in May, in 2020, in summer, in the morning. In ten minutes = через 10 минут.',
              html: `<p><b>in</b> May · <b>in</b> 1998 · <b>in</b> winter · <b>in</b> the 21st century · <b>in</b> the morning / afternoon / evening (но <b>at</b> night)</p>
                <p><b>in</b> ten minutes = через десять минут: The train leaves <b>in</b> ten minutes.</p>` },
            { r: 'none', h: 'Без предлога', sum: 'Перед this, next, last, every, today, tomorrow предлог не ставят: next Friday, last year, every day.',
              html: `<p><b>next</b> Friday · <b>last</b> year · <b>this</b> morning · <b>every</b> day · <b>tomorrow</b><br><s>on next Friday</s>, <s>in last year</s></p>` },
            { r: 'during', h: 'For, during, while', sum: 'For + длительность (for two years), during + событие (during the film), while + предложение (while I was eating).',
              html: `<p><b>for</b> two years / three hours (как долго)<br><b>during</b> the film / the lesson / the night (во время чего)<br><b>while</b> I was watching TV (во время того, как — дальше подлежащее и глагол)</p>
                <p>Since — «с какого момента»: since Monday, since 2020 (см. тему How long, for, since).</p>` }
        ],
        examples: [
            { en: 'The meeting is on Tuesday at ten.', ru: 'Встреча во вторник в десять.' },
            { en: 'We usually go skiing in February.', ru: 'Обычно мы катаемся на лыжах в феврале.' },
            { en: "I'll call you back in five minutes.", ru: 'Я перезвоню через пять минут.' },
            { en: 'What are you doing next weekend?', ru: 'Что ты делаешь в следующие выходные?' },
            { en: 'Nobody spoke during the exam.', ru: 'Во время экзамена никто не разговаривал.' }
        ],
        mistakes: [
            { bad: 'in Monday', good: 'on Monday', why: 'Дни — on.' },
            { bad: 'on next week', good: 'next week', why: 'Перед next — без предлога.' },
            { bad: 'in night', good: 'at night', why: 'Ночью — at night.' },
            { bad: 'during two hours', good: 'for two hours', why: 'Длительность — for.' }
        ],
        ex: [
            { t: 'choice', r: 'at', q: "The film starts ___ 8 o'clock.", opts: ['at', 'on', 'in'], a: 0, hint: 'Время на часах.', why: "At 8 o'clock." },
            { t: 'choice', r: 'on', q: 'My birthday is ___ 12 March.', opts: ['on', 'in', 'at'], a: 0, hint: 'Дата.', why: 'On 12 March.' },
            { t: 'choice', r: 'in', q: 'I was born ___ 1998.', opts: ['in', 'on', 'at'], a: 0, hint: 'Год.', why: 'In 1998.' },
            { t: 'choice', r: 'in', q: 'I usually read ___ the evening.', opts: ['in', 'on', 'at'], a: 0, hint: 'Часть дня.', why: 'In the evening.' },
            { t: 'choice', r: 'at', q: "I don't like walking alone ___ night.", opts: ['at', 'in', 'on'], a: 0, hint: 'Ночью — исключение.', why: 'At night.' },
            { t: 'error', r: 'none', q: 'See you on next Friday!', a: [2], fix: '(лишнее слово — убрать on)', hint: 'Перед next…', why: 'See you next Friday!' },
            { t: 'error', r: 'on', q: 'We have a meeting in Monday.', a: [4], fix: 'on', hint: 'День недели.', why: 'On Monday.' },
            { t: 'choice', r: 'in', q: 'The train leaves ___ ten minutes. Hurry!', opts: ['in', 'after', 'on'], a: 0, hint: 'Через десять минут.', why: 'In ten minutes.' },
            { t: 'choice', r: 'during', q: 'I fell asleep ___ the film.', opts: ['during', 'while', 'for'], a: 0, hint: 'Во время + существительное.', why: 'During the film.' },
            { t: 'choice', r: 'during', q: 'I lived in Spain ___ two years.', opts: ['for', 'during', 'since'], a: 0, hint: 'Как долго.', why: 'For two years.' },
            { t: 'gap', r: 'on', q: 'What do you usually do ___ Sunday mornings?', a: ['on'], hint: 'День + часть дня.', why: 'On Sunday mornings.' },
            { t: 'gap', r: 'in', q: 'It often snows here ___ winter.', a: ['in'], hint: 'Сезон.', why: 'In winter.' },
            { t: 'translate', r: 'on', ru: 'Увидимся в субботу в семь.', a: ['See you on Saturday at seven', 'See you on Saturday at 7', 'See you at seven on Saturday', 'See you at 7 on Saturday'], hint: 'On Saturday, at seven.', why: 'See you on Saturday at seven.' },
            { t: 'order', r: 'none', ru: 'Мы ездим на море каждое лето.', a: 'We go to the sea every summer.', hint: 'Every summer — без предлога.', why: 'We go to the sea every summer.' },
            { t: 'listen', r: 'on', a: 'The shop is closed on Sundays and at night.', hint: 'On Sundays… at night.', why: 'On Sundays, at night.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'prep-place', level: 'A1',
        title: 'Предлоги места: in / at / on, to',
        sub: 'In the box, at the door, on the wall, go to',
        intro: '<b>In</b> — внутри (в коробке, в комнате, в городе), <b>on</b> — на поверхности (на столе, на стене), <b>at</b> — в точке или «по месту назначения» (at the bus stop, at work). Движение «куда» — <b>to</b>. Русское «в / на» не подсказывает выбор: «на работе» — at work, «в автобусе» — on the bus.',
        sections: [
            { r: 'in', h: 'In — внутри', sum: 'Внутри чего-то: in the bag, in the room, in the fridge; города и страны: in Paris, in Spain.',
              html: `<p><b>in</b> the bag · <b>in</b> the kitchen · <b>in</b> the fridge · <b>in</b> the garden · <b>in</b> Paris · <b>in</b> Spain · <b>in</b> the photo</p>` },
            { r: 'on', h: 'On — на поверхности', sum: 'На поверхности: on the table, on the wall, on the floor; этаж: on the third floor.',
              html: `<p><b>on</b> the table · <b>on</b> the wall · <b>on</b> the floor · <b>on</b> the door · <b>on</b> the third floor · <b>on</b> the left / right</p>` },
            { r: 'at', h: 'At — точка, место', sum: 'Точка или место, где что-то происходит: at the bus stop, at the door, at home / work / school, at a party, at the station.',
              html: `<p><b>at</b> the bus stop · <b>at</b> the door · <b>at</b> the station · <b>at</b> the airport · <b>at</b> a party · <b>at</b> a concert</p>
                <p><b>at home</b>, <b>at work</b>, <b>at school</b>, <b>at university</b> — без артикля.</p>` },
            { r: 'to', h: 'To — куда; arrive in / at', sum: 'Направление — to: go to the party. Но arrive in (город, страна) / at (место), без to. Home — без to.',
              html: `<p>go <b>to</b> work · go <b>to</b> the party · come <b>to</b> my house · fly <b>to</b> Rome</p>
                <p><b>arrive in</b> London (город) · <b>arrive at</b> the airport (место) · <s>arrive to</s><br>go <b>home</b> (без to)</p>` },
            { r: 'transport', h: 'In a car, on a bus', sum: 'In a car / taxi (маленький), on a bus / train / plane (большой, можно ходить).',
              html: `<p><b>in</b> a car · <b>in</b> a taxi — <b>on</b> a bus · <b>on</b> a train · <b>on</b> a plane · <b>on</b> a bike</p>` }
        ],
        examples: [
            { en: 'Your glasses are on the shelf.', ru: 'Твои очки на полке.' },
            { en: "I'm at the station. Where are you?", ru: 'Я на вокзале. Ты где?' },
            { en: 'She works in a bank in the city centre.', ru: 'Она работает в банке в центре города.' },
            { en: 'We arrived in Rome late at night.', ru: 'Мы прилетели в Рим поздно ночью.' },
            { en: 'I met him on the train.', ru: 'Я познакомился с ним в поезде.' }
        ],
        mistakes: [
            { bad: 'I\'m on work.', good: "I'm at work.", why: 'На работе — at work.' },
            { bad: 'arrive to London', good: 'arrive in London', why: 'Arrive — in / at, не to.' },
            { bad: 'in the bus', good: 'on the bus', why: 'Автобус, поезд — on.' },
            { bad: 'at Moscow', good: 'in Moscow', why: 'Город — in.' }
        ],
        ex: [
            { t: 'choice', r: 'in', q: 'Your keys are ___ the bag.', opts: ['in', 'on', 'at'], a: 0, hint: 'Внутри.', why: 'In the bag.' },
            { t: 'choice', r: 'on', q: "There's a picture ___ the wall.", opts: ['on', 'in', 'at'], a: 0, hint: 'На поверхности.', why: 'On the wall.' },
            { t: 'choice', r: 'at', q: "I'll wait for you ___ the bus stop.", opts: ['at', 'in', 'on'], a: 0, hint: 'Точка.', why: 'At the bus stop.' },
            { t: 'choice', r: 'at', q: "She isn't here. She's ___ work.", opts: ['at', 'in', 'on'], a: 0, hint: 'На работе.', why: 'At work.' },
            { t: 'choice', r: 'in', q: 'They live ___ Paris.', opts: ['in', 'at', 'on'], a: 0, hint: 'Город.', why: 'In Paris.' },
            { t: 'error', r: 'to', q: 'We arrived to London at midnight.', a: [2], fix: 'in', hint: 'Arrive + город.', why: 'We arrived in London.' },
            { t: 'error', r: 'transport', q: 'I usually read in the bus.', a: [3], fix: 'on', hint: 'Автобус — большой транспорт.', why: 'On the bus.' },
            { t: 'choice', r: 'on', q: 'Our flat is ___ the third floor.', opts: ['on', 'in', 'at'], a: 0, hint: 'Этаж.', why: 'On the third floor.' },
            { t: 'choice', r: 'to', q: 'Are you going ___ the party tonight?', opts: ['to', 'at', 'in'], a: 0, hint: 'Куда.', why: 'Going to the party.' },
            { t: 'gap', r: 'at', q: 'Were you ___ home yesterday evening?', a: ['at'], hint: 'Дома.', why: 'At home.' },
            { t: 'gap', r: 'in', q: 'Put the milk ___ the fridge, please.', a: ['in'], hint: 'Внутрь.', why: 'In the fridge.' },
            { t: 'transform', r: 'to', task: 'Перепишите с arrive', q: 'We got to the airport at six.', a: ['We arrived at the airport at six.'], hint: 'Arrive at + место.', why: 'We arrived at the airport at six.' },
            { t: 'translate', r: 'on', ru: 'Телефон на столе.', a: ['The phone is on the table', "The phone's on the table"], hint: 'On the table.', why: 'The phone is on the table.' },
            { t: 'order', r: 'at', ru: 'Я встречу тебя на вокзале.', a: 'I will meet you at the station.', hint: 'At the station.', why: 'I will meet you at the station.' },
            { t: 'listen', r: 'at', a: 'There are two people at the door.', hint: 'At the door.', why: 'At the door.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'prep-position', level: 'A2',
        title: 'Under, behind, opposite; up, over, through',
        sub: 'Где находится и куда движется',
        intro: 'Две группы предлогов. Первая отвечает на вопрос «где?»: <b>under, behind, in front of, next to, between, opposite</b>. Вторая — «куда, каким путём?»: <b>up, down, over, through, across, along, into, out of</b>.',
        sections: [
            { r: 'position', h: 'Где: under, behind, next to…', sum: 'Under (под), behind (за), in front of (перед), next to (рядом), opposite (напротив), above / below (над / под).',
              html: `<table class="gr-table"><tr><td><b>under</b> the table — под</td><td><b>behind</b> the house — за</td></tr>
                <tr><td><b>in front of</b> me — перед</td><td><b>next to</b> the bed — рядом</td></tr>
                <tr><td><b>opposite</b> the school — напротив</td><td><b>above</b> / <b>below</b> — выше / ниже</td></tr></table>
                <p>Не забывайте вторую часть: next <b>to</b>, in front <b>of</b>.</p>` },
            { r: 'between', h: 'Between — между', sum: 'Between — между двумя: between the café and the bank.',
              html: `<p>The bank is <b>between</b> the café <b>and</b> the post office.</p>` },
            { r: 'movement', h: 'Куда: up, over, through, along', sum: 'Up / down (вверх / вниз), over (через, поверх), through (сквозь), along (вдоль), past (мимо), around (вокруг).',
              html: `<p>climb <b>up</b> the hill · run <b>down</b> the stairs · jump <b>over</b> the fence · walk <b>through</b> the park · go <b>along</b> the street · drive <b>past</b> the school · walk <b>around</b> the lake</p>` },
            { r: 'into', h: 'Into, onto, out of', sum: 'Into — внутрь (go into the room), onto — на поверхность (jump onto the table), out of — изнутри наружу.',
              html: `<p>She went <b>into</b> the room. The cat jumped <b>onto</b> the table. He took his phone <b>out of</b> his pocket.</p>
                <p>In / on — где, into / onto — куда (движение).</p>` },
            { r: 'across', h: 'Across — на другую сторону', sum: 'Across — поперёк, на другую сторону: walk across the road, swim across the river.',
              html: `<p>walk <b>across</b> the road · swim <b>across</b> the river · fly <b>across</b> the Atlantic</p>
                <p>Сравните: <b>across</b> the park (с одной стороны на другую) — <b>through</b> the forest (сквозь, среди деревьев).</p>` }
        ],
        examples: [
            { en: 'The cat is hiding under the bed.', ru: 'Кот прячется под кроватью.' },
            { en: 'There is a pharmacy opposite our house.', ru: 'Напротив нашего дома аптека.' },
            { en: 'Go along this street and turn left.', ru: 'Идите по этой улице и поверните налево.' },
            { en: 'The train went through a long tunnel.', ru: 'Поезд проехал через длинный туннель.' },
            { en: 'He jumped into the pool.', ru: 'Он прыгнул в бассейн.' }
        ],
        mistakes: [
            { bad: 'next the bed', good: 'next to the bed', why: 'Next to.' },
            { bad: 'in front the house', good: 'in front of the house', why: 'In front of.' },
            { bad: 'She went in the room.', good: 'She went into the room.', why: 'Движение внутрь — into.' },
            { bad: 'jump through the fence', good: 'jump over the fence', why: 'Поверх — over.' }
        ],
        ex: [
            { t: 'choice', r: 'position', q: 'The cat is sleeping ___ the table.', opts: ['under', 'between', 'through'], a: 0, hint: 'Под.', why: 'Under the table.' },
            { t: 'choice', r: 'between', q: 'The bank is ___ the café and the post office.', opts: ['between', 'among', 'opposite'], a: 0, hint: 'Между двумя.', why: 'Between… and…' },
            { t: 'choice', r: 'position', q: 'The bus stop is ___ the school, on the other side of the road.', opts: ['opposite', 'behind', 'under'], a: 0, hint: 'Напротив.', why: 'Opposite the school.' },
            { t: 'choice', r: 'position', q: "I couldn't see the stage because a tall man was sitting ___ me.", opts: ['in front of', 'behind', 'under'], a: 0, hint: 'Перед.', why: 'In front of me.' },
            { t: 'choice', r: 'movement', q: 'We walked ___ the park to get home.', opts: ['through', 'between', 'opposite'], a: 0, hint: 'Сквозь.', why: 'Through the park.' },
            { t: 'choice', r: 'movement', q: 'The dog jumped ___ the fence.', opts: ['over', 'between', 'opposite'], a: 0, hint: 'Поверх.', why: 'Over the fence.' },
            { t: 'error', r: 'into', q: 'She went in the room and closed the door.', a: [2], fix: 'into', hint: 'Движение внутрь.', why: 'She went into the room.' },
            { t: 'choice', r: 'movement', q: 'We climbed ___ the hill to see the view.', opts: ['up', 'under', 'between'], a: 0, hint: 'Вверх.', why: 'Up the hill.' },
            { t: 'error', r: 'position', q: 'The lamp is next the bed.', a: [3], fix: 'next to', hint: 'Next …', why: 'Next to the bed.' },
            { t: 'choice', r: 'across', q: 'Be careful when you walk ___ the road.', opts: ['across', 'between', 'under'], a: 0, hint: 'На другую сторону.', why: 'Across the road.' },
            { t: 'gap', r: 'into', q: 'He took his phone ___ of his pocket.', a: ['out'], hint: 'Изнутри наружу.', why: 'Out of his pocket.' },
            { t: 'gap', r: 'position', q: 'We took a photo in front ___ the Eiffel Tower.', a: ['of'], hint: 'In front …', why: 'In front of.' },
            { t: 'translate', r: 'position', ru: 'Магазин рядом с банком.', a: ['The shop is next to the bank', "The shop's next to the bank", 'The shop is near the bank', 'The store is next to the bank'], hint: 'Next to.', why: 'The shop is next to the bank.' },
            { t: 'order', r: 'into', ru: 'Кошка прыгнула на стол.', a: 'The cat jumped onto the table.', hint: 'Onto — движение на поверхность.', why: 'The cat jumped onto the table.' },
            { t: 'listen', r: 'movement', a: 'Go along this street and turn left.', hint: 'Along.', why: 'Along this street.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'dependent-prep', level: 'A2',
        title: 'Afraid of, good at, listen to',
        sub: 'Предлоги после прилагательных и глаголов',
        intro: 'Многие прилагательные и глаголы требуют определённого предлога, и он часто не совпадает с русским: «боюсь чего» — <b>afraid of</b>, «хорош в чём» — <b>good at</b>, «слушать (что)» — <b>listen to</b>. Логики мало, такие пары лучше запоминать целиком. А некоторые глаголы, наоборот, обходятся без предлога: call me, discuss it.',
        sections: [
            { r: 'adj', h: 'Прилагательное + предлог', sum: 'Afraid of, good at, interested in, proud of, tired of, different from, married to, angry with, kind to.',
              html: `<table class="gr-table"><tr><td>afraid <b>of</b></td><td>бояться</td><td>good / bad <b>at</b></td><td>хорошо / плохо уметь</td></tr>
                <tr><td>interested <b>in</b></td><td>интересоваться</td><td>proud <b>of</b></td><td>гордиться</td></tr>
                <tr><td>tired <b>of</b></td><td>устать от</td><td>different <b>from</b></td><td>отличаться от</td></tr>
                <tr><td>married <b>to</b></td><td>женат / замужем за</td><td>angry <b>with</b> sb / <b>about</b> sth</td><td>злиться</td></tr>
                <tr><td>kind <b>to</b></td><td>добр к</td><td>full <b>of</b></td><td>полный</td></tr></table>` },
            { r: 'verb', h: 'Глагол + предлог', sum: 'Listen to, wait for, look at, talk to, depend on, belong to, pay for, ask for.',
              html: `<p>listen <b>to</b> music · wait <b>for</b> the bus · look <b>at</b> me · talk <b>to</b> someone · depend <b>on</b> the weather · belong <b>to</b> me · pay <b>for</b> the meal · ask <b>for</b> help</p>
                <p>В вопросе предлог уходит в конец: What are you looking <b>at</b>?</p>` },
            { r: 'none', h: 'Без предлога', sum: 'Без предлога: call / phone someone, discuss something, answer a question, enter a room, meet someone.',
              html: `<p>call <b>me</b> (<s>call to me</s>) · discuss <b>the plan</b> (<s>discuss about</s>) · answer <b>the question</b> · enter <b>the room</b> · marry <b>someone</b></p>` },
            { r: 'ing', h: 'Предлог + -ing', sum: 'После предлога глагол с -ing: good at cooking, tired of waiting, interested in learning.',
              html: `<p>She's good at <b>cooking</b>. I'm tired of <b>waiting</b>. Thank you for <b>helping</b> me.<br><s>good at cook</s></p>` },
            { r: 'about', h: 'About или of', sum: 'Think / talk / worry / dream about — о чём. Think of — придумать, иметь мнение: What do you think of it?',
              html: `<p>I often think <b>about</b> you. Don't worry <b>about</b> it. We talked <b>about</b> the film.</p>
                <p>What do you think <b>of</b> my new haircut? (как тебе?) I can't think <b>of</b> a name. (придумать)</p>` }
        ],
        examples: [
            { en: "My little brother is afraid of the dark.", ru: 'Мой младший брат боится темноты.' },
            { en: "I'm not very good at remembering names.", ru: 'Я плохо запоминаю имена.' },
            { en: 'Who does this bag belong to?', ru: 'Чья это сумка?' },
            { en: 'Can you call me after the meeting?', ru: 'Можешь позвонить мне после встречи?' },
            { en: 'Thanks for waiting for me.', ru: 'Спасибо, что подождал меня.' }
        ],
        mistakes: [
            { bad: 'afraid from dogs', good: 'afraid of dogs', why: 'Afraid of.' },
            { bad: 'interested on art', good: 'interested in art', why: 'Interested in.' },
            { bad: 'discuss about the problem', good: 'discuss the problem', why: 'Discuss — без предлога.' },
            { bad: 'listen music', good: 'listen to music', why: 'Listen to.' }
        ],
        ex: [
            { t: 'choice', r: 'adj', q: "I'm afraid ___ spiders.", opts: ['of', 'from', 'at'], a: 0, hint: 'Afraid …', why: 'Afraid of.' },
            { t: 'choice', r: 'adj', q: 'She is very good ___ maths.', opts: ['at', 'in', 'on'], a: 0, hint: 'Good …', why: 'Good at.' },
            { t: 'choice', r: 'verb', q: "I'm listening ___ music.", opts: ['to', 'at', 'for'], a: 0, hint: 'Listen …', why: 'Listen to.' },
            { t: 'choice', r: 'verb', q: "We're waiting ___ the bus.", opts: ['for', 'to', 'on'], a: 0, hint: 'Wait …', why: 'Wait for.' },
            { t: 'error', r: 'adj', q: 'He is interested on football.', a: [3], fix: 'in', hint: 'Interested …', why: 'Interested in football.' },
            { t: 'error', r: 'none', q: 'Can you call to me later?', a: [3], fix: '(лишнее слово — убрать to)', hint: 'Call — без предлога.', why: 'Can you call me later?' },
            { t: 'error', r: 'none', q: "Let's discuss about the plan.", a: [2], fix: '(лишнее слово — убрать about)', hint: 'Discuss — без предлога.', why: "Let's discuss the plan." },
            { t: 'choice', r: 'ing', q: "I'm tired ___ waiting. Let's go.", opts: ['of', 'from', 'with'], a: 0, hint: 'Tired …', why: 'Tired of waiting.' },
            { t: 'gap', r: 'ing', q: 'She is good at ___ (cook).', a: ['cooking'], hint: 'После предлога — -ing.', why: 'Good at cooking.' },
            { t: 'gap', r: 'verb', q: 'I\'m not sure. It depends ___ the weather.', a: ['on'], hint: 'Depend …', why: 'Depends on.' },
            { t: 'choice', r: 'about', q: 'I often think ___ my childhood.', opts: ['about', 'on', 'for'], a: 0, hint: 'Думать о.', why: 'Think about.' },
            { t: 'choice', r: 'adj', q: 'Our house is very different ___ yours.', opts: ['from', 'of', 'at'], a: 0, hint: 'Different …', why: 'Different from.' },
            { t: 'translate', r: 'adj', ru: 'Я горжусь тобой.', a: ["I'm proud of you", 'I am proud of you'], hint: 'Proud of.', why: "I'm proud of you." },
            { t: 'order', r: 'verb', ru: 'На что ты смотришь?', a: 'What are you looking at?', hint: 'Предлог — в конце.', why: 'What are you looking at?' },
            { t: 'listen', r: 'adj', a: 'She is married to a doctor.', hint: 'Married to.', why: 'Married to.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'phrasal-verbs', level: 'B1',
        title: 'Фразовые глаголы',
        sub: 'Get up, turn on, look for',
        intro: 'Фразовый глагол = глагол + маленькое слово (up, on, off, out, down…). Вместе они дают новое значение: get — получать, а <b>get up</b> — вставать; look — смотреть, а <b>look for</b> — искать. Главная грамматика: с <b>it / them</b> частица идёт после местоимения — turn <b>it</b> off.',
        sections: [
            { r: 'what', h: 'Что это такое', sum: 'Глагол + частица (up, down, on, off, out, back…) = новое значение: get up — вставать, give up — бросить.',
              html: `<p>get → <b>get up</b> (вставать) · give → <b>give up</b> (бросить, сдаться) · find → <b>find out</b> (выяснить)</p>
                <p>Иногда смысл понятен (sit down, come back), иногда нет — тогда учим как новое слово.</p>` },
            { r: 'intrans', h: 'Без дополнения', sum: 'Get up, wake up, sit down, stand up, go out, come back, hurry up — без дополнения.',
              html: `<p>I <b>get up</b> at seven. <b>Sit down</b>, please. We <b>went out</b> last night. (сходили куда-то) She'll <b>come back</b> soon. <b>Hurry up</b>!</p>` },
            { r: 'trans', h: 'С дополнением', sum: 'Turn on / off, put on, take off, pick up, give up, find out, throw away + что-то.',
              html: `<p><b>turn on / off</b> the TV · <b>put on</b> a coat · <b>take off</b> your shoes · <b>pick up</b> (подобрать, заехать за) · <b>give up</b> smoking · <b>find out</b> the truth · <b>throw away</b> rubbish</p>
                <p>С существительным порядок свободный: turn on the light = turn the light on.</p>` },
            { r: 'it', h: 'Turn it off, а не turn off it', sum: 'С it / them / me частица ПОСЛЕ местоимения: turn it off, put them on, pick me up.',
              html: `<p>Turn <b>it</b> off. Put <b>them</b> on. Can you pick <b>me</b> up?<br><s>Turn off it.</s> <s>Throw away them.</s></p>` },
            { r: 'look', h: 'Семья look', sum: 'Look for — искать, look after — присматривать, look up — посмотреть (в словаре), look forward to — ждать с нетерпением.',
              html: `<p><b>look for</b> my keys (искать) · <b>look after</b> a cat (присматривать) · <b>look up</b> a word (найти в словаре) · <b>look forward to</b> the holiday (ждать с нетерпением)</p>` }
        ],
        examples: [
            { en: 'I woke up early and went for a run.', ru: 'Я рано проснулся и пошёл на пробежку.' },
            { en: "Don't forget to turn off the lights.", ru: 'Не забудь выключить свет.' },
            { en: 'Can you look after the kids tonight?', ru: 'Ты можешь присмотреть за детьми вечером?' },
            { en: "These shoes are too small. I'll take them back.", ru: 'Эти туфли малы. Я их верну.' },
            { en: "Don't give up! You can do it.", ru: 'Не сдавайся! У тебя получится.' }
        ],
        mistakes: [
            { bad: 'Turn off it.', good: 'Turn it off.', why: 'С it — частица после.' },
            { bad: 'I look after my keys.', good: 'I look for my keys.', why: 'Искать — look for.' },
            { bad: 'Put off your coat.', good: 'Take off your coat.', why: 'Снять — take off.' },
            { bad: 'Wake me at seven up.', good: 'Wake me up at seven.', why: 'Частица сразу после местоимения.' }
        ],
        ex: [
            { t: 'choice', r: 'intrans', q: 'What time do you usually ___ in the morning?', opts: ['get up', 'get on', 'get off'], a: 0, hint: 'Вставать.', why: 'Get up.' },
            { t: 'choice', r: 'trans', q: "It's cold outside. ___ your coat.", opts: ['Put on', 'Put off', 'Put up'], a: 0, hint: 'Надеть.', why: 'Put on your coat.' },
            { t: 'choice', r: 'trans', q: 'Can you ___ the TV? I want to watch the news.', opts: ['turn on', 'turn off', 'turn down'], a: 0, hint: 'Включить.', why: 'Turn on the TV.' },
            { t: 'error', r: 'it', q: 'I found my old letters and threw away them.', a: [7, 8], fix: 'them away', hint: 'Местоимение — перед частицей.', why: 'Threw them away.' },
            { t: 'choice', r: 'look', q: "I'm ___ my keys. Have you seen them?", opts: ['looking for', 'looking after', 'looking at'], a: 0, hint: 'Искать.', why: 'Looking for.' },
            { t: 'choice', r: 'look', q: 'Who will ___ your cat while you are on holiday?', opts: ['look after', 'look for', 'look up'], a: 0, hint: 'Присматривать.', why: 'Look after.' },
            { t: 'choice', r: 'trans', q: 'He ___ smoking last year and feels much better.', opts: ['gave up', 'gave in', 'gave out'], a: 0, hint: 'Бросить.', why: 'Gave up smoking.' },
            { t: 'error', r: 'it', q: 'Your shoes are dirty. Take off them, please.', a: [5, 6], fix: 'them off', hint: 'С them — частица после.', why: 'Take them off.' },
            { t: 'gap', r: 'intrans', q: 'Please sit ___. The doctor will see you soon.', a: ['down'], hint: 'Садиться.', why: 'Sit down.' },
            { t: 'gap', r: 'trans', q: 'Could you pick me ___ from the station?', a: ['up'], hint: 'Заехать за.', why: 'Pick me up.' },
            { t: 'choice', r: 'intrans', q: 'We ___ for dinner last night. We went to an Italian restaurant.', opts: ['went out', 'went off', 'went on'], a: 0, hint: 'Сходить куда-то.', why: 'Went out.' },
            { t: 'transform', r: 'it', task: 'Замените существительное на it', q: 'Turn off the light.', a: ['Turn it off.'], hint: 'Turn + it + off.', why: 'Turn it off.' },
            { t: 'translate', r: 'trans', ru: 'Я хочу выяснить правду.', a: ['I want to find out the truth', 'I want to find the truth out'], hint: 'Find out.', why: 'I want to find out the truth.' },
            { t: 'order', r: 'look', ru: 'Посмотри это слово в словаре.', a: 'Look up this word in the dictionary.', hint: 'Look up…', why: 'Look up this word in the dictionary.' },
            { t: 'listen', r: 'intrans', a: 'Hurry up! We need to leave now.', hint: 'Hurry up.', why: 'Hurry up.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'conjunctions', level: 'A2',
        title: 'And, but, or, so, because, when',
        sub: 'Связываем предложения',
        intro: 'Союзы склеивают простые предложения в одно: <b>and</b> (и), <b>but</b> (но), <b>or</b> (или), <b>so</b> (поэтому), <b>because</b> (потому что), <b>when / before / after / until</b> (время). Главная ловушка: после when, before, as soon as о будущем говорят в <b>Present Simple</b>, без will.',
        sections: [
            { r: 'basic', h: 'And, but, or', sum: 'And — и (добавляем), but — но (противопоставляем), or — или (выбор).',
              html: `<p>I like tea <b>and</b> coffee. I like tea, <b>but</b> my wife prefers coffee.<br>Would you like tea <b>or</b> coffee?</p>` },
            { r: 'so-because', h: 'So и because', sum: 'So — поэтому (результат), because — потому что (причина). Because of + существительное.',
              html: `<p>It was raining, <b>so</b> we stayed at home. (результат)<br>We stayed at home <b>because</b> it was raining. (причина)</p>
                <p><b>because of</b> + существительное: We were late <b>because of</b> the traffic.</p>` },
            { r: 'time', h: 'When, before, after, while, until', sum: 'When (когда), before (до того как), after (после того как), while (пока, в то время как), until (до тех пор пока).',
              html: `<p>Wash your hands <b>before</b> you eat. Call me <b>after</b> the meeting ends.<br>I hurt my leg <b>while</b> I was running. Wait here <b>until</b> I come back.</p>` },
            { r: 'future', h: 'Будущее после when — без will', sum: 'After when, before, after, until, as soon as о будущем — Present Simple: When I get home, I\'ll call you.',
              html: `<p><b>When</b> I <b>get</b> home, I'll call you. (<s>when I will get</s>)<br>I'll text you <b>as soon as</b> I <b>finish</b>. Wait <b>until</b> the rain <b>stops</b>.</p>` },
            { r: 'although', h: 'Although — хотя', sum: 'Although (хотя) — как but, но в начале части: Although it was cold, we went out.',
              html: `<p><b>Although</b> it was cold, we went swimming. = It was cold, <b>but</b> we went swimming.</p>
                <p>Не ставьте but вместе с although: <s>Although it was cold, but…</s></p>` }
        ],
        examples: [
            { en: "I was tired, so I went to bed early.", ru: 'Я устал, поэтому рано лёг спать.' },
            { en: "She's happy because she passed the exam.", ru: 'Она рада, потому что сдала экзамен.' },
            { en: "I'll call you when I arrive.", ru: 'Я позвоню, когда приеду.' },
            { en: 'Do you want to walk or take a taxi?', ru: 'Пойдём пешком или возьмём такси?' },
            { en: 'Although he was ill, he went to work.', ru: 'Хотя он болел, он пошёл на работу.' }
        ],
        mistakes: [
            { bad: 'When I will get home, I will call.', good: 'When I get home, I will call.', why: 'После when — без will.' },
            { bad: 'because the rain', good: 'because of the rain', why: 'Перед существительным — because of.' },
            { bad: 'Although it was late, but we stayed.', good: 'Although it was late, we stayed.', why: 'Although и but вместе не ставят.' },
            { bad: 'I was hungry, because I ate.', good: 'I was hungry, so I ate.', why: 'Результат — so.' }
        ],
        ex: [
            { t: 'choice', r: 'basic', q: 'I like tea, ___ my wife prefers coffee.', opts: ['but', 'and', 'so'], a: 0, hint: 'Противопоставление.', why: 'But.' },
            { t: 'choice', r: 'so-because', q: 'It was raining, ___ we stayed at home.', opts: ['so', 'because', 'but'], a: 0, hint: 'Результат.', why: 'So we stayed at home.' },
            { t: 'choice', r: 'so-because', q: 'We stayed at home ___ it was raining.', opts: ['because', 'so', 'or'], a: 0, hint: 'Причина.', why: 'Because it was raining.' },
            { t: 'choice', r: 'basic', q: 'Would you like tea ___ coffee?', opts: ['or', 'and', 'but'], a: 0, hint: 'Выбор.', why: 'Tea or coffee.' },
            { t: 'error', r: 'future', q: 'I will call you when I will get home.', a: [6], fix: '(лишнее слово — убрать will)', hint: 'После when о будущем…', why: 'When I get home.' },
            { t: 'error', r: 'so-because', q: 'We were late because the traffic.', a: [3], fix: 'because of', hint: 'Дальше существительное.', why: 'Because of the traffic.' },
            { t: 'choice', r: 'time', q: 'Always wash your hands ___ you eat.', opts: ['before', 'until', 'while'], a: 0, hint: 'До того как.', why: 'Before you eat.' },
            { t: 'choice', r: 'time', q: 'Wait here ___ I come back.', opts: ['until', 'while', 'during'], a: 0, hint: 'До тех пор пока.', why: 'Until I come back.' },
            { t: 'choice', r: 'although', q: '___ it was cold, we went swimming.', opts: ['Although', 'Because', 'So'], a: 0, hint: 'Хотя.', why: 'Although it was cold…' },
            { t: 'gap', r: 'future', q: "As soon as I ___ (finish), I'll text you.", a: ['finish'], hint: 'Без will.', why: 'As soon as I finish.' },
            { t: 'gap', r: 'time', q: 'I hurt my leg ___ I was playing football.', a: ['while', 'when'], hint: 'В то время как.', why: 'While I was playing.' },
            { t: 'transform', r: 'so-because', task: 'Перепишите с so', q: 'I stayed in bed because I was ill.', a: ['I was ill, so I stayed in bed.'], hint: 'Причина, so + результат.', why: 'I was ill, so I stayed in bed.' },
            { t: 'translate', r: 'time', ru: 'Когда я был ребёнком, я жил в деревне.', a: ['When I was a child, I lived in a village', 'I lived in a village when I was a child'], hint: 'When I was a child…', why: 'When I was a child, I lived in a village.' },
            { t: 'order', r: 'future', ru: 'Позвони мне, когда приедешь.', a: 'Call me when you arrive.', hint: 'When + Present Simple.', why: 'Call me when you arrive.' },
            { t: 'listen', r: 'basic', a: 'I was tired, but I finished the work.', hint: 'But.', why: 'But.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'if-real', level: 'A2',
        title: 'If: реальное условие',
        sub: 'If it rains, I\'ll stay at home',
        intro: 'Реальное условие — то, что вполне может случиться: «Если завтра будет дождь, я останусь дома». Схема: <b>If + Present Simple, will + глагол</b>. Как и после when, в части с if will не ставят, даже если речь о будущем.',
        sections: [
            { r: 'form', h: 'If + present, will', sum: 'If + Present Simple, will + глагол: If it rains, I\'ll stay at home. Части можно менять местами.',
              html: `<p><b>If</b> it <b>rains</b> tomorrow, I'<b>ll stay</b> at home.<br>I'<b>ll stay</b> at home <b>if</b> it <b>rains</b>. (без запятой, если if во второй части)</p>` },
            { r: 'no-will', h: 'Без will после if', sum: 'В части с if — Present Simple, не will: If I see him (не if I will see).',
              html: `<p>If I <b>see</b> Tom, I'll tell him. <s>If I will see Tom…</s><br>If you <b>don't hurry</b>, you'll miss the bus.</p>` },
            { r: 'zero', h: 'Всегда так: if + present, present', sum: 'Общие истины и правила — present в обеих частях: If you heat ice, it melts.',
              html: `<p>If you <b>heat</b> ice, it <b>melts</b>. If I <b>drink</b> coffee at night, I <b>can't</b> sleep.</p>` },
            { r: 'unless', h: 'Unless = if not', sum: 'Unless — если не: Unless you study, you won\'t pass (= If you don\'t study…).',
              html: `<p><b>Unless</b> you study, you won't pass. = <b>If</b> you <b>don't</b> study, you won't pass.</p>
                <p>Unless уже содержит отрицание: <s>Unless you don't…</s></p>` },
            { r: 'other', h: 'Can, might, повелительное', sum: 'Во второй части не только will: If you need help, call me. If it\'s sunny, we can / might go out.',
              html: `<p>If you need help, <b>call</b> me. If you're tired, we <b>can</b> stop. If it's sunny, we <b>might</b> go to the beach.</p>` }
        ],
        examples: [
            { en: "If you're cold, I'll close the window.", ru: 'Если тебе холодно, я закрою окно.' },
            { en: "We'll be late if we don't leave now.", ru: 'Мы опоздаем, если не выйдем сейчас.' },
            { en: 'If you mix red and blue, you get purple.', ru: 'Если смешать красный и синий, получится фиолетовый.' },
            { en: 'If you see Anna, say hello from me.', ru: 'Если увидишь Анну, передай от меня привет.' },
            { en: "I won't go unless you come with me.", ru: 'Я не пойду, если ты не пойдёшь со мной.' }
        ],
        mistakes: [
            { bad: 'If it will rain, we will stay.', good: 'If it rains, we will stay.', why: 'После if — без will.' },
            { bad: "Unless you don't hurry…", good: 'Unless you hurry…', why: 'Unless = if not.' },
            { bad: 'If you will need help, call me.', good: 'If you need help, call me.', why: 'После if — Present Simple.' },
            { bad: 'If I see him, I tell him tomorrow.', good: "If I see him, I'll tell him tomorrow.", why: 'Будущее — will во второй части.' }
        ],
        ex: [
            { t: 'choice', r: 'form', q: 'If it rains tomorrow, we ___ at home.', opts: ['will stay', 'stay', 'would stay'], a: 0, hint: 'Будущее — will во второй части.', why: 'We will stay at home.' },
            { t: 'choice', r: 'no-will', q: "If you ___ hard, you'll pass the exam.", opts: ['study', 'will study', 'studied'], a: 0, hint: 'После if — Present Simple.', why: 'If you study hard.' },
            { t: 'error', r: 'no-will', q: 'If I will see Tom, I will tell him.', a: [2], fix: '(лишнее слово — убрать will)', hint: 'После if — без will.', why: 'If I see Tom, I will tell him.' },
            { t: 'choice', r: 'zero', q: 'If you heat ice, it ___.', opts: ['melts', 'melted', 'melting'], a: 0, hint: 'Общая истина.', why: 'It melts.' },
            { t: 'choice', r: 'unless', q: "You won't pass ___ you study.", opts: ['unless', 'if', 'when'], a: 0, hint: 'Если не.', why: 'Unless you study.' },
            { t: 'gap', r: 'form', q: "If she ___ (call), I'll tell you.", a: ['calls'], hint: 'She + Present Simple.', why: 'If she calls.' },
            { t: 'gap', r: 'form', q: "If we don't hurry, we ___ (miss) the train.", a: ['will miss', "'ll miss"], hint: 'Will + глагол.', why: 'We will miss the train.' },
            { t: 'choice', r: 'other', q: 'If you need help, ___ me.', opts: ['call', 'will call', 'called'], a: 0, hint: 'Просьба — повелительное.', why: 'Call me.' },
            { t: 'error', r: 'unless', q: "Unless you don't hurry, you'll be late.", a: [2], fix: "(лишнее слово — убрать don't)", hint: 'Unless уже значит «если не».', why: "Unless you hurry, you'll be late." },
            { t: 'choice', r: 'no-will', q: 'What will you do if you ___ the job?', opts: ["don't get", "won't get", "didn't get"], a: 0, hint: 'После if — Present Simple.', why: "If you don't get the job." },
            { t: 'transform', r: 'unless', task: 'Перепишите с unless', q: "If you don't leave now, you'll miss the bus.", a: ["Unless you leave now, you'll miss the bus.", 'Unless you leave now, you will miss the bus.'], hint: "If you don't → unless you.", why: "Unless you leave now, you'll miss the bus." },
            { t: 'translate', r: 'form', ru: 'Если будет солнечно, мы пойдём на пляж.', a: ["If it's sunny, we'll go to the beach", 'If it is sunny, we will go to the beach', "We'll go to the beach if it's sunny"], hint: "If it's sunny, we'll…", why: "If it's sunny, we'll go to the beach." },
            { t: 'order', r: 'form', ru: 'Я уйду, если ты опоздаешь.', a: 'I will leave if you are late.', hint: 'I will leave if…', why: 'I will leave if you are late.' },
            { t: 'listen', r: 'form', a: "If I see her, I'll give her your message.", hint: "If I see… I'll give…", why: "If I see her, I'll give…" }
        ]
    });

    // =====================================================================
    T.push({
        id: 'if-unreal', level: 'B1',
        title: 'If: нереальное условие (If I had…)',
        sub: 'Если бы… то бы…',
        intro: 'Нереальное условие — воображаемая ситуация, которой сейчас нет или которая маловероятна: «Если бы у меня было больше денег, я бы купил машину». Схема: <b>If + Past Simple, would + глагол</b>. Прошедшее время здесь не про прошлое, а про «нереальность».',
        sections: [
            { r: 'form', h: 'If + past, would', sum: 'If + Past Simple, would (\'d) + глагол: If I had more money, I would buy a car.',
              html: `<p><b>If</b> I <b>had</b> more money, I <b>would buy</b> a car. (но денег нет)<br>I'<b>d call</b> him <b>if</b> I <b>knew</b> his number. (но я не знаю)</p>
                <p>Вместо would можно could (мог бы) или might.</p>` },
            { r: 'meaning', h: 'Что это значит', sum: 'Речь о настоящем или будущем, но воображаемом: If I won the lottery… (вряд ли выиграю).',
              html: `<p>If I <b>won</b> the lottery, I'd travel the world. (это фантазия)<br>What <b>would</b> you do if you <b>found</b> a wallet in the street?</p>` },
            { r: 'were', h: 'If I were you', sum: 'С be часто were для всех лиц: If I were you (на твоём месте), If he were here.',
              html: `<p><b>If I were you</b>, I'd take the job. (совет)<br>If it <b>were</b> warmer, we'd go outside. В разговоре можно и was: if I <b>was</b> taller…</p>` },
            { r: 'would-not', h: 'Would не в части с if', sum: 'Would — только в части с результатом, не после if: If I had time (не if I would have).',
              html: `<p>If I <b>had</b> time, I <b>would</b> help you. <s>If I would have time…</s></p>` },
            { r: 'compare', h: 'Реальное или нереальное', sum: 'Вероятно — if + present, will. Воображаемо — if + past, would.',
              html: `<p>If it <b>is</b> sunny tomorrow, we'<b>ll go</b> to the beach. (вполне возможно)<br>If we <b>had</b> a garden, we'<b>d get</b> a dog. (сада нет)</p>` }
        ],
        examples: [
            { en: "If I had more free time, I'd learn to play the guitar.", ru: 'Если бы у меня было больше времени, я бы научился играть на гитаре.' },
            { en: "If I were you, I wouldn't buy that phone.", ru: 'На твоём месте я бы не покупал этот телефон.' },
            { en: 'What would you do if you lost your passport?', ru: 'Что бы ты сделал, если бы потерял паспорт?' },
            { en: 'We could go out if it stopped raining.', ru: 'Мы могли бы выйти, если бы перестал дождь.' },
            { en: "If he knew the answer, he'd tell us.", ru: 'Если бы он знал ответ, он бы нам сказал.' }
        ],
        mistakes: [
            { bad: 'If I would have money…', good: 'If I had money…', why: 'После if — Past Simple, не would.' },
            { bad: 'If I won, I will buy a house.', good: 'If I won, I would buy a house.', why: 'Нереальное — would.' },
            { bad: 'If I am you, I would go.', good: 'If I were you, I would go.', why: 'Устойчиво: if I were you.' },
            { bad: 'If I had a car, I drive you.', good: 'If I had a car, I would drive you.', why: 'Нужно would.' }
        ],
        ex: [
            { t: 'choice', r: 'form', q: 'If I had more money, I ___ a new car.', opts: ['would buy', 'will buy', 'bought'], a: 0, hint: 'Вторая часть — would.', why: 'I would buy a new car.' },
            { t: 'choice', r: 'form', q: 'If I ___ his number, I would call him.', opts: ['knew', 'know', 'would know'], a: 0, hint: 'После if — Past Simple.', why: 'If I knew his number.' },
            { t: 'choice', r: 'were', q: 'If I ___ you, I would take the job.', opts: ['were', 'am', 'would be'], a: 0, hint: 'На твоём месте.', why: 'If I were you.' },
            { t: 'error', r: 'would-not', q: 'If I would have time, I would help you.', a: [2, 3], fix: 'had', hint: 'После if — Past Simple.', why: 'If I had time, I would help you.' },
            { t: 'choice', r: 'compare', q: "The forecast is good. If it ___ sunny tomorrow, we'll go to the beach.", opts: ['is', 'were', 'would be'], a: 0, hint: 'Реально — present + will.', why: 'If it is sunny, we\'ll go.' },
            { t: 'choice', r: 'compare', q: "We live in a small flat. If we ___ a garden, we'd get a dog.", opts: ['had', 'have', 'will have'], a: 0, hint: 'Сада нет — нереально.', why: 'If we had a garden.' },
            { t: 'gap', r: 'form', q: 'If she lived nearer, I ___ (visit) her more often.', a: ['would visit', "'d visit"], hint: 'Would + глагол.', why: 'I would visit her.' },
            { t: 'gap', r: 'were', q: "If I ___ (be) taller, I'd play basketball.", a: ['were', 'was'], hint: 'Be → were.', why: 'If I were taller.' },
            { t: 'error', r: 'form', q: 'If I won the lottery, I will travel the world.', a: [6], fix: 'would', hint: 'Нереальное условие.', why: 'I would travel the world.' },
            { t: 'choice', r: 'meaning', q: 'What would you do if you ___ a million dollars?', opts: ['found', 'find', 'will find'], a: 0, hint: 'Фантазия — Past Simple.', why: 'If you found…' },
            { t: 'transform', r: 'form', task: 'Перепишите как нереальное условие', q: "I don't have a car, so I can't drive you.", a: ['If I had a car, I could drive you.', 'If I had a car, I would drive you.'], hint: 'If I had…, I could…', why: 'If I had a car, I could drive you.' },
            { t: 'translate', r: 'were', ru: 'На твоём месте я бы пошёл к врачу.', a: ['If I were you, I would go to the doctor', "If I were you, I'd go to the doctor", 'If I were you, I would see a doctor', "If I were you, I'd see a doctor", 'If I was you, I would go to the doctor'], hint: 'If I were you…', why: "If I were you, I'd go to the doctor." },
            { t: 'order', r: 'form', ru: 'Я бы помог, если бы мог.', a: 'I would help if I could.', hint: 'I would help if…', why: 'I would help if I could.' },
            { t: 'listen', r: 'were', a: 'If I were rich, I would buy a house by the sea.', hint: 'If I were… I would…', why: 'If I were rich.' }
        ]
    });

    // =====================================================================
    T.push({
        id: 'relative', level: 'B1',
        title: 'Who, which, that; the people we met',
        sub: 'Который, которая, которые',
        intro: 'Русское «который» в английском — <b>who</b> (о людях), <b>which</b> (о предметах) или универсальное <b>that</b>. Если «который» — не тот, кто действует, а тот, над кем действуют (the film <i>that we watched</i>), его можно вообще опустить: the film we watched.',
        sections: [
            { r: 'who', h: 'Who — о людях', sum: 'Who — который (человек): The woman who lives next door is a doctor.',
              html: `<p>The woman <b>who</b> lives next door is a doctor.<br>A dentist is a person <b>who</b> looks after your teeth.</p>` },
            { r: 'which', h: 'Which — о предметах', sum: 'Which — который (предмет, животное): The book which changed my life.',
              html: `<p>This is the book <b>which</b> changed my life. Where are the keys <b>which</b> were on the table?</p>
                <p>Не путать: <s>the man which</s> → the man <b>who</b>.</p>` },
            { r: 'that', h: 'That — универсальное', sum: 'That можно вместо who и which, особенно в разговоре: the bus that goes to the centre.',
              html: `<p>Is this the bus <b>that</b> goes to the centre? The people <b>that</b> work here are friendly.</p>` },
            { r: 'omit', h: 'The people we met', sum: 'Если после «который» идёт новое подлежащее (we, I, you…), who / which / that можно опустить: the film we watched.',
              html: `<p>The film <b>(that)</b> we watched was boring. The people <b>(who)</b> we met were friendly.</p>
                <p>«Который» уже заменяет дополнение, второе не нужно: <s>The film that we watched it…</s></p>
                <p>Но нельзя опустить, если «который» — сам действует: The man <b>who</b> called you. (не the man called you)</p>` },
            { r: 'where', h: 'Where и whose', sum: 'Where — где (место): the hotel where we stayed. Whose — чей: a man whose dog…',
              html: `<p>This is the hotel <b>where</b> we stayed. The town <b>where</b> I was born.<br>I know a man <b>whose</b> dog can open doors. (чья собака)</p>` }
        ],
        examples: [
            { en: 'I have a friend who lives in Canada.', ru: 'У меня есть друг, который живёт в Канаде.' },
            { en: 'The phone which I bought last week has stopped working.', ru: 'Телефон, который я купил на прошлой неделе, перестал работать.' },
            { en: 'Is this the song you were talking about?', ru: 'Это та песня, о которой ты говорил?' },
            { en: 'That\'s the café where we first met.', ru: 'Это кафе, где мы впервые встретились.' },
            { en: 'She is the girl whose brother is a pilot.', ru: 'Это та девушка, чей брат — пилот.' }
        ],
        mistakes: [
            { bad: 'the man which I met', good: 'the man who I met', why: 'О людях — who (или that).' },
            { bad: 'The book that I read it was good.', good: 'The book that I read was good.', why: 'Второе дополнение не нужно.' },
            { bad: 'the hotel which we stayed', good: 'the hotel where we stayed', why: 'Место — where (или which we stayed at).' },
            { bad: 'The man helped me was kind.', good: 'The man who helped me was kind.', why: 'Who здесь опускать нельзя.' }
        ],
        ex: [
            { t: 'choice', r: 'who', q: 'The woman ___ lives next door is a doctor.', opts: ['who', 'which', 'where'], a: 0, hint: 'О человеке.', why: 'The woman who lives…' },
            { t: 'choice', r: 'which', q: 'This is the book ___ changed my life.', opts: ['which', 'who', 'where'], a: 0, hint: 'О предмете.', why: 'The book which changed…' },
            { t: 'choice', r: 'where', q: 'This is the hotel ___ we stayed last year.', opts: ['where', 'which', 'who'], a: 0, hint: 'Место.', why: 'The hotel where we stayed.' },
            { t: 'error', r: 'which', q: 'The man which I met yesterday was very friendly.', a: [2], fix: 'who / that', hint: 'О человеке.', why: 'The man who I met…' },
            { t: 'error', r: 'omit', q: 'The film that we watched it was boring.', a: [5], fix: '(лишнее слово — убрать it)', hint: '«Который» уже заменяет дополнение.', why: 'The film that we watched was boring.' },
            { t: 'choice', r: 'that', q: 'Is this the bus ___ goes to the centre?', opts: ['that', 'who', 'where'], a: 0, hint: 'Универсальное.', why: 'The bus that goes…' },
            { t: 'choice', r: 'where', q: 'I know a man ___ dog can open doors.', opts: ['whose', 'who', 'which'], a: 0, hint: 'Чья собака.', why: 'A man whose dog…' },
            { t: 'gap', r: 'who', q: 'A dentist is a person ___ looks after your teeth.', a: ['who', 'that'], hint: 'О человеке.', why: 'A person who…' },
            { t: 'gap', r: 'which', q: 'Where are the keys ___ were on the table?', a: ['which', 'that'], hint: 'О предметах.', why: 'The keys which…' },
            { t: 'choice', r: 'omit', q: 'The cake ___ was delicious.', opts: ['you made', 'you made it', 'which you made it'], a: 0, hint: 'Which можно опустить, лишнего it не нужно.', why: 'The cake you made was delicious.' },
            { t: 'transform', r: 'who', task: 'Соедините в одно предложение с who', q: 'I have a friend. She speaks five languages.', a: ['I have a friend who speaks five languages.', 'I have a friend that speaks five languages.'], hint: 'She → who.', why: 'I have a friend who speaks five languages.' },
            { t: 'transform', r: 'omit', task: 'Уберите which', q: 'The book which I bought is very good.', a: ['The book I bought is very good.'], hint: 'После which идёт I — можно убрать.', why: 'The book I bought is very good.' },
            { t: 'translate', r: 'who', ru: 'Это человек, который мне помог.', a: ['This is the man who helped me', 'This is the person who helped me', 'This is the man that helped me', 'This is the person that helped me', "That's the man who helped me"], hint: 'The man who…', why: 'This is the man who helped me.' },
            { t: 'order', r: 'omit', ru: 'Люди, которых мы встретили, были дружелюбными.', a: 'The people we met were friendly.', hint: 'Who можно опустить.', why: 'The people we met were friendly.' },
            { t: 'listen', r: 'where', a: 'The restaurant where we had dinner was very expensive.', hint: 'Where…', why: 'The restaurant where…' }
        ]
    });

    window.GRAMMAR_TOPICS = T;

    // Главы и полный список тем (порядок изучения). Темы без содержимого в T показываются как «скоро».
    // Формат: [id, название, уровень]
    const C = (n, title, topics) => ({ n, title, topics: topics.map(([id, title, level]) => ({ id, title, level })) });
    window.GRAMMAR_CHAPTERS = [
        C(1, 'Настоящее время', [
            ['be', 'Глагол to be: am / is / are', 'A1'],
            ['present-continuous', 'Present Continuous: I am doing', 'A1'],
            ['present-simple', 'Present Simple', 'A1'],
            ['simple-vs-continuous', 'Present Simple или Continuous', 'A1'],
            ['have-got', 'Have и have got', 'A1']
        ]),
        C(2, 'Прошедшее время', [
            ['was-were', 'Was / were', 'A1'],
            ['past-simple', 'Past Simple', 'A2'],
            ['past-continuous', 'Past Continuous и Past Simple', 'A2'],
            ['used-to', 'Used to', 'A2']
        ]),
        C(3, 'Present Perfect', [
            ['present-perfect', 'Present Perfect', 'A2'],
            ['pp-how-long', 'How long, for, since, ago', 'A2'],
            ['pp-vs-past', 'Present Perfect или Past Simple', 'A2']
        ]),
        C(4, 'Будущее время', [
            ['future-plans', 'Планы: Present Continuous и going to', 'A2'],
            ['will', 'Will и shall', 'A2'],
            ['might', 'Might и may', 'A2']
        ]),
        C(5, 'Модальные глаголы и просьбы', [
            ['can-could', 'Can и could', 'A1'],
            ['must-have-to', 'Must, have to, don\'t need to', 'A2'],
            ['should', 'Should', 'A2'],
            ['requests', 'Would like, повелительное наклонение, Let\'s', 'A1']
        ]),
        C(6, 'Пассив', [
            ['passive-simple', 'Пассив: is done / was done', 'A2'],
            ['passive-other', 'Пассив: is being done / has been done', 'B1']
        ]),
        C(7, 'Вспомогательные глаголы и вопросы', [
            ['aux-verbs', 'Be, have, do как вспомогательные', 'A2'],
            ['short-answers', 'Краткие ответы и переспросы: I am / Are you?', 'A2'],
            ['so-neither', 'Too / either, so am I / neither do I', 'A2'],
            ['questions', 'Вопросы и отрицания: порядок слов', 'A1'],
            ['subject-questions', 'Who saw you? Who did you see? Предлог в конце вопроса', 'A2'],
            ['wh-words', 'What, which, how; How long does it take…?', 'A2'],
            ['indirect-questions', 'Косвенные вопросы: Do you know where…?', 'B1']
        ]),
        C(8, 'There и it', [
            ['there-is', 'There is / are / was / will be', 'A1'],
            ['it', 'Безличное it', 'A2']
        ]),
        C(9, 'Косвенная речь, -ing и to', [
            ['reported-speech', 'Косвенная речь: said и told', 'B1'],
            ['ing-or-to', 'To do или -ing после глаголов', 'A2'],
            ['want-you-to', 'I want you to…; to для цели', 'A2']
        ]),
        C(10, 'Частые глаголы', [
            ['go', 'Go to / on / for / -ing', 'A2'],
            ['get', 'Get', 'A2'],
            ['do-make', 'Do или make', 'A2'],
            ['have-action', 'Have как действие: have breakfast, have a shower', 'A2']
        ]),
        C(11, 'Местоимения и притяжательность', [
            ['pronouns', 'I / me / my / mine', 'A1'],
            ['myself', 'Myself, yourself, themselves', 'A2'],
            ['possessive-s', '\'s и whose', 'A1']
        ]),
        C(12, 'Существительные и артикли', [
            ['plural', 'Единственное и множественное число', 'A1'],
            ['countable', 'Исчисляемые и неисчисляемые', 'A1'],
            ['articles', 'Артикли a / an / the', 'A1'],
            ['the-or-zero', 'The или без артикля: go home, I like music, названия мест', 'A2']
        ]),
        C(13, 'Указатели и количество', [
            ['this-that', 'This / that / these / those, one / ones', 'A1'],
            ['some-any', 'Some, any, no, none', 'A1'],
            ['somebody', 'Somebody, anything, nobody, nowhere', 'A2'],
            ['every-all', 'Every, all, most, both, either, neither', 'A2'],
            ['much-many', 'A lot, much, many, (a) little, (a) few', 'A1']
        ]),
        C(14, 'Прилагательные, наречия, сравнение', [
            ['adj-adv', 'Прилагательные и наречия: quick / quickly', 'A2'],
            ['comparative', 'Сравнительная степень и as … as', 'A2'],
            ['superlative', 'Превосходная степень', 'A2'],
            ['enough-too', 'Enough и too', 'A2']
        ]),
        C(15, 'Порядок слов', [
            ['word-order', 'Порядок слов и место наречий', 'A2'],
            ['still-yet', 'Still, yet, already', 'A2']
        ]),
        C(16, 'Предлоги времени и места', [
            ['prep-time', 'Предлоги времени: at / on / in, since, for, during', 'A1'],
            ['prep-place', 'Предлоги места: in / at / on, to', 'A1'],
            ['prep-position', 'Under, behind, opposite; up, over, through', 'A2']
        ]),
        C(17, 'Предлоги после слов и фразовые глаголы', [
            ['dependent-prep', 'Afraid of, good at, listen to', 'A2'],
            ['phrasal-verbs', 'Фразовые глаголы', 'B1']
        ]),
        C(18, 'Союзы и сложные предложения', [
            ['conjunctions', 'And, but, or, so, because, when', 'A2'],
            ['if-real', 'If: реальное условие', 'A2'],
            ['if-unreal', 'If: нереальное условие (If I had…)', 'B1'],
            ['relative', 'Who, which, that; the people we met', 'B1']
        ])
    ];
})();
