// dialog_scenes_5.js — новые сцены (Лео, София, Кристофер). По 5 реплик.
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

        // ---------- Лео ----------
        S('leo_airport', 'A2', 'В аэропорту', '✈️', 'leo', ['flight', 'gate', 'luggage', 'passport', 'boarding'], [
            T('Good afternoon! Passport and ticket, please.', 'Добрый день! Паспорт и билет, пожалуйста.', 'neutral', [
                ['Good afternoon! Here you are.', 'Добрый день! Вот, пожалуйста.', 'Thank you. Flight to London, correct?', 'Спасибо. Рейс в Лондон, верно?', 'happy'],
                ['Here.', 'Вот.', 'Thanks. Flight to London.', 'Спасибо. Рейс в Лондон.', 'neutral'],
                ['Wait, it is in my bag somewhere...', 'Подождите, где-то в сумке...', 'Take your time, but there is a queue.', 'Не торопитесь, но там очередь.', 'embarrassed', 'Не страшно, но лучше подготовить документы заранее.']]),
            T('Do you have any luggage to check in?', 'У вас есть багаж для сдачи?', 'neutral', [
                ['Yes, one suitcase, please. It is not heavy.', 'Да, один чемодан, пожалуйста. Он нетяжёлый.', 'Let us put it on the scale. Twenty kilos, perfect.', 'Положим на весы. Двадцать килограммов, отлично.', 'happy'],
                ['Yes, one suitcase.', 'Да, один чемодан.', 'Please put it on the scale.', 'Поставьте на весы.', 'neutral'],
                ['Of course I do. Why else would I be here?', 'Конечно есть. Зачем бы я иначе пришёл?', 'Sorry, I have to ask everyone.', 'Простите, я обязан спрашивать всех.', 'sad', 'Это стандартный вопрос, не нужно раздражаться.']]),
            T('Would you like a window seat or an aisle seat?', 'Хотите место у окна или у прохода?', 'happy', [
                ['A window seat, please. I like to see the clouds.', 'У окна, пожалуйста. Я люблю смотреть на облака.', 'Window seat, 14A. Enjoy the view!', 'Место у окна, 14A. Наслаждайтесь видом!', 'happy'],
                ['Aisle, please.', 'У прохода, пожалуйста.', 'Aisle seat, 14C.', 'Место у прохода, 14C.', 'neutral'],
                ['Whatever. I do not care.', 'Любое. Мне всё равно.', 'Okay, I will choose one for you.', 'Хорошо, выберу за вас.', 'neutral', 'Безразличие звучит невежливо.']]),
            T('Here is your boarding pass. Your gate is B12, and boarding starts at four o\'clock.', 'Вот ваш посадочный талон. Выход B12, посадка начинается в четыре.', 'neutral', [
                ['Thank you very much. Is the gate far from here?', 'Большое спасибо. Выход далеко отсюда?', 'About ten minutes on foot. Follow the blue signs.', 'Минут десять пешком. Идите по синим указателям.', 'happy'],
                ['Gate B12. Thanks.', 'Выход B12. Спасибо.', 'You are welcome.', 'Пожалуйста.', 'neutral'],
                ['Is the flight on time or late again?', 'Рейс по расписанию или опять задержка?', 'On time today, I am glad to say.', 'Сегодня по расписанию, рад сообщить.', 'neutral', 'Колкость про задержки не поможет сотруднику.']]),
            T('Have a pleasant flight! Do you have any other questions?', 'Приятного полёта! Есть ли у вас ещё вопросы?', 'happy', [
                ['No, you were very helpful. Thank you, and have a nice day!', 'Нет, вы мне очень помогли. Спасибо, и хорошего дня!', 'Thank you! Safe travels!', 'Спасибо! Счастливого пути!', 'happy'],
                ['No, thanks. Bye.', 'Нет, спасибо. До свидания.', 'Goodbye!', 'До свидания!', 'neutral'],
                ['No. Let me go now.', 'Нет. Дайте мне уже пройти.', 'Of course. Move to the right, please.', 'Конечно. Проходите вправо, пожалуйста.', 'sad', 'Резкий финал после помощи.']])
        ]),

        S('leo_taxi', 'B1', 'Такси по городу', '🚕', 'leo', ['address', 'traffic', 'fare', 'receipt', 'shortcut'], [
            T('Good evening! Where to?', 'Добрый вечер! Куда едем?', 'happy', [
                ['Good evening! To the Grand Hotel on Main Street, please. Do you know it?', 'Добрый вечер! В отель «Гранд» на Главной улице, пожалуйста. Знаете его?', 'Of course! It is about twenty minutes from here.', 'Конечно! Это минут двадцать отсюда.', 'happy'],
                ['To Main Street, the Grand Hotel.', 'На Главную улицу, в отель «Гранд».', 'Okay, Grand Hotel.', 'Хорошо, отель «Гранд».', 'neutral'],
                ['The Grand Hotel. And do not take a long way.', 'Отель «Гранд». И не вези длинной дорогой.', 'I always take the best way, sir.', 'Я всегда еду лучшей дорогой, сэр.', 'sad', 'Недоверие с порога портит атмосферу.']]),
            T('The traffic is heavy today. There is a shortcut through the park, but it is a bit slower at this hour. What do you think?', 'Сегодня большие пробки. Есть короткий путь через парк, но в это время он чуть медленнее. Как думаете?', 'neutral', [
                ['I am not in a hurry. Please choose the way you think is best.', 'Я не спешу. Выберите путь, который считаете лучшим.', 'Then we take the main road. It is safer.', 'Тогда едем по главной дороге. Это безопаснее.', 'happy'],
                ['The park, then.', 'Тогда через парк.', 'All right, through the park.', 'Хорошо, через парк.', 'neutral'],
                ['I am late. Just drive faster.', 'Я опаздываю. Просто езжайте быстрее.', 'I cannot break the speed limit, sir.', 'Я не могу превышать скорость, сэр.', 'sad', 'Давление на водителя опасно и грубо.']]),
            T('Is this your first time in our city?', 'Вы в нашем городе впервые?', 'happy', [
                ['Yes, it is. I came for a conference, but I hope to see some sights too. What do you recommend?', 'Да. Я приехал на конференцию, но надеюсь увидеть и достопримечательности. Что вы посоветуете?', 'The old castle and the river walk! I can drive you there tomorrow.', 'Старый замок и прогулку по набережной! Могу отвезти вас завтра.', 'happy'],
                ['Yes. It looks nice.', 'Да. Выглядит красиво.', 'It is, especially at night.', 'Так и есть, особенно ночью.', 'neutral'],
                ['Yes. Do not talk, please. I am tired.', 'Да. Не разговаривайте, пожалуйста. Я устал.', 'Of course, sir. Quiet ride it is.', 'Конечно, сэр. Поедем тихо.', 'neutral', 'Просьба помолчать допустима, если вежливо.']]),
            T('We are almost there. The fare is twenty-five pounds. Card or cash?', 'Мы почти приехали. Стоимость двадцать пять фунтов. Картой или наличными?', 'neutral', [
                ['By card, please. And could I have a receipt? I need it for work.', 'Картой, пожалуйста. И можно чек? Он мне нужен для работы.', 'Certainly. Here is the receipt.', 'Конечно. Вот ваш чек.', 'happy'],
                ['Card, please.', 'Картой, пожалуйста.', 'Here is the machine.', 'Вот терминал.', 'neutral'],
                ['Twenty-five? That is too much for this short ride.', 'Двадцать пять? Это слишком много за такую короткую поездку.', 'The meter shows the price, sir. I am sorry.', 'Счётчик показывает цену, сэр. Простите.', 'sad', 'Цена по счётчику, спорить нет смысла.']]),
            T('Here is the hotel. Let me help you with your bag. Enjoy your stay!', 'Вот и отель. Позвольте помочь с сумкой. Приятного пребывания!', 'happy', [
                ['Thank you for the ride and the advice. Here is a tip for you. Good night!', 'Спасибо за поездку и советы. Вот вам чаевые. Спокойной ночи!', 'Thank you, sir! Good night!', 'Спасибо, сэр! Спокойной ночи!', 'happy'],
                ['Thanks. Good night.', 'Спасибо. Спокойной ночи.', 'Good night.', 'Спокойной ночи.', 'neutral'],
                ['I can carry it myself.', 'Я сам донесу.', 'Of course. Have a good evening.', 'Конечно. Хорошего вечера.', 'sad', 'Отказ без «thank you» звучит холодно.']])
        ]),

        S('leo_sightseeing', 'B2', 'Экскурсия по городу', '🏰', 'leo', ['landmark', 'guide', 'history', 'ticket', 'crowd'], [
            T('Welcome to the city tour! I will be your guide. Have you been to a guided tour before?', 'Добро пожаловать на экскурсию по городу! Я буду вашим гидом. Вы уже бывали на экскурсиях?', 'happy', [
                ['A few times, and I always enjoy hearing local stories. I am looking forward to this one.', 'Несколько раз, и мне всегда нравится слушать местные истории. С нетерпением жду этой.', 'Wonderful! Then you will love our old town.', 'Прекрасно! Тогда вам понравится наш старый город.', 'happy'],
                ['Yes, a couple of times.', 'Да, пару раз.', 'Good. You know how it works.', 'Хорошо. Вы знаете, как это устроено.', 'neutral'],
                ['Yes, and they were boring. I hope you are better.', 'Да, и они были скучными. Надеюсь, вы лучше.', 'I will do my best, sir. We will see.', 'Постараюсь, сэр. Посмотрим.', 'sad', 'Критика заранее задевает гида.']]),
            T('This is the cathedral. It was built in the twelfth century and survived two wars. Look at the windows!', 'Это собор. Он построен в двенадцатом веке и пережил две войны. Посмотрите на витражи!', 'happy', [
                ['It is stunning. I cannot believe how well it has been preserved. Who restored the windows?', 'Потрясающе. Не могу поверить, как хорошо он сохранился. Кто восстанавливал витражи?', 'Local craftsmen, with great patience. Very good question!', 'Местные мастера, с большим терпением. Очень хороший вопрос!', 'happy'],
                ['Nice windows. Can I take photos?', 'Красивые витражи. Можно фотографировать?', 'Yes, but without flash, please.', 'Да, но без вспышки, пожалуйста.', 'neutral'],
                ['Old buildings all look the same to me.', 'Мне все старые здания кажутся одинаковыми.', 'Hm, I hope to change your mind today.', 'Хм, надеюсь, сегодня изменить ваше мнение.', 'sad', 'Откровенно, но невежливо по отношению к делу гида.']]),
            T('We are in the market square now. It gets crowded here, so please keep your belongings close. Do you have any questions?', 'Мы на рыночной площади. Здесь многолюдно, так что держите вещи при себе. Есть вопросы?', 'neutral', [
                ['Thank you for the warning. Is it true that this square was once a medieval market?', 'Спасибо за предупреждение. Правда ли, что эта площадь когда-то была средневековым рынком?', 'Yes! Merchants came from all over Europe.', 'Да! Купцы приезжали со всей Европы.', 'happy'],
                ['Where can I buy souvenirs?', 'Где можно купить сувениры?', 'On the left, the small shops are good.', 'Слева, в маленьких магазинах хорошо.', 'neutral'],
                ['Too many people. Can we leave?', 'Слишком много людей. Можем уйти?', 'In five minutes we move to the quiet part.', 'Через пять минут перейдём в тихую часть.', 'neutral', 'Честно, но можно сказать мягче.']]),
            T('Now we have a break. Some people prefer to rest, some to explore on their own. What about you?', 'Теперь перерыв. Кто-то предпочитает отдохнуть, кто-то погулять самостоятельно. А вы?', 'happy', [
                ['I would like to explore a bit on my own. Could you suggest a good café nearby, and where we meet again?', 'Хотел бы немного погулять сам. Подскажете хорошее кафе рядом и где мы встретимся?', 'Try the little café by the fountain. We meet there in thirty minutes.', 'Попробуйте маленькое кафе у фонтана. Встречаемся там через тридцать минут.', 'happy'],
                ['I will rest here.', 'Я отдохну здесь.', 'Good. Enjoy a coffee.', 'Хорошо. Выпейте кофе.', 'neutral'],
                ['Neither. I will go back to the hotel.', 'Ни то, ни другое. Вернусь в отель.', 'I see. I hope you had a nice time.', 'Понятно. Надеюсь, вам было приятно.', 'sad', 'Уйти можно, но стоит поблагодарить гида.']]),
            T('That was our tour! I hope you enjoyed it. Would you like to leave a review or recommend us?', 'Это была наша экскурсия! Надеюсь, вам понравилось. Хотите оставить отзыв или порекомендовать нас?', 'happy', [
                ['I really enjoyed it. You made the history come alive. I will leave a good review and tell my colleagues.', 'Мне очень понравилось. Вы оживили историю. Оставлю хороший отзыв и расскажу коллегам.', 'That makes my day! Thank you so much.', 'Это делает мой день! Огромное спасибо.', 'happy'],
                ['Yes, I can write a review.', 'Да, могу написать отзыв.', 'Thank you. It helps a lot.', 'Спасибо. Это сильно помогает.', 'neutral'],
                ['I will think about it.', 'Я подумаю об этом.', 'Of course. Have a nice day.', 'Конечно. Хорошего дня.', 'neutral', 'Вежливо, но без тепла.']])
        ]),

        // ---------- София ----------
        S('sofia_greenhouse', 'A2', 'В теплице', '🪴', 'sofia', ['plant', 'water', 'sunlight', 'leaf', 'grow'], [
            T('Welcome to my greenhouse! It is warm here, isn\'t it? These are my rare plants.', 'Добро пожаловать в мою теплицу! Здесь тепло, правда? Это мои редкие растения.', 'happy', [
                ['Thank you! It is beautiful. I love plants, but I do not know much about them.', 'Спасибо! Здесь красиво. Я люблю растения, но мало о них знаю.', 'Then I will teach you. Come closer.', 'Тогда я научу вас. Подойдите ближе.', 'happy'],
                ['It is warm. Nice plants.', 'Тепло. Красивые растения.', 'Thank you. I take care of them every day.', 'Спасибо. Я ухаживаю за ними каждый день.', 'neutral'],
                ['It is too hot and wet here.', 'Здесь слишком жарко и влажно.', 'That is what plants love, I am afraid.', 'Боюсь, именно это любят растения.', 'sad', 'Прямое замечание, но здесь всё нужно для растений.']]),
            T('This one is an orchid. It needs light, but not direct sunlight. How often do you think I should water it?', 'Это орхидея. Ей нужен свет, но не прямое солнце. Как часто, по-вашему, её нужно поливать?', 'neutral', [
                ['Maybe every day? Or is that too much? I do not want to hurt it.', 'Может, каждый день? Или это слишком много? Не хочу ей навредить.', 'Good that you ask! Once a week is enough.', 'Хорошо, что спрашиваете! Раз в неделю достаточно.', 'happy'],
                ['Every two days?', 'Раз в два дня?', 'Not quite. Once a week.', 'Не совсем. Раз в неделю.', 'neutral'],
                ['I do not know. Just tell me.', 'Не знаю. Просто скажите.', 'Once a week. Remember it.', 'Раз в неделю. Запомните.', 'neutral', 'Нет попытки подумать, но Софию не обидеть.']]),
            T('Look at the leaves. If they are yellow, the plant gets too much water. If they are brown, it is too dry. Can you see a problem here?', 'Посмотрите на листья. Если они жёлтые, воды слишком много. Если коричневые, слишком сухо. Видите здесь проблему?', 'neutral', [
                ['Yes, these leaves are a little brown at the edges. I think it needs more water.', 'Да, эти листья немного коричневые по краям. Думаю, ему нужно больше воды.', 'Exactly! You learn very fast.', 'Именно! Вы учитесь очень быстро.', 'happy'],
                ['I think this one is yellow.', 'Думаю, этот жёлтый.', 'Close. This one is a bit too wet.', 'Близко. Этот немного переувлажнён.', 'neutral'],
                ['They all look the same to me.', 'Для меня они все одинаковые.', 'Do not worry. With time, you will see the difference.', 'Не волнуйтесь. Со временем вы увидите разницу.', 'neutral', 'Честно, но без интереса к теме.']]),
            T('Would you like to plant something yourself? I have small flowers and herbs.', 'Хотите посадить что-нибудь сами? У меня есть маленькие цветы и травы.', 'happy', [
                ['I would love to! Could I plant basil? I like to cook with it.', 'С радостью! Можно посадить базилик? Я люблю готовить с ним.', 'Basil is perfect for beginners. Here is a pot.', 'Базилик отлично подходит для новичков. Вот горшок.', 'happy'],
                ['Okay, I can try a flower.', 'Хорошо, могу попробовать цветок.', 'Good. Take this small one.', 'Хорошо. Возьмите этот маленький.', 'neutral'],
                ['No, my hands will get dirty.', 'Нет, у меня руки испачкаются.', 'It is only soil, but all right.', 'Это всего лишь земля, но ладно.', 'sad', 'Отказ по причине «грязи» обижает любителя растений.']]),
            T('Thank you for visiting! You may take the basil home. Please give it light and water once in a while.', 'Спасибо, что пришли! Можете забрать базилик домой. Давайте ему свет и иногда воду.', 'happy', [
                ['Thank you so much, Sofia! I will take care of it, and I will come back to show you how it grows.', 'Огромное спасибо, София! Я буду ухаживать за ним и приду показать, как он вырос.', 'I will wait for you. Goodbye!', 'Буду ждать. До свидания!', 'happy'],
                ['Thanks. I will try.', 'Спасибо. Постараюсь.', 'You will do fine.', 'У вас получится.', 'neutral'],
                ['I will probably forget it.', 'Я, наверное, про него забуду.', 'Oh... please do not. Plants have feelings, too.', 'Ох... не забывайте. У растений тоже есть чувства.', 'sad', 'Честно, но огорчает того, кто вложил заботу.']])
        ]),

        S('sofia_pharmacy', 'B1', 'В аптеке', '💊', 'sofia', ['headache', 'medicine', 'prescription', 'pill', 'advice'], [
            T('Good morning! How can I help you? You look a little tired.', 'Доброе утро! Чем могу помочь? Вы выглядите немного уставшим.', 'neutral', [
                ['Good morning. I have had a headache since yesterday, and I cannot sleep well. Can you recommend something?', 'Доброе утро. У меня со вчерашнего дня болит голова, и я плохо сплю. Можете что-нибудь посоветовать?', 'I am sorry to hear that. Let me ask you a few questions first.', 'Мне жаль это слышать. Сначала задам несколько вопросов.', 'happy'],
                ['I have a headache. Give me something.', 'У меня болит голова. Дайте что-нибудь.', 'I will help, but I need some details.', 'Помогу, но нужны подробности.', 'neutral'],
                ['Just give me the strongest pills you have.', 'Просто дайте самые сильные таблетки.', 'I cannot do that. Strong pills are not always safe.', 'Я не могу. Сильные таблетки не всегда безопасны.', 'sad', 'Требовать сильное лекарство опасно и невежливо.']]),
            T('Do you take any other medicine, or are you allergic to anything?', 'Вы принимаете другие лекарства или у вас есть аллергия?', 'neutral', [
                ['No allergies, and I do not take any regular medicine, only vitamins sometimes.', 'Аллергии нет, и регулярных лекарств я не принимаю, только иногда витамины.', 'Good. That makes it easier.', 'Хорошо. Так проще.', 'happy'],
                ['I am allergic to penicillin.', 'У меня аллергия на пенициллин.', 'Thank you for telling me. Then these pills are safe.', 'Спасибо, что сказали. Тогда эти таблетки безопасны.', 'neutral'],
                ['Why so many questions? Just sell me something.', 'Зачем столько вопросов? Просто продайте что-нибудь.', 'Questions keep you safe. Please bear with me.', 'Вопросы защищают вас. Потерпите, пожалуйста.', 'sad', 'Вопросы фармацевта важны для безопасности.']]),
            T('I recommend these mild pills. Take one after meals, two times a day. Do not take more than four a day.', 'Рекомендую эти мягкие таблетки. Принимайте по одной после еды два раза в день. Не больше четырёх в день.', 'neutral', [
                ['After meals, twice a day, not more than four. I understand. How long should I take them?', 'После еды, два раза в день, не больше четырёх. Понятно. Как долго их принимать?', 'Three days. If it does not help, see a doctor.', 'Три дня. Если не поможет, обратитесь к врачу.', 'happy'],
                ['Okay. Is there a cheaper kind?', 'Хорошо. Есть ли подешевле?', 'Yes, this one has the same ingredients.', 'Да, в этой те же ингредиенты.', 'neutral'],
                ['Four a day is not enough. I will take more.', 'Четыре в день это мало. Я буду принимать больше.', 'Please do not. That can hurt you.', 'Пожалуйста, не надо. Это может навредить.', 'angry', 'Игнорировать дозировку опасно.']]),
            T('Also, I would advise drinking more water and resting your eyes. Do you work at a computer all day?', 'Также советую пить больше воды и давать отдых глазам. Вы весь день работаете за компьютером?', 'neutral', [
                ['Yes, I do, almost eight hours. I will take breaks and drink more water. Thank you for the advice.', 'Да, почти восемь часов. Буду делать перерывы и пить больше воды. Спасибо за совет.', 'That is the right attitude. Your head will thank you.', 'Это правильный подход. Голова скажет вам спасибо.', 'happy'],
                ['Yes. I will try to rest.', 'Да. Постараюсь отдыхать.', 'Good. Even short breaks help.', 'Хорошо. Даже короткие перерывы помогают.', 'neutral'],
                ['I cannot rest. I have a lot of work.', 'Я не могу отдыхать. У меня много работы.', 'Your health is more important than work.', 'Здоровье важнее работы.', 'sad', 'Честно, но звучит как отказ от совета.']]),
            T('Here are your pills. That will be eight pounds. Please feel better soon!', 'Вот ваши таблетки. С вас восемь фунтов. Скорее поправляйтесь!', 'happy', [
                ['Thank you so much for your help and patience, Sofia. Goodbye!', 'Большое спасибо за помощь и терпение, София. До свидания!', 'You are welcome. Take care!', 'Пожалуйста. Берегите себя!', 'happy'],
                ['Thanks. Here is the money.', 'Спасибо. Вот деньги.', 'Thank you. Goodbye.', 'Спасибо. До свидания.', 'neutral'],
                ['Hurry up, please. I am in a hurry.', 'Побыстрее, пожалуйста. Я спешу.', 'Here you go. Sorry for the wait.', 'Пожалуйста. Простите за ожидание.', 'sad', 'Подгонять в конце разговора невежливо.']])
        ]),

        S('sofia_breakfast', 'B2', 'Здоровый завтрак', '🍳', 'sofia', ['nutrition', 'balanced', 'habit', 'energy', 'ingredient'], [
            T('Good morning! I believe a good breakfast shapes the whole day. What do you usually have in the morning?', 'Доброе утро! Я считаю, что хороший завтрак определяет весь день. Что вы обычно едите утром?', 'happy', [
                ['Honestly, it depends. Some days I have porridge with fruit, but when I am busy I only drink coffee. I know it is not ideal.', 'Честно говоря, по-разному. Иногда каша с фруктами, но когда занят, пью только кофе. Знаю, что это не идеально.', 'Thank you for being honest. We can improve it together.', 'Спасибо за честность. Мы можем улучшить это вместе.', 'happy'],
                ['Coffee and a sandwich.', 'Кофе и бутерброд.', 'It is a start. Let us add something fresh.', 'Это начало. Давайте добавим что-нибудь свежее.', 'neutral'],
                ['I skip breakfast. It is a waste of time.', 'Я пропускаю завтрак. Это трата времени.', 'Hmm, I disagree, but let us talk about it.', 'Хм, я не согласна, но давайте поговорим.', 'surprised', 'Прямая позиция, но с Софией лучше спорить мягче.']]),
            T('A balanced breakfast has protein, healthy fats and slow carbohydrates. Which of these do you think you get enough of?', 'Сбалансированный завтрак включает белок, полезные жиры и медленные углеводы. Чего, по-вашему, вам хватает?', 'neutral', [
                ['Probably carbohydrates, because of the bread. I think I need more protein, maybe eggs or yoghurt.', 'Вероятно, углеводов из-за хлеба. Думаю, мне нужно больше белка, например яиц или йогурта.', 'Exactly. Eggs are a perfect choice, simple and quick.', 'Именно. Яйца отличный выбор, простой и быстрый.', 'happy'],
                ['Carbohydrates, I think.', 'Думаю, углеводов.', 'Right. Let us add some protein.', 'Верно. Давайте добавим белка.', 'neutral'],
                ['All of them. I eat fine.', 'Всего хватает. Я ем нормально.', 'Perhaps. But small changes can make a difference.', 'Возможно. Но небольшие изменения могут многое изменить.', 'neutral', 'Уверенный ответ без интереса к совету.']]),
            T('Building a habit is more important than a perfect meal. How could you make time for breakfast on busy days?', 'Привычка важнее идеального блюда. Как вы могли бы находить время на завтрак в занятые дни?', 'neutral', [
                ['I could prepare something the night before, like overnight oats. It takes five minutes, and I can eat on the way.', 'Я мог бы готовить что-нибудь с вечера, например овсянку на ночь. Это пять минут, и можно есть по дороге.', 'That is a brilliant idea. Preparation is the secret.', 'Это блестящая идея. Подготовка это секрет.', 'happy'],
                ['I could wake up earlier.', 'Я мог бы вставать раньше.', 'It works, but sleep matters too. Try preparing the night before.', 'Это работает, но сон тоже важен. Попробуйте готовить с вечера.', 'neutral'],
                ['I cannot. My mornings are always chaos.', 'Не могу. У меня утро всегда хаос.', 'Chaos can be organised. We will find a way.', 'Хаос можно организовать. Мы найдём способ.', 'neutral', 'Отказ без попытки поискать решение.']]),
            T('What about drinks? Many people think orange juice is healthy, but it contains a lot of sugar. Did you know that?', 'А что насчёт напитков? Многие считают апельсиновый сок полезным, но в нём много сахара. Вы знали?', 'surprised', [
                ['I did not know that. Thank you. I will try water with lemon or herbal tea instead and see how I feel.', 'Я не знал. Спасибо. Попробую вместо него воду с лимоном или травяной чай и посмотрю, как себя почувствую.', 'You are a fast learner! Herbal tea is wonderful in the morning.', 'Вы быстро учитесь! Травяной чай чудесен утром.', 'happy'],
                ['Really? That is interesting.', 'Правда? Интересно.', 'Yes. Check the label next time.', 'Да. В следующий раз проверьте этикетку.', 'neutral'],
                ['I do not believe that. Juice is natural.', 'Я не верю. Сок натуральный.', 'Natural, yes, but sugar is still sugar.', 'Натуральный, да, но сахар остаётся сахаром.', 'surprised', 'Недоверие вежливо, но без аргументов.']]),
            T('We have a plan now: eggs or yoghurt, prepared food and less sugar. Will you try it for one week and tell me the result?', 'У нас есть план: яйца или йогурт, заготовки и меньше сахара. Попробуете неделю и расскажете мне результат?', 'happy', [
                ['I will gladly try. I think I will feel more energy, and I will come back next Monday to tell you how it went.', 'С радостью попробую. Думаю, у меня будет больше энергии, и я приду в следующий понедельник рассказать, как всё прошло.', 'I look forward to it. I am proud of you already.', 'Жду с нетерпением. Я уже горжусь вами.', 'happy'],
                ['Okay, I will try.', 'Хорошо, я попробую.', 'Good. Let me know how it goes.', 'Хорошо. Сообщите, как пойдёт.', 'neutral'],
                ['One week is too long. I will think about it.', 'Неделя это слишком долго. Я подумаю.', 'Of course. The offer is always open.', 'Конечно. Предложение всегда в силе.', 'sad', 'Отказ от небольшого шага разочаровывает.']])
        ]),

        // ---------- Кристофер ----------
        S('kristofer_tires', 'A2', 'Замена шин', '🛞', 'kristofer', ['tire', 'winter', 'wheel', 'price', 'appointment'], [
            T('Hello! Welcome to my garage. What can I do for you?', 'Здравствуйте! Добро пожаловать в мой гараж. Чем могу помочь?', 'happy', [
                ['Hello! I need to change my summer tires to winter tires. Can you do it today?', 'Здравствуйте! Мне нужно поменять летние шины на зимние. Вы сможете сделать это сегодня?', 'Of course! Winter is coming, and it is a good time.', 'Конечно! Зима близко, и сейчас хорошее время.', 'happy'],
                ['I need winter tires.', 'Мне нужны зимние шины.', 'Okay. What car do you have?', 'Хорошо. Какая у вас машина?', 'neutral'],
                ['Change my tires. Fast.', 'Поменяйте шины. Быстро.', 'I will do my best. Please wait a moment.', 'Постараюсь. Подождите немного.', 'neutral', 'Приказной тон без приветствия.']]),
            T('What size are your wheels? You can find the numbers on the side of the tire.', 'Какой размер у ваших колёс? Цифры можно найти на боковой стороне шины.', 'neutral', [
                ['I am not sure. Could you please check it? It is the blue car outside.', 'Не уверен. Не могли бы вы проверить? Это синяя машина снаружи.', 'No problem. I will look. It is 205 by 55.', 'Без проблем. Посмотрю. Это 205 на 55.', 'happy'],
                ['I do not know the size.', 'Я не знаю размер.', 'I will check it myself.', 'Проверю сам.', 'neutral'],
                ['That is your job. Find it yourself.', 'Это ваша работа. Найдите сами.', 'Sure. I just wanted to ask.', 'Конечно. Я просто хотел спросить.', 'sad', 'Грубо отвечать на нормальный вопрос.']]),
            T('We have two kinds: cheaper tires and better tires with more grip. Which do you prefer?', 'У нас два вида: более дешёвые шины и лучшие с лучшим сцеплением. Какие вы предпочитаете?', 'neutral', [
                ['Safety is important to me. What is the price difference? Maybe the better ones are worth it.', 'Для меня важна безопасность. Какая разница в цене? Возможно, лучшие того стоят.', 'Good thinking. The difference is eighty dollars for the set.', 'Хорошо думаете. Разница восемьдесят долларов за комплект.', 'happy'],
                ['The cheaper ones, please.', 'Более дешёвые, пожалуйста.', 'Fine. They are good enough for the city.', 'Хорошо. Для города вполне годятся.', 'neutral'],
                ['Both are expensive. Give me a discount.', 'Обе дорогие. Сделайте скидку.', 'I can give you five percent, no more.', 'Могу дать пять процентов, не больше.', 'neutral', 'Просить скидку нормально, но без «please» звучит требовательно.']]),
            T('It will take about an hour. You can wait here or come back later. What do you prefer?', 'Это займёт около часа. Можете подождать здесь или вернуться позже. Что предпочитаете?', 'neutral', [
                ['I will wait here and drink some coffee, if that is okay. Thank you for the quick service.', 'Подожду здесь и выпью кофе, если можно. Спасибо за быстрое обслуживание.', 'Of course. The coffee machine is in the corner.', 'Конечно. Кофемашина в углу.', 'happy'],
                ['I will come back in an hour.', 'Вернусь через час.', 'Great. Your car will be ready.', 'Отлично. Ваша машина будет готова.', 'neutral'],
                ['An hour? It should take ten minutes.', 'Час? Это должно занимать десять минут.', 'It takes time to do it well, sir.', 'Чтобы сделать хорошо, нужно время, сэр.', 'sad', 'Нетерпеливое замечание о работе мастера.']]),
            T('All done! The tires are on, and I checked the pressure. That will be three hundred dollars.', 'Готово! Шины стоят, давление проверил. С вас триста долларов.', 'happy', [
                ['It looks great. Thank you very much, Christopher. I will recommend your garage to my friends.', 'Выглядит отлично. Большое спасибо, Кристофер. Порекомендую ваш гараж друзьям.', 'Thank you! Drive safely this winter.', 'Спасибо! Ездите осторожно этой зимой.', 'happy'],
                ['Thanks. Here is the money.', 'Спасибо. Вот деньги.', 'Thank you. See you next year.', 'Спасибо. До следующего года.', 'neutral'],
                ['I hope you did it right. I will not come back if there is a problem.', 'Надеюсь, вы сделали правильно. Не вернусь, если будут проблемы.', 'There will be no problem. I guarantee my work.', 'Проблем не будет. Я гарантирую свою работу.', 'sad', 'Угроза в конце разговора портит впечатление.']])
        ]),

        S('kristofer_dealer', 'B1', 'Покупка машины', '🚗', 'kristofer', ['engine', 'mileage', 'test drive', 'warranty', 'negotiate'], [
            T('Good afternoon! Are you looking for a particular car, or just looking around?', 'Добрый день! Вы ищете определённую машину или просто смотрите?', 'happy', [
                ['Good afternoon! I am looking for a reliable used car for the family. We have two kids, and the budget is about ten thousand.', 'Добрый день! Я ищу надёжную подержанную машину для семьи. У нас двое детей, а бюджет около десяти тысяч.', 'Then I have a couple of good options for you.', 'Тогда у меня есть пара хороших вариантов для вас.', 'happy'],
                ['A used car, not expensive.', 'Подержанную машину, недорогую.', 'I have several. Follow me.', 'У меня есть несколько. Идёмте.', 'neutral'],
                ['Something cheap. I do not want to talk much.', 'Что-нибудь дешёвое. Не хочу много говорить.', 'Of course. I will show you what we have.', 'Конечно. Покажу, что у нас есть.', 'neutral', 'Честно, но без интереса помощник не поможет.']]),
            T('This one is a 2016 hatchback. It has low mileage, only sixty thousand kilometres. Would you like to take a look inside?', 'Это хэтчбек 2016 года. Малый пробег, всего шестьдесят тысяч километров. Хотите заглянуть внутрь?', 'neutral', [
                ['Yes, please. It looks clean. Has it had any accidents or serious repairs?', 'Да, пожалуйста. Выглядит чисто. Были ли у неё аварии или серьёзный ремонт?', 'No accidents. I can show you the service history.', 'Аварий не было. Могу показать историю обслуживания.', 'happy'],
                ['Okay. Show me the engine.', 'Хорошо. Покажите двигатель.', 'Sure. It is very clean.', 'Конечно. Он очень чистый.', 'neutral'],
                ['Sixty thousand? I do not believe it.', 'Шестьдесят тысяч? Не верю.', 'It is in the documents, sir. I can show you.', 'Это в документах, сэр. Могу показать.', 'sad', 'Недоверие без вопроса звучит обвиняюще.']]),
            T('Would you like to take it for a test drive? You can feel the car on the road.', 'Хотите прокатиться на тест-драйве? Вы почувствуете машину на дороге.', 'happy', [
                ['I would love to. Could my wife come along? She will be the main driver, so her opinion matters.', 'С удовольствием. Моя жена может поехать со мной? Она будет основным водителем, так что её мнение важно.', 'Of course! Take your time on the road.', 'Конечно! Не торопитесь на дороге.', 'happy'],
                ['Yes, a short test drive.', 'Да, небольшой тест-драйв.', 'Here are the keys.', 'Вот ключи.', 'neutral'],
                ['No need. I do not trust test drives.', 'Не нужно. Я не доверяю тест-драйвам.', 'Then you will buy without trying. It is your choice.', 'Тогда вы купите, не попробовав. Это ваш выбор.', 'surprised', 'Отказ от проверки может обернуться плохой покупкой.']]),
            T('So, what do you think? The price is eleven thousand. Is it within your budget?', 'Итак, что думаете? Цена одиннадцать тысяч. Это в рамках вашего бюджета?', 'neutral', [
                ['The car drives well, and we like it. It is slightly above our budget, though. Is there any room to negotiate, perhaps ten and a half thousand?', 'Машина едет хорошо, и она нам нравится. Но это немного выше нашего бюджета. Есть ли возможность договориться, например на десять с половиной тысяч?', 'Let me talk to my manager. I think we can find a compromise.', 'Поговорю с менеджером. Думаю, мы найдём компромисс.', 'happy'],
                ['Eleven is a bit high. Can you lower it?', 'Одиннадцать немного много. Можете снизить?', 'Maybe a little. Let me check.', 'Возможно, немного. Дайте проверить.', 'neutral'],
                ['Too expensive. Nine thousand or nothing.', 'Слишком дорого. Девять тысяч или ничего.', 'I am sorry, I cannot go that low.', 'Простите, так низко я не могу.', 'sad', 'Ультиматум закрывает переговоры.']]),
            T('We agreed on ten and a half thousand. The car also has a one-year warranty. Shall we prepare the papers?', 'Мы договорились на десять с половиной тысяч. На машину также действует годовая гарантия. Оформляем документы?', 'happy', [
                ['Yes, thank you very much for your patience and honesty. Please prepare the papers, and I will read them carefully.', 'Да, большое спасибо за терпение и честность. Пожалуйста, готовьте документы, я внимательно их прочитаю.', 'Of course. Read as long as you need.', 'Конечно. Читайте столько, сколько нужно.', 'happy'],
                ['Yes. Let us sign.', 'Да. Подписываем.', 'Great. Here is the contract.', 'Отлично. Вот договор.', 'neutral'],
                ['I will sign without reading. Just hurry.', 'Подпишу не читая. Просто быстрее.', 'Please read it. It is important for you.', 'Пожалуйста, прочитайте. Это важно для вас.', 'surprised', 'Подписывать без чтения опасно.']])
        ]),

        S('kristofer_diagnosis', 'B2', 'Странный звук в двигателе', '🔧', 'kristofer', ['noise', 'brake', 'diagnose', 'replace', 'estimate'], [
            T('Hello! Your car is making a strange noise, you said on the phone. Can you describe it for me?', 'Здравствуйте! По телефону вы сказали, что машина издаёт странный звук. Можете описать его?', 'neutral', [
                ['Hello. It is a kind of grinding noise when I brake, and sometimes a soft squeak at low speed. It started about a week ago.', 'Здравствуйте. Это скрежет, когда я торможу, и иногда тихий писк на малой скорости. Началось около недели назад.', 'That is very helpful. It sounds like the brake pads.', 'Это очень полезно. Похоже на тормозные колодки.', 'happy'],
                ['It makes a noise when I brake.', 'Она шумит, когда я торможу.', 'Okay. I will check the brakes first.', 'Хорошо. Сначала проверю тормоза.', 'neutral'],
                ['It is noisy. You are the mechanic, you find out.', 'Она шумит. Вы механик, вы и выясните.', 'I will, but your description helps.', 'Выясню, но ваше описание помогает.', 'sad', 'Описание помогает мастеру: хочется, чтобы клиент помог.']]),
            T('Let me put the car on the lift. Hmm, I can see the problem. The front brake pads are almost gone. Is that something you noticed?', 'Поставлю машину на подъёмник. Хм, вижу проблему. Передние тормозные колодки почти стёрлись. Вы это замечали?', 'surprised', [
                ['No, I did not notice. I am glad I came in time. How serious is it, and is it dangerous to drive?', 'Нет, не замечал. Рад, что приехал вовремя. Насколько это серьёзно и опасно ли ездить?', 'It is serious but fixable. I would not drive far before the repair.', 'Это серьёзно, но исправимо. Я бы не ездил далеко до ремонта.', 'happy'],
                ['I did not know. Can you fix it?', 'Не знал. Вы можете это исправить?', 'Yes, we can do it today.', 'Да, мы можем сделать это сегодня.', 'neutral'],
                ['You are exaggerating to get more money.', 'Вы преувеличиваете, чтобы получить больше денег.', 'I understand your doubt, but I can show you the pads.', 'Понимаю ваши сомнения, но могу показать колодки.', 'angry', 'Обвинение в обмане без причины оскорбляет мастера.']]),
            T('We also need to check the brake discs. If they are damaged, we will replace them too. Do you want me to continue?', 'Нам также нужно проверить тормозные диски. Если они повреждены, мы заменим и их. Мне продолжать?', 'neutral', [
                ['Yes, please check everything that is needed for safety. But could you call me before replacing anything extra?', 'Да, пожалуйста, проверьте всё, что нужно для безопасности. Но не могли бы вы позвонить мне, прежде чем менять что-то дополнительное?', 'Of course. I never do extra work without asking.', 'Конечно. Я никогда не делаю лишней работы без вопроса.', 'happy'],
                ['Yes, check the discs.', 'Да, проверьте диски.', 'Okay. I will call you in ten minutes.', 'Хорошо. Позвоню через десять минут.', 'neutral'],
                ['Do whatever you want. I do not care about the cost.', 'Делайте что хотите. Меня не волнует стоимость.', 'I care about it, so I will tell you everything.', 'Мне важно, так что я всё вам расскажу.', 'surprised', 'Безразличие к цене — плохая идея.']]),
            T('The discs are fine, but the pads need to be replaced. The estimate is two hundred and forty dollars, including labour. Does that work for you?', 'Диски в порядке, но колодки нужно заменить. Смета двести сорок долларов, включая работу. Вас это устраивает?', 'neutral', [
                ['That sounds fair. Thank you for being honest and for the clear estimate. Please go ahead.', 'Звучит справедливо. Спасибо за честность и понятную смету. Приступайте, пожалуйста.', 'Thank you for your trust. I will start now.', 'Спасибо за доверие. Начинаю.', 'happy'],
                ['Is there a cheaper option?', 'Есть ли вариант подешевле?', 'Yes, but those pads wear out faster.', 'Да, но эти колодки быстрее изнашиваются.', 'neutral'],
                ['That is too expensive. I will go to another garage.', 'Это слишком дорого. Поеду в другой гараж.', 'As you wish. But please do not drive far.', 'Как хотите. Но не ездите далеко.', 'sad', 'Резкий отказ, а риск остаётся у вас.']]),
            T('Your car is ready. The brakes are quiet now. Remember to check the pads every year. Any questions?', 'Ваша машина готова. Тормоза теперь тихие. Не забывайте проверять колодки каждый год. Есть вопросы?', 'happy', [
                ['No, you explained everything clearly. Thank you for your honesty and quick work, Christopher. I will see you next year.', 'Нет, вы всё понятно объяснили. Спасибо за честность и быструю работу, Кристофер. Увидимся в следующем году.', 'Thank you! Drive safely.', 'Спасибо! Ездите осторожно.', 'happy'],
                ['No questions. Thanks.', 'Вопросов нет. Спасибо.', 'You are welcome.', 'Пожалуйста.', 'neutral'],
                ['Fine. I hope it will not break again.', 'Хорошо. Надеюсь, она не сломается снова.', 'It should not, but I can only do my part.', 'Не должна, но я могу делать только свою часть.', 'sad', 'Недоверие к результату в конце разговора.']])
        ]),

        S('kristofer_battery', 'B1', 'Не заводится', '🔋', 'kristofer', ['battery', 'engine', 'jump', 'cables', 'starter'], [
            T('Hi! I got your call. The car does not start, is that right?', 'Привет! Получил ваш звонок. Машина не заводится, верно?', 'neutral', [
                ['Yes, thank you for coming so quickly. When I turn the key, there are only small clicks, and the lights are weak.', 'Да, спасибо, что приехали так быстро. Когда я поворачиваю ключ, слышны только небольшие щелчки, и свет слабый.', 'That sounds like the battery. Let me test it.', 'Похоже на аккумулятор. Давайте проверю.', 'happy'],
                ['It does not start. Just clicks.', 'Не заводится. Просто щёлкает.', 'Okay. I will check the battery.', 'Хорошо. Проверю аккумулятор.', 'neutral'],
                ['Finally! I have been waiting for an hour.', 'Наконец-то! Я жду уже час.', 'Sorry for the wait. I came as fast as I could.', 'Простите за ожидание. Я приехал, как смог.', 'sad', 'Упрёк после помощи звучит несправедливо.']]),
            T('How old is your battery? And did you leave the lights on last night?', 'Сколько лет вашему аккумулятору? И вы не оставляли свет включённым ночью?', 'neutral', [
                ['I think it is about five years old. And I did not leave the lights on, but the weather was very cold yesterday.', 'Думаю, ему около пяти лет. Свет я не оставлял, но вчера была очень холодная погода.', 'Five years is a long time. Cold weather makes it worse.', 'Пять лет это много. Холод делает всё хуже.', 'happy'],
                ['Maybe five years. No lights.', 'Может, пять лет. Света не было.', 'Okay. That helps.', 'Хорошо. Это помогает.', 'neutral'],
                ['Why does it matter? Just start it.', 'Какая разница? Просто заведите.', 'It matters, because it shows the cause.', 'Разница есть, она показывает причину.', 'sad', 'Вопросы помогают найти причину.']]),
            T('I will connect jump cables to my car. Please stay back and do not touch anything. Okay?', 'Подключу кабели к моей машине. Пожалуйста, отойдите и ничего не трогайте. Хорошо?', 'neutral', [
                ['Okay, I will stand back. Thank you for being careful. Should I stay in the car or outside?', 'Хорошо, отойду. Спасибо за осторожность. Мне оставаться в машине или снаружи?', 'Outside, please. Then I will tell you when to start.', 'Снаружи, пожалуйста. Потом скажу, когда заводить.', 'happy'],
                ['Okay, I will not touch.', 'Хорошо, не буду трогать.', 'Good. One minute.', 'Хорошо. Одну минуту.', 'neutral'],
                ['I can do it myself. Give me the cables.', 'Я сам справлюсь. Дайте кабели.', 'Please do not. It can be dangerous.', 'Пожалуйста, не надо. Это опасно.', 'angry', 'Лезть в опасную работу без опыта нельзя.']]),
            T('Now try to start the engine. Wait... listen. It is running! But the battery is weak. I recommend a new one. Would you like me to bring one?', 'Теперь попробуйте завести двигатель. Подождите... слышите. Работает! Но аккумулятор слабый. Рекомендую новый. Привезти вам?', 'happy', [
                ['It is running, thank you so much! Yes, please bring a new battery. How much would it cost, and could you install it here?', 'Работает, огромное спасибо! Да, привезите, пожалуйста, новый аккумулятор. Сколько он стоит, и сможете установить его здесь?', 'One hundred and thirty dollars, installed. I will be back in an hour.', 'Сто тридцать долларов с установкой. Вернусь через час.', 'happy'],
                ['Yes. How much is a new one?', 'Да. Сколько стоит новый?', 'About one hundred and thirty dollars.', 'Около ста тридцати долларов.', 'neutral'],
                ['No. I will just keep this one.', 'Нет. Оставлю этот.', 'It may fail again tomorrow, I am afraid.', 'Боюсь, завтра он может снова подвести.', 'sad', 'Игнорировать совет мастера рискованно.']]),
            T('The new battery is in. Do not worry, this one will last you five more years. Here is the bill.', 'Новый аккумулятор установлен. Не волнуйтесь, этот прослужит ещё пять лет. Вот счёт.', 'happy', [
                ['Thank you so much, Christopher. You saved my morning. I will pay now, and I will call you if I have any problem.', 'Огромное спасибо, Кристофер. Вы спасли моё утро. Сейчас оплачу и позвоню, если будут проблемы.', 'Anytime. Take care of yourself!', 'В любое время. Берегите себя!', 'happy'],
                ['Thanks. Here is the card.', 'Спасибо. Вот карта.', 'Thank you. Goodbye.', 'Спасибо. До свидания.', 'neutral'],
                ['One hundred and thirty? It is more than the shop price.', 'Сто тридцать? Это больше, чем в магазине.', 'The price includes the installation and the visit.', 'Цена включает установку и выезд.', 'sad', 'Сравнение с магазином забывает про работу.']])
        ])
    ]);
})();
