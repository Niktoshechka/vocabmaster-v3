// ielts_w1a.js — контент вкладки «🎓 IELTS», блок Writing Task 1 Academic (графики, таблицы, процессы, карты).
// Тексты и данные графиков придуманы для приложения (не из материалов Cambridge / British Council / IDP).
// Формат фраз как в ielts_w2.js. У типов заданий: chart { type, title, head, rows } — график рисуется в ielts.js (chartHtml), flow — этапы процесса.
window.IELTS_SKILLS = window.IELTS_SKILLS || {};
window.IELTS_SKILLS.w1a = {
    id: 'w1a',
    icon: '📈',
    title: 'Writing Task 1 · Academic',
    sub: 'Графики, таблицы, процессы и карты: тренды, сравнения, обзор',
    uiEn: {
        subs: [
            ['guide', '📋 About the task'],
            ['types', '🧩 Chart types'],
            ['phrases', '💬 Phrases'],
            ['upgrade', '🎯 More precise'],
            ['avoid', '⚠️ Mistakes'],
            ['drill', '🏋️ Drills'],
            ['check', '✍️ Check your writing']
        ],
        nextLabel: 'Next: chart types →',
        timeTitle: '⏱ How to spend the 20 minutes',
        typesLead: 'There are 6 kinds of Academic Task 1. The structure is the same for all of them: introduction, overview, two paragraphs of details. But what to highlight and which words to use depends on the kind.',
        recognizeLabel: 'What to look for',
        questionLabel: 'Task',
        templateLabel: 'Template (replace the highlighted parts with the data)',
        sampleLabel: '📄 Model answer',
        sampleNote: 'Phrases from the “Phrases” section are highlighted. The chart data was invented for the example.',
        phrasesLead: 'Phrases for a chart report: introduction, overview, rises and falls, how much and how fast, comparisons, proportions, approximate figures, processes and maps. The <span class="ie-b7">7+</span> badge marks band 7+ expressions.',
        upgradeTitle: 'Simple → precise',
        upgradeTask: 'Replace the highlighted part with a more precise option',
        upgradeLead: 'A report values precision: “increased” instead of “went up”, “fluctuated” instead of “went up and down”. This raises your Lexical Resource score.',
        avoidTitle: 'What suits a report',
        avoidTask: 'Which option suits Task 1?',
        avoidLead: 'Task 1 is a report on what the chart shows. Scores most often go down for a missing overview, opinions and guesses about causes, listing every figure and mistakes with prepositions.',
        avoidGroups: [['style', '📊 Report mistakes'], ['error', '🇷🇺 Typical mistakes of Russian speakers']],
        parasTitle: 'Build the report'
    },
    en: {
        sub: 'Graphs, tables, processes and maps: trends, comparisons, overview'
    },

    ui: {
        subs: [
            ['guide', '📋 О задании'], ['types', '🧩 Типы графиков'], ['phrases', '💬 Фразы'],
            ['upgrade', '🎯 Точнее'], ['avoid', '⚠️ Ошибки'], ['drill', '🏋️ Конструктор'], ['check', '✍️ Проверка текста']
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
        avoidGroups: [['style', '📊 Ошибки отчёта'], ['error', '🇷🇺 Типичные ошибки русскоязычных']],
        parasTitle: 'Собери отчёт'
    },

    // проверка своего текста (ielts.js → runCheck)
    check: { kind: 'report', min: 150, max: 200, paras: [3, 5] },

    // ---------- О задании ----------
    guide: {
        en: {
            facts: [
                ['⏱', '20 minutes', 'Task 1 counts half as much as Task 2: do not spend more than 20 minutes on it.'],
                ['📏', '150+ words', '160–190 is ideal. There is no point writing more: you need the time for the essay.'],
                ['📊', '4 criteria', 'Instead of Task Response there is Task Achievement: how accurately the main features of the chart are described.'],
                ['🚫', 'No opinions', 'Only facts from the chart. No personal judgement and no guesses about causes.']
            ],
            timePlan: [
                ['3 min', 'Study the chart: what is shown, where, when and in what units. Find 2 main trends for the overview.'],
                ['15 min', 'Write 4 paragraphs: introduction, overview, two paragraphs of details with figures.'],
                ['2 min', 'Check the figures, verb tenses (past for past years) and prepositions: by, to, of, at.']
            ],
            checklist: [
                'The introduction paraphrases the task rather than copying it',
                'There is an overview (Overall…) with the main trends and no figures',
                'Every detail is supported by a figure',
                'There are comparisons, not just a list',
                'Key figures are chosen, not all of them',
                'No opinions or guesses about causes',
                'Verb tenses match the years on the chart',
                'At least 150 words'
            ]
        },
        facts: [
            ['⏱', '20 минут', 'Task 1 весит вдвое меньше, чем Task 2: не трать на него больше 20 минут.'],
            ['📏', 'От 150 слов', 'Оптимально 160–190. Писать больше нет смысла: время нужнее для эссе.'],
            ['📊', '4 критерия', 'Вместо Task Response здесь Task Achievement: насколько точно описаны главные черты графика.'],
            ['🚫', 'Без мнения', 'Только факты с графика. Ни своей оценки, ни догадок о причинах.']
        ],
        criteria: [
            { code: 'TA', title: 'Task Achievement', ru: 'Выполнение задания',
              en: {
                  ru: 'Completing the task',
                  b4: 'There is an attempt to answer, but key points are missed or the data is confused. Key features are not highlighted; details are inaccurate or irrelevant.',
                  b5: 'The data is retold mechanically, and there is no overview or it is unclear. Not all main features are mentioned, there are many unnecessary details, and figures are few or inaccurate.',
                  b6: 'There is an overview and the main features are described, but details are not always well chosen and there are some inaccuracies.',
                  b7: 'A clear overview of the main trends; key features are highlighted and supported with accurate figures.',
                  b8: 'The task is fully done: a clear overview, all main features highlighted and well illustrated with figures. Any lapses in choosing details are minor.',
                  b9: 'The task is done fully and accurately: the main features are presented clearly and completely, and the figures are chosen perfectly.'
              },
              b4: 'Попытка ответить есть, но главное упущено или данные перепутаны. Ключевые черты не выделены, детали неточные или не по теме.',
              b5: 'Данные пересказаны механически, обзора нет или он неясный. Главные черты упомянуты не все, лишних деталей много, цифр мало или они неточные.',
              b6: 'Есть обзор, главные черты описаны, но детали подобраны не всегда удачно, бывают неточности.',
              b7: 'Чёткий обзор главных тенденций, ключевые черты выделены и подкреплены точными цифрами.',
              b8: 'Задание выполнено полностью: ясный обзор, все главные черты выделены и хорошо проиллюстрированы цифрами. Недочёты в подборе деталей мелкие.',
              b9: 'Задание выполнено полностью и точно: главные черты представлены ясно и исчерпывающе, цифры подобраны безупречно.' },
            { code: 'CC', title: 'Coherence & Cohesion', ru: 'Логика и связность',
              en: {
                  ru: 'Logic and linking',
                  b4: 'The data comes in no clear order; linkers are wrong or repetitive. It is hard to see what is being compared with what.',
                  b5: 'There is some order, but no clear line. Linkers are repeated or used with mistakes; there are no paragraphs, or they are poor.',
                  b6: 'The information is organised, but linkers are mechanical, and it is not always clear what is being compared with what.',
                  b7: 'The data is logically grouped, the sequence is clear and the linkers are varied.',
                  b8: 'The information is logically organised, comparisons are clear on first reading, linkers are used confidently and paragraphing is good.',
                  b9: 'The linking is natural and unnoticeable, the report reads easily and every group of data is in its place.'
              },
              b4: 'Данные идут без явного порядка, связки неверные или однообразные. Трудно понять, что с чем сравнивается.',
              b5: 'Какой-то порядок есть, но без ясной линии. Связки повторяются или используются с ошибками, абзацев нет или они неудачные.',
              b6: 'Информация упорядочена, но связки механические, не всегда понятно, что с чем сравнивается.',
              b7: 'Данные логично сгруппированы, понятная последовательность, разнообразные связки.',
              b8: 'Информация выстроена логично, сравнения понятны с первого прочтения, связками пользуется уверенно, абзацы удачные.',
              b9: 'Связность естественная и незаметная, отчёт читается легко, каждая группа данных на своём месте.' },
            { code: 'LR', title: 'Lexical Resource', ru: 'Словарный запас',
              en: {
                  ru: 'Vocabulary',
                  b4: 'Only basic words (go up, go down, big), a lot of repetition and spelling mistakes.',
                  b5: 'Trend vocabulary is barely enough for the task. Noticeable mistakes in spelling and word forms (increase/increasing, rise/raise).',
                  b6: 'Repetitive trend vocabulary (increase, increase, increase), with some word mistakes.',
                  b7: 'Varied vocabulary for trends and comparisons, precise collocations (a sharp rise, remained stable), rare mistakes.',
                  b8: 'A wide vocabulary for trends and comparisons that conveys the scale of change precisely (slight, marked, substantial). Inaccuracies are rare.',
                  b9: 'Precise, natural vocabulary, with every word chosen to fit the data. The only mistakes are random slips.'
              },
              b4: 'Только базовые слова (go up, go down, big), много повторов и ошибок в написании.',
              b5: 'Словаря трендов едва хватает для задания. Заметные ошибки в написании и формах слов (increase/increasing, rise/raise).',
              b6: 'Однообразный словарь трендов (increase, increase, increase), бывают ошибки в словах.',
              b7: 'Разнообразная лексика трендов и сравнений, точные сочетания (a sharp rise, remained stable), ошибки редкие.',
              b8: 'Широкий словарь трендов и сравнений, точно передаёт масштаб изменений (slight, marked, substantial). Неточности единичные.',
              b9: 'Точный и естественный словарь, каждое слово подобрано под данные. Ошибки — только случайные описки.' },
            { code: 'GRA', title: 'Grammatical Range & Accuracy', ru: 'Грамматика',
              en: {
                  ru: 'Grammar',
                  b4: 'Very few different structures and frequent mistakes: tenses, verb forms, prepositions with figures.',
                  b5: 'A limited range of structures, with mistakes in complex sentences. Frequent mistakes with tenses and prepositions with figures (by, to, of) make reading difficult.',
                  b6: 'Simple and complex sentences, but the complex ones often contain mistakes: tenses, prepositions with figures.',
                  b7: 'Varied structures (passive, comparisons, subordinate clauses), with many error-free sentences.',
                  b8: 'A wide range of structures, with most sentences error-free. Only occasional inaccuracies.',
                  b9: 'A full range of structures used flexibly and accurately. Mistakes are very rare, like slips of the tongue.'
              },
              b4: 'Очень мало разных конструкций, ошибки частые: времена, формы глаголов, предлоги с цифрами.',
              b5: 'Набор конструкций ограничен, сложные предложения с ошибками. Частые ошибки во временах и предлогах с цифрами (by, to, of) мешают читать.',
              b6: 'Простые и сложные предложения, но в сложных частые ошибки: времена, предлоги с цифрами.',
              b7: 'Разнообразные конструкции (пассив, сравнения, придаточные), многие предложения без ошибок.',
              b8: 'Широкий набор конструкций, большинство предложений без ошибок. Встречаются лишь отдельные неточности.',
              b9: 'Полный набор конструкций, использованы гибко и точно. Ошибки единичные, как случайные оговорки.' }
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
            en: {
                ru: 'Line graph (change over time)',
                recognize: [
                    'The overall direction of each line: rising, falling, stable',
                    'The highest and the lowest lines',
                    'Peaks, dips and points where lines cross',
                    'The starting and final values'
                ],
                plan: [
                    ['Introduction', 'What the graph shows, about whom, where and over what period (1 sentence).'],
                    ['Overview', 'The overall direction of the lines and which group stands out (no figures).'],
                    ['Paragraph 1', 'Lines with similar trends or the most striking ones: start, peak, end.'],
                    ['Paragraph 2', 'The remaining lines and comparisons between groups.']
                ],
                template: [
                    'The line graph illustrates [what] in [where] over the period from [year] to [year].',
                    'Overall, [main trend], and [most striking group] [its feature].',
                    'In [year], [group 1] stood at [figure]. Over the following years, this figure [trend], reaching [figure] in [year].',
                    'By contrast, [group 2] [trend] from [figure] to [figure].'
                ],
                tips: [
                    'Do not describe every line for every year: choose the start, the end, the peaks and the dips.',
                    'If there are many lines, group similar ones: “the two older groups”.',
                    'Past years take the Past Simple. If the graph shows the future (a forecast), use is expected / projected to.'
                ]
            },
            recognize: ['Общее направление каждой линии: растёт, падает, стабильна', 'Самая высокая и самая низкая линии', 'Пики, спады и точки пересечения', 'Начальное и конечное значения'],
            question: 'The graph below shows the average number of hours per week that people in one country spent using the internet, by age group, between 2005 and 2025. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
            chart: { type: 'line', unit: 'hours per week', facts: {
                cmp: 'in {c}, people aged {a} spent more time online than people aged {b}.',
                top: 'in {c}, people aged {a} spent the most time online.',
                up: 'internet use among people aged {a} rose between {c0} and {c1}.',
                down: 'internet use among people aged {a} fell between {c0} and {c1}.' }, title: 'Hours per week spent online, by age group', head: ['Age group', '2005', '2010', '2015', '2020', '2025'], rows: [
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
            en: {
                ru: 'Bar chart (comparison)',
                recognize: [
                    'The highest and the lowest bars',
                    'Which category leads in each group',
                    'Unusual exceptions to the overall picture',
                    'Whether there is time on an axis: then you also describe changes'
                ],
                plan: [
                    ['Introduction', 'What the chart compares, where and when.'],
                    ['Overview', 'What is most popular overall and which country or group stands out.'],
                    ['Paragraph 1', 'The first 1–2 categories: the leader, the others, the gap.'],
                    ['Paragraph 2', 'The remaining category and exceptions to the overall picture.']
                ],
                template: [
                    'The bar chart compares [what] in [where] in [year].',
                    'Overall, [what is more popular], whereas [exception].',
                    '[Country/group] had the highest rate of [what], at [figure], compared with [figure] in [another] and just [figure] in [a third].',
                    '[Category] showed a different pattern: [description with figures].'
                ],
                tips: [
                    'Group the data by category or by country, whichever is more logical, but do not jump between them.',
                    'Vary the figures: 90% → nine out of ten, 52% → just over half.',
                    'respectively saves repetition: The figures were 78% and 55% respectively.'
                ]
            },
            recognize: ['Самые высокие и самые низкие столбцы', 'Какая категория лидирует в каждой группе', 'Необычные исключения из общей картины', 'Есть ли время на оси: тогда описываешь ещё и изменения'],
            question: 'The chart below shows the percentage of households in three countries that owned a car, a computer and a pet in 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
            chart: { type: 'bar', unit: '%', facts: {
                names: { Car: 'cars', Computer: 'computers', Pet: 'pets' },
                cmp: 'in {c}, {a} were more common than {b}.',
                top: 'in {c}, {a} were the most common of the three items.',
                cmpCol: '{a} were more common in {c} than in {d}.' }, title: 'Households owning each item, 2020 (%)', head: ['Item', 'Country A', 'Country B', 'Country C'], rows: [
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
                '*The bar chart compares* how common car, computer and pet ownership was in three countries in 2020, measured as *the proportion of* households owning each item.',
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
            en: {
                ru: 'Pie charts (proportions)',
                recognize: [
                    'The largest and the smallest share',
                    'What changed between the charts (if there are several)',
                    'What stayed the same',
                    'Shares that are easy to name in words: a quarter, a third, a half'
                ],
                plan: [
                    ['Introduction', 'What the charts show, where and for which years.'],
                    ['Overview', 'The main change (for example, a new leader) and what did not change.'],
                    ['Paragraph 1', 'Large shares and how they changed.'],
                    ['Paragraph 2', 'Small shares: small changes or stability.']
                ],
                template: [
                    'The pie charts illustrate the proportion of [what] in [where] in [year] and [year].',
                    'Overall, [main change], while [what did not change].',
                    'In [year], [category] accounted for the biggest share, at [figure]. By [year], however, [change].',
                    'The remaining categories changed only slightly: [details].'
                ],
                tips: [
                    'Pie charts are about proportions: accounted for, made up, the largest share — not about amounts.',
                    'Two charts for different years: compare what grew, what shrank and what stayed the same.',
                    'The shares add up to 100%: do not write that “all categories grew”.'
                ]
            },
            recognize: ['Самая большая и самая маленькая доля', 'Что изменилось между диаграммами (если их несколько)', 'Что осталось прежним', 'Доли, которые удобно назвать словами: четверть, треть, половина'],
            question: 'The pie charts show how a typical household in one city spent its monthly budget in 2000 and in 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
            chart: { type: 'pie', facts: {
                names: { Housing: 'housing', Food: 'food', Transport: 'transport', Entertainment: 'entertainment', Other: 'other expenses' },
                cmp: 'in {c}, households spent a larger share of their budget on {a} than on {b}.',
                top: 'in {c}, {a} accounted for the largest share of spending.',
                up: 'the share of spending on {a} rose between {c0} and {c1}.',
                down: 'the share of spending on {a} fell between {c0} and {c1}.' }, title: 'Share of monthly household spending (%)', head: ['Category', '2000', '2020'], rows: [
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
            en: {
                ru: 'Table',
                recognize: [
                    'The largest and the smallest numbers',
                    'Overall growth or decline across the rows',
                    'Exceptions: a row that behaves differently',
                    'You do not have to mention every number'
                ],
                plan: [
                    ['Introduction', 'What the table shows, where and when.'],
                    ['Overview', 'The leader, the biggest change, the exception.'],
                    ['Paragraph 1', 'Rows that grew.'],
                    ['Paragraph 2', 'Rows that fell or stayed stable.']
                ],
                template: [
                    'The table shows [what] in [where] in [years].',
                    'Overall, [leader] was the most popular [what], and [row] saw the most significant growth. In contrast, [exception].',
                    '[Row 1] attracted [figure] in [year], and this number rose steadily to [figure] in [year].',
                    '[Row 2], by contrast, saw a gradual decline from [figure] to [figure].'
                ],
                tips: [
                    'A table seems “all important”, but choose the key points: the highest and lowest values and the biggest changes.',
                    'Round where it makes sense: 420,000 → just over 400,000.',
                    'Do not rewrite the table in words row by row: group by trends.'
                ]
            },
            recognize: ['Самые большие и самые маленькие числа', 'Общий рост или снижение по строкам', 'Исключения: строка, которая ведёт себя иначе', 'Не обязательно упоминать каждое число'],
            question: 'The table below shows the number of visitors (in thousands) to four museums in one city in 2010, 2015 and 2020. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
            chart: { type: 'table', facts: {
                names: { 'Science Museum': 'the Science Museum', 'Art Gallery': 'the Art Gallery', 'History Museum': 'the History Museum', "Children's Museum": "the Children's Museum" },
                cmp: 'in {c}, {a} attracted more visitors than {b}.',
                top: 'in {c}, {a} was the most visited museum.',
                up: 'visitor numbers at {a} rose between {c0} and {c1}.',
                down: 'visitor numbers at {a} fell between {c0} and {c1}.' }, title: 'Museum visitors (thousands)', head: ['Museum', '2010', '2015', '2020'], rows: [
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
                '*The table gives information about* how many people visited four museums in a single city in three separate years: 2010, 2015 and 2020.',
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
            en: {
                ru: 'Process (stages)',
                recognize: [
                    'How many stages there are',
                    'Where the process starts and where it ends',
                    'Whether it is a cycle or a linear process',
                    'Whether it is a natural or a manufacturing process'
                ],
                plan: [
                    ['Introduction', 'What the diagram shows (1 sentence).'],
                    ['Overview', 'How many stages, where it starts and where it ends.'],
                    ['Paragraph 1', 'The first half of the stages, in order.'],
                    ['Paragraph 2', 'The second half of the stages, to the end of the process.']
                ],
                template: [
                    'The diagram illustrates the process by which [what].',
                    'Overall, there are [number] stages in the process, beginning with [first stage] and ending with [last stage].',
                    'First, [stage 1, passive]. Once [stage 2], [stage 3]. Next, [stage 4].',
                    'In the following stage, [stage 5]. Finally, [last stage].'
                ],
                tips: [
                    'The key grammar for a process is the Present Simple passive: is collected, are washed.',
                    'An overview without figures: how many stages, where it starts and where it ends.',
                    'Vary the sequence linkers: First, Next, Once, after which, Finally.'
                ]
            },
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
                '*The diagram shows how* empty glass bottles are collected and turned into new ones.',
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
            en: {
                ru: 'Maps (changes)',
                recognize: [
                    'What disappeared, what appeared, what changed',
                    'What stayed the same',
                    'The overall nature of the changes: the town became residential, greener, industrial…',
                    'Where things are: north, south, by the river, in the centre'
                ],
                plan: [
                    ['Introduction', 'What the maps show and for which years.'],
                    ['Overview', 'The overall nature of the changes and what stayed the same.'],
                    ['Paragraph 1', 'The biggest changes in one part of the town.'],
                    ['Paragraph 2', 'The other changes, saying where they are.']
                ],
                template: [
                    'The maps illustrate the changes that have taken place in [where] between [year] and [year / today].',
                    'Overall, [overall nature of the changes]. [What], however, has remained unchanged.',
                    'The most noticeable change is [where], where [what] has been replaced by [what].',
                    'In [where], [what] has been converted into [what]. Meanwhile, [other changes].'
                ],
                tips: [
                    'Comparing “then and now”: Present Perfect passive (has been built). If both maps are in the past: Past Simple passive (was built).',
                    'Say where things are: to the north of, next to, opposite, in the south-east corner.',
                    'The overview gives the overall nature of the changes, not a list of every building.'
                ]
            },
            recognize: ['Что исчезло, что появилось, что изменилось', 'Что осталось прежним', 'Общий характер перемен: город стал жилым, зелёным, промышленным…', 'Где находятся объекты: север, юг, у реки, в центре'],
            question: 'The maps below show the town of Riverton in 2000 and today. Summarise the information by selecting and reporting the main features, and make comparisons where relevant.',
            chart: { type: 'map', title: 'Riverton: changes since 2000', plan: { w: 280, h: 210, items: [
                { x: 0, y: 95, w: 280, h: 22, kind: 'water', label: 'River', lx: 40 },
                { x: 10, y: 10, w: 110, h: 75, before: ['farm', 'Farmland'], after: ['housing', 'Housing estate'], ly: 22 },
                { x: 40, y: 50, w: 50, h: 24, before: null, after: ['school', 'School'] },
                { x: 165, y: 50, w: 105, h: 40, before: ['factory', 'Factory'], after: ['park', 'Riverside park'] },
                { x: 168, y: 24, w: 40, h: 20, before: null, after: ['cafe', 'Café'] },
                { x: 10, y: 130, w: 110, h: 60, before: ['parking', 'Car park'], after: ['shop', 'Shopping\ncentre'] },
                { x: 165, y: 130, w: 105, h: 70, kind: 'forest', label: 'Forest' },
                { x: 130, y: 0, w: 14, afterW: 22, h: 210, kind: 'road', label: 'Main road' },
                { x: 152, y: 0, w: 6, h: 210, before: null, after: ['lane', ''] }
            ] }, head: ['Area', '2000', 'Today'], rows: [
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
    // близкие по смыслу фразы / слова: в тренажёрах они не бывают вариантами друг к другу
    syn: [
        ['over the period from … to …', 'over the period', 'throughout the period', 'remained the most popular … throughout the period'],
        ['to stand at', 'to account for', 'to make up', 'to take up'],
        ['the opposite was true for…', 'By contrast,…', '…, whereas…', '…, while…'],
        ['followed a similar pattern', 'similar to', 'the same as'],
        ['remains unchanged', 'to remain unchanged', 'to remain stable'],
        ['a downward trend', 'a gradual decline'], ['an upward trend', 'a steady increase'],
        ['Overall,…', 'In general,…', 'At a glance,…'],
        ['Finally,…', 'At the end of the period,…'],
        // Band 7: замены, которые подходят к тем же предложениям
        ['increased', 'soared'], ['rapidly', 'considerably'], ['remained stable', 'levelled off']
    ],

    sets: [
        {
            id: 'w1a_intro', icon: '🚪', title: 'Вступление', desc: 'Перефразировать задание',
            en: {
                title: 'Introduction',
                desc: 'Paraphrase the task',
                note: 'Do not copy the task: change the verb (shows → illustrates) and restructure the sentence (the number of people who… → how many people…).'
            },
            note: 'Не копируй задание: замени глагол (shows → illustrates), перестрой предложение (the number of people who… → how many people…).',
            items: [
                { p: 'The graph illustrates…', ru: 'График показывает…', ex: '*The graph illustrates* changes in car ownership between 1990 and 2020.' },
                { p: 'The chart compares…', ru: 'Диаграмма сравнивает…', ex: '*The chart compares* the spending of three age groups.' },
                { p: 'The table gives information about…', ru: 'Таблица содержит данные о…', ex: '*The table gives information about* visitor numbers at four museums.' },
                { p: 'The diagram shows how…', ru: 'Схема показывает, как…', ex: '*The diagram shows how* glass bottles are recycled.' },
                { p: 'The maps depict the changes…', ru: 'Карты изображают изменения…', ex: '*The maps depict the changes* in a town centre since 1990.', b: 7 },
                { p: 'the proportion of…', ru: 'доля…', ex: 'The chart shows *the proportion of* students who work part-time.' },
                { p: 'the number of…', ru: 'количество (исчисляемых)…', ex: 'The graph shows *the number of* tourists visiting the city.' },
                { p: 'the amount of…', ru: 'количество (неисчисляемого)…', ex: 'The chart compares *the amount of* water used by households.', n: 'amount — с неисчисляемыми (water, money), number — с исчисляемыми (people, cars).', en: { n: 'amount goes with uncountable nouns (water, money), number with countable ones (people, cars).' } },
                { p: 'over the period from … to …', ru: 'за период с … по …', ex: 'Sales grew *over the period from* 2000 to 2020.' },
                { p: 'in terms of…', ru: 'по показателю…, с точки зрения…', ex: 'The countries are compared *in terms of* energy use.', b: 7 },
                { p: 'broken down by…', ru: 'с разбивкой по…', ex: 'The figures are *broken down by* age and gender.', b: 7 },
                { p: 'measured in…', ru: 'измеряется в…', ex: 'Production is *measured in* millions of tonnes.' }
            ]
        },
        {
            id: 'w1a_overview', icon: '🔭', title: 'Обзор (Overview)', desc: 'Главное без цифр',
            en: {
                title: 'Overview',
                desc: 'The main points without figures',
                note: 'The overview is 1–2 sentences about the most noticeable trends, without figures. Without it, Task Achievement is usually no higher than 5.'
            },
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
            en: {
                title: 'Rise',
                desc: 'Verbs and nouns for going up'
            },
            items: [
                { p: 'to rise', ru: 'расти (о цифрах)', ex: 'The number of cyclists *rose* from 2,000 to 5,000.' },
                { p: 'to increase', ru: 'увеличиваться', ex: 'Sales *increased* from 200 to 350 units.' },
                { p: 'to grow', ru: 'расти, разрастаться', ex: 'The population *grew* from 3 to 4 million.' },
                { p: 'to climb', ru: 'ползти вверх', ex: 'Prices *climbed* to a record high of $90.' },
                { p: 'to soar', ru: 'взлететь', ex: 'Online sales *soared* from 5% to 40% after 2015.', b: 7 },
                { p: 'to surge', ru: 'резко подскочить', ex: 'Demand *surged* from 10,000 to 60,000 units in one summer.', b: 7 },
                { p: 'to double', ru: 'удвоиться', ex: 'The number of students *doubled* from 300 to 600.' },
                { p: 'to reach a peak of', ru: 'достичь пика в', ex: 'Visitor numbers *reached a peak of* 2 million in 2019.' },
                { p: 'a rise in', ru: 'рост (чего-то)', ex: 'There was *a rise in* unemployment, from 5% to 8%.', n: 'a rise IN something (в чём), a rise OF 5% (на сколько).', en: { n: 'a rise IN something (what is rising), a rise OF 5% (by how much).' } },
                { p: 'an upward trend', ru: 'тенденция к росту', ex: 'Car sales showed *an upward trend*, climbing every year.' },
                { p: 'to recover', ru: 'восстановиться', ex: 'Tourism *recovered* after 2021, returning to its earlier level.' },
                { p: 'to pick up', ru: 'пойти вверх после спада', ex: 'Sales *picked up* again in the final quarter, after a weak summer.' }
            ]
        },
        {
            id: 'w1a_down', icon: '📉', title: 'Снижение и стабильность', desc: 'Падение, колебания, без изменений',
            en: {
                title: 'Fall and stability',
                desc: 'Falling, fluctuating, no change'
            },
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
            en: {
                title: 'How much and how fast',
                desc: 'Adverbs and adjectives of change',
                note: 'The same idea in two ways: rose sharply (verb + adverb) = there was a sharp rise (adjective + noun). Alternate between them.'
            },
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
            en: {
                title: 'Comparison',
                desc: 'More, less, the same'
            },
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
            en: {
                title: 'Proportions and percentages',
                desc: 'A quarter, a third, the majority',
                note: 'Vary figures with words: 25% → a quarter, 52% → just over half, 90% → nine out of ten.'
            },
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
                { p: 'percentage points', ru: 'процентные пункты', ex: 'The rate fell by five *percentage points*, from 20% to 15%.', n: 'С 20% до 15% — падение на 5 процентных пунктов, но на 25 процентов.', b: 7, en: { n: 'From 20% to 15% is a fall of 5 percentage points, but of 25 per cent.' } },
                { p: 'percentage', ru: 'процентная доля', ex: 'The chart shows the *percentage* of adults who smoke.', n: 'После числа — per cent (20 per cent, 20%), без числа — percentage.', en: { n: 'After a number: per cent (20 per cent, 20%); without a number: percentage.' } }
            ]
        },
        {
            id: 'w1a_approx', icon: '🎯', title: 'Приблизительно', desc: 'Около, чуть больше, почти',
            en: {
                title: 'Approximately',
                desc: 'About, just over, almost'
            },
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
            en: {
                title: 'Time and forecasts',
                desc: 'Periods, points in time, the future',
                note: 'Past years take the Past Simple. «К 2020 году уже» (by 2020 it had already…) takes the Past Perfect (had reached). The future on a chart: is expected / projected to.'
            },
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
            en: {
                title: 'Process',
                desc: 'Stages and the passive',
                note: 'Processes take the Present Simple passive: is collected, are washed. What is done matters, not who does it.'
            },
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
            en: {
                title: 'Maps and location',
                desc: 'What was built, demolished, where',
                note: 'Comparing “then and now”: Present Perfect passive (has been built). If both maps are in the past: Past Simple passive (was built).'
            },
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
        { g: 'style', bad: 'In my opinion, this happened because people became richer.', good: 'Car ownership rose from 40% to 70% over the period.', why: 'В Task 1 нет мнений и догадок о причинах: только то, что видно на графике.', en: { why: 'Task 1 has no opinions or guesses about causes: only what the chart shows.' } },
        { g: 'style', bad: 'In 2000 it was 20, in 2005 it was 25, in 2010 it was 30, in 2015 it was 35.', good: 'The figure rose steadily, from 20 in 2000 to 35 in 2015.', why: 'Не перечисляй все цифры подряд: опиши тенденцию и ключевые точки.', en: { why: 'Do not list every figure in a row: describe the trend and the key points.' } },
        { g: 'style', bad: 'In conclusion, I think the graph is very interesting.', good: 'Overall, internet use increased in all age groups.', why: 'Вместо «заключения» с оценкой нужен обзор главных тенденций.', en: { why: 'Instead of a “conclusion” with your judgement, you need an overview of the main trends.' } },
        { g: 'style', bad: 'The graph below shows the average number of hours per week that people spent using the internet.', good: 'The line graph illustrates how many hours a week people spent online.', why: 'Вступление перефразируют: слова, скопированные из задания, не засчитываются.', en: { why: 'The introduction is paraphrased: words copied from the task do not count.' } },
        { g: 'style', bad: 'Sales increased, then increased again and then increased more.', good: 'Sales increased, rose again and then climbed to a peak.', why: 'Повтор одного глагола — бедный словарь. Разнообразь глаголы трендов.', en: { why: 'Repeating one verb shows a poor vocabulary. Vary the trend verbs.' } },
        { g: 'style', bad: 'There was a huge jump in sales!', good: 'There was a significant rise in sales.', why: 'Разговорные слова и восклицания не подходят для отчёта.', en: { why: 'Informal words and exclamations do not suit a report.' } },
        { g: 'style', bad: 'Overall, sales rose from 200 to 350, and prices fell from £5 to £3.', good: 'Overall, sales rose while prices fell.', why: 'В обзоре цифр нет: только общая картина. Цифры — в абзацах с деталями.', en: { why: 'The overview has no figures, only the big picture. Figures go in the detail paragraphs.' } },
        { g: 'error', bad: 'The number of people increased on 20%.', good: 'The number of people increased by 20%.', why: 'На сколько — by: increased by 20%.', en: { why: 'By how much: by, so increased by 20% (not on, from «на 20%»).' } },
        { g: 'error', bad: 'It rose from 10% until 30%.', good: 'It rose from 10% to 30%.', why: 'from … to, а не until.', en: { why: 'from … to, not until («до»).' } },
        { g: 'error', bad: 'There was an increase of unemployment.', good: 'There was an increase in unemployment.', why: 'increase in — в чём; increase of 5% — на сколько.', en: { why: 'increase in: what is rising; increase of 5%: by how much.' } },
        { g: 'error', bad: 'The amount of people using buses fell.', good: 'The number of people using buses fell.', why: 'people исчисляемые: the number of.', en: { why: 'people is countable: the number of.' } },
        { g: 'error', bad: 'In 2010 the sales increase sharply.', good: 'In 2010, sales increased sharply.', why: 'Прошлые годы — прошедшее время.', en: { why: 'Past years take the past tense.' } },
        { g: 'error', bad: 'The percent of students fell.', good: 'The percentage of students fell.', why: 'Без числа — percentage. per cent только после числа.', en: { why: 'Without a number: percentage. per cent only after a number.' } },
        { g: 'error', bad: 'In 1990 year, the figure was low.', good: 'In 1990, the figure was low.', why: 'Калька «в 1990 году»: year не добавляют.', en: { why: 'A word-for-word translation of «в 1990 году»: do not add year.' } },
        { g: 'error', bad: 'The most popular was car.', good: 'The car was the most popular form of transport.', why: 'Нужны артикль и полное подлежащее.', en: { why: 'You need an article and a full subject.' } },
        { g: 'error', bad: 'The factory was demolished and built a park.', good: 'The factory was demolished and a park was built.', why: 'Во второй части тоже пассив: парк построили, а не он построил.', en: { why: 'The second part is passive too: the park was built, it did not build anything.' } },
        { g: 'error', bad: 'Sales reached the peak of 500 in 2019.', good: 'Sales reached a peak of 500 in 2019.', why: 'reach a peak of — с артиклем a.', en: { why: 'reach a peak of, with the article a.' } }
    ],

    // ---------- Конструктор: сочетания слов ----------
    // ok — все подходящие слова, bad — точно неверные (в вопросе «лишнее» нужно ≥3 ok)
    colloc: [
        { ex: 'There was a ___ rise in sales.', ok: ['sharp', 'steady', 'slight', 'dramatic', 'gradual'], bad: ['loud', 'tall', 'heavy', 'wide'] },
        { ex: 'There was a ___ fall in profits.', ok: ['sharp', 'slight', 'dramatic', 'steady'], bad: ['tall', 'heavy', 'loud', 'wide'] },
        { ex: 'Sales rose ___ between 2010 and 2015.', ok: ['sharply', 'steadily', 'slightly', 'dramatically', 'gradually'], bad: ['highly', 'loudly', 'heavily', 'largely'] },
        { ex: 'The number of visitors fell ___ after 2018.', ok: ['sharply', 'slightly', 'dramatically', 'steadily'], bad: ['highly', 'loudly', 'deeply', 'lowly'] },
        { ex: 'Visitor numbers reached a ___ of 2 million in 2019.', ok: ['peak', 'high', 'maximum'], bad: ['top', 'roof', 'summit'] },
        { ex: 'Prices hit a ___ of $2 in March.', ok: ['low', 'high', 'peak'], bad: ['bottom', 'base', 'deep'] },
        { ex: 'The price remained ___ at £3.', ok: ['stable', 'constant', 'steady', 'unchanged'], bad: ['calm', 'quiet', 'silent', 'still'] },
        { ex: 'There was a ___ increase in exports.', ok: ['significant', 'considerable', 'marked', 'modest'], bad: ['tall', 'heavy', 'wide', 'deep'] },
        { ex: 'Housing took up a ___ proportion of the budget.', ok: ['large', 'small', 'significant', 'high'], bad: ['tall', 'heavy', 'wide', 'thick'] },
        { ex: 'After 2015, growth levelled ___ at around 50%.', ok: ['off', 'out'], bad: ['up', 'down', 'away'] },
        { ex: 'Temperatures fluctuated ___ 10 and 15 degrees.', ok: ['between'], bad: ['among', 'from', 'within'] },
        { ex: 'Unemployment decreased ___ 2%.', ok: ['by'], bad: ['on', 'with', 'for'] },
        { ex: 'There was a sharp rise ___ unemployment.', ok: ['in'], bad: ['of', 'on', 'at'] },
        { ex: 'There was a slight ___ in sales in May.', ok: ['dip', 'drop', 'decline', 'fall', 'rise'], bad: ['down', 'low', 'reduce'] },
        { ex: 'Car sales showed an upward ___.', ok: ['trend'], bad: ['way', 'road', 'walk'] },
        { ex: 'The ___ of people using buses fell.', ok: ['number'], bad: ['amount', 'quantity', 'sum'] },
        { ex: 'The ___ of water used by households rose.', ok: ['amount', 'volume', 'quantity'], bad: ['number', 'count', 'many'] },
        { ex: 'Food accounted ___ 30% of spending.', ok: ['for'], bad: ['to', 'of', 'with'] },
        { ex: 'Cars remained popular ___ the period.', ok: ['throughout', 'over', 'during'], bad: ['along', 'on', 'among'] },
        { ex: 'The old factory was ___ to make way for housing.', ok: ['demolished', 'knocked down', 'pulled down'], bad: ['broken', 'crashed', 'fallen'] },
        { ex: 'The car park has been converted ___ a shopping centre.', ok: ['into'], bad: ['in', 'onto', 'at'] },
        { ex: 'A new school was built ___ the north of the river.', ok: ['to'], bad: ['at', 'on', 'for'] },
        { ex: 'After that, the bottles are ___ to remove dirt.', ok: ['washed', 'cleaned', 'rinsed'], bad: ['washing', 'wash', 'cleaning'] },
        { ex: 'In 2015, online sales ___ shop sales for the first time.', ok: ['overtook', 'exceeded', 'surpassed'], bad: ['overcame', 'overdid', 'overlooked'] }
    ],

    // ---------- Конструктор: чем начать предложение ----------
    linkers: {
        en: {
            groups: {
                contrast: 'Contrast',
                similarity: 'Similarity',
                sequence: 'Next stage of a process',
                overview: 'Overview (the main point)'
            }
        },
        groups: {
            contrast: ['Противопоставление', ['By contrast', 'In contrast', 'However']],
            similarity: ['Сходство', ['Similarly', 'Likewise']],
            sequence: ['Следующий этап процесса', ['Next', 'After that', 'Subsequently']],
            overview: ['Обзор (главное)', ['Overall', 'In general']]
        },
        items: [
            { a: 'Car ownership rose steadily in Country A.', b: '___, it fell sharply in Country B.', rel: 'contrast' },
            { a: 'The number of cyclists doubled in the north.', b: '___, cycling became twice as popular in the south.', rel: 'similarity' },
            { a: 'First, the bottles are sorted by colour.', b: '___, they are washed to remove labels and dirt.', rel: 'sequence' },
            { a: 'The line graph shows internet use by age group from 2005 to 2025.', b: '___, internet use increased in every age group.', rel: 'overview', n: 'Обзор идёт сразу после вступления: главная тенденция без цифр.', en: { n: 'The overview comes right after the introduction: the main trend without figures.' } },
            { a: 'Spending on housing grew from 25% to 35%.', b: '___, the share spent on food fell to 20%.', rel: 'contrast' },
            { a: 'Sales of tea rose by around 10% over the period.', b: '___, coffee sales increased by roughly the same amount.', rel: 'similarity' },
            { a: 'The glass is melted in a furnace.', b: '___, it is poured into moulds.', rel: 'sequence' },
            { a: 'The table compares visitor numbers at four museums.', b: '___, the Science Museum was the most popular throughout the period.', rel: 'overview' },
            { a: 'Most museums gained visitors between 2010 and 2020.', b: '___, the Art Gallery lost visitors.', rel: 'contrast' },
            { a: 'In 2000, a quarter of the budget went on housing.', b: '___, food took up a similar proportion.', rel: 'similarity' },
            { a: 'The tea leaves are picked by hand.', b: '___, they are dried in the sun for two days.', rel: 'sequence' },
            { a: 'The maps show the changes in Riverton since 2000.', b: '___, the town has become more residential.', rel: 'overview' },
            { a: 'Men spent about five hours a week on sport.', b: '___, women spent only three hours.', rel: 'contrast' },
            { a: 'The clay is shaped into bricks.', b: '___, the bricks are fired in a kiln.', rel: 'sequence' }
        ]
    },

    // ---------- Конструктор: найди ошибку ----------
    // [неверно|верно] — слово с ошибкой и исправление; [слово|] — лишнее слово
    errors: [
        { s: 'The number of tourists increased [on|by] 20%.', why: 'На сколько — by: increased by 20%.', en: { why: 'By how much: by, so increased by 20% (not on, from «на 20%»).' } },
        { s: 'Prices rose from £2 [until|to] £5.', why: 'from … to, а не until.', en: { why: 'from … to, not until («до»).' } },
        { s: 'There was a sharp rise [of|in] unemployment.', why: 'a rise in — в чём; a rise of 5% — на сколько.', en: { why: 'a rise in: what is rising; a rise of 5%: by how much.' } },
        { s: 'The [amount|number] of cars on the roads doubled.', why: 'cars исчисляемые: the number of.', en: { why: 'cars is countable: the number of.' } },
        { s: 'In 2010, sales [increase|increased] sharply.', why: 'Прошлый год — прошедшее время.', en: { why: 'A past year takes the past tense.' } },
        { s: 'Coal consumption fell [sharp|sharply] after 1990.', why: 'К глаголу — наречие: fell sharply.', en: { why: 'A verb takes an adverb: fell sharply.' } },
        { s: 'The [percent|percentage] of smokers dropped.', why: 'Без числа — percentage; per cent только после числа.', en: { why: 'Without a number: percentage; per cent only after a number.' } },
        { s: 'Sales reached [the|a] peak of 500 units in 2019.', why: 'reach a peak of — с артиклем a.', en: { why: 'reach a peak of, with the article a.' } },
        { s: 'There was a [slightly|slight] fall in profits.', why: 'К существительному — прилагательное: a slight fall.', en: { why: 'A noun takes an adjective: a slight fall.' } },
        { s: 'Food accounted [to|for] 30% of spending.', why: 'account for.', en: { why: 'account for.' } },
        { s: 'Temperatures fluctuated [among|between] 10 and 15 degrees.', why: 'between … and.', en: { why: 'between … and.' } },
        { s: 'After that, the bottles are [wash|washed] to remove dirt.', why: 'Пассив: are + третья форма — are washed.', en: { why: 'Passive: are + past participle, so are washed.' } },
        { s: 'Spending on transport remained [stabile|stable] at 15%.', why: 'stable — без i (калька с «стабильный»).', en: { why: 'stable, without i (from «стабильный»).' } },
        { s: 'The graph [illustrate|illustrates] changes in energy use.', why: 'The graph — он: illustrates.', en: { why: 'The graph is “it”: illustrates.' } },
        { s: 'In 1990 [year|], the figure was very low.', why: 'Калька «в 1990 году»: year не добавляют.', en: { why: 'A word-for-word translation of «в 1990 году»: do not add year.' } },
        { s: 'The old factory was demolished and a park [built|was built].', why: 'Во второй части тоже пассив: a park was built.', en: { why: 'The second part is passive too: a park was built.' } }
    ],

    // ---------- Конструктор: переделай форму ----------
    transform: {
        title: 'Переделай форму',
        en: {
            title: 'Change the form',
            desc: 'One idea in two ways: verb + adverb (rose sharply) ↔ adjective + noun (a sharp rise). Alternating between them helps you avoid repetition.',
            toB: 'Rewrite it with an adjective + noun',
            toA: 'Rewrite it with a verb + adverb'
        },
        desc: 'Одна мысль двумя способами: глагол + наречие (rose sharply) ↔ прилагательное + существительное (a sharp rise). Чередуя их, вы не повторяетесь.',
        toB: 'Перепишите через прилагательное + существительное',
        toA: 'Перепишите через глагол + наречие',
        items: [
            { a: 'Sales rose sharply in 2010.', b: 'There was a sharp rise in sales in 2010.',
              wa: ['Sales rose sharp in 2010.', 'Sales raised sharply in 2010.'], wb: ['There was a sharply rise in sales in 2010.', 'There was a sharp raise of sales in 2010.'] },
            { a: 'The number of visitors fell slightly.', b: 'There was a slight fall in the number of visitors.',
              wa: ['The number of visitors fell slight.', 'The number of visitors fallen slightly.'], wb: ['There was a slightly fall in the number of visitors.', 'There was a slight falling of the number of visitors.'] },
            { a: 'Prices increased steadily.', b: 'There was a steady increase in prices.',
              wa: ['Prices increased steady.', 'Prices steady increased.'], wb: ['There was a steadily increase in prices.', 'There was a steady increasing of prices.'] },
            { a: 'Unemployment decreased gradually.', b: 'There was a gradual decrease in unemployment.',
              wa: ['Unemployment decreased gradual.', 'Unemployment was decreasing gradual.'], wb: ['There was a gradually decrease in unemployment.', 'There was a gradual decreasing in unemployment.'] },
            { a: 'Car sales dropped dramatically.', b: 'There was a dramatic drop in car sales.',
              wa: ['Car sales dropped dramatic.', 'Car sales dramatic dropped.'], wb: ['There was a dramatically drop in car sales.', 'There was a dramatic dropping on car sales.'] },
            { a: 'Exports grew significantly.', b: 'There was significant growth in exports.',
              wa: ['Exports grew significant.', 'Exports growed significantly.'], wb: ['There was a significant grow in exports.', 'There was significantly growth in exports.'], n: 'growth — неисчисляемое: there was significant growth, без a.', en: { n: 'growth is uncountable: there was significant growth, without a.' } },
            { a: 'Demand declined considerably.', b: 'There was a considerable decline in demand.',
              wa: ['Demand declined considerable.', 'Demand was declined considerably.'], wb: ['There was a considerably decline in demand.', 'There was a considerable declining of demand.'] },
            { a: 'The population increased rapidly.', b: 'There was a rapid increase in the population.',
              wa: ['The population increased rapid.', 'The population rapid increased.'], wb: ['There was a rapidly increase in the population.', 'There was a rapid increasing in the population.'] },
            { a: 'Profits fell sharply after 2015.', b: 'Profits saw a sharp fall after 2015.',
              wa: ['Profits fell sharp after 2015.', 'Profits fallen sharply after 2015.'], wb: ['Profits saw a sharply fall after 2015.', 'Profits saw a sharp falling after 2015.'], n: 'saw a sharp fall — ещё один способ: подлежащее + saw / experienced + прилагательное + существительное.', en: { n: 'saw a sharp fall is another option: subject + saw / experienced + adjective + noun.' } },
            { a: 'Usage rose marginally.', b: 'There was a marginal rise in usage.',
              wa: ['Usage rose marginal.', 'Usage raised marginally.'], wb: ['There was a marginally rise in usage.', 'There was a marginal raise in usage.'], n: 'rise (рост) и raise (поднимать что-то) — разные слова: цифры rise, а не raise.', en: { n: 'rise (go up) and raise (lift something) are different words: figures rise, they do not raise.' } },
            { a: 'Spending climbed steadily.', b: 'There was a steady climb in spending.',
              wa: ['Spending climbed steady.', 'Spending was climbed steadily.'], wb: ['There was a steadily climb in spending.', 'There was a steady climbing of spending.'] },
            { a: 'The figure dipped slightly in May.', b: 'There was a slight dip in the figure in May.',
              wa: ['The figure dipped slight in May.', 'The figure was dipped slightly in May.'], wb: ['There was a slightly dip in the figure in May.', 'There was a slight dipping of the figure in May.'] }
        ]
    }
};
