// dialog_scenes_8.js — сцены A1–A2 для всех героев (простые фразы, по 5 реплик).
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

        S('mia_fruit', 'A1', 'Фрукты на рынке', '🍎', 'mia', ['apple', 'banana', 'kilo', 'cheap', 'buy'], [
            T('Hello! Do you want some fruit?', 'Здравствуйте! Хотите фруктов?', 'happy', [
                ['Hello! Yes, please. I want apples.', 'Здравствуйте! Да, пожалуйста. Я хочу яблоки.', 'Nice! The apples are very good today.', 'Отлично! Яблоки сегодня очень хорошие.', 'happy'],
                ['Yes. Apples.', 'Да. Яблоки.', 'Okay. How many?', 'Хорошо. Сколько?', 'neutral'],
                ['Give me apples.', 'Дайте яблоки.', 'Sure. How many?', 'Конечно. Сколько?', 'neutral', 'Без «please» звучит как приказ.']]),
            T('How many apples do you want?', 'Сколько яблок вы хотите?', 'neutral', [
                ['Two kilos, please.', 'Два килограмма, пожалуйста.', 'Two kilos. Here you are.', 'Два килограмма. Вот, пожалуйста.', 'happy'],
                ['Three apples.', 'Три яблока.', 'Three apples. Okay.', 'Три яблока. Хорошо.', 'neutral'],
                ['A lot.', 'Много.', 'How many is a lot?', 'Сколько это много?', 'surprised', 'Лучше назвать число.']]),
            T('Do you want bananas, too? They are cheap today.', 'Вы хотите ещё бананы? Сегодня они дешёвые.', 'happy', [
                ['Yes, please. One kilo of bananas. Thank you!', 'Да, пожалуйста. Один килограмм бананов. Спасибо!', 'Great! One kilo of bananas.', 'Отлично! Килограмм бананов.', 'happy'],
                ['No, thank you.', 'Нет, спасибо.', 'No problem.', 'Без проблем.', 'neutral'],
                ['No. I do not like bananas.', 'Нет. Я не люблю бананы.', 'Oh, okay.', 'О, хорошо.', 'sad', 'Честно, но можно мягче.']]),
            T('That is six dollars, please.', 'С вас шесть долларов, пожалуйста.', 'neutral', [
                ['Here you are. Six dollars.', 'Вот, пожалуйста. Шесть долларов.', 'Thank you very much!', 'Большое спасибо!', 'happy'],
                ['Here.', 'Вот.', 'Thanks.', 'Спасибо.', 'neutral'],
                ['Six? It is too much.', 'Шесть? Это слишком много.', 'The fruit is very fresh.', 'Фрукты очень свежие.', 'sad', 'Не спорьте о цене без причины.']]),
            T('Have a nice day! Come again!', 'Хорошего дня! Приходите ещё!', 'happy', [
                ['Thank you! Have a nice day, too!', 'Спасибо! И вам хорошего дня!', 'Goodbye!', 'До свидания!', 'happy'],
                ['Thanks. Bye.', 'Спасибо. Пока.', 'Bye!', 'Пока!', 'neutral'],
                ['Okay.', 'Ладно.', 'Goodbye.', 'До свидания.', 'neutral', 'Можно сказать «thank you».']])
        ]),

        S('max_water', 'A1', 'Бутылка воды', '💧', 'max', ['water', 'thirsty', 'drink', 'cold', 'bottle'], [
            T('Hi! You look tired. Are you thirsty?', 'Привет! Ты выглядишь усталым. Ты хочешь пить?', 'happy', [
                ['Hi, Max! Yes, I am thirsty.', 'Привет, Макс! Да, я хочу пить.', 'Let me help you.', 'Давай я помогу.', 'happy'],
                ['Yes, a little.', 'Да, немного.', 'Okay, we can fix that.', 'Хорошо, это можно исправить.', 'neutral'],
                ['No. Leave me alone.', 'Нет. Оставь меня в покое.', 'Oh, sorry. I only wanted to help.', 'Ох, прости. Я только хотел помочь.', 'sad', 'Резко отвечать на заботу невежливо.']]),
            T('Do you want cold water or warm water?', 'Ты хочешь холодную воду или тёплую?', 'neutral', [
                ['Cold water, please.', 'Холодную воду, пожалуйста.', 'Cold water. Here you go.', 'Холодная вода. Держи.', 'happy'],
                ['Warm water.', 'Тёплую воду.', 'Okay, warm water.', 'Хорошо, тёплую воду.', 'neutral'],
                ['Any water.', 'Любую воду.', 'Cold, then.', 'Тогда холодную.', 'neutral', 'Можно назвать, какую хочешь.']]),
            T('How much water do you drink every day?', 'Сколько воды ты пьёшь каждый день?', 'neutral', [
                ['I drink two bottles every day.', 'Я пью две бутылки каждый день.', 'Very good!', 'Очень хорошо!', 'happy'],
                ['One bottle.', 'Одну бутылку.', 'Try to drink more.', 'Попробуй пить больше.', 'neutral'],
                ['I do not drink water.', 'Я не пью воду.', 'Oh no! Water is important.', 'Ой! Вода важна.', 'surprised', 'Честно, но тренер расстроится.']]),
            T('Water is good for you. Do you like tea or juice?', 'Вода полезна. Ты любишь чай или сок?', 'happy', [
                ['I like tea. I drink it in the morning.', 'Я люблю чай. Я пью его утром.', 'Tea is good, too.', 'Чай тоже хорошо.', 'happy'],
                ['Juice.', 'Сок.', 'Okay. Not too sweet, please.', 'Хорошо. Только не слишком сладкий.', 'neutral'],
                ['I like cola.', 'Я люблю колу.', 'Hmm, cola has a lot of sugar.', 'Хм, в коле много сахара.', 'surprised', 'Тренер посоветует поменьше сладкого.']]),
            T('Great! Take this bottle. See you tomorrow!', 'Отлично! Возьми эту бутылку. До завтра!', 'happy', [
                ['Thank you, Max! See you tomorrow!', 'Спасибо, Макс! До завтра!', 'Bye! Drink a lot!', 'Пока! Пей побольше!', 'happy'],
                ['Thanks. Bye.', 'Спасибо. Пока.', 'Bye!', 'Пока!', 'neutral'],
                ['I do not need it.', 'Мне это не нужно.', 'Okay. Take care.', 'Хорошо. Береги себя.', 'sad', 'Отказ от подарка может обидеть.']])
        ]),

        S('rosa_garden', 'A1', 'В саду у Розы', '🌷', 'rosa', ['flower', 'garden', 'red', 'beautiful', 'tea'], [
            T('Hello, dear! Welcome to my garden.', 'Здравствуй, дорогой! Добро пожаловать в мой сад.', 'happy', [
                ['Hello, Rosa! Your garden is beautiful.', 'Здравствуйте, Роза! Ваш сад красивый.', 'Thank you, dear! I love my flowers.', 'Спасибо, дорогой! Я люблю свои цветы.', 'happy'],
                ['Hello. Nice garden.', 'Здравствуйте. Хороший сад.', 'Thank you.', 'Спасибо.', 'neutral'],
                ['Hello. It is small.', 'Здравствуйте. Он маленький.', 'Yes, but I like it.', 'Да, но он мне нравится.', 'sad', 'Лучше сказать что-то приятное.']]),
            T('Look at these flowers. They are red. Do you like them?', 'Посмотри на эти цветы. Они красные. Тебе они нравятся?', 'happy', [
                ['Yes, I like them. Red flowers are beautiful.', 'Да, мне нравятся. Красные цветы красивые.', 'Me too! Red is my favourite colour.', 'Мне тоже! Красный мой любимый цвет.', 'happy'],
                ['Yes, they are nice.', 'Да, они хорошие.', 'I am glad.', 'Я рада.', 'neutral'],
                ['I like blue flowers more.', 'Мне больше нравятся синие цветы.', 'Oh, I have blue flowers, too.', 'О, у меня есть и синие.', 'surprised', 'Честно, но можно начать с похвалы.']]),
            T('What is your favourite flower?', 'Какой твой любимый цветок?', 'neutral', [
                ['My favourite flower is a rose.', 'Мой любимый цветок роза.', 'A rose! Like my name.', 'Роза! Как моё имя.', 'happy'],
                ['A yellow flower.', 'Жёлтый цветок.', 'Yellow is nice and bright.', 'Жёлтый приятный и яркий.', 'neutral'],
                ['I have no favourite flower.', 'У меня нет любимого цветка.', 'Oh. That is okay.', 'О. Ничего.', 'neutral', 'Можно придумать любой цветок.']]),
            T('Would you like a cup of tea in the garden?', 'Хочешь чашку чая в саду?', 'happy', [
                ['Yes, please. Tea with milk, please.', 'Да, пожалуйста. Чай с молоком, пожалуйста.', 'With milk. I will make it now.', 'С молоком. Сейчас сделаю.', 'happy'],
                ['Yes, tea.', 'Да, чай.', 'Sit here, dear.', 'Садись здесь, дорогой.', 'neutral'],
                ['No. I do not like tea.', 'Нет. Я не люблю чай.', 'Oh, I have juice, too.', 'О, у меня есть и сок.', 'sad', 'Можно предложить: «juice, please».']]),
            T('Here is your tea. Here is a flower for you, too.', 'Вот твой чай. И вот цветок для тебя.', 'happy', [
                ['Thank you, Rosa! You are very kind.', 'Спасибо, Роза! Вы очень добрая.', 'You are welcome, dear.', 'Пожалуйста, дорогой.', 'happy'],
                ['Thank you.', 'Спасибо.', 'You are welcome.', 'Пожалуйста.', 'neutral'],
                ['A flower? What for?', 'Цветок? Зачем?', 'It is a gift, dear.', 'Это подарок, дорогой.', 'surprised', 'Подарок лучше принять с «thank you».']])
        ]),

        S('leo_directions', 'A1', 'Где вокзал?', '🧭', 'leo', ['left', 'right', 'straight', 'near', 'street'], [
            T('Hello! Can I help you?', 'Здравствуйте! Могу вам помочь?', 'happy', [
                ['Hello! Yes, please. Where is the station?', 'Здравствуйте! Да, пожалуйста. Где вокзал?', 'The station is near. I can show you.', 'Вокзал рядом. Я могу показать.', 'happy'],
                ['Where is the station?', 'Где вокзал?', 'It is near here.', 'Он недалеко отсюда.', 'neutral'],
                ['Station. Where?', 'Вокзал. Где?', 'Please say it again, slowly.', 'Скажите ещё раз, медленно.', 'surprised', 'Лучше строить целое предложение.']]),
            T('Go straight. Then turn left at the bank.', 'Идите прямо. Потом поверните налево у банка.', 'neutral', [
                ['Straight, then left at the bank. Thank you!', 'Прямо, потом налево у банка. Спасибо!', 'Yes, that is right!', 'Да, всё верно!', 'happy'],
                ['Straight and left. Okay.', 'Прямо и налево. Хорошо.', 'Yes.', 'Да.', 'neutral'],
                ['I do not understand.', 'Я не понимаю.', 'Okay, I will say it again.', 'Хорошо, повторю.', 'neutral', 'Лучше вежливо попросить повторить.']]),
            T('Then go on the street. The station is on the right.', 'Потом идите по улице. Вокзал справа.', 'happy', [
                ['On the right. Is it far?', 'Справа. Это далеко?', 'No, only five minutes.', 'Нет, всего пять минут.', 'happy'],
                ['On the right. Okay.', 'Справа. Хорошо.', 'Good.', 'Хорошо.', 'neutral'],
                ['Right or left? I forget.', 'Справа или слева? Я забыл.', 'Right. Not left.', 'Справа. Не слева.', 'surprised', 'Можно попросить повторить: «Please say again».']]),
            T('Do you need a taxi or a bus?', 'Вам нужно такси или автобус?', 'neutral', [
                ['A bus, please. Where is the bus stop?', 'Автобус, пожалуйста. Где остановка?', 'The bus stop is over there.', 'Остановка вон там.', 'happy'],
                ['I can walk.', 'Я могу пойти пешком.', 'Good. It is a nice day.', 'Хорошо. Сегодня хороший день.', 'neutral'],
                ['A taxi. Quick!', 'Такси. Быстро!', 'Okay, okay. Please wait.', 'Хорошо, хорошо. Подождите.', 'sad', 'Лучше сказать «please».']]),
            T('Have a nice trip! Goodbye!', 'Приятной поездки! До свидания!', 'happy', [
                ['Thank you very much! Goodbye!', 'Большое спасибо! До свидания!', 'Goodbye!', 'До свидания!', 'happy'],
                ['Thanks. Bye.', 'Спасибо. Пока.', 'Bye.', 'Пока.', 'neutral'],
                ['Okay.', 'Ладно.', 'Goodbye.', 'До свидания.', 'neutral', 'Короткое «okay» без «thank you».']])
        ]),

        S('sofia_plant', 'A1', 'Мой первый цветок', '🌱', 'sofia', ['plant', 'water', 'sun', 'pot', 'green'], [
            T('Hi! Do you like plants?', 'Привет! Ты любишь растения?', 'happy', [
                ['Hi, Sofia! Yes, I like plants.', 'Привет, София! Да, я люблю растения.', 'Great! I have a small plant for you.', 'Здорово! У меня есть для тебя маленькое растение.', 'happy'],
                ['Yes, a little.', 'Да, немного.', 'Good. Let me show you.', 'Хорошо. Давай покажу.', 'neutral'],
                ['No. Plants are boring.', 'Нет. Растения скучные.', 'Oh... but they are alive!', 'Ох... но они же живые!', 'sad', 'Не стоит так говорить биологу.']]),
            T('This is a small green plant. It is in a pot.', 'Это маленькое зелёное растение. Оно в горшке.', 'neutral', [
                ['It is nice. What is its name?', 'Оно красивое. Как оно называется?', 'It is a basil. You can eat it.', 'Это базилик. Его можно есть.', 'happy'],
                ['It is green and small.', 'Оно зелёное и маленькое.', 'Yes, it is.', 'Да, так и есть.', 'neutral'],
                ['It looks like grass.', 'Оно похоже на траву.', 'Ha, a little. But it is basil.', 'Ха, немного. Но это базилик.', 'surprised', 'Честно, но не очень вежливо.']]),
            T('A plant needs water. Water it two times a week. Okay?', 'Растению нужна вода. Поливай его два раза в неделю. Хорошо?', 'neutral', [
                ['Okay. Two times a week. I will remember.', 'Хорошо. Два раза в неделю. Я запомню.', 'Very good!', 'Очень хорошо!', 'happy'],
                ['Two times. Okay.', 'Два раза. Хорошо.', 'Good.', 'Хорошо.', 'neutral'],
                ['Every day is better.', 'Каждый день лучше.', 'No, too much water is bad.', 'Нет, слишком много воды вредно.', 'surprised', 'Не спорьте с экспертом без причины.']]),
            T('A plant needs sun, too. Put it near the window.', 'Растению нужно и солнце. Поставь его у окна.', 'happy', [
                ['Near the window. I understand, thank you.', 'У окна. Понимаю, спасибо.', 'You are a good student!', 'Ты хороший ученик!', 'happy'],
                ['Near the window. Okay.', 'У окна. Хорошо.', 'Yes.', 'Да.', 'neutral'],
                ['My window is dark.', 'Моё окно тёмное.', 'Then put it in a bright room.', 'Тогда поставь в светлую комнату.', 'neutral', 'Можно спросить совета вежливо.']]),
            T('Take the plant home. Be kind to it!', 'Забери растение домой. Будь добр к нему!', 'happy', [
                ['Thank you, Sofia! I will be kind. Bye!', 'Спасибо, София! Я буду добр. Пока!', 'Bye! Send me a photo!', 'Пока! Пришли мне фото!', 'happy'],
                ['Thanks. Bye.', 'Спасибо. Пока.', 'Bye.', 'Пока.', 'neutral'],
                ['I may forget it.', 'Я могу про него забыть.', 'Please do not! Use a reminder.', 'Пожалуйста, не забывай! Поставь напоминание.', 'sad', 'Честно, но обидно для заботливой Софии.']])
        ]),

        S('kristofer_bike', 'A1', 'Сломанный велосипед', '🚲', 'kristofer', ['bike', 'wheel', 'broken', 'fix', 'tomorrow'], [
            T('Hello! What is the problem?', 'Здравствуйте! В чём проблема?', 'neutral', [
                ['Hello! My bike is broken. Can you help me?', 'Здравствуйте! Мой велосипед сломан. Вы можете помочь?', 'Yes, of course. Let me look.', 'Да, конечно. Давайте посмотрю.', 'happy'],
                ['My bike is broken.', 'Мой велосипед сломан.', 'Okay. Show me.', 'Хорошо. Покажите.', 'neutral'],
                ['Fix it. Now.', 'Почините. Сейчас.', 'Please be polite. I am looking.', 'Будьте вежливы, пожалуйста. Я смотрю.', 'sad', 'Приказ без «please» звучит грубо.']]),
            T('I see. The wheel is broken. Is it a new bike?', 'Понятно. Колесо сломано. Это новый велосипед?', 'neutral', [
                ['No, it is old. I have it for two years.', 'Нет, он старый. Он у меня два года.', 'Okay. Old bikes are good, too.', 'Хорошо. Старые велосипеды тоже хороши.', 'happy'],
                ['It is old.', 'Он старый.', 'Okay.', 'Хорошо.', 'neutral'],
                ['Yes. Why do you ask?', 'Да. Почему вы спрашиваете?', 'I ask because I want to fix it well.', 'Спрашиваю, чтобы хорошо починить.', 'surprised', 'Вопросы мастера помогают, не обижайтесь.']]),
            T('I can fix it. It is twenty dollars. Is that okay?', 'Я могу починить. Это двадцать долларов. Вас устраивает?', 'neutral', [
                ['Yes, that is okay. Thank you!', 'Да, устраивает. Спасибо!', 'Good. I will start now.', 'Хорошо. Начну сейчас.', 'happy'],
                ['Okay. Twenty dollars.', 'Хорошо. Двадцать долларов.', 'Good.', 'Хорошо.', 'neutral'],
                ['Too much. Ten dollars.', 'Слишком много. Десять долларов.', 'No. Fifteen is the lowest.', 'Нет. Пятнадцать самая низкая цена.', 'sad', 'Можно торговаться вежливо: «Can you do fifteen?».']]),
            T('It is ready tomorrow at ten. Can you come then?', 'Будет готово завтра в десять. Вы можете прийти?', 'happy', [
                ['Yes, I can. See you tomorrow at ten.', 'Да, могу. До встречи завтра в десять.', 'Great. See you!', 'Отлично. До встречи!', 'happy'],
                ['At ten. Okay.', 'В десять. Хорошо.', 'Good.', 'Хорошо.', 'neutral'],
                ['Today, please. I need it now.', 'Сегодня, пожалуйста. Мне нужен он сейчас.', 'Sorry, today is not possible.', 'Простите, сегодня невозможно.', 'sad', 'Быстро можно просить, но принять отказ.']]),
            T('Here is your bike. It is good now.', 'Вот ваш велосипед. Теперь он в порядке.', 'happy', [
                ['It is great! Thank you very much, Christopher!', 'Отлично! Большое спасибо, Кристофер!', 'You are welcome. Ride safe!', 'Пожалуйста. Езжайте осторожно!', 'happy'],
                ['Thanks. Here is the money.', 'Спасибо. Вот деньги.', 'Thank you.', 'Спасибо.', 'neutral'],
                ['Is it really good?', 'Он точно в порядке?', 'Yes. I always do good work.', 'Да. Я всегда хорошо работаю.', 'sad', 'Сомнение после работы обижает мастера.']])
        ]),

        S('karl_phone', 'A1', 'Новый телефон', '📱', 'karl', ['phone', 'new', 'battery', 'screen', 'number'], [
            T('Hello! I am Karl. Do you want a new phone?', 'Здравствуйте! Я Карл. Вы хотите новый телефон?', 'happy', [
                ['Hello, Karl! Yes, I want a new phone.', 'Здравствуйте, Карл! Да, я хочу новый телефон.', 'Good. Let me show you some phones.', 'Хорошо. Давайте покажу несколько телефонов.', 'happy'],
                ['Yes, a new phone.', 'Да, новый телефон.', 'Okay. Come here.', 'Хорошо. Идите сюда.', 'neutral'],
                ['My phone is bad. Give me a new one.', 'Мой телефон плохой. Дайте новый.', 'I need to ask some questions first.', 'Сначала мне нужно задать несколько вопросов.', 'surprised', 'Просить так нельзя, лучше вежливо.']]),
            T('This phone has a big screen. Do you like it?', 'У этого телефона большой экран. Он вам нравится?', 'neutral', [
                ['Yes, I like it. The screen is very nice.', 'Да, нравится. Экран очень хороший.', 'It is a good phone.', 'Это хороший телефон.', 'happy'],
                ['It is big.', 'Он большой.', 'Yes. Do you want a smaller one?', 'Да. Хотите поменьше?', 'neutral'],
                ['Too big. I do not like it.', 'Слишком большой. Мне не нравится.', 'Okay. I have a small one.', 'Хорошо. У меня есть маленький.', 'neutral', 'Честно, можно сказать мягче.']]),
            T('This phone has a good battery. It works two days.', 'У этого телефона хорошая батарея. Он работает два дня.', 'happy', [
                ['Two days! That is great. How much is it?', 'Два дня! Это здорово. Сколько он стоит?', 'It is two hundred dollars.', 'Он стоит двести долларов.', 'happy'],
                ['Good. How much?', 'Хорошо. Сколько стоит?', 'Two hundred dollars.', 'Двести долларов.', 'neutral'],
                ['I do not care about the battery.', 'Мне всё равно на батарею.', 'Okay. What do you care about?', 'Хорошо. А что вам важно?', 'neutral', 'Лучше сказать, что важно.']]),
            T('Do you want a black phone or a white phone?', 'Вы хотите чёрный телефон или белый?', 'neutral', [
                ['A black phone, please.', 'Чёрный телефон, пожалуйста.', 'Black. Good choice.', 'Чёрный. Хороший выбор.', 'happy'],
                ['White.', 'Белый.', 'Okay, white.', 'Хорошо, белый.', 'neutral'],
                ['Any colour.', 'Любой цвет.', 'Then I choose black.', 'Тогда выберу чёрный.', 'neutral', 'Можно выбрать самому.']]),
            T('Here is your new phone. What is your phone number?', 'Вот ваш новый телефон. Какой у вас номер телефона?', 'happy', [
                ['Thank you! My number is five five five, one two three four.', 'Спасибо! Мой номер пять пять пять, один два три четыре.', 'Thank you. I will write it.', 'Спасибо. Запишу.', 'happy'],
                ['Thanks. My number is 555-1234.', 'Спасибо. Мой номер 555-1234.', 'Okay.', 'Хорошо.', 'neutral'],
                ['Why do you want my number?', 'Зачем вам мой номер?', 'It is for the shop papers.', 'Это для документов магазина.', 'surprised', 'Вопрос можно задать, но спокойнее.']])
        ]),

        S('zara_colours', 'A1', 'Цвета и краски', '🎨', 'zara', ['colour', 'blue', 'yellow', 'paint', 'draw'], [
            T('Hello! I am Zara. I am a painter. What is your name?', 'Здравствуйте! Я Зара. Я художница. Как вас зовут?', 'happy', [
                ['Hello, Zara! My name is Bo. Nice to meet you.', 'Здравствуйте, Зара! Меня зовут Бо. Приятно познакомиться.', 'Nice to meet you, too!', 'Мне тоже приятно!', 'happy'],
                ['I am Bo.', 'Я Бо.', 'Hello, Bo.', 'Здравствуйте, Бо.', 'neutral'],
                ['Bo. Why?', 'Бо. Почему?', 'I only want to know your name.', 'Я просто хочу узнать ваше имя.', 'surprised', 'Вопрос «why?» звучит недружелюбно.']]),
            T('Look! This is a blue picture. Do you like blue?', 'Смотрите! Это синяя картина. Вам нравится синий цвет?', 'happy', [
                ['Yes, I like blue. It is like the sea.', 'Да, мне нравится синий. Он как море.', 'Yes! It is the sea.', 'Да! Это море.', 'happy'],
                ['Yes, it is nice.', 'Да, красиво.', 'Thank you.', 'Спасибо.', 'neutral'],
                ['No. I do not like blue.', 'Нет. Мне не нравится синий.', 'Oh. Maybe you like yellow.', 'О. Может, вам нравится жёлтый.', 'sad', 'Честно, но без интереса к работе.']]),
            T('This is a yellow picture. It is a sun. What colour do you like?', 'Это жёлтая картина. Это солнце. Какой цвет вам нравится?', 'neutral', [
                ['I like green. It is a nice colour.', 'Мне нравится зелёный. Это красивый цвет.', 'Green is nice. Like a tree.', 'Зелёный красивый. Как дерево.', 'happy'],
                ['Red.', 'Красный.', 'Red is strong and warm.', 'Красный сильный и тёплый.', 'neutral'],
                ['I do not know.', 'Я не знаю.', 'It is okay. Look at the colours.', 'Ничего. Посмотрите на цвета.', 'neutral', 'Лучше назвать любой цвет.']]),
            T('Do you want to draw? Here is a pencil and paper.', 'Вы хотите порисовать? Вот карандаш и бумага.', 'happy', [
                ['Yes, please! I will draw a house.', 'Да, пожалуйста! Я нарисую дом.', 'A house! Very good.', 'Дом! Очень хорошо.', 'happy'],
                ['Okay. I will try.', 'Хорошо. Я попробую.', 'Good.', 'Хорошо.', 'neutral'],
                ['I cannot draw.', 'Я не умею рисовать.', 'Everyone can. Try!', 'Все умеют. Попробуйте!', 'surprised', 'Можно сказать «I will try».']]),
            T('Your picture is nice! Can I keep it?', 'Ваша картинка красивая! Можно оставить её себе?', 'happy', [
                ['Yes, you can. It is a gift for you.', 'Да, можно. Это подарок для вас.', 'Thank you! I will put it on the wall.', 'Спасибо! Я повешу её на стену.', 'happy'],
                ['Yes. Okay.', 'Да. Хорошо.', 'Thank you.', 'Спасибо.', 'neutral'],
                ['No. It is bad.', 'Нет. Она плохая.', 'No, it is good! Please give it to me.', 'Нет, она хорошая! Пожалуйста, отдайте мне.', 'sad', 'Не стоит ругать собственную работу.']])
        ]),

        S('robert_hello', 'A1', 'Первый день на работе', '👋', 'robert', ['office', 'manager', 'work', 'welcome', 'desk'], [
            T('Good morning! Welcome to our office. I am Robert, the manager.', 'Доброе утро! Добро пожаловать в наш офис. Я Роберт, менеджер.', 'happy', [
                ['Good morning, Robert! I am Bo. Nice to meet you.', 'Доброе утро, Роберт! Я Бо. Приятно познакомиться.', 'Nice to meet you, Bo!', 'Приятно познакомиться, Бо!', 'happy'],
                ['Good morning. I am Bo.', 'Доброе утро. Я Бо.', 'Welcome, Bo.', 'Добро пожаловать, Бо.', 'neutral'],
                ['Hi.', 'Привет.', 'Hello. Please come in.', 'Здравствуйте. Проходите.', 'neutral', 'С менеджером лучше поздороваться полностью.']]),
            T('This is your desk. Do you like it?', 'Это ваш стол. Он вам нравится?', 'neutral', [
                ['Yes, it is very nice. Thank you!', 'Да, очень хороший. Спасибо!', 'Good. I hope you are happy here.', 'Хорошо. Надеюсь, вам здесь будет приятно.', 'happy'],
                ['It is okay.', 'Нормальный.', 'Good.', 'Хорошо.', 'neutral'],
                ['It is small.', 'Он маленький.', 'Yes, but the window is nice.', 'Да, но окно приятное.', 'sad', 'Критика в первый день не лучший старт.']]),
            T('We start work at nine. We have lunch at one. Is that okay?', 'Мы начинаем работать в девять. Обед в час. Вас это устраивает?', 'neutral', [
                ['Yes, that is okay. I can be here at nine.', 'Да, устраивает. Я могу быть здесь в девять.', 'Great. Be on time, please.', 'Отлично. Приходите вовремя, пожалуйста.', 'happy'],
                ['Nine and one. Okay.', 'Девять и час. Хорошо.', 'Yes.', 'Да.', 'neutral'],
                ['Nine is early.', 'Девять рано.', 'Many people start at nine.', 'Многие начинают в девять.', 'sad', 'Жалоба в первый день нежелательна.']]),
            T('Here is your computer. Can you use a computer?', 'Вот ваш компьютер. Вы умеете пользоваться компьютером?', 'neutral', [
                ['Yes, I can. I use a computer every day.', 'Да, умею. Я пользуюсь компьютером каждый день.', 'That is good.', 'Это хорошо.', 'happy'],
                ['A little. Can you help me?', 'Немного. Можете мне помочь?', 'Yes, of course.', 'Да, конечно.', 'neutral'],
                ['No. I do not like computers.', 'Нет. Я не люблю компьютеры.', 'Hmm. We use them a lot here.', 'Хм. Мы часто ими пользуемся.', 'surprised', 'Честно, но в офисе это проблема.']]),
            T('That is all for today. Do you have any questions?', 'На сегодня всё. Есть вопросы?', 'happy', [
                ['No questions. Thank you, Robert. See you tomorrow!', 'Вопросов нет. Спасибо, Роберт. До завтра!', 'See you tomorrow, Bo!', 'До завтра, Бо!', 'happy'],
                ['No. Thanks. Bye.', 'Нет. Спасибо. Пока.', 'Goodbye.', 'До свидания.', 'neutral'],
                ['No. I want to go home.', 'Нет. Я хочу домой.', 'Okay. See you tomorrow.', 'Хорошо. До завтра.', 'sad', 'Прямо, но невежливо.']])
        ]),

        S('oliver_book', 'A1', 'Старая книга', '📖', 'oliver', ['book', 'old', 'page', 'read', 'story'], [
            T('Hello, young friend. Do you like books?', 'Здравствуй, юный друг. Ты любишь книги?', 'happy', [
                ['Hello, Professor! Yes, I like books.', 'Здравствуйте, профессор! Да, я люблю книги.', 'Wonderful! I have an old book for you.', 'Чудесно! У меня есть старая книга для вас.', 'happy'],
                ['Yes, a little.', 'Да, немного.', 'Good. Come and see.', 'Хорошо. Идите посмотреть.', 'neutral'],
                ['No. Books are boring.', 'Нет. Книги скучные.', 'Oh dear. Maybe this one is not boring.', 'Ох. Может, эта не скучная.', 'sad', 'Профессору такое лучше не говорить.']]),
            T('This book is very old. It is a hundred years old.', 'Эта книга очень старая. Ей сто лет.', 'neutral', [
                ['A hundred years! That is very old. It is beautiful.', 'Сто лет! Это очень старо. Она красивая.', 'Yes. Be careful with it.', 'Да. Обращайтесь с ней осторожно.', 'happy'],
                ['It is old.', 'Она старая.', 'Yes, it is.', 'Да.', 'neutral'],
                ['It is dirty.', 'Она грязная.', 'It is old, not dirty. Be kind.', 'Она старая, а не грязная. Будьте добры.', 'sad', 'Грубо о ценной книге.']]),
            T('Look at the first page. There is a picture of a house.', 'Посмотрите на первую страницу. Там картинка дома.', 'happy', [
                ['I see it. The house is big. It is a nice picture.', 'Я вижу. Дом большой. Красивая картинка.', 'Yes. It is the old city library.', 'Да. Это старая городская библиотека.', 'happy'],
                ['I see a house.', 'Я вижу дом.', 'Good.', 'Хорошо.', 'neutral'],
                ['I do not see it.', 'Я не вижу.', 'Here. Look at the top of the page.', 'Вот. Смотрите на верх страницы.', 'neutral', 'Можно попросить показать вежливо.']]),
            T('Can you read this word? It is "story".', 'Вы можете прочитать это слово? Это «story».', 'neutral', [
                ['Story. I like stories. Can I read the book?', 'Story. Я люблю истории. Можно прочитать книгу?', 'Yes, you can read it here.', 'Да, можете прочитать её здесь.', 'happy'],
                ['Story. It is easy.', 'Story. Это легко.', 'Very good.', 'Очень хорошо.', 'neutral'],
                ['No. It is hard.', 'Нет. Это трудно.', 'Try again, slowly.', 'Попробуйте ещё раз, медленно.', 'neutral', 'Лучше попытаться.']]),
            T('Thank you for visiting. Come again, and bring a friend.', 'Спасибо, что пришли. Приходите снова и приведите друга.', 'happy', [
                ['Thank you, Professor! I will come again. Goodbye!', 'Спасибо, профессор! Я приду снова. До свидания!', 'Goodbye, my friend!', 'До свидания, мой друг!', 'happy'],
                ['Thanks. Bye.', 'Спасибо. Пока.', 'Goodbye.', 'До свидания.', 'neutral'],
                ['Maybe. I do not know.', 'Может быть. Не знаю.', 'Of course. Take care.', 'Конечно. Берегите себя.', 'sad', 'Холодный отказ после тёплого приглашения.']])
        ]),

        S('robert_lunch', 'A2', 'Обед с коллегами', '🥪', 'robert', ['lunch', 'menu', 'colleague', 'order', 'sandwich'], [
            T('Hi! It is lunchtime. Do you want to have lunch with us?', 'Привет! Время обеда. Хотите пообедать с нами?', 'happy', [
                ['Yes, thank you. That sounds nice. Where do you usually go?', 'Да, спасибо. Звучит приятно. Куда вы обычно ходите?', 'We go to a small café near the office.', 'Мы ходим в маленькое кафе возле офиса.', 'happy'],
                ['Yes, okay.', 'Да, хорошо.', 'Great. Let us go.', 'Отлично. Пойдёмте.', 'neutral'],
                ['No. I have my own lunch.', 'Нет. У меня свой обед.', 'Okay. Maybe next time.', 'Хорошо. Может, в следующий раз.', 'sad', 'Можно отказаться вежливее, с благодарностью.']]),
            T('Here is the menu. What would you like to eat?', 'Вот меню. Что бы вы хотели съесть?', 'neutral', [
                ['I would like a chicken sandwich and a salad, please.', 'Я бы хотел сэндвич с курицей и салат, пожалуйста.', 'A good choice. I will have the same.', 'Хороший выбор. Я возьму то же самое.', 'happy'],
                ['A sandwich, please.', 'Сэндвич, пожалуйста.', 'Okay. A sandwich.', 'Хорошо. Сэндвич.', 'neutral'],
                ['Whatever. I am not hungry.', 'Что угодно. Я не голоден.', 'You should eat something.', 'Вам стоит что-нибудь поесть.', 'surprised', 'Безразличие звучит невежливо.']]),
            T('What do you do at the weekend? I usually go to the cinema.', 'Что вы делаете на выходных? Я обычно хожу в кино.', 'happy', [
                ['I like to walk in the park and meet my friends. Sometimes I watch films, too.', 'Я люблю гулять в парке и встречаться с друзьями. Иногда тоже смотрю фильмы.', 'Nice! We can go to the cinema together.', 'Здорово! Мы можем сходить в кино вместе.', 'happy'],
                ['I stay at home and rest.', 'Я остаюсь дома и отдыхаю.', 'That is good, too.', 'Это тоже хорошо.', 'neutral'],
                ['Nothing special. Why do you ask?', 'Ничего особенного. Зачем вы спрашиваете?', 'I am just making conversation.', 'Я просто поддерживаю разговор.', 'surprised', 'Вопрос «why?» кажется недоверчивым.']]),
            T('Let us pay. The bill is twelve dollars each. Is that okay?', 'Давайте заплатим. Счёт по двенадцать долларов с каждого. Это нормально?', 'neutral', [
                ['Yes, that is fine. Here are twelve dollars. Thanks for inviting me.', 'Да, нормально. Вот двенадцать долларов. Спасибо, что пригласили.', 'You are welcome. I am glad you came.', 'Пожалуйста. Рад, что вы пришли.', 'happy'],
                ['Okay. Here is the money.', 'Хорошо. Вот деньги.', 'Thank you.', 'Спасибо.', 'neutral'],
                ['Twelve? The food was not good.', 'Двенадцать? Еда была не очень.', 'Oh, I am sorry you did not like it.', 'О, мне жаль, что вам не понравилось.', 'sad', 'Критика после приглашения неприятна.']]),
            T('Lunch is over. Shall we go back to work?', 'Обед закончился. Вернёмся к работе?', 'happy', [
                ['Yes, let us go. That was a nice lunch. See you in the office.', 'Да, пойдёмте. Это был приятный обед. Увидимся в офисе.', 'See you, Bo. Have a good afternoon.', 'До встречи, Бо. Хорошего дня.', 'happy'],
                ['Okay, let us go.', 'Хорошо, пойдёмте.', 'Good.', 'Хорошо.', 'neutral'],
                ['Already? I want to rest more.', 'Уже? Я хочу ещё отдохнуть.', 'Five more minutes, then.', 'Тогда ещё пять минут.', 'neutral', 'Честно, но немного капризно.']])
        ]),

        S('oliver_museum_a2', 'A2', 'В музее с профессором', '🗿', 'oliver', ['museum', 'ancient', 'statue', 'ticket', 'guide'], [
            T('Welcome to the museum! Do you have a ticket?', 'Добро пожаловать в музей! У вас есть билет?', 'happy', [
                ['Hello, Professor! Yes, I have a ticket. Here it is.', 'Здравствуйте, профессор! Да, у меня есть билет. Вот он.', 'Thank you. Please come in.', 'Спасибо. Проходите, пожалуйста.', 'happy'],
                ['Yes. Here.', 'Да. Вот.', 'Thank you.', 'Спасибо.', 'neutral'],
                ['Where do I buy a ticket? Nobody told me.', 'Где купить билет? Мне никто не сказал.', 'At the desk over there, please.', 'За той стойкой, пожалуйста.', 'neutral', 'Можно спросить мягче.']]),
            T('This is an ancient statue. It is three thousand years old. What do you think?', 'Это древняя статуя. Ей три тысячи лет. Что вы думаете?', 'neutral', [
                ['It is very interesting. I cannot believe it is so old.', 'Очень интересно. Не могу поверить, что она такая старая.', 'Yes, it is amazing, is it not?', 'Да, это удивительно, правда?', 'happy'],
                ['It is big and old.', 'Она большая и старая.', 'Yes, it is.', 'Да, так и есть.', 'neutral'],
                ['It is just a stone.', 'Это просто камень.', 'It is much more than a stone, my friend.', 'Это гораздо больше, чем камень, мой друг.', 'sad', 'Невежливо о предмете страсти профессора.']]),
            T('A man made it with simple tools. Can you imagine?', 'Человек сделал её простыми инструментами. Можете представить?', 'happy', [
                ['It is hard to imagine. He worked very hard. I want to know more about him.', 'Трудно представить. Он очень много работал. Хочу узнать о нём больше.', 'I will tell you his story later.', 'Я расскажу вам его историю позже.', 'happy'],
                ['Yes, it must be difficult.', 'Да, это, должно быть, трудно.', 'It was, and slow.', 'Так и было, и медленно.', 'neutral'],
                ['No. I cannot imagine it.', 'Нет. Не могу себе представить.', 'Try. It is a good exercise.', 'Попробуйте. Это хорошее упражнение.', 'neutral', 'Можно хотя бы попытаться.']]),
            T('There is a shop here. Would you like to buy a postcard of the statue?', 'Здесь есть магазин. Хотите купить открытку со статуей?', 'happy', [
                ['Yes, please. I would like two postcards, one for me and one for my friend.', 'Да, пожалуйста. Я бы хотел две открытки: одну для себя и одну для друга.', 'A good idea. They cost two dollars each.', 'Хорошая идея. Они стоят по два доллара.', 'happy'],
                ['Yes, one postcard, please.', 'Да, одну открытку, пожалуйста.', 'Here you are.', 'Вот, пожалуйста.', 'neutral'],
                ['No. I do not need it.', 'Нет. Она мне не нужна.', 'As you wish.', 'Как хотите.', 'neutral', 'Отказ можно смягчить словом «thanks».']]),
            T('Our visit is finished. Did you enjoy the museum?', 'Наш визит закончен. Вам понравился музей?', 'happy', [
                ['Yes, I enjoyed it very much. Thank you for showing me. I want to come again.', 'Да, мне очень понравилось. Спасибо, что показали. Хочу прийти снова.', 'I am very happy to hear that. Goodbye!', 'Я очень рад это слышать. До свидания!', 'happy'],
                ['Yes, it was good. Thanks.', 'Да, было хорошо. Спасибо.', 'You are welcome.', 'Пожалуйста.', 'neutral'],
                ['It was long. I am tired.', 'Было долго. Я устал.', 'I am sorry. Rest well.', 'Простите. Хорошо отдохните.', 'sad', 'Жалоба на усталость в конце экскурсии.']])
        ])
    ]);
})();
