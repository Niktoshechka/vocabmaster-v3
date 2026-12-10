// ielts_w1a.js — контент вкладки «🎓 IELTS», блок Writing Task 1 Academic (графики, таблицы, процессы, карты).
// Тексты и данные графиков придуманы для приложения (не из материалов Cambridge / British Council / IDP).
// Формат фраз как в ielts_w2.js. У типов заданий: chart { title, head, rows } — данные таблицей, flow — этапы процесса.
window.IELTS_SKILLS = window.IELTS_SKILLS || {};
window.IELTS_SKILLS.w1a = {
    id: 'w1a',
    icon: '📈',
    title: 'Writing Task 1 · Academic',
    sub: 'Графики, таблицы, процессы и карты: тренды, сравнения, обзор',

    ui: {
        subs: [
            ['guide', '📋 О задании'], ['types', '🧩 Типы графиков'], ['phrases', '💬 Фразы'],
            ['upgrade', '🎯 Точнее'], ['avoid', '⚠️ Ошибки']
        ],
        nextLabel: 'Дальше: типы графиков →',
        timeTitle: '⏱ Как распределить 20 минут',
        typesLead: 'В Academic Task 1 бывает 6 видов заданий. Структура у всех одна: вступление, обзор, два абзаца с деталями. Но что выделять и какими словами описывать, зависит от вида.',
        recognizeLabel: 'На что смотреть',
        questionLabel: 'Задание',
        templateLabel: 'Шаблон (подставь данные вместо выделенного)',
        sampleLabel: '📄 Образец ответа',
        sampleNote: 'Выделены фразы из раздела «Фразы». Данные графиков придуманы для примера.',
        phrasesLead: 'Фразы для отчёта по графику: вступление, обзор, рост и снижение, насколько и как быстро, сравнения, доли, приблизительные цифры, процессы и карты. Значок <span class="ie-b7">7+</span> отмечает выражения уровня band 7 и выше.',
        upgradeTitle: 'Простое → точное',
        upgradeTask: 'Замените выделенное на более точный вариант',
        upgradeLead: 'В отчёте ценится точность: «increased» вместо «went up», «fluctuated» вместо «went up and down». Это поднимает балл за Lexical Resource.',
        avoidTitle: 'Что подходит для отчёта',
        avoidTask: 'Какой вариант подходит для Task 1?',
        avoidLead: 'Task 1 — отчёт о том, что видно на графике. Чаще всего балл снижают за отсутствие обзора, мнение и догадки о причинах, перечисление всех цифр и ошибки с предлогами.',
        avoidGroups: [['style', '📊 Ошибки отчёта'], ['error', '🇷🇺 Типичные ошибки русскоязычных']]
    },

    // ---------- О задании ----------
    guide: {
        facts: [
            ['⏱', '20 минут', 'Task 1 весит вдвое меньше, чем Task 2: не трать на него больше 20 минут.'],
            ['📏', 'От 150 слов', 'Оптимально 160–190. Писать больше нет смысла: время нужнее для эссе.'],
            ['📊', '4 критерия', 'Вместо Task Response здесь Task Achievement: насколько точно описаны главные черты графика.'],
            ['🚫', 'Без мнения', 'Только факты с графика. Ни своей оценки, ни догадок о причинах.']
        ],
        criteria: [
            { code: 'TA', title: 'Task Achievement', ru: 'Выполнение задания',
              b6: 'Есть обзор, главные черты описаны, но детали подобраны не всегда удачно, бывают неточности.',
              b7: 'Чёткий обзор главных тенденций, ключевые черты выделены и подкреплены точными цифрами.' },
            { code: 'CC', title: 'Coherence & Cohesion', ru: 'Логика и связность',
              b6: 'Информация упорядочена, но связки механические, не всегда понятно, что с чем сравнивается.',
              b7: 'Данные логично сгруппированы, понятная последовательность, разнообразные связки.' },
            { code: 'LR', title: 'Lexical Resource', ru: 'Словарный запас',
              b6: 'Однообразный словарь трендов (increase, increase, increase), бывают ошибки в словах.',
              b7: 'Разнообразная лексика трендов и сравнений, точные сочетания (a sharp rise, remained stable), ошибки редкие.' },
            { code: 'GRA', title: 'Grammatical Range & Accuracy', ru: 'Грамматика',
              b6: 'Простые и сложные предложения, но в сложных частые ошибки: времена, предлоги с цифрами.',
              b7: 'Разнообразные конструкции (пассив, сравнения, придаточные), многие предложения без ошибок.' }
        ],
        timePlan: [
            ['3 мин', 'Изучи график: что показано, где, когда, в каких единицах. Найди 2 главные тенденции для обзора.'],
            ['15 мин', 'Напиши 4 абзаца: вступление, обзор, два абзаца с деталями и цифрами.'],
            ['2 мин', 'Проверь цифры, время глаголов (прошлое для прошлых лет) и предлоги: by, to, of, at.']
        ],
        checklist: [
            'Вступление перефразирует задание, а не копирует его',
            'Есть обзор (Overall…) с главными тенденциями без цифр',
            'Каждая деталь подкреплена цифрой',
            'Есть сравнения, а не просто перечень',
            'Выбраны ключевые цифры, а не все подряд',
            'Нет мнения и догадок о причинах',
            'Время глаголов соответствует годам на графике',
            'Не меньше 150 слов'
        ]
    },

    // ---------- Типы заданий ----------
    types: [
        {
            id: 'line', icon: '📈', title: 'Line graph', ru: 'Линейный график (динамика)',
            recognize: ['Общее направление каждой линии: растёт, падает, стабильна', 'Самая высокая и самая низкая линии', 'Пики, спады и точки пересечения', 'Начальное и конечное значения'],
            question: 'The graph below shows the average number of hours per week that people in one country spent using the internet, by age group, between 2005 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
            chart: { title: 'Hours per week spent online, by age group', head: ['Age group', '2005', '2010', '2015', '2020', '2025'], rows: [
                ['16–24', '8', '14', '21', '27', '30'], ['25–44', '6', '10', '15', '20', '22'], ['45–64', '3', '5', '8', '12', '15'], ['65+', '1', '1', '3', '6', '9']
            ] },
            plan: [
                ['Вступление', 'Что показывает график, о ком, где и за какой период (1 предложение).'],
                ['Обзор', 'Общее направление линий и какая группа выделяется (без цифр).'],
                ['Абзац 1', 'Линии с похожей динамикой или самые заметные: начало, пик, конец.'],
                ['Абзац 2', 'Остальные линии, сравнения между группами.']
            ],
            template: [
                'The line graph illustrates [что] in [где] over the period from [год] to [год].',
                'Overall, [главная тенденция], and [самая заметная группа] [её особенность].',
                'In [год], [группа 1] stood at [цифра]. Over the following years, this figure [тренд], reaching [цифра] in [год].',
                'By contrast, [группа 2] [тренд] from [цифра] to [цифра].'
            ],
            sample: [
                '*The line graph illustrates* how many hours per week people in four age groups spent online in one country *over the period from* 2005 to 2025.',
                '*Overall*, internet use rose *steadily* in every age group, and young people aged 16 to 24 spent by far the most time online *throughout the period*. The most dramatic increase was also seen in this group.',
                'In 2005, 16- to 24-year-olds used the internet for about eight hours a week, *compared with* six hours for those aged 25 to 44. *Over the next* twenty years, the figure for the youngest group *nearly* quadrupled, *reaching a peak of* thirty hours in 2025. Usage among 25- to 44-year-olds grew more *gradually*, *climbing* to twenty-two hours.',
                'The two older groups started from much lower levels. People aged 45 to 64 spent only three hours online in 2005, but this figure increased fivefold to fifteen hours by the end of the period. Internet use among the over-65s *remained unchanged* at just one hour until 2010, before *rising* to nine hours in 2025.'
            ],
            tips: [
                'Не описывай каждую линию по каждому году: выбери начало, конец, пики и спады.',
                'Если линий много, группируй похожие: «the two older groups».',
                'Прошлые годы — Past Simple. Если на графике будущее (прогноз), используй is expected / projected to.'
            ]
        },
        {
            id: 'bar', icon: '📊', title: 'Bar chart', ru: 'Столбчатая диаграмма (сравнение)',
            recognize: ['Самые высокие и самые низкие столбцы', 'Какая категория лидирует в каждой группе', 'Необычные исключения из общей картины', 'Есть ли время на оси: тогда описываешь ещё и изменения'],
            question: 'The chart below shows the percentage of households in three countries that owned a car, a computer and a pet in 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
            chart: { title: 'Households owning each item, 2020 (%)', head: ['Item', 'Country A', 'Country B', 'Country C'], rows: [
                ['Car', '85', '62', '40'], ['Computer', '78', '90', '55'], ['Pet', '45', '30', '52']
            ] },
            plan: [
                ['Вступление', 'Что сравнивает диаграмма, где и когда.'],
                ['Обзор', 'Что в целом популярнее всего и какая страна или группа выделяется.'],
                ['Абзац 1', 'Первые 1–2 категории: лидер, остальные, разрыв.'],
                ['Абзац 2', 'Оставшаяся категория и исключения из общей картины.']
            ],
            template: [
                'The bar chart compares [что] in [где] in [год].',
                'Overall, [что популярнее], whereas [исключение].',
                '[Страна/группа] had the highest rate of [что], at [цифра], compared with [цифра] in [другая] and just [цифра] in [третья].',
                '[Категория] showed a different pattern: [описание с цифрами].'
            ],
            sample: [
                '*The bar chart compares* *the proportion of* households in three countries that owned a car, a computer and a pet in 2020.',
                '*Overall*, cars and computers were far more common than pets in Countries A and B, *whereas* Country C had the lowest ownership rates for both cars and computers but *the highest* for pets.',
                'Country A had the highest rate of car ownership, at 85%, *compared with* 62% in Country B and just 40% in Country C. Computers, on the other hand, were most widespread in Country B, where *nine out of ten* households had one. The figures for Countries A and C were 78% and 55% *respectively*.',
                'Pet ownership showed a different pattern. *Just over* half of households in Country C (52%) kept a pet, *slightly* more than in Country A (45%). Country B had the smallest proportion of pet owners, at 30%, less than *a third* of all households. Interestingly, in Country C pets were more common than cars, which is the reverse of the pattern in the other two countries.'
            ],
            tips: [
                'Группируй данные: по категориям или по странам, как логичнее, но не скачи между ними.',
                'Разнообразь цифры: 90% → nine out of ten, 52% → just over half.',
                'respectively («соответственно») избавляет от повторов: The figures were 78% and 55% respectively.'
            ]
        },
        {
            id: 'pie', icon: '🥧', title: 'Pie charts', ru: 'Круговые диаграммы (доли)',
            recognize: ['Самая большая и самая маленькая доля', 'Что изменилось между диаграммами (если их несколько)', 'Что осталось прежним', 'Доли, которые удобно назвать словами: четверть, треть, половина'],
            question: 'The pie charts show how a typical household in one city spent its monthly budget in 2000 and in 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
            chart: { title: 'Share of monthly household spending (%)', head: ['Category', '2000', '2020'], rows: [
                ['Housing', '25', '35'], ['Food', '30', '20'], ['Transport', '15', '15'], ['Entertainment', '10', '12'], ['Other', '20', '18']
            ] },
            plan: [
                ['Вступление', 'Что показывают диаграммы, где и за какие годы.'],
                ['Обзор', 'Главная перемена (например, смена лидера) и что не изменилось.'],
                ['Абзац 1', 'Крупные доли и их изменения.'],
                ['Абзац 2', 'Небольшие доли: небольшие изменения или стабильность.']
            ],
            template: [
                'The pie charts illustrate the proportion of [что] in [где] in [год] and [год].',
                'Overall, [главная перемена], while [что не изменилось].',
                'In [год], [категория] accounted for the biggest share, at [цифра]. By [год], however, [изменение].',
                'The remaining categories changed only slightly: [детали].'
            ],
            sample: [
                '*The pie charts illustrate* *the proportion of* monthly household spending allocated to five categories in one city in 2000 and 2020.',
                '*Overall*, housing replaced food as the largest expense over the twenty-year period, *while* spending on transport *remained unchanged*.',
                'In 2000, food *accounted for* the biggest share of the budget, at 30%, followed by housing at *a quarter*. By 2020, however, the situation had reversed: housing costs had risen to over *a third* of total spending (35%), *while* the share spent on food had *fallen* to a fifth. Together, these two categories *made up* 55% of the budget in both years, but the balance between them had shifted.',
                'The remaining categories changed only *slightly*. Transport took up 15% of spending in both years. The proportion spent on entertainment rose *marginally*, from 10% to 12%, *whereas* other expenses *dipped* from 20% to 18%. Taken together, these three smaller categories made up 45% of household spending in both 2000 and 2020.'
            ],
            tips: [
                'В круговых диаграммах речь о долях: accounted for, made up, the largest share — а не о количестве.',
                'Две диаграммы за разные годы — сравнивай: что выросло, что сократилось, что осталось прежним.',
                'Сумма долей — 100%: не пиши, что «все категории выросли».'
            ]
        },
        {
            id: 'table', icon: '🔢', title: 'Table', ru: 'Таблица',
            recognize: ['Самые большие и самые маленькие числа', 'Общий рост или снижение по строкам', 'Исключения: строка, которая ведёт себя иначе', 'Не обязательно упоминать каждое число'],
            question: 'The table below shows the number of visitors (in thousands) to four museums in one city in 2010, 2015 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
            chart: { title: 'Museum visitors (thousands)', head: ['Museum', '2010', '2015', '2020'], rows: [
                ['Science Museum', '420', '510', '600'], ['Art Gallery', '380', '350', '300'], ['History Museum', '250', '270', '260'], ["Children's Museum", '90', '180', '310']
            ] },
            plan: [
                ['Вступление', 'Что показывает таблица, где и когда.'],
                ['Обзор', 'Лидер, самое сильное изменение, исключение.'],
                ['Абзац 1', 'Строки с ростом.'],
                ['Абзац 2', 'Строки со снижением или стабильные.']
            ],
            template: [
                'The table shows [что] in [где] in [годы].',
                'Overall, [лидер] was the most popular [что], and [строка] saw the most significant growth. In contrast, [исключение].',
                '[Строка 1] attracted [цифра] in [год], and this number rose steadily to [цифра] in [год].',
                '[Строка 2], by contrast, saw a gradual decline from [цифра] to [цифра].'
            ],
            sample: [
                '*The table gives information about* how many people visited four museums in one city in 2010, 2015 and 2020.',
                '*Overall*, the Science Museum was the most popular attraction *throughout the period*, and the Children\'s Museum *saw the most significant change*. In contrast, the Art Gallery was the only museum to lose visitors.',
                'The Science Museum attracted 420,000 visitors in 2010, and this number rose *steadily* to 600,000 in 2020. Even more striking was the growth of the Children\'s Museum, where visitor numbers more than tripled, from 90,000 to 310,000. As a result, it *overtook* both the History Museum and the Art Gallery by the end of the period.',
                'The Art Gallery, *by contrast*, saw *a gradual decline* in attendance, from 380,000 to 300,000. Visitor numbers at the History Museum remained relatively stable, *fluctuating* between 250,000 and 270,000. It ended the period at 260,000, only 10,000 more than in 2010, which made it the least popular of the four museums in 2020.'
            ],
            tips: [
                'Таблица кажется «всей важной», но выбери главное: максимумы, минимумы, самые большие изменения.',
                'Округляй, где уместно: 420,000 → just over 400,000.',
                'Не пиши таблицу заново словами строка за строкой: группируй по тенденциям.'
            ]
        },
        {
            id: 'process', icon: '⚙️', title: 'Process', ru: 'Процесс (этапы)',
            recognize: ['Сколько всего этапов', 'С чего процесс начинается и чем заканчивается', 'Это цикл или линейный процесс', 'Природный процесс или производственный'],
            question: 'The diagram below shows how used glass bottles are recycled and reused. Summarise the information by selecting and reporting the main features.',
            flowTitle: 'Glass bottle recycling',
            flow: ['Used bottles collected from recycling bins', 'Taken by truck to a processing plant', 'Sorted by colour', 'Washed to remove labels and dirt', 'Crushed into small pieces', 'Melted in a furnace at 1,500°C', 'Moulded into new bottles', 'Filled and delivered to shops'],
            plan: [
                ['Вступление', 'Что показывает схема (1 предложение).'],
                ['Обзор', 'Сколько этапов, с чего начинается и чем заканчивается.'],
                ['Абзац 1', 'Первая половина этапов по порядку.'],
                ['Абзац 2', 'Вторая половина этапов до конца процесса.']
            ],
            template: [
                'The diagram illustrates the process by which [что].',
                'Overall, there are [число] stages in the process, beginning with [первый этап] and ending with [последний этап].',
                'First, [этап 1, пассив]. Once [этап 2], [этап 3]. Next, [этап 4].',
                'In the following stage, [этап 5]. Finally, [последний этап].'
            ],
            sample: [
                '*The diagram shows how* used glass bottles are recycled to make new ones.',
                '*Overall*, the process *consists of* eight stages, beginning with the collection of used bottles and ending with the delivery of new, filled bottles to shops. It is a circular process, since the new bottles can eventually be returned to the recycling bins.',
                '*First*, used bottles are collected from recycling bins and taken by truck to a processing plant. *Once* they arrive, they are sorted by colour, typically into clear, green and brown glass. *Next*, the bottles are washed to remove labels and dirt, *after which* they are crushed into small pieces.',
                '*In the following stage*, the crushed glass is heated in a furnace until it melts, at a temperature of around 1,500°C. The liquid glass *is then* poured into moulds to form new bottles. *Finally*, these bottles are filled and delivered to shops, where they can be bought and later recycled again, *completing the cycle*.'
            ],
            tips: [
                'Главная грамматика процесса — пассив в Present Simple: is collected, are washed.',
                'Обзор без цифр: сколько этапов и где начало и конец.',
                'Связки последовательности разнообразь: First, Next, Once, after which, Finally.'
            ]
        },
        {
            id: 'map', icon: '🗺', title: 'Maps', ru: 'Карты (изменения)',
            recognize: ['Что исчезло, что появилось, что изменилось', 'Что осталось прежним', 'Общий характер перемен: город стал жилым, зелёным, промышленным…', 'Где находятся объекты: север, юг, у реки, в центре'],
            question: 'The maps below show the town of Riverton in 2000 and today. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
            chart: { title: 'Riverton: changes since 2000', head: ['Area', '2000', 'Today'], rows: [
                ['North of the river', 'Farmland', 'Housing estate and a school'], ['River bank', 'Factory', 'Riverside park with a café'], ['Town centre', 'Car park', 'Shopping centre'], ['Main road', 'Narrow road', 'Wider road with a cycle lane'], ['South-east', 'Forest', 'Forest (no change)']
            ] },
            plan: [
                ['Вступление', 'Что показывают карты и за какие годы.'],
                ['Обзор', 'Общий характер перемен и что осталось без изменений.'],
                ['Абзац 1', 'Самые крупные изменения в одной части города.'],
                ['Абзац 2', 'Остальные изменения, с указанием мест.']
            ],
            template: [
                'The maps illustrate the changes that have taken place in [где] between [год] and [год / today].',
                'Overall, [общий характер перемен]. [Что] , however, has remained unchanged.',
                'The most noticeable change is [где], where [что] has been replaced by [что].',
                'In [где], [что] has been converted into [что]. Meanwhile, [другие изменения].'
            ],
            sample: [
                '*The maps depict the changes* that have taken place in the town of Riverton between 2000 and the present day.',
                '*Overall*, the town has become more residential and more focused on leisure, with industry and farmland *making way for* homes, shops and green space. The forest in the south-east, however, *remains unchanged*.',
                'The most noticeable change is *to the north of* the river, where the farmland *has been replaced by* a large housing estate, with a new school built *next to* it. As a result, the north of the town, which was once entirely rural, is now a residential area. On the river bank, the old factory *has been demolished*, and a riverside park with a café has been built in its place.',
                'In the town centre, the car park *has been converted into* a shopping centre. In addition, the main road running through the town *has been widened*, and a cycle lane has been added alongside it, making the road more suitable for cyclists.'
            ],
            tips: [
                'Сравнение «тогда — сейчас»: Present Perfect Passive (has been built). Обе карты в прошлом — Past Simple Passive (was built).',
                'Указывай расположение: to the north of, next to, opposite, in the south-east corner.',
                'В обзоре — общий характер перемен, а не список всех построек.'
            ]
        }
    ],

    // ---------- Фразы ----------
    sets: [
        {
            id: 'w1a_intro', icon: '🚪', title: 'Вступление', desc: 'Перефразировать задание',
            note: 'Не копируй задание: замени глагол (shows → illustrates), перестрой предложение (the number of people who… → how many people…).',
            items: [
                { p: 'The graph illustrates…', ru: 'График показывает…', ex: '*The graph illustrates* changes in car ownership between 1990 and 2020.' },
                { p: 'The chart compares…', ru: 'Диаграмма сравнивает…', ex: '*The chart compares* the spending of three age groups.' },
                { p: 'The table gives information about…', ru: 'Таблица содержит данные о…', ex: '*The table gives information about* visitor numbers at four museums.' },
                { p: 'The diagram shows how…', ru: 'Схема показывает, как…', ex: '*The diagram shows how* glass bottles are recycled.' },
                { p: 'The maps depict the changes…', ru: 'Карты изображают изменения…', ex: '*The maps depict the changes* in a town centre since 1990.', b: 7 },
                { p: 'the proportion of…', ru: 'доля…', ex: 'The chart shows *the proportion of* students who work part-time.' },
                { p: 'the number of…', ru: 'количество (исчисляемых)…', ex: 'The graph shows *the number of* tourists visiting the city.' },
                { p: 'the amount of…', ru: 'количество (неисчисляемого)…', ex: 'The chart compares *the amount of* water used by households.', n: 'amount — с неисчисляемыми (water, money), number — с исчисляемыми (people, cars).' },
                { p: 'over the period from … to …', ru: 'за период с … по …', ex: 'Sales grew *over the period from* 2000 to 2020.' },
                { p: 'in terms of…', ru: 'по показателю…, с точки зрения…', ex: 'The countries are compared *in terms of* energy use.', b: 7 },
                { p: 'broken down by…', ru: 'с разбивкой по…', ex: 'The figures are *broken down by* age and gender.', b: 7 },
                { p: 'measured in…', ru: 'измеряется в…', ex: 'Production is *measured in* millions of tonnes.' }
            ]
        },
        {
            id: 'w1a_overview', icon: '🔭', title: 'Обзор (Overview)', desc: 'Главное без цифр',
            note: 'Обзор — 1–2 предложения о самых заметных тенденциях, без цифр. Без него балл за Task Achievement обычно не выше 5.',
            items: [
                { p: 'Overall,…', ru: 'В целом,…', ex: '*Overall*, internet use increased in all age groups.' },
                { p: 'In general,…', ru: 'В общем,…', ex: '*In general*, men spent more time on sport than women.' },
                { p: 'It is clear that…', ru: 'Очевидно, что…', ex: '*It is clear that* cars were the most popular form of transport.' },
                { p: 'The most noticeable feature is…', ru: 'Самая заметная особенность — …', ex: '*The most noticeable feature is* the sharp fall in coal use.', b: 7 },
                { p: 'What stands out is…', ru: 'Бросается в глаза то, что…', ex: '*What stands out is* the rapid growth of online sales.', b: 7 },
                { p: 'by far the largest', ru: 'безусловно, самый большой', ex: 'Housing was *by far the largest* expense.' },
                { p: 'remained the most popular … throughout the period', ru: 'оставался самым популярным на протяжении всего периода', ex: 'Football *remained the most popular* sport throughout the period.' },
                { p: 'the opposite was true for…', ru: 'обратная картина была у…', ex: 'Sales rose in the north, but *the opposite was true for* the south.', b: 7 },
                { p: 'At a glance,…', ru: 'С первого взгляда,…', ex: '*At a glance*, the two countries followed very different trends.' },
                { p: 'followed a similar pattern', ru: 'менялись схожим образом', ex: 'Both cities *followed a similar pattern*.' },
                { p: 'saw the most significant change', ru: 'изменился сильнее всех', ex: 'The Children\'s Museum *saw the most significant change*.', b: 7 }
            ]
        },
        {
            id: 'w1a_up', icon: '📈', title: 'Рост', desc: 'Глаголы и существительные роста',
            items: [
                { p: 'to rise', ru: 'расти (о цифрах)', ex: 'The number of cyclists *rose* from 2,000 to 5,000.' },
                { p: 'to increase', ru: 'увеличиваться', ex: 'Sales *increased* from 200 to 350 units.' },
                { p: 'to grow', ru: 'расти, разрастаться', ex: 'The population *grew* from 3 to 4 million.' },
                { p: 'to climb', ru: 'ползти вверх', ex: 'Prices *climbed* to a record high of $90.' },
                { p: 'to soar', ru: 'взлететь', ex: 'Online sales *soared* from 5% to 40% after 2015.', b: 7 },
                { p: 'to surge', ru: 'резко подскочить', ex: 'Demand *surged* from 10,000 to 60,000 units in one summer.', b: 7 },
                { p: 'to double', ru: 'удвоиться', ex: 'The number of students *doubled* from 300 to 600.' },
                { p: 'to reach a peak of', ru: 'достичь пика в', ex: 'Visitor numbers *reached a peak of* 2 million in 2019.' },
                { p: 'a rise in', ru: 'рост (чего-то)', ex: 'There was *a rise in* unemployment, from 5% to 8%.', n: 'a rise IN something (в чём), a rise OF 5% (на сколько).' },
                { p: 'an upward trend', ru: 'тенденция к росту', ex: 'Car sales showed *an upward trend*, climbing every year.' },
                { p: 'to recover', ru: 'восстановиться', ex: 'Tourism *recovered* after 2021, returning to its earlier level.' },
                { p: 'to pick up', ru: 'пойти вверх после спада', ex: 'Sales *picked up* again in the final quarter, after a weak summer.' }
            ]
        },
        {
            id: 'w1a_down', icon: '📉', title: 'Снижение и стабильность', desc: 'Падение, колебания, без изменений',
            items: [
                { p: 'to fall', ru: 'падать', ex: 'Coal consumption *fell* from 60% to 25%.' },
                { p: 'to decline', ru: 'идти на спад', ex: 'Newspaper sales *declined* from 4 million to 1 million.' },
                { p: 'to drop', ru: 'опуститься', ex: 'The figure *dropped* from 35% to 20% in 2010.' },
                { p: 'to plummet', ru: 'рухнуть', ex: 'Profits *plummeted* from £8 million to just £1 million.', b: 7 },
                { p: 'to halve', ru: 'сократиться вдвое', ex: 'The number of smokers *halved*, from 30% to 15%.' },
                { p: 'to hit a low of', ru: 'опуститься до минимума в', ex: 'Sales *hit a low of* 50 units in March.' },
                { p: 'a downward trend', ru: 'тенденция к снижению', ex: 'Birth rates showed *a downward trend*, falling every year.' },
                { p: 'to remain stable', ru: 'оставаться стабильным', ex: 'The price *remained stable* at £3 throughout the year.' },
                { p: 'to level off', ru: 'выровняться', ex: 'After rising quickly, growth *levelled off* at around 50%.' },
                { p: 'to fluctuate', ru: 'колебаться', ex: 'Temperatures *fluctuated* between 10 and 15 degrees.' },
                { p: 'to remain unchanged', ru: 'остаться без изменений', ex: 'Spending on transport *remained unchanged* at 15%.' },
                { p: 'to dip', ru: 'слегка просесть', ex: 'Sales *dipped* slightly, from 105 to 100 units.' }
            ]
        },
        {
            id: 'w1a_degree', icon: '📏', title: 'Насколько и как быстро', desc: 'Наречия и прилагательные изменений',
            note: 'Одно и то же двумя способами: rose sharply (глагол + наречие) = there was a sharp rise (прилагательное + существительное). Чередуй их.',
            items: [
                { p: 'sharply', ru: 'резко, круто', ex: 'Prices rose *sharply*, from £2 to £5, in just one year.' },
                { p: 'dramatically', ru: 'разительно, кардинально', ex: 'The number of users increased *dramatically*, from 1 million to 20 million.' },
                { p: 'significantly', ru: 'значительно', ex: 'Exports grew *significantly*, by almost 40%.' },
                { p: 'steadily', ru: 'неуклонно, равномерно', ex: 'Membership grew *steadily*, by about 2% every year.' },
                { p: 'gradually', ru: 'постепенно', ex: 'The figure declined *gradually*, losing about 1% a year.' },
                { p: 'slightly', ru: 'немного', ex: 'Sales fell *slightly*, from 100 to 96 units.' },
                { p: 'marginally', ru: 'едва заметно', ex: 'The rate rose *marginally*, from 10% to 10.5%.', b: 7 },
                { p: 'rapidly', ru: 'стремительно', ex: 'Mobile use grew *rapidly*, tripling in three years.' },
                { p: 'considerably', ru: 'существенно', ex: 'Costs rose *considerably*, by more than half.' },
                { p: 'a steady increase', ru: 'равномерный рост', ex: 'There was *a steady increase* in tourism, of around 3% a year.' },
                { p: 'a slight fall', ru: 'небольшое снижение', ex: 'There was *a slight fall* in sales, from 50 to 48.' },
                { p: 'a dramatic drop', ru: 'резкое падение', ex: 'There was *a dramatic drop* in coal use, from 70% to 10%.' },
                { p: 'a gradual decline', ru: 'постепенное снижение', ex: 'Attendance showed *a gradual decline* over twenty years.' }
            ]
        },
        {
            id: 'w1a_compare', icon: '⚖️', title: 'Сравнение', desc: 'Больше, меньше, так же',
            items: [
                { p: 'compared with…', ru: 'по сравнению с…', ex: 'Car ownership was 85%, *compared with* 40% in Country C.' },
                { p: '…, whereas…', ru: '…, тогда как…', ex: 'Men spent five hours on sport, *whereas* women spent three.' },
                { p: 'twice as many … as…', ru: 'вдвое больше…, чем…', ex: 'There were *twice as many* cars as bicycles.' },
                { p: 'three times higher than', ru: 'втрое выше, чем', ex: 'Spending in Country A was *three times higher than* in Country B.' },
                { p: 'respectively', ru: 'соответственно', ex: 'The figures for A and B were 20% and 30% *respectively*.' },
                { p: 'the highest rate / the lowest rate', ru: 'самый высокий / самый низкий уровень', ex: 'Country C had *the highest rate* of pet ownership.' },
                { p: 'slightly higher than', ru: 'чуть выше, чем', ex: 'The figure for women was *slightly higher than* for men.' },
                { p: 'similar to', ru: 'близкий к, похожий на', ex: 'The figure for 2020 was *similar to* that for 2010.' },
                { p: 'the same as', ru: 'такой же, как', ex: 'The price in May was *the same as* in April.' },
                { p: 'By contrast,…', ru: 'Напротив,…', ex: 'The other museums grew. *By contrast*, the Art Gallery lost visitors.' },
                { p: '…, while…', ru: '…, в то время как…', ex: 'Sales of tea rose, *while* sales of coffee fell.' },
                { p: 'to overtake', ru: 'обогнать', ex: 'In 2015, online sales *overtook* shop sales.', b: 7 },
                { p: 'The gap between … narrowed.', ru: 'Разрыв между … сократился.', ex: '*The gap between* the two groups narrowed after 2010.', b: 7 }
            ]
        },
        {
            id: 'w1a_prop', icon: '🥧', title: 'Доли и проценты', desc: 'Четверть, треть, большинство',
            note: 'Разнообразь цифры словами: 25% → a quarter, 52% → just over half, 90% → nine out of ten.',
            items: [
                { p: 'to account for', ru: 'составлять (долю)', ex: 'Food *accounted for* 30% of spending.' },
                { p: 'to make up', ru: 'составлять (из частей)', ex: 'Women *made up* 60% of the workforce.' },
                { p: 'to take up', ru: 'занимать (часть бюджета, времени)', ex: 'Rent *took up* almost half of their income.' },
                { p: 'a quarter', ru: 'четверть', ex: 'Housing took up *a quarter* of the budget (25%).' },
                { p: 'a third', ru: 'треть', ex: 'Just over *a third* of students (34%) lived at home.' },
                { p: 'half', ru: 'половина', ex: 'Exactly *half* of the respondents (50%) agreed.' },
                { p: 'the majority of', ru: 'большинство', ex: '*The majority of* people (70%) travelled by car.' },
                { p: 'a small minority', ru: 'небольшое меньшинство', ex: 'Only *a small minority* (3%) used public transport.' },
                { p: 'nine out of ten', ru: 'девять из десяти', ex: 'In Country B, *nine out of ten* households (90%) had a computer.' },
                { p: 'the largest share', ru: 'самая большая доля', ex: 'Coal produced *the largest share* of electricity.' },
                { p: 'percentage points', ru: 'процентные пункты', ex: 'The rate fell by five *percentage points*, from 20% to 15%.', n: 'С 20% до 15% — падение на 5 процентных пунктов, но на 25 процентов.', b: 7 },
                { p: 'percentage', ru: 'процентная доля', ex: 'The chart shows the *percentage* of adults who smoke.', n: 'После числа — per cent (20 per cent, 20%), без числа — percentage.' }
            ]
        },
        {
            id: 'w1a_approx', icon: '🎯', title: 'Приблизительно', desc: 'Около, чуть больше, почти',
            items: [
                { p: 'approximately', ru: 'приблизительно', ex: 'The figure stood at *approximately* 3 million.' },
                { p: 'just over', ru: 'чуть больше', ex: '*Just over* half of households (52%) kept a pet.' },
                { p: 'just under', ru: 'чуть меньше', ex: 'The figure was *just under* 50% (48%).' },
                { p: 'nearly', ru: 'почти', ex: 'The figure was *nearly* 400 (397).' },
                { p: 'roughly', ru: 'грубо говоря, примерно', ex: 'Sales were *roughly* the same in both years.' },
                { p: 'around', ru: 'около', ex: 'The price rose to *around* £50.' },
                { p: 'well over', ru: 'намного больше', ex: 'The population was *well over* 10 million.', b: 7 },
                { p: 'exactly', ru: 'ровно', ex: 'The figure was *exactly* 20%.' },
                { p: 'to stand at', ru: 'составлять (на момент)', ex: 'Unemployment *stood at* 7% in 2010.' },
                { p: 'in the region of', ru: 'в районе, порядка', ex: 'Profits were *in the region of* $2 million.', b: 7 },
                { p: 'more or less', ru: 'более или менее', ex: 'Spending remained *more or less* the same.' }
            ]
        },
        {
            id: 'w1a_time', icon: '🕒', title: 'Время и прогнозы', desc: 'Периоды, точки во времени, будущее',
            note: 'Прошлые годы — Past Simple. «К 2020 году уже» — Past Perfect (had reached). Будущее на графике — is expected / projected to.',
            items: [
                { p: 'over the period', ru: 'за весь период', ex: 'Prices rose *over the period* shown.' },
                { p: 'from … onwards', ru: 'начиная с…', ex: 'From 2015 *onwards*, sales declined.' },
                { p: 'throughout the period', ru: 'на протяжении всего периода', ex: 'Cars remained popular *throughout the period*.' },
                { p: 'At the end of the period,…', ru: 'В конце периода,…', ex: 'In 2000 the figure was 10%. *At the end of the period*, in 2020, it stood at 40%.' },
                { p: 'in the following decade', ru: 'в следующее десятилетие', ex: 'Exports doubled *in the following decade*.' },
                { p: 'over the next … years', ru: 'в следующие … лет', ex: 'Sales grew *over the next* five years.' },
                { p: 'is projected to', ru: 'по прогнозу, будет', ex: 'The population *is projected to* reach 9 million by 2050.' },
                { p: 'is expected to', ru: 'ожидается, что', ex: 'Demand *is expected to* rise further.' },
                { p: 'is predicted to', ru: 'предсказывается, что', ex: 'Coal use *is predicted to* fall to zero by 2040.', b: 7 },
                { p: 'thereafter', ru: 'после этого', ex: 'Prices peaked in 2010 and fell *thereafter*.', b: 7 },
                { p: 'in the first half of', ru: 'в первой половине', ex: 'Sales were low *in the first half of* the year.' },
                { p: 'had reached … by …', ru: 'к … уже достиг…', ex: 'The figure *had reached* 50% by 2020.' }
            ]
        },
        {
            id: 'w1a_process', icon: '⚙️', title: 'Процесс', desc: 'Этапы и пассив',
            note: 'В процессах — пассив в Present Simple: is collected, are washed. Важно, что делается, а не кто это делает.',
            items: [
                { p: 'First,…', ru: 'Сначала,…', ex: '*First*, the raw materials are collected.' },
                { p: 'Next,…', ru: 'Затем,…', ex: '*Next*, the bottles are washed.' },
                { p: 'Once…,', ru: 'Как только…,', ex: '*Once* the glass is melted, it is poured into moulds.' },
                { p: '…, after which…', ru: '…, после чего…', ex: 'The leaves are dried, *after which* they are packed.', b: 7 },
                { p: 'In the following stage,…', ru: 'На следующем этапе,…', ex: '*In the following stage*, the mixture is heated.' },
                { p: 'Subsequently,…', ru: 'Впоследствии,…', ex: '*Subsequently*, the product is checked for quality.', b: 7 },
                { p: 'Finally,…', ru: 'Наконец,…', ex: '*Finally*, the bottles are delivered to shops.' },
                { p: '… is then …', ru: 'затем …ется', ex: 'The liquid *is then* poured into moulds.' },
                { p: 'The process begins with…', ru: 'Процесс начинается с…', ex: '*The process begins with* the collection of used paper.' },
                { p: 'consists of … stages', ru: 'состоит из … этапов', ex: 'The process *consists of* six stages.' },
                { p: 'Before being…,', ru: 'Прежде чем…, (пассив)', ex: '*Before being* packed, the fruit is washed.', b: 7 },
                { p: 'completing the cycle', ru: 'замыкая цикл', ex: 'The bottles can be recycled again, *completing the cycle*.' }
            ]
        },
        {
            id: 'w1a_map', icon: '🗺', title: 'Карты и расположение', desc: 'Что построили, снесли, где',
            note: 'Сравнение «тогда — сейчас»: Present Perfect Passive (has been built). Если обе карты в прошлом — Past Simple Passive (was built).',
            items: [
                { p: 'has been replaced by', ru: 'был заменён на', ex: 'The farmland *has been replaced by* housing.' },
                { p: 'has been demolished', ru: 'был снесён', ex: 'The old factory *has been demolished*.' },
                { p: 'has been converted into', ru: 'был переделан в', ex: 'The car park *has been converted into* a shopping centre.' },
                { p: 'has been extended', ru: 'был расширен (пристройкой)', ex: 'The hospital *has been extended* to the east.' },
                { p: 'has been widened', ru: 'был расширен (о дороге)', ex: 'The main road *has been widened*.' },
                { p: 'to the north of', ru: 'к северу от', ex: 'A school was built *to the north of* the river.' },
                { p: 'next to', ru: 'рядом с', ex: 'A café opened *next to* the park.' },
                { p: 'opposite', ru: 'напротив', ex: 'The library is *opposite* the station.' },
                { p: 'to make way for', ru: 'уступить место', ex: 'The trees *made way for* a car park.', b: 7 },
                { p: 'remains unchanged', ru: 'остаётся без изменений', ex: 'The forest *remains unchanged*.' },
                { p: 'in the south-east corner', ru: 'в юго-восточном углу', ex: 'There is a lake *in the south-east corner*.' },
                { p: 'was relocated to', ru: 'был перенесён в', ex: 'The bus station *was relocated to* the edge of town.', b: 7 }
            ]
        }
    ],

    // ---------- Простое → точное ----------
    upgrades: [
        { s: 'went up', b: 'increased', ru: 'увеличился', ex: 'The number of tourists *X* from 2 to 3 million.' },
        { s: 'went down', b: 'decreased', ru: 'уменьшился', ex: 'Sales *X* from 500 to 300 units.' },
        { s: 'shot up', b: 'soared', ru: 'взлетел', ex: 'Online sales *X* after 2015.' },
        { s: 'got bigger', b: 'expanded', ru: 'разросся', ex: 'The town *X* to the north.' },
        { s: 'big', b: 'significant', ru: 'значительный', ex: 'There was a *X* rise in prices.' },
        { s: 'small', b: 'slight', ru: 'небольшой', ex: 'There was a *X* fall in sales.' },
        { s: 'very fast', b: 'rapidly', ru: 'стремительно', ex: 'Mobile use grew *X*.' },
        { s: 'a lot', b: 'considerably', ru: 'существенно', ex: 'Costs rose *X* after 2010.' },
        { s: 'about', b: 'approximately', ru: 'приблизительно', ex: 'The figure stood at *X* 3 million.' },
        { s: 'shows', b: 'illustrates', ru: 'иллюстрирует', ex: 'The graph *X* changes in energy use.' },
        { s: 'stayed the same', b: 'remained stable', ru: 'оставался стабильным', ex: 'The price *X* at £3.' },
        { s: 'went up and down', b: 'fluctuated', ru: 'колебался', ex: 'Temperatures *X* between 10 and 15 degrees.' },
        { s: 'the top point', b: 'a peak', ru: 'пик', ex: 'Sales reached *X* in 2019.' },
        { s: 'got to', b: 'reached', ru: 'достиг', ex: 'Sales *X* 10,000 units in 2015.' },
        { s: 'two times', b: 'twice', ru: 'вдвое', ex: 'There were *X* as many cars as bikes.' },
        { s: 'the same', b: 'identical', ru: 'одинаковый', ex: 'The figures for both years were *X*.' },
        { s: 'part', b: 'proportion', ru: 'доля', ex: 'A large *X* of the budget went on housing.' },
        { s: 'built', b: 'constructed', ru: 'построен', ex: 'A new bridge was *X* in 2010.' },
        { s: 'knocked down', b: 'demolished', ru: 'снесён', ex: 'The old school was *X*.' },
        { s: 'changed into', b: 'converted into', ru: 'переделан в', ex: 'The factory was *X* flats.' },
        { s: 'moved', b: 'relocated', ru: 'перенесён', ex: 'The station was *X* to the edge of town.' },
        { s: 'made', b: 'produced', ru: 'производил', ex: 'The factory *X* 2,000 cars a year.' },
        { s: 'in the end', b: 'at the end of the period', ru: 'в конце периода', ex: '*X*, the figure stood at 40%.' },
        { s: 'stopped growing', b: 'levelled off', ru: 'выровнялся', ex: 'After 2015, sales *X* at around 50,000.' }
    ],

    // ---------- Ошибки ----------
    avoid: [
        { g: 'style', bad: 'In my opinion, this happened because people became richer.', good: 'Car ownership rose from 40% to 70% over the period.', why: 'В Task 1 нет мнений и догадок о причинах: только то, что видно на графике.' },
        { g: 'style', bad: 'In 2000 it was 20, in 2005 it was 25, in 2010 it was 30, in 2015 it was 35.', good: 'The figure rose steadily, from 20 in 2000 to 35 in 2015.', why: 'Не перечисляй все цифры подряд: опиши тенденцию и ключевые точки.' },
        { g: 'style', bad: 'In conclusion, I think the graph is very interesting.', good: 'Overall, internet use increased in all age groups.', why: 'Вместо «заключения» с оценкой нужен обзор главных тенденций.' },
        { g: 'style', bad: 'The graph below shows the average number of hours per week that people spent using the internet.', good: 'The line graph illustrates how many hours a week people spent online.', why: 'Вступление перефразируют: слова, скопированные из задания, не засчитываются.' },
        { g: 'style', bad: 'Sales increased, then increased again and then increased more.', good: 'Sales increased, rose again and then climbed to a peak.', why: 'Повтор одного глагола — бедный словарь. Разнообразь глаголы трендов.' },
        { g: 'style', bad: 'There was a huge jump in sales!', good: 'There was a significant rise in sales.', why: 'Разговорные слова и восклицания не подходят для отчёта.' },
        { g: 'style', bad: 'Overall, sales rose from 200 to 350, and prices fell from £5 to £3.', good: 'Overall, sales rose while prices fell.', why: 'В обзоре цифр нет: только общая картина. Цифры — в абзацах с деталями.' },
        { g: 'error', bad: 'The number of people increased on 20%.', good: 'The number of people increased by 20%.', why: 'На сколько — by: increased by 20%.' },
        { g: 'error', bad: 'It rose from 10% until 30%.', good: 'It rose from 10% to 30%.', why: 'from … to, а не until.' },
        { g: 'error', bad: 'There was an increase of unemployment.', good: 'There was an increase in unemployment.', why: 'increase in — в чём; increase of 5% — на сколько.' },
        { g: 'error', bad: 'The amount of people using buses fell.', good: 'The number of people using buses fell.', why: 'people исчисляемые: the number of.' },
        { g: 'error', bad: 'In 2010 the sales increase sharply.', good: 'In 2010, sales increased sharply.', why: 'Прошлые годы — прошедшее время.' },
        { g: 'error', bad: 'The percent of students fell.', good: 'The percentage of students fell.', why: 'Без числа — percentage. per cent только после числа.' },
        { g: 'error', bad: 'In 1990 year, the figure was low.', good: 'In 1990, the figure was low.', why: 'Калька «в 1990 году»: year не добавляют.' },
        { g: 'error', bad: 'The most popular was car.', good: 'The car was the most popular form of transport.', why: 'Нужны артикль и полное подлежащее.' },
        { g: 'error', bad: 'The factory was demolished and built a park.', good: 'The factory was demolished and a park was built.', why: 'Во второй части тоже пассив: парк построили, а не он построил.' },
        { g: 'error', bad: 'Sales reached the peak of 500 in 2019.', good: 'Sales reached a peak of 500 in 2019.', why: 'reach a peak of — с артиклем a.' }
    ]
};
