// ielts_w1g.js — контент вкладки «🎓 IELTS», блок Writing Task 1 General Training (письма).
// Тексты оригинальные (не из материалов Cambridge / British Council / IDP). Формат фраз как в ielts_w2.js.
// Задание письма — card { title, lead, points, begin }, образец — sample (строки письма по абзацам).
window.IELTS_SKILLS = window.IELTS_SKILLS || {};
window.IELTS_SKILLS.w1g = {
    id: 'w1g',
    icon: '✉️',
    title: 'Writing Task 1 · General',
    sub: 'Письма: формальные, полуформальные и дружеские',
    uiEn: {
        subs: [
            ['guide', '📋 About the task'],
            ['types', '🧩 Letter types'],
            ['phrases', '💬 Phrases'],
            ['upgrade', '🎩 More formal'],
            ['avoid', '⚠️ Mistakes'],
            ['drill', '🏋️ Drills'],
            ['check', '✍️ Check your writing']
        ],
        nextLabel: 'Next: letter types →',
        timeTitle: '⏱ How to spend the 20 minutes',
        typesLead: 'The reader sets the tone of the letter: formal to a company you do not know, semi-formal to a neighbour or a teacher, informal to a friend. The greeting, the phrases and the signature must match in tone from start to finish.',
        recognizeLabel: 'How to tell it is this type',
        questionLabel: 'Task',
        templateLabel: 'Letter outline (replace the highlighted parts with your own)',
        sampleLabel: '✉️ Model letter',
        sampleNote: 'Phrases from the “Phrases” section are highlighted. The letter was written for this app: names, products and situations are invented.',
        phrasesLead: 'Phrases for letters: greeting and signing off, the purpose of the letter, complaints, requests, apologies and thanks, invitations and advice, news for a friend, formal expressions. The <span class="ie-b7">7+</span> badge marks band 7+ expressions.',
        upgradeTitle: 'Informal → formal',
        upgradeTask: 'Replace the highlighted part with a more formal option',
        upgradeLead: 'In a formal letter, simple everyday words are replaced with neutral, official ones: get → receive, tell → inform, want → would like. In a letter to a friend, on the contrary, official words sound cold.',
        avoidTitle: 'Which option is better for a letter',
        avoidTask: 'Which option is better for this letter?',
        avoidLead: 'A letter most often loses marks for a mixed tone, a greeting and closing that do not match, bullet points that are not covered and typical mistakes with prepositions.',
        avoidGroups: [['style', '🎩 Tone and layout'], ['error', '🇷🇺 Typical mistakes of Russian speakers']],
        parasTitle: 'Build the letter'
    },
    en: {
        sub: 'Letters: formal, semi-formal and informal'
    },

    ui: {
        subs: [
            ['guide', '📋 О задании'], ['types', '🧩 Типы писем'], ['phrases', '💬 Фразы'],
            ['upgrade', '🎩 Формальнее'], ['avoid', '⚠️ Ошибки'], ['drill', '🏋️ Конструктор'], ['check', '✍️ Проверка текста']
        ],
        nextLabel: 'Дальше: типы писем →',
        timeTitle: '⏱ Как распределить 20 минут',
        typesLead: 'Тон письма задаёт адресат: незнакомой компании — формально, соседу или преподавателю — полуформально, другу — по-дружески. Обращение, фразы и подпись должны совпадать по тону от начала до конца.',
        recognizeLabel: 'Как понять, что это этот тип',
        questionLabel: 'Задание',
        templateLabel: 'Каркас письма (подставь своё вместо выделенного)',
        sampleLabel: '✉️ Образец письма',
        sampleNote: 'Выделены фразы из раздела «Фразы». Письмо написано для приложения: имена, товары и ситуации придуманы.',
        phrasesLead: 'Фразы для писем: обращение и подпись, цель письма, жалоба, просьба, извинение и благодарность, приглашение и совет, новости для друга, формальные обороты. Значок <span class="ie-b7">7+</span> отмечает выражения уровня band 7 и выше.',
        upgradeTitle: 'Неформально → формально',
        upgradeTask: 'Замените выделенное на более формальный вариант',
        upgradeLead: 'В формальном письме простые разговорные слова заменяют нейтрально-официальными: get → receive, tell → inform, want → would like. В письме другу, наоборот, официальные слова звучат холодно.',
        avoidTitle: 'Какой вариант лучше для письма',
        avoidTask: 'Какой вариант лучше для этого письма?',
        avoidLead: 'Чаще всего балл за письмо снижают за смешанный тон, неправильную пару «обращение — подпись», нераскрытые пункты задания и типичные ошибки с предлогами.',
        avoidGroups: [['style', '🎩 Тон и оформление'], ['error', '🇷🇺 Типичные ошибки русскоязычных']],
        quietShort: true, // обращения и подписи в разделе ошибок без озвучки
        parasTitle: 'Собери письмо'
    },

    // проверка своего текста (ielts.js → runCheck); тон письма — tone у типа
    check: { kind: 'letter', min: 150, max: 200 },

    // ---------- О задании ----------
    guide: {
        en: {
            facts: [
                ['⏱', '20 minutes', 'The letter counts half as much as the essay: do not spend more than 20 minutes on it.'],
                ['📏', '150+ words', '160–190 words is ideal. You do not need to write an address or a date.'],
                ['✉️', '3 bullet points', 'The task always has three bullet points and you must cover each one: a missed point lowers your score.'],
                ['🎩', 'The right tone', 'Formal, semi-formal or informal, depending on the reader. One tone from start to finish.']
            ],
            timePlan: [
                ['3 min', 'Decide who you are writing to (the tone) and why. Jot down 2 ideas for each bullet point.'],
                ['15 min', 'Greeting → purpose of the letter → one paragraph per bullet point → closing and signature.'],
                ['2 min', 'Check the tone, the greeting–closing pair, contractions in a formal letter, prepositions.']
            ],
            checklist: [
                'The tone suits the reader',
                'The greeting and the closing match',
                'The purpose of the letter is clear from the first paragraph',
                'Each of the three bullet points is covered in its own paragraph',
                'No contractions in a formal letter',
                'There is a closing: what you expect from the reader',
                'No address or date needed',
                'At least 150 words'
            ]
        },
        facts: [
            ['⏱', '20 минут', 'Письмо весит вдвое меньше эссе: не трать на него больше 20 минут.'],
            ['📏', 'От 150 слов', 'Оптимально 160–190 слов. Адрес и дату писать не нужно.'],
            ['✉️', '3 пункта', 'В задании всегда три пункта, и раскрыть надо каждый: пропущенный пункт снижает балл.'],
            ['🎩', 'Нужный тон', 'Формальный, полуформальный или дружеский — по адресату. Тон один от начала до конца.']
        ],
        criteria: [
            { code: 'TA', title: 'Task Achievement', ru: 'Выполнение задания',
              en: {
                  ru: 'Completing the task',
                  b4: 'There is an attempt to answer, but bullet points are missed or misunderstood. The purpose of the letter is unclear and the tone does not suit the situation.',
                  b5: 'Not all bullet points are covered, or they are covered too briefly. The purpose is not immediately clear and the tone is inconsistent (now formal, now informal).',
                  b6: 'All bullet points are addressed, but unevenly; the purpose is not immediately clear and the tone slips in places.',
                  b7: 'All three bullet points are covered and developed, the purpose is clear from the first lines and the tone is consistent throughout.',
                  b8: 'All bullet points are covered fully and appropriately, the purpose is clear, and the tone is suitable and consistent. Only occasionally could something have been covered in more detail.',
                  b9: 'All bullet points are covered fully, the purpose of the letter is perfectly clear and the tone suits the reader and the situation perfectly.'
              },
              b4: 'Попытка ответить есть, но пункты пропущены или поняты неверно. Цель письма неясна, тон не подходит к ситуации.',
              b5: 'Раскрыты не все пункты или слишком кратко. Цель письма понятна не сразу, тон непостоянный (то официально, то разговорно).',
              b6: 'Все пункты затронуты, но раскрыты неравномерно, цель письма понятна не сразу, тон местами сбивается.',
              b7: 'Все три пункта раскрыты и развиты, цель ясна с первых строк, тон выдержан до конца.',
              b8: 'Все пункты раскрыты полно и уместно, цель ясна, тон подходящий и выдержан. Лишь изредка что-то можно было раскрыть подробнее.',
              b9: 'Все пункты раскрыты полностью, цель письма предельно ясна, тон идеально подходит адресату и ситуации.' },
            { code: 'CC', title: 'Coherence & Cohesion', ru: 'Логика и связность',
              en: {
                  ru: 'Logic and linking',
                  b4: 'No logical order and no paragraphs. Linkers are wrong or always the same.',
                  b5: 'There is an order, but the paragraphs do not match the bullet points. Linkers are repeated or contain mistakes.',
                  b6: 'The letter is logical on the whole, but paragraphs do not always match the bullet points and linkers are mechanical.',
                  b7: 'One paragraph per bullet point, a clear sequence, linkers used appropriately.',
                  b8: 'The letter is logically and consistently organised, with paragraphs following the bullet points and natural, varied linkers.',
                  b9: 'The linking is natural and unnoticeable, the letter reads easily and every idea is in its place.'
              },
              b4: 'Нет логичного порядка, абзацев нет. Связки неверные или одни и те же.',
              b5: 'Порядок есть, но абзацы не совпадают с пунктами задания. Связки повторяются или с ошибками.',
              b6: 'Письмо в целом логично, но абзацы не всегда соответствуют пунктам, связки механические.',
              b7: 'По абзацу на каждый пункт, понятная последовательность, связки к месту.',
              b8: 'Письмо выстроено логично и последовательно, абзацы по пунктам, связки естественные и разнообразные.',
              b9: 'Связность естественная и незаметная, письмо читается легко, каждая мысль на своём месте.' },
            { code: 'LR', title: 'Lexical Resource', ru: 'Словарный запас',
              en: {
                  ru: 'Vocabulary',
                  b4: 'Only basic words and an inconsistent tone. Many spelling mistakes, which in places make the meaning hard to follow.',
                  b5: 'Vocabulary is barely enough for the task. Noticeable spelling mistakes, informal words in an official letter and vice versa.',
                  b6: 'Vocabulary is sufficient, but word choice does not always match the tone, and there are mistakes.',
                  b7: 'Precise word choice for the tone of the letter, natural written expressions, rare mistakes.',
                  b8: 'A wide vocabulary, with words chosen precisely for the tone and situation and fixed expressions used well. Inaccuracies are rare.',
                  b9: 'A very wide, natural vocabulary and a perfectly consistent tone. The only mistakes are random slips.'
              },
              b4: 'Только базовые слова, тон не выдержан. Много ошибок в написании, местами они мешают понять мысль.',
              b5: 'Словаря едва хватает для задания. Заметные ошибки в написании, разговорные слова в официальном письме и наоборот.',
              b6: 'Словаря хватает, но выбор слов не всегда подходит по тону, есть ошибки.',
              b7: 'Точный выбор слов под тон письма, естественные письменные выражения, ошибки редкие.',
              b8: 'Широкий словарь, слова точно подобраны под тон и ситуацию, устойчивые выражения к месту. Неточности единичные.',
              b9: 'Очень широкий и естественный словарь, тон выдержан безупречно. Ошибки — только случайные описки.' },
            { code: 'GRA', title: 'Grammatical Range & Accuracy', ru: 'Грамматика',
              en: {
                  ru: 'Grammar',
                  b4: 'Very few different structures and almost no complex sentences. Mistakes are frequent, including punctuation.',
                  b5: 'A limited range of structures, with mistakes in complex sentences. Frequent mistakes make reading difficult.',
                  b6: 'Simple and complex sentences, but the complex ones often contain mistakes.',
                  b7: 'Varied structures, including polite ones (would, could), with many error-free sentences.',
                  b8: 'A wide range of structures, with most sentences error-free. Only occasional inaccuracies.',
                  b9: 'A full range of structures used flexibly and accurately. Mistakes are very rare, like slips of the tongue.'
              },
              b4: 'Очень мало разных конструкций, сложных предложений почти нет. Ошибки частые, в том числе в пунктуации.',
              b5: 'Набор конструкций ограничен, сложные предложения с ошибками. Частые ошибки мешают читать.',
              b6: 'Простые и сложные предложения, но в сложных частые ошибки.',
              b7: 'Разнообразные конструкции, в том числе вежливые (would, could), многие предложения без ошибок.',
              b8: 'Широкий набор конструкций, большинство предложений без ошибок. Встречаются лишь отдельные неточности.',
              b9: 'Полный набор конструкций, использованы гибко и точно. Ошибки единичные, как случайные оговорки.' }
        ],
        timePlan: [
            ['3 мин', 'Определи, кому пишешь (тон) и зачем. Набросай по 2 мысли на каждый пункт задания.'],
            ['15 мин', 'Обращение → цель письма → по абзацу на каждый пункт → концовка и подпись.'],
            ['2 мин', 'Проверь тон, пару «обращение — подпись», сокращения в формальном письме, предлоги.']
        ],
        checklist: [
            'Тон соответствует адресату',
            'Обращение и подпись подходят друг к другу',
            'Цель письма ясна из первого абзаца',
            'Каждый из трёх пунктов раскрыт в отдельном абзаце',
            'В формальном письме нет сокращений',
            'Есть концовка: чего ты ждёшь от адресата',
            'Адрес и дата не нужны',
            'Не меньше 150 слов'
        ]
    },

    // ---------- Типы писем ----------
    types: [
        {
            id: 'complaint', tone: 'formal', icon: '😠', title: 'Complaint', ru: 'Жалоба (формальное)',
            en: {
                ru: 'Complaint (formal)',
                recognize: [
                    'You are writing to a company, shop, hotel or local authority',
                    'You do not know the reader’s name: “Dear Sir or Madam”',
                    'Bullet points: what happened, what the problem is, what you want'
                ],
                plan: [
                    ['Greeting', 'Dear Sir or Madam, (you do not know the name) or Dear Mr / Ms + surname.'],
                    ['Purpose', 'The first sentence: why you are writing.'],
                    ['Points 1–3', 'One paragraph per bullet point, with details: dates, order numbers, amounts.'],
                    ['Closing', 'What you expect + a polite phrase. Yours faithfully (no name in the greeting) or Yours sincerely (with a surname), then your full name.']
                ],
                template: [
                    'I am writing to complain about [what].',
                    'On [date] I purchased [what, order number, price]. [How it was at first].',
                    'Unfortunately, [problem]. [Details, what you have already tried].',
                    'I would therefore be grateful if you could [what you want].',
                    'I look forward to hearing from you. Yours faithfully, [First name Surname]'
                ],
                tips: [
                    'Even in a complaint the tone is polite: facts and a clear request, without emotion or threats.',
                    'Details make a complaint convincing: the date, the order number, exactly what broke.',
                    'The last bullet point (“what you would like…”) is a specific action: replace it, refund the money, apologise.'
                ]
            },
            recognize: ['Пишешь компании, магазину, отелю, администрации', 'Имя адресата неизвестно: «Dear Sir or Madam»', 'Пункты: что случилось, в чём проблема, чего ты хочешь'],
            card: { title: 'You recently bought a coffee machine from an online shop, but it stopped working properly after a week. Write a letter to the shop.', lead: 'In your letter:', points: ['give details of what you bought', 'explain what the problem is', 'say what you would like the shop to do.'], begin: 'Begin your letter as follows: Dear Sir or Madam,' },
            plan: [
                ['Обращение', 'Dear Sir or Madam, (имени не знаешь) или Dear Mr / Ms + фамилия.'],
                ['Цель', 'Первое предложение: зачем пишешь.'],
                ['Пункты 1–3', 'По абзацу на каждый пункт, с деталями: даты, номера заказа, суммы.'],
                ['Концовка', 'Чего ты ждёшь + вежливая фраза. Yours faithfully (без имени в обращении) или Yours sincerely (с фамилией), затем полное имя.']
            ],
            template: [
                'Dear Sir or Madam,',
                'I am writing to complain about [что].',
                'On [дата] I purchased [что, номер заказа, цена]. [Как было сначала].',
                'Unfortunately, [проблема]. [Подробности, что ты уже пробовал].',
                'I would therefore be grateful if you could [чего ты хочешь].',
                'I look forward to hearing from you. Yours faithfully, [Имя Фамилия]'
            ],
            sample: [
                'Dear Sir or Madam,',
                '*I am writing to complain about* a coffee machine that I bought from your website last month.',
                'On 3 March I ordered a CM-300 coffee machine (order number 48213), which cost £149. It was delivered two days later, and at first it worked perfectly.',
                '*Unfortunately*, after only a week the machine stopped heating water properly. It now produces lukewarm coffee and makes a loud noise while it is running. I have followed all the instructions in the manual, including cleaning the filter, but *the problem has not been resolved*.',
                '*I would be grateful if you could* replace the machine with a new one or, if this is not possible, *provide a full refund*. *I would appreciate it if you could* also arrange for the faulty machine to be collected from my home, as it is too heavy to post.',
                '*I look forward to hearing from you* *at your earliest convenience*.',
                '*Yours faithfully*,',
                'Anna Smirnova'
            ],
            tips: [
                'Даже в жалобе тон вежливый: факты и чёткая просьба, без эмоций и угроз.',
                'Детали делают жалобу убедительной: дата, номер заказа, что именно сломалось.',
                'Последний пункт («what you would like…») — конкретное действие: заменить, вернуть деньги, извиниться.'
            ]
        },
        {
            id: 'request', tone: 'formal', icon: '📨', title: 'Request / Enquiry', ru: 'Просьба, запрос (формальное)',
            en: {
                ru: 'Request / enquiry (formal)',
                recognize: [
                    'You are writing to an organisation: a college, a company, a travel agency',
                    'You need information or help',
                    'Bullet points: what you are interested in, why, what questions you have'
                ],
                plan: [
                    ['Greeting', 'Dear Sir or Madam,'],
                    ['Purpose', 'I am writing to enquire about…'],
                    ['Points 1–3', 'What you are interested in → why → polite questions (could you…, I would like to know…).'],
                    ['Closing', 'Thanks in advance, I look forward to hearing from you, Yours faithfully.']
                ],
                template: [
                    'I am writing to enquire about [what].',
                    '[Why you need it, a little about yourself].',
                    'I would be grateful if you could send me some further information. In particular, could you please let me know [question 1]? I would also like to know [question 2].',
                    'Thank you in advance for your help. I look forward to hearing from you. Yours faithfully, [First name Surname]'
                ],
                tips: [
                    'Questions in a formal letter are indirect and polite: could you let me know when…, not When does it start?',
                    'A little about yourself in the second paragraph explains why you are asking about this in particular.',
                    'Do not put all the questions in one list: spread them over several sentences.'
                ]
            },
            recognize: ['Пишешь организации: колледжу, компании, турфирме', 'Нужна информация или помощь', 'Пункты: что тебя интересует, почему, какие вопросы'],
            card: { title: 'You are planning to take an evening course at a local college. Write a letter to the college.', lead: 'In your letter:', points: ['explain which course you are interested in', 'say why you want to take it', 'ask for some information about the course.'], begin: 'Begin your letter as follows: Dear Sir or Madam,' },
            plan: [
                ['Обращение', 'Dear Sir or Madam,'],
                ['Цель', 'I am writing to enquire about…'],
                ['Пункты 1–3', 'Что интересует → почему → вежливые вопросы (could you…, I would like to know…).'],
                ['Концовка', 'Благодарность заранее, I look forward to hearing from you, Yours faithfully.']
            ],
            template: [
                'Dear Sir or Madam,',
                'I am writing to enquire about [что].',
                '[Почему тебе это нужно, немного о себе].',
                'I would be grateful if you could send me some further information. In particular, could you please let me know [вопрос 1]? I would also like to know [вопрос 2].',
                'Thank you in advance for your help. I look forward to hearing from you. Yours faithfully, [Имя Фамилия]'
            ],
            sample: [
                'Dear Sir or Madam,',
                '*I am writing to enquire about* the evening course in digital photography that is advertised on your website.',
                'I have been interested in photography for several years and recently bought my first professional camera. However, I have never had any formal training, and I am particularly interested in landscape and portrait photography, and I would like to learn how to use the manual settings and edit my photos properly. As I work full-time, an evening course would suit me perfectly.',
                '*I would be grateful if you could* send me some *further information*. In particular, *could you please let me know* when the next course starts and how many hours a week the classes last? *I would like to know* the total cost as well, and whether I need to bring my own laptop. Finally, I would be interested to know whether a discount is available for paying in advance.',
                '*Thank you in advance for your help*. *I look forward to hearing from you*.',
                '*Yours faithfully*,',
                'Daniel Petrov'
            ],
            tips: [
                'Вопросы в формальном письме — косвенные и вежливые: could you let me know when…, а не When does it start?',
                'Немного о себе во втором абзаце объясняет, почему ты спрашиваешь именно это.',
                'Не задавай все вопросы одним списком: распредели их по предложениям.'
            ]
        },
        {
            id: 'semi', tone: 'semi', icon: '🤝', title: 'Semi-formal', ru: 'Полуформальное письмо',
            en: {
                ru: 'Semi-formal letter',
                recognize: [
                    'You are writing to someone you know, but not closely: a neighbour, a colleague, your manager, a teacher',
                    'Greeting with the surname: “Dear Mr Collins”',
                    'The tone is polite but warm; a few contractions are acceptable'
                ],
                plan: [
                    ['Greeting', 'Dear Mr / Mrs / Ms + surname.'],
                    ['Purpose', 'Get straight to the point: thank them for their message, apologise, respond.'],
                    ['Points 1–3', 'One paragraph per bullet point.'],
                    ['Closing', 'Apologise or thank them once more. Kind regards / Best regards + first name and surname.']
                ],
                template: [
                    'Dear Mr [surname],',
                    'Thank you for letting me know about [problem]. I am really sorry that [what happened].',
                    'I think the problem started when [cause].',
                    'I have already [what you did]. From next week, [what you will do]. If [the problem happens again], please do not hesitate to let me know.',
                    'Once again, apologies for the inconvenience. Kind regards, [First name Surname]'
                ],
                tips: [
                    'A semi-formal letter is the happy medium: no “Dear Sir or Madam”, but no “Hi!” either.',
                    'The pair is “Dear Mr Collins” → “Kind regards” or “Yours sincerely”.',
                    'The apology and the solution matter most. Explain the cause briefly, without excuses.'
                ]
            },
            recognize: ['Пишешь знакомому, но не близкому человеку: соседу, коллеге, начальнику, преподавателю', 'Обращение по фамилии: «Dear Mr Collins»', 'Тон вежливый, но тёплый, немного сокращений допустимо'],
            card: { title: 'Your neighbour has complained that your dog barks while you are at work. Write a letter to your neighbour.', lead: 'In your letter:', points: ['apologise for the problem', 'explain why it has been happening', 'say what you will do to solve it.'], begin: 'Begin your letter as follows: Dear Mr Collins,' },
            plan: [
                ['Обращение', 'Dear Mr / Mrs / Ms + фамилия.'],
                ['Цель', 'Сразу к делу: поблагодари за сообщение, извинись, отреагируй.'],
                ['Пункты 1–3', 'По абзацу на каждый пункт.'],
                ['Концовка', 'Ещё раз извинение или благодарность. Kind regards / Best regards + имя и фамилия.']
            ],
            template: [
                'Dear Mr [фамилия],',
                'Thank you for letting me know about [проблема]. I am really sorry that [что случилось].',
                'I think the problem started when [причина].',
                'I have already [что сделал]. From next week, [что сделаешь]. If [проблема повторится], please do not hesitate to let me know.',
                'Once again, apologies for the inconvenience. Kind regards, [Имя Фамилия]'
            ],
            sample: [
                'Dear Mr Collins,',
                'Thank you for letting me know about the noise from my dog. *I am really sorry about* the disturbance, and *I completely understand* how annoying it must be, especially as you work from home.',
                'I think the problem started about three weeks ago, when I changed jobs. My new working hours are much longer, so Max is now alone for most of the day. He is still young and not used to being on his own, which is probably why he barks so much.',
                'I have already taken some steps to solve the problem. From next week, a dog walker will come every day at lunchtime to take him out, and I have also bought some toys to keep him busy. If the barking continues, *please do not hesitate to contact me*, and I will find another solution.',
                '*Once again, apologies for* the inconvenience.',
                '*Kind regards*,',
                'Olga Ivanova'
            ],
            tips: [
                'Полуформальное письмо — золотая середина: без «Dear Sir or Madam», но и без «Hi!».',
                'Пара «Dear Mr Collins» → «Kind regards» или «Yours sincerely».',
                'Извинение и решение проблемы — главное. Объяснение причины коротко, без оправданий.'
            ]
        },
        {
            id: 'informal', tone: 'informal', icon: '😊', title: 'Informal', ru: 'Дружеское письмо',
            en: {
                ru: 'Informal letter',
                recognize: [
                    'You are writing to a friend or a relative',
                    'Greeting with the first name: “Dear Kate”',
                    'A warm tone, contractions, exclamations, conversational phrases'
                ],
                plan: [
                    ['Greeting', 'Dear + first name.'],
                    ['Opening', 'A warm opening, then straight to the first bullet point.'],
                    ['Points 1–3', 'One paragraph per bullet point, with lively details.'],
                    ['Closing', 'Send your love, “write soon”. Best wishes / Lots of love + first name only.']
                ],
                template: [
                    'Dear [first name],',
                    'Thanks so much for [what for]! [Your reaction].',
                    'Unfortunately, I won\'t be able to [what], because [reason]. I\'m really gutted, because [what you will miss].',
                    'How about [another time]? [Details of the plan]. Just let me know [what].',
                    'Give my love to [whom], and write back soon! Lots of love, [first name]'
                ],
                tips: [
                    'In a letter to a friend, official phrases sound cold: not “I am writing to inform you”, but “Guess what?”.',
                    'Contractions (I\'m, can\'t) and exclamations are fine here.',
                    'Sign with your first name only, no surname.'
                ]
            },
            recognize: ['Пишешь другу или родственнику', 'Обращение по имени: «Dear Kate»', 'Тон тёплый, сокращения, восклицания, разговорные фразы'],
            card: { title: 'A friend has invited you to spend a weekend at their new home in another city, but you cannot go. Write a letter to your friend.', lead: 'In your letter:', points: ['thank your friend for the invitation', 'explain why you cannot come', 'suggest another time to meet.'], begin: 'Begin your letter as follows: Dear Kate,' },
            plan: [
                ['Обращение', 'Dear + имя.'],
                ['Начало', 'Тёплое вступление и сразу к первому пункту.'],
                ['Пункты 1–3', 'По абзацу на каждый пункт, живые детали.'],
                ['Концовка', 'Приветы, «пиши скорее». Best wishes / Lots of love + только имя.']
            ],
            template: [
                'Dear [имя],',
                'Thanks so much for [за что]! [Реакция].',
                'Unfortunately, I won\'t be able to [что], because [причина]. I\'m really gutted, because [чего жаль].',
                'How about [другое время]? [Детали плана]. Just let me know [что].',
                'Give my love to [кому], and write back soon! Lots of love, [имя]'
            ],
            sample: [
                'Dear Kate,',
                'Thanks so much for inviting me to stay at your new place! It looks amazing in the photos, and *I can\'t wait to* see it in person.',
                'Unfortunately, I won\'t be able to come that weekend. My sister is getting married on the Saturday, and I\'ve promised to help with all the preparations, so I\'ll be busy from Friday morning until Sunday night. *I\'m really gutted*, because I was so looking forward to catching up with you. Still, I\'ll have so much to tell you about the wedding, so get ready for lots of photos!',
                '*How about* the following weekend instead? I could take the train on Friday after work and stay until Sunday afternoon. If that doesn\'t suit you, just let me know which dates are better, and I\'ll work around them. Maybe we could even visit that market you told me about.',
                '*Give my love to* Tom, and *write back soon*!',
                '*Lots of love*,',
                'Masha'
            ],
            tips: [
                'В дружеском письме официальные фразы звучат холодно: не «I am writing to inform you», а «Guess what?».',
                'Сокращения (I\'m, can\'t) и восклицания здесь уместны.',
                'Подпись — только имя, без фамилии.'
            ]
        }
    ],

    // ---------- Фразы ----------
    // близкие по смыслу фразы / слова: в тренажёрах они не бывают вариантами друг к другу
    syn: [
        ['I am writing to thank you for…', 'Thank you so much for…', 'I am very grateful for…', 'I really appreciate…', 'Thank you for your letter of…'],
        ['Give my love to…', 'Say hi to…'],
        ['I am writing with regard to…', 'With reference to…,', 'regarding…'],
        ['I am writing to enquire about…', 'I would like to know…', 'Could you please let me know…?'],
        ['I would like to draw your attention to…', 'I would like to point out that…'],
        ['I look forward to hearing from you.', 'Hope to hear from you soon.', 'Write back soon!', 'Keep in touch.'],
        ['I\'m writing to let you know that…', 'I\'ve got some great news.', 'I am writing to inform you that…'],
        // формальные замены, которые подходят к тем же предложениям
        ['investigate', 'respond to']
    ],

    sets: [
        {
            id: 'w1g_open', icon: '👋', title: 'Обращение и концовка', desc: 'Как начать и подписать письмо',
            en: {
                title: 'Greeting and closing',
                desc: 'How to start and sign a letter',
                note: 'Dear Sir or Madam → Yours faithfully. Dear Mr / Ms + surname → Yours sincerely or Kind regards. Dear + first name (to a friend) → Best wishes or Lots of love.'
            },
            note: 'Dear Sir or Madam → Yours faithfully. Dear Mr / Ms + фамилия → Yours sincerely или Kind regards. Dear + имя (другу) → Best wishes или Lots of love.',
            items: [
                { p: 'Dear Sir or Madam,', ru: 'Уважаемые господа (имя адресата неизвестно)', ex: '*Dear Sir or Madam*, I am writing to complain about my order.' },
                { p: 'Dear Mr Brown,', ru: 'Уважаемый мистер Браун (по фамилии)', ex: '*Dear Mr Brown*, thank you for your letter of 5 May.' },
                { p: 'Dear Kate,', ru: 'Дорогая Кейт (по имени, другу)', ex: '*Dear Kate*, thanks for your lovely letter!' },
                { p: 'Yours faithfully,', ru: 'С уважением (если имя адресата неизвестно)', ex: 'I look forward to your reply. *Yours faithfully*, Anna Smirnova' },
                { p: 'Yours sincerely,', ru: 'С уважением (если обращался по фамилии)', ex: 'Thank you for your help. *Yours sincerely*, Daniel Petrov' },
                { p: 'Kind regards,', ru: 'С наилучшими пожеланиями (полуформально)', ex: 'See you at the meeting. *Kind regards*, Olga' },
                { p: 'Best wishes,', ru: 'Всего доброго (по-дружески)', ex: 'Hope to see you soon. *Best wishes*, Masha' },
                { p: 'Lots of love,', ru: 'С любовью (близким)', ex: 'Write back soon! *Lots of love*, Kate' },
                { p: 'I look forward to hearing from you.', ru: 'Жду вашего ответа.', ex: '*I look forward to hearing from you* soon.', n: 'Формальная концовка: после look forward to — форма на -ing.', en: { n: 'A formal closing: look forward to is followed by the -ing form.' } },
                { p: 'Write back soon!', ru: 'Пиши скорее!', ex: 'Hope you\'re well. *Write back soon*!' },
                { p: 'Hope to hear from you soon.', ru: 'Надеюсь скоро получить ответ.', ex: '*Hope to hear from you soon*.' },
                { p: 'Give my love to…', ru: 'Передавай привет…', ex: '*Give my love to* your parents.' }
            ]
        },
        {
            id: 'w1g_purpose', icon: '🎯', title: 'Цель письма', desc: 'Первое предложение',
            en: {
                title: 'Purpose of the letter',
                desc: 'The first sentence',
                note: 'The purpose goes in the very first sentence: the examiner should understand straight away why you are writing.'
            },
            note: 'Цель — в первом же предложении: экзаменатор должен сразу понять, зачем ты пишешь.',
            items: [
                { p: 'I am writing to complain about…', ru: 'Пишу, чтобы пожаловаться на…', ex: '*I am writing to complain about* the service I received.' },
                { p: 'I am writing to enquire about…', ru: 'Пишу, чтобы узнать о…', ex: '*I am writing to enquire about* your evening courses.' },
                { p: 'I am writing to apply for…', ru: 'Пишу, чтобы подать заявку на…', ex: '*I am writing to apply for* the position of receptionist.' },
                { p: 'I am writing in response to…', ru: 'Пишу в ответ на…', ex: '*I am writing in response to* your advertisement.' },
                { p: 'I am writing with regard to…', ru: 'Пишу в связи с…', ex: '*I am writing with regard to* my recent stay at your hotel.', b: 7 },
                { p: 'I am writing to inform you that…', ru: 'Сообщаю вам, что…', ex: '*I am writing to inform you that* I will be moving out next month.' },
                { p: 'I am writing to thank you for…', ru: 'Пишу, чтобы поблагодарить за…', ex: '*I am writing to thank you for* your help last week.' },
                { p: 'Thank you for your letter of…', ru: 'Благодарю за ваше письмо от…', ex: '*Thank you for your letter of* 12 April.' },
                { p: 'I\'m writing to let you know that…', ru: 'Пишу сообщить тебе, что…', ex: '*I\'m writing to let you know that* I\'ve got a new job!' },
                { p: 'Just a quick note to say…', ru: 'Пара строк, чтобы сказать…', ex: '*Just a quick note to say* thank you for the lovely gift.' },
                { p: 'Sorry I haven\'t written for ages.', ru: 'Прости, что так долго не писал.', ex: '*Sorry I haven\'t written for ages*: I\'ve been so busy.' },
                { p: 'It was great to hear from you.', ru: 'Было здорово получить от тебя весточку.', ex: '*It was great to hear from you* after so long.' }
            ]
        },
        {
            id: 'w1g_complain', icon: '😠', title: 'Жалоба', desc: 'Проблема и чего ты хочешь',
            en: {
                title: 'Complaint',
                desc: 'The problem and what you want'
            },
            items: [
                { p: 'Unfortunately,…', ru: 'К сожалению,…', ex: '*Unfortunately*, the item arrived damaged.' },
                { p: 'I was disappointed to find that…', ru: 'Я с разочарованием обнаружил, что…', ex: '*I was disappointed to find that* the room had not been cleaned.' },
                { p: '… did not meet my expectations.', ru: '… не оправдал моих ожиданий.', ex: 'The service *did not meet my expectations*.' },
                { p: 'the problem has not been resolved', ru: 'проблема так и не решена', ex: 'Despite several phone calls, *the problem has not been resolved*.' },
                { p: 'faulty', ru: 'неисправный, бракованный', ex: 'I received a *faulty* product.' },
                { p: 'to provide a full refund', ru: 'полностью вернуть деньги', ex: 'I would like you to *provide a full refund*.' },
                { p: 'to replace the item', ru: 'заменить товар', ex: 'Please *replace the item* as soon as possible.' },
                { p: '… is completely unacceptable.', ru: '… совершенно недопустимо.', ex: 'This level of service *is completely unacceptable*.' },
                { p: 'To make matters worse,…', ru: 'В довершение всего,…', ex: '*To make matters worse*, nobody answered my emails.', b: 7 },
                { p: 'I would like to draw your attention to…', ru: 'Хочу обратить ваше внимание на…', ex: '*I would like to draw your attention to* a serious problem.', b: 7 },
                { p: 'compensation', ru: 'компенсация', ex: 'I believe I am entitled to *compensation*.' },
                { p: 'If the matter is not resolved,…', ru: 'Если вопрос не будет решён,…', ex: '*If the matter is not resolved*, I will have to take further action.', b: 7 }
            ]
        },
        {
            id: 'w1g_request', icon: '🙏', title: 'Просьба и вопросы', desc: 'Вежливо попросить и узнать',
            en: {
                title: 'Requests and questions',
                desc: 'Ask politely and find out'
            },
            items: [
                { p: 'I would be grateful if you could…', ru: 'Буду признателен, если вы…', ex: '*I would be grateful if you could* send me a brochure.' },
                { p: 'Could you please let me know…?', ru: 'Не могли бы вы сообщить…?', ex: '*Could you please let me know* when the course starts?' },
                { p: 'I would like to know…', ru: 'Я хотел бы узнать…', ex: '*I would like to know* whether parking is available.' },
                { p: 'I would appreciate it if you could…', ru: 'Я был бы благодарен, если бы вы…', ex: '*I would appreciate it if you could* reply by Friday.' },
                { p: 'I wonder if you could…', ru: 'Не могли бы вы (очень вежливо)…', ex: '*I wonder if you could* help me with a small problem.' },
                { p: 'Would it be possible to…?', ru: 'Возможно ли…?', ex: '*Would it be possible to* change the date of my booking?' },
                { p: 'further information', ru: 'дополнительная информация', ex: 'Please send me *further information* about the job.' },
                { p: 'at your earliest convenience', ru: 'при первой возможности', ex: 'Please contact me *at your earliest convenience*.', b: 7 },
                { p: 'Thank you in advance for your help.', ru: 'Заранее спасибо за помощь.', ex: '*Thank you in advance for your help*.' },
                { p: 'Could you do me a favour?', ru: 'Можешь оказать мне услугу?', ex: '*Could you do me a favour* while I\'m away?', n: 'Неформально: другу или соседу.', en: { n: 'Informal: to a friend or a neighbour.' } },
                { p: 'I was wondering if…', ru: 'Я хотел спросить, не мог бы ты…', ex: '*I was wondering if* you could water my plants next week.' },
                { p: 'Do you happen to know…?', ru: 'Ты случайно не знаешь…?', ex: '*Do you happen to know* a good dentist?' }
            ]
        },
        {
            id: 'w1g_sorry', icon: '😔', title: 'Извинения и благодарность', desc: 'Извиниться и поблагодарить',
            en: {
                title: 'Apologies and thanks',
                desc: 'Apologise and say thank you'
            },
            items: [
                { p: 'I am really sorry about…', ru: 'Очень сожалею о…', ex: '*I am really sorry about* the noise last night.' },
                { p: 'Please accept my apologies for…', ru: 'Примите мои извинения за…', ex: '*Please accept my apologies for* the delay.' },
                { p: 'I apologise for any inconvenience caused.', ru: 'Приношу извинения за доставленные неудобства.', ex: '*I apologise for any inconvenience caused*.' },
                { p: 'It won\'t happen again.', ru: 'Это больше не повторится.', ex: 'I promise *it won\'t happen again*.' },
                { p: 'I feel terrible about…', ru: 'Мне ужасно неловко из-за…', ex: '*I feel terrible about* missing your party.' },
                { p: 'I completely understand…', ru: 'Я полностью понимаю…', ex: '*I completely understand* why you are upset.' },
                { p: 'Once again, apologies for…', ru: 'Ещё раз прошу прощения за…', ex: '*Once again, apologies for* the trouble.' },
                { p: 'Thank you so much for…', ru: 'Огромное спасибо за…', ex: '*Thank you so much for* your kind help.' },
                { p: 'I really appreciate…', ru: 'Я очень ценю…', ex: '*I really appreciate* everything you did.' },
                { p: 'I am very grateful for…', ru: 'Я очень благодарен за…', ex: '*I am very grateful for* your support.' },
                { p: 'It was so kind of you to…', ru: 'Было так мило с твоей стороны…', ex: '*It was so kind of you to* help me move.' },
                { p: 'I don\'t know how to thank you.', ru: 'Не знаю, как тебя благодарить.', ex: '*I don\'t know how to thank you* for everything.' }
            ]
        },
        {
            id: 'w1g_invite', icon: '🎉', title: 'Приглашение и совет', desc: 'Пригласить, предложить, отказаться',
            en: {
                title: 'Invitations and advice',
                desc: 'Invite, suggest, decline'
            },
            items: [
                { p: 'Would you like to…?', ru: 'Не хотел бы ты…?', ex: '*Would you like to* come to my birthday party?' },
                { p: 'I was hoping you could come to…', ru: 'Я надеялся, что ты сможешь прийти на…', ex: '*I was hoping you could come to* our wedding in June.' },
                { p: 'How about…?', ru: 'Как насчёт…?', ex: '*How about* meeting next weekend instead?' },
                { p: 'Why don\'t we…?', ru: 'Почему бы нам не…?', ex: '*Why don\'t we* go to the seaside?' },
                { p: 'It would be great if you could…', ru: 'Было бы здорово, если бы ты смог…', ex: '*It would be great if you could* join us.' },
                { p: 'Let me know if you can make it.', ru: 'Дай знать, сможешь ли прийти.', ex: 'The party starts at eight. *Let me know if you can make it*.' },
                { p: 'If I were you, I would…', ru: 'На твоём месте я бы…', ex: '*If I were you, I would* book the tickets early.' },
                { p: 'You should definitely…', ru: 'Тебе обязательно стоит…', ex: '*You should definitely* visit the old town.' },
                { p: 'It might be a good idea to…', ru: 'Возможно, стоит…', ex: '*It might be a good idea to* bring a warm jacket.' },
                { p: 'I would recommend…', ru: 'Я бы порекомендовал…', ex: '*I would recommend* staying near the centre.' },
                { p: 'I\'d love to come, but…', ru: 'С радостью пришёл бы, но…', ex: '*I\'d love to come, but* I\'m working that day.' },
                { p: 'I\'m afraid I won\'t be able to…', ru: 'Боюсь, я не смогу…', ex: '*I\'m afraid I won\'t be able to* make it on Saturday.' }
            ]
        },
        {
            id: 'w1g_news', icon: '📰', title: 'Новости для друга', desc: 'Живые фразы для дружеского письма',
            en: {
                title: 'News for a friend',
                desc: 'Lively phrases for an informal letter'
            },
            items: [
                { p: 'Guess what?', ru: 'Угадай, что случилось?', ex: '*Guess what*? I\'ve finally passed my driving test!' },
                { p: 'You\'ll never believe…', ru: 'Ты не поверишь…', ex: '*You\'ll never believe* who I met yesterday.' },
                { p: 'I\'ve got some great news.', ru: 'У меня отличные новости.', ex: '*I\'ve got some great news*: we\'re moving to Spain!' },
                { p: 'Anyway,…', ru: 'В общем, / Ну так вот,…', ex: '*Anyway*, enough about me. How are you?' },
                { p: 'By the way,…', ru: 'Кстати,…', ex: '*By the way*, did you get my parcel?' },
                { p: 'I can\'t wait to…', ru: 'Не могу дождаться, когда…', ex: '*I can\'t wait to* see you again.' },
                { p: 'I\'m really gutted.', ru: 'Я очень расстроен (брит. разг.)', ex: 'I missed the concert. *I\'m really gutted*.' },
                { p: 'It\'s been ages since…', ru: 'Сто лет прошло с тех пор, как…', ex: '*It\'s been ages since* we last met.' },
                { p: 'Things have been really hectic.', ru: 'Всё было очень суматошно.', ex: 'Sorry for the late reply. *Things have been really hectic*.' },
                { p: 'I\'d better go now.', ru: 'Ладно, мне пора.', ex: '*I\'d better go now*: dinner is ready.' },
                { p: 'Keep in touch.', ru: 'Не пропадай.', ex: '*Keep in touch*, and good luck with the exams!' },
                { p: 'Say hi to…', ru: 'Передай привет…', ex: '*Say hi to* everyone at work.' }
            ]
        },
        {
            id: 'w1g_formal', icon: '🎩', title: 'Формальные обороты', desc: 'Для официальных писем и заявок',
            en: {
                title: 'Formal expressions',
                desc: 'For official letters and applications'
            },
            items: [
                { p: 'As stated in your advertisement,…', ru: 'Как указано в вашем объявлении,…', ex: '*As stated in your advertisement*, the room includes breakfast.', b: 7 },
                { p: 'With reference to…,', ru: 'Ссылаясь на…,', ex: '*With reference to* your letter of 3 June, I would like to confirm my booking.', b: 7 },
                { p: 'I have been a loyal customer for…', ru: 'Я постоянный клиент уже…', ex: '*I have been a loyal customer for* over ten years.' },
                { p: 'I would like to point out that…', ru: 'Хочу отметить, что…', ex: '*I would like to point out that* I paid in full.' },
                { p: 'I enclose…', ru: 'Прилагаю…', ex: '*I enclose* a copy of my receipt.' },
                { p: 'I am available for an interview…', ru: 'Я готов прийти на собеседование…', ex: '*I am available for an interview* at any time next week.' },
                { p: 'I believe I have the necessary skills…', ru: 'Считаю, что у меня есть необходимые навыки…', ex: '*I believe I have the necessary skills* for this position.' },
                { p: 'Please do not hesitate to contact me.', ru: 'Пожалуйста, обращайтесь ко мне в любое время.', ex: 'If you need more information, *please do not hesitate to contact me*.' },
                { p: 'I would be happy to…', ru: 'Я с удовольствием…', ex: '*I would be happy to* provide references.' },
                { p: 'On behalf of…,', ru: 'От имени…,', ex: '*On behalf of* all the residents, I would like to thank you.', b: 7 },
                { p: 'I trust that…', ru: 'Я рассчитываю, что…', ex: '*I trust that* you will deal with this matter promptly.', b: 7 },
                { p: 'regarding…', ru: 'относительно…', ex: 'I have a question *regarding* the payment.' }
            ]
        }
    ],

    // ---------- Неформально → формально ----------
    upgrades: [
        { s: 'I want to', b: 'I would like to', ru: 'я хотел бы', ex: '*X* book a table for four.' },
        { s: 'get', b: 'receive', ru: 'получить', ex: 'I did not *X* the parcel.' },
        { s: 'ask about', b: 'enquire about', ru: 'осведомиться о', ex: 'I am writing to *X* your courses.' },
        { s: 'tell', b: 'inform', ru: 'сообщить', ex: 'I would like to *X* you of a change of address.' },
        { s: 'say sorry', b: 'apologise', ru: 'принести извинения', ex: 'I would like to *X* for the delay.' },
        { s: 'need', b: 'require', ru: 'требоваться, нуждаться', ex: 'Please let me know if you *X* any further information.' },
        { s: 'give back', b: 'return', ru: 'вернуть', ex: 'I would like to *X* the item.' },
        { s: 'fix', b: 'repair', ru: 'отремонтировать', ex: 'Could you please *X* the heating?' },
        { s: 'thanks', b: 'thank you', ru: 'благодарю', ex: '*X* for your prompt reply.' },
        { s: 'ASAP', b: 'as soon as possible', ru: 'как можно скорее', ex: 'Please reply *X*.' },
        { s: 'a bit', b: 'slightly', ru: 'немного', ex: 'The room was *X* smaller than advertised.' },
        { s: 'lots of', b: 'a great deal of', ru: 'много, немало', ex: 'This has caused me *X* stress.' },
        { s: 'job', b: 'position', ru: 'должность', ex: 'I am writing to apply for the *X* of manager.' },
        { s: 'buy', b: 'purchase', ru: 'приобрести', ex: 'I would like to *X* two tickets.' },
        { s: 'start', b: 'commence', ru: 'начаться', ex: 'When does the course *X*?' },
        { s: 'look into', b: 'investigate', ru: 'разобраться, расследовать', ex: 'Please *X* this matter.' },
        { s: 'cheap', b: 'reasonably priced', ru: 'по разумной цене', ex: 'I am looking for *X* accommodation.' },
        { s: 'help', b: 'assistance', ru: 'помощь, содействие', ex: 'Thank you for your *X*.' },
        { s: 'about', b: 'regarding', ru: 'относительно', ex: 'I have a question *X* my booking.' },
        { s: 'enough', b: 'sufficient', ru: 'достаточный', ex: 'There was not *X* space for all the guests.' },
        { s: 'answer', b: 'respond to', ru: 'ответить на', ex: 'Please *X* my request.' },
        { s: 'more info', b: 'further information', ru: 'дополнительная информация', ex: 'Could you send me *X*?' }
    ],

    // ---------- Ошибки ----------
    avoid: [
        { g: 'style', bad: 'Hi! I want my money back!!!', good: 'I would like to request a full refund.', why: 'Формальное письмо: без восклицаний и грубых требований.', en: { why: 'A formal letter: no exclamations or rude demands.' } },
        { g: 'style', bad: 'Dear Sir or Madam, … Yours sincerely,', good: 'Dear Sir or Madam, … Yours faithfully,', why: 'Без имени адресата — Yours faithfully. Yours sincerely — когда обращался по фамилии.', en: { why: 'Without the reader’s name: Yours faithfully. Yours sincerely is for when you used a surname.' } },
        { g: 'style', bad: 'Dear Mr John,', good: 'Dear Mr Smith,', why: 'После Mr / Ms — фамилия, а не имя.', en: { why: 'After Mr / Ms comes the surname, not the first name.' } },
        { g: 'style', bad: 'I don\'t think it\'s fair. (письмо в компанию)', good: 'I do not believe this is fair.', why: 'В формальном письме без сокращений.', en: { bad: 'I don\'t think it\'s fair. (letter to a company)', why: 'No contractions in a formal letter.' } },
        { g: 'style', bad: 'Dear Kate, I am writing to inform you that I am unable to attend.', good: 'Dear Kate, I\'m afraid I can\'t make it.', why: 'Другу так официально не пишут: тон должен соответствовать адресату.', en: { why: 'You do not write so officially to a friend: the tone must suit the reader.' } },
        { g: 'style', bad: 'My name is Anna and I am writing this letter because…', good: 'I am writing to enquire about…', why: 'Представляться не нужно, подпись и так есть. Начинай сразу с цели.', en: { why: 'No need to introduce yourself, the signature does that. Start with the purpose straight away.' } },
        { g: 'style', bad: 'See ya!', good: 'Best wishes,', why: 'Даже в дружеском письме нужна нормальная письменная концовка.', en: { why: 'Even an informal letter needs a proper written closing.' } },
        { g: 'style', bad: 'Yours faithfully, Anna', good: 'Yours faithfully, Anna Smirnova', why: 'В формальном письме подпись — имя и фамилия.', en: { why: 'In a formal letter, sign with your first name and surname.' } },
        { g: 'error', bad: 'I am writing to complain on the service.', good: 'I am writing to complain about the service.', why: 'complain about something.' },
        { g: 'error', bad: 'I look forward to hear from you.', good: 'I look forward to hearing from you.', why: 'После look forward to — форма на -ing.', en: { why: 'look forward to is followed by the -ing form.' } },
        { g: 'error', bad: 'I would be grateful if you can send me a brochure.', good: 'I would be grateful if you could send me a brochure.', why: 'После would be grateful if — could.', en: { why: 'After would be grateful if, use could.' } },
        { g: 'error', bad: 'I want to apologise for my late.', good: 'I want to apologise for being late.', why: 'late — прилагательное: apologise for being late.', en: { why: 'late is an adjective: apologise for being late («извиниться за опоздание»).' } },
        { g: 'error', bad: 'Thank you for your letter from 5 May.', good: 'Thank you for your letter of 5 May.', why: 'Письмо от такого-то числа — letter of.', en: { why: 'A letter dated a certain day is a letter of (not from, as in «письмо от 5 мая»).' } },
        { g: 'error', bad: 'Please, send me information.', good: 'Please send me some information.', why: 'После please запятая не нужна; information лучше с some.', en: { why: 'No comma after please; information is better with some.' } },
        { g: 'error', bad: 'I bought it 2 weeks before.', good: 'I bought it two weeks ago.', why: 'Назад от сегодняшнего дня — ago.', en: { why: 'Counting back from today: ago.' } },
        { g: 'error', bad: 'Can you explain me why the order is late?', good: 'Could you explain to me why the order is late?', why: 'explain something to somebody; в просьбе вежливее could.', en: { why: 'explain something to somebody; could is more polite in a request.' } },
        { g: 'error', bad: 'I am waiting your answer.', good: 'I look forward to your reply.', why: 'wait for, а в письме естественнее look forward to your reply.', en: { why: 'wait for, and in a letter look forward to your reply is more natural («жду вашего ответа»).' } },
        { g: 'error', bad: 'I am interesting in the job.', good: 'I am interested in the job.', why: 'interested — тот, кому интересно.', en: { why: 'interested describes the person who is interested.' } }
    ],

    // ---------- Конструктор: найди ошибку ----------
    // [неверно|верно] — слово с ошибкой и исправление; [слово|] — лишнее слово
    errors: [
        { s: 'I am writing to complain [on|about] the service I received.', why: 'complain about something.' },
        { s: 'I look forward to [hear|hearing] from you.', why: 'После look forward to — форма на -ing.', en: { why: 'look forward to is followed by the -ing form.' } },
        { s: 'I would be grateful if you [can|could] send me a brochure.', why: 'После would be grateful if — could.', en: { why: 'After would be grateful if, use could.' } },
        { s: 'Thank you for your letter [from|of] 5 May.', why: 'Письмо от такого-то числа — letter of.', en: { why: 'A letter dated a certain day is a letter of (not from, as in «письмо от 5 мая»).' } },
        { s: 'I bought the coffee machine two weeks [before|ago].', why: 'Назад от сегодняшнего дня — ago.', en: { why: 'Counting back from today: ago.' } },
        { s: 'I am [interesting|interested] in the evening course.', why: 'interested — тот, кому интересно; interesting — тот, кто интересен.', en: { why: 'interested describes the person who is interested; interesting describes who or what is interesting.' } },
        { s: 'I am writing to [enquiry|enquire] about your courses.', why: 'После to — глагол enquire; enquiry — существительное (запрос).', en: { why: 'After to comes the verb enquire; enquiry is a noun (a request).' } },
        { s: 'I apologise [of|for] the inconvenience.', why: 'apologise for something.' },
        { s: 'The heating in my flat has not been [repair|repaired] yet.', why: 'Пассив: has been + третья форма — repaired.', en: { why: 'Passive: has been + past participle, so repaired.' } },
        { s: 'I would like to [informed|inform] you that I am moving out.', why: 'После would like to — начальная форма: inform.', en: { why: 'After would like to, use the base form: inform.' } },
        { s: 'It was so kind of you [for|to] help me move.', why: 'It was kind of you to do something.' },
        { s: 'I can\'t wait [for|to] see you again!', why: 'can\'t wait to do something.' },
        { s: 'I\'m afraid I won\'t be able to [came|come] on Saturday.', why: 'После be able to — начальная форма: come.', en: { why: 'After be able to, use the base form: come.' } },
        { s: 'Please let me know [if|] whether the room has a balcony.', why: 'Лишнее if: let me know whether (или if) — одно из двух.', en: { why: 'if is extra: let me know whether (or if), one or the other.' } },
        { s: 'I have been a loyal customer [since|for] ten years.', why: 'Период — for ten years; since — с момента (since 2015).', en: { why: 'A period of time: for ten years; since is for a starting point (since 2015).' } },
        { s: 'The room was much smaller [that|than] advertised.', why: 'Сравнение: smaller than.', en: { why: 'A comparison: smaller than.' } }
    ]
};
