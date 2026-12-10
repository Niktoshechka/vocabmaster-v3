// ielts_ls.js — вкладка «🎓 IELTS», блок Listening (этап 1: о разделе, типы заданий, тренажёр «на слух»).
// Тексты оригинальные. Экраны рисует сам (render.<sub>(api)), как ielts_rd.js; использует стили rd-* из Reading.
// Задание (item): { id, lines: [[голос, текст]], q, kind: 'gap' | 'choice', a: [варианты] | индекс, opts?, limit?, why, en: { why } }.
// Озвучка: audio/listening/<FNV-1a от "<голос>|<текст>">.mp3 + manifest.json
//   (D:\piper-work\export_listening.js → gen_listening.py, голоса VCTK, CC BY 4.0). Нет записи — читает голос устройства.
// Результаты тренажёра: vm_ielts.s['ls_d_<набор>'].
(function () {
    'use strict';

    // ---------- тренажёр «на слух»: 4 набора ----------
    // голоса: w1, w2, w3 — женские, m1, m2, m3 — мужские (m3 — австралийский); соответствие дикторам — в gen_listening.py
    const DRILLS = [
        {
            id: 'num', icon: '🔢', title: 'Числа, цены, даты', kind: 'gap',
            about: 'Телефоны, цены, даты, время, номера. Пиши цифрами: 245, 18.50, 23 March. В IELTS ответ цифрами всегда засчитывается.',
            en: { title: 'Numbers, prices, dates', about: 'Phone numbers, prices, dates, times, room numbers. Write figures: 245, 18.50, 23 March. Figures are always accepted in IELTS.' },
            items: [
                { id: 'n1', lines: [['w1', 'Can I take a contact number?'], ['m1', 'Yes, it’s oh one six two, double four, seven nine eight one.']], q: 'Phone number', a: ['0162447981'], why: '«Oh» = 0, «double four» = 44. Double перед цифрой значит, что она повторяется два раза.', en: { why: '“Oh” = 0, “double four” = 44: double means the digit is repeated.' } },
                { id: 'n2', lines: [['m1', 'How much is the course?'], ['w1', 'It’s two hundred and forty-five pounds, but students get a ten percent discount.']], q: 'Full price of the course: £ ______', a: ['245'], why: 'Полная цена — 245. Скидка 10 % — ловушка: спрашивают не про неё.', en: { why: 'The full price is 245. The 10% discount is a distractor.' } },
                { id: 'n3', lines: [['w2', 'When does the trip leave?'], ['m2', 'On the twenty-third of March, early in the morning.']], q: 'Date of the trip', a: ['23 March', 'March 23', '23/03', '23/3', '23.03'], why: 'The twenty-third of March = 23 March. Месяц пиши без ошибок: March с большой буквы не обязательно, но буквы важны.', en: { why: 'The twenty-third of March = 23 March. Spell the month correctly.' } },
                { id: 'n4', lines: [['w1', 'And the ticket price?'], ['m3', 'Adults pay eighteen pounds fifty; children go free.']], q: 'Adult ticket: £ ______', a: ['18.50'], why: 'Eighteen pounds fifty = 18.50 (фунты и пенсы через точку).', en: { why: 'Eighteen pounds fifty = 18.50.' } },
                { id: 'n5', lines: [['m1', 'What time does the museum open?'], ['w2', 'At half past nine on weekdays, and at ten on Sundays.']], q: 'Opening time on weekdays', a: ['9.30', '9:30', '9.30 am', '9:30 am', 'half past nine'], why: 'Half past nine = 9.30 (не «половина девятого»!). Десять — это воскресенье.', en: { why: 'Half past nine = 9.30. Ten o’clock is for Sundays.' } },
                { id: 'n6', lines: [['m2', 'The bridge was finally completed in nineteen sixty-eight.']], q: 'Year the bridge was completed', a: ['1968'], why: 'Годы читают парами: nineteen sixty-eight = 1968.', en: { why: 'Years are read in pairs: nineteen sixty-eight = 1968.' } },
                { id: 'n7', lines: [['w3', 'The library now holds around three hundred and fifty thousand books.']], q: 'Number of books', a: ['350000', '350,000'], why: 'Three hundred and fifty thousand = 350 000.', en: { why: 'Three hundred and fifty thousand = 350,000.' } },
                { id: 'n8', lines: [['m3', 'Your room is on the fourth floor. It’s number four one seven.']], q: 'Room number', a: ['417'], why: 'Номера комнат часто читают по цифрам: four one seven = 417. Fourth floor — этаж, а не номер.', en: { why: 'Room numbers are often read digit by digit: 417. The fourth floor is a distractor.' } },
                { id: 'n9', lines: [['w2', 'About sixty-two percent of the students said they preferred online classes.']], q: 'Students who preferred online classes: ______ %', a: ['62'], why: 'Sixty-two = 62. Не путай с twenty-six.', en: { why: 'Sixty-two = 62.' } },
                { id: 'n10', lines: [['m1', 'Your flight number is B, A, two oh nine five.']], q: 'Flight number', a: ['BA2095', 'BA 2095'], why: 'B, A — буквы, «oh» в числе = 0: BA2095.', en: { why: 'B, A are letters; “oh” inside a number = 0: BA2095.' } },
                { id: 'n11', lines: [['w1', 'Membership costs nine ninety-nine a month.']], q: 'Monthly membership: £ ______', a: ['9.99'], why: 'Nine ninety-nine = 9.99: цены часто называют без слов pounds и pence.', en: { why: 'Nine ninety-nine = 9.99: prices are often said without “pounds” and “pence”.' } },
                { id: 'n12', lines: [['m2', 'The deadline for the essay is Friday the fifth of June.']], q: 'Essay deadline (date)', a: ['5 June', 'June 5', '5/6', '05/06', '5.06'], why: 'The fifth of June = 5 June. Friday — день недели, его можно не писать.', en: { why: 'The fifth of June = 5 June. You do not need the weekday.' } },
                { id: 'n13', lines: [['w3', 'Each group has a maximum of fourteen students.']], q: 'Maximum group size', a: ['14'], why: 'Fourteen — ударение в конце (four-TEEN). У forty ударение в начале (FOR-ty).', en: { why: 'FourTEEN is stressed at the end; FORty at the start.' } },
                { id: 'n14', lines: [['m1', 'The tower is three hundred and twenty-four metres tall.']], q: 'Height of the tower: ______ m', a: ['324'], why: 'Three hundred and twenty-four = 324. «And» в британском варианте стоит после hundred.', en: { why: 'Three hundred and twenty-four = 324.' } }
            ]
        },
        {
            id: 'spell', icon: '🔤', title: 'Имена и буквы', kind: 'gap',
            about: 'Фамилии, улицы, индексы по буквам. Повтори алфавит: особенно путают A / E / I, G / J, R, Y и W (double U). Z по-британски — «zed».',
            en: { title: 'Names and spelling', about: 'Surnames, streets and postcodes spelt out. Learners often mix up A / E / I, G / J, R, Y and W (double U). In British English Z is “zed”.' },
            items: [
                { id: 's1', lines: [['w1', 'Could you spell your surname for me?'], ['m1', 'Sure. It’s Thompson. T, H, O, M, P, S, O, N.']], q: 'Surname', a: ['Thompson'], why: 'В фамилии есть немая P: Thompson. Без неё ответ не засчитают.', en: { why: 'There is a silent P: Thompson. Without it the answer is wrong.' } },
                { id: 's2', lines: [['m3', 'What’s the name of the street?'], ['w2', 'Kingsley Road. That’s K, I, N, G, S, L, E, Y.']], q: 'Address: ______ Road', a: ['Kingsley'], why: 'K, I, N, G, S, L, E, Y. Окончание -ley, а не -ly.', en: { why: 'K, I, N, G, S, L, E, Y: it ends in -ley, not -ly.' } },
                { id: 's3', lines: [['w1', 'And your first name?'], ['m2', 'Graham. G, R, A, H, A, M.']], q: 'First name', a: ['Graham'], why: 'G (джи), R (а:), A (эй), H (эйч). Буква A звучит как «эй», E — как «и:».', en: { why: 'G, R, A, H, A, M. A sounds like “ay”, E like “ee”.' } },
                { id: 's4', lines: [['m1', 'My surname is Bennett. B, E, double N, E, double T.']], q: 'Surname', a: ['Bennett'], why: 'Double N = NN, double T = TT: Bennett.', en: { why: 'Double N = NN, double T = TT: Bennett.' } },
                { id: 's5', lines: [['w2', 'What’s your postcode?'], ['m3', 'It’s C, B, two, nine, E, X.']], q: 'Postcode', a: ['CB2 9EX', 'CB29EX'], why: 'Британский индекс — буквы и цифры: CB2 9EX. E звучит как «и:», X — «экс».', en: { why: 'A British postcode mixes letters and figures: CB2 9EX.' } },
                { id: 's6', lines: [['w1', 'You can email me at j dot walsh at mailbox dot com. Walsh is W, A, L, S, H.']], q: 'Email address', a: ['j.walsh@mailbox.com'], why: 'Dot = точка, at = @. W читается «дабл-ю».', en: { why: 'Dot = “.”, at = “@”. W is “double U”.' } },
                { id: 's7', lines: [['m2', 'The hotel is called the Fairview. F, A, I, R, V, I, E, W.']], q: 'Name of the hotel', a: ['Fairview', 'the Fairview'], why: 'F, A, I, R, V, I, E, W — одно слово.', en: { why: 'F, A, I, R, V, I, E, W: one word.' } },
                { id: 's8', lines: [['w3', 'Your tutor will be Doctor Okafor. That’s O, K, A, F, O, R.']], q: 'Tutor: Dr ______', a: ['Okafor'], why: 'Незнакомые имена всегда диктуют по буквам: слушай каждую.', en: { why: 'Unfamiliar names are always spelt out: listen to every letter.' } },
                { id: 's9', lines: [['m1', 'It’s Jenkins, with a J, not a G. J, E, N, K, I, N, S.']], q: 'Surname', a: ['Jenkins'], why: 'J звучит «джей», G — «джи». Их часто путают.', en: { why: 'J is “jay”, G is “gee”: they are easy to confuse.' } },
                { id: 's10', lines: [['w2', 'The company is called Brightway. B, R, I, G, H, T, W, A, Y. All one word.']], q: 'Company name', a: ['Brightway'], why: 'All one word = пишется слитно.', en: { why: 'All one word = no space.' } },
                { id: 's11', lines: [['m3', 'Your reference number is H, Y, four, seven, two.']], q: 'Reference number', a: ['HY472'], why: 'H (эйч), Y (уай) и цифры: HY472.', en: { why: 'H, Y and the figures: HY472.' } },
                { id: 's12', lines: [['w1', 'I live in Harwood Close. H, A, R, W, double O, D.']], q: 'Address: ______ Close', a: ['Harwood'], why: 'Double O = OO: Harwood.', en: { why: 'Double O = OO: Harwood.' } }
            ]
        },
        {
            id: 'pairs', icon: '⚖️', title: 'Похожие числа', kind: 'choice',
            about: '15 или 50? 13 или 30? Время по-английски: half past two — это 2.30, а не «половина третьего».',
            en: { title: 'Numbers that sound alike', about: '15 or 50? 13 or 30? Telling the time: half past two is 2.30.' },
            items: [
                { id: 'p1', lines: [['m1', 'The bus leaves every fifteen minutes.']], q: 'How often does the bus leave?', opts: ['every 15 minutes', 'every 50 minutes'], a: 0, why: 'FifTEEN — ударение на конце и долгое «и:». FIFty — ударение в начале, короткое «и».', en: { why: 'fifTEEN: stress at the end, long “ee”. FIFty: stress at the start.' } },
                { id: 'p2', lines: [['w2', 'The course lasts thirteen weeks.']], q: 'How long is the course?', opts: ['13 weeks', '30 weeks'], a: 0, why: 'ThirTEEN — ударение на -teen.', en: { why: 'thirTEEN: stress on -teen.' } },
                { id: 'p3', lines: [['m2', 'Tickets cost forty pounds each.']], q: 'Ticket price', opts: ['£14', '£40'], a: 1, why: 'FORty — ударение в начале, в конце короткое «и».', en: { why: 'FORty: stress at the start, short ending.' } },
                { id: 'p4', lines: [['w1', 'There were sixty people at the meeting.']], q: 'Number of people', opts: ['16', '60'], a: 1, why: 'SIXty — ударение в начале.', en: { why: 'SIXty: stress at the start.' } },
                { id: 'p5', lines: [['m3', 'It’s about eighteen kilometres from the city centre.']], q: 'Distance from the centre', opts: ['18 km', '80 km'], a: 0, why: 'EighTEEN — ударение на -teen.', en: { why: 'eighTEEN: stress on -teen.' } },
                { id: 'p6', lines: [['w3', 'The meeting is in room seventy, on the left.']], q: 'Room number', opts: ['17', '70'], a: 1, why: 'SEVenty — ударение в начале.', en: { why: 'SEVenty: stress at the start.' } },
                { id: 'p7', lines: [['m1', 'You’ll need to arrive by quarter to eight.']], q: 'Arrival time', opts: ['7.45', '8.15', '8.45'], a: 0, why: 'Quarter to eight = без четверти восемь = 7.45. Quarter past eight было бы 8.15.', en: { why: 'Quarter to eight = 7.45; quarter past eight would be 8.15.' } },
                { id: 'p8', lines: [['w2', 'Your appointment is at quarter past three.']], q: 'Appointment time', opts: ['2.45', '3.15', '3.45'], a: 1, why: 'Quarter past three = 3.15.', en: { why: 'Quarter past three = 3.15.' } },
                { id: 'p9', lines: [['m2', 'The building is ninety metres high.']], q: 'Height of the building', opts: ['19 m', '90 m'], a: 1, why: 'NINEty — ударение в начале.', en: { why: 'NINEty: stress at the start.' } },
                { id: 'p10', lines: [['w1', 'Prices start at fourteen ninety-nine.']], q: 'Lowest price', opts: ['£14.99', '£40.99', '£14.90'], a: 0, why: 'Fourteen ninety-nine = 14.99.', en: { why: 'Fourteen ninety-nine = 14.99.' } },
                { id: 'p11', lines: [['m3', 'For the survey, we asked fifty students.']], q: 'Number of students in the survey', opts: ['15', '50'], a: 1, why: 'FIFty — ударение в начале.', en: { why: 'FIFty: stress at the start.' } },
                { id: 'p12', lines: [['w3', 'Please call back after half past two.']], q: 'Call back after…', opts: ['1.30', '2.30', '3.30'], a: 1, why: 'Half past two = 2.30. По-русски это «половина третьего» — отсюда частая ошибка 3.30.', en: { why: 'Half past two = 2.30 (thirty minutes after two).' } }
            ]
        },
        {
            id: 'fix', icon: '🔁', title: 'Поправки и ловушки', kind: 'choice',
            about: 'Говорящий передумывает или поправляет себя: «Tuesday… no, actually Thursday». Верный ответ — последний, поэтому дослушивай фразу до конца.',
            en: { title: 'Corrections and distractors', about: 'The speaker changes their mind or corrects themselves: “Tuesday… no, actually Thursday”. The final version is the answer: listen to the end.' },
            items: [
                { id: 'f1', lines: [['w1', 'So we’ll meet on Tuesday?'], ['m1', 'Actually, I’ve got a class then. Let’s say Thursday instead.']], q: 'Which day will they meet?', opts: ['Tuesday', 'Wednesday', 'Thursday'], a: 2, why: 'Tuesday предлагают, но «actually… instead» меняет ответ на Thursday.', en: { why: 'Tuesday is suggested, but “actually… instead” changes it to Thursday.' } },
                { id: 'f2', lines: [['m3', 'The tour starts at ten. Oh, sorry, that was last year. This year it’s half past ten.']], q: 'What time does the tour start?', opts: ['10.00', '10.30', '11.30'], a: 1, why: 'Ten — прошлогоднее время. Sorry, that was last year → поправка: 10.30.', en: { why: 'Ten was last year’s time. “Sorry, that was last year” → 10.30.' } },
                { id: 'f3', lines: [['w2', 'I’d like to book a double room. Hmm, actually, could you make that a twin room? My sister’s coming with me.']], q: 'Type of room', opts: ['single', 'double', 'twin'], a: 2, why: 'Сначала double, потом «actually, could you make that a twin» — итог twin.', en: { why: 'First double, then “actually… a twin”: the answer is twin.' } },
                { id: 'f4', lines: [['m1', 'The car park used to be free, but now it costs three pounds a day.']], q: 'Parking costs…', opts: ['nothing', '£3 a day', '£3 an hour'], a: 1, why: 'Used to be free — так было раньше. Сейчас — 3 фунта в день.', en: { why: 'Used to be free = in the past. Now: £3 a day.' } },
                { id: 'f5', lines: [['w3', 'Most people come by bus, and a few cycle. We actually recommend the train, though. It’s much quicker.']], q: 'Which transport does the speaker recommend?', opts: ['bus', 'bicycle', 'train'], a: 2, why: 'Автобус и велосипед упоминаются, но рекомендуют (recommend) поезд.', en: { why: 'Bus and bike are mentioned, but the train is recommended.' } },
                { id: 'f6', lines: [['m2', 'My mobile number is oh seven nine one two. No, sorry, oh seven nine two one, four four six, eight five three.']], q: 'Mobile number', opts: ['07912 446853', '07921 446853', '07921 464853'], a: 1, why: 'Первое начало номера исправлено: no, sorry → 07921, дальше 446 853.', en: { why: 'The first part is corrected: “no, sorry” → 07921, then 446 853.' } },
                { id: 'f7', lines: [['w1', 'We were going to have the party in the garden, but because of the weather forecast, it’ll be in the main hall.']], q: 'Where will the party be?', opts: ['in the garden', 'in the main hall', 'in the café'], a: 1, why: 'Were going to = планировали. Но из-за прогноза — main hall.', en: { why: '“Were going to” = the old plan. Because of the forecast: the main hall.' } },
                { id: 'f8', lines: [['m3', 'The deposit is fifty pounds. The rest, a hundred and twenty, you pay when you arrive.']], q: 'How much is the deposit?', opts: ['£50', '£120', '£170'], a: 0, why: 'Deposit = 50. 120 — остаток, 170 — сумма, её не называли.', en: { why: 'The deposit is 50. 120 is the rest; 170 is the total, never said.' } },
                { id: 'f9', lines: [['w2', 'The library is open until eight on weekdays. On Saturdays it closes earlier, at five.']], q: 'Closing time on Saturdays', opts: ['5 pm', '6 pm', '8 pm'], a: 0, why: 'Eight — будни, на субботу — five.', en: { why: 'Eight is for weekdays; Saturday is five.' } },
                { id: 'f10', lines: [['m1', 'Is your name spelt with an I?'], ['w1', 'No, with a Y. L, Y, double N.']], q: 'The woman’s name', opts: ['Lin', 'Lynn', 'Linn'], a: 1, why: 'With a Y, not I; double N → Lynn.', en: { why: 'With a Y, double N → Lynn.' } },
                { id: 'f11', lines: [['w3', 'I thought the lecture was on Monday, but the tutor emailed to say it’s been moved to Wednesday.']], q: 'When is the lecture?', opts: ['Monday', 'Tuesday', 'Wednesday'], a: 2, why: 'I thought… but… moved to Wednesday — верный ответ после but.', en: { why: '“I thought… but… moved to Wednesday”: the answer comes after but.' } },
                { id: 'f12', lines: [['m2', 'Please bring a pen and a notebook. You don’t need a calculator. We’ll provide those.']], q: 'What must students bring?', opts: ['a calculator', 'a pen and a notebook', 'a laptop'], a: 1, why: 'Калькулятор упомянут, но его приносить не нужно (we’ll provide those).', en: { why: 'The calculator is mentioned but provided (“we’ll provide those”).' } }
            ]
        }
    ];

    // ---------- типы заданий ----------
    const TYPES = [
        {
            id: 'form', icon: '📝', title: 'Form, note, table, flow-chart completion', ru: 'Заполнить форму, конспект, таблицу', parts: '1, 4',
            about: 'Самый частый тип. Нужно вписать в форму, заметки, таблицу или схему слова и числа, которые прозвучат. В части 1 это обычно анкета (имя, адрес, телефон, даты), в части 4 — конспект лекции.',
            en: { ru: 'Fill in a form, notes, a table', about: 'The most common type. You write words and numbers you hear into a form, notes, a table or a flow-chart. In part 1 it is usually a form (name, address, phone, dates); in part 4, lecture notes.',
                steps: ['Read the instruction: how many words, whether a number is allowed.', 'Before the recording, guess what is missing: a number, a name, a date, a noun?', 'Answers follow the order of the recording: keep your eye on the next gap.', 'Write what you hear: words are not changed, and spelling counts.'],
                traps: ['Names and addresses are spelt out: write letter by letter.', 'The speaker may correct a number: take the last version.', 'Singular or plural: the -s at the end is part of the answer.'] },
            recognize: ['Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer.', 'Complete the notes / table / flow-chart below. Write NO MORE THAN TWO WORDS for each answer.'],
            steps: ['Прочитай инструкцию: сколько слов, можно ли число.', 'До записи угадай, что пропущено: число, имя, дата, существительное?', 'Ответы идут по порядку записи: смотри на следующий пропуск.', 'Записывай то, что слышишь: слова не меняются, орфография важна.'],
            traps: ['Имена и адреса диктуют по буквам: записывай по буквам.', 'Число могут поправить: бери последний вариант.', 'Единственное или множественное: -s в конце — часть ответа.'],
            ex: [{ id: 'tx_form', lines: [['w1', 'And what’s your address?'], ['m1', 'It’s forty-two Mill Lane. That’s M, I, double L.'], ['w1', 'Thank you. And will you be coming by car?']], q: 'Address: ______ Mill Lane', a: ['42'], limit: 1, why: 'Forty-two = 42. Mill продиктовали по буквам, чтобы ты не написал Mil.', en: { why: 'Forty-two = 42. Mill is spelt out so that you do not write Mil.' } }]
        },
        {
            id: 'choice', icon: '🔘', title: 'Multiple choice', ru: 'Выбор ответа', parts: '1–4, чаще 2–3',
            about: 'Вопрос и три варианта (иногда нужно выбрать два из пяти). В записи обычно звучат все три варианта, но верен только один: остальные — отвлекающие.',
            en: { ru: 'Choose the answer', about: 'A question with three options (sometimes two out of five). Usually all three options are mentioned in the recording, but only one is right: the others are distractors.',
                steps: ['Read the question and underline its key words in the 30 seconds before the part.', 'Notice how the options differ.', 'Listen to the whole sentence: the answer often comes after but, actually, in fact.'],
                traps: ['The option you hear first is often wrong.', 'The words in the options are paraphrased in the recording.'] },
            recognize: ['Choose the correct letter, A, B or C.', 'Choose TWO letters, A–E.'],
            steps: ['За 30 секунд до части прочитай вопрос и подчеркни ключевые слова.', 'Заметь, чем отличаются варианты.', 'Дослушивай фразу: ответ часто после but, actually, in fact.'],
            traps: ['Вариант, который прозвучал первым, часто неверный.', 'Слова вариантов в записи перефразированы.'],
            ex: [{ id: 'tx_choice', lines: [['m2', 'Many people assume the museum’s most popular exhibit is the dinosaur skeleton. In fact, visitor surveys show that the space gallery attracts the most visitors, although the dinosaur comes a close second.']], q: 'Which exhibit is the most popular?', kind: 'choice', opts: ['the dinosaur skeleton', 'the space gallery', 'the costume collection'], a: 1, why: 'Many people assume… In fact → правильный ответ после in fact: space gallery. Динозавр — второй.', en: { why: '“Many people assume… In fact…”: the answer comes after in fact. The dinosaur is second.' } }]
        },
        {
            id: 'match', icon: '🔗', title: 'Matching', ru: 'Сопоставление', parts: '2, 3',
            about: 'Список людей, мест или вещей и список вариантов: нужно соединить. Например, кто из студентов отвечает за какую часть проекта или какое мнение у каждого о книге.',
            en: { ru: 'Matching', about: 'A list of people, places or things and a list of options to connect. For example, which student does which part of a project, or what each person thinks of a book.',
                steps: ['Read both lists before the part starts.', 'Items in the numbered list follow the order of the recording.', 'Listen for changes of mind: “I was going to…, but…”.'],
                traps: ['Speakers often mention several options for one item and reject some.', 'Options can be used more than once or not at all.'] },
            recognize: ['What does each person say about…? Choose your answers from the box and write the correct letter, A–G.'],
            steps: ['Прочитай оба списка до начала части.', 'Пункты с номерами идут по порядку записи.', 'Слушай, не передумали ли: «I was going to…, but…».'],
            traps: ['Для одного пункта часто называют несколько вариантов и часть отвергают.', 'Вариант может подойти несколько раз или ни разу.'],
            ex: [{ id: 'tx_match', lines: [['w2', 'So, for the project, Anna will collect the data.'], ['m1', 'And I’ll write the introduction, then?'], ['w2', 'No, Tom’s doing that. You can design the questionnaire.']], q: 'Who will write the introduction?', kind: 'choice', opts: ['Anna', 'Tom', 'the man who is speaking'], a: 1, why: 'Мужчина предлагает себя, но «No, Tom’s doing that» — введение пишет Том.', en: { why: 'The man offers, but “No, Tom’s doing that”: Tom writes it.' } }]
        },
        {
            id: 'map', icon: '🗺', title: 'Plan, map, diagram labelling', ru: 'Подписи к карте, плану, схеме', parts: '2',
            about: 'Дан план здания, карта парка или схема устройства. По описанию нужно найти места и подписать их (часто буквами из списка). Главное — слова направления.',
            en: { ru: 'Label a map, plan or diagram', about: 'You get a building plan, a park map or a diagram, and label places from the description (often with letters). Words of direction are everything.',
                steps: ['Find the starting point: “you are here”, the entrance.', 'Revise directions: opposite, next to, between, on your left, at the far end, just past.', 'Follow the speaker with your finger on the map.'],
                traps: ['Left and right depend on where the speaker stands.', 'Nearby places are mentioned on purpose: do not confuse them.'] },
            recognize: ['Label the plan below. Write the correct letter, A–H, next to Questions 11–16.'],
            steps: ['Найди точку отсчёта: «you are here», вход.', 'Повтори слова направления: opposite, next to, between, on your left, at the far end, just past.', 'Веди пальцем по карте вслед за говорящим.'],
            traps: ['Лево и право — с точки зрения говорящего.', 'Соседние места называют нарочно: не перепутай.'],
            ex: [{ id: 'tx_map', lines: [['m3', 'As you come in through the main entrance, the gift shop is immediately on your right. The café is straight ahead, at the far end of the hall, next to the lifts.']], q: 'Where is the café?', kind: 'choice', opts: ['on the right of the entrance', 'at the far end of the hall', 'next to the gift shop'], a: 1, why: 'Справа от входа — магазин. Кафе — straight ahead, at the far end (в дальнем конце зала).', en: { why: 'The shop is on the right; the café is straight ahead, at the far end.' } }]
        },
        {
            id: 'sentence', icon: '✏️', title: 'Sentence completion', ru: 'Дополни предложение', parts: '3, 4',
            about: 'Нужно дописать предложение словами из записи в пределах лимита. Предложения в задании — перефраз того, что звучит.',
            en: { ru: 'Complete the sentence', about: 'You complete sentences with words from the recording within a word limit. The sentences are a paraphrase of what you hear.',
                steps: ['Read the sentence and predict the type of word.', 'Listen for the meaning, not the same words: the beginning of the sentence is paraphrased.', 'Check grammar and the word limit.'],
                traps: ['Over the word limit = wrong.', 'The first thing you hear may be what something is NOT.'] },
            recognize: ['Complete the sentences below. Write NO MORE THAN TWO WORDS for each answer.'],
            steps: ['Прочитай предложение и предскажи, какое слово нужно.', 'Слушай смысл, а не те же слова: начало предложения перефразировано.', 'Проверь грамматику и лимит слов.'],
            traps: ['Больше слов, чем разрешено, — неверно.', 'Первым может прозвучать то, чем это НЕ является.'],
            ex: [{ id: 'tx_sentence', lines: [['w3', 'The main reason the project failed was not a lack of money, but a shortage of trained staff.']], q: 'The project failed mainly because there were not enough ______.', a: ['trained staff'], limit: 2, why: 'Not a lack of money, but a shortage of trained staff. Деньги — ловушка: «not».', en: { why: '“Not a lack of money, but a shortage of trained staff.” Money is the trap.' } }]
        },
        {
            id: 'short', icon: '❓', title: 'Short-answer questions', ru: 'Короткий ответ', parts: '1–4',
            about: 'Вопросы What / Where / How, на которые нужно ответить словами из записи в пределах лимита. Иногда нужно перечислить несколько вещей.',
            en: { ru: 'Short answers', about: 'What / Where / How questions answered with words from the recording within a limit. Sometimes you list several things.',
                steps: ['Notice the question word: How many → a number, Where → a place.', 'Write only the answer, not a sentence.', 'Stay within the word limit.'],
                traps: ['A full sentence goes over the limit.', 'In list questions, items you hear that do not fit the question are distractors.'] },
            recognize: ['Answer the questions below. Write NO MORE THAN THREE WORDS AND/OR A NUMBER for each answer.'],
            steps: ['Обрати внимание на вопросительное слово: How many → число, Where → место.', 'Пиши только ответ, не предложение.', 'Укладывайся в лимит.'],
            traps: ['Целое предложение — превышение лимита.', 'В вопросах-списках прозвучат и лишние вещи.'],
            ex: [{ id: 'tx_short', lines: [['m2', 'The first bicycles had no pedals at all. Riders simply pushed against the ground with their feet.']], q: 'How did riders move the first bicycles?', a: ['with their feet', 'their feet', 'feet'], limit: 3, why: 'Pushed against the ground with their feet. «With their feet» — три слова, в лимите.', en: { why: 'Pushed against the ground with their feet: three words, within the limit.' } }]
        }
    ];

    // ---------- пробные части ----------
    // script: реплики [голос, текст] и паузы { wait: секунд, label } — время прочитать вопросы, как на экзамене. n — диктор.
    // groups: { type: 'gap' | 'choice' | 'map', instr, limit?, items: [{ q, a, opts?, ev, why, en }] }; ev — цитата из реплики.
    // Нумерация вопросов сквозная внутри части (часть 2 начинается с 11).
    const PARTS = [
        {
            id: 'p1', test: 1, part: 1, start: 1, title: 'Joining a sports centre', time: 8,
            about: 'Телефонный разговор: мужчина записывается в спортивный центр. Анкета (имя по буквам, адрес, телефон с поправкой), выбор ответа, заметки.',
            en: { about: 'A phone call: a man joins a sports centre. A form (a spelt name, an address, a corrected phone number), multiple choice, notes.' },
            names: { n: '🎙', w2: 'Receptionist', m1: 'Daniel' },
            script: [
                ['n', 'Part 1. You will hear a man phoning a sports centre to ask about joining. First, you have some time to look at questions 1 to 6.'],
                { wait: 30, label: 'Questions 1–6' },
                ['n', 'Now listen carefully and answer questions 1 to 6.'],
                ['w2', 'Good morning, Riverside Sports Centre. How can I help you?'],
                ['m1', 'Hi. I’m thinking of joining the centre, and I’d like some information about membership.'],
                ['w2', 'Of course. I can take a few details now and explain the options as we go. Could I have your name, please?'],
                ['m1', 'Yes, it’s Daniel Fletcher.'],
                ['w2', 'Could you spell your surname for me?'],
                ['m1', 'Sure. F, L, E, T, C, H, E, R.'],
                ['w2', 'Thank you. And what’s your address, Mr Fletcher?'],
                ['m1', 'I’ve just moved, actually. I used to be at seventy-two Mill Street, but now I’m at twenty-seven Park Road, in Hilltown.'],
                ['w2', 'Twenty-seven Park Road. Lovely. And a contact number?'],
                ['m1', 'It’s oh seven nine four five, three one two, six six nine. Oh, sorry, the last three are six six eight.'],
                ['w2', 'So that’s oh seven nine four five, three one two, six six eight.'],
                ['m1', 'That’s right.'],
                ['w2', 'And may I ask what you do for a living? Some employers have a discount scheme with us.'],
                ['m1', 'I’m a nurse at the city hospital. I was a teacher before that, but I changed careers a few years ago.'],
                ['w2', 'Thanks. Now, there are two main types of membership. Full membership is forty-five pounds a month and lets you use the centre at any time. Then there’s off-peak membership, which is cheaper, but it only covers weekdays before four in the afternoon.'],
                ['m1', 'I work shifts, so I’m often free during the day. I think off-peak would suit me best.'],
                ['w2', 'Off-peak, then. That’s normally thirty-two pounds a month, but with the hospital discount it comes down to twenty-nine.'],
                ['m1', 'Great, that’s very reasonable.'],
                ['n', 'Before you hear the rest of the conversation, you have some time to look at questions 7 to 10.'],
                { wait: 30, label: 'Questions 7–10' },
                ['n', 'Now listen and answer questions 7 to 10.'],
                ['w2', 'Is there any particular activity you’re interested in?'],
                ['m1', 'Well, I’d really like to start swimming again.'],
                ['w2', 'I’m afraid the pool is closed for repairs until next month. But we have yoga classes every morning, and there’s a squash court.'],
                ['m1', 'Squash isn’t really for me. I’ll try the yoga first, then, and swim once the pool reopens.'],
                ['w2', 'Good idea. On your first visit, we’ll make your membership card, so please bring a passport-size photo.'],
                ['m1', 'Do I need to bring proof of address or anything like that?'],
                ['w2', 'Not any more. And you don’t need your bank card either, because the payments are set up online.'],
                ['m1', 'OK. And is there some kind of introduction to the gym?'],
                ['w2', 'Yes, every new member has a free induction session. The Tuesday evening one is full this week, but there are places on Thursday evening.'],
                ['m1', 'Thursday’s fine.'],
                ['w2', 'Lovely. One last thing: the lockers don’t have keys, so you’ll need to bring your own padlock.'],
                ['m1', 'No problem. Thanks very much for your help.'],
                ['n', 'That is the end of Part 1.']
            ],
            groups: [
                { type: 'gap', limit: 1, form: 'Riverside Sports Centre: membership form', instr: 'Questions 1–6. Complete the form below. Write ONE WORD AND/OR A NUMBER for each answer.', items: [
                    { q: 'Name: Daniel ______', a: ['Fletcher'], ev: 'F, L, E, T, C, H, E, R.', why: 'Фамилию продиктовали по буквам: F, L, E, T, C, H, E, R.', en: { why: 'The surname is spelt out: F, L, E, T, C, H, E, R.' } },
                    { q: 'Address: ______ Park Road, Hilltown', a: ['27'], ev: 'now I’m at twenty-seven Park Road', why: '72 Mill Street — старый адрес (used to be). Сейчас — 27 Park Road.', en: { why: '72 Mill Street is the old address (“used to be”). Now: 27 Park Road.' } },
                    { q: 'Phone: ______', a: ['07945 312668'], ev: 'the last three are six six eight', why: 'Сначала прозвучало …669, потом поправка: the last three are 668 → 07945 312668.', en: { why: 'First …669, then a correction: the last three are 668.' } },
                    { q: 'Occupation: ______', a: ['nurse'], ev: 'I’m a nurse at the city hospital', why: 'Учителем он был раньше (before that). Сейчас — nurse.', en: { why: 'He was a teacher before; now he is a nurse.' } },
                    { q: 'Type of membership: ______', a: ['off-peak'], ev: 'I think off-peak would suit me best', why: 'Off-peak — одно слово через дефис. Full membership — ловушка: её описали первой.', en: { why: 'Off-peak is one hyphenated word. Full membership is described first: a distractor.' } },
                    { q: 'Monthly fee: £ ______', a: ['29'], ev: 'it comes down to twenty-nine', why: '45 — полное членство, 32 — обычная цена off-peak, со скидкой больницы — 29.', en: { why: '45 is full membership, 32 the normal off-peak price; with the discount: 29.' } }
                ] },
                { type: 'choice', instr: 'Questions 7–8. Choose the correct letter, A, B or C.', items: [
                    { q: 'Which activity will Daniel try first?', opts: ['swimming', 'squash', 'yoga'], a: 2, ev: 'I’ll try the yoga first', why: 'Бассейн закрыт на ремонт, сквош «не для него» → сначала йога.', en: { why: 'The pool is closed and squash is “not for me” → yoga first.' } },
                    { q: 'What should Daniel bring on his first visit?', opts: ['a photo', 'proof of address', 'his bank card'], a: 0, ev: 'please bring a passport-size photo', why: 'Справка с адресом больше не нужна (not any more), карта — тоже (you don’t need your bank card).', en: { why: 'Proof of address is “not any more” needed, and neither is a bank card.' } }
                ] },
                { type: 'gap', limit: 1, instr: 'Questions 9–10. Complete the notes below. Write ONE WORD ONLY for each answer.', items: [
                    { q: 'Free induction session: ______ evening', a: ['Thursday'], ev: 'there are places on Thursday evening', why: 'Во вторник мест нет (full), остаётся четверг.', en: { why: 'Tuesday is full, so Thursday.' } },
                    { q: 'Lockers: bring your own ______', a: ['padlock'], ev: 'bring your own padlock', why: 'Ключей у шкафчиков нет — нужен свой замок (padlock).', en: { why: 'The lockers have no keys, so bring a padlock.' } }
                ] }
            ]
        },
        {
            id: 'p2', test: 1, part: 2, start: 11, title: 'A welcome talk at a country park', time: 8,
            about: 'Монолог рейнджера с австралийским акцентом. Подписи к карте парка, выбор ответа, заполнение пропусков.',
            en: { about: 'A talk by a ranger with an Australian accent. Labelling a park map, multiple choice, gap filling.' },
            names: { n: '🎙', m3: 'Ranger' },
            script: [
                ['n', 'Part 2. You will hear a park ranger giving a talk to visitors at Greenfield Country Park. First, you have some time to look at questions 11 to 15.'],
                { wait: 30, label: 'Questions 11–15' },
                ['n', 'Now listen carefully and answer questions 11 to 15.'],
                ['m3', 'Good morning, everyone, and welcome to Greenfield Country Park. My name’s Josh, and I’m one of the rangers here. Before you set off, let me tell you where everything is, so have a look at the map. We’re in the visitor centre, at the bottom of the map, next to the main car park.'],
                ['m3', 'As you come out of the visitor centre, facing the lake, turn left and you’ll see the bike hire straight away. Bikes can be rented by the hour, and helmets are free.'],
                ['m3', 'If you take the main path straight ahead, towards the lake, you’ll reach the picnic area about halfway along. There are plenty of tables there, and it’s a good spot if you have young children.'],
                ['m3', 'Now, a lot of visitors expect the café to be by the car park, but in fact it’s on the far side of the lake, on the northern shore. It’s worth the walk for the views across the water.'],
                ['m3', 'Bird watchers should take the path round the eastern side of the lake. The bird hide is right on the water’s edge there, about halfway along. Please keep quiet as you go in.'],
                ['m3', 'And for families, the adventure playground is in the woods, in the north-west corner of the park. It’s a bit of a climb to get there, but the children love it.'],
                ['n', 'Before you hear the rest of the talk, you have some time to look at questions 16 to 20.'],
                { wait: 30, label: 'Questions 16–20' },
                ['n', 'Now listen and answer questions 16 to 20.'],
                ['m3', 'Now, a few rules. Swimming in the lake isn’t allowed at any time of year, I’m afraid, because the water is very cold and deep. And we don’t have boats any more. You’re welcome to fish, but you’ll need to buy a permit here at the visitor centre first.'],
                ['m3', 'Dogs are welcome all over the park, and even in the café. But around the lake, please keep them on a lead, because the birds are nesting at this time of year.'],
                ['m3', 'If you’d like to learn more about the park, there’s a guided walk this afternoon. It leaves from the visitor centre at two o’clock and takes about an hour and a half. You don’t need to book. Just turn up.'],
                ['m3', 'Parking costs four pounds for the whole day. It used to be three, but the price went up in January. Members of the park’s friends group park for free.'],
                ['m3', 'Finally, if you see an injured animal, please don’t try to help it yourself. Call a ranger. The number is on the back of your map. Enjoy your day!'],
                ['n', 'That is the end of Part 2.']
            ],
            groups: [
                { type: 'map', instr: 'Questions 11–15. Label the map below. Write the correct letter, A–H, next to Questions 11–15.', items: [
                    { q: 'Bike hire', a: 'A', ev: 'turn left and you’ll see the bike hire straight away', why: 'Выходим из центра лицом к озеру и поворачиваем налево — это A.', en: { why: 'Leave the centre facing the lake and turn left: A.' } },
                    { q: 'Picnic area', a: 'H', ev: 'you’ll reach the picnic area about halfway along', why: 'По главной тропинке к озеру, на полпути — H.', en: { why: 'Halfway along the main path to the lake: H.' } },
                    { q: 'Café', a: 'D', ev: 'on the far side of the lake, on the northern shore', why: 'Многие ищут кафе у парковки, но оно на северном берегу озера — D.', en: { why: 'Many expect it by the car park, but it is on the northern shore: D.' } },
                    { q: 'Bird hide', a: 'E', ev: 'round the eastern side of the lake', why: 'Восточный берег озера, у самой воды — E.', en: { why: 'The eastern side of the lake, on the water’s edge: E.' } },
                    { q: 'Adventure playground', a: 'F', ev: 'in the north-west corner of the park', why: 'В лесу, в северо-западном углу — F.', en: { why: 'In the woods, in the north-west corner: F.' } }
                ] },
                { type: 'choice', instr: 'Questions 16–18. Choose the correct letter, A, B or C.', items: [
                    { q: 'What does the ranger say about the lake?', opts: ['Swimming is allowed in summer.', 'Boats can be hired at weekends.', 'Visitors need a permit to fish.'], a: 2, ev: 'you’ll need to buy a permit here at the visitor centre first', why: 'Плавать нельзя никогда (at any time of year), лодок больше нет. Рыбачить можно с разрешением.', en: { why: 'No swimming at any time, no boats any more; fishing needs a permit.' } },
                    { q: 'Dogs must be kept on a lead', opts: ['everywhere in the park.', 'in the café.', 'near the lake.'], a: 2, ev: 'around the lake, please keep them on a lead', why: 'Собакам можно везде, даже в кафе; на поводке — только у озера.', en: { why: 'Dogs are welcome everywhere, even the café; on a lead only near the lake.' } },
                    { q: 'The guided walk this afternoon', opts: ['starts at the café.', 'lasts about ninety minutes.', 'must be booked in advance.'], a: 1, ev: 'takes about an hour and a half', why: 'An hour and a half = ninety minutes. Начинается у визит-центра, бронировать не нужно.', en: { why: 'An hour and a half = ninety minutes. It starts at the visitor centre; no booking.' } }
                ] },
                { type: 'gap', limit: 1, instr: 'Questions 19–20. Complete the sentences below. Write ONE WORD AND/OR A NUMBER for each answer.', items: [
                    { q: 'Parking costs £ ______ per day.', a: ['4'], ev: 'Parking costs four pounds for the whole day', why: 'Три фунта — старая цена (used to be). Сейчас — 4.', en: { why: 'Three pounds was the old price. Now: 4.' } },
                    { q: 'Visitors should report injured animals to a ______.', a: ['ranger'], ev: 'Call a ranger', why: 'Don’t try to help it yourself. Call a ranger.', en: { why: 'Don’t try to help it yourself. Call a ranger.' } }
                ] }
            ]
        },
        {
            id: 'p3', test: 1, part: 3, start: 21, title: 'Planning a presentation on food waste', time: 9,
            about: 'Учебная беседа: двое студентов обсуждают с преподавателем презентацию. Выбор ответа и сопоставление со списком.',
            en: { about: 'A study discussion: two students talk to their tutor about a presentation. Multiple choice and matching.' },
            names: { n: '🎙', m2: 'Tutor', w1: 'Emma', m1: 'Jack' },
            script: [
                ['n', 'Part 3. You will hear two students, Emma and Jack, talking to their tutor about a presentation on food waste. First, you have some time to look at questions 21 to 25.'],
                { wait: 30, label: 'Questions 21–25' },
                ['n', 'Now listen carefully and answer questions 21 to 25.'],
                ['m2', 'Come in, both of you. So, how’s the presentation on food waste coming along?'],
                ['w1', 'Quite well, I think. We decided to focus on the university canteen, because we could collect our own data there.'],
                ['m2', 'Good. And how did you collect it?'],
                ['m1', 'We were going to interview the kitchen staff, but they were too busy. So in the end we weighed the food left on plates after lunch, every day for two weeks.'],
                ['m2', 'That’s a much more reliable method anyway. What did you find?'],
                ['w1', 'The biggest surprise was that most of the waste wasn’t meat or vegetables. It was bread. Students take two or three rolls and leave most of them.'],
                ['m1', 'We’d expected chips to be the main problem, actually, because the portions are so large.'],
                ['m2', 'Interesting. And did you find any difference between the days of the week?'],
                ['w1', 'Yes. Waste was highest on Fridays. We think it’s because a lot of students go home for the weekend and don’t really want a big lunch.'],
                ['m2', 'Did the canteen staff have any explanation for the waste in general?'],
                ['m1', 'The manager said it’s hard to plan, because the number of students eating there changes so much. She’d like to use an online booking system, but there isn’t the money for it at the moment.'],
                ['m2', 'So, what’s the main recommendation you’re going to make?'],
                ['w1', 'We thought about suggesting smaller plates, but other universities have tried that and it didn’t make much difference. So we’re going to recommend that bread is given out only when students ask for it.'],
                ['m2', 'That sounds practical, and cheap.'],
                ['n', 'Before you hear the rest of the conversation, you have some time to look at questions 26 to 30.'],
                { wait: 30, label: 'Questions 26–30' },
                ['n', 'Now listen and answer questions 26 to 30.'],
                ['m2', 'Now, let’s talk about the structure of the presentation. What are you going to do with the introduction?'],
                ['w1', 'We’d planned to start with some statistics, but they’re a bit dry. So we’ll open with a short video of the bins after lunch instead.'],
                ['m2', 'That will certainly get people’s attention. And the section on your method?'],
                ['m1', 'I think that part should be really short. People don’t need every detail, so we’ll just give a brief summary and put the rest in a handout.'],
                ['m2', 'Fine. What about the results?'],
                ['w1', 'We’ve made a chart for those, but it’s quite complicated. Jack wants to keep it as it is, but I think we should make it simpler.'],
                ['m1', 'OK, you’re right. I’ll redraw it with just the three main types of food.'],
                ['m2', 'Good. And the recommendation?'],
                ['w1', 'We’re going to invite the canteen manager to say a few words about it. She’s agreed to come along.'],
                ['m2', 'Excellent. And finally, the questions at the end?'],
                ['m1', 'We’ll do those together. Emma will answer anything about the data, and I’ll take questions about the recommendation.'],
                ['m2', 'Well, it sounds as if you’re well prepared. Good luck with it.'],
                ['n', 'That is the end of Part 3.']
            ],
            groups: [
                { type: 'choice', instr: 'Questions 21–25. Choose the correct letter, A, B or C.', items: [
                    { q: 'Why did the students choose the university canteen?', opts: ['It was the largest kitchen nearby.', 'They could gather their own data there.', 'Their tutor suggested it.'], a: 1, ev: 'because we could collect our own data there', why: 'Collect our own data = gather their own data.', en: { why: 'Collect our own data = gather their own data.' } },
                    { q: 'How did the students collect their data?', opts: ['by interviewing kitchen staff', 'by weighing leftover food', 'by giving out a questionnaire'], a: 1, ev: 'we weighed the food left on plates after lunch', why: 'Интервью планировали (were going to), но персонал был занят. Взвешивали остатки еды (food left on plates = leftover food).', en: { why: 'Interviews were planned (“were going to”) but staff were busy; they weighed food left on plates.' } },
                    { q: 'Which food was wasted most?', opts: ['bread', 'chips', 'vegetables'], a: 0, ev: 'It was bread.', why: 'Чипсы ожидали (we’d expected), но больше всего выбрасывали хлеб.', en: { why: 'They expected chips, but bread was wasted most.' } },
                    { q: 'According to the students, waste was highest on Fridays because', opts: ['the canteen served larger meals.', 'many students wanted a lighter lunch before going home.', 'fewer staff were working.'], a: 1, ev: 'don’t really want a big lunch', why: 'Студенты уезжают на выходные и не хотят плотно обедать = want a lighter lunch.', en: { why: 'Students go home for the weekend and do not want a big lunch = a lighter lunch.' } },
                    { q: 'What will the students recommend?', opts: ['using smaller plates', 'introducing an online booking system', 'giving out bread only on request'], a: 2, ev: 'bread is given out only when students ask for it', why: 'Маленькие тарелки уже пробовали — не помогло. Онлайн-запись хочет менеджер, но нет денег. Рекомендация — хлеб только по просьбе.', en: { why: 'Smaller plates did not help elsewhere; booking is the manager’s wish but unaffordable. Bread only on request.' } }
                ] },
                { type: 'match', instr: 'Questions 26–30. What do the students decide to do about each part of the presentation? Choose FIVE answers from the box and write the correct letter, A–G.',
                    opts: [['A', 'begin with a video'], ['B', 'give only a short summary'], ['C', 'make it simpler'], ['D', 'ask a guest to speak'], ['E', 'share it between them'], ['F', 'add more statistics'], ['G', 'move it to the end']], items: [
                    { q: 'Introduction', a: 'A', ev: 'we’ll open with a short video of the bins after lunch instead', why: 'Статистику собирались дать сначала, но она скучная (dry) → видео. F — ловушка.', en: { why: 'Statistics were the first plan but too dry → a video. F is a trap.' } },
                    { q: 'Method', a: 'B', ev: 'we’ll just give a brief summary', why: 'Brief summary = short summary, остальное — в раздаточный материал.', en: { why: 'A brief summary = a short summary; the rest goes in a handout.' } },
                    { q: 'Results chart', a: 'C', ev: 'I think we should make it simpler', why: 'Джек хотел оставить как есть, но согласился (OK, you’re right) — упростить.', en: { why: 'Jack wanted to keep it but agreed (“OK, you’re right”): make it simpler.' } },
                    { q: 'Recommendation', a: 'D', ev: 'invite the canteen manager to say a few words', why: 'Менеджер столовой — гость, который скажет несколько слов.', en: { why: 'The canteen manager is a guest who will say a few words.' } },
                    { q: 'Questions at the end', a: 'E', ev: 'We’ll do those together', why: 'Отвечают вдвоём: Эмма — про данные, Джек — про рекомендацию.', en: { why: 'They answer together: Emma on the data, Jack on the recommendation.' } }
                ] }
            ]
        },
        {
            id: 'p4', test: 1, part: 4, start: 31, title: 'A lecture on sleep in animals', time: 8,
            about: 'Лекция без перерыва: как спят животные. Заполнение конспекта — по одному слову на пропуск.',
            en: { about: 'A lecture with no break: how animals sleep. Note completion, one word per gap.' },
            names: { n: '🎙', m2: 'Lecturer' },
            script: [
                ['n', 'Part 4. You will hear a lecture about sleep in animals. First, you have some time to look at questions 31 to 40.'],
                { wait: 45, label: 'Questions 31–40' },
                ['n', 'Now listen carefully and answer questions 31 to 40.'],
                ['m2', 'Good afternoon. Today I’m going to talk about sleep in the animal world, which turns out to be far more varied than we once thought. For a long time, scientists defined sleep mainly by looking at behaviour: an animal was asleep if it lay still and didn’t respond to its surroundings. Today, though, researchers usually measure the electrical activity of the brain, which gives a much more precise picture.'],
                ['m2', 'Let’s start with the amount of sleep. Some animals sleep for most of the day. Koalas, for example, may sleep for up to twenty hours. This isn’t laziness: their diet of eucalyptus leaves provides very little energy, so resting is a way of saving it. At the other extreme, wild elephants have been recorded sleeping for only about two hours a night, often standing up.'],
                ['m2', 'Size seems to play a part here. In general, large plant-eating animals sleep less than small ones, partly because they need to spend so many hours feeding.'],
                ['m2', 'Now, one of the most remarkable discoveries concerns marine mammals. Dolphins need to come to the surface to breathe, so they can’t simply switch off. Instead, they sleep with only one half of the brain at a time, while the other half stays alert. Interestingly, the eye on the opposite side of the body stays open.'],
                ['m2', 'Something similar happens in birds. Ducks sleeping in a row have been observed keeping the eye facing outwards open, so that the birds at the edges of the group can watch for predators.'],
                ['m2', 'Even more surprising is sleep during flight. Using small recording devices attached to their heads, researchers found that frigatebirds, which can stay in the air for weeks at a time over the ocean, take very short naps while gliding. In total, they slept for less than an hour a day, far less than they do on land.'],
                ['m2', 'So why do animals sleep at all, given the risks? The most widely accepted explanation is that sleep allows the brain to process information. During sleep, connections that were formed during the day are strengthened, which helps with memory. Another theory is that sleep gives the brain a chance to remove waste products that build up while we’re awake.'],
                ['m2', 'Finally, a word about humans. Compared with other primates, we sleep for a relatively short time, but a larger share of our sleep is the deep, dreaming stage. Some researchers believe this may be linked to our ability to learn complex skills such as language. That’s all for today. Next week we’ll look at dreaming in more detail.'],
                ['n', 'That is the end of Part 4.']
            ],
            groups: [
                { type: 'gap', limit: 1, form: 'Sleep in animals', instr: 'Questions 31–40. Complete the notes below. Write ONE WORD ONLY for each answer.', items: [
                    { q: 'Measuring sleep: in the past, scientists mainly observed animals’ ______', a: ['behaviour', 'behavior'], ev: 'mainly by looking at behaviour', why: 'Раньше сон определяли по поведению (behaviour). Американское написание behavior тоже засчитывается.', en: { why: 'Sleep used to be defined by behaviour; the American spelling behavior is also accepted.' } },
                    { q: 'Today: electrical activity of the ______ is measured', a: ['brain'], ev: 'measure the electrical activity of the brain', why: 'Electrical activity of the brain.', en: { why: 'The electrical activity of the brain.' } },
                    { q: 'Koalas: up to 20 hours, because their ______ provides little energy', a: ['diet'], ev: 'their diet of eucalyptus leaves provides very little energy', why: 'Diet of eucalyptus leaves. «Laziness» — то, чем это НЕ является.', en: { why: 'A diet of eucalyptus leaves. “Laziness” is what it is NOT.' } },
                    { q: 'Wild elephants: about 2 hours, often while ______', a: ['standing'], ev: 'often standing up', why: 'Standing up — но лимит одно слово, поэтому standing.', en: { why: 'Standing up, but the limit is one word: standing.' } },
                    { q: 'Large plant-eaters sleep less: they spend many hours ______', a: ['feeding'], ev: 'they need to spend so many hours feeding', why: 'Spend so many hours feeding.', en: { why: 'Spend so many hours feeding.' } },
                    { q: 'Dolphins must come to the surface to ______', a: ['breathe'], ev: 'come to the surface to breathe', why: 'Breathe — глагол (дышать), не путай с breath (дыхание).', en: { why: 'Breathe is the verb; do not confuse it with the noun breath.' } },
                    { q: 'Ducks at the edges of a row keep one ______ open', a: ['eye'], ev: 'keeping the eye facing outwards open', why: 'The eye facing outwards — глаз, обращённый наружу.', en: { why: 'The eye facing outwards stays open.' } },
                    { q: 'Frigatebirds take very short naps while ______', a: ['gliding'], ev: 'take very short naps while gliding', why: 'While gliding — во время парения.', en: { why: 'While gliding.' } },
                    { q: 'Sleep strengthens connections in the brain, which helps ______', a: ['memory'], ev: 'which helps with memory', why: 'Helps with memory.', en: { why: 'Helps with memory.' } },
                    { q: 'Humans: more deep sleep may be linked to learning skills such as ______', a: ['language'], ev: 'complex skills such as language', why: 'Complex skills such as language.', en: { why: 'Complex skills such as language.' } }
                ] }
            ]
        },
        // ---------- Тест 2 ----------
        {
            id: 'p5', test: 2, part: 1, start: 1, title: 'Booking a holiday cottage', time: 8,
            about: 'Женщина бронирует коттедж на море. Заметки: даты с поправкой, цена рядом с другими суммами, фамилия и станция по буквам.',
            en: { about: 'A woman books a holiday cottage. Notes: a corrected date, a price among other sums, a surname and a station spelt out.' },
            names: { n: '🎙', m3: 'Agent', w3: 'Sarah' },
            script: [
                ['n', 'Part 1. You will hear a woman phoning a holiday company to book a cottage. First, you have some time to look at questions 1 to 5.'],
                { wait: 30, label: 'Questions 1–5' },
                ['n', 'Now listen carefully and answer questions 1 to 5.'],
                ['m3', 'Good afternoon, Seaview Holidays, Tom speaking. How can I help?'],
                ['w3', 'Hello. I saw your website, and I’m interested in renting a cottage in Westbay for a week in August.'],
                ['m3', 'Lovely. Which dates were you thinking of?'],
                ['w3', 'We’d like to arrive on the fourth of August. Oh, wait. My husband can’t leave work until the Saturday, so make that the sixth.'],
                ['m3', 'Arriving on the sixth, for seven nights. And how many people will be staying?'],
                ['w3', 'Two adults and three children. The youngest is only two, so we’ll need a cot.'],
                ['m3', 'No problem, we can provide one free of charge. Now, we have two cottages available. Rose Cottage is right on the beach, but it only sleeps four. Harbour View sleeps six, and it’s about ten minutes’ walk from the sea.'],
                ['w3', 'We’ll have to take Harbour View, then.'],
                ['m3', 'Good choice. It has a large garden, too, which is great for children.'],
                ['w3', 'And how much is it for the week?'],
                ['m3', 'In August it’s eight hundred and fifty pounds. There’s also a cleaning charge of forty pounds at the end of your stay.'],
                ['w3', 'OK. Do we need to bring our own sheets and towels?'],
                ['m3', 'Sheets are included, but you’ll need to bring towels.'],
                ['n', 'Before you hear the rest of the conversation, you have some time to look at questions 6 to 10.'],
                { wait: 30, label: 'Questions 6–10' },
                ['n', 'Now listen and answer questions 6 to 10.'],
                ['m3', 'Can I take a few details? Your name, please?'],
                ['w3', 'Sarah Pritchard. That’s P, R, I, T, C, H, A, R, D.'],
                ['m3', 'Thank you. And how will you be travelling to Westbay?'],
                ['w3', 'We were going to drive, but our car is quite old, so we’ll probably come by train.'],
                ['m3', 'Then you’ll want the station at Lowton. That’s L, O, W, T, O, N. It’s the nearest one, about three miles away, and there are always taxis outside.'],
                ['w3', 'Great. What do you need to confirm the booking?'],
                ['m3', 'Just a deposit of twenty-five percent. The rest is due six weeks before you arrive.'],
                ['w3', 'Fine. Is there anything else I should know?'],
                ['m3', 'Some guests like to order a welcome pack. It has bread, milk, eggs and some local cheese, and it costs fifteen pounds.'],
                ['w3', 'That sounds great. Yes, please.'],
                ['n', 'That is the end of Part 1.']
            ],
            groups: [
                { type: 'gap', limit: 1, form: 'Seaview Holidays: booking notes', instr: 'Questions 1–5. Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.', items: [
                    { q: 'Arrival date: ______ August', a: ['6', 'sixth'], ev: 'so make that the sixth', why: 'Сначала 4-е, потом поправка: make that the sixth → 6.', en: { why: 'First the 4th, then a correction: “make that the sixth” → 6.' } },
                    { q: 'Number of children: ______', a: ['3', 'three'], ev: 'Two adults and three children', why: 'Two adults — взрослые, детей трое. «Only two» — возраст младшего, ловушка.', en: { why: 'Two adults and three children. “Only two” is the youngest’s age: a trap.' } },
                    { q: 'Cottage: ______ View', a: ['Harbour', 'Harbor'], ev: 'We’ll have to take Harbour View', why: 'Rose Cottage мала (на четверых), берут Harbour View.', en: { why: 'Rose Cottage only sleeps four, so they take Harbour View.' } },
                    { q: 'Price for the week: £ ______', a: ['850'], ev: 'it’s eight hundred and fifty pounds', why: '850 — неделя. 40 — уборка, это отдельная плата.', en: { why: '850 is the weekly price; 40 is the separate cleaning charge.' } },
                    { q: 'Guests must bring their own ______', a: ['towels'], ev: 'you’ll need to bring towels', why: 'Постельное бельё включено (included), полотенца — свои. Множественное число: towels.', en: { why: 'Sheets are included; bring towels (plural).' } }
                ] },
                { type: 'gap', limit: 1, instr: 'Questions 6–10. Complete the notes below. Write ONE WORD AND/OR A NUMBER for each answer.', items: [
                    { q: 'Name: Sarah ______', a: ['Pritchard'], ev: 'P, R, I, T, C, H, A, R, D.', why: 'Продиктовано по буквам: P, R, I, T, C, H, A, R, D. Буква T перед CH легко теряется.', en: { why: 'Spelt out: P, R, I, T, C, H, A, R, D. The T before CH is easy to miss.' } },
                    { q: 'Travelling by: ______', a: ['train'], ev: 'we’ll probably come by train', why: 'Собирались на машине (were going to drive), но поедут поездом.', en: { why: 'They were going to drive but will come by train.' } },
                    { q: 'Nearest station: ______', a: ['Lowton'], ev: 'L, O, W, T, O, N.', why: 'Название станции продиктовали: L, O, W, T, O, N.', en: { why: 'The station is spelt out: L, O, W, T, O, N.' } },
                    { q: 'Deposit: ______ %', a: ['25'], ev: 'a deposit of twenty-five percent', why: 'Twenty-five percent = 25. Six weeks — срок оплаты остатка.', en: { why: 'Twenty-five percent = 25. Six weeks is when the rest is due.' } },
                    { q: 'Welcome pack: £ ______', a: ['15'], ev: 'it costs fifteen pounds', why: 'FifTEEN — ударение на конце, это 15, а не 50.', en: { why: 'FifTEEN: stress at the end, 15 not 50.' } }
                ] }
            ]
        },
        {
            id: 'p6', test: 2, part: 2, start: 11, title: 'A tour of a town museum', time: 8,
            about: 'Экскурсовод рассказывает о музее. Подписи к плану здания, выбор ответа, пропуски.',
            en: { about: 'A guide talks about a museum. Labelling a floor plan, multiple choice, gap filling.' },
            names: { n: '🎙', w2: 'Guide' },
            script: [
                ['n', 'Part 2. You will hear a guide talking to a group of visitors at the Riverside Museum. First, you have some time to look at questions 11 to 15.'],
                { wait: 30, label: 'Questions 11–15' },
                ['n', 'Now listen carefully and answer questions 11 to 15.'],
                ['w2', 'Hello, everyone, and welcome to the Riverside Museum. I’m Anna, and I’ll be your guide this morning. First, let me show you around the ground floor, so please look at the plan in your leaflet. We’re standing at the main entrance, at the bottom of the plan.'],
                ['w2', 'If you have coats or large bags, please leave them in the cloakroom. It’s the first room on your left as you come in, right next to the entrance.'],
                ['w2', 'Immediately on your right as you come in is the gift shop. It sells books, postcards and some lovely local crafts, and it’s open until half an hour after the museum closes.'],
                ['w2', 'If you’re here with children, the children’s room is also on the left-hand side, but it’s the second room along, not the first. There are games and dressing-up clothes there.'],
                ['w2', 'Our lecture theatre is in the far left corner of the building. We hold talks there every Thursday evening.'],
                ['w2', 'And when you need a break, the café is at the back of the building, straight across the main hall from the entrance. You can’t miss it.'],
                ['n', 'Before you hear the rest of the talk, you have some time to look at questions 16 to 20.'],
                { wait: 30, label: 'Questions 16–20' },
                ['n', 'Now listen and answer questions 16 to 20.'],
                ['w2', 'Now, a little about the building itself. Many visitors assume it was a factory, because of the tall chimney at the side, but it was actually built as a railway station in the eighteen nineties. The trains stopped running in the nineteen sixties, and it became a museum twenty years later.'],
                ['w2', 'You’re welcome to take photographs anywhere in the museum, except in the costume gallery upstairs, because the light from cameras can damage old fabrics.'],
                ['w2', 'We also run free guided tours twice a day, at eleven and at three, and there’s no need to book.'],
                ['w2', 'Don’t miss our new exhibition in the main hall. It’s about the history of shipbuilding in the town, and it includes some wonderful models of the boats that were built here.'],
                ['w2', 'And finally, if you show your entrance ticket in the café, you’ll get ten percent off anything you buy. Enjoy your visit!'],
                ['n', 'That is the end of Part 2.']
            ],
            groups: [
                { type: 'map', map: 'museum', instr: 'Questions 11–15. Label the plan below. Write the correct letter, A–G, next to Questions 11–15.', items: [
                    { q: 'Cloakroom', a: 'A', ev: 'the first room on your left as you come in', why: 'Первая комната слева от входа — A.', en: { why: 'The first room on the left of the entrance: A.' } },
                    { q: 'Gift shop', a: 'G', ev: 'Immediately on your right as you come in is the gift shop', why: 'Сразу справа от входа — G.', en: { why: 'Immediately on the right of the entrance: G.' } },
                    { q: 'Children’s room', a: 'B', ev: 'it’s the second room along, not the first', why: 'Тоже слева, но вторая комната (не первая) — B.', en: { why: 'Also on the left, but the second room, not the first: B.' } },
                    { q: 'Lecture theatre', a: 'C', ev: 'in the far left corner of the building', why: 'Дальний левый угол — C.', en: { why: 'The far left corner: C.' } },
                    { q: 'Café', a: 'D', ev: 'straight across the main hall from the entrance', why: 'В глубине здания, через главный зал напротив входа — D.', en: { why: 'At the back, straight across the main hall from the entrance: D.' } }
                ] },
                { type: 'choice', instr: 'Questions 16–18. Choose the correct letter, A, B or C.', items: [
                    { q: 'The museum building was originally', opts: ['a factory.', 'a railway station.', 'a shipyard.'], a: 1, ev: 'it was actually built as a railway station', why: 'Many visitors assume… factory — ловушка. Actually — railway station.', en: { why: '“Many visitors assume… a factory” is the trap; actually a railway station.' } },
                    { q: 'Visitors are not allowed to take photographs', opts: ['anywhere upstairs.', 'in the costume gallery.', 'in the new exhibition.'], a: 1, ev: 'except in the costume gallery upstairs', why: 'Фотографировать можно везде, кроме галереи костюмов. Upstairs — где она находится, а не весь этаж.', en: { why: 'Photos are allowed everywhere except the costume gallery; “upstairs” is only where it is.' } },
                    { q: 'The free guided tours', opts: ['run twice a day.', 'must be booked in advance.', 'start in the café.'], a: 0, ev: 'free guided tours twice a day', why: 'Twice a day, at eleven and at three; no need to book.', en: { why: 'Twice a day, at eleven and three; no need to book.' } }
                ] },
                { type: 'gap', limit: 1, instr: 'Questions 19–20. Complete the sentences below. Write ONE WORD ONLY for each answer.', items: [
                    { q: 'The new exhibition is about the history of ______ in the town.', a: ['shipbuilding'], ev: 'the history of shipbuilding in the town', why: 'Shipbuilding — одно слово (судостроение).', en: { why: 'Shipbuilding is one word.' } },
                    { q: 'Visitors get a discount in the café if they show their ______.', a: ['ticket'], ev: 'if you show your entrance ticket in the café', why: 'Entrance ticket; лимит одно слово → ticket.', en: { why: 'Entrance ticket; with a one-word limit: ticket.' } }
                ] }
            ]
        },
        {
            id: 'p7', test: 2, part: 3, start: 21, title: 'A survey on travel to university', time: 9,
            about: 'Двое студентов обсуждают результаты опроса о том, как добираются до университета. Выбор ответа и сопоставление: что говорят о каждом виде транспорта.',
            en: { about: 'Two students discuss a survey on how people travel to university. Multiple choice and matching: comments on each type of transport.' },
            names: { n: '🎙', w1: 'Maya', m3: 'Ben' },
            script: [
                ['n', 'Part 3. You will hear two students, Maya and Ben, discussing a survey they carried out on how students travel to the university. First, you have some time to look at questions 21 to 24.'],
                { wait: 30, label: 'Questions 21–24' },
                ['n', 'Now listen carefully and answer questions 21 to 24.'],
                ['w1', 'So, Ben, shall we go through the survey results before we start writing the report?'],
                ['m3', 'Sure. I was surprised how many people replied. We sent the questionnaire to five hundred students and got just over three hundred answers.'],
                ['w1', 'That’s a really good response. We thought about offering a prize, but there wasn’t any money for it. I think it worked because we sent it out through the student union’s app rather than by email.'],
                ['m3', 'Yes, emails often go unread. Anyway, the biggest finding was that cycling has overtaken the bus. In last year’s survey the bus was the most popular way to get here, but now more students come by bike.'],
                ['w1', 'What about the question on how much people spend on transport?'],
                ['m3', 'I don’t think we can use it. Lots of people just left it blank, so there aren’t enough answers to say anything useful.'],
                ['w1', 'Fair enough. I’d like to add something visual to the report. I think a map showing the main cycle routes would make it much clearer.'],
                ['m3', 'Good idea. Photos of the bike racks would be nice too, but we haven’t really got time for that.'],
                ['n', 'Before you hear the rest of the conversation, you have some time to look at questions 25 to 30.'],
                { wait: 30, label: 'Questions 25–30' },
                ['n', 'Now listen and answer questions 25 to 30.'],
                ['w1', 'OK, let’s look at the comments people made about each type of transport. What did they say about the bus?'],
                ['m3', 'Some people mentioned that it gets crowded at peak times, but the main complaint was that buses often don’t turn up on time.'],
                ['w1', 'And cycling? People liked that it’s free, but lots of them said they stop cycling in winter, when it’s wet and dark.'],
                ['m3', 'Not many students drive, and the main reason is that there just aren’t enough spaces in the car park.'],
                ['w1', 'The train was interesting. People said it’s quick and comfortable, but the tickets cost far too much.'],
                ['m3', 'And the people who walk mostly said it’s a good way to stay fit.'],
                ['w1', 'Finally, e-scooters. A few people said they’d like to use them, but the university has banned them from the campus.'],
                ['n', 'That is the end of Part 3.']
            ],
            groups: [
                { type: 'choice', instr: 'Questions 21–24. Choose the correct letter, A, B or C.', items: [
                    { q: 'Why did so many students reply to the survey?', opts: ['They were offered a prize.', 'It was sent through the student union’s app.', 'They received reminder emails.'], a: 1, ev: 'we sent it out through the student union’s app', why: 'Приз только обсуждали — денег не было. Почту не использовали (rather than by email).', en: { why: 'The prize was only discussed; there was no money. Email was not used (“rather than by email”).' } },
                    { q: 'What was the main finding of the survey?', opts: ['More students now cycle than take the bus.', 'The bus is still the most popular.', 'Most students travel by car.'], a: 0, ev: 'cycling has overtaken the bus', why: 'Автобус был первым в прошлом году (last year’s survey), теперь — велосипед.', en: { why: 'The bus was top last year; now cycling has overtaken it.' } },
                    { q: 'Why will they not use the question about costs?', opts: ['Many students did not answer it.', 'The answers were unreliable.', 'It would make the report too long.'], a: 0, ev: 'Lots of people just left it blank', why: 'Left it blank = не ответили.', en: { why: 'Left it blank = did not answer it.' } },
                    { q: 'What does Maya want to add to the report?', opts: ['a map of cycle routes', 'photos of bike racks', 'interviews with staff'], a: 0, ev: 'a map showing the main cycle routes', why: 'Фото предлагает Бен, но на них нет времени. Мая хочет карту.', en: { why: 'Ben suggests photos but there is no time; Maya wants a map.' } }
                ] },
                { type: 'match', instr: 'Questions 25–30. What comment do the students report about each type of transport? Choose SIX answers from the box and write the correct letter, A–G.',
                    opts: [['A', 'too expensive'], ['B', 'unreliable'], ['C', 'affected by the weather'], ['D', 'difficult to park'], ['E', 'good for health'], ['F', 'not allowed on campus'], ['G', 'too crowded']], items: [
                    { q: 'bus', a: 'B', ev: 'buses often don’t turn up on time', why: 'Crowded упомянули, но главная жалоба (main complaint) — не приходят вовремя = unreliable. G — ловушка.', en: { why: 'Crowding is mentioned, but the main complaint is lateness = unreliable. G is a trap.' } },
                    { q: 'bicycle', a: 'C', ev: 'they stop cycling in winter, when it’s wet and dark', why: 'Зимой, когда мокро и темно, не ездят = зависит от погоды.', en: { why: 'They stop in wet, dark winter = affected by the weather.' } },
                    { q: 'car', a: 'D', ev: 'there just aren’t enough spaces in the car park', why: 'Мало мест на парковке = difficult to park.', en: { why: 'Not enough spaces = difficult to park.' } },
                    { q: 'train', a: 'A', ev: 'the tickets cost far too much', why: 'Быстро и удобно, но билеты слишком дорогие.', en: { why: 'Quick and comfortable, but the tickets cost too much.' } },
                    { q: 'walking', a: 'E', ev: 'it’s a good way to stay fit', why: 'Stay fit = good for health.', en: { why: 'Stay fit = good for health.' } },
                    { q: 'e-scooter', a: 'F', ev: 'the university has banned them from the campus', why: 'Banned from the campus = not allowed on campus.', en: { why: 'Banned from the campus = not allowed on campus.' } }
                ] }
            ]
        },
        {
            id: 'p8', test: 2, part: 4, start: 31, title: 'A lecture on coral reefs', time: 8,
            about: 'Лекция о коралловых рифах: как они устроены, почему обесцвечиваются и как их восстанавливают. Конспект, по одному слову.',
            en: { about: 'A lecture on coral reefs: how they work, why they bleach and how they are restored. Note completion, one word each.' },
            names: { n: '🎙', m2: 'Lecturer' },
            script: [
                ['n', 'Part 4. You will hear a lecture about coral reefs. First, you have some time to look at questions 31 to 40.'],
                { wait: 45, label: 'Questions 31–40' },
                ['n', 'Now listen carefully and answer questions 31 to 40.'],
                ['m2', 'Good morning. Today’s lecture is about coral reefs, some of the most beautiful and also most threatened places on the planet. Let’s begin with a common mistake. Because they don’t move, many people think corals are plants, or even rocks. In fact, corals are animals, related to jellyfish.'],
                ['m2', 'Coral reefs cover less than one percent of the ocean floor, yet they support around a quarter of all marine species. That’s why they are sometimes called the rainforests of the sea.'],
                ['m2', 'The secret of their success is a partnership. Tiny algae live inside the coral and use sunlight to produce food, which they share with the coral. The algae also give corals their bright colours.'],
                ['m2', 'Unfortunately, this partnership is fragile. When the water becomes too warm, even by one or two degrees, the coral pushes the algae out. Without them, the coral turns white, which is why we call this process bleaching. If temperatures return to normal quickly, the coral can recover, but if not, it may die.'],
                ['m2', 'Heat is not the only problem. Pollution is another, especially chemicals that are washed into the sea from farms after heavy rain. These encourage the growth of seaweed, which can cover the coral and block out the light.'],
                ['m2', 'So what can be done? One approach is sometimes called coral gardening. Small pieces of healthy coral are grown in underwater nurseries, and when they are large enough, divers attach them to damaged reefs using a special cement.'],
                ['m2', 'Researchers have also tried more unusual methods. In one experiment, loudspeakers placed on a damaged reef played recordings of the sounds of a healthy reef. Surprisingly, this attracted far more young fish to the area, and fish help to keep the reef clean.'],
                ['m2', 'However, most scientists agree that these projects can only buy time. In the long term, the most important step is to reduce carbon emissions, which are warming the oceans. Next week, we’ll look at a reef where this kind of restoration has been tested for over ten years.'],
                ['n', 'That is the end of Part 4.']
            ],
            groups: [
                { type: 'gap', limit: 1, form: 'Coral reefs', instr: 'Questions 31–40. Complete the notes below. Write ONE WORD ONLY for each answer.', items: [
                    { q: 'Corals are ______, not plants or rocks', a: ['animals'], ev: 'corals are animals', why: 'Many people think… plants, or even rocks. In fact — animals.', en: { why: '“Many people think… plants, or even rocks. In fact, corals are animals.”' } },
                    { q: 'Reefs support about 25% of all marine ______', a: ['species'], ev: 'a quarter of all marine species', why: 'A quarter = 25%.', en: { why: 'A quarter = 25%.' } },
                    { q: 'Algae inside the coral produce ______ from sunlight', a: ['food'], ev: 'use sunlight to produce food', why: 'Водоросли превращают солнечный свет в пищу и делятся ею с кораллом. Цвет кораллам тоже дают они, но вопрос о том, что производится.', en: { why: 'The algae turn sunlight into food and share it. They also give colour, but the question asks what they produce.' } },
                    { q: 'Bleaching: happens when the water becomes too ______', a: ['warm'], ev: 'When the water becomes too warm', why: 'Too warm, even by one or two degrees.', en: { why: 'Too warm, even by one or two degrees.' } },
                    { q: 'Without algae, the coral turns ______', a: ['white'], ev: 'the coral turns white', why: 'Turns white — отсюда название bleaching.', en: { why: 'Turns white: hence “bleaching”.' } },
                    { q: 'Pollution: chemicals washed into the sea from ______', a: ['farms'], ev: 'washed into the sea from farms', why: 'From farms after heavy rain. Множественное число: farms.', en: { why: 'From farms after heavy rain. Plural: farms.' } },
                    { q: 'Coral gardening: pieces grown in underwater ______', a: ['nurseries'], ev: 'grown in underwater nurseries', why: 'Nurseries — питомники; во множественном числе -ies.', en: { why: 'Nurseries, plural in -ies.' } },
                    { q: 'Divers attach them to reefs with special ______', a: ['cement'], ev: 'using a special cement', why: 'A special cement.', en: { why: 'A special cement.' } },
                    { q: 'Loudspeakers play recordings of healthy reef ______ to attract fish', a: ['sounds'], ev: 'recordings of the sounds of a healthy reef', why: 'The sounds of a healthy reef = healthy reef sounds.', en: { why: 'The sounds of a healthy reef = healthy reef sounds.' } },
                    { q: 'Long term: reduce ______ emissions', a: ['carbon'], ev: 'reduce carbon emissions', why: 'Carbon emissions греют океаны.', en: { why: 'Carbon emissions warm the oceans.' } }
                ] }
            ]
        }
    ];
    // карта парка для части 2: буквы A–H, ответы — A, H, D, E, F; остальные буквы лишние
    const PARK_MAP = `<svg class="ls-map" viewBox="0 0 600 420" role="img" aria-label="Map of Greenfield Country Park">
        <rect x="2" y="2" width="596" height="416" rx="14" fill="var(--surface-2)" stroke="var(--border)"/>
        <path d="M20 20 H250 Q270 110 230 175 Q150 205 20 190 Z" fill="var(--good-soft)" stroke="var(--good-border)"/>
        ${[[50, 60], [95, 45], [150, 70], [200, 50], [60, 130], [130, 150], [185, 120], [220, 85]].map(([x, y]) => `<path d="M${x} ${y - 13} L${x - 10} ${y + 6} H${x + 10} Z" fill="var(--good-border)"/>`).join('')}
        <text x="40" y="180" class="ls-map-t">Woods</text>
        <ellipse cx="390" cy="170" rx="165" ry="112" fill="none" stroke="var(--text-muted)" stroke-dasharray="5 5"/>
        <ellipse cx="390" cy="170" rx="128" ry="78" fill="var(--primary-soft)" stroke="var(--primary-border)"/>
        <text x="390" y="176" text-anchor="middle" class="ls-map-t">Lake</text>
        <path d="M300 340 L330 278" stroke="var(--text-muted)" stroke-width="3" stroke-dasharray="6 4"/>
        <rect x="232" y="336" width="136" height="66" rx="8" fill="var(--warn-soft)" stroke="var(--warn-border)"/>
        <text x="300" y="364" text-anchor="middle" class="ls-map-t">Visitor centre</text>
        <text x="300" y="384" text-anchor="middle" class="ls-map-s">★ You are here</text>
        <rect x="385" y="345" width="130" height="52" rx="8" fill="var(--surface)" stroke="var(--border)"/>
        <text x="450" y="377" text-anchor="middle" class="ls-map-t">🅿 Car park</text>
        <g class="ls-map-n"><path d="M560 400 V360 M552 370 L560 358 L568 370" stroke="var(--text-main)" fill="none" stroke-width="2"/><text x="560" y="352" text-anchor="middle" class="ls-map-t">N</text></g>
        ${[['A', 200, 368], ['B', 535, 300], ['C', 210, 235], ['D', 390, 56], ['E', 556, 170], ['F', 105, 95], ['G', 560, 45], ['H', 290, 300]].map(([l, x, y]) => `<g><circle cx="${x}" cy="${y}" r="19" fill="var(--primary)"/><text x="${x}" y="${y + 7}" text-anchor="middle" fill="#fff" font-weight="700" font-size="20">${l}</text></g>`).join('')}
    </svg>`;

    // план первого этажа музея для теста 2, часть 2: ответы A, G, B, C, D; E и F лишние
    const MUSEUM_MAP = `<svg class="ls-map" viewBox="0 0 600 440" role="img" aria-label="Plan of the Riverside Museum, ground floor">
        <rect x="2" y="2" width="596" height="436" rx="14" fill="var(--surface-2)" stroke="var(--border)"/>
        <rect x="30" y="20" width="540" height="350" fill="var(--surface)" stroke="var(--text-muted)" stroke-width="3"/>
        ${[[30, 20, 160, 115], [30, 135, 160, 115], [30, 250, 160, 120], [410, 20, 160, 115], [410, 135, 160, 115], [410, 250, 160, 120], [190, 20, 220, 90]]
            .map(([x, y, w, hh]) => `<rect x="${x}" y="${y}" width="${w}" height="${hh}" fill="var(--surface)" stroke="var(--text-muted)" stroke-width="2"/>`).join('')}
        <rect x="190" y="110" width="220" height="260" fill="var(--primary-soft)" stroke="var(--primary-border)"/>
        <text x="300" y="235" text-anchor="middle" class="ls-map-t">Main hall</text>
        <rect x="262" y="362" width="76" height="16" fill="var(--surface-2)"/>
        <text x="300" y="402" text-anchor="middle" class="ls-map-t">▲ Entrance</text>
        <text x="300" y="424" text-anchor="middle" class="ls-map-s">★ You are here</text>
        <g><path d="M560 432 V398 M552 408 L560 396 L568 408" stroke="var(--text-main)" fill="none" stroke-width="2"/><text x="580" y="412" class="ls-map-t">N</text></g>
        ${[['A', 110, 310], ['B', 110, 192], ['C', 110, 77], ['D', 300, 65], ['E', 490, 77], ['F', 490, 192], ['G', 490, 310]].map(([l, x, y]) => `<g><circle cx="${x}" cy="${y}" r="19" fill="var(--primary)"/><text x="${x}" y="${y + 7}" text-anchor="middle" fill="#fff" font-weight="700" font-size="20">${l}</text></g>`).join('')}
    </svg>`;
    const MAPS = { park: PARK_MAP, museum: MUSEUM_MAP };
    const MAP_LETTERS = { park: 'ABCDEFGH', museum: 'ABCDEFG' };   // порядок букв совпадает, поэтому индекс ответа = 'ABCDEFGH'.indexOf

    // ---------- о разделе ----------
    const GUIDE = {
        facts: [['⏱', '~30 минут', 'Плюс время на перенос ответов: на бумаге 10 минут, на компьютере 2 минуты на проверку.'],
            ['🔊', '4 части, 40 вопросов', 'Каждый верный ответ — 1 балл. Задания становятся труднее от части к части.'],
            ['1️⃣', 'Запись звучит один раз', 'Перед каждой частью дают время прочитать вопросы. Повторить нельзя.'],
            ['🌍', 'Разные акценты', 'Британский, австралийский, новозеландский, американский, канадский.'],
            ['✍️', 'Орфография', 'Ошибка в написании = неверный ответ. Регистр не важен.'],
            ['🎓', 'Один для всех', 'Listening одинаковый для Academic и General Training.']],
        parts: [['1', 'Бытовой диалог', 'Два человека: запись на курс, бронирование, аренда. Чаще всего — анкета: имена, адреса, числа, даты.'],
            ['2', 'Бытовой монолог', 'Экскурсия, объявление, рассказ о месте. Часто — карта или план и выбор ответа.'],
            ['3', 'Учебная беседа', 'Два-четыре человека (студенты, преподаватель) обсуждают проект или задание. Выбор ответа, сопоставление.'],
            ['4', 'Лекция', 'Один говорящий на академическую тему, без паузы в середине. Обычно — заполнить конспект.']],
        skills: [['Предсказание', 'За 30 секунд до части прочитай вопросы и угадай, что нужно в каждом пропуске: число, имя, место, существительное.'],
            ['Слова-указатели', 'Firstly, moving on to, another point, however, but actually, finally — подсказывают, что начинается следующий вопрос или будет поправка.'],
            ['Отвлекающие ответы', 'В записи звучат и неверные варианты: старое время, отменённый план, то, что «не нужно». Дослушивай фразу.'],
            ['Не застревать', 'Пропустил ответ — сразу переходи к следующему вопросу. Иначе потеряешь и его.']],
        timePlan: [['30 сек', 'Перед частью: прочитать вопросы, подчеркнуть ключевые слова, предсказать ответы.'], ['во время', 'Писать сразу, можно коротко и в черновике, следить за номером вопроса.'], ['между частями', 'Не исправлять прошлую часть, а читать вопросы следующей.'], ['10 мин', 'На бумаге в конце — аккуратно перенести ответы в бланк, проверить орфографию и лимит слов.']],
        checklist: ['Сначала читай инструкцию: ONE WORD, TWO WORDS AND/OR A NUMBER.', 'Числа пиши цифрами: 245, 18.50, 9.30.', 'Учи алфавит на слух: имена диктуют по буквам.', 'Ответ после but, actually, sorry — обычно верный.', 'Не оставляй пустых клеток: за неверный ответ баллы не снимают.', 'Проверяй -s на конце и орфографию.'],
        en: {
            facts: [['⏱', '~30 minutes', 'Plus time to transfer answers: 10 minutes on paper; 2 minutes to check on computer.'],
                ['🔊', '4 parts, 40 questions', 'Each correct answer is 1 mark. The parts get harder.'],
                ['1️⃣', 'You hear it once', 'You get time to read the questions before each part. No replays.'],
                ['🌍', 'Different accents', 'British, Australian, New Zealand, American, Canadian.'],
                ['✍️', 'Spelling', 'A spelling mistake = a wrong answer. Capital letters do not matter.'],
                ['🎓', 'Same for everyone', 'Listening is the same for Academic and General Training.']],
            parts: [['1', 'Everyday conversation', 'Two people: joining a course, a booking, renting. Usually a form: names, addresses, numbers, dates.'],
                ['2', 'Everyday monologue', 'A tour, an announcement, a talk about a place. Often a map or plan and multiple choice.'],
                ['3', 'Study discussion', 'Two to four people (students, a tutor) discuss a project or assignment. Multiple choice, matching.'],
                ['4', 'Lecture', 'One speaker on an academic topic, with no break in the middle. Usually note completion.']],
            skills: [['Prediction', 'In the 30 seconds before a part, read the questions and guess what each gap needs: a number, a name, a place, a noun.'],
                ['Signposts', 'Firstly, moving on to, another point, however, but actually, finally: they tell you the next question is coming or a correction is.'],
                ['Distractors', 'Wrong options are mentioned too: an old time, a cancelled plan, what is “not needed”. Listen to the end of the sentence.'],
                ['Do not get stuck', 'Missed an answer? Move on to the next question at once, or you will lose that one too.']],
            timePlan: [['30 sec', 'Before a part: read the questions, underline key words, predict the answers.'], ['while listening', 'Write at once, briefly if needed, keep track of the question number.'], ['between parts', 'Do not fix the last part: read the next questions.'], ['10 min', 'On paper at the end: copy answers neatly, check spelling and the word limit.']],
            checklist: ['Read the instruction first: ONE WORD, TWO WORDS AND/OR A NUMBER.', 'Write numbers as figures: 245, 18.50, 9.30.', 'Learn the alphabet by ear: names are spelt out.', 'The answer after but, actually, sorry is usually the right one.', 'Fill every gap: wrong answers lose nothing.', 'Check the final -s and spelling.']
        },
        bands: [['9', '39–40'], ['8.5', '37–38'], ['8', '35–36'], ['7.5', '32–34'], ['7', '30–31'], ['6.5', '26–29'], ['6', '23–25'], ['5.5', '18–22'], ['5', '16–17'], ['4.5', '13–15'], ['4', '10–12']]
    };

    // ---------- проигрывание ----------
    let recSet = null, playing = null;   // playing = { btn, stop() }
    function loadManifest() {
        if (recSet) return;
        recSet = new Set();
        fetch('audio/listening/manifest.json').then(r => r.ok ? r.json() : []).then(l => { recSet = new Set(l); }).catch(() => {});
    }
    const fnv = s => (typeof recordedHash === 'function' ? recordedHash(s) : '');
    const lineUrl = (sp, text) => {
        const id = fnv(sp + '|' + String(text).trim());
        return recSet && recSet.has(id) ? `audio/listening/${id}.mp3${typeof RECORDED_V === 'string' ? RECORDED_V : ''}` : null;
    };
    const slow = () => localStorage.getItem('vm_ls_slow') === '1';
    const once = () => localStorage.getItem('vm_ls_once') === '1';
    function stopPlaying() {
        if (!playing) return;
        const p = playing; playing = null;
        p.stop();
    }
    function playLine(sp, text, rate, ctl) {
        return new Promise(resolve => {
            const url = lineUrl(sp, text);
            if (url) {
                const a = new Audio(url);
                a.playbackRate = rate;
                ctl.stop = () => { a.pause(); resolve(false); };
                a.onended = () => resolve(true);
                a.onerror = () => resolve(true);
                const p = a.play();
                if (p && p.catch) p.catch(() => resolve(true));
                return;
            }
            if (!('speechSynthesis' in window)) { resolve(true); return; }
            const u = new SpeechSynthesisUtterance(text);
            u.lang = 'en-GB';
            u.rate = 0.95 * rate;
            ctl.stop = () => { speechSynthesis.cancel(); resolve(false); };
            u.onend = () => resolve(true);
            u.onerror = () => resolve(true);
            speechSynthesis.speak(u);
        });
    }
    async function playItem(item, btn, onDone) {
        const again = playing && playing.btn === btn;
        stopPlaying();
        if (again) return;   // повторное нажатие — стоп
        if (typeof stopSpeaking === 'function') try { stopSpeaking(); } catch (e) { /* ignore */ }
        const ctl = { btn, stop: () => {} };
        const me = { btn, stop: () => ctl.stop() };
        playing = me;
        btn.classList.add('playing');
        btn.textContent = '⏹';
        const rate = slow() ? 0.85 : 1;
        for (const [sp, text] of item.lines) {
            if (playing !== me) break;
            const ok = await playLine(sp, text, rate, ctl);
            if (!ok || playing !== me) break;
            await new Promise(r => setTimeout(r, 350));
        }
        const finished = playing === me;
        if (finished) playing = null;
        btn.classList.remove('playing');
        btn.textContent = '▶';
        if (finished && onDone) onDone();
    }

    // ---------- проверка ответов ----------
    // ключ ответа: регистр, пробелы, знаки, «the», «of», окончания 23rd → 23 не важны; лимит слов — отдельно
    const key = s => String(s || '').toLowerCase().replace(/[’']/g, "'").replace(/(\d)(st|nd|rd|th)\b/g, '$1')
        .replace(/\b(the|of)\b/g, ' ').replace(/[^a-z0-9]/g, '');
    // для лимита считаются только слова: число (07945 312668, 18.50) — не слово («AND/OR A NUMBER»)
    const wordsIn = s => String(s || '').trim().split(/\s+/).filter(w => /[a-z]/i.test(w)).length;
    const kindOf = (it, set) => it.kind || (set && set.kind) || 'gap';
    function isRight(it, kind, v) {
        if (v == null || v === '') return false;
        if (kind === 'choice') return Number(v) === it.a;
        if (it.limit && wordsIn(v) > it.limit) return false;
        return it.a.some(a => key(a) === key(v));
    }

    // st[setId] = { ids: [...], a: { itemId: ответ }, done, played: { itemId: true } }
    const st = {};
    const SIZE = 8;
    function setState(setId, pool, fresh) {
        if (!st[setId] || fresh) {
            const ids = pool.length > SIZE ? window.IeltsUI.api.pick(pool, SIZE).map(x => x.id) : pool.map(x => x.id);
            st[setId] = { ids, a: {}, done: false, played: {} };
        }
        return st[setId];
    }

    // список заданий с кнопками ▶ (тренажёр и примеры к типам)
    function itemsHtml(api, setId, items, set, opt) {
        const { L, h, tx } = api;
        const s = setState(setId, items);
        const list = s.ids.map(id => items.find(x => x.id === id)).filter(Boolean);
        let right = 0;
        const rows = list.map((it, i) => {
            const kind = kindOf(it, set), v = s.a[it.id], done = s.done, ok = done && isRight(it, kind, v);
            if (ok) right++;
            const locked = !done && once() && s.played[it.id];
            const play = `<button class="ls-play" data-ls-play="${h(setId)}|${h(it.id)}" ${locked ? 'disabled' : ''} aria-label="${L('Слушать', 'Listen')}">${locked ? '✓' : '▶'}</button>`;
            const ctrl = kind === 'choice'
                ? `<div class="rd-opts">${it.opts.map((o, k) => {
                    const cls = ['rd-opt', String(v) === String(k) ? 'sel' : '', done && k === it.a ? 'right' : '', done && String(v) === String(k) && k !== it.a ? 'wrong' : ''].filter(Boolean).join(' ');
                    return `<button class="${cls}" data-ls-pick="${h(setId)}|${h(it.id)}|${k}" ${done ? 'disabled' : ''}>${h(o)}</button>`;
                }).join('')}</div>`
                : `<input class="rd-input${done ? (ok ? ' right' : ' wrong') : ''}" data-ls-gap="${h(setId)}|${h(it.id)}" value="${h(v || '')}" ${done ? 'disabled' : ''} autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${L('ответ', 'answer')}">`;
            const fb = done ? `<div class="rd-fb ${ok ? 'ok' : 'bad'}">
                <b>${ok ? '✅ ' + L('Верно', 'Correct') : `❌ ${L('Ответ', 'Answer')}: ${h(kind === 'choice' ? it.opts[it.a] : it.a[0])}`}</b>
                ${!ok && kind !== 'choice' && it.limit && v && wordsIn(v) > it.limit ? `<span class="rd-limit">${L(`Лимит — ${it.limit} ${it.limit === 1 ? 'слово' : 'слова'}.`, `The limit is ${it.limit} word${it.limit > 1 ? 's' : ''}.`)}</span>` : ''}
                <p>${h(tx(it, 'why'))}</p>
                <div class="ls-script">${it.lines.map(([sp, t]) => `<p><span class="ls-sp">${sp[0] === 'w' ? '👩' : '👨'}</span>${h(t)}</p>`).join('')}</div></div>` : '';
            return `<li class="rd-q"><span class="rd-n">${i + 1}</span><div class="rd-q-body"><div class="ls-q-head">${play}<p>${h(it.q)}${it.limit ? ` <small class="ls-limit">(${L('не больше', 'max')} ${it.limit} ${L(it.limit === 1 ? 'слова' : 'слов', it.limit === 1 ? 'word' : 'words')})</small>` : ''}</p></div>${ctrl}${fb}</div></li>`;
        }).join('');
        const score = s.done ? `<div class="rd-score ${right / list.length >= 0.7 ? 'ok' : ''}">${L('Результат', 'Score')}: <b>${right} / ${list.length}</b>${opt.scoreId ? ` · ${L('лучший', 'best')}: ${api.best(opt.scoreId)}%` : ''}</div>` : '';
        return `<div class="rd-pass ls-set" data-ls-set="${h(setId)}"><div class="rd-questions"><ol class="rd-qs">${rows}</ol>${score}
            <div class="gr-row">${s.done
                ? `${opt.fresh ? `<button class="btn-primary" data-ls-new="${h(setId)}">${L('🔁 Новый набор', '🔁 New set')}</button>` : `<button class="btn-secondary" data-ls-reset="${h(setId)}">${L('🔁 Ещё раз', '🔁 Try again')}</button>`}`
                : `<button class="btn-primary" data-ls-check="${h(setId)}">${L('Проверить ответы', 'Check answers')}</button>`}</div></div></div>`;
    }

    const toolbar = api => {
        const { L } = api;
        return `<div class="ls-toolbar">
            <label class="ls-toggle"><input type="checkbox" data-ls-opt="once" ${once() ? 'checked' : ''}> ${L('Как на экзамене: слушать один раз', 'Exam mode: listen only once')}</label>
            <label class="ls-toggle"><input type="checkbox" data-ls-opt="slow" ${slow() ? 'checked' : ''}> ${L('🐢 Медленнее', '🐢 Slower')}</label>
        </div>`;
    };

    // ---------- плеер пробной части ----------
    // P[id] = { i: шаг, state: 'idle' | 'run' | 'pause' | 'done', left: секунд паузы, ctl, token }
    // Пока идёт запись, экран не перерисовывается: плеер сам обновляет свою карточку (paintPlayer), ответы вводятся параллельно.
    const P = {};
    const pst = id => (P[id] = P[id] || { i: 0, state: 'idle', left: 0, ctl: { stop: () => {} }, token: 0 });
    const partById = id => PARTS.find(p => p.id === id);
    function stopPart(id) {
        const s = P[id];
        if (!s || s.state !== 'run') return;
        s.state = 'pause';
        s.token++;
        s.ctl.stop();
        paintPlayer(id);
    }
    const stopAllParts = () => Object.keys(P).forEach(stopPart);
    async function runPart(id) {
        const p = partById(id), s = pst(id);
        if (s.state === 'done') { s.i = 0; }
        stopPlaying();
        stopAllParts();
        s.state = 'run';
        const token = ++s.token;
        const alive = () => s.token === token && s.state === 'run';
        paintPlayer(id);
        while (s.i < p.script.length && alive()) {
            const step = p.script[s.i];
            if (!Array.isArray(step)) {
                // время прочитать вопросы: отсчёт с паузой и пропуском
                if (!s.left) s.left = step.wait;
                paintPlayer(id);
                const ok = await new Promise(resolve => {
                    const t = setInterval(() => {
                        if (!alive()) { clearInterval(t); resolve(false); return; }
                        s.left--;
                        paintPlayer(id);
                        if (s.left <= 0) { clearInterval(t); resolve(true); }
                    }, 1000);
                    s.ctl.stop = () => { clearInterval(t); resolve(false); };
                    s.ctl.skip = () => { clearInterval(t); s.left = 0; resolve(true); };
                });
                s.ctl.skip = null;
                if (!ok || !alive()) return;
                s.left = 0;
            } else {
                paintPlayer(id);
                const ok = await playLine(step[0], step[1], slow() ? 0.85 : 1, s.ctl);
                if (!ok || !alive()) return;
                await new Promise(r => setTimeout(r, step[0] === 'n' ? 700 : 450));
                if (!alive()) return;
            }
            s.i++;
        }
        if (alive()) { s.state = 'done'; paintPlayer(id); }
    }
    function playerInner(id) {
        const api = window.IeltsUI.api, { L, h } = api;
        const p = partById(id), s = pst(id), n = p.script.length;
        const step = p.script[Math.min(s.i, n - 1)];
        const pct = Math.round((s.state === 'done' ? n : s.i) / n * 100);
        // какой блок вопросов сейчас: последняя пройденная пауза
        let block = '';
        for (let k = 0; k <= Math.min(s.i, n - 1); k++) if (!Array.isArray(p.script[k])) block = p.script[k].label;
        let status;
        if (s.state === 'idle') status = L('Нажми «Начать»: сначала будет время прочитать вопросы, потом запись. Отвечай прямо во время прослушивания.', 'Press Start: first you get time to read the questions, then the recording. Answer while you listen.');
        else if (s.state === 'done') status = L('Запись закончилась. Проверь ответы.', 'The recording has finished. Check your answers.');
        else if (!Array.isArray(step)) status = `📖 ${L('Прочитай вопросы', 'Read the questions')} ${h(step.label.replace('Questions', L('', 'Questions')).trim())}: <b class="ls-count">${s.left || step.wait}</b> ${L('сек', 'sec')}`;
        else status = `${s.state === 'pause' ? '⏸ ' + L('Пауза', 'Paused') : '🔊 ' + L('Идёт запись', 'Playing')}${block ? ` · ${h(L(block.replace('Questions', 'вопросы'), block))}` : ''}`;
        const exam = once();
        const main = s.state === 'run' ? `<button class="btn-secondary" data-ls-part="pause|${id}">⏸ ${L('Пауза', 'Pause')}</button>`
            : s.state === 'done' ? `<button class="btn-secondary" data-ls-part="play|${id}">🔁 ${L('Слушать снова', 'Play again')}</button>`
            : `<button class="btn-primary" data-ls-part="play|${id}">▶ ${s.state === 'pause' ? L('Продолжить', 'Resume') : L('Начать', 'Start')}</button>`;
        const extra = exam || s.state === 'idle' || s.state === 'done' ? '' : `
            <button class="btn-secondary" data-ls-part="back|${id}" title="${L('Предыдущая реплика', 'Previous line')}">⏮</button>
            ${!Array.isArray(step) && s.state === 'run' ? `<button class="btn-secondary" data-ls-part="skip|${id}">⏭ ${L('Пропустить паузу', 'Skip the pause')}</button>` : ''}`;
        return `<div class="ls-player-bar"><span style="width:${pct}%"></span></div>
            <p class="ls-player-status">${status}</p>
            <div class="gr-row ls-player-btns">${main}${extra}</div>`;
    }
    function paintPlayer(id) {
        const el = document.querySelector(`[data-ls-player="${id}"]`);
        if (!el) return;
        el.innerHTML = playerInner(id);
        el.classList.toggle('live', pst(id).state === 'run' || pst(id).state === 'pause');
    }

    // ---------- экран пробной части ----------
    function partHtml(api, p) {
        const { L, h, tx } = api;
        const s = setState('ls_p_' + p.id, [], false), done = s.done;
        let n = p.start - 1, right = 0, total = 0;
        const evs = [];
        const groups = p.groups.map(g => {
            const rows = g.items.map(it => {
                n++; total++;
                const key2 = String(n), v = s.a[key2];
                const kind = g.type === 'gap' ? 'gap' : 'choice';
                // карта — буквы A–H, сопоставление — буквы из списка (рамка над вопросами)
                const letters = g.type === 'map' ? MAP_LETTERS[g.map || 'park'].split('') : g.type === 'match' ? g.opts.map(o => o[0]) : null;
                const item = letters ? { a: letters.indexOf(it.a), opts: letters } : it;
                const ok = done && (g.type === 'gap' ? isRight(Object.assign({ limit: g.limit }, it), 'gap', v) : Number(v) === item.a);
                if (ok) right++;
                if (done && it.ev) evs.push({ ev: it.ev, n });
                const ctrl = kind === 'gap'
                    ? `<input class="rd-input${done ? (ok ? ' right' : ' wrong') : ''}" data-ls-gap="ls_p_${p.id}|${n}" value="${h(v || '')}" ${done ? 'disabled' : ''} autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${L('ответ', 'answer')}">`
                    : `<div class="rd-opts${g.type === 'choice' ? ' rd-opts-col' : ''}">${item.opts.map((o, k) => {
                        const cls = ['rd-opt', String(v) === String(k) ? 'sel' : '', done && k === item.a ? 'right' : '', done && String(v) === String(k) && k !== item.a ? 'wrong' : ''].filter(Boolean).join(' ');
                        return `<button class="${cls}" data-ls-pick="ls_p_${p.id}|${n}|${k}" ${done ? 'disabled' : ''}>${g.type === 'choice' ? `<b>${'ABC'[k]}</b> ${h(o)}` : h(o)}</button>`;
                    }).join('')}</div>`;
                const ans = g.type === 'gap' ? it.a[0] : g.type === 'map' ? it.a
                    : g.type === 'match' ? `${it.a}. ${(g.opts.find(o => o[0] === it.a) || [])[1]}` : `${'ABC'[it.a]}. ${it.opts[it.a]}`;
                const fb = done ? `<div class="rd-fb ${ok ? 'ok' : 'bad'}"><b>${ok ? '✅ ' + L('Верно', 'Correct') : `❌ ${L('Ответ', 'Answer')}: ${h(ans)}`}</b>
                    <p>${h(tx(it, 'why'))}</p>${it.ev ? `<p class="rd-ev-line">📍 «${h(it.ev)}»</p>` : ''}</div>` : '';
                return `<li class="rd-q"><span class="rd-n">${n}</span><div class="rd-q-body"><p>${h(it.q)}</p>${ctrl}${fb}</div></li>`;
            }).join('');
            return `<div class="rd-group${g.form ? ' ls-form' : ''}"><p class="rd-instr">${h(g.instr)}</p>${g.form ? `<p class="ls-form-title">${h(g.form)}</p>` : ''}${g.type === 'map' ? MAPS[g.map || 'park'] : ''}${g.type === 'match' ? `<div class="rd-box">${g.opts.map(([k, t]) => `<span><b>${h(k)}</b> ${h(t)}</span>`).join('')}</div>` : ''}<ol class="rd-qs">${rows}</ol></div>`;
        }).join('');
        // текст записи после проверки: место ответа подсвечено номером вопроса
        const script = done ? `<details class="tips-card ls-transcript" open><summary>${L('📄 Текст записи', '📄 Transcript')}</summary>${p.script.filter(Array.isArray).map(([sp, t]) => {
            let html = h(t);
            evs.forEach(({ ev, n: num }) => {
                const e = h(ev), i = html.indexOf(e);
                if (i >= 0) html = html.slice(0, i) + `<mark class="rd-ev" data-n="${num}">${e}</mark>` + html.slice(i + e.length);
            });
            return `<p class="${sp === 'n' ? 'ls-narr' : ''}"><b class="ls-who">${h(p.names[sp] || sp)}:</b> ${html}</p>`;
        }).join('')}</details>` : '';
        const score = done ? `<div class="rd-score ${right / total >= 0.7 ? 'ok' : ''}">${L('Результат', 'Score')}: <b>${right} / ${total}</b> · ${L('лучший', 'best')}: ${api.best('ls_p_' + p.id)}%</div>` : '';
        return `
            <div class="rd-pass-head">
                <button class="btn-secondary" data-ie-topic="">${L('← Все части', '← All parts')}</button>
                <span class="badge">${L('Тест', 'Test')} ${p.test} · Part ${p.part} · ~${p.time} ${L('мин', 'min')}</span>
            </div>
            <h3 class="rd-title">${h(p.title)}</h3>
            ${toolbar(api).replace(L('Как на экзамене: слушать один раз', 'Exam mode: listen only once'), L('Как на экзамене: без перемотки и пропуска пауз', 'Exam mode: no rewinding or skipping'))}
            <div class="tips-card ls-player${['run', 'pause'].includes(pst(p.id).state) ? ' live' : ''}" data-ls-player="${p.id}">${playerInner(p.id)}</div>
            <div class="rd-pass ls-set ls-part" data-ls-set="ls_p_${p.id}"><div class="rd-questions">${groups}${score}
                <div class="gr-row">${done
                    ? `<button class="btn-secondary" data-ls-reset="ls_p_${p.id}">${L('🔁 Пройти заново', '🔁 Try again')}</button>`
                    : `<button class="btn-primary" data-ls-check="ls_p_${p.id}">${L('Проверить ответы', 'Check answers')}</button>`}</div></div></div>
            ${script}`;
    }

    function practiceHtml(api) {
        const { L, h, tx } = api;
        const p = partById(api.view().topic);
        if (p) return partHtml(api, p);
        return `
            <p class="ie-lead">${L('Части экзамена целиком: сначала время прочитать вопросы, потом запись. Отвечай прямо во время прослушивания, а в конце проверь себя: разбор покажет, где в записи был ответ.',
                'Whole exam parts: first time to read the questions, then the recording. Answer while you listen, then check yourself: the review shows where each answer was in the recording.')}</p>
            ${[...new Set(PARTS.map(x => x.test))].map(test => `
            <h3 class="ie-h">📝 ${L('Тест', 'Test')} ${test}</h3>
            <div class="gr-topics">${PARTS.filter(x => x.test === test).map(x => {
                const b = api.best('ls_p_' + x.id), n = x.groups.reduce((s, g) => s + g.items.length, 0);
                return `<button class="gr-topic ie-set" data-ie-topic="${x.id}">
                    <span class="gr-topic-title">🎧 Part ${x.part}: ${h(x.title)}</span>
                    <span class="gr-topic-sub">${h(tx(x, 'about'))}</span>
                    <span class="gr-topic-meta">${n} ${L('вопросов', 'questions')} · ~${x.time} ${L('мин', 'min')}${b ? ` · ${L('лучший', 'best')} ${b}%` : ''}</span>
                    <span class="gr-bar"><span class="gr-fill" style="width:${b}%"></span></span></button>`;
            }).join('')}</div>`).join('')}
            <p class="ie-note">${L('Каждый тест — это полный Listening: четыре части, около 30 минут и 40 вопросов. Пройди части подряд, чтобы проверить выносливость.',
                'Each test is a full Listening paper: four parts, about 30 minutes and 40 questions. Do the parts in a row to test your stamina.')}</p>`;
    }

    // ---------- экраны ----------
    function guideHtml(api) {
        const { L, h, tx } = api;
        const g = GUIDE;
        return `
            <div class="ie-facts">${tx(g, 'facts').map(([i, t, x]) => `<div class="tips-card ie-fact"><span class="ie-fact-ico">${i}</span><b>${h(t)}</b><p>${h(x)}</p></div>`).join('')}</div>
            <h3 class="ie-h">${L('🎧 Четыре части', '🎧 The four parts')}</h3>
            <div class="rd-skills">${tx(g, 'parts').map(([n, t, x]) => `<div class="tips-card"><b><span class="rd-letter">${n}</span>${h(t)}</b><p>${h(x)}</p></div>`).join('')}</div>
            <h3 class="ie-h">${L('🛠 Что помогает', '🛠 What helps')}</h3>
            <div class="rd-skills">${tx(g, 'skills').map(([t, x]) => `<div class="tips-card"><b>${h(t)}</b><p>${h(x)}</p></div>`).join('')}</div>
            <h3 class="ie-h">${L('📊 Сколько нужно правильных ответов на балл', '📊 How many correct answers for each band')}</h3>
            <div class="ie-chart-scroll"><table class="rd-bands"><thead><tr><th>Band</th><th>${L('Верных ответов из 40', 'Correct answers out of 40')}</th></tr></thead>
                <tbody>${g.bands.map(([b, a]) => `<tr><th>${b}</th><td>${a}</td></tr>`).join('')}</tbody></table></div>
            <p class="ie-note">${L('Таблица примерная: точная шкала немного меняется от теста к тесту.', 'The table is approximate: the exact scale changes slightly from test to test.')}</p>
            <h3 class="ie-h">${L('⏱ Как работать по ходу записи', '⏱ How to work during the recording')}</h3>
            <ol class="tips-routine">${tx(g, 'timePlan').map(([m, t]) => `<li><span class="tips-min">${h(m)}</span><span class="tips-step">${h(t)}</span></li>`).join('')}</ol>
            <h3 class="ie-h">${L('✅ Правила на экзамене', '✅ Rules for the exam')}</h3>
            <ul class="ie-check">${tx(g, 'checklist').map(t => `<li>${h(t)}</li>`).join('')}</ul>
            <p class="ie-note">${L('Записи в приложении озвучены синтезированными голосами с британским, шотландским, ирландским, австралийским и другими акцентами. На экзамене говорят живые люди: речь естественнее, с паузами и «эм».',
                'The recordings in the app use synthesised voices with British, Scottish, Irish, Australian and other accents. In the exam you hear real people: more natural speech, with pauses and “erm”.')}</p>
            <div class="gr-row"><button class="btn-primary" data-ie-sub="drill">${L('Дальше: тренажёр на слух →', 'Next: listening drills →')}</button></div>`;
    }

    function typesHtml(api) {
        const { L, h, tx } = api;
        const t = TYPES.find(x => x.id === api.view().type) || TYPES[0];
        return `
            <p class="ie-lead">${L('В Listening 6 типов заданий. Выбери тип, прочитай, как его решать, и послушай короткий пример с ловушкой.',
                'Listening has 6 question types. Pick one, read how to tackle it and listen to a short example with a trap.')}</p>
            <div class="ie-chips ie-chips-sm">${TYPES.map(x => `<button class="tips-chip ie-chip${x.id === t.id ? ' active' : ''}" data-ie-type="${x.id}">${x.icon} ${h(x.title)}</button>`).join('')}</div>
            <div class="tips-card ie-type">
                <h3>${t.icon} ${h(t.title)}: ${h(tx(t, 'ru'))}</h3>
                <p class="ie-about">${h(tx(t, 'about'))}</p>
                <p class="rd-order">${L('Где встречается: часть', 'Where: part')} ${t.parts.replace('чаще', L('чаще', 'mostly'))}</p>
                <p class="ie-label">${L('Как выглядит инструкция', 'What the instruction looks like')}</p>
                <ul class="ie-recognize rd-instr-list">${t.recognize.map(r => `<li>${h(r)}</li>`).join('')}</ul>
                <p class="ie-label">${L('Как решать', 'How to do it')}</p>
                <ol class="ie-plan">${tx(t, 'steps').map(x => `<li>${h(x)}</li>`).join('')}</ol>
                <p class="ie-label">${L('Ловушки', 'Traps')}</p>
                <ul class="ie-tips rd-traps">${tx(t, 'traps').map(x => `<li>${h(x)}</li>`).join('')}</ul>
                <p class="ie-label">${L('🎧 Послушай и ответь', '🎧 Listen and answer')}</p>
                ${itemsHtml(api, 'tx_' + t.id, t.ex, null, {})}
            </div>`;
    }

    function drillHtml(api) {
        const { L, h, tx } = api;
        const d = DRILLS.find(x => x.id === api.view().topic);
        if (d) return `
            <div class="rd-pass-head">
                <button class="btn-secondary" data-ie-topic="">${L('← Все наборы', '← All sets')}</button>
                <span class="badge">${d.icon} ${h(tx(d, 'title'))}</span>
            </div>
            <p class="ie-note">${h(tx(d, 'about'))}</p>
            ${toolbar(api)}
            ${itemsHtml(api, 'ls_d_' + d.id, d.items, d, { fresh: true, scoreId: 'ls_d_' + d.id })}`;
        return `
            <p class="ie-lead">${L('Больше всего баллов в Listening теряют не из-за трудных слов, а на числах, буквах и поправках. Нажми ▶, послушай и ответь. После проверки увидишь текст записи.',
                'Most marks in Listening are lost not on hard words but on numbers, spelling and corrections. Press ▶, listen and answer. After checking, you see the transcript.')}</p>
            <div class="gr-topics">${DRILLS.map(x => {
                const b = api.best('ls_d_' + x.id);
                return `<button class="gr-topic ie-set" data-ie-topic="${x.id}">
                    <span class="gr-topic-title">${x.icon} ${h(tx(x, 'title'))}</span>
                    <span class="gr-topic-sub">${h(tx(x, 'about'))}</span>
                    <span class="gr-topic-meta">${x.items.length} ${L('заданий, по', 'items,')} ${SIZE} ${L('за раз', 'per set')}${b ? ` · ${L('лучший', 'best')} ${b}%` : ''}</span>
                    <span class="gr-bar"><span class="gr-fill" style="width:${b}%"></span></span></button>`;
            }).join('')}</div>`;
    }

    window.IELTS_SKILLS = window.IELTS_SKILLS || {};
    window.IELTS_SKILLS.ls = {
        id: 'ls', icon: '🎧', title: 'Listening',
        sub: '4 части экзамена, 6 типов заданий, тренажёр на слух: числа, буквы, поправки',
        en: { sub: 'The 4 parts, 6 question types, listening drills: numbers, spelling, corrections', countLabel: 'Listening tasks' },
        countLabel: 'Заданий на слух',
        count: () => DRILLS.reduce((s, d) => s + d.items.length, 0) + TYPES.reduce((s, t) => s + t.ex.length, 0) + PARTS.reduce((s, p) => s + p.groups.reduce((a, g) => a + g.items.length, 0), 0),
        ui: { subs: [['guide', '📋 О разделе'], ['types', '🧩 Типы заданий'], ['drill', '👂 Тренажёр на слух'], ['practice', '🎧 Пробные части']] },
        uiEn: { subs: [['guide', '📋 About the test'], ['types', '🧩 Question types'], ['drill', '👂 Listening drills'], ['practice', '🎧 Practice parts']] },
        render: {
            guide: a => { loadManifest(); return guideHtml(a); }, types: a => { loadManifest(); return typesHtml(a); },
            drill: a => { loadManifest(); return drillHtml(a); }, practice: a => { loadManifest(); return practiceHtml(a); }
        },
        progressIds: () => [...DRILLS.map(d => 'ls_d_' + d.id), ...PARTS.map(p => 'ls_p_' + p.id)],
        _data: { DRILLS, TYPES, PARTS }
    };

    // ---------- действия ----------
    const findSet = setId => {
        const d = DRILLS.find(x => 'ls_d_' + x.id === setId);
        if (d) return { items: d.items, set: d, scoreId: setId };
        const t = TYPES.find(x => 'tx_' + x.id === setId);
        return t ? { items: t.ex, set: null } : null;
    };
    const rerender = () => { stopPlaying(); window.IeltsUI.api.render(); };
    // проверка пробной части: ответы по номерам вопросов
    function checkPart(p, s) {
        let n = p.start - 1, right = 0, total = 0;
        p.groups.forEach(g => g.items.forEach(it => {
            n++; total++;
            const v = s.a[String(n)];
            if (g.type === 'gap' ? isRight(Object.assign({ limit: g.limit }, it), 'gap', v)
                : Number(v) === (g.type === 'map' ? 'ABCDEFGH'.indexOf(it.a) : g.type === 'match' ? g.opts.map(o => o[0]).indexOf(it.a) : it.a)) right++;
        }));
        return { right, total };
    }
    document.addEventListener('click', ev => {
        const b = ev.target.closest && ev.target.closest('[data-ls-play],[data-ls-pick],[data-ls-check],[data-ls-reset],[data-ls-new],[data-ls-part]');
        if (!b) return;
        const ds = b.dataset;
        if (ds.lsPart) {
            const [act, id] = ds.lsPart.split('|');
            const s = pst(id), p = partById(id);
            if (act === 'play') runPart(id);
            else if (act === 'pause') stopPart(id);
            else if (act === 'skip') { if (s.ctl.skip) s.ctl.skip(); }
            else if (act === 'back') {
                const wasRun = s.state === 'run';
                stopPart(id);
                let k = s.i - 1;
                while (k > 0 && !Array.isArray(p.script[k])) k--;
                s.i = Math.max(0, k); s.left = 0;
                if (wasRun) runPart(id); else paintPlayer(id);
            }
            return;
        }
        if (ds.lsCheck && ds.lsCheck.startsWith('ls_p_') || ds.lsReset && ds.lsReset.startsWith('ls_p_')) {
            const setId = ds.lsCheck || ds.lsReset, id = setId.slice(5), p = partById(id);
            stopPart(id);
            if (ds.lsCheck) {
                const s = st[setId];
                s.done = true;
                const { right, total } = checkPart(p, s);
                const pct = Math.round(right / total * 100);
                window.IeltsUI.api.recordScore(setId, pct);
                pst(id).state = 'done';
                if (window.Sound) Sound.play(pct >= 70 ? 'done' : 'hint');
                if (window.Daily) for (let i = 0; i < right; i++) Daily.add();
            } else {
                st[setId] = { ids: [], a: {}, done: false, played: {} };
                P[id] = null;
            }
            rerender();
            const first = ds.lsCheck && document.querySelector('.ls-part .rd-fb.bad');
            if (first) first.scrollIntoView({ block: 'center', behavior: 'smooth' });
            else window.scrollTo({ top: 0, behavior: 'smooth' });
            return;
        }
        if (ds.lsPlay) {
            const [setId, id] = ds.lsPlay.split('|');
            const f = findSet(setId), it = f && f.items.find(x => x.id === id);
            if (!it) return;
            const s = st[setId];
            playItem(it, b, () => {
                if (s && !s.done && once()) { s.played[id] = true; b.disabled = true; b.textContent = '✓'; }
            });
            return;
        }
        if (ds.lsPick) {
            const [setId, id, k] = ds.lsPick.split('|');
            const s = st[setId];
            if (!s || s.done) return;
            s.a[id] = k;
            b.parentElement.querySelectorAll('.rd-opt').forEach(x => x.classList.toggle('sel', x === b));
            return;
        }
        const setId = ds.lsCheck || ds.lsReset || ds.lsNew;
        const f = findSet(setId), s = st[setId];
        if (!f || !s) return;
        if (ds.lsCheck) {
            s.done = true;
            const list = s.ids.map(id => f.items.find(x => x.id === id));
            const right = list.filter(it => isRight(it, kindOf(it, f.set), s.a[it.id])).length;
            const pct = Math.round(right / list.length * 100);
            if (f.scoreId) window.IeltsUI.api.recordScore(f.scoreId, pct);
            if (window.Sound) Sound.play(pct >= 70 ? 'done' : 'hint');
            if (window.Daily) for (let i = 0; i < right; i++) Daily.add();
        } else {
            setState(setId, f.items, Boolean(ds.lsNew));
            if (ds.lsReset) st[setId] = { ids: s.ids, a: {}, done: false, played: {} };
        }
        const box = b.closest('.ls-set');
        const top = box ? box.getBoundingClientRect().top + window.scrollY - 90 : null;
        rerender();
        const first = ds.lsCheck && document.querySelector('.ls-set .rd-fb.bad');
        if (first) first.scrollIntoView({ block: 'center', behavior: 'smooth' });
        else if (top != null) window.scrollTo({ top, behavior: 'smooth' });
    });
    document.addEventListener('input', ev => {
        const t = ev.target;
        if (!t || !t.dataset) return;
        if (t.dataset.lsGap) {
            const [setId, id] = t.dataset.lsGap.split('|');
            if (st[setId]) st[setId].a[id] = t.value;
        }
    });
    document.addEventListener('change', ev => {
        const t = ev.target;
        if (!t || !t.dataset || !t.dataset.lsOpt) return;
        localStorage.setItem('vm_ls_' + t.dataset.lsOpt, t.checked ? '1' : '0');
        if (t.dataset.lsOpt === 'once') { rerender(); Object.keys(P).forEach(paintPlayer); }
    });
    // ушли с вкладки или из блока — остановить звук
    document.addEventListener('click', ev => {
        if (ev.target.closest && ev.target.closest('[data-ie-sub],[data-ie-home],[data-ie-topic],[data-ie-type],[data-ie-skill],.tab-btn,.nav-btn')) { stopPlaying(); stopAllParts(); }
    }, true);
})();
