// ielts_sp.js — контент вкладки «🎓 IELTS», блок Speaking.
// Тексты оригинальные (не из материалов Cambridge / British Council / IDP).
// Формат тот же, что в ielts_w2.js: фразы { p, ru, ex (*…* — ключевая часть), n?, b? },
// части экзамена в types (Part 2 — с карточкой card, Part 1 и 3 — с образцом-диалогом dialog).
window.IELTS_SKILLS = window.IELTS_SKILLS || {};
window.IELTS_SKILLS.sp = {
    id: 'sp',
    icon: '🗣',
    title: 'Speaking',
    sub: 'Части 1–3: фразы для ответов, как выиграть время, идиомы',
    uiEn: {
        subs: [
            ['guide', '📋 About the test'],
            ['types', '🧩 Parts 1–3'],
            ['bank', '🎤 Questions by topic'],
            ['speak', '⏱ Answer trainer'],
            ['phrases', '💬 Phrases'],
            ['upgrade', '✨ Natural speech'],
            ['avoid', '⚠️ Mistakes'],
            ['topics', '🗂 Topic vocabulary']
        ],
        nextLabel: 'Next: parts of the test →',
        timeTitle: '⏱ How the test works',
        checkTitle: '🌟 Golden rules',
        typesLead: 'Speaking has three parts, each with its own job: in Part 1 you talk briefly about yourself, in Part 2 you speak for 2 minutes from a card, and in Part 3 you discuss general topics.',
        recognizeLabel: 'Typical questions',
        questionLabel: 'Sample card',
        templateLabel: 'Answer formula (replace the highlighted parts with your own)',
        sampleLabel: '🎙 Model answer',
        sampleNote: 'Phrases from the “Phrases” section are highlighted. The answers were written for this app: do not learn them by heart, look at how they are built.',
        phrasesLead: 'Phrases for each part of the test: how to extend an answer, buy time, start a story, give an opinion. The <span class="ie-b7">7+</span> badge marks band 7+ expressions.',
        upgradeTitle: 'Simple → vivid',
        upgradeTask: 'Replace the highlighted part with a more expressive option',
        upgradeLead: 'In conversation, “very good” and “very tired” sound flat. One strong word (brilliant, exhausted) is shorter and more vivid. Note: strong adjectives take absolutely, not very (absolutely exhausted, not very exhausted).',
        avoidTitle: 'How to answer better',
        avoidTask: 'Which option is better for Speaking?',
        avoidLead: 'The Speaking test assesses how you speak, not what you know. Below are the things that most often lower the score: answers that are too short, written style in speech and typical mistakes.',
        avoidGroups: [['style', '🗣 How to sound natural'], ['error', '🇷🇺 Typical mistakes of Russian speakers']],
        topicsLead: 'Part 1 questions are almost always about familiar things: your hometown, home, work or studies, hobbies, food, travel. Ready-made topic collocations help you answer without pauses.'
    },
    en: {
        sub: 'Parts 1–3: phrases for answers, buying time, idioms'
    },

    ui: {
        subs: [
            ['guide', '📋 Об экзамене'], ['types', '🧩 Части 1–3'], ['bank', '🎤 Вопросы по темам'], ['speak', '⏱ Тренажёр ответов'], ['phrases', '💬 Фразы'],
            ['upgrade', '✨ Живая речь'], ['avoid', '⚠️ Ошибки'], ['topics', '🗂 Лексика по темам']
        ],
        nextLabel: 'Дальше: части экзамена →',
        timeTitle: '⏱ Как устроен экзамен',
        checkTitle: '🌟 Золотые правила',
        typesLead: 'Speaking состоит из трёх частей, и в каждой своя задача: в Part 1 коротко рассказать о себе, в Part 2 говорить 2 минуты по карточке, в Part 3 рассуждать на общие темы.',
        recognizeLabel: 'Какие вопросы бывают',
        questionLabel: 'Пример карточки',
        templateLabel: 'Формула ответа (подставь своё вместо выделенного)',
        sampleLabel: '🎙 Образец ответа',
        sampleNote: 'Выделены фразы из раздела «Фразы». Ответы написаны для приложения: не учи их наизусть, а смотри, как они построены.',
        phrasesLead: 'Фразы для каждой части экзамена: как развернуть ответ, выиграть время, начать рассказ, высказать мнение. Значок <span class="ie-b7">7+</span> отмечает выражения уровня band 7 и выше.',
        upgradeTitle: 'Простое → живое',
        upgradeTask: 'Замените выделенное на более выразительный вариант',
        upgradeLead: 'В разговоре «very good», «very tired» звучат бедно. Одно сильное слово (brilliant, exhausted) короче и ярче. Обрати внимание: с сильными прилагательными говорят absolutely, а не very (absolutely exhausted, но не very exhausted).',
        avoidTitle: 'Как лучше ответить',
        avoidTask: 'Какой вариант лучше для Speaking?',
        avoidLead: 'Разговорная часть оценивает, как ты говоришь, а не что знаешь. Ниже то, что чаще всего снижает балл: слишком короткие ответы, письменный стиль в устной речи и типичные ошибки.',
        avoidGroups: [['style', '🗣 Как звучать естественно'], ['error', '🇷🇺 Типичные ошибки русскоязычных']],
        topicsLead: 'Вопросы Part 1 почти всегда о знакомом: родной город, дом, работа или учёба, хобби, еда, путешествия. Готовые сочетания по теме помогают отвечать без пауз.'
    },

    // ---------- Об экзамене ----------
    guide: {
        en: {
            facts: [
                ['⏱', '11–14 minutes', 'The shortest part of IELTS, but every minute counts: the examiner is listening the whole time.'],
                ['🧑‍🏫', 'A real examiner', 'A one-to-one conversation that is recorded. In computer-delivered IELTS, Speaking is also with a person.'],
                ['🧩', '3 parts', 'An interview about yourself, a talk from a card and a discussion of general topics. It gets harder from part to part.'],
                ['📊', '4 criteria', 'Each one is a quarter of the score. An accent on its own does not lower your score: what matters is whether you are easy to understand.']
            ],
            timePlan: [
                ['Part 1', '4–5 minutes. The examiner introduces themselves and asks simple questions about you: work or studies, home, hobbies and 2–3 everyday topics.'],
                ['Part 2', '3–4 minutes. A card with a topic: 1 minute to prepare (you get paper and a pencil), then you speak for up to 2 minutes. At the end, 1–2 short questions.'],
                ['Part 3', '4–5 minutes. A discussion of general questions linked to the card topic: causes, comparisons, the future, your opinion.']
            ],
            checklist: [
                'Give full answers: 2–4 sentences in Part 1, not just “Yes, I do”',
                'In Part 2, keep talking for the full 2 minutes: the examiner will stop you',
                'Do not learn answers by heart: the examiner can hear it',
                'Forgot a word? Describe it in other words, do not go silent',
                'Made a mistake? Calmly correct yourself and carry on',
                'You can ask for the question to be repeated, and in Part 3, rephrased',
                'There are no right answers: your language is assessed, not your opinion',
                'Use different tenses: past, present, future, conditionals'
            ]
        },
        facts: [
            ['⏱', '11–14 минут', 'Самая короткая часть IELTS, но каждая минута на счету: экзаменатор слушает всё время.'],
            ['🧑‍🏫', 'Живой экзаменатор', 'Разговор один на один, его записывают. На компьютерном IELTS Speaking тоже проходит с человеком.'],
            ['🧩', '3 части', 'Интервью о себе, монолог по карточке и обсуждение общих тем. Сложность растёт от части к части.'],
            ['📊', '4 критерия', 'Каждый даёт четверть оценки. Акцент сам по себе балл не снижает: важно, легко ли тебя понять.']
        ],
        criteria: [
            { code: 'FC', title: 'Fluency & Coherence', ru: 'Беглость и связность',
              en: {
                  ru: 'Fluency and coherence',
                  b4: 'Answers with noticeable pauses, speaks slowly, often repeats and corrects themselves. Links sentences only with simple words (and, but, because).',
                  b5: 'Can usually keep going, but only with repetition, self-correction and slow speech. Uses simple linkers a lot and complex ones with difficulty.',
                  b6: 'Speaks willingly and at length, but sometimes loses coherence because of repetition, self-correction or pauses. Linkers are not always appropriate.',
                  b7: 'Speaks at length without noticeable effort. Pauses happen while searching for ideas, not words. Linkers and discourse markers are flexible and varied.',
                  b8: 'Speaks fluently, with rare repetition and self-correction. Pauses are usually for thinking about the answer, and ideas are developed logically.',
                  b9: 'Speaks freely and naturally, with almost no repetition or self-correction. Covers topics fully and coherently, as in real conversation.'
              },
              b4: 'Отвечает с заметными паузами, говорит медленно, часто повторяется и поправляет себя. Связывает предложения только простыми словами (and, but, because).',
              b5: 'Обычно может продолжать говорить, но за счёт повторов, самоисправлений и медленной речи. Простые связки использует много, сложные — с трудом.',
              b6: 'Говорит охотно и развёрнуто, но иногда теряет связность из-за повторов, самоисправлений или пауз. Связки не всегда к месту.',
              b7: 'Говорит развёрнуто без заметных усилий. Паузы бывают, когда ищет мысль, а не слова. Связки и разговорные маркеры гибкие и разнообразные.',
              b8: 'Говорит бегло, повторы и самоисправления редкие. Паузы, как правило, — чтобы подумать над ответом, мысли развиты последовательно.',
              b9: 'Говорит свободно и естественно, почти без повторов и самоисправлений. Темы раскрывает полно и связно, как в живом разговоре.' },
            { code: 'LR', title: 'Lexical Resource', ru: 'Словарный запас',
              en: {
                  ru: 'Vocabulary',
                  b4: 'Talks about familiar topics, but on unfamiliar ones uses only very general words and often chooses the wrong word. Can hardly paraphrase.',
                  b5: 'Discusses familiar and unfamiliar topics, but with limited vocabulary. Paraphrases with mixed success.',
                  b6: 'Has enough vocabulary to discuss topics in detail; the meaning is clear despite inaccuracies. Usually manages to paraphrase.',
                  b7: 'Speaks flexibly on different topics, uses less common words and idioms, shows awareness of style and collocation, though mistakes happen.',
                  b8: 'A wide vocabulary that conveys ideas precisely, with confident use of idioms and uncommon words. Inaccuracies are rare, and paraphrasing is easy.',
                  b9: 'Speaks freely and precisely on any topic; idioms and uncommon words sound natural, like a native speaker.'
              },
              b4: 'Говорит на знакомые темы, но на незнакомые — только самыми общими словами, часто ошибается в выборе слов. Перефразировать почти не удаётся.',
              b5: 'Обсуждает знакомые и незнакомые темы, но словарь ограничен. Перефразирует с переменным успехом.',
              b6: 'Словаря хватает, чтобы подробно обсуждать темы, смысл понятен несмотря на неточности. Обычно удаётся перефразировать.',
              b7: 'Гибко говорит на разные темы, использует менее частые слова и идиомы, чувствует стиль и сочетаемость, хотя ошибки бывают.',
              b8: 'Широкий словарь, точно передаёт мысль, уверенно использует идиомы и редкие слова. Неточности единичные, перефразирует легко.',
              b9: 'Свободно и точно говорит на любые темы, идиомы и редкие слова звучат естественно, как у носителя.' },
            { code: 'GRA', title: 'Grammatical Range & Accuracy', ru: 'Грамматика',
              en: {
                  ru: 'Grammar',
                  b4: 'Mostly simple sentences, with almost no complex ones. Mistakes are frequent and can affect understanding.',
                  b5: 'Simple sentences are mostly correct; tries complex ones, but they contain many mistakes, which sometimes affect understanding.',
                  b6: 'A mix of simple and complex sentences, but little flexibility. Complex ones often contain mistakes, though they rarely affect understanding.',
                  b7: 'A variety of complex structures, with many error-free sentences, though some mistakes remain.',
                  b8: 'A wide range of structures used flexibly, with most sentences error-free. Occasional slips remain.',
                  b9: 'A full range of structures; speech is natural and accurate. The only mistakes are rare slips, like a native speaker’s.'
              },
              b4: 'В основном простые предложения, сложных почти нет. Ошибки частые и могут мешать пониманию.',
              b5: 'Простые предложения в целом верные, сложные пробует, но в них много ошибок, иногда они мешают понять.',
              b6: 'Есть и простые, и сложные предложения, но гибкости мало. В сложных часто ошибки, хотя понимать они мешают редко.',
              b7: 'Разные сложные конструкции, многие предложения без ошибок, хотя отдельные ошибки остаются.',
              b8: 'Широкий набор конструкций, используется гибко, большинство предложений без ошибок. Отдельные оговорки остаются.',
              b9: 'Полный набор конструкций, речь естественная и точная. Ошибки — лишь редкие оговорки, как у носителя.' },
            { code: 'P', title: 'Pronunciation', ru: 'Произношение',
              en: {
                  ru: 'Pronunciation',
                  b4: 'Limited pronunciation: often mispronounces sounds and words, and the listener often finds it hard to understand.',
                  b5: 'Some features (stress, intonation) work, but not consistently. Mistakes in sounds are noticeable and sometimes affect understanding.',
                  b6: 'Generally understandable, but control is uneven: some words or sounds are mispronounced, and the listener sometimes has to make an effort.',
                  b7: 'Easy to understand without effort; stress and intonation are mostly natural, and the accent does not affect understanding.',
                  b8: 'Easy to understand throughout, with flexible use of intonation and stress. The accent has hardly any effect on understanding.',
                  b9: 'Accurate, natural pronunciation, fully understandable with no effort at all. Any accent does not get in the way at all.'
              },
              b4: 'Произношение ограниченное: часто неверно произносит звуки и слова, слушателю нередко трудно понять.',
              b5: 'Часть приёмов (ударение, интонация) получается, но непостоянно. Ошибки в звуках заметны и иногда мешают пониманию.',
              b6: 'Понятен в целом, но контроль непостоянный: отдельные слова или звуки произносит неверно, и слушателю иногда приходится напрягаться.',
              b7: 'Понятен без усилий, ударения и интонация в основном естественные, акцент не мешает пониманию.',
              b8: 'Легко понятен на протяжении всей речи, гибко пользуется интонацией и ударением. Акцент почти не влияет на понимание.',
              b9: 'Произношение точное и естественное, полностью понятен без малейших усилий. Акцент, если есть, ничуть не мешает.' }
        ],
        timePlan: [
            ['Part 1', '4–5 минут. Экзаменатор представляется и задаёт простые вопросы о тебе: работа или учёба, дом, хобби и 2–3 темы из повседневной жизни.'],
            ['Part 2', '3–4 минуты. Карточка с темой: 1 минута на подготовку (дают бумагу и карандаш), затем говоришь до 2 минут. В конце 1–2 коротких вопроса.'],
            ['Part 3', '4–5 минут. Обсуждение общих вопросов, связанных с темой карточки: причины, сравнения, будущее, твоё мнение.']
        ],
        checklist: [
            'Отвечай развёрнуто: в Part 1 2–4 предложения, а не «Yes, I do»',
            'В Part 2 говори до конца 2 минут: экзаменатор сам остановит',
            'Не учи ответы наизусть: экзаменатор это слышит',
            'Забыл слово — опиши его другими словами, не замолкай',
            'Ошибся — спокойно поправь себя и продолжай',
            'Можно попросить повторить вопрос, а в Part 3 — перефразировать',
            'Правильных ответов нет: оценивают язык, а не мнение',
            'Используй разные времена: прошлое, настоящее, будущее, условные'
        ]
    },

    // ---------- Части экзамена ----------
    types: [
        {
            id: 'part1', icon: '👋', title: 'Part 1', ru: 'Интервью о себе (4–5 мин)',
            en: {
                ru: 'Interview about yourself (4–5 min)',
                about: 'A warm-up: simple questions about you and your everyday life. The examiner follows a list, so long monologues are not needed here.',
                plan: [
                    ['Answer', 'Answer the question directly in the first sentence.'],
                    ['Reason', 'Explain why: mainly because…, the main reason is…'],
                    ['Detail', 'Add an example, how often, or a comparison with the past.'],
                    ['Length', '2–4 sentences, 15–25 seconds.']
                ],
                template: [
                    '[Direct answer: Yes, I do / Not really / I\'d say…].',
                    'Mainly because [reason].',
                    'For example, [example] / These days, [how it is now] / When I was younger, [how it used to be].'
                ],
                tips: [
                    'Listen to the tense in the question: “Did you… as a child?” — answer in the past; “Do you…?” — in the present.',
                    'Do not answer in one word, but do not talk for a minute either: the examiner needs time to ask all the questions.',
                    'If a topic does not interest you, say so and explain why: that is a full answer too.'
                ]
            },
            about: 'Разминка: простые вопросы о тебе и твоей повседневной жизни. Экзаменатор идёт по списку, поэтому длинные монологи здесь не нужны.',
            recognize: ['Do you work or are you a student?', 'What do you like about your hometown?', 'How often do you…?', 'Do you prefer … or …?', 'Did you … when you were a child?'],
            plan: [
                ['Ответ', 'Прямо ответь на вопрос в первом предложении.'],
                ['Причина', 'Объясни почему: mainly because…, the main reason is…'],
                ['Деталь', 'Добавь пример, частоту или сравнение с прошлым.'],
                ['Длина', '2–4 предложения, 15–25 секунд.']
            ],
            template: [
                '[Прямой ответ: Yes, I do / Not really / I\'d say…].',
                'Mainly because [причина].',
                'For example, [пример] / These days, [как сейчас] / When I was younger, [как было раньше].'
            ],
            dialog: [
                { q: 'Do you work or are you a student?', a: 'I\'m a student at the moment. I\'m in my third year of a degree in economics, which I chose *mainly because* I\'ve always been good with numbers. *To be honest*, it\'s quite demanding, but I really enjoy it.' },
                { q: 'What do you like about your hometown?', a: '*What I like most about* it is that it\'s quite green. There are several big parks, so it\'s easy to get away from the noise and traffic. It\'s also fairly small, which means you keep bumping into people you know, and I find that rather charming.' },
                { q: 'How often do you cook at home?', a: 'Almost every day, *actually*. I started cooking more a couple of years ago because eating out was getting too expensive. Nothing fancy, usually pasta or a stir-fry, but *I find it really relaxing* after a long day.' },
                { q: 'Do you prefer reading books or watching films?', a: '*It depends on* my mood, really. If I\'m tired, *I\'d rather* watch a film because it takes less effort. But on holiday I\'m a big reader: I can get through three or four novels in a week.' },
                { q: 'Did you enjoy music lessons as a child?', a: 'Not particularly, *to be honest*. I had piano lessons for a couple of years, but I found practising really boring. *Looking back*, though, I wish I\'d stuck with it, because I\'d love to be able to play now.' }
            ],
            tips: [
                'Слушай время в вопросе: «Did you… as a child?» — отвечай в прошедшем, «Do you…?» — в настоящем.',
                'Не отвечай одним словом, но и не говори минуту: экзаменатору нужно успеть задать все вопросы.',
                'Если тема тебе неинтересна, так и скажи и объясни почему: это тоже полноценный ответ.'
            ]
        },
        {
            id: 'part2', icon: '🗂', title: 'Part 2', ru: 'Монолог по карточке (3–4 мин)',
            en: {
                ru: 'Talk from a card (3–4 min)',
                about: 'The examiner gives you a card with a topic and 3–4 points. You have a minute to prepare, then you speak on your own for up to 2 minutes, with no questions or prompts.',
                plan: [
                    ['1 minute to prepare', 'Note down key words for each point, not full sentences.'],
                    ['Introduction', '1–2 sentences: what you are going to talk about.'],
                    ['Points on the card', 'Go through them in order and add details: where, when, who, how you felt.'],
                    ['Last point', '“Explain why…” matters most: this is where your opinion and feelings go, so speak longer.'],
                    ['Up to 2 minutes', 'Keep talking until the examiner stops you. Run out of ideas? Add a detail or a comparison.']
                ],
                template: [
                    'I\'d like to talk about [topic], which [why you chose it].',
                    'It all started when [when and how]. At first, [how it was at the beginning].',
                    'The hardest part was [difficulty], but eventually [how you managed].',
                    'The reason I\'m proud of it is that [main reason]. Looking back, [conclusion].'
                ],
                sampleLabel: '🎙 Model talk (~2 minutes)',
                tips: [
                    'Use the whole minute to prepare: you get paper and a pencil.',
                    'You can invent or embellish a little: the examiner assesses your language, not whether it is true.',
                    'After the talk you may get 1–2 short questions, such as “Would you like to learn another skill in the future?”. Answer in 1–2 sentences.'
                ]
            },
            about: 'Экзаменатор даёт карточку с темой и 3–4 пунктами. Минута на подготовку, потом говоришь сам до 2 минут, без вопросов и подсказок.',
            recognize: ['Describe a person who…', 'Describe a place you…', 'Describe a time when you…', 'Describe something you own that…'],
            card: { title: 'Describe a skill you learned that you are proud of.', points: ['what the skill is', 'when and how you learned it', 'how difficult it was', 'and explain why you are proud of it.'] },
            plan: [
                ['1 минута подготовки', 'Запиши ключевые слова по каждому пункту, а не целые предложения.'],
                ['Вступление', '1–2 предложения: о чём будешь рассказывать.'],
                ['Пункты карточки', 'Иди по порядку и добавляй детали: где, когда, кто, что ты чувствовал.'],
                ['Последний пункт', '«Explain why…» самый важный: здесь мнение и чувства, говори дольше.'],
                ['До 2 минут', 'Говори, пока экзаменатор не остановит. Мысли кончились — добавь деталь или сравнение.']
            ],
            template: [
                'I\'d like to talk about [тема], which [почему выбрал].',
                'It all started when [когда и как]. At first, [как было сначала].',
                'The hardest part was [трудность], but eventually [как справился].',
                'The reason I\'m proud of it is that [главная причина]. Looking back, [вывод].'
            ],
            sampleLabel: '🎙 Образец монолога (~2 минуты)',
            sample: [
                '*I\'d like to talk about* learning to swim, which might sound like a simple skill, but for me it was a real achievement. The thing is, I didn\'t learn until I was twenty-five.',
                'As a child I was actually quite afraid of water. I\'d had a bad experience at the seaside when I was about six, and after that I just avoided swimming pools completely. For years it didn\'t really matter, but then some friends invited me on a holiday by the sea, and I realised I didn\'t want to sit on the beach while everyone else was having fun. So I signed up for adult lessons at a local sports centre.',
                'To be honest, the first few weeks were really tough. I remember standing at the edge of the pool feeling completely embarrassed, because the rest of the group were much more confident than me. The hardest part was learning to put my face in the water and breathe properly. But my instructor was incredibly patient, and *after a while* I started to relax. *Eventually*, after about three months, I managed to swim a whole length without stopping, and *I was over the moon*.',
                'The reason I\'m so proud of it is that I had to overcome a fear that I\'d had for most of my life. It taught me that it\'s never too late to learn something new. And of course, on that holiday I spent hours in the sea, which made all the effort worth it.'
            ],
            tips: [
                'Используй минуту подготовки полностью: бумагу и карандаш дают.',
                'Можно немного придумать или приукрасить: экзаменатор оценивает язык, а не правдивость.',
                'После монолога могут спросить 1–2 коротких вопроса, например «Would you like to learn another skill in the future?». Ответь в 1–2 предложения.'
            ]
        },
        {
            id: 'part3', icon: '💬', title: 'Part 3', ru: 'Обсуждение общих тем (4–5 мин)',
            en: {
                ru: 'Discussion of general topics (4–5 min)',
                about: 'The questions are linked to the card topic, but they are about society rather than you: why things happen, what has changed, what comes next. This part tests your ability to reason.',
                plan: [
                    ['Opinion', 'Say directly what you think.'],
                    ['Explanation', 'Why: causes and consequences.'],
                    ['Example', 'From society or your country.'],
                    ['Other side', 'If you like, acknowledge another point of view or add a reservation.'],
                    ['Length', '4–6 sentences, 30–60 seconds.']
                ],
                template: [
                    'I\'d say that [opinion].',
                    'The main reason is that [explanation].',
                    'For instance, in my country [example].',
                    'Having said that, [other side / reservation].'
                ],
                tips: [
                    'Do not talk only about yourself, generalise: “people in my country”, “young people nowadays”.',
                    'Compare the past and the present, speculate about the future: this shows a range of tenses and structures.',
                    'Did not understand the question? Ask for it to be rephrased: “Could you rephrase the question, please?” This is normal in Part 3.'
                ]
            },
            about: 'Вопросы связаны с темой карточки, но уже не о тебе, а об обществе: почему так происходит, что изменилось, что будет дальше. Здесь проверяют умение рассуждать.',
            recognize: ['Why do you think…?', 'How has … changed in recent years?', 'What will … be like in the future?', 'Do you agree that…?', 'Should the government / schools…?'],
            plan: [
                ['Мнение', 'Прямо скажи, что думаешь.'],
                ['Объяснение', 'Почему так: причины и последствия.'],
                ['Пример', 'Из жизни общества или твоей страны.'],
                ['Другая сторона', 'При желании признай другую точку зрения или сделай оговорку.'],
                ['Длина', '4–6 предложений, 30–60 секунд.']
            ],
            template: [
                'I\'d say that [мнение].',
                'The main reason is that [объяснение].',
                'For instance, in my country [пример].',
                'Having said that, [другая сторона / оговорка].'
            ],
            dialog: [
                { q: 'Do you think adults learn new skills as easily as children?', a: '*I\'d say that* it\'s generally harder for adults, but not for the reasons people usually think. Children have more free time and they\'re less afraid of making mistakes, which makes a huge difference. Adults, on the other hand, often feel embarrassed when they\'re not good at something. *Having said that*, adults are usually more motivated, because they choose what they want to learn.' },
                { q: 'Which skills will be most important for young people in the future?', a: '*That\'s a tricky one*. I suppose digital skills will remain essential, but since technology changes so quickly, I think the ability to keep learning will matter even more. Things like adaptability and teamwork *are likely to* become more valuable as machines take over routine tasks. Communication skills, too: no computer can fully replace that, at least not yet.' },
                { q: 'How has the way people learn changed in recent years?', a: 'Quite dramatically. Twenty years ago you more or less had to go to a class or buy a textbook, whereas now you can learn almost anything online, often for free. In my country, for example, lots of people learn languages through apps or watch video tutorials. The downside is that it\'s easy to start something and give up, because nobody is checking on your progress.' },
                { q: 'Should schools teach practical skills like cooking or managing money?', a: 'Absolutely, *I\'m all for* it. A lot of young people leave school knowing plenty of theory but with no idea how to plan a budget or cook a basic meal. *That said*, I don\'t think it should replace academic subjects. Maybe an hour a week would be enough to make a real difference.' }
            ],
            tips: [
                'Говори не только о себе, а обобщай: «people in my country», «young people nowadays».',
                'Сравнивай прошлое и настоящее, предполагай о будущем: так ты показываешь разные времена и конструкции.',
                'Не понял вопрос — попроси перефразировать: «Could you rephrase the question, please?» В Part 3 это нормально.'
            ]
        }
    ],

    // близкие по смыслу фразы / слова: в тренажёрах они не бывают вариантами друг к другу
    syn: [
        ['Mainly because…', 'The main reason is that…', 'The reason I\'ve chosen this is…'],
        ['These days,…', 'These days, people tend to…', 'I tend to…'],
        ['When I was younger,…', 'I used to…', 'Back in the day,…'],
        ['I\'d have to say…', 'I\'d say that…'],
        ['once in a while', 'every now and then', 'once in a blue moon', 'hardly ever'],
        ['I\'ve recently started…', 'take up'],
        ['It\'s hard to say, but…', 'It\'s hard to generalise, but…', 'It\'s hard to predict, but…'],
        ['All in all,…', 'On the whole,…', 'Generally speaking,…'],
        ['It all started when…', 'At first,…'],
        ['Eventually,…', 'end up'],
        ['learn the ropes', 'pick up'],
        ['I\'m really into…', 'I\'m passionate about…', 'There\'s nothing I enjoy more than…'],
        // живая речь: замены, которые подходят к тем же предложениям
        ['brilliant', 'lovely', 'stunning', 'fascinating'], ['awful', 'dull'], ['awful', 'freezing'], ['awful', 'boiling'], ['amazed', 'delighted'],
        // лексика по темам: почти одинаковые по смыслу
        ['to unwind', 'to recharge my batteries'], ['a quick snack', 'to grab a bite'], ['a screen break', 'a digital detox'],
        ['a sleepy town', 'a quiet neighbourhood']
    ],

    // ---------- Фразы ----------
    sets: [
        {
            id: 'sp_extend', icon: '➕', title: 'Развернуть ответ', desc: 'Part 1: ответ → причина → деталь',
            en: {
                title: 'Extend your answer',
                desc: 'Part 1: answer → reason → detail',
                note: 'The Part 1 formula: a direct answer, a reason, an example or a comparison. 2–4 sentences are enough.'
            },
            note: 'Формула для Part 1: прямой ответ, причина, пример или сравнение. 2–4 предложения достаточно.',
            items: [
                { p: 'Mainly because…', ru: 'Главным образом потому, что…', ex: 'I love living there, *mainly because* everything is within walking distance.' },
                { p: 'The main reason is that…', ru: 'Главная причина в том, что…', ex: '*The main reason is that* I\'ve always been interested in technology.' },
                { p: 'To be honest,…', ru: 'Честно говоря,…', ex: '*To be honest*, I\'m not a big fan of shopping.' },
                { p: 'Actually,…', ru: 'Вообще-то, / На самом деле,…', ex: '*Actually*, I\'ve just started learning to play the guitar.', n: 'actually = «на самом деле», а не «актуально».', en: { n: 'actually means «на самом деле», not «актуально».' } },
                { p: 'What I like most about … is…', ru: 'Больше всего мне нравится в … то, что…', ex: '*What I like most about* my job is meeting new people.' },
                { p: 'It depends on…', ru: 'Зависит от…', ex: '*It depends on* the weather, really.' },
                { p: 'Like most people,…', ru: 'Как и большинство людей,…', ex: '*Like most people*, I spend too much time on my phone.' },
                { p: 'These days,…', ru: 'Сейчас, в последнее время,…', ex: '*These days*, I mostly listen to podcasts on the way to work.' },
                { p: 'When I was younger,…', ru: 'Когда я был младше,…', ex: '*When I was younger*, I used to play football every weekend.' },
                { p: 'That\'s why…', ru: 'Вот почему…', ex: 'I live near the sea. *That\'s why* I go swimming so often.' },
                { p: 'Apart from that,…', ru: 'Кроме того, / Помимо этого,…', ex: '*Apart from that*, it\'s a very safe area to live in.' },
                { p: 'I\'d have to say…', ru: 'Пожалуй, я бы сказал…', ex: '*I\'d have to say* my favourite season is autumn.' }
            ]
        },
        {
            id: 'sp_likes', icon: '❤️', title: 'Нравится / не нравится', desc: 'Предпочтения без бесконечного «I like»',
            en: {
                title: 'Likes and dislikes',
                desc: 'Preferences without endless “I like”'
            },
            items: [
                { p: 'I\'m really into…', ru: 'Я очень увлекаюсь…', ex: '*I\'m really into* photography at the moment.' },
                { p: 'I\'m a big fan of…', ru: 'Я большой поклонник…', ex: '*I\'m a big fan of* Italian food.' },
                { p: 'I\'m quite keen on…', ru: 'Мне довольно нравится…', ex: '*I\'m quite keen on* hiking, especially in the mountains.' },
                { p: 'I\'m not really into…', ru: 'Я не особо увлекаюсь…', ex: '*I\'m not really into* sport, to be honest.' },
                { p: '… isn\'t really my thing.', ru: '… — это не моё.', ex: 'Camping *isn\'t really my thing*.' },
                { p: 'I can\'t stand…', ru: 'Терпеть не могу…', ex: '*I can\'t stand* waiting in long queues.' },
                { p: 'I\'d rather … than…', ru: 'Я бы лучше…, чем…', ex: 'Honestly, *I\'d rather* stay at home than go to a noisy party.' },
                { p: 'I prefer … to…', ru: 'Я предпочитаю … (чему-то)', ex: 'Personally, *I prefer* books to films.' },
                { p: 'I\'m passionate about…', ru: 'Я страстно увлечён…', ex: '*I\'m passionate about* cooking.', b: 7 },
                { p: 'I\'ve always been fascinated by…', ru: 'Меня всегда завораживало…', ex: '*I\'ve always been fascinated by* space.', b: 7 },
                { p: 'I find it really relaxing.', ru: 'Меня это очень расслабляет.', ex: 'I love gardening: *I find it really relaxing*.' },
                { p: '… is not my cup of tea.', ru: '… не в моём вкусе.', ex: 'Opera *is not my cup of tea*.', n: 'Идиома, в разговоре звучит естественно.', b: 7, en: { n: 'An idiom: it sounds natural in conversation.' } },
                { p: 'I\'m not a huge fan of…', ru: 'Я не большой любитель…', ex: '*I\'m not a huge fan of* cold weather.' },
                { p: 'There\'s nothing I enjoy more than…', ru: 'Больше всего на свете я люблю…', ex: '*There\'s nothing I enjoy more than* a long walk on a sunny day.', b: 7 }
            ]
        },
        {
            id: 'sp_habits', icon: '🔁', title: 'Частота и привычки', desc: 'Как часто и как обычно',
            en: {
                title: 'Frequency and habits',
                desc: 'How often and how usually'
            },
            items: [
                { p: 'every now and then', ru: 'нет-нет да и, иногда', ex: 'I go to the cinema *every now and then*.' },
                { p: 'once in a while', ru: 'изредка', ex: 'I treat myself to a nice dinner *once in a while*.' },
                { p: 'hardly ever', ru: 'почти никогда', ex: 'I *hardly ever* watch TV these days.' },
                { p: 'I tend to…', ru: 'Я обычно, как правило…', ex: '*I tend to* go to bed quite late.' },
                { p: 'More often than not,…', ru: 'Чаще всего,…', ex: '*More often than not*, I cook dinner myself.' },
                { p: 'I used to…', ru: 'Раньше я (регулярно)…', ex: '*I used to* play chess a lot as a child.' },
                { p: 'I\'m in the habit of…', ru: 'У меня привычка…', ex: '*I\'m in the habit of* checking the news first thing in the morning.', b: 7 },
                { p: 'on a daily basis', ru: 'ежедневно', ex: 'I use public transport *on a daily basis*.' },
                { p: 'whenever I get the chance', ru: 'при любой возможности', ex: 'I go to the mountains *whenever I get the chance*.' },
                { p: 'as often as I can', ru: 'как можно чаще', ex: 'I try to visit my grandparents *as often as I can*.' },
                { p: '… is part of my routine.', ru: '… — часть моего распорядка.', ex: 'Going to the gym *is part of my routine*.' },
                { p: 'I\'ve recently started…', ru: 'Недавно я начал…', ex: '*I\'ve recently started* doing yoga.' }
            ]
        },
        {
            id: 'sp_time', icon: '⏳', title: 'Выиграть время', desc: 'Когда нужна секунда подумать',
            en: {
                title: 'Buying time',
                desc: 'When you need a second to think',
                note: 'A short phrase instead of silence or a long “erm” keeps you fluent. But do not start every answer with one.'
            },
            note: 'Короткая фраза вместо молчания или долгого «эээ» сохраняет беглость. Но не начинай с неё каждый ответ.',
            items: [
                { p: 'That\'s an interesting question.', ru: 'Интересный вопрос.', ex: '*That\'s an interesting question*. I\'ve never really thought about it.' },
                { p: 'Let me think…', ru: 'Дайте подумать…', ex: '*Let me think*… probably when I was about ten.' },
                { p: 'I\'ve never really thought about it, but…', ru: 'Никогда об этом не задумывался, но…', ex: '*I\'ve never really thought about it*, but I suppose I\'d choose Japan.' },
                { p: 'That\'s a tricky one.', ru: 'Сложный вопрос.', ex: 'Hmm, *that\'s a tricky one*. I\'d probably say music.' },
                { p: 'Well, I suppose…', ru: 'Ну, полагаю…', ex: '*Well, I suppose* it depends on the person.' },
                { p: 'How can I put it?', ru: 'Как бы это сказать?', ex: 'It\'s… *how can I put it*… a bit old-fashioned.' },
                { p: 'Off the top of my head,…', ru: 'Навскидку,…', ex: '*Off the top of my head*, I\'d say about twenty.', b: 7 },
                { p: 'It\'s hard to say, but…', ru: 'Трудно сказать, но…', ex: '*It\'s hard to say*, but I think it\'s getting more popular.' },
                { p: 'Let me see…', ru: 'Сейчас соображу…', ex: '*Let me see*… I think the last time was in July.' },
                { p: 'That\'s not something I\'ve considered before.', ru: 'Об этом я раньше не думал.', ex: '*That\'s not something I\'ve considered before*, but it\'s a good question.', b: 7 },
                { p: 'If I had to choose,…', ru: 'Если бы пришлось выбирать,…', ex: '*If I had to choose*, I\'d go for the beach.' }
            ]
        },
        {
            id: 'sp_clarify', icon: '🔄', title: 'Переспросить и перефразировать', desc: 'Не расслышал вопрос или забыл слово',
            en: {
                title: 'Asking again and rephrasing',
                desc: 'You did not catch the question or forgot a word',
                note: 'In Part 1 you can ask for the question to be repeated, and in Part 3 also rephrased. The examiner does not explain the meaning of words. Forgot a word? Describe it.'
            },
            note: 'В Part 1 можно попросить повторить вопрос, в Part 3 — ещё и перефразировать. Значения слов экзаменатор не объясняет. Забыл слово — опиши его.',
            items: [
                { p: 'Sorry, could you repeat the question, please?', ru: 'Извините, не могли бы вы повторить вопрос?', ex: 'Sorry, *could you repeat the question*, please?' },
                { p: 'Could you rephrase that, please?', ru: 'Не могли бы вы сформулировать иначе?', ex: 'Sorry, *could you rephrase that*, please?' },
                { p: 'Do you mean…?', ru: 'Вы имеете в виду…?', ex: '*Do you mean* in my country or in general?' },
                { p: 'What I mean is…', ru: 'Я имею в виду, что…', ex: '*What I mean is* that people are too busy to cook.' },
                { p: 'I mean,…', ru: 'То есть,…', ex: 'It\'s expensive. *I mean*, really expensive.' },
                { p: 'In other words,…', ru: 'Другими словами,…', ex: '*In other words*, it\'s not worth the money.' },
                { p: 'It\'s a kind of…', ru: 'Это что-то вроде…', ex: '*It\'s a kind of* thick soup made with beans.' },
                { p: 'I can\'t remember the exact word, but…', ru: 'Не могу вспомнить точное слово, но…', ex: '*I can\'t remember the exact word*, but it\'s a tool for cutting wood.' },
                { p: 'Sorry, I meant…', ru: 'Простите, я хотел сказать…', ex: 'We went there in 2019, *sorry, I meant* 2018.', n: 'Поправить себя нормально и баллов не снижает, если это не на каждом слове.', en: { n: 'Correcting yourself is normal and does not lower your score, as long as it is not on every word.' } },
                { p: 'Let me put it another way.', ru: 'Скажу по-другому.', ex: '*Let me put it another way*: it\'s the opposite of what most people expect.' },
                { p: 'something like…', ru: 'что-то около…, примерно', ex: 'It costs *something like* fifty euros.' },
                { p: 'the thing you use to…', ru: 'штука, которой…', ex: 'I need *the thing you use to* open bottles.', n: 'Описательный приём, когда слово вылетело из головы.', en: { n: 'A way to describe something when the word has slipped your mind.' } }
            ]
        },
        {
            id: 'sp_start', icon: '🎬', title: 'Начать и вести рассказ', desc: 'Part 2: вступление, переходы, итог',
            en: {
                title: 'Starting and running a story',
                desc: 'Part 2: introduction, transitions, wrap-up'
            },
            items: [
                { p: 'I\'d like to talk about…', ru: 'Я хотел бы рассказать о…', ex: '*I\'d like to talk about* my grandmother.' },
                { p: 'I\'m going to tell you about…', ru: 'Я расскажу о…', ex: '*I\'m going to tell you about* a trip I took last summer.' },
                { p: 'The person I\'d like to describe is…', ru: 'Человек, которого я хочу описать, — …', ex: '*The person I\'d like to describe is* my first English teacher.' },
                { p: 'This happened…', ru: 'Это случилось…', ex: '*This happened* about three years ago.' },
                { p: 'It all started when…', ru: 'Всё началось, когда…', ex: '*It all started when* a friend lent me a camera.' },
                { p: 'Let me start by saying…', ru: 'Начну с того, что…', ex: '*Let me start by saying* that I\'m not usually very brave.' },
                { p: 'As for…,', ru: 'Что касается…,', ex: '*As for* why I chose it, it was mainly the price.' },
                { p: 'Moving on to…,', ru: 'Переходя к…,', ex: '*Moving on to* how I felt, I was really nervous.' },
                { p: 'The reason I\'ve chosen this is…', ru: 'Я выбрал это, потому что…', ex: '*The reason I\'ve chosen this is* that it changed my life.' },
                { p: 'To cut a long story short,…', ru: 'Короче говоря,…', ex: '*To cut a long story short*, we missed the last train.', b: 7 },
                { p: 'Looking back,…', ru: 'Оглядываясь назад,…', ex: '*Looking back*, it was one of the best decisions I\'ve ever made.' },
                { p: 'All in all,…', ru: 'В общем и целом,…', ex: '*All in all*, it was an unforgettable experience.' }
            ]
        },
        {
            id: 'sp_describe', icon: '🖼', title: 'Описать человека, место, вещь', desc: 'Part 2: внешность, характер, обстановка',
            en: {
                title: 'Describing a person, place or thing',
                desc: 'Part 2: appearance, character, setting'
            },
            items: [
                { p: 'He\'s the kind of person who…', ru: 'Он из тех людей, которые…', ex: '*He\'s the kind of person who* always makes time for others.' },
                { p: 'a great sense of humour', ru: 'отличное чувство юмора', ex: 'She\'s got *a great sense of humour*.' },
                { p: 'easy-going', ru: 'спокойный, лёгкий в общении', ex: 'My brother is very *easy-going*.' },
                { p: 'down-to-earth', ru: 'простой, без звёздной болезни', ex: 'Despite being famous, she\'s really *down-to-earth*.', b: 7 },
                { p: 'I really look up to…', ru: 'Я восхищаюсь…, беру пример с…', ex: '*I really look up to* my father.' },
                { p: 'It\'s located in…', ru: 'Это находится в…', ex: '*It\'s located in* the north of the country.' },
                { p: '… is surrounded by…', ru: 'Вокруг … — …', ex: 'The village *is surrounded by* forests.' },
                { p: 'a bustling city', ru: 'оживлённый, шумный город', ex: 'Istanbul is *a bustling city* full of life.' },
                { p: 'off the beaten track', ru: 'вдали от туристических маршрутов', ex: 'We found a little café *off the beaten track*.', b: 7 },
                { p: 'It\'s made of…', ru: 'Это сделано из…', ex: '*It\'s made of* dark wood.' },
                { p: 'It means a lot to me because…', ru: 'Это много для меня значит, потому что…', ex: '*It means a lot to me because* it was a gift from my grandmother.' },
                { p: '… reminds me of…', ru: '… напоминает мне о…', ex: 'This song *reminds me of* my school days.' },
                { p: 'What struck me most was…', ru: 'Больше всего меня поразило…', ex: '*What struck me most was* how friendly everyone was.', b: 7 }
            ]
        },
        {
            id: 'sp_story', icon: '📖', title: 'Рассказ о событии', desc: 'Part 2: последовательность и чувства',
            en: {
                title: 'Telling a story about an event',
                desc: 'Part 2: sequence and feelings'
            },
            items: [
                { p: 'At first,…', ru: 'Сначала,…', ex: '*At first*, I didn\'t enjoy it at all.' },
                { p: 'After a while,…', ru: 'Через некоторое время,…', ex: '*After a while*, I started to feel more confident.' },
                { p: 'Eventually,…', ru: 'В конце концов,…', ex: '*Eventually*, we found the right road.' },
                { p: 'Just as…', ru: 'Как раз когда…', ex: '*Just as* we were leaving, it started to rain.' },
                { p: 'All of a sudden,…', ru: 'Вдруг,…', ex: '*All of a sudden*, the lights went out.' },
                { p: 'It turned out that…', ru: 'Оказалось, что…', ex: '*It turned out that* the museum was closed.' },
                { p: 'I was over the moon.', ru: 'Я был на седьмом небе.', ex: 'When I passed the exam, *I was over the moon*.', b: 7 },
                { p: 'I had butterflies in my stomach.', ru: 'У меня всё внутри трепетало от волнения.', ex: 'Before the interview, *I had butterflies in my stomach*.', b: 7 },
                { p: '… was a real eye-opener.', ru: '… открыло мне глаза.', ex: 'Living abroad *was a real eye-opener*.', b: 7 },
                { p: 'I\'ll never forget…', ru: 'Я никогда не забуду…', ex: '*I\'ll never forget* the view from the top.' },
                { p: 'By the time…,', ru: 'К тому времени, как…,', ex: '*By the time* we arrived, the concert had already started.', n: 'В рассказе о прошлом во второй части обычно Past Perfect: had already started.', en: { n: 'In a story about the past, the second part usually takes the Past Perfect: had already started.' } },
                { p: 'one of the best … I\'ve ever…', ru: 'одно из лучших … в моей жизни', ex: 'It was *one of the best* trips I\'ve ever had.' }
            ]
        },
        {
            id: 'sp_opinion', icon: '💬', title: 'Мнение и согласие', desc: 'Part 3: высказаться и отреагировать',
            en: {
                title: 'Opinion and agreement',
                desc: 'Part 3: give your view and respond'
            },
            items: [
                { p: 'I\'d say that…', ru: 'Я бы сказал, что…', ex: '*I\'d say that* most people prefer to shop online now.' },
                { p: 'As far as I\'m concerned,…', ru: 'Что касается меня,…', ex: '*As far as I\'m concerned*, money isn\'t everything.', b: 7 },
                { p: 'If you ask me,…', ru: 'Если хотите знать моё мнение,…', ex: '*If you ask me*, children have too much homework.' },
                { p: 'I\'m all for…', ru: 'Я целиком за…', ex: '*I\'m all for* free public transport.' },
                { p: 'I couldn\'t agree more.', ru: 'Полностью согласен.', ex: '*I couldn\'t agree more* with that idea.', b: 7 },
                { p: 'I see what you mean, but…', ru: 'Понимаю, о чём вы, но…', ex: '*I see what you mean*, but I\'m not sure it would work.' },
                { p: 'I agree up to a point.', ru: 'Согласен до определённой степени.', ex: '*I agree up to a point*, but there are exceptions.', b: 7 },
                { p: 'Having said that,…', ru: 'Но при этом,…', ex: '*Having said that*, there are some benefits too.', b: 7 },
                { p: 'On the whole,…', ru: 'В целом,…', ex: '*On the whole*, people are more health-conscious these days.' },
                { p: 'It\'s hard to generalise, but…', ru: 'Трудно обобщать, но…', ex: '*It\'s hard to generalise*, but young people tend to be more open-minded.' },
                { p: 'I\'m not entirely convinced that…', ru: 'Я не совсем убеждён, что…', ex: '*I\'m not entirely convinced that* it\'s a good idea.', b: 7 },
                { p: 'There\'s no doubt that…', ru: 'Нет сомнений, что…', ex: '*There\'s no doubt that* technology has changed education.' },
                { p: 'I\'m not sure I agree.', ru: 'Не уверен, что согласен.', ex: '*I\'m not sure I agree* with that.' }
            ]
        },
        {
            id: 'sp_speculate', icon: '🔮', title: 'Предположения и будущее', desc: 'Part 3: что будет дальше',
            en: {
                title: 'Speculating and the future',
                desc: 'Part 3: what comes next'
            },
            items: [
                { p: 'I imagine that…', ru: 'Думаю, / Представляю, что…', ex: '*I imagine that* most cars will be electric in twenty years.' },
                { p: '… are likely to…', ru: '… скорее всего, будут…', ex: 'People *are likely to* work fewer hours in the future.' },
                { p: 'I wouldn\'t be surprised if…', ru: 'Я бы не удивился, если бы…', ex: '*I wouldn\'t be surprised if* paper books disappeared completely.', b: 7 },
                { p: 'There\'s a good chance that…', ru: 'Велика вероятность, что…', ex: '*There\'s a good chance that* prices will keep rising.' },
                { p: 'Chances are…', ru: 'Скорее всего,…', ex: '*Chances are* we\'ll all have robots at home one day.', b: 7 },
                { p: 'In the near future,…', ru: 'В ближайшем будущем,…', ex: '*In the near future*, more people will work remotely.' },
                { p: 'It\'s hard to predict, but…', ru: 'Трудно предсказать, но…', ex: '*It\'s hard to predict*, but I think cities will get greener.' },
                { p: 'Perhaps…', ru: 'Возможно,…', ex: '*Perhaps* people will start valuing face-to-face contact more.' },
                { p: 'I suspect that…', ru: 'Подозреваю, что…', ex: '*I suspect that* the trend will continue.', b: 7 },
                { p: 'It may well be that…', ru: 'Вполне может быть, что…', ex: '*It may well be that* schools will look completely different.', b: 7 },
                { p: 'In the long term,…', ru: 'В долгосрочной перспективе,…', ex: '*In the long term*, this could cause serious problems.' },
                { p: '… is bound to…', ru: '… непременно…', ex: 'Technology *is bound to* change the way we learn.', b: 7 }
            ]
        },
        {
            id: 'sp_compare', icon: '⚖️', title: 'Сравнить и обобщить', desc: 'Part 3: прошлое и настоящее, разные люди',
            en: {
                title: 'Comparing and generalising',
                desc: 'Part 3: past and present, different people'
            },
            items: [
                { p: 'Compared to…,', ru: 'По сравнению с…,', ex: '*Compared to* my parents\' generation, we travel much more.' },
                { p: '…, whereas in the past…', ru: '…, тогда как раньше…', ex: 'People shop online, *whereas in the past* they went to markets.' },
                { p: 'These days, people tend to…', ru: 'Сейчас люди склонны…', ex: '*These days, people tend to* eat out more often.' },
                { p: 'Back in the day,…', ru: 'В былые времена,…', ex: '*Back in the day*, nobody had a mobile phone.', n: 'Разговорное: в Speaking отлично, в эссе не годится.', en: { n: 'Informal: great in Speaking, not suitable for an essay.' } },
                { p: 'not as … as it used to be', ru: 'не такой…, как раньше', ex: 'The town is *not as quiet as it used to be*.' },
                { p: 'Generally speaking,…', ru: 'Вообще говоря,…', ex: '*Generally speaking*, older people are more careful with money.' },
                { p: 'far more', ru: 'гораздо больше', ex: 'Children today spend *far more* time indoors.' },
                { p: 'Unlike…,', ru: 'В отличие от…,', ex: '*Unlike* my sister, I hate getting up early.' },
                { p: 'It\'s much the same as…', ru: 'Это почти так же, как…', ex: '*It\'s much the same as* in most European countries.' },
                { p: 'There\'s been a big shift towards…', ru: 'Произошёл большой сдвиг в сторону…', ex: '*There\'s been a big shift towards* healthy eating.', b: 7 },
                { p: 'The older generation…', ru: 'Старшее поколение…', ex: '*The older generation* often prefers paying in cash.' },
                { p: 'Young people in particular…', ru: 'Особенно молодёжь…', ex: '*Young people in particular* rely on social media for news.' }
            ]
        },
        {
            id: 'sp_idioms', icon: '🎭', title: 'Идиомы для разговора', desc: 'Только для Speaking, и в меру',
            en: {
                title: 'Idioms for conversation',
                desc: 'Only for Speaking, and in moderation',
                note: 'One or two natural idioms in the test are a plus for Lexical Resource. Ten in a row or out of place are a minus: it sounds memorised. Do not use idioms in essays.'
            },
            note: 'Одна-две естественные идиомы за экзамен — плюс к Lexical Resource. Десять подряд или не к месту — минус: звучит заученно. В эссе идиомы не используй.',
            items: [
                { p: 'a piece of cake', ru: 'проще простого', ex: 'The test was *a piece of cake*.' },
                { p: 'once in a blue moon', ru: 'крайне редко', ex: 'I eat fast food *once in a blue moon*.' },
                { p: 'hit the books', ru: 'засесть за учёбу', ex: 'I need to *hit the books* before my exams.' },
                { p: 'a breath of fresh air', ru: 'глоток свежего воздуха', ex: 'Her ideas were *a breath of fresh air*.' },
                { p: 'cost an arm and a leg', ru: 'стоить целое состояние', ex: 'Flats in the centre *cost an arm and a leg*.' },
                { p: 'be on the go', ru: 'быть всё время в делах', ex: 'I\'m *on the go* from morning till night.' },
                { p: 'call it a day', ru: 'закончить на сегодня', ex: 'After ten hours, we decided to *call it a day*.' },
                { p: 'get on like a house on fire', ru: 'сразу найти общий язык', ex: 'My new flatmate and I *get on like a house on fire*.', b: 7 },
                { p: 'learn the ropes', ru: 'освоиться, разобраться, что к чему', ex: 'It took me a month to *learn the ropes* at my new job.' },
                { p: 'go the extra mile', ru: 'сделать больше, чем требуется', ex: 'Good teachers *go the extra mile* for their students.', b: 7 },
                { p: 'be up to my ears in', ru: 'быть по уши в', ex: 'I\'m *up to my ears in* work this week.' },
                { p: 'every cloud has a silver lining', ru: 'нет худа без добра', ex: 'I lost my job, but *every cloud has a silver lining*.', b: 7 },
                { p: 'it\'s not rocket science', ru: 'это не высшая математика', ex: 'Cooking pasta *isn\'t rocket science*.' },
                { p: 'a night owl', ru: 'сова (о человеке)', ex: 'I\'m *a night owl*: I work best after midnight.' },
                { p: 'an early bird', ru: 'жаворонок', ex: 'My dad is *an early bird*, he\'s up at five.' },
                { p: 'have a sweet tooth', ru: 'быть сладкоежкой', ex: 'I *have a sweet tooth*, so I can\'t resist chocolate.' },
                { p: 'be under the weather', ru: 'неважно себя чувствовать', ex: 'I\'m feeling a bit *under the weather* today.' },
                { p: 'make ends meet', ru: 'сводить концы с концами', ex: 'Many students work part-time to *make ends meet*.' },
                { p: 'take … with a pinch of salt', ru: 'относиться скептически', ex: 'You should take online reviews *with a pinch of salt*.', b: 7 },
                { p: 'at the drop of a hat', ru: 'не раздумывая, тут же', ex: 'I\'d move to Spain *at the drop of a hat*.', b: 7 }
            ]
        },
        {
            id: 'sp_phrasal', icon: '🧩', title: 'Фразовые глаголы', desc: 'Звучат естественнее книжных синонимов',
            en: {
                title: 'Phrasal verbs',
                desc: 'They sound more natural than bookish synonyms',
                note: 'In conversation, phrasal verbs sound more natural: “I get on with my colleagues” is more natural than “I have a good relationship with my colleagues”.'
            },
            note: 'В разговоре фразовые глаголы звучат живее: «I get on with my colleagues» естественнее, чем «I have a good relationship with my colleagues».',
            items: [
                { p: 'get on with', ru: 'ладить с', ex: 'I *get on with* my colleagues really well.' },
                { p: 'take up', ru: 'начать заниматься (хобби, спортом)', ex: 'I *took up* running last year.' },
                { p: 'give up', ru: 'бросить, отказаться', ex: 'I *gave up* sugar for a month.' },
                { p: 'look forward to', ru: 'ждать с нетерпением', ex: 'I\'m *looking forward to* the summer holidays.' },
                { p: 'catch up with', ru: 'увидеться и поболтать после перерыва', ex: 'I try to *catch up with* old friends at least once a month.' },
                { p: 'grow up', ru: 'вырасти, пройти детство', ex: 'I *grew up* in a small village.' },
                { p: 'hang out', ru: 'проводить время, тусоваться', ex: 'We usually *hang out* at a café near the university.' },
                { p: 'come across', ru: 'случайно наткнуться', ex: 'I *came across* this book by chance.' },
                { p: 'put off', ru: 'откладывать', ex: 'I tend to *put off* boring tasks.' },
                { p: 'carry on', ru: 'продолжать', ex: 'Despite the rain, we *carried on* walking.' },
                { p: 'end up', ru: 'в итоге оказаться', ex: 'We got lost and *ended up* in a tiny village.' },
                { p: 'pick up', ru: 'нахвататься (языка, навыка)', ex: 'I *picked up* some Spanish while travelling.' },
                { p: 'run out of', ru: 'закончиться (о запасах)', ex: 'We *ran out of* time.' },
                { p: 'cut down on', ru: 'сократить потребление', ex: 'I\'m trying to *cut down on* coffee.' },
                { p: 'set off', ru: 'отправиться в путь', ex: 'We *set off* early in the morning.' },
                { p: 'look after', ru: 'присматривать, заботиться', ex: 'I *look after* my younger brother after school.' }
            ]
        }
    ],

    // ---------- Простое → живое ----------
    upgrades: [
        { s: 'very good', b: 'brilliant', ru: 'отличный, блестящий', ex: 'The food there is *X*.' },
        { s: 'very bad', b: 'awful', ru: 'ужасный', ex: 'The weather was *X* all week.' },
        { s: 'very tired', b: 'exhausted', ru: 'вымотанный', ex: 'After work I\'m usually *X*.' },
        { s: 'very interesting', b: 'fascinating', ru: 'захватывающий', ex: 'I found the museum *X*.' },
        { s: 'very big', b: 'huge', ru: 'огромный', ex: 'They live in a *X* house.' },
        { s: 'very small', b: 'tiny', ru: 'крошечный', ex: 'My flat is *X*.' },
        { s: 'very happy', b: 'delighted', ru: 'очень рад', ex: 'I was *X* with the result.' },
        { s: 'very beautiful', b: 'stunning', ru: 'потрясающе красивый', ex: 'The view from the top is *X*.' },
        { s: 'very hungry', b: 'starving', ru: 'умираю с голоду', ex: 'By lunchtime I\'m usually *X*.' },
        { s: 'very angry', b: 'furious', ru: 'в ярости', ex: 'My parents were *X* when I came home late.' },
        { s: 'very cold', b: 'freezing', ru: 'ледяной, очень холодно', ex: 'It\'s *X* outside today.' },
        { s: 'very hot', b: 'boiling', ru: 'очень жарко, пекло', ex: 'It was *X* in the summer.' },
        { s: 'very surprised', b: 'amazed', ru: 'поражён', ex: 'I was *X* by how cheap it was.' },
        { s: 'very scared', b: 'terrified', ru: 'в ужасе', ex: 'I\'m *X* of spiders.' },
        { s: 'very funny', b: 'hilarious', ru: 'уморительный', ex: 'The film was *X*.' },
        { s: 'very clean', b: 'spotless', ru: 'безупречно чистый', ex: 'The hotel room was *X*.' },
        { s: 'very important', b: 'essential', ru: 'необходимый', ex: 'A good night\'s sleep is *X*.' },
        { s: 'very busy', b: 'snowed under', ru: 'завален делами', ex: 'I\'m *X* at work this month.' },
        { s: 'like', b: 'enjoy', ru: 'получать удовольствие', ex: 'I really *X* spending time outdoors.' },
        { s: 'meet', b: 'catch up with', ru: 'встретиться и поболтать', ex: 'At weekends I *X* my old school friends.' },
        { s: 'start', b: 'take up', ru: 'начать заниматься', ex: 'I\'d like to *X* yoga.' },
        { s: 'stop', b: 'give up', ru: 'бросить', ex: 'I\'m trying to *X* fast food.' },
        { s: 'many', b: 'loads of', ru: 'куча, полно', ex: 'There are *X* cafés in my area.' },
        { s: 'boring', b: 'dull', ru: 'скучный, унылый', ex: 'The lecture was a bit *X*.' },
        { s: 'nice', b: 'lovely', ru: 'чудесный', ex: 'We had a *X* time.' },
        { s: 'think', b: 'reckon', ru: 'считать, полагать (разг.)', ex: 'I *X* it\'ll rain later.' },
        { s: 'expensive', b: 'pricey', ru: 'дороговатый (разг.)', ex: 'Restaurants in the centre are a bit *X*.' },
        { s: 'cheap', b: 'good value', ru: 'выгодный, стоит своих денег', ex: 'The lunch menu is really *X*.' },
        { s: 'crowded', b: 'packed', ru: 'набитый битком', ex: 'The metro is *X* in the mornings.' },
        { s: 'quiet', b: 'peaceful', ru: 'спокойный, умиротворённый', ex: 'My village is very *X*.' }
    ],

    // ---------- Ошибки ----------
    avoid: [
        { g: 'style', bad: 'Yes, I do.', good: 'Yes, I do. I usually go there twice a week, mainly because it\'s close to my office.', why: 'Ответ из пары слов не даёт экзаменатору услышать твой английский.', en: { why: 'A two-word answer does not let the examiner hear your English.' } },
        { g: 'style', bad: 'Ehh… mmm… ehh… in the evening.', good: 'Let me think… probably in the evening.', why: 'Долгое «эээ» снижает балл за беглость. Заполняй паузу короткой фразой.', en: { why: 'A long “erm” lowers the fluency score. Fill the pause with a short phrase.' } },
        { g: 'style', bad: 'My hobby is reading. Reading is my favourite hobby. I read books.', good: 'I\'m a big reader: I usually get through a novel a week.', why: 'Повтор одного и того же слова показывает бедный словарь. Перефразируй.', en: { why: 'Repeating the same word shows a poor vocabulary. Paraphrase.' } },
        { g: 'style', bad: 'Furthermore, I would like to state that my hometown is beautiful.', good: 'And on top of that, my hometown is really beautiful.', why: 'Письменные связки (Furthermore, In conclusion) в разговоре звучат неестественно.', en: { why: 'Written linkers (Furthermore, In conclusion) sound unnatural in conversation.' } },
        { g: 'style', bad: 'It\'s raining cats and dogs, but it\'s a piece of cake once in a blue moon!', good: 'It rains a lot here, though in summer it\'s usually lovely.', why: 'Идиомы ради идиом звучат заученно. Одна к месту лучше пяти подряд.', en: { why: 'Idioms for the sake of idioms sound memorised. One that fits is better than five in a row.' } },
        { g: 'style', bad: 'I don\'t know.', good: 'I\'m not sure, to be honest, but I\'d guess it\'s because of the price.', why: 'Даже без готового мнения можно порассуждать: оценивают язык, а не знания.', en: { why: 'Even without a ready opinion you can reason aloud: your language is assessed, not your knowledge.' } },
        { g: 'style', bad: 'How to say… in English?', good: 'It\'s a kind of… a tool for cutting wood.', why: 'Не спрашивай слово у экзаменатора и не переходи на русский: опиши его.', en: { why: 'Do not ask the examiner for a word or switch to Russian: describe it.' } },
        { g: 'style', bad: 'Sorry, my English is very bad.', good: 'Sorry, let me say that again.', why: 'Не извиняйся за уровень: если сбился, просто перефразируй и продолжай.', en: { why: 'Do not apologise for your level: if you get lost, just rephrase and carry on.' } },
        { g: 'error', bad: 'I am agree with you.', good: 'I agree with you.', why: 'agree — глагол, am не нужен.', en: { why: 'agree is a verb, so am is not needed (from «я согласен»).' } },
        { g: 'error', bad: 'I very like music.', good: 'I really like music.', why: 'very не ставят перед глаголом: really like или like … very much.', en: { why: 'very does not go before a verb: really like or like … very much («очень нравится»).' } },
        { g: 'error', bad: 'I was born and grow up in Kazan.', good: 'I was born and grew up in Kazan.', why: 'Оба глагола в прошедшем времени.', en: { why: 'Both verbs are in the past tense.' } },
        { g: 'error', bad: 'I live here since 2015.', good: 'I\'ve lived here since 2015.', why: 'С since и for, если действие продолжается до сих пор, нужен Present Perfect.', en: { why: 'With since and for, if the action continues until now, use the Present Perfect («живу с 2015 года»).' } },
        { g: 'error', bad: 'I like to listen music.', good: 'I like listening to music.', why: 'listen to: без to нельзя.', en: { why: 'listen to: the to cannot be dropped.' } },
        { g: 'error', bad: 'My family is consist of four people.', good: 'My family consists of four people.', why: 'consist of — обычный глагол, is не нужен.', en: { why: 'consist of is an ordinary verb, so is is not needed.' } },
        { g: 'error', bad: 'I am interesting in history.', good: 'I am interested in history.', why: 'interested — тот, кому интересно; interesting — то, что интересно.', en: { why: 'interested describes the person who is interested; interesting describes the thing that is interesting.' } },
        { g: 'error', bad: 'I go to home after work.', good: 'I go home after work.', why: 'go home без to.', en: { why: 'go home without to.' } },
        { g: 'error', bad: 'Last summer I have been to Spain.', good: 'Last summer I went to Spain.', why: 'С точным временем в прошлом (last summer, in 2020) — Past Simple.', en: { why: 'With an exact time in the past (last summer, in 2020), use the Past Simple.' } },
        { g: 'error', bad: 'It was very funny trip.', good: 'It was a really fun trip.', why: 'funny — смешной, fun — весёлый, приятный. И нужен артикль a.', en: { why: 'funny means «смешной», fun means «весёлый, приятный». And the article a is needed.' } },
        { g: 'error', bad: 'I want that my children learn English.', good: 'I want my children to learn English.', why: 'want somebody to do something.', en: { why: 'want somebody to do something (not «хочу, чтобы» translated word for word).' } },
        { g: 'error', bad: 'He explained me the rules.', good: 'He explained the rules to me.', why: 'explain something to somebody.', en: { why: 'explain something to somebody.' } },
        { g: 'error', bad: 'I can\'t wait the holidays.', good: 'I can\'t wait for the holidays.', why: 'wait for: без for нельзя.', en: { why: 'wait for: the for cannot be dropped.' } },
        { g: 'error', bad: 'There is many cafés in my street.', good: 'There are many cafés in my street.', why: 'Со множественным числом — there are.', en: { why: 'With a plural noun: there are.' } }
    ],

    // ---------- Лексика Part 1 ----------
    topics: [
        { id: 'hometown', icon: '🏘', title: 'Родной город', en: { title: 'Hometown' }, items: [
            ['a bustling city', 'оживлённый город'], ['a sleepy town', 'тихий, сонный городок'], ['on the outskirts', 'на окраине'],
            ['the city centre', 'центр города'], ['a close-knit community', 'сплочённое сообщество'], ['within walking distance', 'в пешей доступности'],
            ['a tourist hotspot', 'популярное у туристов место'], ['the nightlife', 'ночная жизнь'], ['historic buildings', 'исторические здания'],
            ['to have a lot of character', 'иметь свой характер, атмосферу'], ['rush hour', 'час пик'], ['to move away', 'уехать, переехать']
        ] },
        { id: 'home', icon: '🏠', title: 'Дом и жильё', en: { title: 'Home and housing' }, items: [
            ['a cosy flat', 'уютная квартира'], ['a spacious living room', 'просторная гостиная'], ['a block of flats', 'многоквартирный дом'],
            ['a detached house', 'отдельный дом'], ['to rent a flat', 'снимать квартиру'], ['to share a flat with', 'жить в одной квартире с'],
            ['a quiet neighbourhood', 'тихий район'], ['to do up a flat', 'сделать ремонт в квартире'], ['a balcony with a view', 'балкон с видом'],
            ['to feel at home', 'чувствовать себя как дома'], ['to do the housework', 'заниматься домашними делами'], ['my own space', 'своё личное пространство']
        ] },
        { id: 'workstudy', icon: '🎒', title: 'Работа и учёба', en: { title: 'Work and studies' }, items: [
            ['to be in my final year', 'учиться на последнем курсе'], ['to major in', 'специализироваться (в вузе) на'], ['a part-time job', 'работа на неполный день'],
            ['a nine-to-five job', 'работа с девяти до пяти'], ['to meet deadlines', 'укладываться в сроки'], ['a heavy workload', 'большая нагрузка'],
            ['to be self-employed', 'работать на себя'], ['to get promoted', 'получить повышение'], ['a degree in', 'диплом, степень по'],
            ['a gap year', 'год перерыва перед вузом'], ['to work shifts', 'работать посменно'], ['to work from home', 'работать из дома']
        ] },
        { id: 'hobbies', icon: '🎨', title: 'Хобби и свободное время', en: { title: 'Hobbies and free time' }, items: [
            ['to unwind', 'расслабиться, отдохнуть'], ['to kill time', 'убить время'], ['a keen photographer', 'увлечённый фотограф'],
            ['to take up a hobby', 'завести хобби'], ['in my spare time', 'в свободное время'], ['to recharge my batteries', 'набраться сил'],
            ['a couch potato', 'лежебока, домосед'], ['to binge-watch', 'смотреть сериал запоем'], ['board games', 'настольные игры'],
            ['to go for a stroll', 'прогуляться'], ['outdoor activities', 'занятия на свежем воздухе'], ['to be glued to the screen', 'не отрываться от экрана']
        ] },
        { id: 'food', icon: '🍝', title: 'Еда', en: { title: 'Food' }, items: [
            ['a home-cooked meal', 'домашняя еда'], ['to eat out', 'есть вне дома'], ['a takeaway', 'еда навынос'],
            ['spicy food', 'острая еда'], ['a quick snack', 'быстрый перекус'], ['to grab a bite', 'перекусить на скорую руку'],
            ['local cuisine', 'местная кухня'], ['to skip breakfast', 'пропускать завтрак'], ['mouth-watering', 'аппетитный, слюнки текут'],
            ['a vegetarian', 'вегетарианец'], ['a balanced diet', 'сбалансированное питание'], ['to follow a recipe', 'готовить по рецепту']
        ] },
        { id: 'travel', icon: '✈️', title: 'Путешествия', en: { title: 'Travel' }, items: [
            ['a package holiday', 'путёвка «всё включено»'], ['to go sightseeing', 'осматривать достопримечательности'], ['a breathtaking view', 'захватывающий вид'],
            ['jet lag', 'смена часовых поясов, джетлаг'], ['a budget airline', 'бюджетная авиакомпания'], ['to travel light', 'путешествовать налегке'],
            ['a weekend getaway', 'поездка на выходные'], ['to get away from it all', 'сбежать от всего'], ['a long-haul flight', 'дальний перелёт'],
            ['to soak up the atmosphere', 'проникнуться атмосферой'], ['a must-see', 'то, что обязательно стоит увидеть'], ['to book in advance', 'бронировать заранее']
        ] },
        { id: 'weather', icon: '☀️', title: 'Погода и времена года', en: { title: 'Weather and seasons' }, items: [
            ['mild winters', 'мягкие зимы'], ['scorching hot', 'палящий зной'], ['chilly', 'прохладный, зябкий'],
            ['a heatwave', 'волна жары'], ['pouring rain', 'проливной дождь'], ['to get soaked', 'промокнуть насквозь'],
            ['humid', 'влажный'], ['a clear sky', 'ясное небо'], ['freezing cold', 'жуткий холод'],
            ['the change of seasons', 'смена времён года'], ['unpredictable weather', 'непредсказуемая погода'], ['to stay indoors', 'сидеть дома, в помещении']
        ] },
        { id: 'people', icon: '👪', title: 'Семья и друзья', en: { title: 'Family and friends' }, items: [
            ['an only child', 'единственный ребёнок'], ['siblings', 'братья и сёстры'], ['a close friend', 'близкий друг'],
            ['to get on well with', 'хорошо ладить с'], ['to take after', 'быть похожим на (родственника)'], ['my extended family', 'дальние родственники'],
            ['a family gathering', 'семейное застолье'], ['to keep in touch with', 'поддерживать связь с'], ['to fall out with', 'поссориться с'],
            ['to be there for someone', 'поддерживать кого-то'], ['to have a lot in common', 'иметь много общего'], ['a role model', 'пример для подражания']
        ] },
        { id: 'tech', icon: '📱', title: 'Телефон и интернет', en: { title: 'Phone and the internet' }, items: [
            ['to scroll through', 'листать (ленту)'], ['notifications', 'уведомления'], ['to go online', 'выходить в интернет'],
            ['to text someone', 'написать кому-то сообщение'], ['to video call', 'созваниваться по видео'], ['a screen break', 'перерыв от экрана'],
            ['to download an app', 'скачать приложение'], ['to stay up to date', 'быть в курсе'], ['tech-savvy', 'хорошо разбирающийся в технике'],
            ['a digital detox', 'цифровой детокс'], ['to be addicted to my phone', 'зависеть от телефона'], ['to post photos', 'выкладывать фото']
        ] },
        { id: 'shopping', icon: '🛍', title: 'Покупки и одежда', en: { title: 'Shopping and clothes' }, items: [
            ['to go window shopping', 'смотреть витрины, ничего не покупая'], ['a bargain', 'выгодная покупка'], ['to shop around', 'сравнивать цены в разных магазинах'],
            ['a shopping spree', 'шопинг без удержу'], ['casual clothes', 'повседневная одежда'], ['to try on', 'примерять'],
            ['to be in fashion', 'быть в моде'], ['high street shops', 'магазины массового рынка'], ['impulse buying', 'спонтанные покупки'],
            ['to splash out on', 'потратиться на'], ['second-hand clothes', 'одежда из секонд-хенда'], ['designer labels', 'дизайнерские бренды']
        ] }
    ]
};
