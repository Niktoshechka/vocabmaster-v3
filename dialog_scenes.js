// dialog_scenes.js — сцены для режима «Диалоги» (VocabMaster). Новые сцены добавляются сюда, код менять не нужно.
//
// Формат сцены:
// { id, level: 'A1'..'C2', title, emoji, npc: id персонажа из dialog_chars.js (mia, max, rosa, leo, sofia, kristofer, karl, zara, robert, oliver); вы всегда играете за Бо,
//   words: ['ключевые', 'слова'],
//   turns: [ {
//       npc: { text, ru, emotion },                       // реплика собеседника
//       options: [ { text, ru, q: 'good' | 'ok' | 'rude', // тон: тёплый / сдержанный / прямой (не «правильный/неправильный»)
//                    react: { text, ru, emotion },         // реакция собеседника
//                    why: 'пояснение по-русски' } ]        // 3 варианта: good, ok, rude; q:'rude' переопределяется в dialog_tones.js
//   } ] }
// Эмоции: neutral, happy, surprised, sad, angry, embarrassed.
window.DIALOG_SCENES = [
    {
        id: 'cafe_tea', level: 'A1', title: 'В кафе', emoji: '☕', npc: 'mia',
        words: ['tea', 'milk', 'sugar', 'please', 'thank you'],
        turns: [
            {
                npc: { text: 'Hello! Welcome to the café. What would you like?', ru: 'Здравствуйте! Добро пожаловать в кафе. Что желаете?', emotion: 'happy' },
                options: [
                    { text: 'Hello! I would like a cup of tea, please.', ru: 'Здравствуйте! Я хотел бы чашку чая, пожалуйста.', q: 'good',
                      react: { text: 'Of course! One tea. Anything else?', ru: 'Конечно! Один чай. Что-нибудь ещё?', emotion: 'happy' },
                      why: 'Вежливо: приветствие, would like и please.' },
                    { text: 'Tea.', ru: 'Чай.', q: 'ok',
                      react: { text: 'Okay... one tea.', ru: 'Хорошо... один чай.', emotion: 'neutral' },
                      why: 'Понятно, но сухо. Добавьте «I would like…» и please.' },
                    { text: 'Give me tea. Fast!', ru: 'Дай мне чай. Быстро!', q: 'rude',
                      react: { text: 'Excuse me? Please be polite!', ru: 'Простите? Будьте вежливы, пожалуйста!', emotion: 'angry' },
                      why: 'Приказ и «fast» звучат грубо. Лучше «Could I have…, please?».' }
                ]
            },
            {
                npc: { text: 'Would you like some sugar or milk with your tea?', ru: 'Вам сахар или молоко к чаю?', emotion: 'neutral' },
                options: [
                    { text: 'Milk, please. No sugar, thank you.', ru: 'Молоко, пожалуйста. Без сахара, спасибо.', q: 'good',
                      react: { text: 'Great choice! I will bring it now.', ru: 'Отличный выбор! Сейчас принесу.', emotion: 'happy' },
                      why: 'Чёткий ответ на оба вопроса и вежливость.' },
                    { text: 'Yes.', ru: 'Да.', q: 'ok',
                      react: { text: 'Yes... sugar or milk?', ru: 'Да... сахар или молоко?', emotion: 'surprised' },
                      why: 'На вопрос «или» нельзя отвечать «yes»: назовите, что именно.' },
                    { text: 'Why do you ask? Just bring the tea.', ru: 'Зачем вы спрашиваете? Просто принесите чай.', q: 'rude',
                      react: { text: 'Oh... sorry. I was only trying to help.', ru: 'Ох... простите. Я только хотела помочь.', emotion: 'sad' },
                      why: 'Официантка просто уточняет заказ, резкий тон обижает.' }
                ]
            },
            {
                npc: { text: 'Here is your tea. That is three dollars, please.', ru: 'Вот ваш чай. С вас три доллара.', emotion: 'happy' },
                options: [
                    { text: 'Here you are. Thank you very much!', ru: 'Вот, пожалуйста. Большое спасибо!', q: 'good',
                      react: { text: 'Thank you! Enjoy your tea.', ru: 'Спасибо! Приятного чаепития.', emotion: 'happy' },
                      why: '«Here you are» говорят, когда что-то подают или отдают.' },
                    { text: 'Okay.', ru: 'Ладно.', q: 'ok',
                      react: { text: 'Thanks. Here is your change.', ru: 'Спасибо. Вот ваша сдача.', emotion: 'neutral' },
                      why: 'Не грубо, но можно теплее: «Thank you».' },
                    { text: 'Three dollars for tea? That is crazy!', ru: 'Три доллара за чай? Это безумие!', q: 'rude',
                      react: { text: 'Well... that is our price, sir.', ru: 'Ну... у нас такая цена.', emotion: 'angry' },
                      why: 'Спорить о цене после заказа невежливо.' }
                ]
            },
            {
                npc: { text: 'Thank you! Have a nice day!', ru: 'Спасибо! Хорошего дня!', emotion: 'happy' },
                options: [
                    { text: 'You too! Goodbye!', ru: 'И вам! До свидания!', q: 'good',
                      react: { text: 'Goodbye! Come again soon!', ru: 'До свидания! Приходите ещё!', emotion: 'happy' },
                      why: '«You too» — стандартный ответ на пожелание.' },
                    { text: 'Bye.', ru: 'Пока.', q: 'ok',
                      react: { text: 'Bye...', ru: 'Пока...', emotion: 'neutral' },
                      why: 'Коротко и нейтрально.' },
                    { text: 'Whatever.', ru: 'Как хочешь.', q: 'rude',
                      react: { text: 'Oh... okay.', ru: 'А... ладно.', emotion: 'sad' },
                      why: '«Whatever» звучит пренебрежительно.' }
                ]
            }
        ]
    },
    {
        id: 'tourist_help', level: 'A2', title: 'Турист ищет вокзал', emoji: '🗺️', npc: 'rosa',
        words: ['straight', 'turn left', 'on foot', 'kind', 'trip'],
        turns: [
            {
                npc: { text: 'Excuse me, could you help me? I am looking for the train station.', ru: 'Извините, не поможете? Я ищу вокзал.', emotion: 'embarrassed' },
                options: [
                    { text: 'Sure! Go straight and turn left at the bank.', ru: 'Конечно! Идите прямо и поверните налево у банка.', q: 'good',
                      react: { text: 'Oh, thank you! That is very clear.', ru: 'О, спасибо! Очень понятно.', emotion: 'happy' },
                      why: 'Согласие помочь и понятное направление.' },
                    { text: 'I do not know.', ru: 'Я не знаю.', q: 'ok',
                      react: { text: 'Oh... okay. I will ask someone else.', ru: 'А... ладно. Спрошу у кого-нибудь ещё.', emotion: 'sad' },
                      why: 'Честно, но суховато. Лучше «Sorry, I am not sure».' },
                    { text: 'Ask somebody else. I am busy.', ru: 'Спросите кого-нибудь другого. Я занят.', q: 'rude',
                      react: { text: 'Oh! Sorry to bother you!', ru: 'О! Простите, что побеспокоила!', emotion: 'angry' },
                      why: 'Резкий отказ без извинения.' }
                ]
            },
            {
                npc: { text: 'How far is it from here?', ru: 'Как далеко отсюда?', emotion: 'neutral' },
                options: [
                    { text: 'It is about ten minutes on foot.', ru: 'Около десяти минут пешком.', q: 'good',
                      react: { text: 'Great, I have enough time.', ru: 'Отлично, времени хватает.', emotion: 'happy' },
                      why: '«On foot» — пешком; ответ конкретный.' },
                    { text: 'Not far.', ru: 'Недалеко.', q: 'ok',
                      react: { text: 'Hmm... how many minutes?', ru: 'Хм... сколько минут?', emotion: 'surprised' },
                      why: 'Верно, но не отвечает на вопрос «насколько».' },
                    { text: 'Why do you ask me everything?', ru: 'Почему вы меня обо всём спрашиваете?', q: 'rude',
                      react: { text: 'I only have one more question...', ru: 'У меня остался только один вопрос...', emotion: 'sad' },
                      why: 'Раздражение без причины, турист просто просит о помощи.' }
                ]
            },
            {
                npc: { text: 'Thank you so much! You are very kind.', ru: 'Огромное спасибо! Вы очень добры.', emotion: 'happy' },
                options: [
                    { text: 'You are welcome! Have a safe trip.', ru: 'Не за что! Счастливого пути.', q: 'good',
                      react: { text: 'Thank you! Goodbye!', ru: 'Спасибо! До свидания!', emotion: 'happy' },
                      why: '«You are welcome» — ответ на благодарность.' },
                    { text: 'Okay.', ru: 'Ладно.', q: 'ok',
                      react: { text: 'Yes... well, goodbye.', ru: 'Да... ну, до свидания.', emotion: 'neutral' },
                      why: 'Нейтрально, лучше «No problem».' },
                    { text: 'Yes, I know. I am kind.', ru: 'Да, знаю. Я добрый.', q: 'rude',
                      react: { text: 'Oh... um... okay.', ru: 'О... э... ладно.', emotion: 'embarrassed' },
                      why: 'Хвастливый ответ на комплимент звучит неловко.' }
                ]
            }
        ]
    }
];
