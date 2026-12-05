// dialog_tones.js — «прямой тон» для всех сцен (VocabMaster).
// В диалогах нет правильных и неправильных ответов, есть три тона: тёплый (q:'good'), сдержанный (q:'ok'), прямой (q:'rude').
// Ключи q в данных сцен сохранены для совместимости, интерфейс показывает их как тона (см. dialogs.js, TONES).
// Этот файл заменяет третий вариант каждой реплики на прямой, но вежливый ответ: без оскорблений, зато коротко и жёстко.
// Формат: id сцены -> по одной записи на реплику: [текст, перевод, реакция, перевод реакции, эмоция, пояснение].
// Подключается после dialog_scenes_3.js и перед dialogs.js.
(function () {
    'use strict';
    const DIRECT = {
        cafe_tea: [
            ['Tea. Quickly, please. I am in a hurry.', 'Чай. Быстро, пожалуйста. Я спешу.', 'Sure, one tea. It will be ready in a minute.', 'Конечно, один чай. Будет готов через минуту.', 'neutral', 'Коротко и по делу, но без приветствия: просьба ясна, настроение у собеседницы сдержанное.'],
            ['No sugar, no milk. Just the tea, please.', 'Без сахара и молока. Просто чай, пожалуйста.', 'Alright, plain tea. Simple!', 'Хорошо, просто чай. Всё просто!', 'neutral', 'Чёткий и прямой ответ. Звучит сухо, зато нет недоразумений.'],
            ['That is a bit expensive for a cup of tea.', 'Это дороговато для чашки чая.', 'I understand. Our tea comes from a small farm, so it costs more.', 'Понимаю. Наш чай с небольшой фермы, поэтому он дороже.', 'embarrassed', 'Честное мнение о цене. Можно сказать мягче: «It is a little pricey, but I will take it».'],
            ['Okay. Bye.', 'Ладно. Пока.', 'Bye! Come again.', 'До свидания! Приходите ещё.', 'neutral', 'Коротко и сдержанно, без пожеланий: допустимо, но менее тепло.']
        ],
        tourist_help: [
            ['Sorry, I am in a hurry. Ask someone else, please.', 'Извините, я спешу. Спросите, пожалуйста, кого-нибудь ещё.', 'Oh, of course. Sorry to bother you!', 'О, конечно. Простите, что побеспокоила!', 'embarrassed', 'Вежливый, но прямой отказ. Помочь можно было коротко: «Straight ahead».'],
            ['Not far. Just follow the signs.', 'Недалеко. Просто идите по указателям.', 'Thank you! I will follow the signs.', 'Спасибо! Пойду по указателям.', 'neutral', 'Информативно, но коротко и без эмоций.'],
            ['No problem. I have to go now.', 'Не за что. Мне пора идти.', 'Of course. Thanks again!', 'Конечно. Ещё раз спасибо!', 'neutral', 'Быстрое прощание: нормально, если спешите.']
        ],
        intro_meet: [
            ['Bo. Why do you ask?', 'Бо. А зачем вы спрашиваете?', 'Just being friendly! Nice to meet you, Bo.', 'Просто по-дружески! Приятно познакомиться, Бо.', 'surprised', 'Встречный вопрос звучит настороженно: так отвечают, когда не расположены к знакомству.'],
            ['Far away. Russia.', 'Далеко. Россия.', 'Wow, Russia! That is a long way from here.', 'Ого, Россия! Это далеко отсюда.', 'surprised', 'Односложно: информация есть, но разговор не развивается.'],
            ['In Moscow. I prefer not to say more.', 'В Москве. Больше говорить не хочу.', 'No problem! Thanks for sharing.', 'Без проблем! Спасибо, что рассказали.', 'embarrassed', 'Прямая граница в разговоре: допустимо, но собеседник почувствует дистанцию.']
        ],
        shop_shoes: [
            ['I am just looking. I do not need help.', 'Я просто смотрю. Помощь не нужна.', 'Of course! Let me know if you change your mind.', 'Конечно! Дайте знать, если передумаете.', 'neutral', 'Прямо обозначили границы. Для магазина это нормально, тон чуть холодный.'],
            ['These do not look good. Do you have other ones?', 'Эти не очень. Есть другие?', 'Sure, let me bring you a different pair.', 'Конечно, сейчас принесу другую пару.', 'neutral', 'Честное мнение и просьба. Можно смягчить: «I am not sure about the style».'],
            ['Fifty dollars is too much. Can you give me a discount?', 'Пятьдесят долларов слишком много. Можете сделать скидку?', 'Hmm, I can ask my manager. Maybe ten percent.', 'Хм, могу спросить управляющего. Может, десять процентов.', 'surprised', 'Прямо о цене: торговаться нормально, тон деловой.']
        ],
        doctor_visit: [
            ['Headache, fever. Please just tell me what to take.', 'Головная боль, температура. Просто скажите, что принимать.', 'Let me ask a few questions first, then we will decide.', 'Сначала задам несколько вопросов, потом решим.', 'neutral', 'Очень коротко и требовательно: врачу нужны подробности.'],
            ['Two days. I want to go back to work soon.', 'Два дня. Хочу скорее вернуться на работу.', 'I understand, but you need to get better first.', 'Понимаю, но сначала нужно поправиться.', 'neutral', 'Прямо о своих приоритетах: врач может это не одобрить.'],
            ['I have a lot of work. Can I get something stronger instead of resting?', 'У меня много работы. Можно что-то посильнее вместо отдыха?', 'Medicine helps, but rest is part of the treatment.', 'Лекарства помогают, но отдых часть лечения.', 'neutral', 'Попытка поторговаться с врачом: спокойный, но настойчивый тон.']
        ],
        train_ticket: [
            ['One ticket to London. The next train, please.', 'Один билет до Лондона. На ближайший поезд.', 'Of course. The next train is at ten.', 'Конечно. Ближайший поезд в десять.', 'neutral', 'Деловой тон без приветствия. Работает, но тепла нет.'],
            ['Platform three, ten o’clock. Okay.', 'Третья платформа, десять часов. Понятно.', 'That is right! Do not be late.', 'Верно! Не опаздывайте.', 'neutral', 'Повторили главное для проверки, без вежливых слов.'],
            ['Thanks. I hope the train is on time.', 'Спасибо. Надеюсь, поезд придёт вовремя.', 'It usually is. Have a good trip!', 'Обычно приходит. Хорошей поездки!', 'neutral', 'Лёгкое недоверие: нейтрально-прохладно.']
        ],
        hotel_checkin: [
            ['Yes. Petrov. Please be quick, I am tired.', 'Да. Петров. Побыстрее, пожалуйста, я устал.', 'Of course, sir. One moment.', 'Конечно, сэр. Одну минуту.', 'neutral', 'Прямо об усталости: ясно и честно, но без приветствия.'],
            ['A quiet room, and the best one you have.', 'Тихий номер, и лучший из тех, что у вас есть.', 'I will see what I can do, sir.', 'Посмотрю, что можно сделать, сэр.', 'neutral', 'Просьба звучит как требование. Мягче: «if it is possible».'],
            ['Yes. The lobby could be cleaner. Please tell the manager.', 'Да. Холл мог бы быть чище. Передайте управляющему.', 'I am sorry about that. I will tell the manager.', 'Сожалею. Передам управляющему.', 'embarrassed', 'Замечание высказано прямо, но спокойно: так делать обратную связь нормально.']
        ],
        restaurant_complaint: [
            ['This pasta is cold. I want a new one.', 'Паста холодная. Я хочу новую.', 'I am sorry. I will bring you a fresh one right away.', 'Простите. Сейчас принесу свежую.', 'embarrassed', 'Прямо и по делу. Не хватает «please», но проблема названа ясно.'],
            ['Thank you. I would like a discount for the delay.', 'Спасибо. Я хотел бы скидку за задержку.', 'I will ask the manager about it.', 'Я спрошу об этом управляющего.', 'neutral', 'Прямая просьба о компенсации: вежливо, но настойчиво.'],
            ['Dessert is nice, but I expected more.', 'Десерт это хорошо, но я ожидал большего.', 'I understand. I will pass your comments to the manager.', 'Понимаю. Передам ваши замечания управляющему.', 'sad', 'Честно, но неблагодарно: хороший жест остался без оценки.']
        ],
        neighbor_noise: [
            ['Your music is too loud. I cannot sleep.', 'Ваша музыка слишком громкая. Я не могу спать.', 'Oh, I am sorry. I did not realise it was so loud.', 'Ох, простите. Я не понимал, что так громко.', 'embarrassed', 'Прямо о проблеме, без смягчения: сосед смущён, но поймёт.'],
            ['I do not care how. Just turn it down after ten.', 'Мне всё равно как. Просто делайте тише после десяти.', 'Alright, I can do that.', 'Хорошо, я так могу.', 'neutral', 'Чёткое требование без компромиссов. Сосед согласится, но осадок останется.'],
            ['Okay. Just keep it quiet, please.', 'Хорошо. Только держите тише, пожалуйста.', 'I will. See you around.', 'Буду. Увидимся.', 'neutral', 'Принято, но без тепла: вы не приняли приглашение на кофе.']
        ],
        job_interview: [
            ['I have worked in marketing for five years. It is in my CV.', 'Я пять лет работаю в маркетинге. Это есть в резюме.', 'Yes, I have seen it. I would like to hear more about your work.', 'Да, я видел. Хотел бы услышать больше о вашей работе.', 'neutral', 'Прямо и кратко, но с оттенком раздражения.'],
            ['I am organised. A challenge is that I do not like meetings.', 'Я организован. Сложность в том, что я не люблю совещания.', 'I see. Meetings are a part of the job here.', 'Понятно. Здесь совещания часть работы.', 'surprised', 'Честно, но рискованно: слабая сторона звучит как нежелание работать.'],
            ['Yes. How much will I earn, and how many days off do I get?', 'Да. Сколько я буду зарабатывать и сколько у меня будет выходных?', 'We can discuss that later...', 'Это обсудим позже...', 'embarrassed', 'Вопросы о деньгах и отпуске нужны, но лучше начать с работы.']
        ],
        gym_start: [
            ['No. I do not like exercise. A doctor told me to do it.', 'Нет. Я не люблю спорт. Так сказал врач.', 'I see. Then let us start easy.', 'Понятно. Тогда начнём с лёгкого.', 'neutral', 'Честно, но без мотивации. Тренер подстроится.'],
            ['It is too hard. I want to stop.', 'Слишком тяжело. Я хочу остановиться.', 'That is okay. Let us take a break and try again later.', 'Ничего. Сделаем перерыв и попробуем позже.', 'neutral', 'Прямо о границе: тренеру важна именно такая честность.'],
            ['I am not sure I will come back.', 'Я не уверен, что вернусь.', 'That is fine. Think about it. The door is open.', 'Ничего. Подумайте. Дверь открыта.', 'sad', 'Прямой ответ без обязательств: честно, хотя тепла мало.']
        ],
        recycle_talk: [
            ['No, I do not recycle. It takes too much time.', 'Нет, я не сортирую. Это занимает слишком много времени.', 'I understand. But it can be quick with a little practice.', 'Понимаю. Но с практикой это быстро.', 'neutral', 'Честно, без смягчения: собеседница услышала, но огорчена.'],
            ['I am not sure. Bags are cheap and convenient.', 'Не знаю. Пакеты дешёвые и удобные.', 'True, but they are expensive for the planet.', 'Верно, но они дорого обходятся планете.', 'sad', 'Прямая позиция: вы выбрали удобство, а не экологию.'],
            ['Sorry, I am busy on Saturday.', 'Простите, я занят в субботу.', 'No problem. Maybe another time!', 'Без проблем. Может, в другой раз!', 'neutral', 'Вежливый отказ без обещаний.']
        ],
        car_repair: [
            ['The car does not start. Please check it quickly.', 'Машина не заводится. Проверьте её побыстрее.', 'I will start with the battery. It might take a while.', 'Начну с аккумулятора. Это может занять время.', 'neutral', 'Коротко и в приказном тоне, деталей мало.'],
            ['Two hundred is expensive. Can you reduce the price?', 'Двести дорого. Можете снизить цену?', 'I can offer a discount on the labour, but not on the parts.', 'Могу сделать скидку на работу, но не на детали.', 'surprised', 'Прямо о цене: торг уместен.'],
            ['It took a long time. Next time, please be faster.', 'Это заняло много времени. В следующий раз побыстрее, пожалуйста.', 'I understand. I will try to be faster.', 'Понимаю. Постараюсь быстрее.', 'sad', 'Жалоба вежлива, но после хорошей работы звучит прохладно.']
        ],
        app_support: [
            ['The app does not work after the update. Fix it, please.', 'Приложение не работает после обновления. Почините, пожалуйста.', 'I will look into it. Can you tell me what happens exactly?', 'Я посмотрю. Расскажете, что именно происходит?', 'neutral', 'Короткая просьба-приказ, деталей мало.'],
            ['No. I want you to reset it for me.', 'Нет. Я хочу, чтобы вы сбросили его за меня.', 'I cannot do that for security reasons, but I can guide you.', 'Я не могу этого сделать из-за безопасности, но могу провести вас по шагам.', 'neutral', 'Просьба переложить работу на другого: сотрудник объяснит ограничение.'],
            ['Fine. I hope it will not break again.', 'Хорошо. Надеюсь, оно снова не сломается.', 'I hope so too. Contact us if it does.', 'Я тоже надеюсь. Пишите, если сломается.', 'neutral', 'Скептичный тон: честно, но холодно.']
        ],
        gallery_visit: [
            ['I like the blue one. The others are not really my style.', 'Мне нравится синяя. Остальные не совсем в моём вкусе.', 'Fair enough! Taste is personal.', 'Справедливо! Вкус у каждого свой.', 'neutral', 'Честно о вкусе. Без пояснений звучит коротко.'],
            ['Honestly, I do not feel much. It is hard for me to understand.', 'Честно, я мало чувствую. Мне сложно понять.', 'That is okay. Art does not speak to everyone.', 'Ничего. Искусство говорит не со всеми.', 'neutral', 'Прямая честность: художник услышит критику, но не обидится.'],
            ['Maybe. I am not sure my opinion will help you.', 'Может быть. Не уверен, что моё мнение вам поможет.', 'Your opinion matters. Think about it.', 'Ваше мнение важно. Подумайте.', 'neutral', 'Скромно, но уклончиво.']
        ],
        history_debate: [
            ['Yes, it is mostly dates and names. I do not find it useful.', 'Да, это в основном даты и имена. Я не нахожу это полезным.', 'I see. Let us see if I can change your mind.', 'Понимаю. Посмотрим, смогу ли я вас переубедить.', 'surprised', 'Прямая позиция без аргументов: профессор приглашает вас подумать глубже.'],
            ['I do not know. People could read more, that is all.', 'Не знаю. Люди могли читать больше, и всё.', 'A start. But think about what it changed.', 'Начало. Но подумайте, что это изменило.', 'neutral', 'Коротко и без развития мысли.'],
            ['I disagree. I will not change my opinion.', 'Я не согласен. Своего мнения не изменю.', 'Firmness is fine, but listen to the evidence.', 'Твёрдость это хорошо, но послушайте доказательства.', 'surprised', 'Твёрдая позиция без доказательств.']
        ]
    };

    (window.DIALOG_SCENES || []).forEach(scene => {
        const rows = DIRECT[scene.id];
        if (!rows) return;
        scene.turns.forEach((turn, i) => {
            const r = rows[i];
            const idx = turn.options.findIndex(o => o.q === 'rude');
            if (!r || idx < 0) return;
            turn.options[idx] = { text: r[0], ru: r[1], q: 'rude', react: { text: r[2], ru: r[3], emotion: r[4] }, why: r[5] };
        });
    });
})();
