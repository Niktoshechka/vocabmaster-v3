// dialog_scenes_3.js — сцены для персонажей без собственной темы (этап 3). Формат как в dialog_scenes_2.js.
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
        S('gym_start', 'A2', 'Первая тренировка', '🏋️', 'max', ['exercise', 'every day', 'tired', 'healthy'], [
            T('Hi! Is this your first time at the gym? How often do you want to exercise?', 'Привет! Вы в зале впервые? Как часто хотите заниматься?', 'happy', [
                ['Yes, it is my first time. I want to exercise three times a week.', 'Да, впервые. Хочу заниматься три раза в неделю.', 'Great plan! Slow and steady wins.', 'Отличный план! Медленно, но верно.', 'happy', 'Полный ответ с числом и частотой.'],
                ['Maybe. I do not know.', 'Может быть. Не знаю.', 'No problem, we will decide together.', 'Ничего, решим вместе.', 'neutral', 'Понятно, но вопрос про «как часто» остался без ответа.'],
                ['Exercise is boring. Why do I need it?', 'Спорт скучный. Зачем он мне?', 'Well... it keeps you healthy, you know.', 'Ну... он помогает быть здоровым.', 'sad', 'Грубый ответ тренеру, который хочет помочь.']]),
            T('Let us start with ten minutes of running. How do you feel?', 'Начнём с десяти минут бега. Как самочувствие?', 'neutral', [
                ['I feel a little tired, but I can continue.', 'Я немного устал, но могу продолжать.', 'Good! Drink some water first.', 'Хорошо! Сначала выпейте воды.', 'happy', 'Честно и спокойно описали состояние.'],
                ['Tired.', 'Устал.', 'Okay, let us take a short break.', 'Хорошо, сделаем короткий перерыв.', 'neutral', 'Коротко, но допустимо.'],
                ['This is too hard! Your plan is stupid!', 'Это слишком тяжело! Ваш план глупый!', 'Hey, that is not fair. I am just helping you.', 'Эй, это нечестно. Я просто помогаю.', 'angry', 'Оскорблять план не нужно, лучше попросить облегчить нагрузку.']]),
            T('Well done today! See you again on Friday?', 'Молодец сегодня! Увидимся в пятницу?', 'happy', [
                ['Yes, thank you for your help. See you on Friday!', 'Да, спасибо за помощь. До пятницы!', 'See you! Do not forget to stretch.', 'До встречи! Не забудьте растяжку.', 'happy', 'Поблагодарили и подтвердили встречу.'],
                ['Maybe.', 'Может быть.', 'Okay. Call me if you can come.', 'Хорошо. Позвоните, если сможете прийти.', 'neutral', 'Расплывчато, лучше ответить прямо.'],
                ['No. I will never come back.', 'Нет. Я никогда не вернусь.', 'Oh... I am sorry to hear that.', 'О... жаль это слышать.', 'sad', 'Резкий отказ после помощи звучит грубо.']])
        ]),
        S('recycle_talk', 'B1', 'Сортировка мусора', '♻️', 'sofia', ['recycle', 'plastic', 'environment', 'reduce'], [
            T('Hi! I am collecting signatures for a recycling project. Do you recycle at home?', 'Привет! Я собираю подписи за проект по переработке. Вы сортируете мусор дома?', 'happy', [
                ['Yes, I separate paper and plastic, but I could do more.', 'Да, я разделяю бумагу и пластик, но мог бы больше.', 'That is a good start! Every small step counts.', 'Хорошее начало! Каждый шаг важен.', 'happy', 'Честно и с готовностью улучшить.'],
                ['Not really, but I think it is a good idea.', 'Не особо, но думаю, это хорошая идея.', 'Thank you for being honest. We can help you start.', 'Спасибо за честность. Мы поможем начать.', 'neutral', 'Честно, но без желания действовать.'],
                ['No. Nature is not my problem.', 'Нет. Природа не моя проблема.', 'Everyone lives on the same planet, you know.', 'Мы все живём на одной планете.', 'angry', 'Пренебрежение к теме обижает собеседницу.']]),
            T('Plastic bags stay in nature for hundreds of years. What could we do to reduce them?', 'Пластиковые пакеты разлагаются сотни лет. Что мы можем сделать, чтобы их стало меньше?', 'surprised', [
                ['We could use cloth bags and bring our own bottles.', 'Мы могли бы использовать тканевые сумки и брать свои бутылки.', 'Exactly! Simple habits make a big difference.', 'Именно! Простые привычки решают многое.', 'happy', 'Конкретные и разумные идеи.'],
                ['I do not know. Maybe use fewer bags?', 'Не знаю. Может, использовать меньше пакетов?', 'Yes, that is the idea!', 'Да, в этом суть!', 'neutral', 'Верно, но расплывчато.'],
                ['Nothing. Plastic is cheap, so who cares?', 'Ничего. Пластик дешёвый, кому какое дело?', 'It is cheap now, but it is expensive for our planet.', 'Сейчас он дешёвый, но дорого стоит нашей планете.', 'sad', 'Безразличие к проблеме звучит грубо.']]),
            T('Would you like to sign and join our clean-up day on Saturday?', 'Хотите подписать и прийти на день уборки в субботу?', 'happy', [
                ['Of course! I will sign and bring a friend as well.', 'Конечно! Я подпишу и приведу друга.', 'Wonderful! Thank you so much!', 'Прекрасно! Большое спасибо!', 'happy', 'Согласие и дополнительная помощь.'],
                ['I will think about it. Thanks for asking.', 'Я подумаю. Спасибо, что предложили.', 'Of course, take your time.', 'Конечно, не торопитесь.', 'neutral', 'Вежливо отложили решение.'],
                ['No, I do not want to waste my Saturday.', 'Нет, не хочу тратить субботу впустую.', 'I see... Well, have a nice day.', 'Понятно... Хорошего дня.', 'sad', '«Waste» обесценивает чужой труд.']])
        ]),
        S('car_repair', 'B1', 'Сломалась машина', '🔧', 'kristofer', ['engine', 'repair', 'brake', 'cost'], [
            T('Hello! Your car is on the lift. What seems to be the problem?', 'Здравствуйте! Ваша машина на подъёмнике. В чём проблема?', 'neutral', [
                ['The engine makes a strange noise, and the brakes feel weak.', 'Двигатель странно шумит, и тормоза работают слабо.', 'Hmm, I will check both. Let me have a look.', 'Хм, проверю оба. Сейчас посмотрю.', 'neutral', 'Конкретно описали обе проблемы.'],
                ['It does not work well.', 'Она плохо работает.', 'Can you be more specific? What exactly?', 'Можете точнее? Что именно?', 'surprised', 'Слишком общо, механику нужны подробности.'],
                ['Just fix it. I do not have time to explain.', 'Просто почините. Некогда объяснять.', 'Without details it will cost you more time.', 'Без деталей это займёт больше времени.', 'angry', 'Грубый тон и отказ помочь диагностике.']]),
            T('The brake pads are worn out. I can replace them today. It will cost about two hundred dollars.', 'Тормозные колодки изношены. Могу заменить сегодня. Это будет около двухсот долларов.', 'neutral', [
                ['That sounds fair. Please replace them, and how long will it take?', 'Звучит справедливо. Пожалуйста, замените. Сколько это займёт?', 'About two hours. You can wait in the café next door.', 'Около двух часов. Можете подождать в кафе рядом.', 'happy', 'Вежливое согласие и уточнение срока.'],
                ['Is there a cheaper option?', 'Есть вариант подешевле?', 'We have cheaper pads, but they wear out faster.', 'Есть дешевле, но они быстрее изнашиваются.', 'neutral', 'Нормальный вопрос о цене.'],
                ['Two hundred? You are trying to cheat me!', 'Двести? Вы хотите меня обмануть!', 'Cheat you? I have worked here for twenty years!', 'Обмануть? Я работаю здесь двадцать лет!', 'angry', 'Обвинение без оснований оскорбляет.']]),
            T('Your car is ready. Drive carefully for the first few days, and come back if you hear any noise.', 'Ваша машина готова. Первые дни езжайте осторожно и возвращайтесь, если услышите шум.', 'happy', [
                ['Thank you, I really appreciate your work. I will drive carefully.', 'Спасибо, я очень ценю вашу работу. Буду ехать осторожно.', 'My pleasure! Have a safe trip.', 'Рад помочь! Счастливого пути.', 'happy', 'Благодарность и принятие совета.'],
                ['Okay, thanks.', 'Хорошо, спасибо.', 'No problem. Bye!', 'Не за что. Пока!', 'neutral', 'Нормально, но суховато.'],
                ['Finally! It took you too long.', 'Наконец-то! Вы слишком долго возились.', 'Well... I did my best.', 'Ну... я старался.', 'sad', 'Упрёк после хорошей работы неуместен.']])
        ]),
        S('app_support', 'B1', 'Проблема с приложением', '💻', 'karl', ['update', 'password', 'download', 'screen'], [
            T('Hi, I am Karl from tech support. What is wrong with the app?', 'Привет, я Карл из техподдержки. Что случилось с приложением?', 'happy', [
                ['It stopped working after the last update, and I cannot log in.', 'Оно перестало работать после последнего обновления, и я не могу войти.', 'I see. Let me check your account.', 'Понятно. Проверю ваш аккаунт.', 'neutral', 'Чётко: что случилось и когда.'],
                ['The app is broken.', 'Приложение сломалось.', 'Broken how? Does it crash or show an error?', 'Как именно? Оно вылетает или показывает ошибку?', 'surprised', 'Мало деталей, придётся уточнять.'],
                ['Your stupid app ruined my day!', 'Ваше дурацкое приложение испортило мне день!', 'I understand you are upset, but please stay polite.', 'Понимаю, что вы расстроены, но давайте вежливо.', 'angry', 'Оскорбления не помогают решить проблему.']]),
            T('Please try to reset your password. Did you receive the email with the link?', 'Попробуйте сбросить пароль. Вы получили письмо со ссылкой?', 'neutral', [
                ['Yes, I received it. I will click the link and choose a new password.', 'Да, получил. Перейду по ссылке и выберу новый пароль.', 'Perfect! Use a strong password, please.', 'Отлично! Используйте надёжный пароль.', 'happy', 'Подтвердили и описали следующий шаг.'],
                ['Not yet. Can you send it again?', 'Ещё нет. Можете отправить снова?', 'Sure, sending it now. Check your spam folder too.', 'Конечно, отправляю. Проверьте и папку «Спам».', 'neutral', 'Вежливая просьба о повторной отправке.'],
                ['No! Why is it so complicated?', 'Нет! Почему всё так сложно?', 'I am sorry it is confusing. I am trying to help.', 'Простите, что запутанно. Я пытаюсь помочь.', 'sad', 'Раздражение на сотрудника, а не на проблему.']]),
            T('Now the app should work. Please update to the latest version and restart your phone.', 'Теперь приложение должно работать. Обновитесь до последней версии и перезагрузите телефон.', 'happy', [
                ['It works now, thank you so much. I will update and restart.', 'Теперь работает, большое спасибо. Обновлюсь и перезагружу.', 'Great! Contact us if anything else happens.', 'Отлично! Пишите, если что-то ещё случится.', 'happy', 'Результат, благодарность и план.'],
                ['Okay.', 'Хорошо.', 'Alright, have a nice day.', 'Ладно, хорошего дня.', 'neutral', 'Слишком коротко для завершения разговора.'],
                ['It took forever. Next time answer faster.', 'Это заняло вечность. В следующий раз отвечайте быстрее.', 'We will try our best...', 'Постараемся...', 'embarrassed', 'Упрёк в конце портит впечатление.']])
        ]),
        S('gallery_visit', 'B2', 'Выставка картин', '🎨', 'zara', ['exhibition', 'inspire', 'colour', 'opinion'], [
            T('Welcome to my exhibition! Which painting caught your eye first?', 'Добро пожаловать на мою выставку! Какая картина привлекла ваше внимание первой?', 'happy', [
                ['The large blue one. The colours create a calm and mysterious mood.', 'Большая синяя. Цвета создают спокойное и загадочное настроение.', 'Thank you! That is exactly what I wanted to express.', 'Спасибо! Именно это я и хотела выразить.', 'happy', 'Конкретное и содержательное наблюдение.'],
                ['This one is nice.', 'Эта красивая.', 'Thank you. Which part do you like?', 'Спасибо. Какая часть нравится?', 'neutral', 'Вежливо, но неглубоко.'],
                ['They all look like a child painted them.', 'Всё выглядит так, будто рисовал ребёнок.', 'Interesting... I thought you came here to learn.', 'Интересно... Я думала, вы пришли чему-то научиться.', 'angry', 'Обидное сравнение оскорбляет художника.']]),
            T('I painted this one after a journey to Morocco. What does it make you feel?', 'Эту я написала после поездки в Марокко. Что она у вас вызывает?', 'neutral', [
                ['It makes me feel warm and curious. I can almost imagine the market.', 'Она вызывает тепло и любопытство. Я почти представляю рынок.', 'Wonderful! That market was my inspiration.', 'Чудесно! Этот рынок и вдохновил меня.', 'happy', 'Эмоция и образ показывают вовлечённость.'],
                ['I am not sure. Maybe I need more time to look at it.', 'Не уверен. Может, мне нужно больше времени.', 'Of course. Art needs time.', 'Конечно. Искусство требует времени.', 'neutral', 'Честно, без грубости.'],
                ['Nothing. I do not understand modern art.', 'Ничего. Я не понимаю современное искусство.', 'Well... that is one opinion.', 'Ну... это одно из мнений.', 'sad', 'Резкое «ничего» отталкивает.']]),
            T('Would you like to see my studio next week? I need honest opinions about my new series.', 'Хотите на следующей неделе увидеть мою студию? Мне нужны честные мнения о новой серии.', 'happy', [
                ['I would be honoured. I will gladly share my honest opinion.', 'Для меня честь. С радостью поделюсь честным мнением.', 'Perfect! I will send you the address.', 'Отлично! Пришлю вам адрес.', 'happy', 'Вежливое согласие с обещанием быть искренним.'],
                ['Maybe, if I am free.', 'Возможно, если буду свободен.', 'No problem. Let me know.', 'Ничего. Дайте знать.', 'neutral', 'Нейтрально, но без энтузиазма.'],
                ['Why would I give you free advice?', 'Зачем мне давать вам бесплатные советы?', 'Oh... I did not mean to offend you.', 'О... я не хотела вас обидеть.', 'sad', 'Грубо отвечать на дружеское приглашение.']])
        ]),
        S('history_debate', 'C1', 'Спор о прошлом', '📚', 'oliver', ['evidence', 'argue', 'influence', 'consequence'], [
            T('Good afternoon. Some people say history is only a list of dates. Do you agree?', 'Добрый день. Некоторые говорят, что история — просто список дат. Вы согласны?', 'neutral', [
                ['Not at all. History explains why events happened and how they shaped our lives today.', 'Совсем нет. История объясняет, почему происходили события и как они сформировали нашу жизнь.', 'Excellent! You see the causes, not only the dates.', 'Превосходно! Вы видите причины, а не только даты.', 'happy', 'Аргументированный ответ с причинами и последствиями.'],
                ['Maybe. I did not think about it much.', 'Возможно. Я не особо об этом думал.', 'Then let us think about it together.', 'Тогда подумаем вместе.', 'neutral', 'Честно, но без аргументов.'],
                ['Yes, history is boring and useless.', 'Да, история скучная и бесполезная.', 'Strong words without evidence, I am afraid.', 'Громкие слова без доказательств, боюсь.', 'angry', 'Профессор ценит аргументы, а не категоричные выпады.']]),
            T('Consider the invention of printing. What consequence did it have for ordinary people?', 'Возьмём изобретение книгопечатания. Какие последствия оно имело для обычных людей?', 'surprised', [
                ['Books became cheaper, so literacy grew and new ideas could spread quickly.', 'Книги подешевели, грамотность выросла, и новые идеи быстро распространялись.', 'Precisely. Knowledge stopped belonging to the few.', 'Именно. Знание перестало принадлежать немногим.', 'happy', 'Чёткая причинно-следственная связь.'],
                ['People could read more, I think.', 'Люди могли читать больше, думаю.', 'Correct, but can you say why that mattered?', 'Верно, но можете сказать, почему это важно?', 'neutral', 'Верно, но поверхностно.'],
                ['I never studied that. Ask someone else.', 'Я этого не изучал. Спросите кого-нибудь другого.', 'That is a pity. Curiosity is the first step.', 'Жаль. Любопытство — первый шаг.', 'sad', 'Отказ без попытки подумать.']]),
            T('We seem to disagree on one point. Would you like to defend your view with an argument?', 'Кажется, мы расходимся в одном. Не хотите защитить свою точку зрения аргументом?', 'happy', [
                ['I respect your view, but I believe the evidence supports a different conclusion.', 'Я уважаю вашу точку зрения, но считаю, что доказательства ведут к иному выводу.', 'Splendid! That is how a real debate should sound.', 'Великолепно! Вот так и должен звучать настоящий спор.', 'happy', 'Уважительное несогласие с опорой на доказательства.'],
                ['I suppose you are right.', 'Полагаю, вы правы.', 'Do not agree so quickly. Think for yourself!', 'Не соглашайтесь так быстро. Думайте сами!', 'surprised', 'Согласиться можно, но профессор хочет мысли.'],
                ['You are wrong, and that is final.', 'Вы неправы, и точка.', 'A debate without arguments is just shouting.', 'Спор без аргументов — просто крик.', 'angry', 'Категоричность без доказательств.']])
        ])
    ]);
})();
