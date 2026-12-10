// ielts_sp_bank.js — банк вопросов для практики Speaking: темы, Part 1, карточки Part 2 и вопросы Part 3 к ним.
// Вопросы написаны для приложения в стиле экзамена (не из официальных материалов).
// Формат: { id, icon, title, p1: [вопросы], cards: [{ title, points: [пункты карточки], p3: [вопросы обсуждения] }] }
window.IELTS_SKILLS = window.IELTS_SKILLS || {};
window.IELTS_SP_BANK = [
    { id: 'hometown', icon: '🏘', title: 'Родной город', en: { title: 'Hometown' }, p1: [
        'Where is your hometown?',
        'What do you like most about the place where you grew up?',
        'Is there anything you would like to change about your hometown?',
        'Has your hometown changed much since you were a child?',
        'Is your hometown a good place for young people to live?',
        'Would you like to live in your hometown in the future?'
    ], cards: [
        { title: 'Describe a place in your town or city that you like to visit.', points: ['where it is', 'what it looks like', 'how often you go there', 'and explain why you like visiting this place.'], p3: [
            'What kinds of public places do people in your country enjoy visiting?',
            'Should local governments spend more money on parks and public spaces?',
            'How have city centres changed in recent years?',
            'Do you think towns will look very different in fifty years?'
        ] },
        { title: 'Describe a change that would improve the area where you live.', points: ['what the change is', 'why it is needed', 'how it could be made', 'and explain how it would improve people\'s lives.'], p3: [
            'Who should be responsible for improving local areas: the government or residents?',
            'Why do some people move away from small towns?',
            'What are the advantages of living in a big city?',
            'How can cities be made more pleasant to live in?'
        ] }
    ] },
    { id: 'home', icon: '🏠', title: 'Дом и жильё', en: { title: 'Home and housing' }, p1: [
        'Do you live in a house or a flat?',
        'Which room in your home do you spend the most time in?',
        'What would you change about your home if you could?',
        'Do you plan to live there for a long time?',
        'Did you live in a different kind of home when you were a child?',
        'What does an ideal home look like for you?'
    ], cards: [
        { title: 'Describe a home you have visited that you really liked.', points: ['whose home it was', 'where it was', 'what it was like inside', 'and explain why you liked it so much.'], p3: [
            'What makes a house feel like a home?',
            'Is it better to rent or to buy a home?',
            'Why are houses so expensive in many big cities?',
            'How might homes change in the future?'
        ] },
        { title: 'Describe a time you moved to a new place.', points: ['when it was', 'where you moved', 'why you moved', 'and explain how you felt about the move.'], p3: [
            'Why do people move house more often nowadays than in the past?',
            'What are the difficulties of moving to a new country?',
            'Do you think young adults should live with their parents?',
            'How does the place where people live affect their lifestyle?'
        ] }
    ] },
    { id: 'workstudy', icon: '🎒', title: 'Работа и учёба', en: { title: 'Work and studies' }, p1: [
        'Do you work or are you a student?',
        'Why did you choose this job or subject?',
        'What is the most interesting part of your work or studies?',
        'Do you prefer working alone or with other people?',
        'What would you like to do in the future?',
        'Is there anything you find difficult about your job or course?'
    ], cards: [
        { title: 'Describe a job you would like to do in the future.', points: ['what the job is', 'what skills it requires', 'how you could get this job', 'and explain why you would like to do it.'], p3: [
            'What do young people consider when choosing a career?',
            'Is it better to have a well-paid job or an interesting one?',
            'How has technology changed the way people work?',
            'Will people work fewer hours in the future?'
        ] },
        { title: 'Describe a teacher who had a strong influence on you.', points: ['who the teacher was', 'what subject they taught', 'what they were like', 'and explain how they influenced you.'], p3: [
            'What qualities make a good teacher?',
            'Should schools focus more on practical skills or on academic subjects?',
            'How is learning online different from learning in a classroom?',
            'Do you think teachers will be replaced by technology one day?'
        ] }
    ] },
    { id: 'hobbies', icon: '🎨', title: 'Хобби и свободное время', en: { title: 'Hobbies and free time' }, p1: [
        'What do you usually do in your free time?',
        'Do you have more free time now than in the past?',
        'Is there a hobby you would like to take up?',
        'Do you prefer spending your free time indoors or outdoors?',
        'What did you like to do in your free time as a child?',
        'Do you usually spend your weekends with friends or family?'
    ], cards: [
        { title: 'Describe a hobby that you enjoy.', points: ['what the hobby is', 'when you started it', 'how often you do it', 'and explain why you enjoy it.'], p3: [
            'Why do some people have no hobbies at all?',
            'Are hobbies more popular among young people or older people?',
            'Can a hobby turn into a successful career?',
            'How have the ways people spend their free time changed?'
        ] },
        { title: 'Describe something you do to relax.', points: ['what you do', 'when and where you do it', 'who you do it with', 'and explain why it helps you relax.'], p3: [
            'Why do many people find it hard to relax these days?',
            'Do you think people have a good work-life balance in your country?',
            'Should employers do more to reduce stress at work?',
            'Is it better to relax alone or with other people?'
        ] }
    ] },
    { id: 'food', icon: '🍝', title: 'Еда и кулинария', en: { title: 'Food and cooking' }, p1: [
        'What kind of food do you like?',
        'Do you often cook at home?',
        'Is there any food you didn\'t like as a child but enjoy now?',
        'How often do you eat out?',
        'What is a traditional dish from your country?',
        'Do you think you have a healthy diet?'
    ], cards: [
        { title: 'Describe a memorable meal you had.', points: ['where you had it', 'who you were with', 'what you ate', 'and explain why it was memorable.'], p3: [
            'Why do people like to celebrate special occasions with food?',
            'How have eating habits changed in your country?',
            'Is fast food a serious problem for public health?',
            'Should children learn how to cook at school?'
        ] },
        { title: 'Describe a dish that is popular in your country.', points: ['what the dish is', 'how it is made', 'when people usually eat it', 'and explain why it is popular.'], p3: [
            'Why is it important to keep traditional recipes alive?',
            'Do young people cook less than their parents did?',
            'What are the benefits of trying food from other countries?',
            'Will people eat very different food in the future?'
        ] }
    ] },
    { id: 'travel', icon: '✈️', title: 'Путешествия', en: { title: 'Travel' }, p1: [
        'Do you like travelling?',
        'Where did you go on your last holiday?',
        'Do you prefer travelling alone or with others?',
        'Is there a country you would really like to visit?',
        'What do you usually take with you when you travel?',
        'Did you travel much with your family when you were young?'
    ], cards: [
        { title: 'Describe a trip you really enjoyed.', points: ['where you went', 'who you went with', 'what you did there', 'and explain why you enjoyed it so much.'], p3: [
            'Why do people like to travel abroad?',
            'What are the negative effects of tourism on popular places?',
            'Is it better to travel independently or on an organised tour?',
            'How will travel change in the future?'
        ] },
        { title: 'Describe a place you would like to visit one day.', points: ['where it is', 'how you learned about it', 'what you would do there', 'and explain why you want to go there.'], p3: [
            'How do people usually choose where to go on holiday?',
            'Do social media influence where people travel?',
            'Should famous tourist sites limit the number of visitors?',
            'What can tourists learn from visiting other countries?'
        ] }
    ] },
    { id: 'weather', icon: '☀️', title: 'Погода и природа', en: { title: 'Weather and nature' }, p1: [
        'What is the weather usually like where you live?',
        'What is your favourite season?',
        'Does the weather affect your mood?',
        'Do you check the weather forecast often?',
        'Do you prefer hot or cold weather?',
        'How often do you spend time in nature?'
    ], cards: [
        { title: 'Describe a beautiful natural place you have visited.', points: ['where it is', 'when you went there', 'what you saw', 'and explain why you found it beautiful.'], p3: [
            'Why is it important for people to spend time in nature?',
            'Do children today spend less time outdoors than in the past?',
            'How can we protect natural areas from damage?',
            'Should national parks be free for everyone to visit?'
        ] },
        { title: 'Describe a time when the weather spoiled your plans.', points: ['when it happened', 'what you had planned', 'what the weather was like', 'and explain what you did instead.'], p3: [
            'How does the weather affect people\'s everyday lives?',
            'Why do you think extreme weather is becoming more common?',
            'What can individuals do to help fight climate change?',
            'Should governments do more to protect the environment?'
        ] }
    ] },
    { id: 'people', icon: '👪', title: 'Семья и друзья', en: { title: 'Family and friends' }, p1: [
        'Do you have a large or a small family?',
        'How much time do you spend with your family?',
        'Who are you closest to in your family?',
        'How often do you see your friends?',
        'Do you prefer having a few close friends or many friends?',
        'What do you usually do when you meet your friends?'
    ], cards: [
        { title: 'Describe a friend you have known for a long time.', points: ['who this person is', 'how you met', 'what you do together', 'and explain why your friendship has lasted.'], p3: [
            'What makes someone a good friend?',
            'Is it easier to make friends as a child or as an adult?',
            'Can online friendships be as strong as real-life ones?',
            'Why do some friendships end?'
        ] },
        { title: 'Describe a family member you admire.', points: ['who this person is', 'what they are like', 'what they have achieved', 'and explain why you admire them.'], p3: [
            'How have families changed in your country over the last few decades?',
            'What role do grandparents play in families today?',
            'Should adult children look after their elderly parents?',
            'Do parents spend enough time with their children nowadays?'
        ] }
    ] },
    { id: 'tech', icon: '📱', title: 'Технологии и интернет', en: { title: 'Technology and the internet' }, p1: [
        'How often do you use your phone?',
        'What do you mostly use the internet for?',
        'Could you live without your phone for a week?',
        'Which apps do you use most often?',
        'Did you use computers much when you were at school?',
        'Do you think you spend too much time online?'
    ], cards: [
        { title: 'Describe a piece of technology you find very useful.', points: ['what it is', 'when you got it', 'how you use it', 'and explain why it is so useful to you.'], p3: [
            'How has technology changed the way people communicate?',
            'Are there any disadvantages to relying on technology?',
            'Should children\'s screen time be limited?',
            'What technology do you think will be invented in the next twenty years?'
        ] },
        { title: 'Describe a website or app that you use a lot.', points: ['what it is', 'how you found out about it', 'what you use it for', 'and explain why you like it.'], p3: [
            'Why are some apps so addictive?',
            'Is it safe to share personal information online?',
            'How do social media affect young people?',
            'Should companies be allowed to collect data about their users?'
        ] }
    ] },
    { id: 'shopping', icon: '🛍', title: 'Покупки и одежда', en: { title: 'Shopping and clothes' }, p1: [
        'Do you enjoy shopping?',
        'Do you prefer shopping online or in shops?',
        'What kind of clothes do you usually wear?',
        'Has your style changed since you were a teenager?',
        'Do you ever buy things you don\'t really need?',
        'Is there a shop you go to regularly?'
    ], cards: [
        { title: 'Describe something you bought recently that you are happy with.', points: ['what it was', 'where you bought it', 'why you bought it', 'and explain why you are happy with it.'], p3: [
            'Why do people buy things they don\'t need?',
            'How has online shopping changed the way people shop?',
            'Do advertisements have too much influence on young people?',
            'Is it better to buy cheap things or expensive things that last longer?'
        ] },
        { title: 'Describe a piece of clothing that is special to you.', points: ['what it is', 'where you got it', 'when you wear it', 'and explain why it is special to you.'], p3: [
            'Why do some people care a lot about fashion?',
            'Should students wear school uniforms?',
            'What are the environmental effects of the fashion industry?',
            'Do clothes say a lot about a person\'s personality?'
        ] }
    ] },
    { id: 'sport', icon: '⚽', title: 'Спорт и здоровье', en: { title: 'Sport and health' }, p1: [
        'Do you do any sport or exercise?',
        'What sports are popular in your country?',
        'Did you play any sports at school?',
        'Do you prefer watching sport or playing it?',
        'What do you do to stay healthy?',
        'Would you like to try a new sport?'
    ], cards: [
        { title: 'Describe a sport or physical activity you enjoy.', points: ['what it is', 'when you started doing it', 'how often you do it', 'and explain why you enjoy it.'], p3: [
            'Why do some people find it hard to exercise regularly?',
            'Should physical education be compulsory at school?',
            'Are professional athletes paid too much?',
            'How can governments encourage people to live more healthily?'
        ] },
        { title: 'Describe a time when you made a change to live more healthily.', points: ['what the change was', 'why you made it', 'how difficult it was', 'and explain how it affected your life.'], p3: [
            'Is it easier to be healthy now than in the past?',
            'What are the main health problems in your country?',
            'Should unhealthy food be taxed more heavily?',
            'Who is responsible for a person\'s health: the individual or the state?'
        ] }
    ] },
    { id: 'music', icon: '🎵', title: 'Музыка', en: { title: 'Music' }, p1: [
        'What kind of music do you like?',
        'When do you usually listen to music?',
        'Can you play a musical instrument?',
        'Have your music tastes changed over the years?',
        'Have you ever been to a live concert?',
        'Do you prefer listening to music alone or with friends?'
    ], cards: [
        { title: 'Describe a song or piece of music that means a lot to you.', points: ['what it is', 'when you first heard it', 'what it is about', 'and explain why it is important to you.'], p3: [
            'Why does music have such a strong effect on people\'s emotions?',
            'Should all children learn to play a musical instrument?',
            'How has technology changed the music industry?',
            'Is traditional music still popular among young people in your country?'
        ] },
        { title: 'Describe a live performance you enjoyed.', points: ['what the performance was', 'where and when it took place', 'who you went with', 'and explain why you enjoyed it.'], p3: [
            'Why do people still go to concerts when they can listen to music at home?',
            'Should the government support artists and musicians?',
            'What makes a performer successful?',
            'Are tickets for live events too expensive nowadays?'
        ] }
    ] },
    { id: 'books', icon: '📚', title: 'Книги и чтение', en: { title: 'Books and reading' }, p1: [
        'Do you like reading?',
        'What kind of books do you enjoy?',
        'Do you prefer paper books or e-books?',
        'Did you read a lot as a child?',
        'Where do you usually read?',
        'Is there a book you would like to read again?'
    ], cards: [
        { title: 'Describe a book that you enjoyed reading.', points: ['what the book was', 'when you read it', 'what it was about', 'and explain why you enjoyed it.'], p3: [
            'Why do fewer young people read books for pleasure these days?',
            'Is reading still important in the age of the internet?',
            'Should parents read to their children every day?',
            'Will printed books disappear in the future?'
        ] },
        { title: 'Describe a book or article that changed your opinion about something.', points: ['what it was', 'how you found it', 'what it was about', 'and explain how it changed your opinion.'], p3: [
            'How do people decide whether information is reliable?',
            'Do newspapers still play an important role in society?',
            'Why do people believe false information online?',
            'Should schools teach students how to check facts?'
        ] }
    ] },
    { id: 'films', icon: '🎬', title: 'Фильмы и ТВ', en: { title: 'Films and TV' }, p1: [
        'Do you like watching films?',
        'What kind of films do you usually watch?',
        'Do you prefer watching films at home or at the cinema?',
        'Do you watch TV series?',
        'Who do you usually watch films with?',
        'Is there a film you have watched many times?'
    ], cards: [
        { title: 'Describe a film that made a strong impression on you.', points: ['what the film was', 'when you watched it', 'what it was about', 'and explain why it made such an impression.'], p3: [
            'Why are films based on true stories so popular?',
            'Do films have a strong influence on how people behave?',
            'Should there be stricter age limits for films and games?',
            'Will cinemas survive in the age of streaming?'
        ] },
        { title: 'Describe a TV programme you like to watch.', points: ['what the programme is', 'what it is about', 'when you watch it', 'and explain why you like it.'], p3: [
            'How has the way people watch TV changed?',
            'Is there too much advertising on television?',
            'Are reality shows good entertainment or a waste of time?',
            'Can television be a good way to educate people?'
        ] }
    ] },
    { id: 'transport', icon: '🚌', title: 'Транспорт', en: { title: 'Transport' }, p1: [
        'How do you usually get to work or school?',
        'Is public transport good where you live?',
        'Do you prefer travelling by car or by public transport?',
        'Can you drive?',
        'How long does your daily journey take?',
        'Did you walk or cycle much when you were a child?'
    ], cards: [
        { title: 'Describe a journey you remember well.', points: ['where you were going', 'how you travelled', 'what happened during the journey', 'and explain why you remember it.'], p3: [
            'What are the main transport problems in big cities?',
            'Should cars be banned from city centres?',
            'How can people be encouraged to use public transport?',
            'What will transport be like in fifty years?'
        ] },
        { title: 'Describe a time when you were late for something important.', points: ['what the event was', 'why you were late', 'what happened as a result', 'and explain how you felt about it.'], p3: [
            'Is being on time valued in your culture?',
            'Why do some people always seem to be late?',
            'Do people manage their time better now than in the past?',
            'Should employers allow flexible working hours?'
        ] }
    ] },
    { id: 'celebrations', icon: '🎉', title: 'Праздники и события', en: { title: 'Celebrations and events' }, p1: [
        'What is the most important holiday in your country?',
        'How do you usually celebrate your birthday?',
        'Do you like going to parties?',
        'Do you prefer big celebrations or small ones?',
        'What did you enjoy celebrating as a child?',
        'Do you give presents on special occasions?'
    ], cards: [
        { title: 'Describe a celebration you enjoyed.', points: ['what the occasion was', 'where it took place', 'who was there', 'and explain why you enjoyed it.'], p3: [
            'Why are traditional festivals important for a country?',
            'Have celebrations become too commercial?',
            'How do weddings in your country differ from the past?',
            'Do young people care about traditional holidays?'
        ] },
        { title: 'Describe a gift you gave to someone that made them happy.', points: ['what the gift was', 'who you gave it to', 'why you chose it', 'and explain how the person reacted.'], p3: [
            'Is it better to give money or a present?',
            'Why do people spend so much on gifts?',
            'Are handmade gifts more valuable than bought ones?',
            'How has gift-giving changed in your country?'
        ] }
    ] },
    { id: 'childhood', icon: '🧸', title: 'Детство и воспоминания', en: { title: 'Childhood and memories' }, p1: [
        'Where did you grow up?',
        'What did you enjoy doing as a child?',
        'Did you have a favourite toy?',
        'What was your primary school like?',
        'Do you still keep in touch with your childhood friends?',
        'Is there anything from your childhood you miss?'
    ], cards: [
        { title: 'Describe a happy memory from your childhood.', points: ['what happened', 'when and where it happened', 'who was with you', 'and explain why it is a happy memory for you.'], p3: [
            'Is childhood today happier than it was in the past?',
            'Do children grow up too quickly nowadays?',
            'What are the most important things parents can teach their children?',
            'Should young children be allowed to use smartphones?'
        ] },
        { title: 'Describe an old photograph that is important to you.', points: ['what is in the photo', 'when it was taken', 'where you keep it', 'and explain why it is important to you.'], p3: [
            'Why do people like to keep old photographs?',
            'How has taking photos changed with smartphones?',
            'Do people take too many photos nowadays?',
            'Is it important to remember the past?'
        ] }
    ] },
    { id: 'art', icon: '🖼', title: 'Искусство и творчество', en: { title: 'Art and creativity' }, p1: [
        'Do you like art?',
        'Have you ever been to an art gallery?',
        'Did you enjoy drawing when you were a child?',
        'Do you have any artwork in your home?',
        'Do you think you are a creative person?',
        'Would you like to learn a creative skill?'
    ], cards: [
        { title: 'Describe a museum or gallery you have visited.', points: ['where it is', 'when you went there', 'what you saw', 'and explain what you thought of it.'], p3: [
            'Why do people visit museums?',
            'Should museums be free for everyone?',
            'How can museums attract more young visitors?',
            'Is it important for a country to preserve its art and history?'
        ] },
        { title: 'Describe something creative you made.', points: ['what you made', 'when you made it', 'how you made it', 'and explain how you felt about it.'], p3: [
            'Can creativity be taught, or are people born creative?',
            'Do schools give enough attention to art and music?',
            'Will artificial intelligence replace human artists?',
            'Why is creativity important in many jobs today?'
        ] }
    ] },
    { id: 'animals', icon: '🐾', title: 'Животные', en: { title: 'Animals' }, p1: [
        'Do you have a pet?',
        'What animals are popular as pets in your country?',
        'Did you have a pet when you were a child?',
        'Do you like going to the zoo?',
        'Which wild animal would you most like to see?',
        'Are you afraid of any animals?'
    ], cards: [
        { title: 'Describe an animal you find interesting.', points: ['what the animal is', 'where it lives', 'what you know about it', 'and explain why you find it interesting.'], p3: [
            'Why is it important to protect wild animals?',
            'Should zoos exist?',
            'Is it right to use animals for scientific research?',
            'What can ordinary people do to protect wildlife?'
        ] },
        { title: 'Describe a pet you or someone you know had.', points: ['what kind of animal it was', 'who it belonged to', 'what it was like', 'and explain how people felt about it.'], p3: [
            'What are the benefits of having a pet?',
            'Should people living in flats be allowed to keep dogs?',
            'Why do some people spend so much money on their pets?',
            'Are children who grow up with pets more responsible?'
        ] }
    ] },
    { id: 'learning', icon: '🗣', title: 'Языки и обучение', en: { title: 'Languages and learning' }, p1: [
        'How long have you been learning English?',
        'What do you find most difficult about learning English?',
        'Would you like to learn another language?',
        'How do you usually learn new things?',
        'Do you prefer learning in a group or on your own?',
        'Is there a skill you would like to learn?'
    ], cards: [
        { title: 'Describe a skill you would like to learn.', points: ['what the skill is', 'why you want to learn it', 'how you would learn it', 'and explain how it would help you.'], p3: [
            'Is it more difficult for adults to learn new skills than for children?',
            'Which skills will be most important in the future?',
            'Should people learn practical skills like cooking at school?',
            'Why do people give up learning new things?'
        ] },
        { title: 'Describe a time when you learned something from a mistake.', points: ['what the mistake was', 'when it happened', 'what the result was', 'and explain what you learned from it.'], p3: [
            'Why are people often afraid of making mistakes?',
            'Should children be allowed to make their own mistakes?',
            'Is it important for leaders to admit their mistakes?',
            'Do schools focus too much on getting the right answer?'
        ] }
    ] },
    { id: 'routine', icon: '⏰', title: 'Распорядок дня', en: { title: 'Daily routine' }, p1: [
        'What is your daily routine like?',
        'Are you a morning person or an evening person?',
        'What time do you usually go to bed?',
        'Is your routine different at the weekend?',
        'Do you plan your day in advance?',
        'Would you like to change anything about your daily routine?'
    ], cards: [
        { title: 'Describe a busy day you had.', points: ['when it was', 'what you had to do', 'how you managed', 'and explain how you felt at the end of the day.'], p3: [
            'Why are people busier today than in the past?',
            'Is it a good idea to plan every part of your day?',
            'How can people manage their time more effectively?',
            'Does technology save us time or waste it?'
        ] },
        { title: 'Describe a goal you set for yourself.', points: ['what the goal was', 'when you set it', 'what you did to achieve it', 'and explain how you felt about the result.'], p3: [
            'Why is it important to set goals?',
            'Do young people today have different ambitions from their parents?',
            'Is success mainly the result of hard work or luck?',
            'Should parents push their children to achieve more?'
        ] }
    ] },
    { id: 'community', icon: '🤝', title: 'Соседи и общество', en: { title: 'Neighbours and community' }, p1: [
        'Do you know your neighbours well?',
        'Do neighbours in your country help each other?',
        'Have you ever done any volunteer work?',
        'Are there any community events where you live?',
        'Do you prefer living in a quiet area or a lively one?',
        'Is it important to be polite to strangers?'
    ], cards: [
        { title: 'Describe a time when you helped someone.', points: ['who you helped', 'what the situation was', 'how you helped', 'and explain how you felt afterwards.'], p3: [
            'Why do some people volunteer to help others?',
            'Should schools encourage students to do volunteer work?',
            'Are people less willing to help strangers than in the past?',
            'Who should help people in need: the government or charities?'
        ] },
        { title: 'Describe a person who does a lot to help others.', points: ['who this person is', 'what they do', 'how you know them', 'and explain why you think their work is important.'], p3: [
            'Which jobs are the most valuable to society?',
            'Should people like nurses and teachers be paid more?',
            'Do famous people have a responsibility to help others?',
            'How can communities become stronger?'
        ] }
    ] }
];
