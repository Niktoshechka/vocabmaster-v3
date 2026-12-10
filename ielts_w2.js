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

    // ---------- О задании ----------
    guide: {
        facts: [
            ['⏱', '40 минут', 'Task 2 весит в оценке за Writing вдвое больше, чем Task 1, поэтому начинать лучше с него.'],
            ['📏', 'От 250 слов', 'Если слов меньше, балл снижают. Оптимально 260–300: больше писать нет смысла, растёт риск ошибок.'],
            ['📊', '4 критерия', 'Каждый даёт четверть оценки. Хорошие идеи не спасут, если страдает язык, и наоборот.'],
            ['🧱', '4–5 абзацев', 'Вступление, 2–3 абзаца с аргументами, заключение. Одна главная мысль на абзац.']
        ],
        criteria: [
            { code: 'TR', title: 'Task Response', ru: 'Ответ на задание',
              b4: 'Ответ касается задания лишь отчасти или не в том формате. Позиция неясна, главные мысли трудно найти: они повторяются или ничем не подкреплены.',
              b5: 'Задание раскрыто частично. Позиция есть, но выражена непоследовательно. Мыслей мало, они почти не развиты, есть лишние детали, вывода может не быть.',
              b6: 'Ответил на все части вопроса, но некоторые мысли развиты слабо, позиция местами размыта.',
              b7: 'Все части вопроса раскрыты, позиция ясна от начала до конца, главные мысли развиты и подкреплены примерами.',
              b8: 'Все части вопроса раскрыты полно и по делу, позиция ясная, идеи хорошо развиты и убедительно подкреплены. Лишь изредка что-то раскрыто чуть слабее.',
              b9: 'Задание раскрыто полностью и глубоко: ясная последовательная позиция, каждая мысль развита до конца и точно по теме.' },
            { code: 'CC', title: 'Coherence & Cohesion', ru: 'Логика и связность',
              b4: 'Мысли есть, но идут без явного порядка, линии рассуждения не видно. Связки однообразные или неверные, абзацев нет или деление на них сбивает с толку.',
              b5: 'Какая-то организация есть, но общая линия видна не всегда. Связок мало или слишком много, бывают ошибки и повторы, абзацы неудачные или их нет.',
              b6: 'Текст в целом логичен, но связки используются механически или с ошибками, деление на абзацы не всегда удачно.',
              b7: 'Мысли идут в логичном порядке, у каждого абзаца ясная центральная идея, связок много разных и они стоят к месту.',
              b8: 'Всё выстроено логично, связки используются уверенно и без нажима, абзацы оформлены удачно. Недочёты единичные.',
              b9: 'Связность настолько естественная, что её не замечаешь. Абзацы безупречны, текст читается легко от начала до конца.' },
            { code: 'LR', title: 'Lexical Resource', ru: 'Словарный запас',
              b4: 'Только самые простые слова, они часто повторяются или не подходят по смыслу. Много ошибок в написании и формах слов, местами они мешают понять текст.',
              b5: 'Словаря едва хватает для задания. Заметные ошибки в написании и формах слов, иногда из-за них трудно понять мысль.',
              b6: 'Словаря хватает для задания, но есть повторы и ошибки в выборе слов, которые иногда мешают пониманию.',
              b7: 'Есть менее частые слова и устойчивые сочетания, видно чувство стиля. Ошибки в словах редкие.',
              b8: 'Широкий и гибкий словарь, точно передаёт оттенки смысла. Редкие слова и сочетания к месту, лишь изредка неточность в выборе слова.',
              b9: 'Очень широкий словарь, слова использованы естественно и точно. Ошибки — только редкие случайные описки.' },
            { code: 'GRA', title: 'Grammatical Range & Accuracy', ru: 'Грамматика',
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
    sets: [
        {
            id: 'w2_intro', icon: '🚪', title: 'Вступление', desc: 'Как начать эссе и перефразировать тему',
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
                { p: 'Not only does…, but it also…', ru: 'Не только…, но и…', ex: '*Not only* does recycling reduce waste, but it also saves energy.', n: 'После Not only в начале предложения порядок слов как в вопросе: Not only does it…', b: 7 },
                { p: 'Equally important is…', ru: 'Не менее важно…', ex: '*Equally important is* the role of parents in a child\'s education.', b: 7 },
                { p: 'Along with…,', ru: 'Наряду с…,', ex: '*Along with* lower costs, online shopping offers greater choice.' },
                { p: 'Similarly,…', ru: 'Аналогично,…', ex: '*Similarly*, many young people prefer streaming to traditional television.' },
                { p: 'Finally,…', ru: 'Наконец,…', ex: '*Finally*, tourism helps to preserve local traditions.' }
            ]
        },
        {
            id: 'w2_contrast', icon: '↔️', title: 'Контраст и уступка', desc: 'Противопоставить и признать чужой довод',
            note: 'Уступка (Admittedly…, However…) показывает зрелую аргументацию: ты видишь контрдовод и отвечаешь на него.',
            items: [
                { p: 'However,…', ru: 'Однако,…', ex: 'Cars are convenient. *However*, they are a major source of pollution.' },
                { p: 'On the one hand,…', ru: 'С одной стороны,…', ex: '*On the one hand*, big cities offer more job opportunities.' },
                { p: 'On the other hand,…', ru: 'С другой стороны,…', ex: '*On the other hand*, living in the countryside can be isolating.' },
                { p: 'Nevertheless,…', ru: 'Тем не менее,…', ex: 'The plan is expensive. *Nevertheless*, it would save money in the long run.' },
                { p: 'Although…,', ru: 'Хотя…,', ex: '*Although* tourism creates jobs, it can damage the environment.' },
                { p: 'Despite the fact that…', ru: 'Несмотря на то что…', ex: '*Despite the fact that* fast food is unhealthy, many people eat it every day.' },
                { p: 'In spite of…', ru: 'Несмотря на…', ex: '*In spite of* the high cost, many families choose private schools.', n: 'После in spite of / despite идёт существительное, а не целое предложение.' },
                { p: 'In contrast,…', ru: 'В отличие от этого,…', ex: 'Older people often prefer newspapers. *In contrast*, the young get their news online.' },
                { p: '…, whereas…', ru: '…, тогда как…', ex: 'Some students learn best alone, *whereas* others need to work in groups.' },
                { p: 'Admittedly,…', ru: 'Надо признать,…', ex: '*Admittedly*, there are some risks involved in this approach.', b: 7 },
                { p: 'That said,…', ru: 'И всё же / При этом', ex: 'Technology has made us more connected. *That said*, many people feel lonelier than ever.', b: 7 },
                { p: 'It is true that…, but…', ru: 'Действительно,…, но…', ex: '*It is true that* exams cause stress, but they also motivate students.' },
                { p: 'While it may be true that…,', ru: 'Хотя, возможно, и правда, что…,', ex: '*While it may be true that* robots replace some jobs, they also create new ones.', b: 7 },
                { p: 'On the contrary,…', ru: 'Напротив,…', ex: 'Homework is not a waste of time. *On the contrary*, it helps students remember what they learn.', n: 'Только чтобы опровергнуть предыдущее утверждение, а не для простого сравнения (для него — In contrast).' },
                { p: 'Conversely,…', ru: 'И наоборот,…', ex: 'Wealthy countries consume most resources. *Conversely*, poorer nations suffer most from climate change.', b: 7 }
            ]
        },
        {
            id: 'w2_cause', icon: '🔗', title: 'Причина и следствие', desc: 'Объяснить, почему и к чему это ведёт',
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
                { p: 'From my own experience,…', ru: 'По собственному опыту,…', ex: '*From my own experience*, learning online requires a lot of self-discipline.', n: 'Уместно, если вопрос касается личного опыта; в остальных случаях лучше обобщённые примеры.' }
            ]
        },
        {
            id: 'w2_hedge', icon: '🤔', title: 'Осторожные формулировки', desc: 'Без категоричных «всегда» и «все»',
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
            items: [
                { p: 'The main advantage of … is that…', ru: 'Главное преимущество … в том, что…', ex: '*The main advantage of* online learning is its flexibility.' },
                { p: 'One major drawback of … is…', ru: 'Один из серьёзных недостатков … — …', ex: '*One major drawback of* city life is the high cost of living.' },
                { p: '… outweigh …', ru: '… перевешивают …', ex: 'In my view, the benefits *outweigh* the drawbacks.' },
                { p: '… offers a number of benefits.', ru: '… даёт ряд преимуществ.', ex: 'Living abroad *offers a number of benefits*.' },
                { p: 'On the plus side,…', ru: 'Из плюсов: …', ex: '*On the plus side*, working from home saves time.', n: 'Чуть менее формально, но в эссе допустимо.' },
                { p: 'The downside is that…', ru: 'Минус в том, что…', ex: '*The downside is that* it can be hard to separate work and home life.' },
                { p: '… is beneficial for…', ru: '… полезно для…', ex: 'Learning a musical instrument *is beneficial for* children\'s development.' },
                { p: '… has a detrimental effect on…', ru: '… пагубно влияет на…', ex: 'Lack of sleep *has a detrimental effect on* concentration.', b: 7 },
                { p: 'One cannot ignore the fact that…', ru: 'Нельзя игнорировать тот факт, что…', ex: '*One cannot ignore the fact that* nuclear accidents can be catastrophic.', b: 7 },
                { p: '… comes at a cost.', ru: '… имеет свою цену.', ex: 'This convenience *comes at a cost*.', b: 7 },
                { p: 'to weigh up the pros and cons of…', ru: 'взвесить плюсы и минусы…', ex: 'Before moving abroad, it is wise to weigh up *the pros and cons*.' },
                { p: '… is a double-edged sword.', ru: '… палка о двух концах.', ex: 'Social media *is a double-edged sword*.', n: 'Устойчивое выражение: в эссе уместно один раз.', b: 7 }
            ]
        },
        {
            id: 'w2_concl', icon: '🏁', title: 'Заключение', desc: 'Подвести итог',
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

    // ---------- Простое → band 7 ----------
    // s: простое слово, b: академичная замена, ru: перевод замены, ex: предложение (*…* — место, куда подходят оба)
    upgrades: [
        { s: 'good', b: 'beneficial', ru: 'полезный', ex: 'Regular exercise is *X* for mental health.' },
        { s: 'bad', b: 'harmful', ru: 'вредный', ex: 'Air pollution has a *X* effect on health.' },
        { s: 'big problem', b: 'pressing issue', ru: 'острая проблема', ex: 'Unemployment is a *X* in many regions.' },
        { s: 'very important', b: 'crucial', ru: 'крайне важный', ex: 'Education is *X* for a country\'s development.' },
        { s: 'a lot of', b: 'a great deal of', ru: 'много (с неисчисляемыми)', ex: 'This job requires *X* patience.' },
        { s: 'many', b: 'numerous', ru: 'многочисленные', ex: 'There are *X* reasons for this trend.' },
        { s: 'think', b: 'believe', ru: 'считать', ex: 'Many experts *X* that the trend will continue.' },
        { s: 'show', b: 'demonstrate', ru: 'показывать, доказывать', ex: 'These figures *X* that the policy is working.' },
        { s: 'get', b: 'obtain', ru: 'получать', ex: 'It can be difficult to *X* a work visa.' },
        { s: 'help', b: 'assist', ru: 'помогать', ex: 'Volunteers *X* elderly people with their shopping.' },
        { s: 'make worse', b: 'exacerbate', ru: 'усугублять', ex: 'Cutting funding would only *X* the problem.' },
        { s: 'make better', b: 'improve', ru: 'улучшать', ex: 'New laws could *X* working conditions.' },
        { s: 'go up', b: 'rise', ru: 'расти', ex: 'House prices are expected to *X* again next year.' },
        { s: 'go down', b: 'decline', ru: 'снижаться', ex: 'Crime rates are expected to *X*.' },
        { s: 'need', b: 'require', ru: 'требовать', ex: 'Most jobs now *X* basic computer skills.' },
        { s: 'buy', b: 'purchase', ru: 'покупать', ex: 'More and more people *X* goods online.' },
        { s: 'enough', b: 'sufficient', ru: 'достаточный', ex: 'Many students do not get *X* sleep.' },
        { s: 'get rid of', b: 'eliminate', ru: 'устранить, искоренить', ex: 'It is impossible to *X* poverty completely.' },
        { s: 'look into', b: 'investigate', ru: 'расследовать, изучать', ex: 'The government should *X* the causes of the problem.' },
        { s: 'find out', b: 'determine', ru: 'установить, выяснить', ex: 'Further research is needed to *X* the long-term effects.' },
        { s: 'deal with', b: 'tackle', ru: 'решать (проблему)', ex: 'Governments must *X* climate change together.' },
        { s: 'kids', b: 'children', ru: 'дети', ex: '*X* spend too much time in front of screens.' },
        { s: 'things', b: 'factors', ru: 'факторы', ex: 'Several *X* contribute to obesity.' },
        { s: 'old people', b: 'elderly people', ru: 'пожилые люди', ex: '*X* often feel isolated.' },
        { s: 'poor people', b: 'people on low incomes', ru: 'люди с низким доходом', ex: 'Rising prices hit *X* hardest.' },
        { s: 'rich', b: 'wealthy', ru: 'богатый, обеспеченный', ex: '*X* countries should help developing nations.' },
        { s: 'cheap', b: 'affordable', ru: 'доступный по цене', ex: 'The city needs more *X* housing.' },
        { s: 'very big', b: 'substantial', ru: 'значительный', ex: 'The project will require a *X* investment.' },
        { s: 'very small', b: 'negligible', ru: 'ничтожный, пренебрежимо малый', ex: 'The difference in cost is *X*.' },
        { s: 'a lot', b: 'considerably', ru: 'значительно', ex: 'Prices have risen *X* in recent years.' },
        { s: 'very bad', b: 'severe', ru: 'серьёзный, тяжёлый', ex: 'The storm caused *X* damage.' },
        { s: 'hard', b: 'challenging', ru: 'трудный, требующий усилий', ex: 'Learning a language as an adult can be *X*.' },
        { s: 'easy', b: 'straightforward', ru: 'простой, несложный', ex: 'The application process is relatively *X*.' },
        { s: 'change', b: 'transform', ru: 'преобразить', ex: 'Artificial intelligence will *X* the way we work.' },
        { s: 'keep', b: 'maintain', ru: 'поддерживать, сохранять', ex: 'It is important to *X* a healthy lifestyle.' },
        { s: 'give', b: 'provide', ru: 'предоставлять', ex: 'Employers should *X* training for their staff.' },
        { s: 'happen', b: 'occur', ru: 'происходить', ex: 'Most road accidents *X* at night.' },
        { s: 'famous', b: 'renowned', ru: 'известный, прославленный', ex: 'The city is *X* for its architecture.' },
        { s: 'dangerous', b: 'hazardous', ru: 'опасный', ex: 'Some jobs are extremely *X*.' },
        { s: 'clear', b: 'evident', ru: 'очевидный', ex: 'It is *X* that change is needed.' },
        { s: 'put up with', b: 'tolerate', ru: 'терпеть, мириться', ex: 'Residents should not have to *X* constant noise.' },
        { s: 'set up', b: 'establish', ru: 'учредить, создать', ex: 'The government plans to *X* new training centres.' },
        { s: 'cut down on', b: 'reduce', ru: 'сокращать', ex: 'People should *X* their sugar intake.' },
        { s: 'start', b: 'launch', ru: 'запустить', ex: 'The city will *X* a new recycling scheme next year.' },
        { s: 'stop', b: 'prevent', ru: 'предотвращать', ex: 'Strict laws alone cannot *X* crime.' },
        { s: 'nice', b: 'pleasant', ru: 'приятный', ex: 'Parks make cities more *X* places to live.' },
        { s: 'talk about', b: 'discuss', ru: 'обсуждать', ex: 'This essay will *X* both points of view.' },
        { s: 'sure', b: 'certain', ru: 'уверенный, несомненный', ex: 'It is not *X* that the plan will work.' },
        { s: 'very expensive', b: 'prohibitively expensive', ru: 'непомерно дорогой', ex: 'University fees are *X* for many families.' },
        { s: 'lots of people say', b: 'it is widely believed', ru: 'широко распространено мнение', ex: '*X* that money cannot buy happiness.' }
    ],

    // ---------- Чего избегать ----------
    // g: 'style' — разговорный стиль, 'error' — типичные ошибки русскоязычных
    avoid: [
        { g: 'style', bad: 'There are a lot of reasons for this.', good: 'There are numerous reasons for this.', why: 'a lot of / lots of — разговорное. В эссе: numerous, a large number of, a great deal of.' },
        { g: 'style', bad: 'Kids spend too much time online.', good: 'Children spend too much time online.', why: 'kids — разговорное слово.' },
        { g: 'style', bad: 'It doesn\'t solve the problem.', good: 'It does not solve the problem.', why: 'Сокращения (don\'t, it\'s, can\'t) в академическом письме не используются.' },
        { g: 'style', bad: 'And this is not the only problem.', good: 'In addition, this is not the only problem.', why: 'And, But, So в начале предложения звучат разговорно. Лучше In addition, However, Therefore.' },
        { g: 'style', bad: 'People buy clothes, gadgets, etc.', good: 'People buy items such as clothes and gadgets.', why: 'etc. и and so on выглядят как недосказанность: назови конкретные примеры через such as.' },
        { g: 'style', bad: 'If you exercise, you feel better.', good: 'People who exercise regularly tend to feel better.', why: 'Обращение «you» к читателю — разговорный стиль. Пиши обобщённо: people, individuals, one.' },
        { g: 'style', bad: 'Why do people do this? Because it is cheap.', good: 'People do this mainly because it is cheap.', why: 'Риторические вопросы в эссе неуместны: пиши утверждения.' },
        { g: 'style', bad: 'This is a really, really big problem!', good: 'This is an extremely serious problem.', why: 'really, very very и восклицательные знаки — эмоциональный разговорный стиль.' },
        { g: 'style', bad: 'In my opinion, I think that…', good: 'In my opinion,…', why: 'In my opinion и I think значат одно и то же: это тавтология.' },
        { g: 'style', bad: 'Since time immemorial, people have argued about this.', good: 'People have long argued about this.', why: 'Выученные пафосные клише экзаменатор узнаёт и не засчитывает как хороший словарь.' },
        { g: 'style', bad: 'Last but not least, it is cheap.', good: 'Finally, it is cheap.', why: 'Затёртое клише. Простое Finally звучит естественнее.' },
        { g: 'style', bad: 'Everybody knows that smoking is bad.', good: 'It is widely accepted that smoking is harmful.', why: '«Все знают» — слишком категорично и разговорно.' },
        { g: 'style', bad: 'The plan is OK, but it costs a lot of money.', good: 'The plan is acceptable, but it is very costly.', why: 'OK и a lot of money — разговорные. В эссе: acceptable, satisfactory; costly, expensive.' },
        { g: 'error', bad: 'In nowadays, many people work remotely.', good: 'Nowadays, many people work remotely.', why: 'Калька с «в наше время». Nowadays без предлога.' },
        { g: 'error', bad: 'The most of people prefer cities.', good: 'Most people prefer cities.', why: 'Most people без the и of.' },
        { g: 'error', bad: 'This essay will discuss about both views.', good: 'This essay will discuss both views.', why: 'discuss без about (но a discussion about).' },
        { g: 'error', bad: 'Success depends from hard work.', good: 'Success depends on hard work.', why: 'depend on, а не from.' },
        { g: 'error', bad: 'Students need more informations.', good: 'Students need more information.', why: 'information, advice, knowledge, research неисчисляемые: без -s и без a.' },
        { g: 'error', bad: 'People is becoming more aware of this.', good: 'People are becoming more aware of this.', why: 'people — множественное число: people are.' },
        { g: 'error', bad: 'According to me, this is unfair.', good: 'In my view, this is unfair.', why: 'According to me не говорят. According to + чужое мнение (According to experts).' },
        { g: 'error', bad: 'On my opinion, this is a mistake.', good: 'In my opinion, this is a mistake.', why: 'Предлог in: in my opinion, in my view.' },
        { g: 'error', bad: 'Many students do mistakes in exams.', good: 'Many students make mistakes in exams.', why: 'make a mistake, make a decision; но do research, do harm.' },
        { g: 'error', bad: 'It is more easier to study online.', good: 'It is easier to study online.', why: 'Двойное сравнение: либо easier, либо more + длинное прилагательное.' },
        { g: 'error', bad: 'The government must to act now.', good: 'The government must act now.', why: 'После must, can, should глагол без to.' },
        { g: 'error', bad: 'Technology has many advantages for the society.', good: 'Technology has many advantages for society.', why: 'society в общем смысле без артикля (как nature, education).' },
        { g: 'error', bad: 'This problem is actual today.', good: 'This problem is relevant today.', why: 'actual = «фактический», а не «актуальный». Актуальный — relevant, topical.' }
    ],

    // ---------- Лексика по частым темам ----------
    topics: [
        { id: 'education', icon: '🎓', title: 'Образование', items: [
            ['compulsory education', 'обязательное образование'], ['tuition fees', 'плата за обучение'], ['higher education', 'высшее образование'],
            ['academic performance', 'успеваемость'], ['vocational training', 'профессиональное обучение'], ['distance learning', 'дистанционное обучение'],
            ['rote learning', 'зубрёжка'], ['critical thinking skills', 'навыки критического мышления'], ['to drop out of school', 'бросить школу'],
            ['a well-rounded education', 'разностороннее образование'], ['to acquire knowledge', 'получать знания'], ['the curriculum', 'учебная программа'],
            ['extracurricular activities', 'внеклассные занятия'], ['lifelong learning', 'обучение на протяжении всей жизни']
        ] },
        { id: 'environment', icon: '🌍', title: 'Экология', items: [
            ['climate change', 'изменение климата'], ['greenhouse gas emissions', 'выбросы парниковых газов'], ['renewable energy sources', 'возобновляемые источники энергии'],
            ['fossil fuels', 'ископаемое топливо'], ['carbon footprint', 'углеродный след'], ['to reduce waste', 'сокращать отходы'],
            ['deforestation', 'вырубка лесов'], ['endangered species', 'исчезающие виды'], ['environmentally friendly', 'экологичный'],
            ['sustainable development', 'устойчивое развитие'], ['natural habitats', 'естественная среда обитания'], ['single-use plastic', 'одноразовый пластик'],
            ['to take drastic measures', 'принимать решительные меры'], ['irreversible damage', 'необратимый ущерб']
        ] },
        { id: 'technology', icon: '💻', title: 'Технологии', items: [
            ['technological advances', 'технологический прогресс'], ['artificial intelligence', 'искусственный интеллект'], ['to be addicted to', 'быть зависимым от'],
            ['screen time', 'время у экрана'], ['online privacy', 'конфиденциальность в интернете'], ['the digital divide', 'цифровое неравенство'],
            ['to automate jobs', 'автоматизировать рабочие места'], ['cutting-edge technology', 'передовые технологии'], ['face-to-face interaction', 'живое общение'],
            ['cybercrime', 'киберпреступность'], ['to rely heavily on', 'сильно зависеть от'], ['user-friendly', 'удобный в использовании'],
            ['social media platforms', 'социальные сети'], ['to stay connected', 'оставаться на связи']
        ] },
        { id: 'health', icon: '🩺', title: 'Здоровье', items: [
            ['a sedentary lifestyle', 'малоподвижный образ жизни'], ['a balanced diet', 'сбалансированное питание'], ['obesity rates', 'уровень ожирения'],
            ['life expectancy', 'продолжительность жизни'], ['preventive measures', 'профилактические меры'], ['mental health issues', 'проблемы с психическим здоровьем'],
            ['to boost the immune system', 'укреплять иммунитет'], ['public healthcare', 'государственное здравоохранение'], ['chronic diseases', 'хронические заболевания'],
            ['to lead a healthy lifestyle', 'вести здоровый образ жизни'], ['physical inactivity', 'недостаток физической активности'], ['to take regular exercise', 'регулярно заниматься спортом'],
            ['junk food', 'вредная еда, фастфуд'], ['medical treatment', 'лечение']
        ] },
        { id: 'crime', icon: '⚖️', title: 'Преступность', items: [
            ['crime rates', 'уровень преступности'], ['to commit a crime', 'совершить преступление'], ['juvenile crime', 'подростковая преступность'],
            ['a deterrent', 'сдерживающий фактор'], ['to serve a prison sentence', 'отбывать срок'], ['rehabilitation programmes', 'программы реабилитации'],
            ['to reoffend', 'совершить повторное преступление'], ['law enforcement', 'правоохранительные органы'], ['capital punishment', 'смертная казнь'],
            ['community service', 'общественные работы'], ['to tackle crime', 'бороться с преступностью'], ['petty crime', 'мелкие правонарушения'],
            ['to break the law', 'нарушать закон'], ['the root causes of crime', 'коренные причины преступности']
        ] },
        { id: 'work', icon: '💼', title: 'Работа', items: [
            ['job satisfaction', 'удовлетворённость работой'], ['work-life balance', 'баланс работы и личной жизни'], ['flexible working hours', 'гибкий график'],
            ['to work remotely', 'работать удалённо'], ['career prospects', 'карьерные перспективы'], ['the unemployment rate', 'уровень безработицы'],
            ['to earn a living', 'зарабатывать на жизнь'], ['a demanding job', 'требовательная, тяжёлая работа'], ['job security', 'стабильность работы'],
            ['to climb the career ladder', 'подниматься по карьерной лестнице'], ['the gender pay gap', 'разрыв в оплате мужчин и женщин'], ['to be made redundant', 'попасть под сокращение'],
            ['a skilled workforce', 'квалифицированная рабочая сила'], ['burnout', 'выгорание']
        ] },
        { id: 'global', icon: '🌐', title: 'Глобализация и культура', items: [
            ['cultural diversity', 'культурное разнообразие'], ['multinational corporations', 'транснациональные корпорации'], ['cultural identity', 'культурная идентичность'],
            ['to preserve traditions', 'сохранять традиции'], ['international trade', 'международная торговля'], ['developing countries', 'развивающиеся страны'],
            ['a global village', 'глобальная деревня'], ['to adapt to a new culture', 'адаптироваться к новой культуре'], ['mass tourism', 'массовый туризм'],
            ['to broaden your horizons', 'расширять кругозор'], ['a melting pot', 'плавильный котёл'], ['local businesses', 'местный бизнес'],
            ['cultural exchange', 'культурный обмен'], ['the spread of English', 'распространение английского']
        ] },
        { id: 'media', icon: '📰', title: 'СМИ и реклама', items: [
            ['the mass media', 'СМИ'], ['news coverage', 'освещение в новостях'], ['fake news', 'фейковые новости'],
            ['to manipulate public opinion', 'манипулировать общественным мнением'], ['a reliable source', 'надёжный источник'], ['celebrity culture', 'культ знаменитостей'],
            ['advertising campaigns', 'рекламные кампании'], ['to target young people', 'быть нацеленным на молодёжь'], ['freedom of the press', 'свобода прессы'],
            ['invasion of privacy', 'вторжение в частную жизнь'], ['sensationalism', 'погоня за сенсациями'], ['to go viral', 'стать вирусным'],
            ['consumer behaviour', 'потребительское поведение'], ['biased reporting', 'предвзятая подача новостей']
        ] },
        { id: 'government', icon: '🏛', title: 'Государство и общество', items: [
            ['public spending', 'государственные расходы'], ['to allocate funds', 'выделять средства'], ['taxpayers\' money', 'деньги налогоплательщиков'],
            ['public services', 'государственные услуги'], ['infrastructure projects', 'инфраструктурные проекты'], ['social welfare', 'социальное обеспечение'],
            ['to impose restrictions', 'вводить ограничения'], ['to introduce legislation', 'принимать законы'], ['an ageing population', 'стареющее население'],
            ['income inequality', 'неравенство доходов'], ['to be a burden on', 'быть бременем для'], ['government subsidies', 'государственные субсидии'],
            ['to raise taxes', 'повышать налоги'], ['the general public', 'широкая общественность']
        ] },
        { id: 'cities', icon: '🏙', title: 'Города и транспорт', items: [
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
        { s: 'Many people [thinks|think] that university education should be free.', why: 'people — множественное число: people think.' },
        { s: 'Governments should invest more money [to|in] public transport.', why: 'invest in something.' },
        { s: 'This essay will discuss both [point|points] of view.', why: 'После both — множественное число.' },
        { s: 'The number of cars has increased [dramatical|dramatically] in recent years.', why: 'К глаголу — наречие: increased dramatically.' },
        { s: 'Education plays an important role [on|in] society.', why: 'play a role in something.' },
        { s: 'People who live in cities [has|have] more opportunities.', why: 'people — множественное число: people who live… have.' },
        { s: 'Despite [of|] the cost, many people buy organic food.', why: 'Despite без of (in spite of — с of).' },
        { s: 'There is a lot of useful [informations|information] online.', why: 'information — неисчисляемое, без -s.' },
        { s: 'Parents should spend more time [for|with] their children.', why: 'spend time with somebody.' },
        { s: 'In conclusion, I strongly believe [what|that] exams are necessary.', why: 'believe that…, а не what (калька с «что»).' },
        { s: 'The government should [rise|raise] taxes on cigarettes.', why: 'raise — поднимать что-то; rise — подниматься самому.' },
        { s: 'Many students suffer [of|from] stress before exams.', why: 'suffer from something.' },
        { s: 'Older people are often [depend|dependent] on their families.', why: 'be dependent on (прилагательное) или depend on (глагол без be).' },
        { s: 'Working from home has many [advantage|advantages].', why: 'many + множественное число.' },
        { s: 'Advertising has a strong [affect|effect] on children.', why: 'effect — существительное, affect — глагол.' },
        { s: 'Nowadays more and more people [is|are] moving to cities.', why: 'people — множественное число.' },
        { s: 'It is difficult to find a good [work|job] without a degree.', why: 'a job — исчисляемое (работа-должность); work — неисчисляемое.' },
        { s: 'Young people should be [encourage|encouraged] to vote.', why: 'Пассив: be + третья форма — be encouraged.' }
    ],

    // ---------- Конструктор: переделай форму ----------
    transform: {
        title: 'Переделай форму',
        desc: 'Глагол ↔ существительное: reduce crime → a reduction in crime. Такие замены делают эссе академичнее и помогают не повторяться.',
        toB: 'Перепишите через существительное или прилагательное',
        toA: 'Перепишите через глагол',
        items: [
            { a: 'This policy will reduce crime.', b: 'This policy will lead to a reduction in crime.',
              wa: ['This policy will reduction crime.', 'This policy will reduced crime.'], wb: ['This policy will lead to a reduce in crime.', 'This policy will lead to reducing in crime.'] },
            { a: 'Technology has improved healthcare.', b: 'Technology has led to an improvement in healthcare.',
              wa: ['Technology has improvement healthcare.', 'Technology has improve healthcare.'], wb: ['Technology has led to an improve in healthcare.', 'Technology has led to an improving of healthcare.'] },
            { a: 'Tourism affects the environment.', b: 'Tourism has an effect on the environment.',
              wa: ['Tourism effects the environment.', 'Tourism affects on the environment.'], wb: ['Tourism has an affect on the environment.', 'Tourism has an effect to the environment.'], n: 'affect — глагол (влиять), effect — существительное (влияние): have an effect on.' },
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
              wa: ['Prices have rose, so many families struggle.', 'Prices have raised, so many families struggle.'], wb: ['Due to prices have risen, many families struggle.', 'Due to the raise in prices, many families struggle.'], n: 'После due to — существительное, а не целое предложение: due to the rise in prices.' },
            { a: 'Cities are growing rapidly, which causes traffic problems.', b: 'The rapid growth of cities causes traffic problems.',
              wa: ['Cities are growing rapid, which causes traffic problems.', 'Cities are grow rapidly, which causes traffic problems.'], wb: ['The rapidly growth of cities causes traffic problems.', 'The rapid grow of cities causes traffic problems.'] },
            { a: 'If people consume less, there will be less waste.', b: 'Lower consumption will result in less waste.',
              wa: ['If people consumption less, there will be less waste.', 'If people consume fewer, there will be less waste.'], wb: ['Lower consume will result in less waste.', 'Lower consumption will result to less waste.'] },
            { a: 'Many young people cannot afford housing.', b: 'Housing is unaffordable for many young people.',
              wa: ['Many young people cannot afford for housing.', 'Many young people cannot affordable housing.'], wb: ['Housing is unafford for many young people.', 'Housing is unaffordability for many young people.'] }
        ]
    }
};
