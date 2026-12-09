// series_data.js — сериал (VocabMaster): сезоны из серий-диалогов с героями «Диалогов».
// Формат серии как у сцены в dialog_scenes.js (npc, level, words, turns), плюс:
//   intro: { ru, text } — что было/где мы (перед серией), outro: { ru, text } — чем закончилось (после).
// Первая серия сезона открыта сразу, каждая следующая стоит 🎫 1 билет (cards.js) и открывается после прошлой.
// Новый сезон: добавить объект в SERIES. Код менять не нужно.
window.SERIES = [
    {
        id: 's1', title: 'Тайна дома № 7', emoji: '🏚️', levels: 'A2–B1',
        desc: 'Бо переезжает в старый дом на тихой улице. По ночам с чердака доносится музыка, а у соседей странные истории о художнике, который исчез тридцать лет назад.',
        episodes: [
            {
                id: 'ser_s1_e1', npc: 'rosa', level: 'A2', title: 'Новый сосед', emoji: '🔑',
                words: ['neighbour', 'attic', 'key', 'strange', 'noise'],
                intro: { ru: 'Первый вечер в новой квартире. Коробки ещё не разобраны, а в дверь уже кто-то стучит.', text: 'Your first evening in the new flat. Someone is knocking at the door.' },
                outro: { ru: 'Роза уходит, а над потолком снова тихо играет мелодия. Откуда она, если на чердак никто не ходит уже много лет?', text: 'Rosa leaves. Above the ceiling, the quiet music starts again.' },
                turns: [
                    {
                        npc: { text: 'Good evening! I am Rosa, your neighbour from flat number two. Welcome to the building!', ru: 'Добрый вечер! Я Роза, ваша соседка из второй квартиры. Добро пожаловать в наш дом!', emotion: 'happy' },
                        options: [
                            { text: 'Good evening, Rosa! I am Bo. It is so nice to meet you.', ru: 'Добрый вечер, Роза! Я Бо. Очень приятно познакомиться.', q: 'good',
                              react: { text: 'What a polite young person! I brought you an apple pie.', ru: 'Какой вежливый молодой человек! Я принесла вам яблочный пирог.', emotion: 'happy' },
                              why: 'Приветствие, своё имя и «nice to meet you» — идеальное знакомство.' },
                            { text: 'Hi. I am Bo.', ru: 'Привет. Я Бо.', q: 'ok',
                              react: { text: 'Hello, Bo. Well... I brought you a pie.', ru: 'Здравствуйте, Бо. Ну... я принесла вам пирог.', emotion: 'neutral' },
                              why: 'Нормально, но коротко. Добавьте «Nice to meet you».' },
                            { text: 'Sorry, I am very busy. What do you want?', ru: 'Извините, я очень занят. Что вам нужно?', q: 'rude',
                              react: { text: 'Oh! I only wanted to say hello...', ru: 'Ох! Я просто хотела поздороваться...', emotion: 'sad' },
                              why: '«What do you want?» звучит резко, особенно с соседкой, которая пришла знакомиться.' }
                        ]
                    },
                    {
                        npc: { text: 'Tell me, did you hear the music last night? It came from the attic again.', ru: 'Скажите, вы слышали музыку прошлой ночью? Она снова шла с чердака.', emotion: 'surprised' },
                        options: [
                            { text: 'Yes, I did! It was very quiet and a little sad. Who plays it?', ru: 'Да, слышал! Тихая и немного грустная. Кто её играет?', q: 'good',
                              react: { text: 'Nobody knows! Nobody has gone up there for thirty years.', ru: 'Никто не знает! Туда никто не поднимался тридцать лет.', emotion: 'surprised' },
                              why: 'Ответ «Yes, I did» и встречный вопрос поддерживают разговор.' },
                            { text: 'Maybe. I am not sure.', ru: 'Может быть. Не уверен.', q: 'ok',
                              react: { text: 'Listen tonight. You will hear it at midnight.', ru: 'Послушайте сегодня. В полночь услышите.', emotion: 'neutral' },
                              why: 'Честно, но разговор почти останавливается.' },
                            { text: 'Music? You probably imagined it.', ru: 'Музыка? Вам, наверное, показалось.', q: 'rude',
                              react: { text: 'I am old, but I am not crazy, young man!', ru: 'Я старая, но не сумасшедшая, молодой человек!', emotion: 'angry' },
                              why: 'Говорить человеку, что ему «показалось», обидно. Лучше спросить подробнее.' }
                        ]
                    },
                    {
                        npc: { text: 'The attic door is always locked. The old key was lost a long time ago.', ru: 'Дверь на чердак всегда заперта. Старый ключ потеряли давным-давно.', emotion: 'neutral' },
                        options: [
                            { text: 'That is strange. Who lived in this building before?', ru: 'Странно. А кто жил в этом доме раньше?', q: 'good',
                              react: { text: 'A painter, Mr Grey. One day he left and never came back.', ru: 'Художник, мистер Грей. Однажды он уехал и не вернулся.', emotion: 'sad' },
                              why: 'Хороший вопрос: вы проявляете интерес к истории дома.' },
                            { text: 'Okay. Not my problem.', ru: 'Ладно. Не моя проблема.', q: 'ok',
                              react: { text: 'Maybe not yet... You live under the attic now.', ru: 'Может, пока нет... Вы ведь теперь живёте под чердаком.', emotion: 'neutral' },
                              why: 'Звучит равнодушно, но без грубости.' },
                            { text: 'Then I will break the door.', ru: 'Тогда я выломаю дверь.', q: 'rude',
                              react: { text: 'Please do not! The owner would call the police.', ru: 'Пожалуйста, не надо! Хозяин вызовет полицию.', emotion: 'angry' },
                              why: 'Ломать чужую дверь — плохая идея и плохой ответ.' }
                        ]
                    },
                    {
                        npc: { text: 'Well, it is late. If you need anything, just knock on my door.', ru: 'Что ж, уже поздно. Если что-то понадобится, просто постучите ко мне.', emotion: 'happy' },
                        options: [
                            { text: 'Thank you so much, Rosa. And thank you for the pie! Good night.', ru: 'Большое спасибо, Роза. И спасибо за пирог! Спокойной ночи.', q: 'good',
                              react: { text: 'Good night, dear. And be careful at midnight!', ru: 'Спокойной ночи, дорогой. И будьте осторожны в полночь!', emotion: 'happy' },
                              why: 'Благодарность и пожелание — тёплое завершение.' },
                            { text: 'Okay, bye.', ru: 'Ладно, пока.', q: 'ok',
                              react: { text: 'Bye-bye.', ru: 'До свидания.', emotion: 'neutral' },
                              why: 'Коротко. Не забудьте поблагодарить за пирог.' },
                            { text: 'I will not need anything from you.', ru: 'Мне от вас ничего не понадобится.', q: 'rude',
                              react: { text: 'As you wish...', ru: 'Как хотите...', emotion: 'sad' },
                              why: 'Отказ от помощи можно сказать мягко: «Thank you, that is very kind».' }
                        ]
                    }
                ]
            },
            {
                id: 'ser_s1_e2', npc: 'karl', level: 'A2', title: 'Сосед за стеной', emoji: '📹',
                words: ['camera', 'midnight', 'light', 'record', 'video'],
                intro: { ru: 'Утро. Бо почти не спал: в полночь музыка играла снова. За стеной живёт Карл, программист, который не спит по ночам. Может, это он?', text: 'Morning. The music played again at midnight. Maybe Karl knows something.' },
                outro: { ru: 'На видео Карла в окне чердака на секунду загорается тёплый свет. А потом на запись попадает тень — будто кто-то ставит на подоконник маленькую коробку.', text: 'On the video, a warm light appears in the attic window for one second.' },
                turns: [
                    {
                        npc: { text: 'Oh, hi. You are the new guy, right? Sorry, I am still half asleep.', ru: 'О, привет. Ты новенький, да? Извини, я ещё не проснулся.', emotion: 'neutral' },
                        options: [
                            { text: 'Hi! Yes, I am Bo. Sorry to bother you. Can I ask you something?', ru: 'Привет! Да, я Бо. Извини, что беспокою. Можно кое-что спросить?', q: 'good',
                              react: { text: 'Sure, no problem. Coffee first, then questions.', ru: 'Конечно, без проблем. Сначала кофе, потом вопросы.', emotion: 'happy' },
                              why: '«Sorry to bother you» — вежливый способ начать разговор с занятым человеком.' },
                            { text: 'Yes. I have a question.', ru: 'Да. У меня вопрос.', q: 'ok',
                              react: { text: 'Okay... go on.', ru: 'Ладно... давай.', emotion: 'neutral' },
                              why: 'Понятно, но без «sorry to bother you» звучит суховато.' },
                            { text: 'Is it you who plays music every night?', ru: 'Это ты каждую ночь включаешь музыку?', q: 'rude',
                              react: { text: 'What? No! I wear headphones, actually.', ru: 'Что? Нет! Вообще-то я в наушниках.', emotion: 'angry' },
                              why: 'Обвинять сразу, не поздоровавшись, — плохое начало.' }
                        ]
                    },
                    {
                        npc: { text: 'Music at night? Hmm. My smart camera records the street. Maybe it saw something.', ru: 'Музыка ночью? Хм. Моя умная камера снимает улицу. Может, она что-то видела.', emotion: 'surprised' },
                        options: [
                            { text: 'That would be great! Could we watch the video together?', ru: 'Было бы здорово! Можем посмотреть видео вместе?', q: 'good',
                              react: { text: 'Of course. Come in, I will find last night.', ru: 'Конечно. Заходи, найду вчерашнюю ночь.', emotion: 'happy' },
                              why: '«Could we…?» — вежливая просьба, а «together» делает её дружелюбной.' },
                            { text: 'Show me.', ru: 'Покажи.', q: 'ok',
                              react: { text: 'Okay, okay. One minute.', ru: 'Ладно, ладно. Минуту.', emotion: 'neutral' },
                              why: 'Повелительное наклонение без please звучит как приказ.' },
                            { text: 'You film the street? That is a bit creepy.', ru: 'Ты снимаешь улицу? Это жутковато.', q: 'rude',
                              react: { text: 'It is for safety! Fine, I will not show you.', ru: 'Это для безопасности! Ладно, не покажу.', emotion: 'angry' },
                              why: 'Человек хочет помочь, а вы его критикуете.' }
                        ]
                    },
                    {
                        npc: { text: 'Look at this. At exactly midnight there is a light in the attic window.', ru: 'Смотри. Ровно в полночь в окне чердака свет.', emotion: 'surprised' },
                        options: [
                            { text: 'Wow, you are right! Can you play it again, more slowly?', ru: 'Ого, ты прав! Можешь включить ещё раз, помедленнее?', q: 'good',
                              react: { text: 'Good idea. Wait... there is a shadow too!', ru: 'Хорошая идея. Подожди... там ещё и тень!', emotion: 'surprised' },
                              why: 'Вы согласились и попросили уточнить — разговор движется дальше.' },
                            { text: 'Maybe it is a reflection.', ru: 'Может, это отражение.', q: 'ok',
                              react: { text: 'Of the moon? There was no moon last night.', ru: 'Луны? Вчера ночью луны не было.', emotion: 'neutral' },
                              why: 'Сомневаться можно, но хорошо бы сначала посмотреть внимательнее.' },
                            { text: 'Your camera is cheap. It is just a mistake.', ru: 'У тебя дешёвая камера. Это просто сбой.', q: 'rude',
                              react: { text: 'It is not cheap! It cost me two hundred dollars.', ru: 'Она не дешёвая! Она мне обошлась в двести долларов.', emotion: 'angry' },
                              why: 'Критика чужих вещей обижает.' }
                        ]
                    },
                    {
                        npc: { text: 'This is weird. I can send you the video if you want.', ru: 'Это странно. Могу скинуть тебе видео, если хочешь.', emotion: 'neutral' },
                        options: [
                            { text: 'Yes, please! Thank you, Karl. You really helped me.', ru: 'Да, пожалуйста! Спасибо, Карл. Ты очень помог.', q: 'good',
                              react: { text: 'Any time. Tell me if you find out what it is!', ru: 'Обращайся. Расскажешь, если узнаешь, что это!', emotion: 'happy' },
                              why: '«You really helped me» — тёплая благодарность.' },
                            { text: 'Sure, send it.', ru: 'Да, скинь.', q: 'ok',
                              react: { text: 'Done.', ru: 'Готово.', emotion: 'neutral' },
                              why: 'Хорошо бы добавить please и thank you.' },
                            { text: 'Whatever. I will find the answer myself.', ru: 'Неважно. Сам разберусь.', q: 'rude',
                              react: { text: 'Fine. Good luck with that.', ru: 'Ладно. Удачи.', emotion: 'sad' },
                              why: 'Отказываться от помощи грубо — значит терять союзника.' }
                        ]
                    }
                ]
            },
            {
                id: 'ser_s1_e3', npc: 'mia', level: 'A2', title: 'История из кафе', emoji: '☕',
                words: ['painter', 'disappear', 'box', 'remember', 'customer'],
                intro: { ru: 'Бо заходит в кафе на углу. Мия работает здесь много лет и знает всех в районе. Если кто-то помнит мистера Грея, то это она.', text: 'Mia has worked at the corner café for years. Maybe she remembers Mr Grey.' },
                outro: { ru: 'Мия приносит старую фотографию: мистер Грей у мольберта, а на картине — синяя дверь. «Он говорил: всё самое важное я спрятал за синей дверью».', text: '"Everything important is behind the blue door," he used to say.' },
                turns: [
                    {
                        npc: { text: 'Hi! What can I get you today?', ru: 'Привет! Что тебе сегодня приготовить?', emotion: 'happy' },
                        options: [
                            { text: 'Hi, Mia! A cappuccino, please. And can I ask you about the old days here?', ru: 'Привет, Мия! Капучино, пожалуйста. И можно спросить о старых временах?', q: 'good',
                              react: { text: 'Of course! I love old stories. One cappuccino coming up.', ru: 'Конечно! Обожаю старые истории. Один капучино уже готовится.', emotion: 'happy' },
                              why: 'Заказ с please и вежливый переход к своему вопросу.' },
                            { text: 'Cappuccino.', ru: 'Капучино.', q: 'ok',
                              react: { text: 'One cappuccino. Anything else?', ru: 'Один капучино. Что-то ещё?', emotion: 'neutral' },
                              why: 'Понятно, но лучше «A cappuccino, please».' },
                            { text: 'Coffee. And make it quick, I have questions.', ru: 'Кофе. И побыстрее, у меня вопросы.', q: 'rude',
                              react: { text: 'Questions with that attitude? We will see.', ru: 'Вопросы таким тоном? Посмотрим.', emotion: 'angry' },
                              why: '«Make it quick» звучит как приказ.' }
                        ]
                    },
                    {
                        npc: { text: 'Mr Grey? Of course I remember him! He was my favourite customer.', ru: 'Мистер Грей? Конечно, помню! Он был моим любимым посетителем.', emotion: 'happy' },
                        options: [
                            { text: 'Really? What was he like?', ru: 'Правда? Каким он был?', q: 'good',
                              react: { text: 'Kind and quiet. He always drew little pictures on napkins.', ru: 'Добрым и тихим. Всегда рисовал маленькие картинки на салфетках.', emotion: 'happy' },
                              why: '«What was he like?» — вопрос о характере человека.' },
                            { text: 'Okay. Where is he now?', ru: 'Ясно. А где он сейчас?', q: 'ok',
                              react: { text: 'Nobody knows. That is the sad part.', ru: 'Никто не знает. В этом и грусть.', emotion: 'sad' },
                              why: 'Вопрос по делу, но немного резкий переход.' },
                            { text: 'Your favourite? He sounds boring.', ru: 'Любимым? Звучит скучно.', q: 'rude',
                              react: { text: 'He was not boring at all!', ru: 'Он совсем не был скучным!', emotion: 'angry' },
                              why: 'Не стоит плохо отзываться о человеке, которого кто-то любит.' }
                        ]
                    },
                    {
                        npc: { text: 'Before he disappeared, he left a small box here. He said someone would come for it.', ru: 'Перед тем как исчезнуть, он оставил здесь маленькую коробку. Сказал, что за ней придут.', emotion: 'surprised' },
                        options: [
                            { text: 'That is amazing. Do you still have it? I would love to see it.', ru: 'Удивительно. Она ещё у тебя? Очень хотел бы посмотреть.', q: 'good',
                              react: { text: 'It is in the back room. Inside there is only an old photo.', ru: 'Она в подсобке. Внутри только старая фотография.', emotion: 'happy' },
                              why: '«I would love to…» — мягкая и вежливая просьба.' },
                            { text: 'Can I have it?', ru: 'Можно её забрать?', q: 'ok',
                              react: { text: 'Hmm, I am not sure. Let me show you first.', ru: 'Хм, не уверена. Давай сначала покажу.', emotion: 'neutral' },
                              why: 'Слишком прямо: коробка не ваша. Сначала попросите посмотреть.' },
                            { text: 'And you never opened it? That is so stupid.', ru: 'И ты её так и не открыла? Это так глупо.', q: 'rude',
                              react: { text: 'It was not mine to open!', ru: 'Она не моя, чтобы её открывать!', emotion: 'angry' },
                              why: 'Называть поступок человека глупым — обидно.' }
                        ]
                    },
                    {
                        npc: { text: 'Here it is. Take the photo, maybe it will help you.', ru: 'Вот она. Возьми фотографию, может, она тебе поможет.', emotion: 'happy' },
                        options: [
                            { text: 'Thank you, Mia! I promise to bring it back.', ru: 'Спасибо, Мия! Обещаю вернуть.', q: 'good',
                              react: { text: 'I trust you. Good luck, detective!', ru: 'Я тебе верю. Удачи, детектив!', emotion: 'happy' },
                              why: 'Благодарность и обещание вернуть — так берут чужие вещи.' },
                            { text: 'Thanks.', ru: 'Спасибо.', q: 'ok',
                              react: { text: 'You are welcome.', ru: 'Пожалуйста.', emotion: 'neutral' },
                              why: 'Вежливо, но очень коротко.' },
                            { text: 'Finally. That took forever.', ru: 'Наконец-то. Сколько можно.', q: 'rude',
                              react: { text: 'Next time, find your own clues.', ru: 'В следующий раз ищи улики сам.', emotion: 'angry' },
                              why: 'Жаловаться, когда вам помогают, — неблагодарно.' }
                        ]
                    }
                ]
            },
            {
                id: 'ser_s1_e4', npc: 'zara', level: 'B1', title: 'Синяя дверь', emoji: '🎨',
                words: ['gallery', 'style', 'recognise', 'hidden', 'clue'],
                intro: { ru: 'С фотографией в руках Бо идёт в галерею. Зара — художница, она знает всех мастеров города. Может, она узнает картину с синей дверью?', text: 'Bo takes the photo to the gallery. Zara knows every artist in town.' },
                outro: { ru: 'Зара переворачивает фотографию. На обороте выцветшей ручкой: «Ключ ждёт на вокзале. Спроси у того, кто хранит забытое». Похоже, путь лежит на вокзал.', text: '"The key is waiting at the station. Ask the one who keeps forgotten things."' },
                turns: [
                    {
                        npc: { text: 'Welcome to the gallery. Are you here for the new exhibition?', ru: 'Добро пожаловать в галерею. Вы на новую выставку?', emotion: 'neutral' },
                        options: [
                            { text: 'It looks wonderful, but actually I need your expert opinion on an old photo.', ru: 'Выставка выглядит чудесно, но вообще-то мне нужно ваше мнение эксперта о старой фотографии.', q: 'good',
                              react: { text: 'An expert opinion? Now I am curious. Let me see.', ru: 'Мнение эксперта? Теперь мне любопытно. Покажите.', emotion: 'happy' },
                              why: 'Комплимент и вежливый переход к просьбе. «Actually» мягко меняет тему.' },
                            { text: 'No. I have a photo to show you.', ru: 'Нет. Я хочу показать вам фото.', q: 'ok',
                              react: { text: 'Alright, show me.', ru: 'Хорошо, показывайте.', emotion: 'neutral' },
                              why: 'По делу, но без любезностей.' },
                            { text: 'Exhibitions are boring. I just need help.', ru: 'Выставки — это скучно. Мне просто нужна помощь.', q: 'rude',
                              react: { text: 'Boring? This is my exhibition.', ru: 'Скучно? Это моя выставка.', emotion: 'angry' },
                              why: 'Ругать выставку в галерее художницы — верный способ её обидеть.' }
                        ]
                    },
                    {
                        npc: { text: 'Wait... I recognise this style. These colours belong to Thomas Grey. He was my teacher!', ru: 'Подождите... Я узнаю этот стиль. Эти цвета — Томас Грей. Он был моим учителем!', emotion: 'surprised' },
                        options: [
                            { text: 'Your teacher? What a coincidence! Could you tell me more about him?', ru: 'Ваш учитель? Вот совпадение! Расскажете о нём подробнее?', q: 'good',
                              react: { text: 'He taught me to paint light. He always hid little secrets in his pictures.', ru: 'Он научил меня рисовать свет. Он всегда прятал в картинах маленькие секреты.', emotion: 'happy' },
                              why: 'Удивление и вежливая просьба рассказать больше.' },
                            { text: 'Oh. Do you know where he is?', ru: 'О. Вы знаете, где он?', q: 'ok',
                              react: { text: 'No. He left without a word.', ru: 'Нет. Он уехал, не сказав ни слова.', emotion: 'sad' },
                              why: 'Вопрос важный, но вы пропустили, что это её учитель.' },
                            { text: 'Are you sure? All paintings look the same to me.', ru: 'Вы уверены? По мне, все картины одинаковые.', q: 'rude',
                              react: { text: 'Then maybe you should not be looking for a painter.', ru: 'Тогда, может, вам не стоит искать художника.', emotion: 'angry' },
                              why: 'Сомневаться в знаниях эксперта невежливо.' }
                        ]
                    },
                    {
                        npc: { text: 'Look at the blue door in the picture. In his paintings, a blue door always meant a hidden message.', ru: 'Посмотрите на синюю дверь на картине. В его работах синяя дверь всегда означала спрятанное послание.', emotion: 'neutral' },
                        options: [
                            { text: 'So the door is a clue! Is there anything written on the photo?', ru: 'Значит, дверь — это подсказка! На фото что-нибудь написано?', q: 'good',
                              react: { text: 'Let me turn it over... Yes! There is writing on the back.', ru: 'Дайте переверну... Да! На обороте есть надпись.', emotion: 'surprised' },
                              why: 'Вы делаете вывод и задаёте точный вопрос.' },
                            { text: 'Hm. Interesting, I guess.', ru: 'Хм. Наверное, интересно.', q: 'ok',
                              react: { text: 'It is more than interesting. Look closer.', ru: 'Это больше чем интересно. Присмотритесь.', emotion: 'neutral' },
                              why: '«I guess» звучит без энтузиазма.' },
                            { text: 'It is just a door. You are overthinking.', ru: 'Это просто дверь. Вы слишком много думаете.', q: 'rude',
                              react: { text: 'And you are not thinking enough.', ru: 'А вы — слишком мало.', emotion: 'angry' },
                              why: 'Обесценивать мнение человека — плохая идея.' }
                        ]
                    },
                    {
                        npc: { text: 'If you find him, please tell him that Zara still paints. He would be proud.', ru: 'Если найдёте его, пожалуйста, передайте, что Зара всё ещё рисует. Он бы гордился.', emotion: 'sad' },
                        options: [
                            { text: 'I promise I will. Thank you, Zara. Your help means a lot.', ru: 'Обещаю, передам. Спасибо, Зара. Ваша помощь очень много значит.', q: 'good',
                              react: { text: 'Go now. And come back with good news.', ru: 'Идите. И возвращайтесь с хорошими новостями.', emotion: 'happy' },
                              why: '«Your help means a lot» — сильная и искренняя благодарность.' },
                            { text: 'Okay, I will tell him.', ru: 'Ладно, передам.', q: 'ok',
                              react: { text: 'Thank you.', ru: 'Спасибо.', emotion: 'neutral' },
                              why: 'Нормально, но без тепла.' },
                            { text: 'Why would he care?', ru: 'С чего бы ему было не всё равно?', q: 'rude',
                              react: { text: 'Because he was a good teacher. Unlike some people.', ru: 'Потому что он был хорошим учителем. В отличие от некоторых.', emotion: 'angry' },
                              why: 'Ранить человека в трогательный момент — очень грубо.' }
                        ]
                    }
                ]
            },
            {
                id: 'ser_s1_e5', npc: 'leo', level: 'B1', title: 'Забытые вещи', emoji: '🚆',
                words: ['station', 'lost property', 'letter', 'envelope', 'whoever'],
                intro: { ru: '«Спроси у того, кто хранит забытое». На вокзале есть бюро находок, и работает там Лео. Он хранит забытые вещи годами.', text: 'At the station, Leo works in the lost property office.' },
                outro: { ru: 'В конверте — старый ключ и письмо: «Тому, кто нашёл ключ. Поднимись на чердак в полночь и заведи шкатулку. Она покажет, где я». Бо сжимает ключ. Сегодня полночь наступит особенно медленно… Продолжение следует.', text: '"Go up to the attic at midnight and wind the music box. It will show you where I am." To be continued...' },
                turns: [
                    {
                        npc: { text: 'Lost property office, good afternoon. Have you lost something?', ru: 'Бюро находок, добрый день. Вы что-то потеряли?', emotion: 'neutral' },
                        options: [
                            { text: 'Good afternoon! Not exactly. I am looking for something that was left here a long time ago.', ru: 'Добрый день! Не совсем. Я ищу то, что оставили здесь очень давно.', q: 'good',
                              react: { text: 'How long ago? I keep things for a very long time.', ru: 'Как давно? Я храню вещи очень долго.', emotion: 'surprised' },
                              why: '«Not exactly» мягко поправляет собеседника и объясняет суть.' },
                            { text: 'No. I need an old envelope.', ru: 'Нет. Мне нужен старый конверт.', q: 'ok',
                              react: { text: 'An old envelope? Can you be more specific?', ru: 'Старый конверт? А поточнее?', emotion: 'neutral' },
                              why: 'Слишком мало информации для просьбы.' },
                            { text: 'Give me the letter from Mr Grey.', ru: 'Дайте мне письмо от мистера Грея.', q: 'rude',
                              react: { text: 'Hold on. I cannot give things to just anyone.', ru: 'Погодите. Я не могу отдавать вещи кому попало.', emotion: 'angry' },
                              why: 'Требование без объяснений вызывает недоверие.' }
                        ]
                    },
                    {
                        npc: { text: 'Thirty years? Ha! I have one envelope that old. It says "To whoever finds the key".', ru: 'Тридцать лет? Ха! У меня есть один такой старый конверт. На нём написано: «Тому, кто найдёт ключ».', emotion: 'surprised' },
                        options: [
                            { text: 'That must be it! I live in Mr Grey\'s old building. Here is the photo with his note.', ru: 'Это он! Я живу в старом доме мистера Грея. Вот фото с его запиской.', q: 'good',
                              react: { text: 'The handwriting is the same. I think this belongs to you now.', ru: 'Почерк тот же. Думаю, теперь он ваш.', emotion: 'happy' },
                              why: 'Вы объясняете, кто вы, и показываете доказательство.' },
                            { text: 'Yes, that one. Can I take it?', ru: 'Да, этот. Можно забрать?', q: 'ok',
                              react: { text: 'Do you have any proof?', ru: 'У вас есть доказательства?', emotion: 'neutral' },
                              why: 'Логично, но без объяснения вам не поверят.' },
                            { text: 'Why did you keep it for thirty years? That is weird.', ru: 'Зачем вы хранили его тридцать лет? Странно.', q: 'rude',
                              react: { text: 'Because it is my job. And promises matter.', ru: 'Потому что это моя работа. И обещания важны.', emotion: 'angry' },
                              why: 'Человек сохранил вещь для вас, а вы его упрекаете.' }
                        ]
                    },
                    {
                        npc: { text: 'You know, the man who left it looked worried. He said, "Someone kind will come".', ru: 'Знаете, человек, который его оставил, выглядел встревоженным. Он сказал: «Придёт кто-то добрый».', emotion: 'sad' },
                        options: [
                            { text: 'I hope I can live up to that. Did he say anything else?', ru: 'Надеюсь, я оправдаю это. Он сказал что-нибудь ещё?', q: 'good',
                              react: { text: 'Only that the music would lead the way.', ru: 'Только то, что музыка укажет путь.', emotion: 'neutral' },
                              why: '«Live up to» — оправдать ожидания. Скромно и по делу.' },
                            { text: 'Well, I am here now.', ru: 'Ну, вот я и пришёл.', q: 'ok',
                              react: { text: 'Yes, you are.', ru: 'Да, пришли.', emotion: 'neutral' },
                              why: 'Звучит немного самоуверенно.' },
                            { text: 'Kind? I just want to solve the mystery.', ru: 'Добрый? Я просто хочу разгадать загадку.', q: 'rude',
                              react: { text: 'Then I hope the mystery is kind to you.', ru: 'Тогда надеюсь, загадка будет к вам добра.', emotion: 'sad' },
                              why: 'Холодный ответ на тёплые слова.' }
                        ]
                    },
                    {
                        npc: { text: 'Here is your envelope. I have a feeling this story is not over yet.', ru: 'Вот ваш конверт. Мне кажется, эта история ещё не закончилась.', emotion: 'happy' },
                        options: [
                            { text: 'Thank you for keeping it safe all these years, Leo. I will tell you how it ends!', ru: 'Спасибо, что хранили его все эти годы, Лео. Я расскажу, чем всё закончится!', q: 'good',
                              react: { text: 'I will be waiting. Good luck at midnight!', ru: 'Буду ждать. Удачи в полночь!', emotion: 'happy' },
                              why: 'Благодарность за конкретное дело и обещание — лучший финал.' },
                            { text: 'Thanks. Bye.', ru: 'Спасибо. Пока.', q: 'ok',
                              react: { text: 'Goodbye.', ru: 'До свидания.', emotion: 'neutral' },
                              why: 'Вежливо, но очень коротко для такого момента.' },
                            { text: 'Took you long enough to find it.', ru: 'Долго же вы искали.', q: 'rude',
                              react: { text: 'Thirty years and two minutes. You are welcome.', ru: 'Тридцать лет и две минуты. Пожалуйста.', emotion: 'angry' },
                              why: 'Упрёк вместо благодарности.' }
                        ]
                    }
                ]
            }
        ]
    }
];
