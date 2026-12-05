// dialog_scenes_4.js — новые сцены (Мия, Макс, Роза). По 5 реплик. Формат как в dialog_scenes_2.js:
// T(реплика, перевод, эмоция, [тёплый, сдержанный, прямой]), где вариант = [текст, перевод, реакция, перевод реакции, эмоция реакции, пояснение (необязательно)].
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

        // ---------- Мия ----------
        S('mia_bakery', 'A2', 'В пекарне', '🥐', 'mia', ['loaf', 'fresh', 'sweet', 'bag', 'change'], [
            T('Good morning! Our bread is fresh today. What can I get for you?', 'Доброе утро! Наш хлеб сегодня свежий. Что вам подать?', 'happy', [
                ['Good morning! I would like a loaf of bread and two croissants, please.', 'Доброе утро! Я хотел бы буханку хлеба и два круассана, пожалуйста.', 'Lovely choice! The croissants just came out of the oven.', 'Отличный выбор! Круассаны только из печи.', 'happy'],
                ['A loaf of bread, please.', 'Буханку хлеба, пожалуйста.', 'Sure. White or brown?', 'Конечно. Белый или чёрный?', 'neutral'],
                ['Bread. The big one.', 'Хлеб. Большой.', 'Okay, the big loaf.', 'Хорошо, большая буханка.', 'neutral', 'Без приветствия и «please» звучит сухо.']]),
            T('White or brown bread? The brown one has seeds.', 'Белый или чёрный хлеб? В чёрном есть семечки.', 'neutral', [
                ['I will take the brown one with seeds, please. It sounds healthy.', 'Возьму чёрный с семечками, пожалуйста. Звучит полезно.', 'It is! Our customers love it.', 'Так и есть! Наши покупатели его любят.', 'happy'],
                ['White, please.', 'Белый, пожалуйста.', 'One white loaf, coming up.', 'Один белый хлеб, сейчас.', 'neutral'],
                ['I do not like seeds. White.', 'Не люблю семечки. Белый.', 'No problem, white bread.', 'Без проблем, белый хлеб.', 'neutral', 'Прямо о вкусе: понятно, но можно мягче: «I prefer white».']]),
            T('Would you like something sweet today? We have apple pie and chocolate cake.', 'Хотите что-нибудь сладкое? У нас яблочный пирог и шоколадный торт.', 'happy', [
                ['Oh, the apple pie looks delicious. Could I have one slice, please?', 'О, яблочный пирог выглядит вкусно. Можно один кусок, пожалуйста?', 'Of course! My grandmother made this recipe.', 'Конечно! Этот рецепт придумала моя бабушка.', 'happy'],
                ['Maybe a small piece of chocolate cake.', 'Может быть, маленький кусочек шоколадного торта.', 'A small piece. Good idea.', 'Маленький кусочек. Хорошая идея.', 'neutral'],
                ['No sweets. I am on a diet.', 'Никаких сладостей. Я на диете.', 'Oh, good for you! Just the bread then.', 'О, молодец! Тогда только хлеб.', 'neutral', 'Честный отказ: нормально, можно добавить «thank you».']]),
            T('That is eleven dollars and fifty cents. Do you need a bag?', 'С вас одиннадцать долларов пятьдесят центов. Вам нужен пакет?', 'neutral', [
                ['Yes, a bag would be great, thank you. Here is twenty dollars.', 'Да, пакет не помешает, спасибо. Вот двадцать долларов.', 'Thank you! Here is your change: eight dollars fifty.', 'Спасибо! Ваша сдача: восемь пятьдесят.', 'happy'],
                ['Yes, please.', 'Да, пожалуйста.', 'Here you go. That is eleven fifty.', 'Пожалуйста. С вас одиннадцать пятьдесят.', 'neutral'],
                ['That is a lot for bread. No bag.', 'Это много за хлеб. Пакет не нужен.', 'Prices went up this year, I am sorry.', 'В этом году цены выросли, простите.', 'sad', 'Замечание о цене допустимо, но без улыбки звучит холодно.']]),
            T('Here is your change. Come back tomorrow for fresh cinnamon rolls!', 'Вот ваша сдача. Приходите завтра за свежими булочками с корицей!', 'happy', [
                ['Thank you! I will definitely come back. Have a lovely day!', 'Спасибо! Обязательно приду. Прекрасного дня!', 'You too! See you tomorrow!', 'И вам! До завтра!', 'happy'],
                ['Okay, thanks. Bye.', 'Хорошо, спасибо. Пока.', 'Bye! Take care.', 'До свидания! Берегите себя.', 'neutral'],
                ['Maybe. Bye.', 'Может быть. Пока.', 'Alright. Have a good day.', 'Хорошо. Хорошего дня.', 'neutral', 'Без обещаний: вежливо, но прохладно.']])
        ]),

        S('mia_allergy', 'B1', 'Аллергия в кафе', '🥜', 'mia', ['allergic', 'ingredients', 'nuts', 'recommend', 'safe'], [
            T('Welcome back! What would you like today?', 'С возвращением! Что желаете сегодня?', 'happy', [
                ['Hi! Before I order, I need to ask something. I am allergic to nuts. Could you help me choose?', 'Привет! Прежде чем заказать, мне нужно кое-что спросить. У меня аллергия на орехи. Поможете выбрать?', 'Of course! Thank you for telling me. Safety comes first.', 'Конечно! Спасибо, что сказали. Безопасность прежде всего.', 'happy'],
                ['Hi. I am allergic to nuts. What can I eat?', 'Привет. У меня аллергия на орехи. Что мне можно?', 'Let me check the menu for you.', 'Сейчас посмотрю меню для вас.', 'neutral'],
                ['Nuts. I cannot eat them. Just tell me what is safe.', 'Орехи. Мне нельзя. Просто скажите, что безопасно.', 'Right, I will tell you. Please give me a second.', 'Хорошо, скажу. Подождите секунду, пожалуйста.', 'neutral', 'Важная информация передана, но тон приказной.']]),
            T('The carrot cake has walnuts, so not that one. The lemon cake and the fruit salad are nut-free. Which do you prefer?', 'В морковном торте грецкие орехи, он не подойдёт. Лимонный торт и фруктовый салат без орехов. Что выберете?', 'neutral', [
                ['Thank you for checking. I would love the lemon cake. Is it made in the same kitchen as the walnut cake?', 'Спасибо, что проверили. Я бы хотел лимонный торт. Его готовят на той же кухне, что и с орехами?', 'Good question! Yes, but we use separate tools, so it is safe.', 'Хороший вопрос! Да, но у нас отдельная посуда, так что это безопасно.', 'happy'],
                ['The lemon cake, please.', 'Лимонный торт, пожалуйста.', 'One lemon cake, nut-free. Coming up.', 'Один лимонный торт, без орехов. Сейчас.', 'neutral'],
                ['Lemon cake. Make sure there are no nuts.', 'Лимонный торт. Убедитесь, что орехов нет.', 'Of course. We always check.', 'Конечно. Мы всегда проверяем.', 'neutral', 'При аллергии напоминание уместно, но «please» смягчило бы тон.']]),
            T('Would you like a drink? The almond milk latte is popular, but it has nuts, of course.', 'Хотите напиток? Латте на миндальном молоке популярен, но в нём, конечно, орехи.', 'neutral', [
                ['No almond milk for me, thank you. Could I have a latte with oat milk? Is that nut-free?', 'Мне без миндального молока, спасибо. Можно латте на овсяном? Оно без орехов?', 'Yes, oat milk is nut-free. I will mark your order.', 'Да, овсяное молоко без орехов. Я отмечу ваш заказ.', 'happy'],
                ['Just a coffee with regular milk.', 'Просто кофе с обычным молоком.', 'Okay, one coffee with milk.', 'Хорошо, один кофе с молоком.', 'neutral'],
                ['Do not give me almond milk. I told you about my allergy.', 'Не давайте мне миндальное молоко. Я говорил про аллергию.', 'I know, sorry! I only wanted to explain the menu.', 'Знаю, простите! Я только объясняла меню.', 'embarrassed', 'Напоминание звучит раздражённо: Мия уже всё учла.']]),
            T('Oh no, a note from the kitchen says the lemon cake may contain traces of nuts today. I am so sorry. What would you like to do?', 'Ох, на кухне записали, что в лимонном торте сегодня могут быть следы орехов. Мне очень жаль. Как поступим?', 'surprised', [
                ['Thank you for being honest. I will not risk it. Could I have the fruit salad instead?', 'Спасибо за честность. Я не буду рисковать. Можно вместо этого фруктовый салат?', 'Absolutely, and the salad is on the house for the trouble.', 'Конечно, и салат за счёт заведения за неудобство.', 'happy'],
                ['Then I will take the fruit salad.', 'Тогда возьму фруктовый салат.', 'Good choice. Sorry again.', 'Хороший выбор. Ещё раз простите.', 'neutral'],
                ['You should have told me earlier. I want my money back.', 'Вы должны были сказать раньше. Я хочу вернуть деньги.', 'I understand. I will return your money right away.', 'Понимаю. Сейчас верну деньги.', 'sad', 'Недовольство понятно, но Мия сама заметила и честно сказала о проблеме.']]),
            T('Here is your fruit salad. Is there anything else I can do for you?', 'Вот ваш фруктовый салат. Могу ли я ещё чем-нибудь помочь?', 'happy', [
                ['Thank you for taking my allergy seriously. I will recommend this café to my friends.', 'Спасибо, что серьёзно отнеслись к моей аллергии. Я порекомендую это кафе друзьям.', 'That means a lot. See you next time!', 'Это очень ценно. До следующего раза!', 'happy'],
                ['No, thanks. This is fine.', 'Нет, спасибо. Всё хорошо.', 'Alright. Enjoy your meal.', 'Хорошо. Приятного аппетита.', 'neutral'],
                ['No. Just be more careful next time.', 'Нет. В следующий раз будьте внимательнее.', 'I will. Thank you for your patience.', 'Буду. Спасибо за терпение.', 'embarrassed', 'Критика в конце разговора оставляет осадок.']])
        ]),

        // ---------- Макс ----------
        S('max_routine', 'A1', 'Мой день', '⏰', 'max', ['wake up', 'breakfast', 'every day', 'walk', 'sleep'], [
            T('Hi! I run every morning. What time do you wake up?', 'Привет! Я бегаю каждое утро. Во сколько ты встаёшь?', 'happy', [
                ['Hi, Max! I wake up at seven.', 'Привет, Макс! Я встаю в семь.', 'Nice! Seven is a good time.', 'Здорово! Семь часов хорошее время.', 'happy'],
                ['At seven.', 'В семь.', 'Okay, seven. Good.', 'Понятно, семь. Хорошо.', 'neutral'],
                ['Why do you ask?', 'А зачем ты спрашиваешь?', 'I am just curious! I wake up at six.', 'Просто интересно! Я встаю в шесть.', 'surprised', 'Встречный вопрос звучит настороженно на обычный разговор.']]),
            T('What do you eat for breakfast?', 'Что ты ешь на завтрак?', 'neutral', [
                ['I eat eggs and bread. I drink tea, too.', 'Я ем яйца и хлеб. Ещё пью чай.', 'Great! Eggs are very healthy.', 'Отлично! Яйца очень полезны.', 'happy'],
                ['Eggs.', 'Яйца.', 'Eggs are good. Do you drink something?', 'Яйца хорошо. Ты что-нибудь пьёшь?', 'neutral'],
                ['I do not eat breakfast.', 'Я не завтракаю.', 'Really? Breakfast is important for energy.', 'Правда? Завтрак важен для энергии.', 'surprised', 'Честный ответ, но тренер удивлён.']]),
            T('Do you like sports? What do you do after work?', 'Ты любишь спорт? Что делаешь после работы?', 'happy', [
                ['I like walking. After work I walk in the park with my friend.', 'Я люблю гулять. После работы я гуляю в парке с другом.', 'Wonderful! Walking is great for your health.', 'Замечательно! Прогулки очень полезны.', 'happy'],
                ['I watch TV.', 'Я смотрю телевизор.', 'Okay. Maybe you can also walk a little.', 'Ладно. Может, ещё немного походишь.', 'neutral'],
                ['No, I do not like sports.', 'Нет, я не люблю спорт.', 'That is okay. Maybe we can find something fun.', 'Ничего. Может, найдём что-то весёлое.', 'neutral', 'Прямо, но без интереса к разговору.']]),
            T('How often do you go to bed late?', 'Как часто ты поздно ложишься спать?', 'neutral', [
                ['Sometimes I go to bed late, but I try to sleep eight hours.', 'Иногда я поздно ложусь, но стараюсь спать восемь часов.', 'Eight hours is perfect! Good for you.', 'Восемь часов отлично! Молодец.', 'happy'],
                ['Often.', 'Часто.', 'Hmm. Try to sleep a little earlier.', 'Хм. Попробуй ложиться немного раньше.', 'neutral'],
                ['It is my business when I sleep.', 'Это моё дело, когда я сплю.', 'Of course! Sorry, I was only asking.', 'Конечно! Простите, я только спросил.', 'embarrassed', 'Грубовато для дружеского вопроса.']]),
            T('Let us make a simple plan: walk ten minutes every day. Can you do that?', 'Давай составим простой план: гулять десять минут каждый день. Сможешь?', 'happy', [
                ['Yes, I can! I will walk ten minutes every day. Thank you, Max!', 'Да, смогу! Я буду гулять десять минут каждый день. Спасибо, Макс!', 'Excellent! I am proud of you.', 'Отлично! Я горжусь тобой.', 'happy'],
                ['I will try.', 'Я попробую.', 'That is a good start.', 'Это хорошее начало.', 'neutral'],
                ['Ten minutes is too much.', 'Десять минут это слишком много.', 'Okay, then five minutes. Small steps are fine.', 'Хорошо, тогда пять минут. Маленькие шаги тоже подходят.', 'neutral', 'Честно, тренер подстроится.']])
        ]),

        S('max_diet', 'A2', 'Здоровая еда', '🥗', 'max', ['protein', 'vegetables', 'snack', 'sugar', 'water'], [
            T('After training, I always eat something healthy. What do you usually eat for lunch?', 'После тренировки я всегда ем что-то полезное. Что ты обычно ешь на обед?', 'happy', [
                ['I usually eat chicken with rice and vegetables. I try to eat healthy.', 'Я обычно ем курицу с рисом и овощами. Стараюсь питаться полезно.', 'That is a great lunch! Lots of protein.', 'Отличный обед! Много белка.', 'happy'],
                ['Pasta or pizza.', 'Пасту или пиццу.', 'Tasty, but a bit heavy. Let us add vegetables.', 'Вкусно, но тяжеловато. Давай добавим овощи.', 'neutral'],
                ['Whatever is cheap and fast.', 'Что дёшево и быстро.', 'I understand, but your body needs good fuel.', 'Понимаю, но твоему телу нужно хорошее топливо.', 'neutral', 'Честно, но тренер будет настаивать на полезном.']]),
            T('Do you eat a lot of sugar? Sweets, soda, ice cream?', 'Ты ешь много сахара? Сладости, газировку, мороженое?', 'neutral', [
                ['Sometimes. I love chocolate, but I am trying to eat less sugar.', 'Иногда. Я люблю шоколад, но стараюсь есть меньше сахара.', 'Good plan! A little chocolate is fine.', 'Хороший план! Немного шоколада можно.', 'happy'],
                ['Yes, every day.', 'Да, каждый день.', 'Okay. Let us try every second day.', 'Ладно. Давай попробуем через день.', 'neutral'],
                ['I like sugar. It is my life.', 'Я люблю сахар. Это моя жизнь.', 'Ha! Maybe a little less, my friend.', 'Ха! Может, чуть меньше, друг мой.', 'surprised', 'Шутка, но тренеру придётся убеждать вас мягче.']]),
            T('How much water do you drink? I try to drink two litres a day.', 'Сколько воды ты пьёшь? Я стараюсь пить два литра в день.', 'neutral', [
                ['Not enough, I think. Maybe one litre. I will drink more, thank you for the advice.', 'Недостаточно, думаю. Может, литр. Буду пить больше, спасибо за совет.', 'Great! Keep a bottle with you.', 'Отлично! Держи бутылку при себе.', 'happy'],
                ['One litre, maybe.', 'Наверное, литр.', 'A little low, but we can improve.', 'Маловато, но мы это исправим.', 'neutral'],
                ['I drink coffee, not water.', 'Я пью кофе, а не воду.', 'Coffee is not the same, I am afraid.', 'Боюсь, кофе это не то же самое.', 'surprised', 'Прямо, но спорить с тренером не стоит.']]),
            T('Here is a healthy snack idea: an apple with peanut butter. Do you want to try it?', 'Вот идея полезного перекуса: яблоко с арахисовой пастой. Хочешь попробовать?', 'happy', [
                ['That sounds delicious! I would love to try it, thank you.', 'Звучит вкусно! С радостью попробую, спасибо.', 'Awesome! It gives you energy for hours.', 'Отлично! Это даёт энергию на часы.', 'happy'],
                ['Okay, I can try.', 'Хорошо, могу попробовать.', 'Good. Tell me how it tastes.', 'Хорошо. Расскажи, как на вкус.', 'neutral'],
                ['I do not like peanut butter. Give me chips.', 'Я не люблю арахисовую пасту. Дай мне чипсы.', 'Chips are not a good snack, my friend.', 'Чипсы это не лучший перекус, друг мой.', 'surprised', 'Требование чипсов у тренера звучит как шутка, но тон резкий.']]),
            T('Great work today! Do you want my weekly meal plan? It is free.', 'Отличная работа сегодня! Хочешь мой недельный план питания? Он бесплатный.', 'happy', [
                ['Yes, please! That is very kind of you. I will follow it.', 'Да, пожалуйста! Это очень мило с вашей стороны. Я буду ему следовать.', 'Wonderful! I will send it tonight.', 'Замечательно! Пришлю сегодня вечером.', 'happy'],
                ['Yes, send it to me.', 'Да, пришли мне.', 'Sure. Check your messages later.', 'Конечно. Проверь сообщения позже.', 'neutral'],
                ['No. I do not want any plans.', 'Нет. Мне не нужны никакие планы.', 'No problem. The offer is always open.', 'Без проблем. Предложение всегда в силе.', 'sad', 'Отказ честный, но без благодарности за помощь.']])
        ]),

        S('max_goals', 'B1', 'Цели на год', '🎯', 'max', ['goal', 'achieve', 'progress', 'motivated', 'schedule'], [
            T('A new year is a great time to set goals. What do you want to achieve this year?', 'Новый год лучшее время, чтобы поставить цели. Чего вы хотите достичь в этом году?', 'happy', [
                ['I want to get fitter and run my first ten kilometres. It feels like a big challenge, but I am excited.', 'Я хочу стать в лучшей форме и пробежать свои первые десять километров. Это серьёзный вызов, но я воодушевлён.', 'I love that goal! Specific and exciting.', 'Мне нравится эта цель! Конкретная и вдохновляющая.', 'happy'],
                ['I want to be healthier.', 'Я хочу быть здоровее.', 'Good! Let us make it more specific.', 'Хорошо! Давайте сделаем это конкретнее.', 'neutral'],
                ['I do not like goals. They only create stress.', 'Я не люблю цели. Они только создают стресс.', 'I see. Goals can also give you direction.', 'Понимаю. Цели также дают направление.', 'surprised', 'Прямая позиция, но тренер всё равно предложит вам план.']]),
            T('Great. How much time can you realistically spend on training each week?', 'Отлично. Сколько времени вы реально можете тратить на тренировки в неделю?', 'neutral', [
                ['Realistically, about three hours, split into three sessions. I can adjust my schedule.', 'Реально около трёх часов, разделённых на три занятия. Я могу подстроить расписание.', 'Perfect. That is enough to make progress.', 'Отлично. Этого достаточно для прогресса.', 'happy'],
                ['Maybe two hours.', 'Может быть, два часа.', 'Okay, we can start with that.', 'Хорошо, с этого и начнём.', 'neutral'],
                ['As little as possible. I am very busy.', 'Как можно меньше. Я очень занят.', 'Then we need a very efficient plan.', 'Тогда нам нужен очень эффективный план.', 'neutral', 'Честно, но тренер может решить, что вы не заинтересованы.']]),
            T('Motivation sometimes disappears. What will you do when you do not feel like training?', 'Мотивация иногда пропадает. Что вы будете делать, когда не захочется тренироваться?', 'neutral', [
                ['I will remind myself why I started, and I will ask a friend to train with me. A promise to someone helps.', 'Я напомню себе, зачем начал, и попрошу друга тренироваться вместе. Обещание другому человеку помогает.', 'Smart! Accountability really works.', 'Умно! Ответственность перед другим правда работает.', 'happy'],
                ['I will try to continue anyway.', 'Я всё равно постараюсь продолжать.', 'Good attitude. A plan will help too.', 'Хороший настрой. План тоже поможет.', 'neutral'],
                ['I will skip it. One day will not matter.', 'Я пропущу. Один день не имеет значения.', 'One day is fine, but it can become a habit.', 'Один день это нормально, но это может стать привычкой.', 'surprised', 'Прямо и честно, но тренер предупредит о риске.']]),
            T('Let us measure progress. Do you prefer numbers, like kilometres, or feelings, like energy?', 'Давайте измерять прогресс. Вам ближе цифры, например километры, или ощущения, например энергия?', 'happy', [
                ['I like both. Numbers show progress, and energy shows how I feel. I will write them in a diary.', 'Мне нравится и то, и другое. Цифры показывают прогресс, а энергия самочувствие. Я буду записывать это в дневник.', 'A diary is perfect. I will check it with you every week.', 'Дневник отлично подходит. Я буду проверять его с вами каждую неделю.', 'happy'],
                ['Numbers, I think.', 'Думаю, цифры.', 'Good. Numbers are clear and honest.', 'Хорошо. Цифры понятны и честны.', 'neutral'],
                ['I do not want to measure anything.', 'Я не хочу ничего измерять.', 'Then it is hard to see progress, but we can try.', 'Тогда трудно увидеть прогресс, но мы попробуем.', 'neutral', 'Прямой отказ, который мешает вашей же цели.']]),
            T('Our plan is ready: three sessions a week, a diary and a friend. Are you motivated?', 'Наш план готов: три занятия в неделю, дневник и друг. Вы мотивированы?', 'happy', [
                ['Absolutely! Thank you for the clear plan. I feel ready to start on Monday.', 'Абсолютно! Спасибо за понятный план. Я готов начать в понедельник.', 'Fantastic! I believe in you.', 'Фантастика! Я в вас верю.', 'happy'],
                ['Yes, I think so.', 'Да, думаю, да.', 'Good. Let us begin step by step.', 'Хорошо. Будем идти шаг за шагом.', 'neutral'],
                ['We will see. I am not promising anything.', 'Посмотрим. Я ничего не обещаю.', 'Fair. Let us see how it goes.', 'Справедливо. Посмотрим, как пойдёт.', 'sad', 'Осторожный ответ, но снижает энтузиазм тренера.']])
        ]),

        // ---------- Роза ----------
        S('rosa_photos', 'A2', 'Семейные фотографии', '🖼️', 'rosa', ['grandson', 'family', 'married', 'born', 'visit'], [
            T('Oh, hello, dear! Would you like to see my family photos? I just printed them.', 'О, здравствуй, дорогой! Хочешь посмотреть мои семейные фотографии? Я только что их напечатала.', 'happy', [
                ['Hello! I would love to see them. You have a lovely family, I am sure.', 'Здравствуйте! С удовольствием посмотрю. Уверен, у вас прекрасная семья.', 'You are so kind! Come, sit with me.', 'Вы так добры! Идите, садитесь рядом.', 'happy'],
                ['Okay, show me.', 'Хорошо, покажите.', 'Here, look at this one first.', 'Вот, посмотри сначала на эту.', 'neutral'],
                ['I am in a hurry. Maybe later.', 'Я спешу. Может быть, потом.', 'Of course, dear. Another time.', 'Конечно, дорогой. В другой раз.', 'sad', 'Отказ вежливый, но пожилой соседке может быть грустно.']]),
            T('This is my grandson Peter. He was born three years ago. He loves trains!', 'Это мой внук Питер. Он родился три года назад. Он обожает поезда!', 'happy', [
                ['What a cute boy! He has a wonderful smile. Do you see him often?', 'Какой милый мальчик! У него чудесная улыбка. Вы часто его видите?', 'Every Sunday! He comes with his mother.', 'Каждое воскресенье! Он приходит с мамой.', 'happy'],
                ['Nice. He is small.', 'Мило. Он маленький.', 'Yes, but he grows fast!', 'Да, но он быстро растёт!', 'neutral'],
                ['Children are noisy. I do not like them.', 'Дети шумные. Я их не люблю.', 'Oh... well, Peter is very quiet.', 'О... ну, Питер очень тихий.', 'sad', 'Прямое мнение, но задевает гордую бабушку.']]),
            T('And this is my son and his wife. They got married ten years ago in this very garden.', 'А это мой сын и его жена. Они поженились десять лет назад в этом самом саду.', 'happy', [
                ['It is a beautiful photo. You must have been very happy that day.', 'Прекрасная фотография. Вы, должно быть, были очень счастливы в тот день.', 'I cried all afternoon! Happy tears, of course.', 'Я плакала весь день! От счастья, конечно.', 'happy'],
                ['They look happy.', 'Они выглядят счастливыми.', 'They are. They live in the next town.', 'Так и есть. Они живут в соседнем городе.', 'neutral'],
                ['Ten years is a long time. Do they still love each other?', 'Десять лет это долго. Они всё ещё любят друг друга?', 'Oh my! Of course they do.', 'Боже мой! Конечно, любят.', 'surprised', 'Слишком личный вопрос для знакомства.']]),
            T('I miss them when they are far away. Do you have family nearby, dear?', 'Я скучаю по ним, когда они далеко. А у тебя есть семья поблизости, дорогой?', 'sad', [
                ['My parents live in another city, but we call every day. I try to visit them often.', 'Мои родители живут в другом городе, но мы звоним каждый день. Я стараюсь часто их навещать.', 'That is lovely. Keep calling them, dear.', 'Это прекрасно. Продолжай им звонить, дорогой.', 'happy'],
                ['A little. My sister lives near.', 'Немного. Моя сестра живёт рядом.', 'That is nice. Family is important.', 'Это приятно. Семья важна.', 'neutral'],
                ['I prefer to live alone.', 'Я предпочитаю жить один.', 'I see. Everyone is different.', 'Понимаю. Все люди разные.', 'sad', 'Честно, но в разговоре о семье звучит отстранённо.']]),
            T('You are such good company. Come and visit me again on Sunday. I will bake a cake!', 'С тобой так приятно. Заходи ко мне снова в воскресенье. Я испеку пирог!', 'happy', [
                ['Thank you so much! I would love to visit. I will bring flowers for you.', 'Большое спасибо! С радостью приду. Принесу вам цветы.', 'Oh, how sweet! I will wait for you.', 'Ох, как мило! Я буду ждать.', 'happy'],
                ['Maybe. I will see if I am free.', 'Возможно. Посмотрю, буду ли свободен.', 'Of course, dear. Come if you can.', 'Конечно, дорогой. Приходи, если сможешь.', 'neutral'],
                ['I do not think I can. Goodbye.', 'Не думаю, что смогу. До свидания.', 'Oh... all right. Goodbye, dear.', 'О... хорошо. До свидания, дорогой.', 'sad', 'Короткий отказ без причины огорчает собеседницу.']])
        ]),

        S('rosa_recipe', 'B1', 'Рецепт яблочного пирога', '🥧', 'rosa', ['recipe', 'ingredients', 'mix', 'bake', 'oven'], [
            T('Today I am baking my famous apple pie. Would you like to learn the recipe?', 'Сегодня я пеку свой знаменитый яблочный пирог. Хочешь выучить рецепт?', 'happy', [
                ['I would love to learn it. I have never baked a pie, so I am a little nervous, but I will listen carefully.', 'С радостью. Я никогда не пёк пирог, так что немного волнуюсь, но буду слушать внимательно.', 'Do not worry. It is easier than you think!', 'Не волнуйся. Это проще, чем ты думаешь!', 'happy'],
                ['Sure, why not?', 'Конечно, почему бы нет?', 'Wonderful. Let us start with the ingredients.', 'Замечательно. Начнём с ингредиентов.', 'neutral'],
                ['I do not cook. It is a waste of time.', 'Я не готовлю. Это трата времени.', 'Oh dear, but food made with love tastes better.', 'Ох, но еда, приготовленная с любовью, вкуснее.', 'sad', 'Прямо, но обесценивает любимое дело собеседницы.']]),
            T('First, the ingredients: flour, butter, sugar, eggs and six large apples. Do you have a bowl?', 'Сначала ингредиенты: мука, масло, сахар, яйца и шесть больших яблок. У тебя есть миска?', 'neutral', [
                ['Yes, I have a large bowl. Should I peel the apples first, or mix the dough?', 'Да, у меня есть большая миска. Мне сначала чистить яблоки или замешивать тесто?', 'Good question! Mix the dough first, and let it rest.', 'Хороший вопрос! Сначала замесите тесто и дайте ему отдохнуть.', 'happy'],
                ['I think so. Where do I start?', 'Думаю, да. С чего начать?', 'Start by mixing the flour and butter.', 'Начни с того, что смешай муку и масло.', 'neutral'],
                ['That is too many ingredients. Can you simplify it?', 'Это слишком много ингредиентов. Можно упростить?', 'A good pie needs a little patience, dear.', 'Хороший пирог требует немного терпения, дорогой.', 'surprised', 'Просьба понятна, но звучит как жалоба на рецепт.']]),
            T('Now mix the flour and butter with your fingers until it looks like sand. Not too long!', 'Теперь смешай муку и масло пальцами, пока не станет похоже на песок. Не слишком долго!', 'neutral', [
                ['Like this? It feels soft. Should I add the sugar now, or wait a bit?', 'Вот так? Получилось мягко. Сахар добавлять сейчас или подождать?', 'Perfect! Add the sugar now, then the eggs.', 'Отлично! Добавь сахар сейчас, потом яйца.', 'happy'],
                ['It looks good, I think.', 'Выглядит хорошо, думаю.', 'Yes! Now the sugar.', 'Да! Теперь сахар.', 'neutral'],
                ['This is messy. My hands are dirty.', 'Это грязно. У меня руки в муке.', 'That is how baking is, dear! Wash them later.', 'Так и есть в выпечке, дорогой! Вымоешь потом.', 'surprised', 'Жалоба на сам процесс: рецепт требует испачкаться.']]),
            T('While the dough rests, peel the apples and cut them into thin slices. Careful with the knife!', 'Пока тесто отдыхает, очисти яблоки и нарежь тонкими ломтиками. Осторожно с ножом!', 'neutral', [
                ['I will be careful. Could you show me how thin the slices should be?', 'Буду осторожен. Не могли бы вы показать, какими тонкими должны быть ломтики?', 'Of course! Like this, about half a centimetre.', 'Конечно! Вот так, около полусантиметра.', 'happy'],
                ['Okay. I will cut them.', 'Хорошо. Я их нарежу.', 'Good. Take your time.', 'Хорошо. Не торопись.', 'neutral'],
                ['I can do it faster than you, I am sure.', 'Я уверен, что сделаю это быстрее вас.', 'Speed is not important, dear. Quality is.', 'Скорость не главное, дорогой. Главное качество.', 'surprised', 'Соревнование в готовке с бабушкой звучит самонадеянно.']]),
            T('Now put everything in the oven for forty minutes. It smells wonderful already, does it not?', 'Теперь ставим всё в духовку на сорок минут. Уже чудесно пахнет, правда?', 'happy', [
                ['It really does! Thank you for teaching me. I cannot wait to taste it with you.', 'Правда! Спасибо, что научили. Не могу дождаться, когда попробуем вместе.', 'Oh, you are a dear. We will eat it together.', 'Ох, ты душка. Мы съедим его вместе.', 'happy'],
                ['Yes, it smells good.', 'Да, пахнет хорошо.', 'Just wait until it is ready!', 'Подожди, пока он будет готов!', 'neutral'],
                ['I hope it will not be burned.', 'Надеюсь, он не подгорит.', 'It will not. I have baked it a hundred times!', 'Не подгорит. Я пекла его сто раз!', 'surprised', 'Сомнение в мастерстве Розы звучит неуважительно.']])
        ]),

        S('rosa_market', 'B1', 'На рынке', '🧺', 'rosa', ['vegetables', 'price', 'fresh', 'bargain', 'kilo'], [
            T('Oh, look at these tomatoes! I need a few kilos for my sauce. Will you help me carry the bags?', 'Ох, посмотри на эти помидоры! Мне нужно несколько килограммов для соуса. Поможешь донести сумки?', 'happy', [
                ['Of course, I would be happy to help. Let me take the heavy bags.', 'Конечно, с радостью помогу. Давайте я возьму тяжёлые сумки.', 'You are a gentleman! Thank you.', 'Вы настоящий джентльмен! Спасибо.', 'happy'],
                ['Okay, give me one bag.', 'Хорошо, дайте мне одну сумку.', 'Thank you, dear. This one is lighter.', 'Спасибо, дорогой. Эта полегче.', 'neutral'],
                ['They look too heavy. Why do you buy so many?', 'Они выглядят слишком тяжёлыми. Зачем вы покупаете так много?', 'I cook for the whole building, dear!', 'Я готовлю для всего дома, дорогой!', 'surprised', 'Вопрос звучит как упрёк.']]),
            T('How much are these tomatoes, please? They look fresh, but the sign says five dollars a kilo.', 'Сколько стоят эти помидоры, пожалуйста? Они выглядят свежими, но на табличке пять долларов за килограмм.', 'neutral', [
                ['They are lovely, and the price is fair. Rosa, I think we should buy them here.', 'Они чудесные, и цена справедливая. Роза, думаю, нам стоит купить их здесь.', 'You are right. Five dollars is fine for such tomatoes.', 'Ты прав. Пять долларов нормально за такие помидоры.', 'happy'],
                ['It is a bit expensive. Is there a cheaper stall?', 'Немного дорого. Есть ли ларёк подешевле?', 'Maybe, but the quality is not the same.', 'Возможно, но качество не такое.', 'neutral'],
                ['Five dollars? That is a robbery. Let us go.', 'Пять долларов? Это грабёж. Пойдёмте.', 'Shh, dear. The seller can hear you.', 'Тише, дорогой. Продавец может услышать.', 'embarrassed', 'Резкая оценка при продавце смущает.']]),
            T('Let me try to bargain a little. Excuse me, sir, if I buy five kilos, could you lower the price?', 'Попробую поторговаться. Простите, сэр, если я куплю пять килограммов, не могли бы вы снизить цену?', 'happy', [
                ['Good idea. If you buy more, it is reasonable to ask for a discount. Please go ahead.', 'Хорошая идея. Если покупаешь больше, разумно просить скидку. Пожалуйста, продолжайте.', 'Four dollars a kilo, he said. Perfect!', 'Четыре доллара за килограмм, сказал он. Отлично!', 'happy'],
                ['You can try.', 'Можете попробовать.', 'Let us see what he says.', 'Посмотрим, что он ответит.', 'neutral'],
                ['Do not waste time. Just pay the price.', 'Не тратьте время. Просто заплатите.', 'Oh dear, bargaining is part of the fun.', 'Ох, торг это часть удовольствия.', 'sad', 'Прямо, но торг на рынке обычное дело.']]),
            T('Now, some fresh herbs and onions. Which smell better to you, the basil or the parsley?', 'Теперь свежая зелень и лук. Что пахнет лучше, по-твоему, базилик или петрушка?', 'neutral', [
                ['The basil smells wonderful. It goes perfectly with tomatoes, so I would choose it.', 'Базилик пахнет чудесно. Он отлично сочетается с помидорами, так что я бы выбрал его.', 'Exactly my thought! Basil it is.', 'Именно моя мысль! Значит, базилик.', 'happy'],
                ['The parsley, maybe.', 'Возможно, петрушка.', 'Interesting. I prefer basil, but all right.', 'Интересно. Я предпочитаю базилик, но ладно.', 'neutral'],
                ['They smell the same to me. I do not care.', 'Для меня они пахнут одинаково. Мне всё равно.', 'Oh... well, I care. I will take basil.', 'Ох... а мне не всё равно. Возьму базилик.', 'sad', 'Безразличие обижает того, кто увлечён.']]),
            T('Thank you for the help, dear. Here, take some fresh tomatoes for yourself. A little gift.', 'Спасибо за помощь, дорогой. Вот, возьми немного свежих помидоров себе. Маленький подарок.', 'happy', [
                ['Thank you very much, Rosa. That is so generous. I will cook something with them tonight.', 'Большое спасибо, Роза. Это очень щедро. Сегодня вечером приготовлю из них что-нибудь.', 'I hope it turns out delicious. See you soon!', 'Надеюсь, получится вкусно. До скорого!', 'happy'],
                ['Thanks. I will take them.', 'Спасибо. Возьму.', 'You are welcome. Take care.', 'Пожалуйста. Береги себя.', 'neutral'],
                ['I did not help for a reward.', 'Я помогал не за награду.', 'I know, dear. It is a thank you, not a payment.', 'Знаю, дорогой. Это благодарность, а не плата.', 'embarrassed', 'Отказ от подарка может обидеть.']])
        ]),

        S('rosa_holiday', 'B2', 'Праздничные традиции', '🎄', 'rosa', ['tradition', 'celebrate', 'generation', 'gather', 'custom'], [
            T('The holidays are coming, and my whole family gathers at my house. Do you have any traditions in your family?', 'Скоро праздники, и вся моя семья собирается у меня. А в вашей семье есть какие-нибудь традиции?', 'happy', [
                ['We do, actually. Every year, we cook one big meal together and read old letters from our grandparents. It connects the generations.', 'Конечно. Каждый год мы вместе готовим большой ужин и читаем старые письма наших бабушек и дедушек. Это объединяет поколения.', 'What a beautiful custom! That is exactly what I mean.', 'Какой прекрасный обычай! Именно это я и имею в виду.', 'happy'],
                ['Yes, we have dinner and give gifts.', 'Да, мы ужинаем и дарим подарки.', 'That is lovely. Every family is different.', 'Это прекрасно. Все семьи разные.', 'neutral'],
                ['Traditions are old-fashioned. We do whatever we feel like.', 'Традиции устарели. Мы делаем то, что хотим.', 'Hmm... I see. Everyone has a different view.', 'Хм... Понимаю. У каждого свой взгляд.', 'surprised', 'Прямая позиция, но может задеть человека, для которого традиции важны.']]),
            T('When I was young, we celebrated with songs, candles and a long table for all the neighbours. Today people stay at home with their phones. Is that progress?', 'Когда я была молодой, мы праздновали с песнями, свечами и длинным столом для всех соседей. Сегодня люди сидят дома с телефонами. Это прогресс?', 'sad', [
                ['It is a complicated question. Technology gives us new ways to connect, but we may lose the warmth of real company. Maybe we need both.', 'Сложный вопрос. Технологии дают нам новые способы общения, но мы можем потерять тепло живого общения. Возможно, нужно и то, и другое.', 'You speak wisely. Both is a good answer.', 'Вы говорите мудро. «И то, и другое» хороший ответ.', 'happy'],
                ['Maybe. Times change.', 'Может быть. Времена меняются.', 'They do, but not always for the better.', 'Меняются, но не всегда к лучшему.', 'neutral'],
                ['Of course it is progress. Your way was boring.', 'Конечно, это прогресс. Ваш способ был скучным.', 'Boring? Oh, dear... you did not see our parties.', 'Скучным? Ох... вы не видели наших праздников.', 'sad', 'Резкая оценка прошлого обижает.']]),
            T('This year I want to invite my neighbours too. Some of them are lonely at the holidays. Do you think I should?', 'В этом году я хочу пригласить и соседей. Некоторым из них одиноко на праздники. Как думаете, стоит?', 'neutral', [
                ['I think it is a generous idea. Sharing a meal can turn neighbours into friends. I would be glad to help you prepare.', 'Мне кажется, это щедрая идея. Совместный ужин может превратить соседей в друзей. Я бы с радостью помог вам с подготовкой.', 'Oh, my dear, you make me so happy!', 'О, мой дорогой, вы так меня радуете!', 'happy'],
                ['Why not? It could be nice.', 'Почему бы и нет? Это может быть приятно.', 'I think so too. I will write the invitations.', 'Я тоже так думаю. Напишу приглашения.', 'neutral'],
                ['Inviting strangers is risky. I would not do it.', 'Приглашать незнакомых людей рискованно. Я бы не стал.', 'They are not strangers, they are my neighbours of thirty years.', 'Они не незнакомцы, а мои соседи в течение тридцати лет.', 'surprised', 'Недоверие к соседям противоречит духу праздника, о котором говорит Роза.']]),
            T('Some of my neighbours come from other countries and have different customs. I worry I might say the wrong thing. What do you think?', 'Некоторые мои соседи приехали из других стран, и у них другие обычаи. Боюсь, что скажу что-нибудь не то. Как думаете?', 'embarrassed', [
                ['It is thoughtful of you to worry. Ask them about their customs. People usually love to share, and it shows respect.', 'Мило, что вы об этом беспокоитесь. Спросите их об их обычаях. Люди обычно любят делиться, и это показывает уважение.', 'Yes, curiosity is a form of respect. Thank you!', 'Да, любопытство это форма уважения. Спасибо!', 'happy'],
                ['Just be polite. That is enough.', 'Просто будьте вежливы. Этого достаточно.', 'You are right. Politeness opens many doors.', 'Вы правы. Вежливость открывает много дверей.', 'neutral'],
                ['They should adapt to our customs, not the other way around.', 'Им стоит приспособиться к нашим обычаям, а не наоборот.', 'Oh, I do not think that is fair. We can learn from each other.', 'Ох, не думаю, что это справедливо. Мы можем учиться друг у друга.', 'sad', 'Категоричная позиция противоречит гостеприимству Розы.']]),
            T('You have helped me so much with my doubts. Will you come to my holiday dinner? I would be honoured.', 'Вы так мне помогли разобраться с сомнениями. Придёте на мой праздничный ужин? Для меня это будет честью.', 'happy', [
                ['The honour would be mine, Rosa. I would be delighted to come, and I will bring dessert.', 'Честь будет моей, Роза. Я с радостью приду и принесу десерт.', 'Wonderful! Then the table is complete.', 'Замечательно! Тогда стол полон.', 'happy'],
                ['Yes, I think I can come. Thank you for inviting me.', 'Да, думаю, смогу прийти. Спасибо за приглашение.', 'Lovely. I will save you a seat.', 'Чудесно. Оставлю вам место.', 'neutral'],
                ['I will think about it. I have other plans.', 'Я подумаю. У меня другие планы.', 'Of course. The invitation stays open.', 'Конечно. Приглашение остаётся в силе.', 'sad', 'Честно, но без тепла в ответ на сердечное приглашение.']])
        ])
    ]);
})();
