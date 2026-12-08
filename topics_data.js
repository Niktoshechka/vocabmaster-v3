// topics_data.js — тематические словари. Подключается после dict/* и topics_<группа>.js, но ДО data.js.
// base: id слов из общих словарей (прогресс по ним общий).
// extra: новые слова темы, строка = [слово, транскрипция, перевод, уровень, часть речи, пример, перевод, пример, перевод].
// Часть речи: n — noun, v — verb, a — adjective, c — collocation. id нового слова: topic_<тема>_<слово>.
(function () {
    'use strict';

    // Порядок групп на вкладке
    window.TOPIC_GROUPS = [
        { id: 'home', title: 'Дом и быт' },
        { id: 'person', title: 'Человек' },
        { id: 'food', title: 'Еда и покупки' },
        { id: 'travel', title: 'Город и поездки' },
        { id: 'work', title: 'Работа и учёба' },
        { id: 'tech', title: 'Техника и медиа' },
        { id: 'leisure', title: 'Досуг' },
        { id: 'world', title: 'Мир вокруг' }
    ];

    const TOPICS = [
        {
            id: 'it', group: 'tech', icon:'💻', title: 'IT и технологии', en: 'IT & Technology',
            base: ['noun_a1_102', 'noun_a2_324', 'noun_a1_104', 'ielts_b1_111', 'noun_b1_240', 'noun_a2_188', 'noun_a2_23',
                'noun_a1_109', 'noun_a1_108', 'ielts_b1_113', 'noun_a2_6', 'noun_a1_110', 'v_a2_86', 'v_a2_143', 'verb_c1_436',
                'v_a2_71', 'w_v_188', 'w_v_230', 'noun_c2_170', 'w_v_189', 'noun_a2_227', 'ielts_b1_34', 'noun_b1_124',
                'noun_b2_48', 'noun_a2_235', 'noun_a2_40', 'noun_a2_54', 'adj_c1_382', 'adj_a2_63', 'noun_b2_40',
                'verb_b2_117', 'noun_a2_159', 'v_a2_62'],
            extra: [
                ['keyboard', '/ˈkiːbɔːd/', 'клавиатура', 'A2', 'n', 'My keyboard has stopped working.', 'Моя клавиатура перестала работать.', 'He typed the answer on the keyboard.', 'Он напечатал ответ на клавиатуре.'],
                ['mouse', '/maʊs/', 'компьютерная мышь', 'A1', 'n', 'Click the left button of the mouse.', 'Нажми левую кнопку мыши.', 'I prefer a wireless mouse.', 'Я предпочитаю беспроводную мышь.'],
                ['printer', '/ˈprɪntə/', 'принтер', 'A2', 'n', 'The printer is out of paper.', 'В принтере закончилась бумага.', 'Send the document to the printer.', 'Отправь документ на принтер.'],
                ['software', '/ˈsɒftweə/', 'программное обеспечение', 'B1', 'n', 'The company develops software for banks.', 'Компания разрабатывает программы для банков.', 'You need to update your software.', 'Тебе нужно обновить программное обеспечение.'],
                ['app', '/æp/', 'приложение (на телефоне)', 'A2', 'n', 'I use an app to learn English.', 'Я учу английский с помощью приложения.', 'This app is free to download.', 'Это приложение можно скачать бесплатно.'],
                ['browser', '/ˈbraʊzə/', 'браузер', 'B1', 'n', 'Open the page in another browser.', 'Открой страницу в другом браузере.', 'My browser saves my history.', 'Мой браузер сохраняет историю.'],
                ['server', '/ˈsɜːvə/', 'сервер', 'B2', 'n', 'The server is down at the moment.', 'Сервер сейчас не работает.', 'All files are stored on a server.', 'Все файлы хранятся на сервере.'],
                ['database', '/ˈdeɪtəbeɪs/', 'база данных', 'B2', 'n', 'The names are kept in a database.', 'Имена хранятся в базе данных.', 'We searched the database for your order.', 'Мы поискали ваш заказ в базе данных.'],
                ['file', '/faɪl/', 'файл; папка с документами', 'A2', 'n', 'I cannot open this file.', 'Я не могу открыть этот файл.', 'Save the file before you close it.', 'Сохрани файл, прежде чем закрыть его.'],
                ['folder', '/ˈfəʊldə/', 'папка', 'A2', 'n', 'Put the photos in a new folder.', 'Положи фотографии в новую папку.', 'The folder is empty.', 'Папка пуста.'],
                ['password', '/ˈpɑːswɜːd/', 'пароль', 'A2', 'n', 'I have forgotten my password.', 'Я забыл пароль.', 'Choose a strong password.', 'Выберите надёжный пароль.'],
                ['upload', '/ˌʌpˈləʊd/', 'загружать (в сеть)', 'B1', 'v', 'She uploads a new video every week.', 'Она загружает новое видео каждую неделю.', 'Please upload your photo here.', 'Пожалуйста, загрузите фото сюда.'],
                ['click', '/klɪk/', 'щёлкать, нажимать', 'A2', 'v', 'Click on the link to continue.', 'Нажмите на ссылку, чтобы продолжить.', 'He clicked the button twice.', 'Он нажал на кнопку дважды.'],
                ['program', '/ˈprəʊɡræm/', 'программа; программировать', 'A2', 'n', 'This program helps you edit photos.', 'Эта программа помогает редактировать фото.', 'Close the program and open it again.', 'Закрой программу и открой снова.'],
                ['developer', '/dɪˈveləpə/', 'разработчик', 'B2', 'n', 'My brother is a web developer.', 'Мой брат — веб-разработчик.', 'The developer fixed the problem quickly.', 'Разработчик быстро исправил проблему.'],
                ['bug', '/bʌɡ/', 'ошибка в программе', 'B2', 'n', 'There is a bug in the new version.', 'В новой версии есть ошибка.', 'We found and fixed the bug.', 'Мы нашли и исправили ошибку.'],
                ['virus', '/ˈvaɪrəs/', 'компьютерный вирус', 'B1', 'n', 'A virus deleted all my files.', 'Вирус удалил все мои файлы.', 'Scan the computer for a virus.', 'Проверь компьютер на вирус.'],
                ['hacker', '/ˈhækə/', 'хакер', 'B2', 'n', 'A hacker stole the passwords.', 'Хакер украл пароли.', 'Banks must protect data from hackers.', 'Банки должны защищать данные от хакеров.'],
                ['storage', '/ˈstɔːrɪdʒ/', 'хранилище, память устройства', 'B2', 'n', 'My phone has no storage left.', 'В телефоне не осталось места.', 'Cloud storage keeps your photos safe.', 'Облачное хранилище бережёт ваши фото.'],
                ['processor', '/ˈprəʊsesə/', 'процессор', 'C1', 'n', 'A faster processor saves time.', 'Быстрый процессор экономит время.', 'This laptop has a powerful processor.', 'У этого ноутбука мощный процессор.'],
                ['charger', '/ˈtʃɑːdʒə/', 'зарядное устройство', 'B1', 'n', 'Can I borrow your phone charger?', 'Можно взять твою зарядку?', 'I left my charger at home.', 'Я оставил зарядку дома.'],
                ['cloud storage', '/ˌklaʊd ˈstɔːrɪdʒ/', 'облачное хранилище', 'B2', 'c', 'I keep a copy in cloud storage.', 'Я храню копию в облаке.', 'Cloud storage is cheap nowadays.', 'Облачное хранилище сейчас стоит дёшево.'],
                ['artificial intelligence', '/ˌɑːtɪfɪʃl ɪnˈtelɪdʒəns/', 'искусственный интеллект', 'B2', 'c', 'Artificial intelligence can translate texts.', 'Искусственный интеллект умеет переводить тексты.', 'She studies artificial intelligence at university.', 'Она изучает искусственный интеллект в университете.'],
                ['algorithm', '/ˈælɡərɪðəm/', 'алгоритм', 'C1', 'n', 'The algorithm chooses which videos you see.', 'Алгоритм выбирает, какие видео вы увидите.', 'He wrote a simple algorithm.', 'Он написал простой алгоритм.'],
                ['interface', '/ˈɪntəfeɪs/', 'интерфейс', 'C1', 'n', 'The new interface is easy to use.', 'Новый интерфейс удобен.', 'I do not like the interface of this app.', 'Мне не нравится интерфейс этого приложения.'],
                ['user', '/ˈjuːzə/', 'пользователь', 'B1', 'n', 'The site has a million users.', 'У сайта миллион пользователей.', 'Each user needs an account.', 'Каждому пользователю нужна учётная запись.'],
                ['settings', '/ˈsetɪŋz/', 'настройки', 'B1', 'n', 'You can change the language in settings.', 'Язык можно сменить в настройках.', 'Check your privacy settings.', 'Проверьте настройки конфиденциальности.'],
                ['notification', '/ˌnəʊtɪfɪˈkeɪʃn/', 'уведомление', 'B2', 'n', 'I turned off the notification sound.', 'Я отключил звук уведомлений.', 'You will get a notification by email.', 'Вы получите уведомление по почте.'],
                ['log in', '/ˌlɒɡ ˈɪn/', 'входить в систему', 'B1', 'c', 'Log in with your email address.', 'Войдите с помощью адреса почты.', 'I cannot log in to my account.', 'Я не могу войти в свой аккаунт.'],
                ['log out', '/ˌlɒɡ ˈaʊt/', 'выходить из системы', 'B1', 'c', 'Remember to log out on a public computer.', 'Не забудьте выйти на общем компьютере.', 'Log out and try again.', 'Выйдите и попробуйте снова.'],
                ['sign up', '/ˌsaɪn ˈʌp/', 'регистрироваться', 'B1', 'c', 'You can sign up for free.', 'Зарегистрироваться можно бесплатно.', 'Sign up to receive our news.', 'Подпишитесь, чтобы получать новости.'],
                ['online', '/ˌɒnˈlaɪn/', 'в сети, онлайн', 'A2', 'a', 'I take an online course.', 'Я прохожу онлайн-курс.', 'Is your friend online now?', 'Твой друг сейчас в сети?'],
                ['offline', '/ˌɒfˈlaɪn/', 'не в сети, офлайн', 'B2', 'a', 'The app also works offline.', 'Приложение работает и без интернета.', 'The system was offline all morning.', 'Система всё утро была отключена.'],
                ['smartphone', '/ˈsmɑːtfəʊn/', 'смартфон', 'A2', 'n', 'Almost everyone has a smartphone.', 'Смартфон есть почти у всех.', 'I took this picture with my smartphone.', 'Я сделал это фото на смартфон.'],
                ['tablet', '/ˈtæblət/', 'планшет', 'A2', 'n', 'The children watch films on a tablet.', 'Дети смотрят фильмы на планшете.', 'A tablet is lighter than a laptop.', 'Планшет легче ноутбука.'],
                ['headphones', '/ˈhedfəʊnz/', 'наушники', 'A2', 'n', 'Please use headphones in the library.', 'Пожалуйста, пользуйтесь наушниками в библиотеке.', 'My new headphones sound great.', 'Мои новые наушники отлично звучат.'],
                ['microphone', '/ˈmaɪkrəfəʊn/', 'микрофон', 'B1', 'n', 'Your microphone is switched off.', 'Ваш микрофон выключен.', 'Speak closer to the microphone.', 'Говорите ближе к микрофону.'],
                ['encrypt', '/ɪnˈkrɪpt/', 'шифровать', 'C1', 'v', 'The app encrypts every message.', 'Приложение шифрует каждое сообщение.', 'You should encrypt sensitive files.', 'Важные файлы стоит шифровать.'],
                ['debug', '/ˌdiːˈbʌɡ/', 'отлаживать, искать ошибки', 'C1', 'v', 'It took hours to debug the code.', 'На отладку кода ушли часы.', 'She is debugging the program.', 'Она отлаживает программу.'],
                ['reboot', '/ˌriːˈbuːt/', 'перезагружать', 'C1', 'v', 'Try to reboot your computer.', 'Попробуйте перезагрузить компьютер.', 'The router reboots every night.', 'Роутер перезагружается каждую ночь.'],
                ['router', '/ˈruːtə/', 'роутер, маршрутизатор', 'B2', 'n', 'Restart the router if the internet is slow.', 'Перезапустите роутер, если интернет медленный.', 'The router is in the hall.', 'Роутер стоит в прихожей.']
            ]
        },
        {
            id: 'cooking', group: 'home', icon:'🍳', title: 'Кухня и готовка', en: 'Cooking & Kitchen',
            base: ['noun_a1_68', 'w_v_013', 'noun_a2_289', 'noun_a2_204', 'noun_a2_172', 'noun_a2_275', 'noun_a2_225', 'noun_a1_98',
                'noun_a1_99', 'noun_a1_100', 'noun_a1_96', 'noun_a1_97', 'noun_a1_94', 'noun_a1_95', 'verb_c1_455', 'v_a2_29',
                'v_a2_21', 'verb_c1_384', 'verb_c1_352', 'v_a2_199', 'verb_b1_155', 'noun_a1_142', 'noun_a1_143', 'noun_a2_192',
                'noun_a1_127', 'adj_b1_41', 'adj_a2_59', 'adj_a1_93', 'adj_c1_313', 'adj_a2_22', 'adj_c1_266', 'adj_a1_94',
                'noun_a1_122', 'noun_a2_122'],
            extra: [
                ['chef', '/ʃef/', 'шеф-повар', 'A2', 'n', 'The chef recommends the fish.', 'Шеф-повар советует рыбу.', 'He works as a chef in a hotel.', 'Он работает поваром в отеле.'],
                ['oven', '/ˈʌvn/', 'духовка', 'A2', 'n', 'Put the cake in the oven.', 'Поставь торт в духовку.', 'The oven is still hot.', 'Духовка ещё горячая.'],
                ['stove', '/stəʊv/', 'плита', 'B1', 'n', 'The soup is on the stove.', 'Суп на плите.', 'Turn off the stove, please.', 'Выключи плиту, пожалуйста.'],
                ['freezer', '/ˈfriːzə/', 'морозильник', 'B1', 'n', 'There is ice cream in the freezer.', 'В морозилке есть мороженое.', 'You can keep bread in the freezer.', 'Хлеб можно хранить в морозилке.'],
                ['microwave', '/ˈmaɪkrəweɪv/', 'микроволновка', 'A2', 'n', 'Heat the milk in the microwave.', 'Подогрей молоко в микроволновке.', 'Our microwave is broken.', 'Наша микроволновка сломалась.'],
                ['kettle', '/ˈketl/', 'чайник (для кипячения)', 'B1', 'n', 'Put the kettle on, please.', 'Поставь, пожалуйста, чайник.', 'The kettle has just boiled.', 'Чайник только что вскипел.'],
                ['pan', '/pæn/', 'сковорода, кастрюля', 'B1', 'n', 'Melt the butter in a pan.', 'Растопи масло на сковороде.', 'Wash the pan after cooking.', 'Вымой сковороду после готовки.'],
                ['frying pan', '/ˈfraɪɪŋ pæn/', 'сковорода', 'B1', 'c', 'Heat the frying pan first.', 'Сначала разогрей сковороду.', 'I bought a new frying pan.', 'Я купил новую сковороду.'],
                ['saucepan', '/ˈsɔːspən/', 'кастрюля с ручкой, сотейник', 'B2', 'n', 'Boil the eggs in a saucepan.', 'Свари яйца в кастрюльке.', 'Fill the saucepan with water.', 'Наполни кастрюлю водой.'],
                ['mug', '/mʌɡ/', 'кружка', 'B1', 'n', 'He drinks tea from a big mug.', 'Он пьёт чай из большой кружки.', 'This mug was a present.', 'Эту кружку мне подарили.'],
                ['cutting board', '/ˈkʌtɪŋ bɔːd/', 'разделочная доска', 'B2', 'c', 'Use a clean cutting board for vegetables.', 'Для овощей возьми чистую доску.', 'The cutting board is made of wood.', 'Разделочная доска сделана из дерева.'],
                ['grater', '/ˈɡreɪtə/', 'тёрка', 'C1', 'n', 'Where is the cheese grater?', 'Где тёрка для сыра?', 'Be careful, the grater is sharp.', 'Осторожно, тёрка острая.'],
                ['ladle', '/ˈleɪdl/', 'половник', 'C1', 'n', 'She served the soup with a ladle.', 'Она разливала суп половником.', 'Hang the ladle next to the stove.', 'Повесь половник рядом с плитой.'],
                ['spatula', '/ˈspætʃələ/', 'кухонная лопатка', 'C1', 'n', 'Turn the pancake with a spatula.', 'Переверни блин лопаткой.', 'A wooden spatula will not scratch the pan.', 'Деревянная лопатка не поцарапает сковороду.'],
                ['colander', '/ˈkʌləndə/', 'дуршлаг', 'C2', 'n', 'Drain the pasta in a colander.', 'Откинь макароны на дуршлаг.', 'Wash the berries in a colander.', 'Промой ягоды в дуршлаге.'],
                ['peel', '/piːl/', 'чистить (кожуру); кожура', 'B1', 'v', 'Peel the potatoes before boiling them.', 'Почисти картошку перед варкой.', 'Can you peel an orange for me?', 'Очистишь мне апельсин?'],
                ['chop', '/tʃɒp/', 'рубить, мелко резать', 'B1', 'v', 'Chop the onions finely.', 'Мелко порежь лук.', 'He chopped some parsley.', 'Он нарезал петрушку.'],
                ['slice', '/slaɪs/', 'резать ломтиками; ломтик', 'B1', 'v', 'Slice the bread thinly.', 'Нарежь хлеб тонкими ломтиками.', 'Would you like a slice of cake?', 'Хочешь кусочек торта?'],
                ['dice', '/daɪs/', 'резать кубиками', 'C1', 'v', 'Dice the carrots for the soup.', 'Порежь морковь кубиками для супа.', 'First, dice the meat.', 'Сначала нарежь мясо кубиками.'],
                ['grate', '/ɡreɪt/', 'тереть на тёрке', 'B2', 'v', 'Grate some cheese over the pasta.', 'Натри немного сыра на пасту.', 'I always grate the carrots.', 'Я всегда тру морковь на тёрке.'],
                ['stir', '/stɜː/', 'помешивать, размешивать', 'B1', 'v', 'Stir the sauce all the time.', 'Постоянно помешивай соус.', 'She stirred sugar into her coffee.', 'Она размешала сахар в кофе.'],
                ['fry', '/fraɪ/', 'жарить', 'A2', 'v', 'Fry the eggs in a little oil.', 'Пожарь яйца на небольшом количестве масла.', 'We fry fish on Fridays.', 'По пятницам мы жарим рыбу.'],
                ['roast', '/rəʊst/', 'запекать, жарить в духовке', 'B1', 'v', 'We roast a chicken on Sundays.', 'По воскресеньям мы запекаем курицу.', 'Roast the vegetables for an hour.', 'Запекайте овощи час.'],
                ['grill', '/ɡrɪl/', 'жарить на гриле; гриль', 'B1', 'v', 'Grill the sausages for ten minutes.', 'Жарьте сосиски на гриле десять минут.', 'He is grilling meat in the garden.', 'Он жарит мясо на гриле в саду.'],
                ['knead', '/niːd/', 'месить (тесто)', 'C2', 'v', 'Knead the dough for five minutes.', 'Месите тесто пять минут.', 'My grandmother kneads bread by hand.', 'Бабушка месит тесто для хлеба руками.'],
                ['marinate', '/ˈmærɪneɪt/', 'мариновать', 'C2', 'v', 'Marinate the meat overnight.', 'Замаринуйте мясо на ночь.', 'The chicken marinates in lemon juice.', 'Курица маринуется в лимонном соке.'],
                ['season', '/ˈsiːzn/', 'приправлять', 'B2', 'v', 'Season the soup with salt and pepper.', 'Приправьте суп солью и перцем.', 'She seasoned the salad with herbs.', 'Она приправила салат травами.'],
                ['flour', '/ˈflaʊə/', 'мука', 'A2', 'n', 'You need flour and eggs for pancakes.', 'Для блинов нужны мука и яйца.', 'Add the flour slowly.', 'Постепенно добавляйте муку.'],
                ['pepper', '/ˈpepə/', 'перец', 'A2', 'n', 'Pass me the salt and pepper.', 'Передай мне соль и перец.', 'I added a red pepper to the salad.', 'Я добавил в салат красный перец.'],
                ['spice', '/spaɪs/', 'специя, пряность', 'B1', 'n', 'Cinnamon is my favourite spice.', 'Корица — моя любимая пряность.', 'This dish needs more spice.', 'Этому блюду не хватает специй.'],
                ['oil', '/ɔɪl/', 'растительное масло', 'A2', 'n', 'Add a spoon of olive oil.', 'Добавьте ложку оливкового масла.', 'The oil is very hot now.', 'Масло уже очень горячее.'],
                ['vinegar', '/ˈvɪnɪɡə/', 'уксус', 'B2', 'n', 'Mix the oil with vinegar.', 'Смешайте масло с уксусом.', 'A little vinegar improves the sauce.', 'Немного уксуса улучшит соус.'],
                ['dough', '/dəʊ/', 'тесто', 'B2', 'n', 'Leave the dough to rise.', 'Дайте тесту подняться.', 'Roll out the dough on the table.', 'Раскатайте тесто на столе.'],
                ['sauce', '/sɔːs/', 'соус', 'A2', 'n', 'The pasta comes with tomato sauce.', 'Паста подаётся с томатным соусом.', 'This sauce is too thick.', 'Этот соус слишком густой.'],
                ['broth', '/brɒθ/', 'бульон', 'C1', 'n', 'She made a chicken broth.', 'Она сварила куриный бульон.', 'Add the rice to the broth.', 'Добавьте рис в бульон.'],
                ['garlic', '/ˈɡɑːlɪk/', 'чеснок', 'B1', 'n', 'Crush two cloves of garlic.', 'Раздавите два зубчика чеснока.', 'I love bread with garlic.', 'Я люблю хлеб с чесноком.'],
                ['onion', '/ˈʌnjən/', 'лук (репчатый)', 'A2', 'n', 'Fry the onion until golden.', 'Обжарьте лук до золотистого цвета.', 'Cutting an onion makes me cry.', 'Когда я режу лук, я плачу.'],
                ['flavour', '/ˈfleɪvə/', 'вкус, аромат', 'B1', 'n', 'Herbs give the dish more flavour.', 'Травы придают блюду аромат.', 'Which flavour of ice cream do you want?', 'Какой вкус мороженого ты хочешь?'],
                ['taste', '/teɪst/', 'пробовать на вкус; вкус', 'A2', 'v', 'Taste the soup before adding salt.', 'Попробуй суп, прежде чем солить.', 'These apples taste sweet.', 'Эти яблоки сладкие на вкус.'],
                ['salty', '/ˈsɔːlti/', 'солёный', 'B1', 'a', 'The soup is too salty.', 'Суп слишком солёный.', 'I like salty snacks.', 'Я люблю солёные закуски.'],
                ['spicy', '/ˈspaɪsi/', 'острый, пряный', 'B1', 'a', 'Do you like spicy food?', 'Ты любишь острую еду?', 'This curry is very spicy.', 'Это карри очень острое.'],
                ['ripe', '/raɪp/', 'спелый', 'B2', 'a', 'Choose a ripe banana.', 'Выбери спелый банан.', 'The tomatoes are not ripe yet.', 'Помидоры ещё не спелые.'],
                ['dessert', '/dɪˈzɜːt/', 'десерт', 'A2', 'n', 'What would you like for dessert?', 'Что вы будете на десерт?', 'The dessert was delicious.', 'Десерт был восхитительный.'],
                ['leftovers', '/ˈleftəʊvəz/', 'остатки еды', 'C1', 'n', 'We had leftovers for lunch.', 'На обед мы доели остатки.', 'Put the leftovers in the fridge.', 'Убери остатки в холодильник.'],
                ['tablespoon', '/ˈteɪblspuːn/', 'столовая ложка', 'B2', 'n', 'Add one tablespoon of honey.', 'Добавьте столовую ложку мёда.', 'Measure the oil with a tablespoon.', 'Отмерьте масло столовой ложкой.'],
                ['teaspoon', '/ˈtiːspuːn/', 'чайная ложка', 'B1', 'n', 'I take one teaspoon of sugar.', 'Я кладу одну чайную ложку сахара.', 'Add half a teaspoon of salt.', 'Добавьте полчайной ложки соли.']
            ]
        },
        {
            id: 'hobby', group: 'leisure', icon:'🎨', title: 'Хобби и досуг', en: 'Hobbies & Leisure',
            base: ['ielts_b1_100', 'noun_a1_105', 'noun_a2_208', 'v_a2_44', 'noun_a2_74', 'noun_a2_73', 'noun_b1_185', 'noun_a1_196',
                'noun_a1_197', 'noun_a2_33', 'w_v_121', 'ielts_a2_119', 'w_v_176', 'v_a2_94', 'noun_b1_293', 'adj_a2_48',
                'noun_c1_8', 'colloc_b1_71', 'collocation_a2_42'],
            extra: [
                ['hobby', '/ˈhɒbi/', 'хобби, увлечение', 'A1', 'n', 'My favourite hobby is cooking.', 'Моё любимое хобби — готовка.', 'Do you have a hobby?', 'У тебя есть хобби?'],
                ['free time', '/ˌfriː ˈtaɪm/', 'свободное время', 'A1', 'c', 'What do you do in your free time?', 'Что ты делаешь в свободное время?', 'I have very little free time.', 'У меня очень мало свободного времени.'],
                ['pastime', '/ˈpɑːstaɪm/', 'времяпрепровождение', 'C1', 'n', 'Fishing is a popular pastime here.', 'Рыбалка здесь — популярное занятие.', 'Reading was her favourite pastime.', 'Чтение было её любимым занятием.'],
                ['drawing', '/ˈdrɔːɪŋ/', 'рисование; рисунок', 'A2', 'n', 'She is very good at drawing.', 'Она отлично рисует.', 'This drawing is by my son.', 'Этот рисунок сделал мой сын.'],
                ['painting', '/ˈpeɪntɪŋ/', 'живопись; картина', 'A2', 'n', 'He took up painting last year.', 'В прошлом году он занялся живописью.', 'There is a painting on the wall.', 'На стене висит картина.'],
                ['photography', '/fəˈtɒɡrəfi/', 'фотография (занятие)', 'B1', 'n', 'I am interested in photography.', 'Я увлекаюсь фотографией.', 'She is taking a photography course.', 'Она ходит на курсы фотографии.'],
                ['gardening', '/ˈɡɑːdnɪŋ/', 'садоводство', 'B1', 'n', 'Gardening helps me relax.', 'Работа в саду помогает мне расслабиться.', 'My parents enjoy gardening.', 'Мои родители любят заниматься садом.'],
                ['knitting', '/ˈnɪtɪŋ/', 'вязание', 'B2', 'n', 'My aunt taught me knitting.', 'Тётя научила меня вязать.', 'Knitting is popular again.', 'Вязание снова в моде.'],
                ['sewing', '/ˈsəʊɪŋ/', 'шитьё', 'B2', 'n', 'She does all the sewing herself.', 'Она всё шьёт сама.', 'I bought a sewing machine.', 'Я купил швейную машинку.'],
                ['embroidery', '/ɪmˈbrɔɪdəri/', 'вышивка', 'C1', 'n', 'The dress has beautiful embroidery.', 'На платье красивая вышивка.', 'Embroidery requires patience.', 'Вышивание требует терпения.'],
                ['pottery', '/ˈpɒtəri/', 'гончарное дело, керамика', 'C1', 'n', 'He goes to a pottery class.', 'Он ходит на занятия по керамике.', 'The shop sells local pottery.', 'В магазине продают местную керамику.'],
                ['fishing', '/ˈfɪʃɪŋ/', 'рыбалка', 'A2', 'n', 'We go fishing at the weekend.', 'В выходные мы ходим на рыбалку.', 'Fishing is not allowed here.', 'Здесь рыбачить запрещено.'],
                ['hiking', '/ˈhaɪkɪŋ/', 'пеший туризм, походы', 'B1', 'n', 'We went hiking in the mountains.', 'Мы ходили в поход в горы.', 'You need good boots for hiking.', 'Для походов нужны хорошие ботинки.'],
                ['camping', '/ˈkæmpɪŋ/', 'отдых с палатками', 'A2', 'n', 'They love camping in summer.', 'Летом они любят отдыхать с палатками.', 'We are going camping by the lake.', 'Мы едем с палатками на озеро.'],
                ['cycling', '/ˈsaɪklɪŋ/', 'езда на велосипеде', 'A2', 'n', 'Cycling keeps me fit.', 'Велосипед помогает мне держать форму.', 'Let us go cycling in the park.', 'Давай покатаемся на велосипедах в парке.'],
                ['swimming', '/ˈswɪmɪŋ/', 'плавание', 'A1', 'n', 'I go swimming twice a week.', 'Я плаваю дважды в неделю.', 'Swimming is good for your back.', 'Плавание полезно для спины.'],
                ['jogging', '/ˈdʒɒɡɪŋ/', 'бег трусцой', 'B1', 'n', 'He goes jogging every morning.', 'Он бегает каждое утро.', 'Jogging is a cheap way to stay healthy.', 'Бег — недорогой способ быть здоровым.'],
                ['dancing', '/ˈdɑːnsɪŋ/', 'танцы', 'A1', 'n', 'We went dancing on Saturday.', 'В субботу мы ходили на танцы.', 'Her dancing is wonderful.', 'Она чудесно танцует.'],
                ['singing', '/ˈsɪŋɪŋ/', 'пение', 'A2', 'n', 'She has singing lessons.', 'Она берёт уроки пения.', 'I can hear someone singing.', 'Я слышу, как кто-то поёт.'],
                ['guitar', '/ɡɪˈtɑː/', 'гитара', 'A1', 'n', 'Can you play the guitar?', 'Ты умеешь играть на гитаре?', 'He got a guitar for his birthday.', 'Ему подарили гитару на день рождения.'],
                ['piano', '/piˈænəʊ/', 'пианино, фортепиано', 'A1', 'n', 'My sister plays the piano.', 'Моя сестра играет на пианино.', 'There is an old piano in the hall.', 'В зале стоит старое пианино.'],
                ['violin', '/ˌvaɪəˈlɪn/', 'скрипка', 'A2', 'n', 'He practises the violin every day.', 'Он каждый день занимается на скрипке.', 'The violin solo was beautiful.', 'Соло на скрипке было прекрасно.'],
                ['concert', '/ˈkɒnsət/', 'концерт', 'A2', 'n', 'We have tickets for the concert.', 'У нас есть билеты на концерт.', 'The concert starts at eight.', 'Концерт начинается в восемь.'],
                ['band', '/bænd/', 'музыкальная группа', 'A2', 'n', 'He plays drums in a band.', 'Он играет на барабанах в группе.', 'My favourite band is on tour.', 'Моя любимая группа на гастролях.'],
                ['song', '/sɒŋ/', 'песня', 'A1', 'n', 'This song is very popular.', 'Эта песня очень популярна.', 'She wrote a song about home.', 'Она написала песню о доме.'],
                ['chess', '/tʃes/', 'шахматы', 'A2', 'n', 'My grandfather taught me chess.', 'Дедушка научил меня играть в шахматы.', 'Would you like a game of chess?', 'Сыграем партию в шахматы?'],
                ['board game', '/ˈbɔːd ɡeɪm/', 'настольная игра', 'B1', 'c', 'We played a board game after dinner.', 'После ужина мы играли в настольную игру.', 'This board game is for four players.', 'Эта настольная игра на четверых.'],
                ['video game', '/ˈvɪdiəʊ ɡeɪm/', 'видеоигра', 'A2', 'c', 'He spends hours on one video game.', 'Он часами играет в одну видеоигру.', 'This video game teaches history.', 'Эта видеоигра учит истории.'],
                ['puzzle', '/ˈpʌzl/', 'головоломка, пазл', 'B1', 'n', 'I like doing a puzzle in the evening.', 'Вечером я люблю собирать пазл.', 'This puzzle has a thousand pieces.', 'В этом пазле тысяча деталей.'],
                ['stamp', '/stæmp/', 'почтовая марка', 'A2', 'n', 'He has a rare stamp in his album.', 'У него в альбоме есть редкая марка.', 'I need a stamp for this letter.', 'Мне нужна марка на это письмо.'],
                ['club', '/klʌb/', 'клуб, кружок', 'A2', 'n', 'She joined a chess club.', 'Она вступила в шахматный клуб.', 'Our book club meets on Fridays.', 'Наш книжный клуб собирается по пятницам.'],
                ['member', '/ˈmembə/', 'участник, член клуба', 'A2', 'n', 'He is a member of a sports club.', 'Он член спортивного клуба.', 'Every member pays a small fee.', 'Каждый участник платит небольшой взнос.'],
                ['sculpture', '/ˈskʌlptʃə/', 'скульптура', 'B2', 'n', 'There is a sculpture in the garden.', 'В саду стоит скульптура.', 'She studies sculpture.', 'Она изучает скульптуру.'],
                ['gallery', '/ˈɡæləri/', 'галерея', 'B1', 'n', 'We visited an art gallery.', 'Мы посетили художественную галерею.', 'The gallery is closed on Mondays.', 'Галерея закрыта по понедельникам.'],
                ['exhibition', '/ˌeksɪˈbɪʃn/', 'выставка', 'B1', 'n', 'The museum has a new exhibition.', 'В музее открылась новая выставка.', 'Her photos are in an exhibition.', 'Её фотографии выставлены на выставке.'],
                ['theatre', '/ˈθɪətə/', 'театр', 'A2', 'n', 'We are going to the theatre tonight.', 'Сегодня вечером мы идём в театр.', 'The theatre was full.', 'Театр был полон.'],
                ['performance', '/pəˈfɔːməns/', 'представление, выступление', 'B1', 'n', 'The performance lasted two hours.', 'Представление длилось два часа.', 'It was her first performance on stage.', 'Это было её первое выступление на сцене.'],
                ['picnic', '/ˈpɪknɪk/', 'пикник', 'A2', 'n', 'We had a picnic by the river.', 'Мы устроили пикник у реки.', 'Take some fruit for the picnic.', 'Возьми фрукты на пикник.'],
                ['tent', '/tent/', 'палатка', 'A2', 'n', 'We slept in a tent.', 'Мы спали в палатке.', 'Can you help me put up the tent?', 'Поможешь поставить палатку?'],
                ['skiing', '/ˈskiːɪŋ/', 'катание на лыжах', 'A2', 'n', 'They go skiing every winter.', 'Они каждую зиму катаются на лыжах.', 'Skiing can be expensive.', 'Лыжи могут быть дорогим удовольствием.'],
                ['skating', '/ˈskeɪtɪŋ/', 'катание на коньках', 'B1', 'n', 'Let us go skating on Sunday.', 'Давай в воскресенье покатаемся на коньках.', 'She is learning figure skating.', 'Она учится фигурному катанию.'],
                ['surfing', '/ˈsɜːfɪŋ/', 'сёрфинг', 'B1', 'n', 'The beach is perfect for surfing.', 'Этот пляж идеален для сёрфинга.', 'He tried surfing in Portugal.', 'Он попробовал сёрфинг в Португалии.'],
                ['climbing', '/ˈklaɪmɪŋ/', 'скалолазание', 'B1', 'n', 'Climbing makes your arms strong.', 'Скалолазание укрепляет руки.', 'We tried climbing at the sports centre.', 'Мы попробовали скалолазание в спортцентре.'],
                ['baking', '/ˈbeɪkɪŋ/', 'выпечка (занятие)', 'B1', 'n', 'Baking is my weekend hobby.', 'Выпечка — моё хобби по выходным.', 'The smell of baking filled the house.', 'Дом наполнился запахом выпечки.'],
                ['journal', '/ˈdʒɜːnl/', 'дневник; журнал', 'B2', 'n', 'I write in my journal every night.', 'Я каждый вечер пишу в дневнике.', 'She keeps a travel journal.', 'Она ведёт дневник путешествий.'],
                ['novel', '/ˈnɒvl/', 'роман', 'B1', 'n', 'I am reading a detective novel.', 'Я читаю детективный роман.', 'Her first novel was a success.', 'Её первый роман имел успех.'],
                ['enthusiast', '/ɪnˈθjuːziæst/', 'энтузиаст, любитель', 'C1', 'n', 'He is a keen cycling enthusiast.', 'Он страстный любитель велоспорта.', 'The forum is popular with photography enthusiasts.', 'Форум популярен у любителей фотографии.'],
                ['keen on', '/ˈkiːn ɒn/', 'увлекаться чем-либо', 'B1', 'c', 'I am very keen on gardening.', 'Я очень увлекаюсь садоводством.', 'She is not keen on sport.', 'Она не большая поклонница спорта.']
            ]
        }
    ].concat(window.TOPIC_RAW || []);

    const POS = { n: 'noun', v: 'verb', a: 'adjective', c: 'collocation' };
    window.EXTRA_DICTIONARIES = window.EXTRA_DICTIONARIES || [];

    TOPICS.forEach(t => {
        const ids = t.base.slice();
        t.extra.forEach(([word, transcription, translation, level, pos, en1, ru1, en2, ru2]) => {
            const id = `topic_${t.id}_${word.replace(/[^a-z0-9]+/gi, '_').toLowerCase()}`;
            ids.push(id);
            window.EXTRA_DICTIONARIES.push({
                id, word, transcription, translation, level, category: POS[pos], status: 0,
                examples: [{ en: en1, ru: ru1 }, { en: en2, ru: ru2 }], family: []
            });
        });
        t.wordIds = ids;
        delete t.base;
        delete t.extra;
    });

    window.TOPICS = TOPICS;
})();
