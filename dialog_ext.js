// dialog_ext.js — удлиняет старые сцены: вставляет промежуточные реплики перед финальной,
// чтобы в каждом диалоге было не меньше 5 реплик. Грузится после dialog_tones.js (тот правит варианты по индексам исходных реплик).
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

    // id сцены → реплики, вставляемые перед последней
    const EXT = {
        cafe_tea: [
            T('Would you like something to eat with your tea? We have cake and cookies.', 'Хотите что-нибудь поесть к чаю? У нас есть торт и печенье.', 'happy', [
                ['A cookie, please. It looks delicious.', 'Печенье, пожалуйста. Выглядит вкусно.', 'Good choice! It is fresh.', 'Хороший выбор! Оно свежее.', 'happy'],
                ['No, thank you. Just tea.', 'Нет, спасибо. Только чай.', 'Okay, just tea.', 'Хорошо, только чай.', 'neutral'],
                ['No. I do not eat sweets.', 'Нет. Я не ем сладкое.', 'No problem.', 'Без проблем.', 'neutral', 'Можно мягче: «No, thank you».']])
        ],
        tourist_help: [
            T('Can you walk, or do I need a bus? I have a heavy bag.', 'Мне идти пешком или нужен автобус? У меня тяжёлая сумка.', 'neutral', [
                ['A bus is better. The stop is just here, and bus number five goes to the station.', 'Лучше автобус. Остановка прямо здесь, и пятый автобус идёт до вокзала.', 'Thank you! How much is the ticket?', 'Спасибо! Сколько стоит билет?', 'happy'],
                ['You can walk. It is not far.', 'Можно пешком. Это недалеко.', 'Okay, I will try.', 'Хорошо, попробую.', 'neutral'],
                ['Just walk. It is easy.', 'Просто идите пешком. Это легко.', 'With this bag, it is not easy.', 'С этой сумкой это нелегко.', 'sad', 'Не учли, что у человека тяжёлая сумка.']]),
            T('Is there a café near the station? I need a coffee before my train.', 'Есть ли кафе рядом с вокзалом? Мне нужен кофе перед поездом.', 'happy', [
                ['Yes, there is a nice café next to the main entrance. They also make good sandwiches.', 'Да, есть хорошее кафе рядом с главным входом. Там ещё вкусные сэндвичи.', 'Perfect! You are very helpful.', 'Отлично! Вы очень добры.', 'happy'],
                ['I think so, near the entrance.', 'Кажется, да, у входа.', 'Thanks, I will look.', 'Спасибо, поищу.', 'neutral'],
                ['I do not know. I do not drink coffee.', 'Не знаю. Я не пью кофе.', 'Oh, all right.', 'Ах, ладно.', 'sad', 'Лучше хотя бы показать направление.']])
        ],
        intro_meet: [
            T('What do you do? Do you work or study?', 'Чем ты занимаешься? Работаешь или учишься?', 'neutral', [
                ['I study at university, and I work in a café on weekends. And you?', 'Я учусь в университете и по выходным работаю в кафе. А ты?', 'I am a trainer. I love my job!', 'Я тренер. Люблю свою работу!', 'happy'],
                ['I work in an office.', 'Я работаю в офисе.', 'Nice! Is it interesting?', 'Здорово! Это интересно?', 'neutral'],
                ['It is a secret.', 'Это секрет.', 'Ha, okay. Maybe later.', 'Ха, хорошо. Может, потом.', 'surprised', 'Шутка допустима, но разговор не развивает.']]),
            T('What do you like to do in your free time?', 'Что ты любишь делать в свободное время?', 'happy', [
                ['I like music and walking. Sometimes I watch films with my friends.', 'Я люблю музыку и прогулки. Иногда смотрю фильмы с друзьями.', 'Great! We can walk together sometime.', 'Здорово! Можем как-нибудь погулять вместе.', 'happy'],
                ['I like to read books.', 'Я люблю читать книги.', 'Reading is a good hobby.', 'Чтение хорошее хобби.', 'neutral'],
                ['Nothing special. I am usually tired.', 'Ничего особенного. Обычно я устаю.', 'Oh, that is a pity. Rest is important.', 'Жаль. Отдых важен.', 'sad', 'Можно рассказать хоть что-то о себе.']])
        ],
        shop_shoes: [
            T('What size do you wear? And what colour do you like?', 'Какой у вас размер? И какой цвет вам нравится?', 'neutral', [
                ['Size forty-two, please. I like black or dark blue.', 'Сорок второй, пожалуйста. Мне нравится чёрный или тёмно-синий.', 'Good, I have both colours.', 'Хорошо, у меня есть оба цвета.', 'happy'],
                ['Forty-two. Black.', 'Сорок второй. Чёрный.', 'Here you are.', 'Вот, пожалуйста.', 'neutral'],
                ['I do not know my size. Guess.', 'Не знаю мой размер. Угадайте.', 'Let me measure your foot, please.', 'Позвольте измерить вашу ногу.', 'surprised', 'Лучше узнать размер заранее или спросить вежливо.']]),
            T('How do they feel? Are they comfortable?', 'Как они сидят? Удобно?', 'happy', [
                ['They are very comfortable. Maybe a little tight. Do you have a bigger size?', 'Очень удобные. Может, чуть тесноваты. Есть размер побольше?', 'Of course. I will bring forty-three.', 'Конечно. Принесу сорок третий.', 'happy'],
                ['They are okay.', 'Нормально.', 'Good. Walk a little in them.', 'Хорошо. Пройдитесь в них немного.', 'neutral'],
                ['They hurt. Bad shoes.', 'Жмут. Плохая обувь.', 'Maybe the size is wrong. Let me help.', 'Возможно, размер не тот. Помогу.', 'sad', 'Дело в размере, а не в качестве.']])
        ],
        doctor_visit: [
            T('Do you have a fever? And do you have any other symptoms, like a cough or a sore throat?', 'У вас есть температура? И другие симптомы, например кашель или боль в горле?', 'neutral', [
                ['I have a small fever, a sore throat and a little cough. I feel weak, too.', 'У меня небольшая температура, болит горло и немного кашляю. Ещё чувствую слабость.', 'Thank you. Open your mouth, please.', 'Спасибо. Откройте рот, пожалуйста.', 'happy'],
                ['A sore throat and a cough.', 'Болит горло и кашель.', 'I see. Let me check.', 'Понятно. Давайте проверю.', 'neutral'],
                ['I do not know. Just give me a pill.', 'Не знаю. Просто дайте таблетку.', 'I need to examine you first.', 'Сначала мне нужно вас осмотреть.', 'sad', 'Врач должен понять причину, помогите ему.']]),
            T('Are you allergic to any medicine? Do you take anything regularly?', 'У вас есть аллергия на лекарства? Вы регулярно что-то принимаете?', 'neutral', [
                ['No, I have no allergies, and I do not take any regular medicine.', 'Нет, аллергии у меня нет, и регулярных лекарств я не принимаю.', 'That is good. Then I can give you simple medicine.', 'Это хорошо. Тогда я смогу выписать простое лекарство.', 'happy'],
                ['Only vitamins.', 'Только витамины.', 'Okay. Vitamins are fine.', 'Хорошо. Витамины подойдут.', 'neutral'],
                ['Why do you ask? It is private.', 'Зачем вы спрашиваете? Это личное.', 'It is for your safety, I promise.', 'Это для вашей безопасности, обещаю.', 'surprised', 'Вопрос врача важен для безопасности.']])
        ],
        train_ticket: [
            T('Single or return ticket? A return ticket is cheaper if you come back the same week.', 'Билет в один конец или туда-обратно? Туда-обратно дешевле, если вы вернётесь на этой неделе.', 'neutral', [
                ['I will come back on Sunday, so a return ticket, please. Is there a student discount?', 'Я вернусь в воскресенье, поэтому туда-обратно, пожалуйста. Есть студенческая скидка?', 'Yes, with a student card it is twenty percent cheaper.', 'Да, со студенческим билетом дешевле на двадцать процентов.', 'happy'],
                ['A return ticket, please.', 'Туда-обратно, пожалуйста.', 'Return ticket. Okay.', 'Билет туда-обратно. Хорошо.', 'neutral'],
                ['Whatever is cheapest. Hurry.', 'Что дешевле. Быстрее.', 'The return ticket is cheapest. One moment.', 'Самый дешёвый туда-обратно. Минуту.', 'sad', 'Подгонять кассира невежливо.']]),
            T('Do you want a seat reservation? The train is very busy today.', 'Хотите забронировать место? Поезд сегодня очень загружен.', 'neutral', [
                ['Yes, please. A window seat, if possible. Thank you for the advice.', 'Да, пожалуйста. Место у окна, если возможно. Спасибо за совет.', 'Seat twelve, by the window. Good choice.', 'Место двенадцать, у окна. Хороший выбор.', 'happy'],
                ['Yes, a seat, please.', 'Да, место, пожалуйста.', 'Seat twelve.', 'Место двенадцать.', 'neutral'],
                ['No. I will find a seat myself.', 'Нет. Найду место сам.', 'It may be difficult, but as you wish.', 'Это может быть трудно, но как хотите.', 'sad', 'Отказ без «thank you» звучит холодно.']])
        ],
        hotel_checkin: [
            T('May I have your passport and a credit card for the deposit, please?', 'Можно ваш паспорт и кредитную карту для залога, пожалуйста?', 'neutral', [
                ['Of course, here you are. Could you tell me what the deposit is for?', 'Конечно, вот. Не могли бы вы сказать, для чего нужен залог?', 'It is only for extra services, and it will be returned.', 'Он только на дополнительные услуги, и будет возвращён.', 'happy'],
                ['Here is my passport and my card.', 'Вот мой паспорт и моя карта.', 'Thank you. One moment.', 'Спасибо. Одну минуту.', 'neutral'],
                ['A deposit? That is unfair. I already paid.', 'Залог? Это несправедливо. Я уже заплатил.', 'It is our rule, sir. I am sorry.', 'Таково наше правило, сэр. Простите.', 'sad', 'Правило гостиницы, споры не помогут.']]),
            T('Your room is on the fifth floor. The lift is on the left. Do you need help with your luggage?', 'Ваш номер на пятом этаже. Лифт слева. Вам помочь с багажом?', 'happy', [
                ['Thank you, that is kind. I have two heavy suitcases, so some help would be great.', 'Спасибо, это любезно. У меня два тяжёлых чемодана, поэтому помощь будет кстати.', 'Of course. Our porter will carry them for you.', 'Конечно. Наш носильщик отнесёт их.', 'happy'],
                ['No, thanks. I can manage.', 'Нет, спасибо. Я справлюсь.', 'As you wish. Enjoy your stay.', 'Как хотите. Приятного пребывания.', 'neutral'],
                ['I can carry my own bags. Do not bother.', 'Я сам понесу свои сумки. Не беспокойтесь.', 'Of course, sir.', 'Конечно, сэр.', 'sad', 'Резкий отказ от помощи выглядит грубо.']])
        ],
        restaurant_complaint: [
            T('Let me bring you something to drink while you wait for the new dish. Would you like water or juice?', 'Позвольте принести вам что-нибудь выпить, пока вы ждёте новое блюдо. Воду или сок?', 'embarrassed', [
                ['Water is fine, thank you. I appreciate you fixing this so quickly.', 'Вода подойдёт, спасибо. Ценю, что вы так быстро это исправляете.', 'Thank you for being so understanding.', 'Спасибо за ваше понимание.', 'happy'],
                ['Juice, please.', 'Сок, пожалуйста.', 'Orange juice, coming up.', 'Апельсиновый сок, сейчас.', 'neutral'],
                ['I do not want a drink. I want my food.', 'Я не хочу пить. Я хочу еду.', 'The new dish will be ready in five minutes.', 'Новое блюдо будет готово через пять минут.', 'sad', 'Раздражение понятно, но официант не виноват.']]),
            T('Your new dish is ready, and I checked it myself. Is the temperature and taste right now?', 'Ваше новое блюдо готово, и я сам проверил его. Температура и вкус теперь правильные?', 'neutral', [
                ['Yes, it is perfect now, thank you. It is hot and delicious.', 'Да, теперь идеально, спасибо. Горячее и вкусное.', 'I am so glad. Enjoy your meal!', 'Я очень рад. Приятного аппетита!', 'happy'],
                ['It is better. Thanks.', 'Лучше. Спасибо.', 'Good. Please tell me if you need anything.', 'Хорошо. Скажите, если что-то понадобится.', 'neutral'],
                ['Finally. It took long enough.', 'Наконец-то. Это заняло достаточно времени.', 'I am sorry for the wait again.', 'Ещё раз простите за ожидание.', 'sad', 'Упрёк после исправления обижает.']])
        ],
        neighbor_noise: [
            T('What time do you usually go to sleep? Maybe we can find a time that works for both of us.', 'Во сколько вы обычно ложитесь спать? Возможно, мы найдём время, удобное для нас обоих.', 'neutral', [
                ['I usually sleep around eleven. If the music is quieter after ten, I think it will be fine.', 'Обычно я ложусь около одиннадцати. Если музыка будет тише после десяти, думаю, всё будет нормально.', 'That sounds fair. I can use headphones.', 'Звучит справедливо. Я могу использовать наушники.', 'happy'],
                ['Around eleven.', 'Около одиннадцати.', 'Okay. Then after ten, I will lower the volume.', 'Хорошо. Тогда после десяти убавлю громкость.', 'neutral'],
                ['Whenever I want. That is my business.', 'Когда захочу. Это моё дело.', 'I see. That makes it difficult.', 'Понимаю. Это усложняет дело.', 'angry', 'Агрессия мешает договориться.']]),
            T('What about weekends? I sometimes have friends over. Is that a problem?', 'А что насчёт выходных? Иногда ко мне приходят друзья. Это проблема?', 'neutral', [
                ['Not at all, you can have friends over. Just please tell me in advance, and keep the noise reasonable after midnight.', 'Совсем нет, вы можете звать друзей. Просто предупредите заранее и не шумите сильно после полуночи.', 'Good idea. I will tell you a day before.', 'Хорошая идея. Скажу за день.', 'happy'],
                ['Weekends are fine, but not too late.', 'Выходные нормально, но не слишком поздно.', 'Understood. Until midnight.', 'Понятно. До полуночи.', 'neutral'],
                ['No parties at all. Never.', 'Никаких вечеринок. Никогда.', 'That is a bit strict, do you not think?', 'Это немного строго, вам не кажется?', 'surprised', 'Категоричный запрет не оставляет места компромиссу.']])
        ],
        job_interview: [
            T('Can you describe a situation where you solved a difficult problem at work? What did you do?', 'Можете описать ситуацию, когда вы решили сложную проблему на работе? Что вы сделали?', 'neutral', [
                ['Last year, our team missed a deadline because of a technical error. I organised a short meeting, shared the tasks, and we finished two days later. I learned how important communication is.', 'В прошлом году наша команда не уложилась в срок из-за технической ошибки. Я организовал короткое совещание, распределил задачи, и мы закончили на два дня позже. Я понял, как важна коммуникация.', 'That is a good example. Thank you.', 'Хороший пример. Спасибо.', 'happy'],
                ['I fixed a problem with the database.', 'Я исправил проблему с базой данных.', 'Could you tell me more details?', 'Можете рассказать подробнее?', 'neutral'],
                ['I never have problems at work.', 'У меня никогда не бывает проблем на работе.', 'Everyone has problems. Please think again.', 'Проблемы бывают у всех. Подумайте ещё.', 'surprised', 'Отсутствие примеров выглядит нечестно.']]),
            T('How do you work in a team? And how do you handle disagreement with colleagues?', 'Как вы работаете в команде? И как справляетесь с разногласиями с коллегами?', 'neutral', [
                ['I like to listen first and then explain my view. If we still disagree, I suggest looking at the facts, or asking our manager to help us decide. I try to stay calm and respectful.', 'Я люблю сначала слушать, а затем объяснять свою точку зрения. Если разногласия остаются, предлагаю посмотреть на факты или попросить руководителя помочь решить. Стараюсь сохранять спокойствие и уважение.', 'That is a mature approach. I like it.', 'Это зрелый подход. Мне нравится.', 'happy'],
                ['I try to find a compromise.', 'Я стараюсь найти компромисс.', 'Good. Compromise is important.', 'Хорошо. Компромисс важен.', 'neutral'],
                ['I usually do it my way. I know best.', 'Обычно я делаю по-своему. Я лучше знаю.', 'Hmm. Teamwork needs flexibility.', 'Хм. Командной работе нужна гибкость.', 'surprised', 'Самоуверенность отпугивает работодателя.']])
        ],
        gym_start: [
            T('Now let us do some stretching. Does anything hurt? It is important to tell me.', 'Теперь немного растяжки. Что-нибудь болит? Важно сказать мне.', 'neutral', [
                ['A little in my knees, but it is not serious. I will tell you if it gets worse. Thank you for asking.', 'Немного в коленях, но это не серьёзно. Скажу, если станет хуже. Спасибо, что спросили.', 'Good. We will be careful with squats.', 'Хорошо. Будем осторожны с приседаниями.', 'happy'],
                ['No, everything is okay.', 'Нет, всё в порядке.', 'Great. Let us continue.', 'Отлично. Продолжаем.', 'neutral'],
                ['I do not need stretching. It is boring.', 'Мне не нужна растяжка. Это скучно.', 'It protects you from injuries, my friend.', 'Она защищает от травм, друг мой.', 'surprised', 'Растяжка важна, не стоит её пропускать.']]),
            T('Remember to drink water after exercise. Do you have a water bottle?', 'Не забывайте пить воду после тренировки. У вас есть бутылка?', 'happy', [
                ['Yes, I do. I will drink water after every training. And I will stretch at home, too.', 'Да, есть. Буду пить воду после каждой тренировки. И дома тоже буду растягиваться.', 'Excellent attitude. I am proud of you.', 'Отличный настрой. Я горжусь вами.', 'happy'],
                ['No, but I can buy one.', 'Нет, но могу купить.', 'Good. There is a shop nearby.', 'Хорошо. Рядом есть магазин.', 'neutral'],
                ['I drink only when I am thirsty.', 'Я пью только когда хочу пить.', 'It is better to drink earlier, though.', 'Лучше пить заранее.', 'neutral', 'Честно, но совет стоит учесть.']])
        ],
        recycle_talk: [
            T('Many people say recycling is too difficult. How would you encourage them to start?', 'Многие говорят, что сортировка отходов слишком сложна. Как бы вы убедили их начать?', 'neutral', [
                ['I would say that it begins with small steps, like having two bins at home. When you do it every day, it becomes a habit, and you feel proud of helping nature.', 'Я бы сказал, что всё начинается с небольших шагов, например двух вёдер дома. Когда делаешь это каждый день, это входит в привычку, и ты гордишься тем, что помогаешь природе.', 'Exactly! Small steps change the world.', 'Именно! Маленькие шаги меняют мир.', 'happy'],
                ['I would explain how it helps the environment.', 'Я бы объяснил, как это помогает окружающей среде.', 'Good idea. People need reasons.', 'Хорошая мысль. Людям нужны причины.', 'neutral'],
                ['I would not. People will not change.', 'Я бы не стал. Люди не изменятся.', 'I disagree, but I hear you.', 'Я не согласна, но слышу вас.', 'sad', 'Пессимизм не помогает общему делу.']]),
            T('We also plan to plant trees in the park. Would you like to help with that, too?', 'Мы также планируем посадить деревья в парке. Хотите помочь и с этим?', 'happy', [
                ['I would love to. I have free time on weekends, and I can bring some friends. How many trees do you plan to plant?', 'С удовольствием. У меня есть свободное время по выходным, и я могу привести друзей. Сколько деревьев вы планируете посадить?', 'About fifty! The more helpers, the better.', 'Около пятидесяти! Чем больше помощников, тем лучше.', 'happy'],
                ['Maybe. I will check my schedule.', 'Возможно. Посмотрю своё расписание.', 'Good. Tell me when you know.', 'Хорошо. Скажите, когда узнаете.', 'neutral'],
                ['No, I have no time for such things.', 'Нет, у меня нет времени на такое.', 'I understand. Thank you anyway.', 'Понимаю. Всё равно спасибо.', 'sad', 'Отказ можно смягчить словами благодарности.']])
        ],
        car_repair: [
            T('There is also a problem with your oil. It is very dirty. I recommend changing it today. It is only forty dollars.', 'Также есть проблема с вашим маслом. Оно очень грязное. Рекомендую заменить его сегодня. Это всего сорок долларов.', 'neutral', [
                ['Thank you for telling me. Yes, please change the oil too. It is better to do everything at once.', 'Спасибо, что сказали. Да, пожалуйста, замените и масло. Лучше сделать всё сразу.', 'Wise decision. I will start with the oil.', 'Мудрое решение. Начну с масла.', 'happy'],
                ['How urgent is it? Can it wait a month?', 'Насколько это срочно? Может подождать месяц?', 'A month is possible, but I would not wait.', 'Месяц возможен, но я бы не ждал.', 'neutral'],
                ['You always find extra work to make money.', 'Вы всегда находите лишнюю работу, чтобы заработать.', 'I only say what is necessary. I can show you the oil.', 'Я говорю только о необходимом. Могу показать масло.', 'angry', 'Обвинение без причины оскорбляет мастера.']]),
            T('While I work, would you like some coffee? It will take about two hours.', 'Пока я работаю, хотите кофе? Это займёт около двух часов.', 'happy', [
                ['That is kind of you, thank you. I will have a coffee and read a book here.', 'Это любезно с вашей стороны, спасибо. Выпью кофе и почитаю здесь книгу.', 'Make yourself at home. The coffee is in the corner.', 'Чувствуйте себя как дома. Кофе в углу.', 'happy'],
                ['No, thanks. I will come back later.', 'Нет, спасибо. Вернусь позже.', 'Okay. Come at four.', 'Хорошо. Приходите к четырём.', 'neutral'],
                ['Two hours? That is too long.', 'Два часа? Это слишком долго.', 'It takes time to do it right.', 'Чтобы сделать правильно, нужно время.', 'sad', 'Нетерпение не ускорит работу.']])
        ],
        app_support: [
            T('Which phone do you have, and which version of the app? You can find it in the settings.', 'Какой у вас телефон и какая версия приложения? Это можно найти в настройках.', 'neutral', [
                ['I have a phone from last year, and the app version is 3.2. Let me look at the exact number in the settings.', 'У меня телефон прошлого года, а версия приложения 3.2. Сейчас посмотрю точный номер в настройках.', 'Thank you. That is exactly what I need.', 'Спасибо. Это именно то, что мне нужно.', 'happy'],
                ['It is an old phone. I do not know the version.', 'Это старый телефон. Я не знаю версию.', 'No problem. I will help you find it.', 'Не проблема. Помогу найти.', 'neutral'],
                ['Why does it matter? Fix the app!', 'Какая разница? Почините приложение!', 'The version helps me find the right solution.', 'Версия помогает найти правильное решение.', 'sad', 'Информация нужна для решения.']]),
            T('Does the problem happen every time, or only sometimes? When did it start?', 'Проблема возникает каждый раз или только иногда? Когда она началась?', 'neutral', [
                ['It started after the last update, three days ago. Mostly it happens when I open the photos section.', 'Это началось после последнего обновления, три дня назад. В основном это происходит, когда я открываю раздел фотографий.', 'That is very helpful. I think I know the cause.', 'Это очень полезно. Кажется, я знаю причину.', 'happy'],
                ['Every time, since a few days.', 'Каждый раз, уже несколько дней.', 'Okay. Let us check the update.', 'Хорошо. Проверим обновление.', 'neutral'],
                ['Always! Your app is useless!', 'Всегда! Ваше приложение бесполезно!', 'Please stay calm. I will fix it.', 'Пожалуйста, успокойтесь. Я исправлю.', 'sad', 'Оскорбление не поможет решению.']])
        ],
        gallery_visit: [
            T('Many visitors tell me they like the colours, but not the subject. What is your honest impression?', 'Многие посетители говорят, что им нравятся цвета, но не сюжет. Каково ваше честное впечатление?', 'neutral', [
                ['I think the subject is brave and different. It made me stop and think, and the colours give the picture a lot of warmth. I would like to see more of this series.', 'Думаю, сюжет смелый и необычный. Он заставил меня остановиться и подумать, а цвета придают картине тепло. Мне хотелось бы увидеть больше работ этой серии.', 'Thank you. That is the kind of honesty I need.', 'Спасибо. Именно такая честность мне нужна.', 'happy'],
                ['I like the colours more than the subject.', 'Мне цвета нравятся больше, чем сюжет.', 'That is fair. Many say the same.', 'Справедливо. Многие говорят так же.', 'neutral'],
                ['The subject is strange. I would not hang it at home.', 'Сюжет странный. Я бы не повесил это дома.', 'Not every painting is for a home, you know.', 'Не каждая картина для дома, знаете ли.', 'sad', 'Честно, но можно было мягче.']]),
            T('I am thinking about the title of this painting. What name would you give it?', 'Я думаю над названием этой картины. Какое название вы бы ей дали?', 'happy', [
                ['I would call it "Between Two Shores", because I see travel and also a feeling of waiting. But you know the story best, so your choice matters more.', 'Я бы назвал её «Между двумя берегами», потому что вижу путешествие и ещё ощущение ожидания. Но вы лучше знаете историю, поэтому ваш выбор важнее.', 'What a lovely name. I might use it!', 'Какое прекрасное название. Возможно, я использую его!', 'happy'],
                ['Maybe "Blue Evening".', 'Может быть, «Синий вечер».', 'Simple and nice.', 'Просто и красиво.', 'neutral'],
                ['Call it "Untitled". It is easier.', 'Назовите её «Без названия». Так проще.', 'Hmm. That is a little lazy, I think.', 'Хм. Думаю, это немного лениво.', 'sad', 'Отговорка вместо участия.']])
        ],
        history_debate: [
            T('Take the industrial revolution. Some historians call it progress, others a tragedy for workers. How would you evaluate it?', 'Возьмём промышленную революцию. Одни историки называют её прогрессом, другие трагедией для рабочих. Как бы вы её оценили?', 'neutral', [
                ['I think it was both. It created wealth and new technologies, but many workers lived in terrible conditions, and children worked in factories. History rarely gives simple answers.', 'Думаю, это было и то, и другое. Она создала богатство и новые технологии, но многие рабочие жили в ужасных условиях, а дети работали на фабриках. История редко даёт простые ответы.', 'A nuanced answer. That is what I hoped for.', 'Нюансированный ответ. Именно этого я ждал.', 'happy'],
                ['It was progress, because we have machines now.', 'Это был прогресс, потому что теперь у нас есть машины.', 'True, but at what cost?', 'Верно, но какой ценой?', 'neutral'],
                ['Workers should not complain. Progress needs sacrifice.', 'Рабочим не стоит жаловаться. Прогресс требует жертв.', 'That is a rather cold view, my friend.', 'Довольно холодный взгляд, друг мой.', 'surprised', 'Равнодушие к людям слабая историческая позиция.']]),
            T('How should we judge historical figures, then? By the standards of their time, or by ours?', 'Как же нам судить исторических деятелей? По меркам их времени или нашим?', 'neutral', [
                ['I think we should understand them in their context, but still be honest about harm. Explaining is not excusing. A fair historian does both.', 'Думаю, мы должны понимать их в контексте, но оставаться честными в отношении причинённого вреда. Объяснять не значит оправдывать. Честный историк делает и то, и другое.', 'Well put. I could not argue with that.', 'Хорошо сказано. Тут мне нечего возразить.', 'happy'],
                ['By the standards of their time.', 'По меркам их времени.', 'A common view, but not complete.', 'Распространённая позиция, но неполная.', 'neutral'],
                ['By ours, of course. The past is wrong.', 'По нашим, конечно. Прошлое неправильное.', 'It is not that simple, I am afraid.', 'Боюсь, всё не так просто.', 'surprised', 'Категоричность без анализа контекста.']])
        ]
    };

    (window.DIALOG_SCENES || []).forEach(s => {
        const add = EXT[s.id];
        if (!add || !s.turns || s.turns.length < 2) return;
        s.turns.splice(s.turns.length - 1, 0, ...add);
    });
})();
