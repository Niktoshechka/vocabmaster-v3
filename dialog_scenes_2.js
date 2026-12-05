// dialog_scenes_2.js — ещё сцены для «Диалогов» (этап 2). Дополняет window.DIALOG_SCENES из dialog_scenes.js.
// Короткая запись реплики: T(текст, перевод, эмоция, [хороший, нейтральный, грубый]),
// где вариант ответа: [текст, перевод, реакция, перевод реакции, эмоция реакции, пояснение].
(function () {
    'use strict';
    const Q = ['good', 'ok', 'rude'];
    const T = (text, ru, emotion, opts) => ({
        npc: { text, ru, emotion },
        options: opts.map((o, i) => ({
            text: o[0], ru: o[1], q: Q[i],
            react: { text: o[2], ru: o[3], emotion: o[4] }, why: o[5]
        }))
    });
    const S = (id, level, title, emoji, npc, words, turns) => ({ id, level, title, emoji, npc, words, turns });

    window.DIALOG_SCENES = (window.DIALOG_SCENES || []).concat([
        S('intro_meet', 'A1', 'Знакомство', '👋', 'max', ['name', 'nice to meet you', 'from', 'live'], [
            T('Hi! My name is Max. What is your name?', 'Привет! Меня зовут Макс. Как тебя зовут?', 'happy', [
                ['Hi, Max! My name is Bo. Nice to meet you.', 'Привет, Макс! Меня зовут Бо. Приятно познакомиться.', 'Nice to meet you too!', 'Мне тоже приятно!', 'happy', 'Назвать имя и сказать «Nice to meet you» — стандартное знакомство.'],
                ['Bo.', 'Бо.', 'Okay. Hello, Bo.', 'Ясно. Здравствуй, Бо.', 'neutral', 'Понятно, но можно полным предложением: «My name is Bo».'],
                ['Why do you want to know?', 'Зачем тебе это знать?', 'Oh... I was just being friendly.', 'О... я просто хотела быть дружелюбной.', 'sad', 'На обычный вопрос о имени не нужно отвечать подозрением.']]),
            T('Where are you from?', 'Откуда ты?', 'neutral', [
                ['I am from Russia. And you?', 'Я из России. А ты?', 'I am from Spain. How nice!', 'Я из Испании. Как здорово!', 'happy', 'Ответ и встречный вопрос «And you?» поддерживают разговор.'],
                ['Russia.', 'Россия.', 'Oh, Russia. Interesting.', 'О, Россия. Интересно.', 'neutral', 'Верно, но разговор не развивается: спросите «And you?».'],
                ['It is not your business.', 'Это не твоё дело.', 'Oh! I am sorry!', 'О! Извини!', 'angry', 'Так отвечают только когда хотят закончить разговор.']]),
            T('Where do you live?', 'Где ты живёшь?', 'happy', [
                ['I live in Moscow. It is a big city.', 'Я живу в Москве. Это большой город.', 'Wow, a big city! I love big cities.', 'Ого, большой город! Я люблю большие города.', 'surprised', 'Полный ответ с дополнительной деталью.'],
                ['Moscow.', 'Москва.', 'Ah, Moscow.', 'А, Москва.', 'neutral', 'Нормально, но коротко.'],
                ['I do not tell strangers.', 'Я не говорю незнакомцам.', 'Oh... okay. Sorry.', 'А... ладно. Извини.', 'sad', 'Вы только что познакомились, ответ звучит холодно.']])
        ]),
        S('shop_shoes', 'A1', 'В магазине', '🛍️', 'mia', ['size', 'try on', 'how much', 'too big'], [
            T('Hello! Can I help you?', 'Здравствуйте! Могу вам помочь?', 'happy', [
                ['Yes, please. I want to buy shoes.', 'Да, пожалуйста. Я хочу купить обувь.', 'Sure! What size are you?', 'Конечно! Какой у вас размер?', 'happy', 'Вежливое «yes, please» и ясная цель.'],
                ['Shoes.', 'Обувь.', 'Okay. What size?', 'Хорошо. Какой размер?', 'neutral', 'Понятно, но сухо.'],
                ['No. Do not follow me.', 'Нет. Не ходите за мной.', 'I am only trying to help...', 'Я просто хочу помочь...', 'sad', 'Продавец делает свою работу, резкий тон лишний.']]),
            T('Here are the shoes. Do you want to try them on?', 'Вот туфли. Хотите их примерить?', 'neutral', [
                ['Yes, thank you. They are a little small.', 'Да, спасибо. Они немного малы.', 'No problem. I will bring a bigger size.', 'Не проблема. Принесу размер больше.', 'happy', '«A little small» — мягкое описание проблемы.'],
                ['These are small.', 'Они маленькие.', 'Oh. I can find a bigger size.', 'О. Могу найти побольше.', 'neutral', 'Верно, но без «thank you» звучит сухо.'],
                ['These shoes are terrible. Bring other ones!', 'Эти туфли ужасные. Принесите другие!', 'Excuse me? Please speak nicely.', 'Простите? Говорите вежливо.', 'angry', 'Критика товара — это нормально, приказ и тон — нет.']]),
            T('These are fifty dollars. Do you like them?', 'Они стоят пятьдесят долларов. Вам нравятся?', 'happy', [
                ['They are nice, thank you. I will take them.', 'Они красивые, спасибо. Я их возьму.', 'Wonderful! You can pay at the desk.', 'Замечательно! Оплатить можно на кассе.', 'happy', 'Вежливое решение о покупке.'],
                ['Maybe.', 'Может быть.', 'Take your time.', 'Не торопитесь.', 'neutral', 'Нормально, но лучше объяснить, чего вы ждёте.'],
                ['Fifty dollars? You are a thief!', 'Пятьдесят долларов? Вы вор!', 'How dare you!', 'Как вы смеете!', 'angry', 'Оскорбление недопустимо. Цену можно обсудить вежливо.']])
        ]),
        S('doctor_visit', 'A2', 'У врача', '🩺', 'sofia', ['headache', 'fever', 'medicine', 'rest'], [
            T('Good morning. What is the problem?', 'Доброе утро. Что вас беспокоит?', 'neutral', [
                ['Good morning, doctor. I have a headache and a fever.', 'Доброе утро, доктор. У меня болит голова и жар.', 'I see. Let me check your temperature.', 'Понятно. Измерим температуру.', 'neutral', 'Чёткое описание симптомов: have a headache, have a fever.'],
                ['I feel bad.', 'Мне плохо.', 'Where does it hurt?', 'Где болит?', 'surprised', 'Слишком общо, врачу нужны конкретные симптомы.'],
                ['You are the doctor. You tell me.', 'Вы же доктор. Вы и скажите.', 'I need some information from you.', 'Мне нужна информация от вас.', 'angry', 'Врач без ваших слов не поставит диагноз.']]),
            T('How long have you felt like this?', 'Как давно вы так себя чувствуете?', 'neutral', [
                ['Since yesterday evening.', 'С вчерашнего вечера.', 'Thank you. That helps.', 'Спасибо. Это помогает.', 'happy', 'Since + момент времени — правильная конструкция.'],
                ['A long time.', 'Долго.', 'How many days exactly?', 'Сколько именно дней?', 'surprised', 'Неточно. Назовите срок.'],
                ['Why do you ask so many questions?', 'Почему вы задаёте столько вопросов?', 'These questions help me treat you.', 'Эти вопросы помогают мне вас лечить.', 'sad', 'Вопросы врача нужны для вашей пользы.']]),
            T('You need some medicine and a lot of rest.', 'Вам нужны лекарства и много отдыха.', 'happy', [
                ['Thank you, doctor. I will rest at home.', 'Спасибо, доктор. Я буду отдыхать дома.', 'Good. Come back if you feel worse.', 'Хорошо. Приходите, если станет хуже.', 'happy', 'Благодарность и план действий.'],
                ['Okay.', 'Хорошо.', 'Take care.', 'Берегите себя.', 'neutral', 'Нормально, можно тепло добавить «Thank you».'],
                ['No. I cannot rest. I am too busy.', 'Нет. Я не могу отдыхать. Я слишком занят.', 'Your health is more important than work!', 'Ваше здоровье важнее работы!', 'angry', 'Спорить с врачом без причины — плохая идея.']])
        ]),
        S('train_ticket', 'A2', 'Билет на поезд', '🚆', 'leo', ['ticket', 'return', 'platform', 'leave'], [
            T('Hello. Where would you like to go?', 'Здравствуйте. Куда вы хотите поехать?', 'happy', [
                ['Hello. I would like a ticket to London, please.', 'Здравствуйте. Мне, пожалуйста, билет до Лондона.', 'Of course. One way or return?', 'Конечно. В одну сторону или туда и обратно?', 'happy', '«I would like…, please» — вежливый заказ.'],
                ['London.', 'Лондон.', 'One way or return?', 'В одну сторону или туда и обратно?', 'neutral', 'Понятно, но лучше полным предложением.'],
                ['Give me a ticket. I am in a hurry.', 'Дайте билет. Я спешу.', 'Please wait your turn and be polite.', 'Подождите своей очереди и будьте вежливы.', 'angry', 'Спешка не повод для грубости.']]),
            T('That is twenty pounds. The train leaves at ten from platform three.', 'С вас двадцать фунтов. Поезд отходит в десять с третьей платформы.', 'neutral', [
                ['Thank you. Could you repeat the platform number, please?', 'Спасибо. Не могли бы вы повторить номер платформы?', 'Of course. Platform three.', 'Конечно. Платформа три.', 'happy', 'Could you… please? — вежливая просьба повторить.'],
                ['What?', 'Что?', 'Platform three, sir.', 'Платформа три, сэр.', 'surprised', '«What?» звучит резко, лучше «Sorry?» или «Pardon?».'],
                ['You speak too fast. Speak slowly!', 'Вы говорите слишком быстро. Говорите медленно!', 'I am sorry you feel that way.', 'Сожалею, что вы так считаете.', 'sad', 'Просите повторить вежливо, а не приказывать.']]),
            T('Here is your ticket. Have a good trip!', 'Вот ваш билет. Счастливого пути!', 'happy', [
                ['Thank you very much. Goodbye!', 'Большое спасибо. До свидания!', 'Goodbye! Enjoy London!', 'До свидания! Наслаждайтесь Лондоном!', 'happy', 'Вежливое прощание.'],
                ['Bye.', 'Пока.', 'Bye.', 'Пока.', 'neutral', 'Нейтрально.'],
                ['Finally! I waited so long.', 'Наконец-то! Я так долго ждал.', 'Sorry for the wait...', 'Простите за ожидание...', 'embarrassed', 'Упрёк в конце диалога портит впечатление.']])
        ]),
        S('hotel_checkin', 'B1', 'Заселение в отель', '🏨', 'leo', ['reservation', 'check in', 'available', 'nonsmoking'], [
            T('Good evening. Welcome to the Grand Hotel. Do you have a reservation?', 'Добрый вечер. Добро пожаловать в «Гранд-отель». У вас есть бронь?', 'happy', [
                ['Good evening. Yes, I have a reservation under the name Petrov.', 'Добрый вечер. Да, у меня бронь на фамилию Петров.', 'Let me check... Yes, Mr. Petrov, for three nights.', 'Сейчас посмотрю... Да, мистер Петров, на три ночи.', 'happy', 'under the name — стандартная формула для брони.'],
                ['Yes. Petrov.', 'Да. Петров.', 'One moment, please.', 'Минуточку, пожалуйста.', 'neutral', 'Достаточно, но суховато.'],
                ['Of course I have. Why else would I be here?', 'Конечно есть. Зачем бы я иначе был здесь?', 'I need to ask everyone, sir.', 'Я обязана спрашивать каждого, сэр.', 'angry', 'Сарказм по отношению к сотруднику неуместен.']]),
            T('Would you prefer a room with a view or a quiet room?', 'Вы предпочитаете номер с видом или тихий номер?', 'neutral', [
                ['I would prefer a quiet room, if it is available.', 'Я бы предпочёл тихий номер, если он свободен.', 'Certainly. Room 204 is quiet and nonsmoking.', 'Конечно. Номер 204 тихий, для некурящих.', 'happy', 'would prefer + if it is available — вежливо и гибко.'],
                ['Quiet.', 'Тихий.', 'Alright, a quiet room.', 'Хорошо, тихий номер.', 'neutral', 'Верно, но можно мягче.'],
                ['I want the best room. Now.', 'Я хочу лучший номер. Сейчас же.', 'I will see what I can do, sir.', 'Посмотрю, что можно сделать, сэр.', 'sad', 'Требовать лучший номер приказным тоном грубо.']]),
            T('Here is your key. Breakfast is from seven to ten. Is there anything else?', 'Вот ваш ключ. Завтрак с семи до десяти. Что-нибудь ещё?', 'happy', [
                ['No, that is everything. Thank you for your help.', 'Нет, это всё. Спасибо за помощь.', 'My pleasure. Enjoy your stay!', 'С удовольствием. Приятного пребывания!', 'happy', 'Спокойный вежливый финал.'],
                ['No.', 'Нет.', 'Have a good night.', 'Спокойной ночи.', 'neutral', 'Нормально, но коротко.'],
                ['Yes. Your lobby is dirty. Fix it.', 'Да. Ваш холл грязный. Исправьте.', 'I am very sorry, I will tell the manager.', 'Мне очень жаль, я скажу управляющему.', 'embarrassed', 'Замечание нужно высказывать вежливо: «I noticed that…».']])
        ]),
        S('restaurant_complaint', 'B1', 'Жалоба в ресторане', '🍝', 'mia', ['order', 'cold', 'complain', 'apologize'], [
            T('Is everything all right with your meal?', 'Всё ли в порядке с вашим блюдом?', 'neutral', [
                ['Actually, my pasta is a bit cold. Could you warm it up, please?', 'Вообще-то, моя паста немного остыла. Не могли бы вы её подогреть?', 'I am so sorry! I will take it back right away.', 'Мне очень жаль! Сейчас же заберу.', 'embarrassed', 'Actually + мягкая жалоба + Could you…? — вежливый способ пожаловаться.'],
                ['It is fine.', 'Всё нормально.', 'Great, enjoy your meal.', 'Отлично, приятного аппетита.', 'happy', 'Не жалуется, но и проблема остаётся.'],
                ['This food is disgusting! Who cooked it?', 'Эта еда отвратительна! Кто это готовил?', 'There is no need to shout, sir.', 'Нет необходимости кричать, сэр.', 'angry', 'Крик и оскорбления не решают проблему.']]),
            T('Here is a new plate. I apologize for the mistake.', 'Вот новая тарелка. Приношу извинения за ошибку.', 'embarrassed', [
                ['Thank you. That is very kind of you.', 'Спасибо. Это очень любезно с вашей стороны.', 'You are welcome! Enjoy.', 'Пожалуйста! Приятного аппетита.', 'happy', 'Приняли извинения с благодарностью.'],
                ['Okay.', 'Ладно.', 'Thank you for your patience.', 'Спасибо за терпение.', 'neutral', 'Нейтрально.'],
                ['It is about time. I want a discount.', 'Давно пора. Хочу скидку.', 'I will ask the manager...', 'Спрошу у управляющего...', 'sad', 'Требование скидки сразу после извинения звучит жадно. Лучше спросить вежливо.']]),
            T('The manager says dessert is free today.', 'Управляющий говорит, что десерт сегодня бесплатный.', 'happy', [
                ['That is very generous. Thank you, I really appreciate it.', 'Это очень щедро. Спасибо, я правда это ценю.', 'We hope to see you again!', 'Надеемся увидеть вас снова!', 'happy', 'appreciate — естественный способ поблагодарить.'],
                ['Fine.', 'Ну ладно.', 'Enjoy your dessert.', 'Приятного десерта.', 'neutral', 'Холодновато для подарка.'],
                ['Only dessert? I want everything free.', 'Только десерт? Я хочу всё бесплатно.', 'I am afraid that is not possible.', 'Боюсь, это невозможно.', 'angry', 'Жадность и неблагодарность портят уже решённый конфликт.']])
        ]),
        S('neighbor_noise', 'B2', 'Шумный сосед', '🔊', 'karl', ['neighbour', 'noise', 'bother', 'compromise'], [
            T('Oh, hello! Is something wrong?', 'О, здравствуйте! Что-то случилось?', 'surprised', [
                ['Hi. I am sorry to bother you, but the music is a little loud at night.', 'Здравствуйте. Простите за беспокойство, но музыка по ночам довольно громкая.', 'Oh no, I had no idea! I am so sorry.', 'О нет, я не знала! Мне очень жаль.', 'embarrassed', 'I am sorry to bother you, but… смягчает жалобу.'],
                ['Your music is loud.', 'Ваша музыка громкая.', 'Oh... is it?', 'О... правда?', 'surprised', 'Факт верный, но без вежливого вступления звучит как претензия.'],
                ['Your noise is killing me! Turn it off now!', 'Ваш шум меня убивает! Выключите немедленно!', 'There is no need to be rude!', 'Не нужно грубить!', 'angry', 'Агрессия заставит соседа защищаться, а не договариваться.']]),
            T('I work late and music helps me relax. What can I do?', 'Я поздно работаю, и музыка помогает мне расслабиться. Что я могу сделать?', 'sad', [
                ['Maybe you could use headphones after ten. Would that work for you?', 'Может, вы могли бы слушать в наушниках после десяти. Вам это подойдёт?', 'That is a great idea. I will do that.', 'Отличная идея. Так и сделаю.', 'happy', 'Конструктивное предложение и вопрос «Would that work for you?».'],
                ['I do not know.', 'Не знаю.', 'Hmm... maybe I should turn it down.', 'Хм... может, мне стоит сделать потише.', 'neutral', 'Не предлагает решения.'],
                ['That is your problem, not mine.', 'Это ваша проблема, не моя.', 'Well, then I do not have to listen to you.', 'Ну, тогда мне не обязательно вас слушать.', 'angry', 'Отказ договариваться ухудшает отношения.']]),
            T('Let us compromise: quiet after ten, and I will invite you for coffee.', 'Давайте договоримся: тихо после десяти, а я приглашу вас на кофе.', 'happy', [
                ['That sounds fair. Thank you for understanding, I would love a coffee.', 'Звучит справедливо. Спасибо, что поняли, с удовольствием выпью кофе.', 'Wonderful! Come on Saturday.', 'Замечательно! Приходите в субботу.', 'happy', 'Принять компромисс и поблагодарить.'],
                ['Okay, fine.', 'Ладно, как хотите.', 'Well, I tried to be friendly.', 'Ну, я пыталась быть дружелюбной.', 'sad', '«Whatever» обесценивает предложение.'],
                ['Coffee will not fix the noise. Just be quiet!', 'Кофе не решит проблему шума. Просто замолчите!', 'I will keep it quiet. Goodbye.', 'Буду тише. До свидания.', 'angry', 'Отказ от примирения после уступки выглядит грубо.']])
        ]),
        S('job_interview', 'B2', 'Собеседование', '💼', 'robert', ['experience', 'strength', 'challenge', 'team'], [
            T('Thank you for coming. Could you tell me a little about yourself?', 'Спасибо, что пришли. Расскажите немного о себе.', 'happy', [
                ['Certainly. I have five years of experience in marketing, and I enjoy working in a team.', 'Конечно. У меня пять лет опыта в маркетинге, и мне нравится работать в команде.', 'Excellent. That is exactly what we need.', 'Отлично. Это именно то, что нам нужно.', 'happy', 'Краткий, конкретный рассказ об опыте и качествах.'],
                ['I am a normal person.', 'Я обычный человек.', 'I see... could you be more specific?', 'Понятно... а конкретнее?', 'surprised', 'Слишком общо для собеседования.'],
                ['It is all in my CV. Did you not read it?', 'Всё есть в резюме. Вы его не читали?', 'Of course I did. I wanted to hear it from you.', 'Конечно читал. Я хотел услышать от вас.', 'angry', 'Упрёк интервьюеру — верный способ потерять работу.']]),
            T('What is your biggest strength, and what is a challenge for you?', 'Какая ваша главная сильная сторона и в чём ваша сложность?', 'neutral', [
                ['I am organised and reliable. A challenge for me is public speaking, but I am working on it.', 'Я организован и надёжен. Сложно мне даётся публичное выступление, но я над этим работаю.', 'Honesty is important. Thank you.', 'Честность важна. Спасибо.', 'happy', 'Честная слабость плюс шаги по улучшению.'],
                ['I have no weaknesses.', 'У меня нет слабостей.', 'Hmm... everyone has some.', 'Хм... у всех они есть.', 'surprised', 'Звучит неискренне.'],
                ['That is a silly question.', 'Это глупый вопрос.', 'It is a standard question, I am afraid.', 'Боюсь, это стандартный вопрос.', 'angry', 'Критиковать вопрос интервьюера не стоит.']]),
            T('Do you have any questions for us?', 'У вас есть вопросы к нам?', 'neutral', [
                ['Yes, what would my first project be, and how big is the team?', 'Да, каким был бы мой первый проект и насколько большая команда?', 'Good questions! Let me explain.', 'Хорошие вопросы! Объясню.', 'happy', 'Вопросы показывают интерес.'],
                ['No, thank you.', 'Нет, спасибо.', 'Alright. We will contact you soon.', 'Хорошо. Мы свяжемся с вами скоро.', 'neutral', 'Допустимо, но лучше иметь вопрос.'],
                ['Yes. How much money will I get, and how many days off?', 'Да. Сколько денег я получу и сколько выходных?', 'We can discuss that later...', 'Это мы обсудим позже...', 'embarrassed', 'Начинать только с денег и выходных не стоит.']])
        ])
    ]);
})();
