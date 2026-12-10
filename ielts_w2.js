// ielts_w2.js — контент вкладки «🎓 IELTS», блок Writing Task 2 (эссе).
// Тексты оригинальные (не из материалов Cambridge / British Council / IDP).
// Формат фразы: { p: шаблон, ru: перевод, ex: пример (*…* — ключевая часть, её прячет тренажёр «Вставь пропуск»),
//   n: заметка (необязательно), b: 7 — фраза уровня band 7+ (необязательно) }.
// Варианты-ловушки тренажёр берёт из ключевых частей других наборов с тем же регистром первой буквы
// (с заглавной — начало предложения, со строчной — середина).
window.IELTS_SKILLS = window.IELTS_SKILLS || {};
window.IELTS_SKILLS.w2 = {
    id: 'w2',
    icon: '📝',
    title: 'Writing Task 2',
    sub: 'Эссе: шаблоны, фразы, лексика',
    en: {
        sub: 'Essay: templates, phrases, vocabulary'
    },

    // ---------- О задании ----------
    guide: {
        en: {
            facts: [
                ['⏱', '40 minutes', 'Task 2 carries twice as much weight as Task 1 in the Writing score, so it is better to start with it.'],
                ['📏', '250+ words', 'If you write fewer words, your score goes down. 260–300 is ideal: there is no point writing more, and the risk of mistakes grows.'],
                ['📊', '4 criteria', 'Each one is a quarter of the score. Good ideas will not save you if the language is weak, and vice versa.'],
                ['🧱', '4–5 paragraphs', 'Introduction, 2–3 body paragraphs with arguments, conclusion. One main idea per paragraph.']
            ],
            timePlan: [
                ['5 min', 'Read the question twice, decide on the essay type and underline every part of the task. Sketch a plan: position, 2 arguments, examples.'],
                ['30 min', 'Write to the plan: introduction → body paragraphs → conclusion. Do not rewrite it neatly: there is no time for a rough draft.'],
                ['5 min', 'Check articles, -s endings, tenses, subject–verb agreement and spelling.']
            ],
            checklist: [
                'I answered every part of the question',
                'My position is clear in the introduction and matches the conclusion',
                '4–5 paragraphs, one main idea in each',
                'Arguments are explained and supported with examples',
                'At least 250 words',
                'No contractions (don\'t, it\'s) or informal words',
                'Linkers are varied and used where they fit, not in every sentence',
                'Articles, -s, tenses and spelling are checked'
            ]
        },
        facts: [
            ['⏱', '40 минут', 'Task 2 весит в оценке за Writing вдвое больше, чем Task 1, поэтому начинать лучше с него.'],
            ['📏', 'От 250 слов', 'Если слов меньше, балл снижают. Оптимально 260–300: больше писать нет смысла, растёт риск ошибок.'],
            ['📊', '4 критерия', 'Каждый даёт четверть оценки. Хорошие идеи не спасут, если страдает язык, и наоборот.'],
            ['🧱', '4–5 абзацев', 'Вступление, 2–3 абзаца с аргументами, заключение. Одна главная мысль на абзац.']
        ],
        criteria: [
            { code: 'TR', title: 'Task Response', ru: 'Ответ на задание',
              en: {
                  ru: 'Answering the task',
                  b4: 'The answer only partly addresses the task or is in the wrong format. The position is unclear and the main ideas are hard to find: they are repeated or not supported.',
                  b5: 'The task is only partly covered. There is a position, but it is not consistent. There are few ideas, they are hardly developed, there are irrelevant details, and there may be no conclusion.',
                  b6: 'All parts of the question are answered, but some ideas are poorly developed and the position is vague in places.',
                  b7: 'All parts of the question are covered, the position is clear throughout, and the main ideas are developed and supported with examples.',
                  b8: 'All parts of the question are covered fully and relevantly, the position is clear, and the ideas are well developed and convincingly supported. Only occasionally is something covered a little less well.',
                  b9: 'The task is covered fully and in depth: a clear, consistent position, every idea fully developed and exactly on topic.'
              },
              b4: 'Ответ касается задания лишь отчасти или не в том формате. Позиция неясна, главные мысли трудно найти: они повторяются или ничем не подкреплены.',
              b5: 'Задание раскрыто частично. Позиция есть, но выражена непоследовательно. Мыслей мало, они почти не развиты, есть лишние детали, вывода может не быть.',
              b6: 'Ответил на все части вопроса, но некоторые мысли развиты слабо, позиция местами размыта.',
              b7: 'Все части вопроса раскрыты, позиция ясна от начала до конца, главные мысли развиты и подкреплены примерами.',
              b8: 'Все части вопроса раскрыты полно и по делу, позиция ясная, идеи хорошо развиты и убедительно подкреплены. Лишь изредка что-то раскрыто чуть слабее.',
              b9: 'Задание раскрыто полностью и глубоко: ясная последовательная позиция, каждая мысль развита до конца и точно по теме.' },
            { code: 'CC', title: 'Coherence & Cohesion', ru: 'Логика и связность',
              en: {
                  ru: 'Logic and linking',
                  b4: 'There are ideas, but they come in no clear order and there is no line of reasoning. Linkers are repetitive or wrong; there are no paragraphs, or the paragraphing is confusing.',
                  b5: 'There is some organisation, but the overall line is not always clear. There are too few or too many linkers, with mistakes and repetition; paragraphs are poor or missing.',
                  b6: 'The text is logical on the whole, but linkers are used mechanically or with mistakes, and paragraphing is not always successful.',
                  b7: 'Ideas follow a logical order, each paragraph has a clear central idea, and there are many different linkers used appropriately.',
                  b8: 'Everything is logically organised, linkers are used confidently and without strain, and paragraphing is good. Lapses are rare.',
                  b9: 'The linking is so natural that you do not notice it. Paragraphs are flawless, and the text reads easily from beginning to end.'
              },
              b4: 'Мысли есть, но идут без явного порядка, линии рассуждения не видно. Связки однообразные или неверные, абзацев нет или деление на них сбивает с толку.',
              b5: 'Какая-то организация есть, но общая линия видна не всегда. Связок мало или слишком много, бывают ошибки и повторы, абзацы неудачные или их нет.',
              b6: 'Текст в целом логичен, но связки используются механически или с ошибками, деление на абзацы не всегда удачно.',
              b7: 'Мысли идут в логичном порядке, у каждого абзаца ясная центральная идея, связок много разных и они стоят к месту.',
              b8: 'Всё выстроено логично, связки используются уверенно и без нажима, абзацы оформлены удачно. Недочёты единичные.',
              b9: 'Связность настолько естественная, что её не замечаешь. Абзацы безупречны, текст читается легко от начала до конца.' },
            { code: 'LR', title: 'Lexical Resource', ru: 'Словарный запас',
              en: {
                  ru: 'Vocabulary',
                  b4: 'Only the most basic words, often repeated or used with the wrong meaning. Many mistakes in spelling and word forms, which in places make the text hard to understand.',
                  b5: 'Vocabulary is barely enough for the task. Noticeable mistakes in spelling and word forms, which sometimes make the idea hard to follow.',
                  b6: 'Vocabulary is enough for the task, but there is repetition and there are mistakes in word choice that sometimes affect understanding.',
                  b7: 'There are less common words and collocations, with an awareness of style. Mistakes in vocabulary are rare.',
                  b8: 'A wide, flexible vocabulary that conveys precise shades of meaning. Uncommon words and collocations are used well, with only the occasional inaccurate word choice.',
                  b9: 'A very wide vocabulary, used naturally and precisely. The only mistakes are rare slips.'
              },
              b4: 'Только самые простые слова, они часто повторяются или не подходят по смыслу. Много ошибок в написании и формах слов, местами они мешают понять текст.',
              b5: 'Словаря едва хватает для задания. Заметные ошибки в написании и формах слов, иногда из-за них трудно понять мысль.',
              b6: 'Словаря хватает для задания, но есть повторы и ошибки в выборе слов, которые иногда мешают пониманию.',
              b7: 'Есть менее частые слова и устойчивые сочетания, видно чувство стиля. Ошибки в словах редкие.',
              b8: 'Широкий и гибкий словарь, точно передаёт оттенки смысла. Редкие слова и сочетания к месту, лишь изредка неточность в выборе слова.',
              b9: 'Очень широкий словарь, слова использованы естественно и точно. Ошибки — только редкие случайные описки.' },
            { code: 'GRA', title: 'Grammatical Range & Accuracy', ru: 'Грамматика',
              en: {
                  ru: 'Grammar',
                  b4: 'Very few different structures and almost no complex sentences. Mistakes are frequent, including punctuation.',
                  b5: 'A limited range of structures. There are complex sentences, but they contain noticeably more mistakes than simple ones. Frequent mistakes make reading difficult.',
                  b6: 'A mix of simple and complex sentences, but the complex ones often contain mistakes.',
                  b7: 'A variety of complex structures, with many sentences completely error-free.',
                  b8: 'A wide range of structures, with most sentences error-free. Only occasional inaccuracies.',
                  b9: 'A full range of structures used flexibly and accurately. Mistakes are very rare, like slips of the tongue.'
              },
              b4: 'Очень мало разных конструкций, сложных предложений почти нет. Ошибки частые, в том числе в пунктуации.',
              b5: 'Набор конструкций ограничен. Сложные предложения есть, но в них заметно больше ошибок, чем в простых. Частые ошибки мешают читать.',
              b6: 'Есть и простые, и сложные предложения, но в сложных часто ошибки.',
              b7: 'Разнообразные сложные конструкции, многие предложения совсем без ошибок.',
              b8: 'Широкий набор конструкций, большинство предложений без ошибок. Встречаются лишь отдельные неточности.',
              b9: 'Полный набор конструкций, использованы гибко и точно. Ошибки единичные, как случайные оговорки.' }
        ],
        timePlan: [
            ['5 мин', 'Прочитай вопрос дважды, определи тип эссе, подчеркни все части задания. Набросай план: позиция, 2 аргумента, примеры.'],
            ['30 мин', 'Пиши по плану: вступление → абзацы → заключение. Не переписывай начисто, черновика не будет.'],
            ['5 мин', 'Проверь: артикли, окончания -s, времена, согласование подлежащего и сказуемого, орфографию.']
        ],
        checklist: [
            'Ответил на каждую часть вопроса',
            'Позиция видна во вступлении и совпадает с заключением',
            '4–5 абзацев, в каждом одна главная мысль',
            'Аргументы объяснены и подкреплены примерами',
            'Не меньше 250 слов',
            'Нет сокращений (don\'t, it\'s) и разговорных слов',
            'Связки разные и стоят к месту, а не в каждом предложении',
            'Проверены артикли, -s, времена и орфография'
        ]
    },

    // ---------- Типы эссе ----------
    types: [
        {
            id: 'opinion', icon: '🙋', title: 'Opinion', ru: 'Своё мнение (agree / disagree)',
            en: {
                ru: 'Your opinion (agree / disagree)',
                plan: [
                    ['Introduction', 'Paraphrase the topic and state clearly straight away whether you agree or not (2–3 sentences).'],
                    ['Paragraph 1', 'The first argument for your position: idea → explanation → example.'],
                    ['Paragraph 2', 'The second argument. You can acknowledge the opposite view and show why it is weaker.'],
                    ['Conclusion', 'Restate your position in other words and briefly recall the main arguments.']
                ],
                template: [
                    'It is often argued that [topic]. I strongly believe that [your position], for the reasons outlined below.',
                    'Firstly, [argument 1]. This is because [explanation]. For example, [example].',
                    'Furthermore, [argument 2]. Admittedly, [opposite view]. However, [why you are still right].',
                    'In conclusion, I firmly hold the view that [position in other words], because [summary of arguments].'
                ],
                tips: [
                    'Your position must be the same in the introduction, the body paragraphs and the conclusion.',
                    'You can agree partly, but then say so directly in the introduction.',
                    '“To what extent” means “how far”: writing “I agree” is not enough, you need to show the degree of agreement.'
                ]
            },
            recognize: ['To what extent do you agree or disagree?', 'Do you agree or disagree?', 'What is your opinion?'],
            question: 'Some people believe that university education should be free for all students. To what extent do you agree or disagree?',
            plan: [
                ['Вступление', 'Перефразируй тему и сразу чётко скажи, согласен ты или нет (2–3 предложения).'],
                ['Абзац 1', 'Первый аргумент в пользу твоей позиции: мысль → объяснение → пример.'],
                ['Абзац 2', 'Второй аргумент. Можно признать противоположное мнение и показать, почему оно слабее.'],
                ['Заключение', 'Повтори позицию другими словами и кратко напомни главные аргументы.']
            ],
            template: [
                'It is often argued that [тема]. I strongly believe that [твоя позиция], for the reasons outlined below.',
                'Firstly, [аргумент 1]. This is because [объяснение]. For example, [пример].',
                'Furthermore, [аргумент 2]. Admittedly, [противоположное мнение]. However, [почему ты всё равно прав].',
                'In conclusion, I firmly hold the view that [позиция другими словами], because [итог аргументов].'
            ],
            sample: [
                '*It is often argued that* higher education should be provided without charge to every student, regardless of their background. *I strongly believe that* this policy would benefit both individuals and society as a whole, *for the reasons outlined below*.',
                '*Firstly*, free higher education would create equal opportunities. At present, many talented young people from low-income families decide not to apply to university because they cannot afford tuition fees or are afraid of graduating with large debts. This is unfair, since ability rather than wealth should determine who receives a degree. Countries *such as* Germany, where public universities charge no tuition fees, show that removing this barrier allows students from all social groups to study. *In addition*, a free system would encourage more adults to retrain later in life, when changing careers often requires a new qualification.',
                '*Furthermore*, society as a whole gains from a better-educated population. Graduates *tend to* earn higher salaries, pay more in taxes and are less likely to depend on social welfare. *Admittedly*, funding free tuition would place a considerable burden on taxpayers. *However*, *I would argue that* this is a long-term investment rather than a cost, because a skilled workforce drives innovation and economic growth. *Moreover*, much of the money spent today is likely to return to the state through higher tax revenues in the future.',
                '*In conclusion*, *I firmly hold the view that* university education should be free for all. *Not only* would it give every young person a fair chance to succeed, but it would also strengthen the economy *in the long run*, which is a price worth paying.'
            ],
            tips: [
                'Позиция должна быть одной и той же во вступлении, в абзацах и в заключении.',
                'Согласиться можно и частично, но тогда скажи это прямо уже во вступлении.',
                '«To what extent» значит «насколько»: недостаточно написать «I agree», нужно показать степень согласия.'
            ]
        },
        {
            id: 'discussion', icon: '⚖️', title: 'Discussion', ru: 'Обсудить две точки зрения',
            en: {
                ru: 'Discuss two points of view',
                plan: [
                    ['Introduction', 'Paraphrase both points of view and briefly say which one you support.'],
                    ['Paragraph 1', 'The first point of view and its arguments (without your own judgement).'],
                    ['Paragraph 2', 'The second point of view and its arguments. Usually this is the one you agree with: explain why.'],
                    ['Conclusion', 'Sum up both sides and restate your opinion.']
                ],
                template: [
                    'There is an ongoing debate about whether [question]. While some people believe that [view 1], others argue that [view 2]. In my view, [your position].',
                    'On the one hand, supporters of [view 1] claim that [argument]. This is because [explanation]. For instance, [example].',
                    'On the other hand, those who believe [view 2] point out that [argument]. I agree with this view, since [your reason].',
                    'To sum up, although there are valid arguments on both sides, I believe that [position].'
                ],
                tips: [
                    'Give each point of view its own paragraph of roughly equal length.',
                    'If the task says “give your own opinion”, your opinion must appear in the introduction and the conclusion.',
                    'Do not mix arguments for both sides in one paragraph: this lowers the coherence score.'
                ]
            },
            recognize: ['Discuss both views and give your own opinion.', 'Discuss both these views.'],
            question: 'Some people think that children should start school at a very early age, while others believe they should not begin formal education until they are older. Discuss both views and give your own opinion.',
            plan: [
                ['Вступление', 'Перефразируй обе точки зрения и кратко скажи, какую поддерживаешь ты.'],
                ['Абзац 1', 'Первая точка зрения и её аргументы (без своей оценки).'],
                ['Абзац 2', 'Вторая точка зрения и её аргументы. Обычно здесь та, с которой ты согласен: объясни почему.'],
                ['Заключение', 'Подведи итог обеих сторон и повтори своё мнение.']
            ],
            template: [
                'There is an ongoing debate about whether [вопрос]. While some people believe that [мнение 1], others argue that [мнение 2]. In my view, [твоя позиция].',
                'On the one hand, supporters of [мнение 1] claim that [аргумент]. This is because [объяснение]. For instance, [пример].',
                'On the other hand, those who believe [мнение 2] point out that [аргумент]. I agree with this view, since [твоя причина].',
                'To sum up, although there are valid arguments on both sides, I believe that [позиция].'
            ],
            sample: [
                '*There is an ongoing debate about whether* children should begin formal schooling at the age of four or five, or wait until they are six or seven. *While some people believe that* an early start gives children an academic advantage, *others argue that* young children learn best through play. *In my view*, the second approach is more beneficial.',
                '*On the one hand*, *supporters of* early schooling *claim that* the first years of life are the best time to develop basic reading and counting skills. Children who learn to read early may gain confidence and find later studies easier. *In addition*, early schooling can be a practical solution for working parents, who might otherwise struggle to find affordable childcare. Supporters also note that a structured daily routine prepares children for the discipline of later school years.',
                '*On the other hand*, those who favour a later start *point out that* formal lessons can put unnecessary pressure on very young children. At this age, play is not a waste of time; *on the contrary*, it helps children develop social skills, creativity and the ability to concentrate. *There is evidence that* children who start school later often catch up quickly and are less likely to lose interest in learning. I agree with this view, since a love of learning matters more in the long term than an early ability to read.',
                '*To sum up*, *although* both sides have valid arguments, I believe that children should spend their early years learning through play, and that formal education should begin a little later, when they are emotionally ready for it.'
            ],
            tips: [
                'Каждой точке зрения отдельный абзац, примерно равный по объёму.',
                'Если в задании есть «give your own opinion», мнение должно прозвучать во вступлении и в заключении.',
                'Не смешивай в одном абзаце аргументы обеих сторон: это снижает балл за связность.'
            ]
        },
        {
            id: 'problem', icon: '🛠', title: 'Problem – Solution', ru: 'Причины (проблемы) и решения',
            en: {
                ru: 'Causes (problems) and solutions',
                plan: [
                    ['Introduction', 'Paraphrase the problem and say that you will look at causes and solutions.'],
                    ['Paragraph 1', 'Two causes (or problems), each with an explanation.'],
                    ['Paragraph 2', 'Solutions: ideally one for each cause you named. Who should do what, and how.'],
                    ['Conclusion', 'Briefly restate the causes and the main solutions.']
                ],
                template: [
                    'One of the most pressing issues in [where] today is [problem]. This essay will examine the main causes of this problem and suggest some possible solutions.',
                    'One of the main causes of [problem] is [cause 1]. This leads to [consequence]. Another factor is [cause 2], which [explanation].',
                    'An effective way to tackle this issue would be to [solution 1]. This could be achieved by [how]. In addition, [solution 2] would go a long way towards [result].',
                    'In conclusion, [problem] is mainly caused by [causes]. However, if [solutions], the situation could be significantly improved.'
                ],
                tips: [
                    'Answer both questions in the task: if only one is covered, the Task Response score drops sharply.',
                    'Solutions should respond to the causes you named, not be general words.',
                    'Be specific: who acts (the government, schools, companies), what they do and how.'
                ]
            },
            recognize: ['What are the causes of this? What solutions can you suggest?', 'What problems does this cause? How can they be solved?', 'Why is this happening? What can be done about it?'],
            question: 'In many cities around the world, traffic congestion is becoming a serious problem. What are the main causes of this, and what measures could be taken to tackle it?',
            plan: [
                ['Вступление', 'Перефразируй проблему и скажи, что рассмотришь причины и решения.'],
                ['Абзац 1', 'Две причины (или проблемы), каждая с объяснением.'],
                ['Абзац 2', 'Решения: лучше по одному на каждую названную причину. Кто, что и как должен сделать.'],
                ['Заключение', 'Кратко повтори причины и главные решения.']
            ],
            template: [
                'One of the most pressing issues in [где] today is [проблема]. This essay will examine the main causes of this problem and suggest some possible solutions.',
                'One of the main causes of [проблема] is [причина 1]. This leads to [следствие]. Another factor is [причина 2], which [объяснение].',
                'An effective way to tackle this issue would be to [решение 1]. This could be achieved by [как]. In addition, [решение 2] would go a long way towards [результат].',
                'In conclusion, [проблема] is mainly caused by [причины]. However, if [решения], the situation could be significantly improved.'
            ],
            sample: [
                '*One of the most pressing issues* in many cities today is traffic congestion. Long queues of cars waste time, increase stress and pollute the air, affecting millions of commuters every day. *This essay will* examine the main causes of this problem and suggest some measures that could reduce it.',
                '*One of the main causes of* congestion is the rapid growth in car ownership. As people become wealthier, more of them choose to drive rather than use buses or trains, which are often slow and overcrowded. In many countries, a car is also still seen as a symbol of status and success. Another factor is the way many cities are planned. When homes, offices and shops are far apart, residents have little choice but to travel by car, and *this leads to* heavy traffic at peak times.',
                '*An effective way to tackle this issue* would be to make public transport faster, cheaper and more reliable. *This could be achieved by* creating dedicated bus lanes and investing in modern metro systems. *In addition*, introducing a charge for driving in city centres *would go a long way towards* discouraging unnecessary journeys. Employers could also help by allowing flexible working hours, so that fewer people travel at the same time. In the long term, planners should also design neighbourhoods where people can reach work and services on foot or by bicycle.',
                '*In conclusion*, traffic congestion is largely the result of rising car ownership and poor urban planning. *However*, if governments invest in public transport and discourage the use of private cars, the situation could be significantly improved.'
            ],
            tips: [
                'Ответь на оба вопроса задания: если раскрыт только один, балл за Task Response резко падает.',
                'Решения должны отвечать на названные причины, а не быть общими словами.',
                'Конкретика: кто действует (правительство, школы, компании), что делает и как.'
            ]
        },
        {
            id: 'advdis', icon: '➕➖', title: 'Advantages – Disadvantages', ru: 'Преимущества и недостатки',
            en: {
                ru: 'Advantages and disadvantages',
                plan: [
                    ['Introduction', 'Paraphrase the topic and answer straight away which side outweighs the other.'],
                    ['Paragraph 1', 'Advantages, with explanations and examples.'],
                    ['Paragraph 2', 'Disadvantages. If the advantages outweigh them for you, show why the drawbacks matter less or how to reduce them.'],
                    ['Conclusion', 'Restate your answer to the question of which side outweighs the other.']
                ],
                template: [
                    'Nowadays, a growing number of people [trend]. Although this trend has some drawbacks, I believe that its benefits [outweigh / do not outweigh] them.',
                    'The main advantage of [trend] is that [advantage 1]. Furthermore, [advantage 2]. For example, [example].',
                    'On the other hand, one major drawback of [trend] is [disadvantage]. However, this problem can be [how to reduce it].',
                    'In conclusion, while [trend] has some disadvantages, I believe that its advantages are more significant.'
                ],
                tips: [
                    'In a question with “outweigh”, you must say which side outweighs the other. Simply listing pros and cons is not enough.',
                    'If the question only asks “What are the advantages and disadvantages?”, your opinion is optional, but the paragraphs should be balanced.'
                ]
            },
            recognize: ['Do the advantages of this outweigh the disadvantages?', 'What are the advantages and disadvantages of this?'],
            question: 'Today, more and more people work from home instead of going to an office. Do the advantages of this trend outweigh the disadvantages?',
            plan: [
                ['Вступление', 'Перефразируй тему и сразу ответь, что перевешивает.'],
                ['Абзац 1', 'Преимущества с объяснением и примерами.'],
                ['Абзац 2', 'Недостатки. Если плюсы у тебя перевешивают, покажи, почему минусы менее важны или как их смягчить.'],
                ['Заключение', 'Повтори ответ на вопрос «что перевешивает».']
            ],
            template: [
                'Nowadays, a growing number of people [тренд]. Although this trend has some drawbacks, I believe that its benefits [outweigh / do not outweigh] them.',
                'The main advantage of [тренд] is that [плюс 1]. Furthermore, [плюс 2]. For example, [пример].',
                'On the other hand, one major drawback of [тренд] is [минус]. However, this problem can be [как смягчить].',
                'In conclusion, while [тренд] has some disadvantages, I believe that its advantages are more significant.'
            ],
            sample: [
                '*Nowadays, a growing number of* employees work from home for at least part of the week, a trend that has accelerated with the spread of fast internet connections. *Although* this trend has some drawbacks, I believe that its benefits clearly *outweigh* them.',
                '*The main advantage of* remote work is that it saves a great deal of time and money. Instead of spending an hour or more commuting each day, employees can use this time to rest, exercise or be with their families. *Furthermore*, many people find that they are more productive at home, where there are fewer interruptions from colleagues. Parents, *in particular*, find it easier to combine their careers with childcare. Employers also benefit, as they can reduce the cost of renting large offices and hire talented staff who live far away.',
                '*On the other hand*, *one major drawback of* working from home is the risk of isolation. Without daily contact with colleagues, some employees may feel lonely and less involved in their team. Younger staff may also miss out on informal learning from more experienced colleagues. *In addition*, it can be difficult to separate work from private life when the office is also the living room. *However*, these problems can be reduced. Many companies now organise regular meetings in the office, and workers can set clear working hours to protect their free time.',
                '*In conclusion*, while remote work has some disadvantages, such as isolation and the blurring of work and home life, these can be managed. *On balance*, the time saved and the greater flexibility make this trend a positive one for both employees and employers.'
            ],
            tips: [
                'В вопросе с «outweigh» обязательно скажи, что перевешивает. Просто перечислить плюсы и минусы мало.',
                'Если спрашивают только «What are the advantages and disadvantages?», своё мнение не обязательно, но абзацы должны быть сбалансированы.'
            ]
        },
        {
            id: 'twopart', icon: '❓❓', title: 'Two-part question', ru: 'Два прямых вопроса',
            en: {
                ru: 'Two direct questions',
                plan: [
                    ['Introduction', 'Paraphrase the topic and briefly answer both questions.'],
                    ['Paragraph 1', 'A full answer to the first question.'],
                    ['Paragraph 2', 'A full answer to the second question.'],
                    ['Conclusion', 'Restate both answers in other words.']
                ],
                template: [
                    'In recent years, [trend] has become increasingly common. This is mainly due to [reason], and I believe it is a largely [positive / negative] development.',
                    'There are several reasons why [trend]. The main reason is that [reason 1]. Moreover, [reason 2].',
                    'In my view, this is a [positive / negative] development because [argument]. For instance, [example]. That said, [reservation].',
                    'To sum up, [trend] is mainly caused by [reasons]. Overall, I believe its effects are [evaluation].'
                ],
                tips: [
                    'Answer each question in a separate paragraph, in the same order as in the task.',
                    'Both answers should already appear in the introduction.'
                ]
            },
            recognize: ['Why is this the case? Is this a positive or negative development?', 'What are the reasons for this? How can it be changed?'],
            question: 'Many people today spend a large part of their free time on social media. Why is this the case? Is this a positive or negative development?',
            plan: [
                ['Вступление', 'Перефразируй тему и коротко ответь на оба вопроса.'],
                ['Абзац 1', 'Развёрнутый ответ на первый вопрос.'],
                ['Абзац 2', 'Развёрнутый ответ на второй вопрос.'],
                ['Заключение', 'Повтори оба ответа другими словами.']
            ],
            template: [
                'In recent years, [тренд] has become increasingly common. This is mainly due to [причина], and I believe it is a largely [positive / negative] development.',
                'There are several reasons why [тренд]. The main reason is that [причина 1]. Moreover, [причина 2].',
                'In my view, this is a [positive / negative] development because [аргумент]. For instance, [пример]. That said, [оговорка].',
                'To sum up, [тренд] is mainly caused by [причины]. Overall, I believe its effects are [оценка].'
            ],
            sample: [
                '*In recent years*, spending free time on social media *has become increasingly common*. This is mainly due to the convenience of smartphones and the way these platforms are designed to keep users engaged. *In my view*, this is a largely negative development.',
                'There are several reasons why people spend so much time online. The main reason is that social media is always available: almost everyone carries a smartphone, so it takes only a second to check the latest posts. *Moreover*, these apps are deliberately designed to hold users\' attention. Endless feeds, notifications and "likes" encourage people to keep scrolling, often for far longer than they intended. Another factor is loneliness: for many people, online contact feels like an easy substitute for real social life.',
                '*I would argue that* this trend is mainly harmful. Time spent scrolling is time that could be used for exercise, hobbies or face-to-face conversations. *Research suggests that* heavy use of social media is linked to anxiety and poor sleep, especially among teenagers. Constant comparison with the carefully edited lives of others can also damage self-esteem. *That said*, these platforms are not entirely negative. They allow people to stay in touch with friends abroad and to find communities that share their interests. *However*, these benefits do not require hours of use every day.',
                '*To sum up*, people spend a great deal of time on social media because it is easily accessible and designed to hold their attention. *Overall*, I believe this is a negative development, *although* moderate use can bring some advantages, such as staying in touch with distant friends.'
            ],
            tips: [
                'Ответь на каждый вопрос в отдельном абзаце и в том же порядке, что в задании.',
                'Оба ответа должны прозвучать уже во вступлении.'
            ]
        }
    ],

    // ---------- Фразы по функциям ----------
    // близкие по смыслу фразы / слова: в тренажёрах они не бывают вариантами друг к другу
    syn: [
        ['It is often argued that…', 'It is widely believed that…', 'Some people believe that…', 'It is commonly assumed that…', 'There are those who…', 'It could be argued that…'],
        ['To some extent, I agree that…, but…', 'To a certain extent,…', 'I am inclined to agree that…'],
        ['In general,…', 'Overall,…', 'All things considered,…', 'Taking everything into account,…', 'On balance,…', 'In conclusion,…', 'To sum up,…'],
        ['It is undeniable that…', 'It is clear that…'],
        ['Finally,…', 'Ultimately,…'],
        ['One of the main reasons for this is…', 'One of the main causes of … is…', 'This problem stems from…', '… is largely due to …', '… can be attributed to …'],
        ['… poses a serious threat to…', '… has a detrimental effect on…', '… has a significant impact on …'],
        ['This trend has both benefits and drawbacks.', '… is a double-edged sword.', 'to weigh up the pros and cons of…'],
        ['For this reason,…', 'For the reasons outlined above,…', 'Therefore,…', 'Thus,…'],
        ['It is true that…, but…', 'Admittedly,…', 'While I accept that…, I believe…', 'While it may be true that…,'],
        ['In my view,…', 'From my perspective,…', 'It seems to me that…', 'My own view is that…', 'I would argue that…'],
        // Band 7: замены, которые подходят к тем же предложениям
        ['harmful', 'severe'], ['crucial', 'beneficial'], ['improve', 'transform'], ['purchase', 'obtain'],
        ['investigate', 'determine', 'discuss', 'tackle'], ['launch', 'establish'], ['prevent', 'eliminate', 'tackle', 'reduce'],
        ['certain', 'evident'], ['hazardous', 'challenging'],
        ['investigate', 'examine', 'consider', 'monitor', 'discuss'], ['opt for', 'purchase'], ['deteriorate', 'decline'], ['expand', 'rise'],
        ['significant', 'substantial', 'crucial'], ['immense', 'severe', 'substantial'], ['rapidly', 'considerably'], ['widespread', 'evident'],
        ['accessible', 'affordable'], ['damage', 'exacerbate'], ['concern', 'pressing issue'],
        ['individuals', 'elderly people', 'children', 'people on low incomes'],
        ['numerous', 'an increasing number of', 'the majority of people', 'a wide range of'],
        // лексика по темам: почти одинаковые по смыслу
        ['to be addicted to', 'to rely heavily on'], ['a sedentary lifestyle', 'physical inactivity'], ['to commit a crime', 'to break the law'],
        ['urbanisation', 'to migrate to cities'], ['cultural diversity', 'a melting pot']
    ],

    sets: [
        {
            id: 'w2_intro', icon: '🚪', title: 'Вступление', desc: 'Как начать эссе и перефразировать тему',
            en: {
                title: 'Introduction',
                desc: 'How to start an essay and paraphrase the topic',
                note: 'Do not copy the question word for word: the examiner does not count copied words. Paraphrase it in your own words.'
            },
            note: 'Не переписывай вопрос дословно: экзаменатор не засчитывает скопированные слова. Перефразируй своими словами.',
            items: [
                { p: 'It is often argued that…', ru: 'Часто утверждают, что…', ex: '*It is often argued that* university education should be free for everyone.' },
                { p: 'There is an ongoing debate about whether…', ru: 'Продолжаются споры о том, стоит ли…', ex: '*There is an ongoing debate about whether* children should own smartphones.' },
                { p: 'In recent years, … has become increasingly common.', ru: 'В последние годы … становится всё более распространённым.', ex: 'In recent years, working from home *has become increasingly common*.' },
                { p: 'Nowadays, a growing number of people…', ru: 'Сегодня всё больше людей…', ex: 'Nowadays, *a growing number of* people choose to live alone.' },
                { p: 'It is widely believed that…', ru: 'Многие считают, что…', ex: '*It is widely believed that* technology makes our lives easier.' },
                { p: 'Opinions differ as to whether…', ru: 'Мнения расходятся в вопросе, стоит ли…', ex: '*Opinions differ as to whether* zoos should exist at all.', b: 7 },
                { p: 'The question of whether … is a controversial one.', ru: 'Вопрос о том, … остаётся спорным.', ex: 'The question of whether animals should be used in research *is a controversial one*.' },
                { p: '… has sparked considerable debate.', ru: '… вызвало широкие споры.', ex: 'The rise of artificial intelligence *has sparked considerable debate*.', b: 7 },
                { p: 'This trend has both benefits and drawbacks.', ru: 'У этой тенденции есть и плюсы, и минусы.', ex: 'This trend has both *benefits and drawbacks*, which I will examine below.' },
                { p: 'This essay will discuss…', ru: 'В этом эссе будут рассмотрены…', ex: '*This essay will discuss* both sides of the argument before reaching a conclusion.' },
                { p: 'One of the most pressing issues today is…', ru: 'Одна из самых острых проблем сегодня — …', ex: '*One of the most pressing issues* facing cities today is air pollution.', b: 7 },
                { p: 'Many people are concerned about…', ru: 'Многих беспокоит…', ex: '*Many people are concerned about* the impact of social media on teenagers.' },
                { p: 'With the rapid development of…', ru: 'С быстрым развитием…', ex: '*With the rapid development of* technology, many traditional jobs are disappearing.' },
                { p: 'It is undeniable that…', ru: 'Нельзя отрицать, что…', ex: '*It is undeniable that* tourism brings money to local communities.' }
            ]
        },
        {
            id: 'w2_thesis', icon: '🙋', title: 'Своё мнение', desc: 'Тезис: что думаешь ты',
            en: {
                title: 'Your opinion',
                desc: 'Thesis: what you think',
                note: 'In an Opinion essay, your position must already be stated in the introduction. “I think” in every paragraph is a sign of a poor vocabulary: vary the wording.'
            },
            note: 'В эссе типа Opinion позицию нужно высказать уже во вступлении. «I think» в каждом абзаце — признак бедного словаря: чередуй формулировки.',
            items: [
                { p: 'I strongly believe that…', ru: 'Я твёрдо убеждён, что…', ex: '*I strongly believe that* governments should invest more in public transport.' },
                { p: 'In my view,…', ru: 'На мой взгляд,…', ex: '*In my view*, the benefits of this policy far outweigh its costs.' },
                { p: 'I am inclined to agree that…', ru: 'Я склонен согласиться, что…', ex: '*I am inclined to agree that* exams are not the best way to assess students.', b: 7 },
                { p: 'I completely disagree with the idea that…', ru: 'Я совершенно не согласен с тем, что…', ex: '*I completely disagree with the idea that* older people cannot learn new skills.' },
                { p: 'To some extent, I agree that…, but…', ru: 'В какой-то мере я согласен, что…, но…', ex: '*To some extent*, I agree, but I believe the issue is more complex.' },
                { p: 'This essay will argue that…', ru: 'В этом эссе я докажу, что…', ex: '*This essay will argue that* healthcare should be free for everyone.' },
                { p: 'From my perspective,…', ru: 'С моей точки зрения,…', ex: '*From my perspective*, children benefit greatly from learning a second language.' },
                { p: 'I would argue that…', ru: 'Я бы сказал, что…', ex: '*I would argue that* public libraries are more important than ever.', b: 7 },
                { p: 'It seems to me that…', ru: 'Мне кажется, что…', ex: '*It seems to me that* fast food should be taxed more heavily.' },
                { p: 'I firmly hold the view that…', ru: 'Я твёрдо придерживаюсь мнения, что…', ex: '*I firmly hold the view that* education should be free at every level.', b: 7 },
                { p: 'While I accept that…, I believe…', ru: 'Хотя я признаю, что…, я считаю…', ex: '*While I accept that* cars are convenient, I believe cities should limit their use.', b: 7 },
                { p: 'I am in favour of…', ru: 'Я выступаю за…', ex: 'Personally, *I am in favour of* a four-day working week.' },
                { p: 'I am opposed to…', ru: 'Я против…', ex: 'Personally, *I am opposed to* banning homework completely.' },
                { p: 'My own view is that…', ru: 'Моя собственная позиция такова: …', ex: '*My own view is that* both approaches have value.' }
            ]
        },
        {
            id: 'w2_add', icon: '➕', title: 'Порядок и добавление', desc: 'Перечислить аргументы и добавить новый',
            en: {
                title: 'Sequence and addition',
                desc: 'List arguments and add a new one',
                note: 'Firstly / Secondly are good for starting a paragraph, but do not number every sentence: the examiner lowers the score for mechanical linking.'
            },
            note: 'Firstly / Secondly хороши для начала абзаца, но не нумеруй каждое предложение: экзаменатор снижает балл за механические связки.',
            items: [
                { p: 'Firstly,…', ru: 'Во-первых,…', ex: '*Firstly*, free education would give everyone equal opportunities.' },
                { p: 'Secondly,…', ru: 'Во-вторых,…', ex: '*Secondly*, smaller classes allow teachers to give each student more attention.' },
                { p: 'To begin with,…', ru: 'Начнём с того, что…', ex: '*To begin with*, it is important to define what we mean by success.' },
                { p: 'First and foremost,…', ru: 'Прежде всего,…', ex: '*First and foremost*, safety must be the top priority.' },
                { p: 'In addition,…', ru: 'Кроме того,…', ex: '*In addition*, regular exercise improves mental health.' },
                { p: 'Furthermore,…', ru: 'Более того,…', ex: '*Furthermore*, remote work saves employees hours of commuting each week.' },
                { p: 'Moreover,…', ru: 'Помимо этого,…', ex: '*Moreover*, public transport produces far less pollution than private cars.' },
                { p: 'Another key point is that…', ru: 'Ещё один важный момент: …', ex: '*Another key point is that* online courses are often cheaper.' },
                { p: 'A further advantage is that…', ru: 'Ещё одно преимущество в том, что…', ex: '*A further advantage is that* flexible hours reduce stress.' },
                { p: 'Not only does…, but it also…', ru: 'Не только…, но и…', ex: '*Not only* does recycling reduce waste, but it also saves energy.', n: 'После Not only в начале предложения порядок слов как в вопросе: Not only does it…', b: 7, en: { n: 'After Not only at the start of a sentence, the word order is like a question: Not only does it…' } },
                { p: 'Equally important is…', ru: 'Не менее важно…', ex: '*Equally important is* the role of parents in a child\'s education.', b: 7 },
                { p: 'Along with…,', ru: 'Наряду с…,', ex: '*Along with* lower costs, online shopping offers greater choice.' },
                { p: 'Similarly,…', ru: 'Аналогично,…', ex: '*Similarly*, many young people prefer streaming to traditional television.' },
                { p: 'Finally,…', ru: 'Наконец,…', ex: '*Finally*, tourism helps to preserve local traditions.' }
            ]
        },
        {
            id: 'w2_contrast', icon: '↔️', title: 'Контраст и уступка', desc: 'Противопоставить и признать чужой довод',
            en: {
                title: 'Contrast and concession',
                desc: 'Contrast ideas and acknowledge the other side',
                note: 'A concession (Admittedly…, However…) shows mature argument: you see the counter-argument and respond to it.'
            },
            note: 'Уступка (Admittedly…, However…) показывает зрелую аргументацию: ты видишь контрдовод и отвечаешь на него.',
            items: [
                { p: 'However,…', ru: 'Однако,…', ex: 'Cars are convenient. *However*, they are a major source of pollution.' },
                { p: 'On the one hand,…', ru: 'С одной стороны,…', ex: '*On the one hand*, big cities offer more job opportunities.' },
                { p: 'On the other hand,…', ru: 'С другой стороны,…', ex: '*On the other hand*, living in the countryside can be isolating.' },
                { p: 'Nevertheless,…', ru: 'Тем не менее,…', ex: 'The plan is expensive. *Nevertheless*, it would save money in the long run.' },
                { p: 'Although…,', ru: 'Хотя…,', ex: '*Although* tourism creates jobs, it can damage the environment.' },
                { p: 'Despite the fact that…', ru: 'Несмотря на то что…', ex: '*Despite the fact that* fast food is unhealthy, many people eat it every day.' },
                { p: 'In spite of…', ru: 'Несмотря на…', ex: '*In spite of* the high cost, many families choose private schools.', n: 'После in spite of / despite идёт существительное, а не целое предложение.', en: { n: 'In spite of / despite are followed by a noun, not a whole clause.' } },
                { p: 'In contrast,…', ru: 'В отличие от этого,…', ex: 'Older people often prefer newspapers. *In contrast*, the young get their news online.' },
                { p: '…, whereas…', ru: '…, тогда как…', ex: 'Some students learn best alone, *whereas* others need to work in groups.' },
                { p: 'Admittedly,…', ru: 'Надо признать,…', ex: '*Admittedly*, there are some risks involved in this approach.', b: 7 },
                { p: 'That said,…', ru: 'И всё же / При этом', ex: 'Technology has made us more connected. *That said*, many people feel lonelier than ever.', b: 7 },
                { p: 'It is true that…, but…', ru: 'Действительно,…, но…', ex: '*It is true that* exams cause stress, but they also motivate students.' },
                { p: 'While it may be true that…,', ru: 'Хотя, возможно, и правда, что…,', ex: '*While it may be true that* robots replace some jobs, they also create new ones.', b: 7 },
                { p: 'On the contrary,…', ru: 'Напротив,…', ex: 'Homework is not a waste of time. *On the contrary*, it helps students remember what they learn.', n: 'Только чтобы опровергнуть предыдущее утверждение, а не для простого сравнения (для него — In contrast).', en: { n: 'Only to reject the previous statement, not for a simple comparison (for that, use In contrast).' } },
                { p: 'Conversely,…', ru: 'И наоборот,…', ex: 'Wealthy countries consume most resources. *Conversely*, poorer nations suffer most from climate change.', b: 7 }
            ]
        },
        {
            id: 'w2_cause', icon: '🔗', title: 'Причина и следствие', desc: 'Объяснить, почему и к чему это ведёт',
            en: {
                title: 'Cause and effect',
                desc: 'Explain why, and what it leads to'
            },
            items: [
                { p: 'As a result,…', ru: 'В результате,…', ex: 'Many factories closed. *As a result*, unemployment rose sharply.' },
                { p: 'Consequently,…', ru: 'Следовательно,…', ex: 'Prices have risen. *Consequently*, many families are struggling.' },
                { p: 'Therefore,…', ru: 'Поэтому,…', ex: 'Public transport is cheap and fast. *Therefore*, more people should use it.' },
                { p: 'For this reason,…', ru: 'По этой причине,…', ex: '*For this reason*, many companies now allow flexible hours.' },
                { p: 'Thus,…', ru: 'Таким образом,…', ex: 'Cycling is cheap and healthy. *Thus*, it deserves more support from governments.', b: 7 },
                { p: '… leads to …', ru: '… приводит к …', ex: 'A poor diet *leads to* a range of health problems.' },
                { p: '… results in …', ru: '… оборачивается …, в результате даёт …', ex: 'Overfishing *results in* the collapse of marine ecosystems.' },
                { p: '… is largely due to …', ru: '… во многом объясняется …', ex: 'The rise in obesity *is largely due to* inactive lifestyles.' },
                { p: 'This is because…', ru: 'Это потому, что…', ex: 'Many people move to cities. *This is because* there are more jobs there.' },
                { p: 'One of the main reasons for this is…', ru: 'Одна из главных причин этого — …', ex: '*One of the main reasons for this is* the lack of affordable housing.' },
                { p: 'Owing to…,', ru: 'Из-за… / Ввиду…', ex: '*Owing to* rising rents, many young people still live with their parents.', b: 7 },
                { p: 'As a consequence of…,', ru: 'Вследствие…,', ex: '*As a consequence of* deforestation, many species are now endangered.', b: 7 },
                { p: '… has a significant impact on …', ru: '… существенно влияет на …', ex: 'Social media *has a significant impact on* teenagers\' self-esteem.' },
                { p: '… can be attributed to …', ru: '… можно объяснить …', ex: 'The success of the policy *can be attributed to* strong public support.', b: 7 },
                { p: '… gives rise to …', ru: '… порождает …', ex: 'Unemployment often *gives rise to* crime.', b: 7 }
            ]
        },
        {
            id: 'w2_example', icon: '🔍', title: 'Примеры и доказательства', desc: 'Подкрепить аргумент',
            en: {
                title: 'Examples and evidence',
                desc: 'Support an argument',
                note: 'Do not invent exact figures or names of studies: the examiner can tell. General wording or an example from life is better.'
            },
            note: 'Не выдумывай точные цифры и названия исследований: экзаменатор это видит. Лучше общие формулировки или пример из жизни.',
            items: [
                { p: 'For example,…', ru: 'Например,…', ex: '*For example*, many universities now offer courses online.' },
                { p: 'For instance,…', ru: 'К примеру,…', ex: '*For instance*, many apps track how long we spend online.' },
                { p: '… such as …', ru: '… такие как …', ex: 'Renewable sources *such as* wind and solar power are becoming cheaper.' },
                { p: 'A case in point is…', ru: 'Показательный пример — …', ex: '*A case in point is* Singapore, where car ownership is strictly limited.', b: 7 },
                { p: 'To illustrate,…', ru: 'Для иллюстрации,…', ex: '*To illustrate*, a single long flight can produce more emissions than months of driving.', b: 7 },
                { p: 'This is clearly illustrated by…', ru: 'Это наглядно показывает …', ex: '*This is clearly illustrated by* the success of recycling schemes in many European countries.', b: 7 },
                { p: 'Research suggests that…', ru: 'Исследования показывают, что…', ex: '*Research suggests that* children who read daily do better at school.' },
                { p: 'There is evidence that…', ru: 'Есть данные, что…', ex: '*There is evidence that* green spaces reduce stress.' },
                { p: 'This can be seen in…', ru: 'Это видно на примере …', ex: '*This can be seen in* the growing popularity of electric cars.' },
                { p: '…, namely…', ru: '…, а именно…', ex: 'Two factors are crucial, *namely* cost and convenience.' },
                { p: 'In particular,…', ru: 'В частности,…', ex: 'Young people, *in particular*, are affected by rising housing costs.' },
                { p: 'From my own experience,…', ru: 'По собственному опыту,…', ex: '*From my own experience*, learning online requires a lot of self-discipline.', n: 'Уместно, если вопрос касается личного опыта; в остальных случаях лучше обобщённые примеры.', en: { n: 'Appropriate if the question is about personal experience; otherwise general examples are better.' } }
            ]
        },
        {
            id: 'w2_hedge', icon: '🤔', title: 'Осторожные формулировки', desc: 'Без категоричных «всегда» и «все»',
            en: {
                title: 'Cautious language',
                desc: 'Without absolute “always” and “everyone”',
                note: 'The examiner sees statements like “everyone”, “always”, “never” as weak argument. Soften them: tend to, in most cases, it is likely that.'
            },
            note: 'Утверждения вроде «everyone», «always», «never» экзаменатор считает слабой аргументацией. Смягчай: tend to, in most cases, it is likely that.',
            items: [
                { p: 'It could be argued that…', ru: 'Можно утверждать, что…', ex: '*It could be argued that* social media brings people closer together.' },
                { p: '… tend to …', ru: '… как правило, …', ex: 'Young people *tend to* adapt to new technology quickly.' },
                { p: 'In most cases,…', ru: 'В большинстве случаев,…', ex: '*In most cases*, a healthy diet is cheaper than people think.' },
                { p: 'It is likely that…', ru: 'Вероятно,…', ex: '*It is likely that* more jobs will be automated in the future.' },
                { p: '… may well …', ru: '… вполне может …', ex: 'This policy *may well* reduce traffic in city centres.', b: 7 },
                { p: 'To a certain extent,…', ru: 'В определённой степени,…', ex: '*To a certain extent*, success depends on luck.' },
                { p: 'It would appear that…', ru: 'Судя по всему,…', ex: '*It would appear that* people are reading fewer books than in the past.', b: 7 },
                { p: '… is generally considered …', ru: '… обычно считается …', ex: 'Exercise *is generally considered* the best way to reduce stress.' },
                { p: 'There is a possibility that…', ru: 'Есть вероятность, что…', ex: '*There is a possibility that* the new law will have unintended effects.' },
                { p: 'Arguably,…', ru: 'Пожалуй, / Можно сказать,', ex: '*Arguably*, the internet is the most important invention of the last century.', b: 7 },
                { p: '… is not necessarily …', ru: '… не обязательно …', ex: 'A higher salary *is not necessarily* the key to happiness.' },
                { p: 'This might suggest that…', ru: 'Это может говорить о том, что…', ex: '*This might suggest that* the problem is more serious than expected.' },
                { p: 'A significant proportion of…', ru: 'Значительная часть…', ex: '*A significant proportion of* students work part-time while studying.' }
            ]
        },
        {
            id: 'w2_views', icon: '👥', title: 'Чужие мнения и обобщение', desc: 'Сослаться на других и обобщить',
            en: {
                title: 'Other people’s views and generalising',
                desc: 'Refer to others and generalise'
            },
            items: [
                { p: 'Some people believe that…', ru: 'Некоторые считают, что…', ex: '*Some people believe that* zoos protect endangered species.' },
                { p: 'Others argue that…', ru: 'Другие утверждают, что…', ex: '*Others argue that* animals should never be kept in captivity.' },
                { p: 'Supporters of … claim that…', ru: 'Сторонники … утверждают, что…', ex: '*Supporters of* nuclear energy claim that it is clean and reliable.' },
                { p: 'Critics point out that…', ru: 'Критики указывают, что…', ex: '*Critics point out that* the scheme is too expensive.', b: 7 },
                { p: 'Opponents of this view…', ru: 'Противники этой точки зрения…', ex: '*Opponents of this view* say that it ignores personal freedom.', b: 7 },
                { p: 'Proponents of … maintain that…', ru: 'Приверженцы … настаивают, что…', ex: '*Proponents of* home schooling maintain that it allows more individual attention.', b: 7 },
                { p: 'It is commonly assumed that…', ru: 'Принято считать, что…', ex: '*It is commonly assumed that* older workers are less productive.', b: 7 },
                { p: 'According to…,', ru: 'Согласно…, / По мнению…,', ex: '*According to* many economists, the policy will boost growth.' },
                { p: 'There are those who…', ru: 'Есть те, кто…', ex: '*There are those who* believe that technology isolates us.' },
                { p: 'This view is shared by…', ru: 'Эту точку зрения разделяют…', ex: '*This view is shared by* many teachers and parents.' },
                { p: 'From an economic point of view,…', ru: 'С экономической точки зрения,…', ex: '*From an economic point of view*, tourism is extremely valuable.' },
                { p: 'In general,…', ru: 'В целом,…', ex: '*In general*, people are living longer than ever before.' }
            ]
        },
        {
            id: 'w2_problem', icon: '🛠', title: 'Проблемы и решения', desc: 'Для эссе Problem – Solution',
            en: {
                title: 'Problems and solutions',
                desc: 'For Problem – Solution essays'
            },
            items: [
                { p: 'One of the main causes of … is…', ru: 'Одна из главных причин … — …', ex: '*One of the main causes of* traffic congestion is the number of private cars.' },
                { p: 'This problem stems from…', ru: 'Эта проблема вытекает из…', ex: '*This problem stems from* a lack of investment in public services.', b: 7 },
                { p: '… poses a serious threat to…', ru: '… представляет серьёзную угрозу для…', ex: 'Plastic waste *poses a serious threat to* marine life.', b: 7 },
                { p: '… is a major contributing factor to…', ru: '… — один из главных факторов…', ex: 'Stress *is a major contributing factor to* heart disease.', b: 7 },
                { p: 'One possible solution would be to…', ru: 'Одним из возможных решений было бы…', ex: '*One possible solution would be to* introduce a tax on sugary drinks.' },
                { p: 'An effective way to tackle this issue is…', ru: 'Эффективный способ решить эту проблему — …', ex: '*An effective way to tackle this issue is* to invest in public transport.' },
                { p: 'The government should…', ru: 'Правительству следует…', ex: '*The government should* provide more affordable housing.' },
                { p: 'Measures should be taken to…', ru: 'Следует принять меры, чтобы…', ex: '*Measures should be taken to* reduce air pollution in cities.' },
                { p: 'This could be achieved by…', ru: 'Этого можно добиться, если…', ex: '*This could be achieved by* offering tax benefits to companies.' },
                { p: '… would go a long way towards…', ru: '… во многом помогло бы…', ex: 'Better education *would go a long way towards* reducing crime.', b: 7 },
                { p: 'In order to combat…,', ru: 'Чтобы бороться с…,', ex: '*In order to combat* obesity, schools should offer healthier meals.', b: 7 },
                { p: 'A further step would be to…', ru: 'Следующим шагом могло бы стать…', ex: '*A further step would be to* raise public awareness through campaigns.' },
                { p: 'Raising awareness of…', ru: 'Повышение осведомлённости о…', ex: '*Raising awareness of* the issue is the first step.' },
                { p: '… should be held responsible for…', ru: '… должны нести ответственность за…', ex: 'Companies *should be held responsible for* the waste they produce.' },
                { p: 'If this problem is not addressed,…', ru: 'Если эту проблему не решить,…', ex: '*If this problem is not addressed*, it will only get worse.' }
            ]
        },
        {
            id: 'w2_advdis', icon: '⚖️', title: 'Плюсы и минусы', desc: 'Для эссе Advantages – Disadvantages',
            en: {
                title: 'Pros and cons',
                desc: 'For Advantages – Disadvantages essays'
            },
            items: [
                { p: 'The main advantage of … is that…', ru: 'Главное преимущество … в том, что…', ex: '*The main advantage of* online learning is its flexibility.' },
                { p: 'One major drawback of … is…', ru: 'Один из серьёзных недостатков … — …', ex: '*One major drawback of* city life is the high cost of living.' },
                { p: '… outweigh …', ru: '… перевешивают …', ex: 'In my view, the benefits *outweigh* the drawbacks.' },
                { p: '… offers a number of benefits.', ru: '… даёт ряд преимуществ.', ex: 'Living abroad *offers a number of benefits*.' },
                { p: 'On the plus side,…', ru: 'Из плюсов: …', ex: '*On the plus side*, working from home saves time.', n: 'Чуть менее формально, но в эссе допустимо.', en: { n: 'Slightly less formal, but acceptable in an essay.' } },
                { p: 'The downside is that…', ru: 'Минус в том, что…', ex: '*The downside is that* it can be hard to separate work and home life.' },
                { p: '… is beneficial for…', ru: '… полезно для…', ex: 'Learning a musical instrument *is beneficial for* children\'s development.' },
                { p: '… has a detrimental effect on…', ru: '… пагубно влияет на…', ex: 'Lack of sleep *has a detrimental effect on* concentration.', b: 7 },
                { p: 'One cannot ignore the fact that…', ru: 'Нельзя игнорировать тот факт, что…', ex: '*One cannot ignore the fact that* nuclear accidents can be catastrophic.', b: 7 },
                { p: '… comes at a cost.', ru: '… имеет свою цену.', ex: 'This convenience *comes at a cost*.', b: 7 },
                { p: 'to weigh up the pros and cons of…', ru: 'взвесить плюсы и минусы…', ex: 'Before moving abroad, it is wise to weigh up *the pros and cons*.' },
                { p: '… is a double-edged sword.', ru: '… палка о двух концах.', ex: 'Social media *is a double-edged sword*.', n: 'Устойчивое выражение: в эссе уместно один раз.', b: 7, en: { n: 'A fixed expression: fine once in an essay.' } }
            ]
        },
        {
            id: 'w2_concl', icon: '🏁', title: 'Заключение', desc: 'Подвести итог',
            en: {
                title: 'Conclusion',
                desc: 'Sum up',
                note: 'Do not add new arguments or examples in the conclusion: only a summary and your position.'
            },
            note: 'В заключении не добавляй новых аргументов и примеров: только итог и твоя позиция.',
            items: [
                { p: 'In conclusion,…', ru: 'В заключение,…', ex: '*In conclusion*, I believe the advantages of this trend are greater.' },
                { p: 'To sum up,…', ru: 'Подводя итог,…', ex: '*To sum up*, both views have some merit.' },
                { p: 'Overall,…', ru: 'В целом,…', ex: '*Overall*, the government should take a more active role.' },
                { p: 'All things considered,…', ru: 'Учитывая всё сказанное,…', ex: '*All things considered*, free education is a worthwhile investment.', b: 7 },
                { p: 'Taking everything into account,…', ru: 'Принимая во внимание всё сказанное,…', ex: '*Taking everything into account*, I support a ban on cars in city centres.', b: 7 },
                { p: 'For the reasons outlined above,…', ru: 'По изложенным выше причинам,…', ex: '*For the reasons outlined above*, I disagree with this proposal.', b: 7 },
                { p: 'On balance,…', ru: 'Взвесив все за и против,…', ex: '*On balance*, I believe the benefits are greater than the risks.', b: 7 },
                { p: 'It is clear that…', ru: 'Очевидно, что…', ex: '*It is clear that* urgent action is needed.' },
                { p: 'In the long run,…', ru: 'В долгосрочной перспективе,…', ex: '*In the long run*, investing in education benefits the whole of society.' },
                { p: 'Ultimately,…', ru: 'В конечном счёте,…', ex: '*Ultimately*, it is up to individuals to make healthy choices.', b: 7 },
                { p: 'I would therefore recommend that…', ru: 'Поэтому я бы рекомендовал, чтобы…', ex: '*I would therefore recommend that* schools teach financial skills.', b: 7 },
                { p: 'Unless action is taken,…', ru: 'Если не принять меры,…', ex: '*Unless action is taken*, the situation will continue to get worse.' }
            ]
        }
    ],

    // ---------- Band 7: простое → точное ----------
    // { s: простое, b: точнее, ru, ex (*X* — место замены), g: группа (verb | noun | adj | qty), n: заметка (необязательно, en.n — по-английски),
    //   nc: 1 — не подсказывать замену в «Проверке текста» (простой вариант там не ошибка) }.
    // Варианты-ловушки берутся из той же группы; близкие по смыслу пары — в syn выше.
    upgrades: [
        // глаголы
        { g: 'verb', s: 'think', b: 'believe', ru: 'считать', ex: 'Many experts *X* that the trend will continue.' },
        { g: 'verb', s: 'show', b: 'demonstrate', ru: 'показывать, доказывать', ex: 'These figures *X* that the policy is working.' },
        { g: 'verb', s: 'get', b: 'obtain', ru: 'получать', ex: 'It can be difficult to *X* a work visa.' },
        { g: 'verb', s: 'help', b: 'assist', ru: 'помогать', ex: 'Volunteers *X* elderly people with their shopping.' },
        { g: 'verb', s: 'make worse', b: 'exacerbate', ru: 'усугублять', ex: 'Cutting funding would only *X* the problem.' },
        { g: 'verb', s: 'make better', b: 'improve', ru: 'улучшать', ex: 'New laws could *X* working conditions.' },
        { g: 'verb', s: 'go up', b: 'rise', ru: 'расти', ex: 'House prices are expected to *X* again next year.' },
        { g: 'verb', s: 'go down', b: 'decline', ru: 'снижаться', ex: 'Crime rates are expected to *X*.' },
        { g: 'verb', s: 'get worse', b: 'deteriorate', ru: 'ухудшаться', ex: 'Air quality in many cities continues to *X*.' },
        { g: 'verb', s: 'grow', b: 'expand', ru: 'расширяться, разрастаться', ex: 'The tourism industry is expected to *X* rapidly.' },
        { g: 'verb', s: 'need', b: 'require', ru: 'требовать', ex: 'Most jobs now *X* basic computer skills.' },
        { g: 'verb', s: 'buy', b: 'purchase', ru: 'покупать', ex: 'More and more people *X* goods online.' },
        { g: 'verb', s: 'choose', b: 'opt for', ru: 'выбирать (в пользу)', ex: 'Many students *X* online courses.' },
        { g: 'verb', s: 'try', b: 'attempt', ru: 'пытаться', ex: 'Many governments *X* to reduce traffic congestion.' },
        { g: 'verb', s: 'get rid of', b: 'eliminate', ru: 'устранить, искоренить', ex: 'It is impossible to *X* poverty completely.' },
        { g: 'verb', s: 'look into', b: 'investigate', ru: 'расследовать, изучать', ex: 'The government should *X* the causes of the problem.' },
        { g: 'verb', s: 'look at', b: 'examine', ru: 'рассматривать, изучать', ex: 'This essay will *X* the main causes of the problem.' },
        { g: 'verb', s: 'think about', b: 'consider', ru: 'рассматривать, учитывать', ex: 'Parents should *X* the risks of social media.' },
        { g: 'verb', s: 'find out', b: 'determine', ru: 'установить, выяснить', ex: 'Further research is needed to *X* the long-term effects.' },
        { g: 'verb', s: 'deal with', b: 'tackle', ru: 'решать (проблему)', ex: 'Governments must *X* climate change together.' },
        { g: 'verb', s: 'come up with', b: 'devise', ru: 'разработать, придумать', ex: 'Governments must *X* new ways to fund healthcare.' },
        { g: 'verb', s: 'affect', b: 'have an impact on', ru: 'влиять на', ex: 'Social media can *X* young people\'s self-esteem.',
            n: 'Не путайте: affect — глагол, effect — существительное (have an effect on).', en: { n: 'Do not mix them up: affect is a verb, effect is a noun (have an effect on).' } },
        { g: 'verb', s: 'cause', b: 'give rise to', ru: 'порождать, вызывать', ex: 'Rapid urbanisation can *X* serious social problems.' },
        { g: 'verb', s: 'hurt', b: 'damage', ru: 'вредить, наносить ущерб', ex: 'Too much screen time can *X* children\'s eyesight.' },
        { g: 'verb', s: 'check', b: 'monitor', ru: 'следить, контролировать', ex: 'Parents should *X* how much time their children spend online.' },
        { g: 'verb', s: 'make money', b: 'generate income', ru: 'приносить доход', ex: 'Tourism helps local communities *X*.' },
        { g: 'verb', s: 'change', b: 'transform', ru: 'преобразить', ex: 'Artificial intelligence will *X* the way we work.',
            n: 'transform — коренное изменение. Для небольших перемен лучше alter или modify.', en: { n: 'transform means a radical change. For small changes, alter or modify is better.' } },
        { g: 'verb', s: 'keep', b: 'maintain', ru: 'поддерживать, сохранять', ex: 'It is important to *X* a healthy lifestyle.' },
        { g: 'verb', s: 'give', b: 'provide', ru: 'предоставлять', ex: 'Employers should *X* training for their staff.' },
        { g: 'verb', s: 'happen', b: 'occur', ru: 'происходить', ex: 'Most road accidents *X* at night.' },
        { g: 'verb', s: 'put up with', b: 'tolerate', ru: 'терпеть, мириться', ex: 'Residents should not have to *X* constant noise.' },
        { g: 'verb', s: 'set up', b: 'establish', ru: 'учредить, создать', ex: 'The government plans to *X* new training centres.' },
        { g: 'verb', s: 'cut down on', b: 'reduce', ru: 'сокращать', ex: 'People should *X* their sugar intake.' },
        { g: 'verb', s: 'start', b: 'launch', ru: 'запустить', ex: 'The city will *X* a new recycling scheme next year.' },
        { g: 'verb', s: 'stop', b: 'prevent', ru: 'предотвращать', ex: 'Strict laws alone cannot *X* crime.' },
        { g: 'verb', s: 'talk about', b: 'discuss', ru: 'обсуждать', ex: 'This essay will *X* both points of view.' },
        // существительные
        { g: 'noun', s: 'big problem', b: 'pressing issue', ru: 'острая проблема', ex: 'Unemployment is a *X* in many regions.' },
        { g: 'noun', s: 'problem', b: 'concern', ru: 'проблема, повод для беспокойства', ex: 'Obesity is a growing *X* in many countries.' },
        { g: 'noun', s: 'good thing', b: 'advantage', ru: 'преимущество', ex: 'One *X* of city life is the range of jobs available.' },
        { g: 'noun', s: 'bad thing', b: 'drawback', ru: 'недостаток', ex: 'The main *X* of this approach is its cost.' },
        { g: 'noun', s: 'way', b: 'approach', ru: 'подход', ex: 'A different *X* is needed to tackle youth crime.' },
        { g: 'noun', s: 'things', b: 'factors', ru: 'факторы', ex: 'Several *X* contribute to obesity.' },
        { g: 'noun', s: 'result', b: 'consequence', ru: 'последствие', ex: 'One *X* of rising prices is that families save less.',
            n: 'consequence чаще о нежелательных последствиях. О хорошем результате — outcome.', en: { n: 'consequence is usually about unwanted results. For a good result, use outcome.' } },
        { g: 'noun', s: 'chance', b: 'opportunity', ru: 'возможность', ex: 'Studying abroad gives students the *X* to learn a new language.' },
        { g: 'noun', s: 'idea', b: 'notion', ru: 'представление, идея', ex: 'The *X* that money brings happiness is questionable.' },
        { g: 'noun', s: 'money', b: 'funding', ru: 'финансирование', ex: 'Schools need more government *X*.' },
        { g: 'noun', s: 'rules', b: 'regulations', ru: 'правила, нормы', ex: 'The government should introduce stricter *X* on advertising.' },
        { g: 'noun', s: 'people', b: 'individuals', ru: 'люди (отдельные)', ex: 'Some *X* prefer to work from home.',
            n: 'Только в значении «отдельные люди». «Народ страны» — the people, а не individuals.', en: { n: 'Only in the sense of “separate people”. The people of a country are not individuals.' } },
        { g: 'noun', s: 'kids', b: 'children', ru: 'дети', ex: '*X* spend too much time in front of screens.' },
        { g: 'noun', s: 'old people', b: 'elderly people', ru: 'пожилые люди', ex: '*X* often feel isolated.' },
        { g: 'noun', s: 'poor people', b: 'people on low incomes', ru: 'люди с низким доходом', ex: 'Rising prices hit *X* hardest.' },
        // прилагательные и наречия
        { g: 'adj', s: 'good', b: 'beneficial', ru: 'полезный', ex: 'Regular exercise is *X* for mental health.' },
        { g: 'adj', s: 'bad', b: 'harmful', ru: 'вредный', ex: 'Air pollution has a *X* effect on health.' },
        { g: 'adj', s: 'very bad', b: 'severe', ru: 'серьёзный, тяжёлый', ex: 'The storm caused *X* damage.' },
        { g: 'adj', s: 'very important', b: 'crucial', ru: 'крайне важный', ex: 'Education is *X* for a country\'s development.' },
        { g: 'adj', s: 'important', b: 'significant', ru: 'значительный, существенный', ex: 'Technology has had a *X* impact on education.' },
        { g: 'adj', s: 'main', b: 'primary', ru: 'основной', ex: 'The *X* cause of the problem is poverty.' },
        { g: 'adj', s: 'very big', b: 'substantial', ru: 'значительный', ex: 'The project will require a *X* investment.' },
        { g: 'adj', s: 'huge', b: 'immense', ru: 'огромный', ex: 'Climate change puts *X* pressure on farmers.' },
        { g: 'adj', s: 'very small', b: 'negligible', ru: 'ничтожный, пренебрежимо малый', ex: 'The difference in cost is *X*.' },
        { g: 'adj', s: 'rich', b: 'wealthy', ru: 'богатый, обеспеченный', ex: '*X* countries should help developing nations.' },
        { g: 'adj', s: 'cheap', b: 'affordable', ru: 'доступный по цене', ex: 'The city needs more *X* housing.' },
        { g: 'adj', s: 'easy to get', b: 'accessible', ru: 'доступный', ex: 'Fast food is cheap and *X*.' },
        { g: 'adj', s: 'very expensive', b: 'prohibitively expensive', ru: 'непомерно дорогой', ex: 'University fees are *X* for many families.' },
        { g: 'adj', s: 'not enough', b: 'insufficient', ru: 'недостаточный', ex: 'Many schools receive *X* funding.', nc: 1 },
        { g: 'adj', s: 'enough', b: 'sufficient', ru: 'достаточный', ex: 'Many students do not get *X* sleep.' },
        { g: 'adj', s: 'hard', b: 'challenging', ru: 'трудный, требующий усилий', ex: 'Learning a language as an adult can be *X*.' },
        { g: 'adj', s: 'easy', b: 'straightforward', ru: 'простой, несложный', ex: 'The application process is relatively *X*.' },
        { g: 'adj', s: 'different', b: 'diverse', ru: 'разнообразный', ex: 'Big cities are home to people from *X* backgrounds.' },
        { g: 'adj', s: 'new', b: 'innovative', ru: 'новаторский', ex: 'The city needs *X* solutions to traffic congestion.' },
        { g: 'adj', s: 'old-fashioned', b: 'outdated', ru: 'устаревший', ex: 'Many schools still use *X* teaching methods.' },
        { g: 'adj', s: 'common', b: 'widespread', ru: 'широко распространённый', ex: 'Obesity is becoming more *X* among children.' },
        { g: 'adj', s: 'famous', b: 'renowned', ru: 'известный, прославленный', ex: 'The city is *X* for its architecture.' },
        { g: 'adj', s: 'dangerous', b: 'hazardous', ru: 'опасный', ex: 'Some jobs are extremely *X*.' },
        { g: 'adj', s: 'clear', b: 'evident', ru: 'очевидный', ex: 'It is *X* that change is needed.' },
        { g: 'adj', s: 'sure', b: 'certain', ru: 'уверенный, несомненный', ex: 'It is not *X* that the plan will work.' },
        { g: 'adj', s: 'nice', b: 'pleasant', ru: 'приятный', ex: 'Parks make cities more *X* places to live.' },
        { g: 'adj', s: 'a lot', b: 'considerably', ru: 'значительно', ex: 'Prices have risen *X* in recent years.' },
        { g: 'adj', s: 'a bit', b: 'slightly', ru: 'немного, слегка', ex: 'Prices fell *X* last year.' },
        { g: 'adj', s: 'quickly', b: 'rapidly', ru: 'быстро, стремительно', ex: 'The population is growing *X*.' },
        // количество и обороты
        { g: 'qty', s: 'a lot of', b: 'a great deal of', ru: 'много (с неисчисляемыми)', ex: 'This job requires *X* patience.' },
        { g: 'qty', s: 'many', b: 'numerous', ru: 'многочисленные', ex: 'There are *X* reasons for this trend.' },
        { g: 'qty', s: 'lots of', b: 'a wide range of', ru: 'широкий выбор, множество', ex: 'The city offers *X* leisure activities.' },
        { g: 'qty', s: 'more and more', b: 'an increasing number of', ru: 'всё больше', ex: '*X* people work from home.',
            n: 'Только с исчисляемыми. С неисчисляемыми — an increasing amount of.', en: { n: 'Only with countable nouns. With uncountable nouns, use an increasing amount of.' } },
        { g: 'qty', s: 'most people', b: 'the majority of people', ru: 'большинство людей', ex: '*X* own a smartphone.', nc: 1 },
        { g: 'qty', s: 'a few', b: 'a handful of', ru: 'лишь несколько', ex: 'Only *X* students passed the exam.', nc: 1 },
        { g: 'qty', s: 'because of', b: 'owing to', ru: 'из-за', ex: 'Many flights were cancelled *X* bad weather.', nc: 1 },
        { g: 'qty', s: 'all over the world', b: 'worldwide', ru: 'во всём мире', ex: 'Obesity rates are rising *X*.' },
        { g: 'qty', s: 'in the end', b: 'ultimately', ru: 'в конечном счёте', ex: '*X*, the decision lies with parents.' },
        { g: 'qty', s: 'lots of people say', b: 'it is widely believed', ru: 'широко распространено мнение', ex: '*X* that money cannot buy happiness.' }
    ],

    // ---------- Синонимы: как не повторяться ----------
    // { w: слово, ru, pos: n | v | adj (варианты-ловушки — из групп той же части речи), c: кластер близких групп (их слова
    //   не ставим ловушками друг к другу), alts: синонимы, forms: формы слова для «Проверки текста» (частые повторы),
    //   n: где синонимы не взаимозаменяемы (en.n — по-английски), uses: [{ ex (*X* — повтор), a: повторённое слово, b: замена }] }.
    synonyms: [
        { w: 'people', ru: 'люди', pos: 'n', c: 'who', alts: ['individuals', 'citizens', 'residents', 'the public'], forms: ['people'],
            n: 'citizens — граждане страны, residents — жители города или района, the public — общество в целом.',
            en: { n: 'citizens are people of a country, residents live in a town or area, the public means society as a whole.' },
            uses: [
                { ex: 'Many people work long hours, and these *X* often have little free time.', a: 'people', b: 'individuals' },
                { ex: 'People in big cities pay high rents, and many *X* cannot afford to buy a home.', a: 'people', b: 'residents' }
            ] },
        { w: 'children', ru: 'дети', pos: 'n', c: 'who', alts: ['young people', 'youngsters', 'the younger generation', 'minors', 'pupils'], forms: ['children', 'child', 'kids'],
            n: 'minors — несовершеннолетние (юридический термин), pupils — школьники. Kids — разговорное, в эссе не используйте.',
            en: { n: 'minors is a legal term (under 18), pupils are schoolchildren. Kids is informal: avoid it in an essay.' },
            uses: [
                { ex: 'Children need physical activity, and *X* who exercise regularly sleep better.', a: 'children', b: 'youngsters' },
                { ex: 'Shops must not sell alcohol to children, and selling cigarettes to *X* is also illegal.', a: 'children', b: 'minors' }
            ] },
        { w: 'government', ru: 'правительство', pos: 'n', alts: ['the authorities', 'the state', 'policymakers', 'officials'], forms: ['government', 'governments'],
            n: 'the state — государство как система, policymakers — те, кто принимает решения, the authorities — власти (часто местные).',
            en: { n: 'the state is the country as a system, policymakers are the people who make decisions, the authorities are those in power (often local).' },
            uses: [
                { ex: 'The government should build more houses, and *X* should also control rents.', a: 'the government', b: 'the authorities' },
                { ex: 'The government pays for schools, so *X* should also fund universities.', a: 'the government', b: 'the state' }
            ] },
        { w: 'problem', ru: 'проблема', pos: 'n', c: 'bad', alts: ['issue', 'challenge', 'concern', 'difficulty'], forms: ['problem', 'problems'],
            n: 'challenge — трудная задача, звучит конструктивно; concern — повод для беспокойства.',
            en: { n: 'challenge is a difficult task and sounds constructive; concern is a reason to worry.' },
            uses: [
                { ex: 'Traffic is a serious problem in cities, and this *X* is getting worse.', a: 'problem', b: 'issue' },
                { ex: 'Youth unemployment is a problem, and it is a *X* that governments must address.', a: 'problem', b: 'challenge' }
            ] },
        { w: 'advantage', ru: 'преимущество', pos: 'n', alts: ['benefit', 'merit', 'strength', 'upside'], forms: ['advantage', 'advantages'],
            n: 'merit — достоинство идеи или подхода; upside — скорее разговорное, в эссе лучше benefit.',
            en: { n: 'merit is the good side of an idea or approach; upside is rather informal, benefit is better in an essay.' },
            uses: [
                { ex: 'One advantage of online learning is flexibility; another *X* is the low cost.', a: 'advantage', b: 'benefit' }
            ] },
        { w: 'disadvantage', ru: 'недостаток', pos: 'n', c: 'bad', alts: ['drawback', 'downside', 'shortcoming', 'limitation'], forms: ['disadvantage', 'disadvantages'],
            n: 'shortcoming — недоработка, слабое место; limitation — ограничение возможностей.',
            en: { n: 'shortcoming is a weak point; limitation is a limit on what something can do.' },
            uses: [
                { ex: 'The main disadvantage of the plan is its cost; a further *X* is the time it takes.', a: 'disadvantage', b: 'drawback' }
            ] },
        { w: 'job', ru: 'работа', pos: 'n', alts: ['position', 'post', 'occupation', 'employment', 'career'], forms: ['job', 'jobs'],
            n: 'employment и work — неисчисляемые (без a), career — профессиональный путь на годы, а не одно место работы.',
            en: { n: 'employment and work are uncountable (no a); career is a long professional path, not one job.' },
            uses: [
                { ex: 'Many people lose their job in a crisis, and finding a new *X* takes time.', a: 'job', b: 'position' }
            ] },
        { w: 'money', ru: 'деньги', pos: 'n', alts: ['funding', 'funds', 'finances', 'resources', 'income'], forms: ['money'],
            n: 'funding — деньги на проект от государства или спонсора, income — доход человека или семьи.',
            en: { n: 'funding is money for a project from the state or a sponsor; income is what a person or family earns.' },
            uses: [
                { ex: 'Schools need more money, and this *X* should come from the government.', a: 'money', b: 'funding' }
            ] },
        { w: 'city', ru: 'город', pos: 'n', c: 'place', alts: ['urban area', 'metropolis', 'town', 'municipality'], forms: ['city', 'cities'],
            n: 'town — город поменьше, metropolis — огромный город, municipality — город как административная единица.',
            en: { n: 'a town is smaller than a city, a metropolis is a very large city, a municipality is a city as an administrative unit.' },
            uses: [
                { ex: 'The city centre is crowded, and the rest of the *X* has poor transport links.', a: 'city', b: 'urban area' }
            ] },
        { w: 'country', ru: 'страна', pos: 'n', c: 'place', alts: ['nation', 'state', 'society'], forms: ['country', 'countries'],
            n: 'nation — страна и её народ, society — общество (люди, а не территория).',
            en: { n: 'nation is a country and its people; society means the people, not the territory.' },
            uses: [
                { ex: 'Every country has its own traditions, and each *X* should protect them.', a: 'country', b: 'nation' }
            ] },
        { w: 'environment', ru: 'окружающая среда', pos: 'n', alts: ['the natural world', 'nature', 'the planet', 'ecosystems'], forms: ['environment'],
            n: 'ecosystems — когда речь о конкретных природных системах (леса, океаны).',
            en: { n: 'ecosystems is for specific natural systems (forests, oceans).' },
            uses: [
                { ex: 'Pollution harms the environment, so we must protect *X* for future generations.', a: 'the environment', b: 'the planet' }
            ] },
        { w: 'technology', ru: 'технологии', pos: 'n', alts: ['digital tools', 'modern devices', 'innovation', 'technological advances'], forms: ['technology', 'technologies'],
            n: 'Technology в общем смысле неисчисляемое: technology has (не have).',
            en: { n: 'In the general sense technology is uncountable: technology has, not have.' },
            uses: [
                { ex: 'Technology is changing education, and teachers must learn to use *X* in class.', a: 'technology', b: 'digital tools' }
            ] },
        { w: 'effect', ru: 'влияние, последствие', pos: 'n', c: 'change', alts: ['impact', 'influence', 'consequence', 'outcome'], forms: ['effect', 'effects'],
            n: 'consequence чаще о нежелательном, outcome — нейтральный итог.',
            en: { n: 'consequence is usually negative, outcome is a neutral result.' },
            uses: [
                { ex: 'Social media has an effect on teenagers, and this *X* is not always positive.', a: 'effect', b: 'influence' }
            ] },
        { w: 'change', ru: 'перемена', pos: 'n', c: 'change', alts: ['shift', 'transformation', 'development', 'trend'], forms: ['change', 'changes', 'changed', 'changing'],
            n: 'shift — сдвиг в привычках или мнениях, transformation — коренная перемена.',
            en: { n: 'shift is a move in habits or opinions, transformation is a radical change.' },
            uses: [
                { ex: 'There has been a change in how people shop, and this *X* is likely to continue.', a: 'change', b: 'shift' }
            ] },
        { w: 'important', ru: 'важный', pos: 'adj', c: 'big', alts: ['significant', 'crucial', 'essential', 'vital', 'key'], forms: ['important'],
            n: 'essential и vital — «необходимый», сильнее, чем important. Key ставится только перед существительным: a key factor.',
            en: { n: 'essential and vital mean “necessary” and are stronger than important. Key goes only before a noun: a key factor.' },
            uses: [
                { ex: 'Education is important, and it is *X* that every child can attend school.', a: 'important', b: 'essential' },
                { ex: 'Exercise plays an important role, and diet plays an equally *X* role.', a: 'important', b: 'significant' }
            ] },
        { w: 'big', ru: 'большой', pos: 'adj', c: 'big', alts: ['major', 'considerable', 'substantial', 'large-scale'], forms: ['big'],
            n: 'large-scale — о масштабе проекта или явления. Big в эссе можно, но не два раза подряд.',
            en: { n: 'large-scale is about the size of a project or event. Big is fine in an essay, just not twice in a row.' },
            uses: [
                { ex: 'Cities face big challenges, and pollution is a *X* one.', a: 'big', b: 'major' }
            ] },
        { w: 'good', ru: 'хороший', pos: 'adj', c: 'big', alts: ['beneficial', 'positive', 'favourable', 'worthwhile'], forms: ['good'],
            n: 'beneficial — «полезный для», worthwhile — «стоящий, оправданный».',
            en: { n: 'beneficial means “good for”, worthwhile means “worth the time or money”.' },
            uses: [
                { ex: 'Exercise is good for health, and a balanced diet is equally *X*.', a: 'good', b: 'beneficial' }
            ] },
        { w: 'bad', ru: 'плохой', pos: 'adj', alts: ['harmful', 'negative', 'detrimental', 'damaging'], forms: ['bad'],
            n: 'detrimental — формальное «пагубный»: has a detrimental effect on.',
            en: { n: 'detrimental is a formal word for very harmful: has a detrimental effect on.' },
            uses: [
                { ex: 'Smoking is bad for health, and air pollution is equally *X*.', a: 'bad', b: 'harmful' }
            ] },
        { w: 'many', ru: 'много', pos: 'adj', alts: ['numerous', 'a large number of', 'a great many', 'countless'], forms: [],
            n: 'countless — «бесчисленные», звучит эмоционально: не для точных данных.',
            en: { n: 'countless means “too many to count” and sounds emotional: not for exact data.' },
            uses: [
                { ex: 'Many people own a car, and *X* households have two.', a: 'many', b: 'numerous' }
            ] },
        { w: 'increase', ru: 'расти, увеличивать', pos: 'v', c: 'up', alts: ['rise', 'grow', 'climb', 'soar'], forms: ['increase', 'increases', 'increased', 'increasing'],
            n: 'rise — без дополнения (prices rise), raise — с дополнением (raise prices). Soar — резкий рост.',
            en: { n: 'rise has no object (prices rise), raise has one (raise prices). Soar means a sharp increase.' },
            uses: [
                { ex: 'Prices increased in 2020 and continued to *X* in 2021.', a: 'increase', b: 'rise' }
            ] },
        { w: 'decrease', ru: 'снижаться', pos: 'v', alts: ['fall', 'decline', 'drop', 'reduce'], forms: ['decrease', 'decreases', 'decreased', 'decreasing'],
            n: 'reduce — с дополнением: reduce costs. Fall, decline, drop — без дополнения.',
            en: { n: 'reduce takes an object: reduce costs. Fall, decline and drop do not.' },
            uses: [
                { ex: 'Crime decreased last year and is expected to *X* further.', a: 'decrease', b: 'fall' }
            ] },
        { w: 'help', ru: 'помогать', pos: 'v', c: 'up', alts: ['support', 'assist', 'aid', 'benefit'], forms: ['help', 'helps', 'helped', 'helping'],
            n: 'benefit (кому-то) — «идти на пользу», без with: benefit farmers.',
            en: { n: 'benefit someone means “be good for them”, with no with: benefit farmers.' },
            uses: [
                { ex: 'Governments should help farmers and *X* small businesses too.', a: 'help', b: 'support' }
            ] },
        { w: 'improve', ru: 'улучшать', pos: 'v', c: 'up', alts: ['enhance', 'boost', 'raise', 'upgrade'], forms: ['improve', 'improves', 'improved', 'improving'],
            n: 'raise — о стандартах и уровне (raise standards), boost — о росте экономики, продаж.',
            en: { n: 'raise is for standards and levels (raise standards), boost is for the economy or sales.' },
            uses: [
                { ex: 'New technology can improve healthcare and *X* the quality of life.', a: 'improve', b: 'enhance' }
            ] },
        { w: 'cause', ru: 'вызывать', pos: 'v', alts: ['lead to', 'result in', 'contribute to', 'trigger'], forms: ['cause', 'causes', 'caused', 'causing'],
            n: 'contribute to — «быть одной из причин», мягче и осторожнее, чем cause.',
            en: { n: 'contribute to means “be one of the causes”: softer and more careful than cause.' },
            uses: [
                { ex: 'Pollution causes breathing problems and can *X* serious diseases.', a: 'cause', b: 'lead to' }
            ] },
        { w: 'show', ru: 'показывать', pos: 'v', c: 'say', alts: ['demonstrate', 'indicate', 'reveal', 'suggest'], forms: ['show', 'shows', 'showed', 'shown'],
            n: 'suggest — «указывает на», осторожнее, чем show и demonstrate.',
            en: { n: 'suggest means “points to” and is more careful than show or demonstrate.' },
            uses: [
                { ex: 'Studies show that exercise reduces stress, and research can also *X* that it improves sleep.', a: 'show', b: 'indicate' }
            ] },
        { w: 'think', ru: 'думать, считать', pos: 'v', c: 'say', alts: ['believe', 'argue', 'claim', 'feel', 'maintain'], forms: ['think', 'thinks', 'thought'],
            n: 'claim — с оттенком сомнения автора, argue — «приводить доводы».',
            en: { n: 'claim suggests the writer has doubts, argue means “give reasons for”.' },
            uses: [
                { ex: 'Some people think that zoos are cruel, while others *X* that they protect rare species.', a: 'think', b: 'argue' }
            ] }
    ],

    // ---------- Перескажи задание ----------
    // { q: задание, ok: удачный пересказ, bad: [[вариант, причина: copy | meaning | other | style]] }
    paraphrase: [
        { q: 'Some people believe that children should start school at the age of four.',
            ok: 'It is sometimes argued that formal education should begin when a child is four years old.',
            bad: [['Some people believe that children should start school at the age of four years.', 'copy'], ['Many people think that four-year-olds are too young for school.', 'meaning'], ['Some guys reckon kids should go to school at four.', 'style']] },
        { q: 'In many countries, the number of people living alone is increasing.',
            ok: 'Across a large number of nations, a rising number of individuals now live on their own.',
            bad: [['In many countries, the number of people living alone is growing.', 'copy'], ['In many countries, fewer people now live by themselves.', 'meaning'], ['In many countries, people who live alone often feel lonely.', 'other']] },
        { q: 'Governments should spend more money on public transport than on roads.',
            ok: 'The state ought to invest more heavily in public transport than in road building.',
            bad: [['Governments should spend more money on roads than on public transport.', 'meaning'], ['Public transport is cheaper than building roads.', 'other'], ['Governments should spend more cash on public transport than on roads.', 'copy']] },
        { q: 'Advertising encourages people to buy things they do not need.',
            ok: 'Advertisements persuade consumers to purchase unnecessary goods.',
            bad: [['Advertising encourages people to buy things that they do not need.', 'copy'], ['Advertising helps people to choose the products they really need.', 'meaning'], ['People do not need advertising to buy things.', 'other']] },
        { q: 'Many young people today prefer to work for themselves rather than for a company.',
            ok: 'Nowadays, a large number of young adults would rather be self-employed than work for an employer.',
            bad: [['Many young people today would like to work for a big company.', 'meaning'], ['Many young people today prefer to work for themselves instead of a company.', 'copy'], ['Young people today cannot find work in companies.', 'other']] },
        { q: 'The rise of online shopping has led to the closure of many local shops.',
            ok: 'The growth of e-commerce has caused numerous neighbourhood stores to shut down.',
            bad: [['The rise of online shopping has resulted in the closure of many local shops.', 'copy'], ['Local shops have become more popular than online shopping.', 'meaning'], ['Online shopping is more convenient than visiting local shops.', 'other']] },
        { q: 'Some people think that university education should be free for everyone.',
            ok: 'It is sometimes claimed that higher education ought to be available to all at no cost.',
            bad: [['Some people think that university education should be free to everyone.', 'copy'], ['Some argue that students should pay the full cost of university.', 'meaning'], ['University education is free in some countries.', 'other']] },
        { q: 'Plastic pollution is one of the biggest threats to marine life.',
            ok: 'Plastic waste poses one of the most serious dangers to ocean wildlife.',
            bad: [['Plastic pollution is one of the largest threats to marine life.', 'copy'], ['Marine life is not seriously affected by plastic.', 'meaning'], ['Plastic is one of the most useful materials in the world.', 'other']] },
        { q: 'Working from home has both advantages and disadvantages for employees.',
            ok: 'Remote working brings staff a mix of benefits and drawbacks.',
            bad: [['Working from home has both good and bad sides for employees.', 'style'], ['Working from home is only beneficial for employees.', 'meaning'], ['Employers dislike it when staff work from home.', 'other']] },
        { q: 'The gap between rich and poor is widening in many parts of the world.',
            ok: 'In numerous regions, the divide between wealthy and low-income groups is growing.',
            bad: [['The gap between rich and poor is becoming wider in many parts of the world.', 'copy'], ['In many parts of the world, inequality is falling.', 'meaning'], ['Rich people live in many parts of the world.', 'other']] },
        { q: 'Children today spend too much time in front of screens.',
            ok: 'Young people nowadays devote an excessive amount of time to digital devices.',
            bad: [['Kids today spend way too much time in front of screens.', 'style'], ['Children today do not spend enough time using computers.', 'meaning'], ['Children today spend too much time in front of screens and phones.', 'copy']] },
        { q: 'Tourism brings economic benefits but can damage local culture.',
            ok: 'Although tourism boosts the economy, it may also harm the traditions of host communities.',
            bad: [['Tourism brings economic benefits but can harm local culture.', 'copy'], ['Tourism damages the economy but protects local culture.', 'meaning'], ['Tourists often enjoy learning about local culture.', 'other']] }
    ],

    // ---------- Чего избегать ----------
    // g: 'style' — разговорный стиль, 'error' — типичные ошибки русскоязычных
    avoid: [
        { g: 'style', bad: 'There are a lot of reasons for this.', good: 'There are numerous reasons for this.', why: 'a lot of / lots of — разговорное. В эссе: numerous, a large number of, a great deal of.', en: { why: 'a lot of / lots of are informal. In an essay: numerous, a large number of, a great deal of.' } },
        { g: 'style', bad: 'Kids spend too much time online.', good: 'Children spend too much time online.', why: 'kids — разговорное слово.', en: { why: 'kids is an informal word.' } },
        { g: 'style', bad: 'It doesn\'t solve the problem.', good: 'It does not solve the problem.', why: 'Сокращения (don\'t, it\'s, can\'t) в академическом письме не используются.', en: { why: 'Contractions (don\'t, it\'s, can\'t) are not used in academic writing.' } },
        { g: 'style', bad: 'And this is not the only problem.', good: 'In addition, this is not the only problem.', why: 'And, But, So в начале предложения звучат разговорно. Лучше In addition, However, Therefore.', en: { why: 'And, But, So at the start of a sentence sound informal. In addition, However, Therefore are better.' } },
        { g: 'style', bad: 'People buy clothes, gadgets, etc.', good: 'People buy items such as clothes and gadgets.', why: 'etc. и and so on выглядят как недосказанность: назови конкретные примеры через such as.', en: { why: 'etc. and and so on look like something is left unsaid: name specific examples with such as.' } },
        { g: 'style', bad: 'If you exercise, you feel better.', good: 'People who exercise regularly tend to feel better.', why: 'Обращение «you» к читателю — разговорный стиль. Пиши обобщённо: people, individuals, one.', en: { why: 'Addressing the reader as “you” is informal. Write in general terms: people, individuals, one.' } },
        { g: 'style', bad: 'Why do people do this? Because it is cheap.', good: 'People do this mainly because it is cheap.', why: 'Риторические вопросы в эссе неуместны: пиши утверждения.', en: { why: 'Rhetorical questions are out of place in an essay: write statements.' } },
        { g: 'style', bad: 'This is a really, really big problem!', good: 'This is an extremely serious problem.', why: 'really, very very и восклицательные знаки — эмоциональный разговорный стиль.', en: { why: 'really, very very and exclamation marks are an emotional, informal style.' } },
        { g: 'style', bad: 'In my opinion, I think that…', good: 'In my opinion,…', why: 'In my opinion и I think значат одно и то же: это тавтология.', en: { why: 'In my opinion and I think mean the same thing: this is repetition.' } },
        { g: 'style', bad: 'Since time immemorial, people have argued about this.', good: 'People have long argued about this.', why: 'Выученные пафосные клише экзаменатор узнаёт и не засчитывает как хороший словарь.', en: { why: 'The examiner recognises memorised high-flown clichés and does not count them as good vocabulary.' } },
        { g: 'style', bad: 'Last but not least, it is cheap.', good: 'Finally, it is cheap.', why: 'Затёртое клише. Простое Finally звучит естественнее.', en: { why: 'A worn-out cliché. A simple Finally sounds more natural.' } },
        { g: 'style', bad: 'Everybody knows that smoking is bad.', good: 'It is widely accepted that smoking is harmful.', why: '«Все знают» — слишком категорично и разговорно.', en: { why: '“Everybody knows” is too absolute and informal.' } },
        { g: 'style', bad: 'The plan is OK, but it costs a lot of money.', good: 'The plan is acceptable, but it is very costly.', why: 'OK и a lot of money — разговорные. В эссе: acceptable, satisfactory; costly, expensive.', en: { why: 'OK and a lot of money are informal. In an essay: acceptable, satisfactory; costly, expensive.' } },
        { g: 'error', bad: 'In nowadays, many people work remotely.', good: 'Nowadays, many people work remotely.', why: 'Калька с «в наше время». Nowadays без предлога.', en: { why: 'A word-for-word translation of «в наше время». Nowadays takes no preposition.' } },
        { g: 'error', bad: 'The most of people prefer cities.', good: 'Most people prefer cities.', why: 'Most people без the и of.', en: { why: 'Most people, without the and of.' } },
        { g: 'error', bad: 'This essay will discuss about both views.', good: 'This essay will discuss both views.', why: 'discuss без about (но a discussion about).', en: { why: 'discuss takes no about (but a discussion about).' } },
        { g: 'error', bad: 'Success depends from hard work.', good: 'Success depends on hard work.', why: 'depend on, а не from.', en: { why: 'depend on, not from («зависеть от»).' } },
        { g: 'error', bad: 'Students need more informations.', good: 'Students need more information.', why: 'information, advice, knowledge, research неисчисляемые: без -s и без a.', en: { why: 'information, advice, knowledge, research are uncountable: no -s and no a.' } },
        { g: 'error', bad: 'People is becoming more aware of this.', good: 'People are becoming more aware of this.', why: 'people — множественное число: people are.', en: { why: 'people is plural: people are.' } },
        { g: 'error', bad: 'According to me, this is unfair.', good: 'In my view, this is unfair.', why: 'According to me не говорят. According to + чужое мнение (According to experts).', en: { why: 'According to me is not used (from «по-моему»). According to + someone else’s view (According to experts).' } },
        { g: 'error', bad: 'On my opinion, this is a mistake.', good: 'In my opinion, this is a mistake.', why: 'Предлог in: in my opinion, in my view.', en: { why: 'The preposition is in: in my opinion, in my view.' } },
        { g: 'error', bad: 'Many students do mistakes in exams.', good: 'Many students make mistakes in exams.', why: 'make a mistake, make a decision; но do research, do harm.', en: { why: 'make a mistake, make a decision; but do research, do harm.' } },
        { g: 'error', bad: 'It is more easier to study online.', good: 'It is easier to study online.', why: 'Двойное сравнение: либо easier, либо more + длинное прилагательное.', en: { why: 'A double comparative: either easier, or more + a long adjective.' } },
        { g: 'error', bad: 'The government must to act now.', good: 'The government must act now.', why: 'После must, can, should глагол без to.', en: { why: 'After must, can, should, the verb has no to.' } },
        { g: 'error', bad: 'Technology has many advantages for the society.', good: 'Technology has many advantages for society.', why: 'society в общем смысле без артикля (как nature, education).', en: { why: 'society in the general sense takes no article (like nature, education).' } },
        { g: 'error', bad: 'This problem is actual today.', good: 'This problem is relevant today.', why: 'actual = «фактический», а не «актуальный». Актуальный — relevant, topical.', en: { why: 'actual means «фактический», not «актуальный». «Актуальный» is relevant, topical.' } }
    ],

    // ---------- Лексика по частым темам ----------
    topics: [
        { id: 'education', icon: '🎓', title: 'Образование', en: { title: 'Education' }, items: [
            ['compulsory education', 'обязательное образование'], ['tuition fees', 'плата за обучение'], ['higher education', 'высшее образование'],
            ['academic performance', 'успеваемость'], ['vocational training', 'профессиональное обучение'], ['distance learning', 'дистанционное обучение'],
            ['rote learning', 'зубрёжка'], ['critical thinking skills', 'навыки критического мышления'], ['to drop out of school', 'бросить школу'],
            ['a well-rounded education', 'разностороннее образование'], ['to acquire knowledge', 'получать знания'], ['the curriculum', 'учебная программа'],
            ['extracurricular activities', 'внеклассные занятия'], ['lifelong learning', 'обучение на протяжении всей жизни']
        ] },
        { id: 'environment', icon: '🌍', title: 'Экология', en: { title: 'Environment' }, items: [
            ['climate change', 'изменение климата'], ['greenhouse gas emissions', 'выбросы парниковых газов'], ['renewable energy sources', 'возобновляемые источники энергии'],
            ['fossil fuels', 'ископаемое топливо'], ['carbon footprint', 'углеродный след'], ['to reduce waste', 'сокращать отходы'],
            ['deforestation', 'вырубка лесов'], ['endangered species', 'исчезающие виды'], ['environmentally friendly', 'экологичный'],
            ['sustainable development', 'устойчивое развитие'], ['natural habitats', 'естественная среда обитания'], ['single-use plastic', 'одноразовый пластик'],
            ['to take drastic measures', 'принимать решительные меры'], ['irreversible damage', 'необратимый ущерб']
        ] },
        { id: 'technology', icon: '💻', title: 'Технологии', en: { title: 'Technology' }, items: [
            ['technological advances', 'технологический прогресс'], ['artificial intelligence', 'искусственный интеллект'], ['to be addicted to', 'быть зависимым от'],
            ['screen time', 'время у экрана'], ['online privacy', 'конфиденциальность в интернете'], ['the digital divide', 'цифровое неравенство'],
            ['to automate jobs', 'автоматизировать рабочие места'], ['cutting-edge technology', 'передовые технологии'], ['face-to-face interaction', 'живое общение'],
            ['cybercrime', 'киберпреступность'], ['to rely heavily on', 'сильно полагаться на'], ['user-friendly', 'удобный в использовании'],
            ['social media platforms', 'социальные сети'], ['to stay connected', 'оставаться на связи']
        ] },
        { id: 'health', icon: '🩺', title: 'Здоровье', en: { title: 'Health' }, items: [
            ['a sedentary lifestyle', 'малоподвижный образ жизни'], ['a balanced diet', 'сбалансированное питание'], ['obesity rates', 'уровень ожирения'],
            ['life expectancy', 'продолжительность жизни'], ['preventive measures', 'профилактические меры'], ['mental health issues', 'проблемы с психическим здоровьем'],
            ['to boost the immune system', 'укреплять иммунитет'], ['public healthcare', 'государственное здравоохранение'], ['chronic diseases', 'хронические заболевания'],
            ['to lead a healthy lifestyle', 'вести здоровый образ жизни'], ['physical inactivity', 'недостаток физической активности'], ['to take regular exercise', 'регулярно заниматься спортом'],
            ['junk food', 'вредная еда, фастфуд'], ['medical treatment', 'лечение']
        ] },
        { id: 'crime', icon: '⚖️', title: 'Преступность', en: { title: 'Crime' }, items: [
            ['crime rates', 'уровень преступности'], ['to commit a crime', 'совершить преступление'], ['juvenile crime', 'подростковая преступность'],
            ['a deterrent', 'сдерживающий фактор'], ['to serve a prison sentence', 'отбывать срок'], ['rehabilitation programmes', 'программы реабилитации'],
            ['to reoffend', 'совершить повторное преступление'], ['law enforcement', 'правоохранительные органы'], ['capital punishment', 'смертная казнь'],
            ['community service', 'общественные работы'], ['to tackle crime', 'бороться с преступностью'], ['petty crime', 'мелкие правонарушения'],
            ['to break the law', 'нарушать закон'], ['the root causes of crime', 'коренные причины преступности']
        ] },
        { id: 'work', icon: '💼', title: 'Работа', en: { title: 'Work' }, items: [
            ['job satisfaction', 'удовлетворённость работой'], ['work-life balance', 'баланс работы и личной жизни'], ['flexible working hours', 'гибкий график'],
            ['to work remotely', 'работать удалённо'], ['career prospects', 'карьерные перспективы'], ['the unemployment rate', 'уровень безработицы'],
            ['to earn a living', 'зарабатывать на жизнь'], ['a demanding job', 'требовательная, тяжёлая работа'], ['job security', 'стабильность работы'],
            ['to climb the career ladder', 'подниматься по карьерной лестнице'], ['the gender pay gap', 'разрыв в оплате мужчин и женщин'], ['to be made redundant', 'попасть под сокращение'],
            ['a skilled workforce', 'квалифицированная рабочая сила'], ['burnout', 'выгорание']
        ] },
        { id: 'global', icon: '🌐', title: 'Глобализация и культура', en: { title: 'Globalisation and culture' }, items: [
            ['cultural diversity', 'культурное разнообразие'], ['multinational corporations', 'транснациональные корпорации'], ['cultural identity', 'культурная идентичность'],
            ['to preserve traditions', 'сохранять традиции'], ['international trade', 'международная торговля'], ['developing countries', 'развивающиеся страны'],
            ['a global village', 'глобальная деревня'], ['to adapt to a new culture', 'адаптироваться к новой культуре'], ['mass tourism', 'массовый туризм'],
            ['to broaden your horizons', 'расширять кругозор'], ['a melting pot', 'плавильный котёл'], ['local businesses', 'местный бизнес'],
            ['cultural exchange', 'культурный обмен'], ['the spread of English', 'распространение английского']
        ] },
        { id: 'media', icon: '📰', title: 'СМИ и реклама', en: { title: 'Media and advertising' }, items: [
            ['the mass media', 'СМИ'], ['news coverage', 'освещение в новостях'], ['fake news', 'фейковые новости'],
            ['to manipulate public opinion', 'манипулировать общественным мнением'], ['a reliable source', 'надёжный источник'], ['celebrity culture', 'культ знаменитостей'],
            ['advertising campaigns', 'рекламные кампании'], ['to target young people', 'быть нацеленным на молодёжь'], ['freedom of the press', 'свобода прессы'],
            ['invasion of privacy', 'вторжение в частную жизнь'], ['sensationalism', 'погоня за сенсациями'], ['to go viral', 'стать вирусным'],
            ['consumer behaviour', 'потребительское поведение'], ['biased reporting', 'предвзятая подача новостей']
        ] },
        { id: 'government', icon: '🏛', title: 'Государство и общество', en: { title: 'Government and society' }, items: [
            ['public spending', 'государственные расходы'], ['to allocate funds', 'выделять средства'], ['taxpayers\' money', 'деньги налогоплательщиков'],
            ['public services', 'государственные услуги'], ['infrastructure projects', 'инфраструктурные проекты'], ['social welfare', 'социальное обеспечение'],
            ['to impose restrictions', 'вводить ограничения'], ['to introduce legislation', 'принимать законы'], ['an ageing population', 'стареющее население'],
            ['income inequality', 'неравенство доходов'], ['to be a burden on', 'быть бременем для'], ['government subsidies', 'государственные субсидии'],
            ['to raise taxes', 'повышать налоги'], ['the general public', 'широкая общественность']
        ] },
        { id: 'cities', icon: '🏙', title: 'Города и транспорт', en: { title: 'Cities and transport' }, items: [
            ['urbanisation', 'урбанизация'], ['traffic congestion', 'пробки на дорогах'], ['public transport', 'общественный транспорт'],
            ['urban sprawl', 'разрастание городов'], ['affordable housing', 'доступное жильё'], ['the cost of living', 'стоимость жизни'],
            ['rural areas', 'сельская местность'], ['overcrowded cities', 'перенаселённые города'], ['green spaces', 'зелёные зоны'],
            ['to commute to work', 'ездить на работу'], ['air pollution', 'загрязнение воздуха'], ['pedestrian zones', 'пешеходные зоны'],
            ['to migrate to cities', 'переезжать в города'], ['quality of life', 'качество жизни']
        ] }
    ],

    // проверка своего текста (ielts.js → runCheck); позиция обязательна в эссе-мнении
    check: { kind: 'essay', min: 250, max: 320, paras: [4, 5], opinionTypes: ['opinion'] },

    // ---------- Конструктор: сочетания слов ----------
    // ok — все подходящие слова, bad — точно неверные (в вопросе «лишнее» нужно ≥3 ok)
    colloc: [
        { ex: 'Social media has a ___ impact on young people.', ok: ['significant', 'positive', 'negative', 'major', 'profound'], bad: ['tall', 'wide', 'thick', 'loud'] },
        { ex: 'Parents ___ an important role in education.', ok: ['play'], bad: ['make', 'do', 'give'] },
        { ex: 'Campaigns can ___ awareness of the problem.', ok: ['raise', 'increase'], bad: ['rise', 'arise', 'make'] },
        { ex: 'Governments must ___ the problem of homelessness.', ok: ['tackle', 'address', 'solve', 'deal with'], bad: ['decide', 'win', 'close'] },
        { ex: 'We should ___ more attention to mental health.', ok: ['pay', 'draw'], bad: ['make', 'do', 'put'] },
        { ex: 'Young people often have to ___ difficult decisions.', ok: ['make', 'take', 'reach'], bad: ['do', 'give', 'build'] },
        { ex: 'Students should ___ an effort to read more.', ok: ['make'], bad: ['do', 'build', 'create'] },
        { ex: 'Scientists ___ research into new medicines.', ok: ['do', 'carry out', 'conduct'], bad: ['make', 'build', 'give'] },
        { ex: 'This is a ___ argument for free education.', ok: ['strong', 'convincing', 'persuasive', 'compelling'], bad: ['hard', 'heavy', 'tall', 'thick'] },
        { ex: 'Better street lighting can help ___ crime.', ok: ['reduce', 'prevent', 'tackle', 'combat'], bad: ['low', 'short', 'small'] },
        { ex: 'Experts are trying to ___ a solution to traffic jams.', ok: ['find', 'propose', 'offer'], bad: ['do', 'put', 'take'] },
        { ex: 'A ___ number of people now work from home.', ok: ['large', 'growing', 'significant', 'small', 'increasing'], bad: ['tall', 'wide', 'heavy', 'thick'] },
        { ex: 'Exams ___ a lot of pressure on children.', ok: ['put', 'place'], bad: ['make', 'do', 'give'] },
        { ex: 'Many artists struggle to ___ a living.', ok: ['earn', 'make'], bad: ['win', 'take', 'do'] },
        { ex: 'Cheap flights ___ a risk to the environment.', ok: ['pose'], bad: ['make', 'do', 'give'] },
        { ex: 'Students should ___ advantage of online courses.', ok: ['take'], bad: ['make', 'do', 'get'] },
        { ex: 'Schools must ___ the needs of all children.', ok: ['meet', 'satisfy'], bad: ['reach', 'make', 'do'] },
        { ex: 'The ___ majority of people own a smartphone.', ok: ['vast', 'overwhelming'], bad: ['deep', 'tall', 'heavy'] },
        { ex: 'Young people should ___ every opportunity to travel.', ok: ['take', 'seize'], bad: ['make', 'do', 'hold'] },
        { ex: 'Fast food can ___ serious harm to health.', ok: ['cause', 'do'], bad: ['make', 'give', 'put'] },
        { ex: 'Some regions suffer from ___ levels of unemployment.', ok: ['high', 'low', 'rising'], bad: ['tall', 'big', 'heavy'] },
        { ex: 'The government should ___ steps to protect wildlife.', ok: ['take'], bad: ['make', 'do', 'give'] },
        { ex: 'Technology has ___ a huge difference to our lives.', ok: ['made'], bad: ['done', 'given', 'taken'] },
        { ex: 'Children should be taught to ___ responsibility for their actions.', ok: ['take', 'accept'], bad: ['make', 'do', 'give'] },
        { ex: 'Many people ___ the view that exams are unfair.', ok: ['take', 'hold', 'share'], bad: ['make', 'do', 'give'] },
        { ex: 'This policy could have ___ consequences.', ok: ['serious', 'negative', 'far-reaching', 'unintended'], bad: ['tall', 'thick', 'wide'] }
    ],

    // ---------- Конструктор: чем начать предложение ----------
    // группы связок по смыслу; в вариантах — одна связка нужной группы и по одной из других групп
    linkers: {
        en: {
            groups: {
                contrast: 'Contrast',
                addition: 'Addition',
                result: 'Result',
                example: 'Example'
            }
        },
        groups: {
            contrast: ['Противопоставление', ['However', 'Nevertheless', 'Even so']],
            addition: ['Добавление', ['Moreover', 'In addition', 'Furthermore', 'What is more']],
            result: ['Следствие', ['As a result', 'Therefore', 'Consequently', 'For this reason']],
            example: ['Пример', ['For example', 'For instance']]
        },
        // пример часто можно прочитать и как следствие — такие группы не ставим вариантами друг другу
        clash: [['example', 'result']],
        items: [
            { a: 'Many people believe that homework helps children learn.', b: '___, some experts argue that it causes unnecessary stress.', rel: 'contrast' },
            { a: 'Public transport reduces traffic in city centres.', b: '___, it produces far less pollution per passenger than private cars.', rel: 'addition' },
            { a: 'Fast food is cheap and widely available.', b: '___, many families eat it several times a week.', rel: 'result' },
            { a: 'Some sports are extremely expensive.', b: '___, a good set of golf clubs can cost over £1,000.', rel: 'example' },
            { a: 'Living in a big city offers many job opportunities.', b: '___, housing there is often very expensive.', rel: 'contrast' },
            { a: 'Many young people cannot afford to buy a home.', b: '___, they continue to live with their parents into their thirties.', rel: 'result' },
            { a: 'Learning a foreign language improves job prospects.', b: '___, it allows people to understand other cultures.', rel: 'addition' },
            { a: 'Some jobs are particularly stressful.', b: '___, doctors and nurses often work twelve-hour shifts.', rel: 'example' },
            { a: 'Social media helps people stay in touch with friends.', b: '___, it can make some users feel lonely and anxious.', rel: 'contrast' },
            { a: 'The population of cities is growing rapidly.', b: '___, there is increasing pressure on housing and transport.', rel: 'result' },
            { a: 'Regular exercise strengthens the heart.', b: '___, it helps people sleep better.', rel: 'addition' },
            { a: 'Some countries have successfully reduced plastic waste.', b: '___, Rwanda banned plastic bags in 2008.', rel: 'example' },
            { a: 'Electric cars produce no exhaust fumes.', b: '___, the electricity they use often comes from burning coal.', rel: 'contrast' },
            { a: 'Robots can work 24 hours a day without breaks.', b: '___, many factories are replacing workers with machines.', rel: 'result' },
            { a: 'Online courses are usually cheaper than traditional ones.', b: '___, students can study at any time that suits them.', rel: 'addition' },
            { a: 'Many traditional skills are disappearing.', b: '___, very few young people today know how to repair their own clothes.', rel: 'example' }
        ]
    },

    // ---------- Конструктор: найди ошибку ----------
    // [неверно|верно] — слово с ошибкой и исправление; [слово|] — лишнее слово
    errors: [
        { s: 'Many people [thinks|think] that university education should be free.', why: 'people — множественное число: people think.', en: { why: 'people is plural: people think.' } },
        { s: 'Governments should invest more money [to|in] public transport.', why: 'invest in something.', en: { why: 'invest in something.' } },
        { s: 'This essay will discuss both [point|points] of view.', why: 'После both — множественное число.', en: { why: 'After both, use the plural.' } },
        { s: 'The number of cars has increased [dramatical|dramatically] in recent years.', why: 'К глаголу — наречие: increased dramatically.', en: { why: 'A verb takes an adverb: increased dramatically.' } },
        { s: 'Education plays an important role [on|in] society.', why: 'play a role in something.', en: { why: 'play a role in something.' } },
        { s: 'People who live in cities [has|have] more opportunities.', why: 'people — множественное число: people who live… have.', en: { why: 'people is plural: people who live… have.' } },
        { s: 'Despite [of|] the cost, many people buy organic food.', why: 'Despite без of (in spite of — с of).', en: { why: 'Despite takes no of (in spite of does).' } },
        { s: 'There is a lot of useful [informations|information] online.', why: 'information — неисчисляемое, без -s.', en: { why: 'information is uncountable, no -s.' } },
        { s: 'Parents should spend more time [for|with] their children.', why: 'spend time with somebody.', en: { why: 'spend time with somebody.' } },
        { s: 'In conclusion, I strongly believe [what|that] exams are necessary.', why: 'believe that…, а не what (калька с «что»).', en: { why: 'believe that…, not what (a word-for-word translation of «что»).' } },
        { s: 'The government should [rise|raise] taxes on cigarettes.', why: 'raise — поднимать что-то; rise — подниматься самому.', en: { why: 'raise means to lift something; rise means to go up by itself.' } },
        { s: 'Many students suffer [of|from] stress before exams.', why: 'suffer from something.', en: { why: 'suffer from something.' } },
        { s: 'Older people are often [depend|dependent] on their families.', why: 'be dependent on (прилагательное) или depend on (глагол без be).', en: { why: 'be dependent on (adjective) or depend on (verb, without be).' } },
        { s: 'Working from home has many [advantage|advantages].', why: 'many + множественное число.', en: { why: 'many + plural.' } },
        { s: 'Advertising has a strong [affect|effect] on children.', why: 'effect — существительное, affect — глагол.', en: { why: 'effect is a noun, affect is a verb.' } },
        { s: 'Nowadays more and more people [is|are] moving to cities.', why: 'people — множественное число.', en: { why: 'people is plural.' } },
        { s: 'It is difficult to find a good [work|job] without a degree.', why: 'a job — исчисляемое (работа-должность); work — неисчисляемое.', en: { why: 'a job is countable (a position); work is uncountable.' } },
        { s: 'Young people should be [encourage|encouraged] to vote.', why: 'Пассив: be + третья форма — be encouraged.', en: { why: 'Passive: be + past participle, so be encouraged.' } }
    ],

    // ---------- Конструктор: переделай форму ----------
    transform: {
        title: 'Переделай форму',
        en: {
            title: 'Change the form',
            desc: 'Verb ↔ noun: reduce crime → a reduction in crime. Changes like this make an essay more academic and help you avoid repetition.',
            toB: 'Rewrite it with a noun or an adjective',
            toA: 'Rewrite it with a verb'
        },
        desc: 'Глагол ↔ существительное: reduce crime → a reduction in crime. Такие замены делают эссе академичнее и помогают не повторяться.',
        toB: 'Перепишите через существительное или прилагательное',
        toA: 'Перепишите через глагол',
        items: [
            { a: 'This policy will reduce crime.', b: 'This policy will lead to a reduction in crime.',
              wa: ['This policy will reduction crime.', 'This policy will reduced crime.'], wb: ['This policy will lead to a reduce in crime.', 'This policy will lead to reducing in crime.'] },
            { a: 'Technology has improved healthcare.', b: 'Technology has led to an improvement in healthcare.',
              wa: ['Technology has improvement healthcare.', 'Technology has improve healthcare.'], wb: ['Technology has led to an improve in healthcare.', 'Technology has led to an improving of healthcare.'] },
            { a: 'Tourism affects the environment.', b: 'Tourism has an effect on the environment.',
              wa: ['Tourism effects the environment.', 'Tourism affects on the environment.'], wb: ['Tourism has an affect on the environment.', 'Tourism has an effect to the environment.'], n: 'affect — глагол (влиять), effect — существительное (влияние): have an effect on.', en: { n: 'affect is a verb («влиять»), effect is a noun («влияние»): have an effect on.' } },
            { a: 'Pollution harms people\'s health.', b: 'Pollution is harmful to people\'s health.',
              wa: ['Pollution harmful people\'s health.', 'Pollution harms to people\'s health.'], wb: ['Pollution is harm to people\'s health.', 'Pollution is harmed to people\'s health.'] },
            { a: 'Children benefit from sport.', b: 'Sport is beneficial to children.',
              wa: ['Children benefit of sport.', 'Children are benefit from sport.'], wb: ['Sport is benefit to children.', 'Sport is beneficial from children.'] },
            { a: 'Many people depend on cars.', b: 'Many people are dependent on cars.',
              wa: ['Many people depend of cars.', 'Many people dependent on cars.'], wb: ['Many people are depend on cars.', 'Many people are dependent from cars.'] },
            { a: 'The government should regulate advertising.', b: 'There should be government regulation of advertising.',
              wa: ['The government should regulation advertising.', 'The government should regulates advertising.'], wb: ['There should be government regulate of advertising.', 'There should be government regulating of advertising.'] },
            { a: 'People are increasingly concerned about privacy.', b: 'There is growing concern about privacy.',
              wa: ['People are increasingly concern about privacy.', 'People are increasing concerned about privacy.'], wb: ['There is growing concerned about privacy.', 'There is growing concerns about privacy.'] },
            { a: 'Prices have risen, so many families struggle.', b: 'Due to the rise in prices, many families struggle.',
              wa: ['Prices have rose, so many families struggle.', 'Prices have raised, so many families struggle.'], wb: ['Due to prices have risen, many families struggle.', 'Due to the raise in prices, many families struggle.'], n: 'После due to — существительное, а не целое предложение: due to the rise in prices.', en: { n: 'Due to is followed by a noun, not a whole clause: due to the rise in prices.' } },
            { a: 'Cities are growing rapidly, which causes traffic problems.', b: 'The rapid growth of cities causes traffic problems.',
              wa: ['Cities are growing rapid, which causes traffic problems.', 'Cities are grow rapidly, which causes traffic problems.'], wb: ['The rapidly growth of cities causes traffic problems.', 'The rapid grow of cities causes traffic problems.'] },
            { a: 'If people consume less, there will be less waste.', b: 'Lower consumption will result in less waste.',
              wa: ['If people consumption less, there will be less waste.', 'If people consume fewer, there will be less waste.'], wb: ['Lower consume will result in less waste.', 'Lower consumption will result to less waste.'] },
            { a: 'Many young people cannot afford housing.', b: 'Housing is unaffordable for many young people.',
              wa: ['Many young people cannot afford for housing.', 'Many young people cannot affordable housing.'], wb: ['Housing is unafford for many young people.', 'Housing is unaffordability for many young people.'] }
        ]
    }
};
