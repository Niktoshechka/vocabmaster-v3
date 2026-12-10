// ielts_rd.js — вкладка «🎓 IELTS», блок Reading. Тексты оригинальные (не из материалов Cambridge / British Council / IDP).
// Блок рисует свои экраны сам (render.<sub>(api)), движок ielts.js даёт помощники (api) и тренажёр для наборов (units).
// Экраны: guide — о разделе; types — 11 типов заданий с мини-примером; tfng — True / False / Not Given;
//   practice — пробные тексты с вопросами разных типов и разбором (где ответ в тексте подсвечивается).
// Пассаж: { id, title, kind, time, paras: [[буква, текст]], groups: [{ type, instr, opts?, limit?, diagram?, items }] }
//   type: tfng | ynng | choice (items[].opts, a — буква) | match (group.opts [[ключ, текст]], a — ключ) | gap (a — [варианты], limit — слов);
//   items[].ev — цитата из текста (подсвечивается после проверки), why / en.why — объяснение.
// Результаты: пробные тексты — vm_ielts.s['rd_p_<id>'], наборы — как в остальных блоках.
(function () {
    'use strict';

    // ---------- 11 типов заданий ----------
    const TYPES = [
        {
            id: 'tfng', icon: '⚖️', title: 'True / False / Not Given', ru: 'Верно / Неверно / Нет в тексте', order: true,
            about: 'Даны утверждения. Нужно решить, совпадают ли они с фактами текста (TRUE), противоречат им (FALSE) или в тексте об этом ничего не сказано (NOT GIVEN). Самый частый и самый коварный тип — у него отдельная подвкладка.',
            en: { ru: 'Facts from the text', about: 'You get statements and decide whether they agree with the facts in the text (TRUE), contradict them (FALSE) or the text says nothing about them (NOT GIVEN). The most common and the trickiest type: it has its own tab.',
                steps: ['Underline the key words in the statement, especially names, numbers and qualifiers (all, only, most).', 'Find the place in the text: questions follow the order of the text.', 'Compare the meaning, not the words: the text uses synonyms.', 'Contradiction → FALSE. Agreement → TRUE. Topic mentioned but this detail missing → NOT GIVEN.'],
                traps: ['The same words do not make it TRUE: check the qualifiers.', 'Do not use your own knowledge: only the text counts.', 'FALSE needs a contradiction in the text, NOT GIVEN means there is no information.'] },
            recognize: ['Do the following statements agree with the information given in Reading Passage 1?', 'Write TRUE if the statement agrees with the information, FALSE if the statement contradicts the information, NOT GIVEN if there is no information on this'],
            steps: ['Подчеркни ключевые слова утверждения, особенно имена, числа и уточнения (all, only, most).', 'Найди это место в тексте: вопросы идут по порядку текста.', 'Сравни смысл, а не слова: в тексте синонимы.', 'Противоречит → FALSE. Совпадает → TRUE. Тема есть, а этой детали нет → NOT GIVEN.'],
            traps: ['Одинаковые слова ещё не значат TRUE: смотри на уточнения.', 'Не используй свои знания: важен только текст.', 'FALSE — в тексте есть противоречие, NOT GIVEN — информации нет совсем.'],
            ex: { id: 'ex_tfng', paras: [['', 'The Atacama Desert in Chile is often described as the driest non-polar place on Earth. Some weather stations there have never recorded any rain. Despite this, around one million people live in the region, most of them in coastal cities that obtain water from rivers and desalination plants.']],
                groups: [{ type: 'tfng', instr: 'Do the following statements agree with the information in the text?', items: [
                    { q: 'No rain has ever been recorded at certain weather stations in the Atacama.', a: 'T', ev: 'Some weather stations there have never recorded any rain', why: 'Some weather stations = certain weather stations, never recorded any rain = no rain has ever been recorded.', en: { why: 'Some weather stations = certain weather stations; never recorded any rain = no rain has ever been recorded.' } },
                    { q: 'Most people in the Atacama region live inland.', a: 'F', ev: 'most of them in coastal cities', why: 'В тексте: большинство живёт в прибрежных городах (coastal) — это противоположно inland (вдали от моря).', en: { why: 'The text says most live in coastal cities, the opposite of inland.' } },
                    { q: 'The population of the Atacama region is growing quickly.', a: 'NG', ev: 'around one million people live in the region', why: 'Население упомянуто (около миллиона), но растёт ли оно — не сказано. Тема есть, детали нет → NOT GIVEN.', en: { why: 'The population is mentioned, but nothing is said about growth: the topic is there, the detail is not.' } }
                ] }] }
        },
        {
            id: 'ynng', icon: '💭', title: 'Yes / No / Not Given', ru: 'Согласен ли автор', order: true,
            about: 'Похоже на True / False / Not Given, но проверяются не факты, а мнения и утверждения автора. Встречается в текстах-рассуждениях: статьях, рецензиях, эссе.',
            en: { ru: 'The writer’s views', about: 'Like True / False / Not Given, but you check the writer’s opinions and claims rather than facts. It appears with argumentative texts: articles, reviews, essays.',
                steps: ['Look for opinion words in the text: I believe, in my view, it seems, clearly, unfortunately.', 'Decide what the writer thinks, not what other people (critics, parents) think.', 'Agrees → YES, the opposite → NO, the writer gives no opinion on this → NOT GIVEN.'],
                traps: ['The opinion of “some people” or “critics” is not the writer’s opinion.', 'Watch for concessions: “Although X is true, I believe Y”: the writer agrees with X but argues Y.'] },
            recognize: ['Do the following statements agree with the claims of the writer in Reading Passage 3?', 'Write YES if the statement agrees with the views of the writer, NO if the statement contradicts the views of the writer, NOT GIVEN if it is impossible to say what the writer thinks about this'],
            steps: ['Ищи в тексте слова мнения: I believe, in my view, it seems, clearly, unfortunately.', 'Определи, что думает сам автор, а не другие люди (critics, parents).', 'Совпадает с мнением автора → YES, противоположно → NO, автор об этом не высказывается → NOT GIVEN.'],
            traps: ['Мнение «некоторых людей» или «критиков» — не мнение автора.', 'Следи за уступкой: «Although X is true, I believe Y» — автор признаёт X, но настаивает на Y.'],
            ex: { id: 'ex_ynng', paras: [['', 'Many parents believe that children should be kept busy with organised activities after school. I think this is a mistake. Children need time to be bored, because boredom forces them to invent their own games. That said, sports clubs can teach valuable teamwork, and I would not want to see them disappear.']],
                groups: [{ type: 'ynng', instr: 'Do the following statements agree with the views of the writer?', items: [
                    { q: 'Children benefit from having some unplanned free time.', a: 'T', ev: 'Children need time to be bored', why: 'Автор считает, что детям нужно время поскучать, чтобы придумывать игры: это и есть польза от свободного времени.', en: { why: 'The writer says children need time to be bored so they invent their own games: free time is useful.' } },
                    { q: 'Sports clubs for children should be closed down.', a: 'F', ev: 'I would not want to see them disappear', why: 'Автор не хочет, чтобы клубы исчезли — прямо противоположно.', en: { why: 'The writer would not want the clubs to disappear: the exact opposite.' } },
                    { q: 'Most parents spend too much money on after-school activities.', a: 'NG', ev: '', why: 'О деньгах в тексте ни слова. Мнение «многих родителей» о занятости — не про расходы.', en: { why: 'Money is not mentioned at all.' } }
                ] }] }
        },
        {
            id: 'headings', icon: '🏷', title: 'Matching headings', ru: 'Заголовки к абзацам', order: false,
            about: 'Дан список заголовков (их больше, чем абзацев). Нужно подобрать к каждому абзацу заголовок, который передаёт его главную мысль. Обычно это первые вопросы к тексту — их стоит делать первыми.',
            en: { ru: 'Headings for paragraphs', about: 'You get a list of headings (more than there are paragraphs) and choose the one that sums up the main idea of each paragraph. These usually come first, so do them first.',
                steps: ['Read the headings and underline the key idea of each.', 'Read the paragraph: the main idea is often in the first one or two sentences, but not always.', 'Ask yourself: what is the whole paragraph about, not just one sentence?', 'Cross out used headings and leave difficult paragraphs until the end.'],
                traps: ['A heading that repeats a word from the paragraph is often a trap: it matches a detail, not the main idea.', 'Each heading can be used only once, and some headings are not used at all.'] },
            recognize: ['Reading Passage 1 has six paragraphs, A–F. Choose the correct heading for each paragraph from the list of headings below.', 'List of Headings  i …  ii …  iii …'],
            steps: ['Прочитай заголовки и подчеркни в каждом главную мысль.', 'Прочитай абзац: главная мысль часто в первых одном-двух предложениях, но не всегда.', 'Спроси себя: о чём весь абзац, а не одно предложение?', 'Использованные заголовки вычёркивай, трудные абзацы оставляй на конец.'],
            traps: ['Заголовок, повторяющий слово из абзаца, часто ловушка: он про деталь, а не про главную мысль.', 'Каждый заголовок можно использовать один раз, и часть заголовков лишние.'],
            ex: { id: 'ex_headings', paras: [['A', 'For centuries, sailors navigated by the stars. On clear nights, the position of the Pole Star told them how far north they were, but the method was useless in cloudy weather and gave no information about how far east or west a ship had travelled.'],
                ['B', 'The problem was finally solved in the eighteenth century by John Harrison, a carpenter with no formal scientific training. He built a clock accurate enough to keep time on a moving ship. By comparing local noon with the time at their home port, sailors could at last calculate their east–west position.']],
                groups: [{ type: 'match', instr: 'Choose the correct heading for each paragraph.', opts: [['i', 'The limits of a traditional method'], ['ii', 'An unlikely inventor’s solution'], ['iii', 'The dangers of sailing at night'], ['iv', 'A government prize for scientists']],
                    items: [
                        { q: 'Paragraph A', a: 'i', ev: 'the method was useless in cloudy weather', why: 'Абзац о том, чего не умел старый способ (звёзды): не работал в облачность и не давал долготу. iii — ловушка: слово nights есть, но абзац не про опасности.', en: { why: 'The paragraph is about what the old star method could not do. iii is a trap: “nights” appears, but the paragraph is not about danger.' } },
                        { q: 'Paragraph B', a: 'ii', ev: 'a carpenter with no formal scientific training', why: 'Столяр без научного образования (unlikely inventor) решил задачу. Про премию (iv) в тексте ничего нет.', en: { why: 'A carpenter without scientific training (an unlikely inventor) solved the problem. Nothing is said about a prize (iv).' } }
                    ] }] }
        },
        {
            id: 'info', icon: '🔎', title: 'Matching information', ru: 'В каком абзаце…', order: false,
            about: 'Нужно найти абзац, в котором есть определённая информация: пример, причина, сравнение, описание. Вопросы не идут по порядку, а одну букву можно использовать несколько раз.',
            en: { ru: 'Which paragraph contains…', about: 'You find the paragraph that contains a particular piece of information: an example, a reason, a comparison, a description. Questions are not in text order, and a letter can be used more than once.',
                steps: ['Notice the type of information asked for: an example, a reason, a comparison, a mention.', 'Turn it into keywords and synonyms: a comparison between a forecast and a result → expected / predicted / than.', 'Scan the paragraphs one by one; do the other question types on this text first, by then you know it better.'],
                traps: ['You are looking for a detail, not the main idea: it can be one sentence in the middle of a paragraph.', '“NB You may use any letter more than once”: do not cross letters out.'] },
            recognize: ['Reading Passage 2 has seven paragraphs, A–G. Which paragraph contains the following information?', 'NB You may use any letter more than once.'],
            steps: ['Обрати внимание, что именно ищешь: пример, причину, сравнение, упоминание.', 'Переведи это в ключевые слова и синонимы: сравнение прогноза и результата → expected / predicted / than.', 'Просматривай абзацы по одному; удобно делать этот тип после остальных вопросов к тексту — к тому времени текст уже знаком.'],
            traps: ['Ищешь деталь, а не главную мысль: это может быть одно предложение в середине абзаца.', '«NB You may use any letter more than once» — буквы не вычёркивай.'],
            ex: { id: 'ex_info', paras: [['A', 'The new city library, which opened in March, was designed to use as little energy as possible. Its roof is covered with solar panels, and large north-facing windows provide natural light without overheating the reading rooms.'],
                ['B', 'Visitor numbers have exceeded expectations. In the first month, more than 40,000 people came through the doors — twice the figure the city council had predicted.'],
                ['C', 'Not everyone is pleased. Some residents complain that the building’s modern style does not fit the historic street, and local shop owners say that the library car park has taken spaces their customers used to rely on.']],
                groups: [{ type: 'match', instr: 'Which paragraph contains the following information?', opts: [['A', 'A'], ['B', 'B'], ['C', 'C']], letters: true, items: [
                    { q: 'a comparison between a forecast and an actual result', a: 'B', ev: 'twice the figure the city council had predicted', why: 'Прогноз (the figure… had predicted) и реальность (40 000) — в абзаце B.', en: { why: 'The prediction and the real figure (40,000) are in paragraph B.' } },
                    { q: 'a complaint about parking', a: 'C', ev: 'the library car park has taken spaces', why: 'Car park = parking: владельцы магазинов жалуются в абзаце C.', en: { why: 'Car park = parking: shop owners complain in paragraph C.' } },
                    { q: 'a reference to a source of electricity', a: 'A', ev: 'Its roof is covered with solar panels', why: 'Solar panels — источник электричества. Слова electricity в тексте нет: это перефраз.', en: { why: 'Solar panels are a source of electricity; the word itself is not in the text.' } }
                ] }] }
        },
        {
            id: 'features', icon: '👥', title: 'Matching features', ru: 'Кто что сказал', order: false,
            about: 'Дан список людей (учёных, компаний, стран, дат) и утверждения. Нужно связать каждое утверждение с тем, к кому оно относится. Чаще всего это мнения исследователей.',
            en: { ru: 'Who said what', about: 'You get a list of people (researchers, companies, countries, dates) and statements, and match each statement to the right one. Most often these are researchers’ opinions.',
                steps: ['Find every name in the text first and mark them: names are easy to scan for.', 'Read what each person says and compare it with the statements in meaning.', 'One person can match several statements, and some may match none.'],
                traps: ['Two researchers may talk about the same topic but say different things.', 'The statement is a paraphrase: the exact words rarely match.'] },
            recognize: ['Look at the following statements and the list of researchers below. Match each statement with the correct researcher, A, B or C.', 'NB You may use any letter more than once.'],
            steps: ['Сначала найди в тексте все имена и отметь их: имена легко искать глазами.', 'Прочитай, что говорит каждый, и сравни с утверждениями по смыслу.', 'Один человек может подходить к нескольким утверждениям, а к кому-то — ни одного.'],
            traps: ['Два учёных могут говорить на одну тему, но разное.', 'Утверждение — перефраз: дословно слова почти не совпадают.'],
            ex: { id: 'ex_features', paras: [['', 'Researchers disagree about why people enjoy sad music. Dr Elena Ruiz argues that sad songs allow listeners to experience strong emotion without any real-life risk. Professor Tom Becker, on the other hand, points to chemistry: he has found that sad music can trigger the release of prolactin, a hormone linked to comfort. Dr Amina Osei believes the explanation is social, since sad songs make listeners feel that others have shared their experiences.']],
                groups: [{ type: 'match', instr: 'Match each statement with the correct researcher.', opts: [['A', 'Elena Ruiz'], ['B', 'Tom Becker'], ['C', 'Amina Osei']], items: [
                    { q: 'Sad music helps people feel less alone.', a: 'C', ev: 'others have shared their experiences', why: 'Другие пережили то же самое → ты не один. Это Амина Осеи.', en: { why: 'Others have had the same experiences → you are not alone: Amina Osei.' } },
                    { q: 'Listening to sad music produces a physical reaction.', a: 'B', ev: 'trigger the release of prolactin', why: 'Выброс гормона — физическая реакция организма: Том Беккер.', en: { why: 'A hormone being released is a physical reaction: Tom Becker.' } },
                    { q: 'Sad songs let people feel emotion safely.', a: 'A', ev: 'without any real-life risk', why: 'Without any real-life risk = safely: Елена Руис.', en: { why: 'Without any real-life risk = safely: Elena Ruiz.' } }
                ] }] }
        },
        {
            id: 'endings', icon: '🧩', title: 'Matching sentence endings', ru: 'Закончи предложение', order: true,
            about: 'Даны начала предложений и список концовок (концовок больше). Нужно собрать предложения так, чтобы они совпадали со смыслом текста.',
            en: { ru: 'Complete the sentence', about: 'You get sentence beginnings and a longer list of endings, and join them so that the sentences agree with the text.',
                steps: ['Read the beginning and find the place in the text: beginnings follow the order of the text.', 'Predict the ending in your own words before you look at the list.', 'Check grammar too: the ending must continue the sentence correctly.'],
                traps: ['Several endings can be true facts from the text, but only one continues this sentence.', 'An ending that would make sense in general may not be in the text.'] },
            recognize: ['Complete each sentence with the correct ending, A–F, below.'],
            steps: ['Прочитай начало и найди место в тексте: начала идут по порядку текста.', 'Предскажи концовку своими словами, прежде чем смотреть список.', 'Проверь и грамматику: концовка должна правильно продолжать предложение.'],
            traps: ['Несколько концовок могут быть верными фактами из текста, но продолжает это предложение только одна.', 'Концовка, которая звучит логично «вообще», может отсутствовать в тексте.'],
            ex: { id: 'ex_endings', paras: [['', 'Glass frogs, found in the rainforests of Central and South America, have almost transparent skin on their underside. Scientists recently discovered that when the frogs sleep, they hide most of their red blood cells in their liver, which makes their bodies even more transparent and helps them avoid predators. When the frogs wake up, the blood returns to circulation.']],
                groups: [{ type: 'match', instr: 'Complete each sentence with the correct ending.', opts: [['A', 'their skin changes colour.'], ['B', 'most of their red blood cells are stored in one organ.'], ['C', 'they move into the shade.'], ['D', 'their blood flows around the body again.'], ['E', 'predators are less active.']], items: [
                    { q: 'Glass frogs become more transparent while sleeping because…', a: 'B', ev: 'they hide most of their red blood cells in their liver', why: 'Печень (liver) = один орган (one organ). Про цвет кожи и тень в тексте нет.', en: { why: 'The liver = one organ. Skin colour and shade are not mentioned.' } },
                    { q: 'When the frogs wake up,…', a: 'D', ev: 'the blood returns to circulation', why: 'Returns to circulation = снова течёт по телу. E — ловушка: хищники в тексте есть, но не в этом месте.', en: { why: 'Returns to circulation = flows around the body again. E is a trap: predators are mentioned, but not here.' } }
                ] }] }
        },
        {
            id: 'choice', icon: '🔘', title: 'Multiple choice', ru: 'Выбор ответа', order: true,
            about: 'Вопрос или начало предложения и 3–4 варианта (иногда нужно выбрать два-три верных). Неверные варианты часто содержат слова из текста, но искажают смысл.',
            en: { ru: 'Choose the answer', about: 'A question or a sentence beginning with 3–4 options (sometimes you choose two or three). Wrong options often contain words from the text but change its meaning.',
                steps: ['Read the question (not the options yet) and find the place in the text.', 'Understand what the text says there, then read the options.', 'Rule out the options: “not mentioned”, “true but answers a different question”, “opposite”.'],
                traps: ['An option can be true in real life but not stated in the text.', 'An option that repeats many words from the text is often wrong.'] },
            recognize: ['Choose the correct letter, A, B, C or D.', 'Which TWO of the following statements are true? Choose TWO letters, A–E.'],
            steps: ['Прочитай вопрос (пока без вариантов) и найди место в тексте.', 'Пойми, что там сказано, и только потом читай варианты.', 'Отсеивай варианты: «в тексте нет», «верно, но отвечает на другой вопрос», «наоборот».'],
            traps: ['Вариант может быть правдой в жизни, но не в тексте.', 'Вариант, повторяющий много слов из текста, часто неверный.'],
            ex: { id: 'ex_choice', paras: [['', 'When the Eiffel Tower was completed in 1889, it was intended to stand for only twenty years. Many leading artists had signed a petition against it, calling it useless and monstrous. The tower survived mainly because it proved valuable as a radio transmission station, a use its designers had never planned.']],
                groups: [{ type: 'choice', instr: 'Choose the correct letter, A, B, C or D.', items: [
                    { q: 'Why was the Eiffel Tower not taken down?', opts: ['Artists changed their opinion of it.', 'It became popular with tourists.', 'It was useful for sending radio signals.', 'Its designers protested against its removal.'], a: 'C', ev: 'it proved valuable as a radio transmission station', why: 'Radio transmission station = sending radio signals. B правда в жизни, но в тексте этого нет.', en: { why: 'A radio transmission station = sending radio signals. B is true in real life but not in the text.' } },
                    { q: 'What did the artists’ petition claim?', opts: ['The tower was too expensive.', 'The tower had no purpose.', 'The tower would fall down.', 'The tower was too short.'], a: 'B', ev: 'calling it useless and monstrous', why: 'Useless = had no purpose.', en: { why: 'Useless = had no purpose.' } }
                ] }] }
        },
        {
            id: 'sentence', icon: '✏️', title: 'Sentence completion', ru: 'Дополни предложение', order: true,
            about: 'Нужно дописать предложение словами из текста. Главное — лимит слов: «ONE WORD ONLY» или «NO MORE THAN TWO WORDS». Слово нужно взять из текста без изменения формы.',
            en: { ru: 'Complete the sentence', about: 'You complete a sentence with words from the text. The word limit is everything: “ONE WORD ONLY” or “NO MORE THAN TWO WORDS”. Copy the words from the text without changing their form.',
                steps: ['Read the instruction: how many words, and whether a number is allowed.', 'Predict what kind of word is missing: noun, number, adjective? Singular or plural?', 'Find the place in the text and copy the word exactly, with correct spelling.', 'Read the finished sentence: is it grammatical?'],
                traps: ['Over the word limit = wrong, even if the meaning is right.', 'A word that is spelt wrongly or in a different form (crop instead of crops) is wrong.'] },
            recognize: ['Complete the sentences below. Choose ONE WORD ONLY from the passage for each answer.', 'Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the passage for each answer.'],
            steps: ['Прочитай инструкцию: сколько слов, можно ли число.', 'Предскажи, какое слово пропущено: существительное, число, прилагательное? Единственное или множественное число?', 'Найди место в тексте и перепиши слово точно, без ошибок.', 'Перечитай готовое предложение: оно грамматически верное?'],
            traps: ['Больше слов, чем разрешено, — ответ неверный, даже если смысл правильный.', 'Слово с ошибкой или в другой форме (crop вместо crops) — неверно.'],
            ex: { id: 'ex_sentence', paras: [['', 'Octopuses have three hearts. Two of them pump blood through the gills, while the third sends it around the rest of the body. Their blood is blue because it contains a copper-based protein rather than the iron-based one found in humans.']],
                groups: [{ type: 'gap', limit: 1, instr: 'Complete the sentences. Choose ONE WORD ONLY from the text for each answer.', items: [
                    { q: 'Blood is pushed through an octopus’s gills by two of its ______.', a: ['hearts'], ev: 'Two of them pump blood through the gills', why: 'Two of them = two of its hearts. Множественное число: hearts.', en: { why: 'Two of them = two of its hearts. It must be plural: hearts.' } },
                    { q: 'Octopus blood contains a protein based on ______.', a: ['copper'], ev: 'a copper-based protein', why: 'Copper-based protein = a protein based on copper. Iron — у людей.', en: { why: 'A copper-based protein = based on copper. Iron is in humans.' } }
                ] }] }
        },
        {
            id: 'summary', icon: '📝', title: 'Summary, notes, table, flow-chart', ru: 'Пересказ, конспект, таблица, схема', order: true,
            about: 'Краткий пересказ части текста (или таблица, схема, заметки) с пропусками. Слова берутся из текста или из списка-рамки (A–H). Пересказ обычно охватывает один-два абзаца.',
            en: { ru: 'Summary, notes, table, flow-chart', about: 'A short summary of part of the text (or a table, flow-chart or notes) with gaps. Words come from the text or from a box of options (A–H). The summary usually covers one or two paragraphs.',
                steps: ['Read the title and the whole summary: which part of the text is it about?', 'For each gap, predict the part of speech and the meaning.', 'With a box: the words in the box are synonyms of the text, not copies. Without a box: copy words from the text.'],
                traps: ['With a box, two words may suit the grammar, but only one suits the meaning of the text.', 'The order of the summary usually follows the text, but not always exactly.'] },
            recognize: ['Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.', 'Complete the summary using the list of words, A–H, below.', 'Complete the table / notes / flow-chart below.'],
            steps: ['Прочитай заголовок и весь пересказ: о какой части текста он?', 'Для каждого пропуска предскажи часть речи и смысл.', 'Если есть рамка со словами — в ней синонимы текста, а не копии. Если рамки нет — переписывай слова из текста.'],
            traps: ['В рамке два слова могут подходить по грамматике, но по смыслу текста — только одно.', 'Порядок пересказа обычно совпадает с текстом, но не всегда точно.'],
            ex: { id: 'ex_summary', paras: [['', 'Tea was first brought to Europe by Dutch traders in the early seventeenth century. At first it was an expensive luxury, sold mainly by pharmacists as a medicine. Only when taxes were reduced in Britain in 1784 did it become an everyday drink for ordinary families.']],
                groups: [{ type: 'gap', limit: 1, instr: 'Complete the summary. Choose ONE WORD ONLY from the text for each answer.', summary: 'Tea in Europe', items: [
                    { q: 'Tea was introduced to Europe by Dutch ______.', a: ['traders'], ev: 'Dutch traders', why: 'Brought to Europe by Dutch traders.', en: { why: 'Brought to Europe by Dutch traders.' } },
                    { q: 'In the beginning, pharmacists sold it as a ______.', a: ['medicine'], ev: 'sold mainly by pharmacists as a medicine', why: 'Sold… as a medicine.', en: { why: 'Sold… as a medicine.' } },
                    { q: 'It became affordable for ordinary families after a cut in ______.', a: ['taxes'], ev: 'taxes were reduced', why: 'Taxes were reduced = a cut in taxes. Нужна форма как в тексте: taxes.', en: { why: 'Taxes were reduced = a cut in taxes. Keep the form used in the text: taxes.' } }
                ] }] }
        },
        {
            id: 'diagram', icon: '🗺', title: 'Diagram label completion', ru: 'Подписи к схеме', order: false,
            about: 'Дана схема устройства, процесса или здания — нужно подписать части словами из текста. Обычно схема описана в одном-двух абзацах.',
            en: { ru: 'Label the diagram', about: 'You label parts of a diagram of a device, process or building with words from the text. The diagram is usually described in one or two paragraphs.',
                steps: ['Look at the diagram: what is shown, what is already labelled?', 'Find the paragraph that describes it: look for words of position (top, below, next to, finally).', 'Follow the description step by step and copy the words exactly.'],
                traps: ['Labels in the diagram do not always follow the order of the text.', 'Mind the word limit: “crushed charcoal” is two words.'] },
            recognize: ['Label the diagram below. Choose NO MORE THAN TWO WORDS from the passage for each answer.'],
            steps: ['Посмотри на схему: что изображено, что уже подписано?', 'Найди абзац с описанием: ищи слова положения (top, below, next to, finally).', 'Иди по описанию шаг за шагом и переписывай слова точно.'],
            traps: ['Подписи на схеме не всегда идут по порядку текста.', 'Следи за лимитом: «crushed charcoal» — это два слова.'],
            ex: { id: 'ex_diagram', paras: [['', 'A simple water filter can be made from a plastic bottle. Dirty water is poured onto a layer of cotton cloth at the top, which removes leaves and insects. The water then passes through fine sand, followed by a layer of crushed charcoal, which reduces unpleasant smells. Finally, a layer of gravel at the bottom stops the sand from escaping.']],
                groups: [{ type: 'gap', limit: 2, instr: 'Label the diagram. Choose NO MORE THAN TWO WORDS from the text for each answer.',
                    diagram: { title: 'A bottle water filter', rows: [{ gap: 0, note: 'removes leaves and insects' }, { text: 'fine sand' }, { gap: 1, note: 'reduces smells' }, { text: 'gravel' }] },
                    items: [
                        { q: 'Top layer', a: ['cotton cloth', 'cloth'], ev: 'a layer of cotton cloth at the top', why: 'At the top — cotton cloth (два слова, укладываемся в лимит).', en: { why: 'At the top: cotton cloth (two words, within the limit).' } },
                        { q: 'Layer under the sand', a: ['crushed charcoal', 'charcoal'], ev: 'followed by a layer of crushed charcoal', why: 'После песка (followed by) — crushed charcoal.', en: { why: 'After the sand (followed by): crushed charcoal.' } }
                    ] }] }
        },
        {
            id: 'short', icon: '❓', title: 'Short-answer questions', ru: 'Короткий ответ', order: true,
            about: 'Вопросы с «What / Which / When / Where / How many», на которые нужно ответить словами из текста в пределах лимита. Похоже на дополнение предложений, только в форме вопроса.',
            en: { ru: 'Short answers', about: 'What / Which / When / Where / How many questions that you answer with words from the text within a word limit. Like sentence completion, but in question form.',
                steps: ['Notice the question word: When → a date, How many → a number, Where → a place.', 'Find the place in the text: questions follow its order.', 'Write only the answer, not a whole sentence, and stay within the limit.'],
                traps: ['A full sentence instead of a short answer goes over the limit.', 'The question may ask about one of two similar details: read it carefully.'] },
            recognize: ['Answer the questions below. Choose NO MORE THAN THREE WORDS AND/OR A NUMBER from the passage for each answer.'],
            steps: ['Обрати внимание на вопросительное слово: When → дата, How many → число, Where → место.', 'Найди место в тексте: вопросы идут по порядку.', 'Пиши только ответ, не целое предложение, и укладывайся в лимит.'],
            traps: ['Полное предложение вместо краткого ответа — превышение лимита.', 'Вопрос может спрашивать про одну из двух похожих деталей: читай внимательно.'],
            ex: { id: 'ex_short', paras: [['', 'The Great Wall of China is not a single wall but a series of walls built by different dynasties over about two thousand years. Most of the sections visible today were constructed during the Ming dynasty, which ruled from 1368 to 1644. Contrary to popular belief, the wall cannot be seen with the naked eye from the Moon.']],
                groups: [{ type: 'gap', limit: 2, instr: 'Answer the questions. Choose NO MORE THAN TWO WORDS AND/OR A NUMBER from the text for each answer.', items: [
                    { q: 'Which dynasty built most of the wall that can be seen today?', a: ['ming', 'ming dynasty', 'the ming'], ev: 'during the Ming dynasty', why: 'Most of the sections visible today… Ming dynasty.', en: { why: 'Most of the sections visible today… the Ming dynasty.' } },
                    { q: 'From where do many people wrongly believe the wall is visible?', a: ['the moon', 'moon'], ev: 'from the Moon', why: 'Contrary to popular belief = многие ошибочно считают. Ответ: the Moon.', en: { why: 'Contrary to popular belief = many people wrongly believe. Answer: the Moon.' } }
                ] }] }
        }
    ];

    // ---------- True / False / Not Given и Yes / No / Not Given: набор для тренировки ----------
    // p — отрывок текста, s — утверждение, a — T / F / NG, v — проверяется мнение автора (Yes / No)
    const TF = [
        { p: 'The museum is open every day except Monday.', s: 'Visitors can go to the museum on Sundays.', a: 'T', why: 'Открыт каждый день, кроме понедельника, значит и в воскресенье.', en: { why: 'Open every day except Monday, so on Sundays too.' } },
        { p: 'The bridge was completed in 1932, two years later than planned.', s: 'The bridge was finished on schedule.', a: 'F', why: 'Two years later than planned = с опозданием, а не по графику.', en: { why: 'Two years later than planned = late, not on schedule.' } },
        { p: 'The bridge was completed in 1932, two years later than planned.', s: 'The bridge cost more than expected.', a: 'NG', why: 'Про задержку сказано, про стоимость — нет. Задержка не обязательно значит перерасход.', en: { why: 'The delay is mentioned, the cost is not. A delay does not necessarily mean extra cost.' } },
        { p: 'Only a few species of bamboo can grow as much as 90 cm in a day; most grow far more slowly.', s: 'Most bamboo species grow 90 cm a day.', a: 'F', why: 'Only a few species… most grow far more slowly — прямо противоположно most.', en: { why: 'Only a few species can; most grow far more slowly: the opposite.' } },
        { p: 'The survey found that people who cycle to work take fewer sick days than those who drive.', s: 'Cycling to work makes people healthier.', a: 'NG', why: 'Текст сообщает о связи (меньше больничных), но не говорит, что велосипед — причина. «Связано» ≠ «вызывает».', en: { why: 'The text reports a link (fewer sick days) but does not say cycling is the cause. Linked ≠ causes.' } },
        { p: 'Although the drug was effective in mice, it has not yet been tested on humans.', s: 'The drug has been shown to work in people.', a: 'F', why: 'Not yet been tested on humans — значит, на людях эффект не доказан.', en: { why: 'Not yet tested on humans, so it has not been shown to work in people.' } },
        { p: 'The company, founded in Oslo, moved its headquarters to Berlin in 2015.', s: 'The company was originally based in Norway.', a: 'T', why: 'Founded in Oslo = originally based in Norway (Осло — столица Норвегии).', en: { why: 'Founded in Oslo = originally based in Norway.' } },
        { p: 'The company, founded in Oslo, moved its headquarters to Berlin in 2015.', s: 'The company moved to Berlin to reduce its costs.', a: 'NG', why: 'Факт переезда есть, причины нет.', en: { why: 'The move is stated, the reason is not.' } },
        { p: 'Rainfall in the region has decreased steadily over the last thirty years.', s: 'The region receives less rain now than it did three decades ago.', a: 'T', why: 'Decreased over thirty years = less rain than three decades ago.', en: { why: 'Decreased over thirty years = less rain than three decades ago.' } },
        { p: 'The author wrote her first novel at the age of 45, after a long career as a nurse.', s: 'The author began writing fiction when she was young.', a: 'F', why: 'Первый роман в 45 лет, после долгой карьеры — не в молодости.', en: { why: 'Her first novel came at 45, after a long career: not when she was young.' } },
        { p: 'Tickets may be bought online or at the station; there is no discount for online purchases.', s: 'Tickets are cheaper when bought online.', a: 'F', why: 'No discount for online purchases — онлайн не дешевле.', en: { why: 'No discount for online purchases: not cheaper online.' } },
        { p: 'The lake freezes in most winters, although in mild years the ice may not form at all.', s: 'The lake freezes every winter.', a: 'F', why: 'Most winters ≠ every winter: в мягкие годы лёд не образуется.', en: { why: 'Most winters ≠ every winter: in mild years there is no ice.' } },
        { p: 'The festival attracts around 20,000 visitors a year, many of them from abroad.', s: 'Most visitors to the festival come from other countries.', a: 'NG', why: 'Many ≠ most. «Многие» может быть и меньшинством, точной доли текст не даёт.', en: { why: 'Many ≠ most. The text does not give the exact share.' } },
        { p: 'The new law requires all restaurants to display calorie information on their menus.', s: 'Restaurants must show how many calories their dishes contain.', a: 'T', why: 'Requires = must, display calorie information = show how many calories.', en: { why: 'Requires = must; display calorie information = show how many calories.' } },
        { p: 'The new law requires all restaurants to display calorie information on their menus.', s: 'The law has led to healthier eating.', a: 'NG', why: 'О результате закона ничего не сказано.', en: { why: 'Nothing is said about the result of the law.' } },
        { p: 'Penguins are found almost exclusively in the Southern Hemisphere; only the Galápagos penguin lives north of the equator.', s: 'No penguins live in the Northern Hemisphere.', a: 'F', why: 'Almost exclusively… only the Galápagos penguin lives north — значит, один вид всё же живёт к северу.', en: { why: 'Almost exclusively… only the Galápagos penguin lives north: so one species does.' } },
        { p: 'The painting was once attributed to Rembrandt, but experts now believe it was produced by one of his students.', s: 'Experts now think Rembrandt did not paint the picture.', a: 'T', why: 'Now believe it was produced by one of his students = не сам Рембрандт.', en: { why: 'Now believe one of his students produced it = not Rembrandt himself.' } },
        { p: 'Early telephones were rented, not sold, to customers.', s: 'At first, customers could not buy their own telephones.', a: 'T', why: 'Rented, not sold — купить было нельзя, только арендовать.', en: { why: 'Rented, not sold: customers could only rent them.' } },
        { p: 'She was the first woman to win the prize in physics.', s: 'No woman had won the physics prize before her.', a: 'T', why: 'The first woman = до неё ни одна женщина.', en: { why: 'The first woman = no woman before her.' } },
        { p: 'She was the first woman to win the prize in physics.', s: 'She later won the prize a second time.', a: 'NG', why: 'О второй премии ничего не сказано.', en: { why: 'Nothing is said about a second prize.' } },
        // мнение автора: Yes / No / Not Given
        { v: 1, p: 'In my opinion, the benefits of working from home have been greatly exaggerated.', s: 'The writer believes the advantages of remote work are smaller than people claim.', a: 'T', why: 'Greatly exaggerated = преувеличены, то есть на деле меньше, чем говорят.', en: { why: 'Greatly exaggerated = smaller in reality than people claim.' } },
        { v: 1, p: 'It seems to me that schools should teach practical skills such as cooking and budgeting.', s: 'The writer thinks schools should focus only on academic subjects.', a: 'F', why: 'Автор хочет добавить практические навыки — противоположно «только академические».', en: { why: 'The writer wants practical skills added: the opposite of “only academic subjects”.' } },
        { v: 1, p: 'It seems to me that schools should teach practical skills such as cooking and budgeting.', s: 'The writer believes teachers are poorly paid.', a: 'NG', why: 'О зарплатах учителей автор не высказывается.', en: { why: 'The writer says nothing about teachers’ pay.' } },
        { v: 1, p: 'Few would deny that the internet has changed how we read, but I am not convinced it has made us worse readers.', s: 'The writer is certain that the internet has damaged reading skills.', a: 'F', why: 'I am not convinced it has made us worse readers — автор как раз не уверен в вреде.', en: { why: 'I am not convinced it has made us worse readers: the writer does not believe in the damage.' } },
        { v: 1, p: 'Few would deny that the internet has changed how we read, but I am not convinced it has made us worse readers.', s: 'The writer accepts that the internet has affected reading habits.', a: 'T', why: 'Few would deny = с этим почти все согласны, включая автора: интернет изменил чтение.', en: { why: 'Few would deny = almost everyone, the writer included, agrees that reading has changed.' } },
        { v: 1, p: 'Tourism brings money to remote villages; whether it also brings happiness is, I suspect, another matter.', s: 'The writer doubts that tourism always makes local people happier.', a: 'T', why: 'Whether it also brings happiness is another matter = автор сомневается.', en: { why: '“Whether it also brings happiness is another matter” = the writer has doubts.' } },
        { v: 1, p: 'Electric cars are not a complete solution, yet it would be foolish to dismiss them.', s: 'The writer thinks electric cars should be ignored.', a: 'F', why: 'Foolish to dismiss them = глупо их отвергать, то есть игнорировать не стоит.', en: { why: 'Foolish to dismiss them = they should not be ignored.' } },
        { v: 1, p: 'Electric cars are not a complete solution, yet it would be foolish to dismiss them.', s: 'The writer believes electric cars will soon be cheaper than petrol cars.', a: 'NG', why: 'О цене автор не говорит.', en: { why: 'The writer says nothing about price.' } },
        { v: 1, p: 'Critics call the new stadium a waste of money; I would argue that it has given the town a new sense of pride.', s: 'The writer agrees with the critics of the stadium.', a: 'F', why: 'Критики против, а автор (I would argue) видит пользу — не согласен с ними.', en: { why: 'The critics are against it, the writer (I would argue) sees a benefit and disagrees with them.' } },
        { v: 1, p: 'Learning a language as an adult is undoubtedly harder, but far from impossible.', s: 'The writer believes adults can successfully learn a new language.', a: 'T', why: 'Far from impossible = вполне возможно.', en: { why: 'Far from impossible = quite possible.' } }
    ];

    // ---------- пробные тексты ----------
    const PASSAGES = [
        {
            id: 'bees', title: 'Bees in the City', kind: 'Academic', time: 20,
            about: 'Научно-популярная статья. Задания: True / False / Not Given, в каком абзаце, дополни предложение.',
            en: { about: 'A popular-science article. Tasks: True / False / Not Given, which paragraph, sentence completion.' },
            paras: [
                ['A', 'Twenty years ago, keeping bees in a city centre would have struck most people as an odd idea. Today, hives can be found on the roofs of hotels, offices and even railway stations in cities such as London, Paris and Toronto. In London alone, the number of registered hives more than doubled between 2008 and 2013, although official figures probably underestimate the true total, since registration is voluntary.'],
                ['B', 'Several factors explain this growth. Media coverage of falling bee populations in the countryside encouraged many city dwellers to take up the hobby as a way of helping. Companies, meanwhile, discovered that a rooftop hive made an attractive story for their annual environmental reports, and some now offer jars of ‘office honey’ to clients as gifts.'],
                ['C', 'City bees often do surprisingly well. Urban gardens, parks and roadside trees provide a wide variety of flowers over a long season, while farmland may be dominated by a single crop that blooms for only a few weeks. Cities are also a few degrees warmer than the surrounding countryside, which allows bees to forage earlier in spring. In addition, many crops in rural areas are treated with pesticides that can weaken colonies.'],
                ['D', 'However, some scientists now warn that the enthusiasm may have gone too far. A study of central London published in 2019 found that the number of hives had risen faster than the supply of flowers. Where hives are too close together, honeybees compete for the same nectar not only with each other but also with wild bees, such as bumblebees and solitary bees, which are far more important for pollinating many wild plants.'],
                ['E', 'Disease is a further concern. When colonies are densely packed, infections can pass easily from one hive to another. Inexperienced keepers may not recognise the early signs of illness, and a single neglected hive can become a source of infection for an entire neighbourhood.'],
                ['F', 'For these reasons, conservation groups increasingly argue that people who want to help bees should plant flowers rather than install hives. A window box of lavender or a patch of unmown grass, they point out, benefits all pollinators, not just the one species that produces honey. Some cities have begun to create ‘bee corridors’ — chains of planted roofs, parks and gardens that allow insects to travel safely across built-up areas.']
            ],
            groups: [
                { type: 'tfng', instr: 'Questions 1–4. Do the following statements agree with the information given in the passage? Write TRUE, FALSE or NOT GIVEN.', items: [
                    { q: 'Beekeepers in London are required by law to register their hives.', a: 'F', ev: 'registration is voluntary', why: 'Voluntary = добровольно, то есть не обязательно по закону. Противоречие → FALSE.', en: { why: 'Voluntary = not required by law. A contradiction → FALSE.' } },
                    { q: 'Some businesses give honey from their own hives to customers.', a: 'T', ev: 'some now offer jars of ‘office honey’ to clients as gifts', why: 'Companies = businesses, clients = customers, office honey = мёд с собственных ульев.', en: { why: 'Companies = businesses, clients = customers, office honey = honey from their own hives.' } },
                    { q: 'Honey produced in cities tastes better than honey from the countryside.', a: 'NG', ev: '', why: 'О вкусе мёда в тексте ничего нет. Тема мёда есть, этой детали нет → NOT GIVEN.', en: { why: 'Nothing is said about taste. The topic is there, the detail is not → NOT GIVEN.' } },
                    { q: 'In cities, bees can start collecting food earlier in the year than in rural areas.', a: 'T', ev: 'allows bees to forage earlier in spring', why: 'Forage = искать корм (collect food), earlier in spring = earlier in the year; города теплее окрестностей.', en: { why: 'Forage = collect food; earlier in spring = earlier in the year; cities are warmer than the countryside.' } }
                ] },
                { type: 'match', letters: true, instr: 'Questions 5–7. Which paragraph, A–F, contains the following information? NB You may use any letter more than once.', opts: [['A', 'A'], ['B', 'B'], ['C', 'C'], ['D', 'D'], ['E', 'E'], ['F', 'F']], items: [
                    { q: 'a suggestion for a more effective way to support bees', a: 'F', ev: 'should plant flowers rather than install hives', why: 'Сажать цветы вместо ульев — совет, как помогать пчёлам лучше.', en: { why: 'Planting flowers instead of installing hives is the suggested better way.' } },
                    { q: 'a reason why the official number of hives may be inaccurate', a: 'A', ev: 'official figures probably underestimate the true total', why: 'Underestimate the true total = цифры неточные; since registration is voluntary — причина.', en: { why: 'Underestimate the true total = inaccurate; since registration is voluntary = the reason.' } },
                    { q: 'an explanation of how illness can spread between colonies', a: 'E', ev: 'infections can pass easily from one hive to another', why: 'Illness = infections, spread between colonies = pass from one hive to another.', en: { why: 'Illness = infections; spread between colonies = pass from one hive to another.' } }
                ] },
                { type: 'gap', limit: 2, instr: 'Questions 8–10. Complete the sentences below. Choose NO MORE THAN TWO WORDS from the passage for each answer.', items: [
                    { q: 'On farmland, a field of a single ______ may flower for only a short time.', a: ['crop'], ev: 'a single crop that blooms for only a few weeks', why: 'A single crop that blooms for only a few weeks. Единственное число: crop.', en: { why: 'A single crop that blooms for only a few weeks. Singular: crop.' } },
                    { q: 'Honeybees compete for nectar with wild species such as bumblebees and ______.', a: ['solitary bees'], ev: 'such as bumblebees and solitary bees', why: 'Wild bees, such as bumblebees and solitary bees — два слова, в лимите.', en: { why: 'Wild bees, such as bumblebees and solitary bees: two words, within the limit.' } },
                    { q: 'Some cities are creating ‘bee ______’ so that insects can move safely through urban areas.', a: ['corridors'], ev: 'create ‘bee corridors’', why: 'Bee corridors — цепочки крыш, парков и садов. Множественное число: corridors.', en: { why: 'Bee corridors are chains of roofs, parks and gardens. Plural: corridors.' } }
                ] }
            ]
        },
        {
            id: 'paper', title: 'The Paperback Revolution', kind: 'Academic', time: 20,
            about: 'Историческая статья с мнением автора. Задания: заголовки к абзацам, выбор ответа, пересказ со списком слов, Yes / No / Not Given.',
            en: { about: 'A history article with the writer’s opinion. Tasks: headings, multiple choice, summary with a word box, Yes / No / Not Given.' },
            paras: [
                ['A', 'In 1935, a British publisher named Allen Lane was waiting for a train at Exeter station and looking for something to read. The station bookstall offered only expensive hardbacks and cheap magazines. Lane, the story goes, decided there and then that good books should be as easy to buy as a packet of cigarettes. Later that year his new company, Penguin, released ten paperbacks priced at sixpence each — the same price as ten cigarettes.'],
                ['B', 'Paperbacks were not a new invention. Cheap editions had existed in the nineteenth century, but they were usually poorly printed and associated with sensational fiction. What made Lane’s books different was the combination of serious literature, attractive design and a very low price. The covers used simple bands of colour — orange for fiction, green for crime — so that readers could recognise the kind of book at a glance.'],
                ['C', 'Many in the book trade were hostile. Booksellers feared that cheap books would reduce their profits, and some authors worried that their earnings would fall. Lane’s answer was volume: at sixpence a copy, a book had to sell in very large numbers to make money, and he persuaded the Woolworths chain of shops to place an order of 63,500 copies, which secured the company’s future.'],
                ['D', 'The effect on reading habits was remarkable. People who had never entered a bookshop began to buy books at railway stations and in department stores. During the Second World War, paperbacks were small enough to fit in a soldier’s pocket and were sent to troops in huge quantities. In my view, it is no exaggeration to say that the paperback did more to spread education than many official programmes of the period.'],
                ['E', 'It would be wrong, however, to see the paperback simply as a success story. Critics at the time complained that cheap editions encouraged people to treat books as disposable objects, and there is some truth in this. Yet I believe the benefits clearly outweighed the costs. A book that is read and thrown away has still been read; a beautiful hardback that sits unopened on a shelf has done nothing for anyone.']
            ],
            groups: [
                { type: 'match', instr: 'Questions 1–4. Choose the correct heading for paragraphs B–E from the list of headings below. (Paragraph A: A moment of inspiration.)', opts: [['i', 'A familiar idea in a new form'], ['ii', 'Opposition and a way to overcome it'], ['iii', 'The founder’s early career'], ['iv', 'New readers in unexpected places'], ['v', 'Weighing up the drawbacks'], ['vi', 'Why hardbacks became more popular'], ['vii', 'The decline of the station bookstall']], items: [
                    { q: 'Paragraph B', a: 'i', ev: 'Paperbacks were not a new invention', why: 'Дешёвые книги были и раньше (familiar idea), но Лейн сделал их по-новому: серьёзная литература, дизайн, цена.', en: { why: 'Cheap books already existed (a familiar idea), but Lane made them in a new way: serious literature, design, price.' } },
                    { q: 'Paragraph C', a: 'ii', ev: 'Many in the book trade were hostile', why: 'Hostile = opposition; решение — продавать много (volume) и заказ Woolworths.', en: { why: 'Hostile = opposition; the solution was volume and the Woolworths order.' } },
                    { q: 'Paragraph D', a: 'iv', ev: 'People who had never entered a bookshop began to buy books at railway stations and in department stores', why: 'Новые читатели (никогда не были в книжном) покупали книги на вокзалах и в универмагах — неожиданные места.', en: { why: 'New readers (who had never been in a bookshop) bought books at stations and in department stores: unexpected places.' } },
                    { q: 'Paragraph E', a: 'v', ev: 'I believe the benefits clearly outweighed the costs', why: 'Автор взвешивает минусы (книги как одноразовые) и плюсы. vii — ловушка: bookstall есть в абзаце A, но не здесь.', en: { why: 'The writer weighs the drawbacks (disposable books) against the benefits. vii is a trap: the bookstall is in paragraph A.' } }
                ] },
                { type: 'choice', instr: 'Questions 5–6. Choose the correct letter, A, B, C or D.', items: [
                    { q: 'According to paragraph B, the colour of a Penguin cover showed', opts: ['the price of the book.', 'the type of book.', 'the age of the book.', 'the author’s nationality.'], a: 'B', ev: 'so that readers could recognise the kind of book at a glance', why: 'Kind of book = type of book (orange — fiction, green — crime).', en: { why: 'Kind of book = type of book (orange for fiction, green for crime).' } },
                    { q: 'The order from Woolworths was important because it', opts: ['made the company financially secure.', 'lowered the price of each book.', 'ended the opposition of booksellers.', 'introduced paperbacks to soldiers.'], a: 'A', ev: 'which secured the company’s future', why: 'Secured the company’s future = made the company financially secure. C — ловушка: про конец недовольства книготорговцев не сказано.', en: { why: 'Secured the company’s future = made it financially secure. C is a trap: the end of the opposition is not mentioned.' } }
                ] },
                { type: 'match', box: true, instr: 'Questions 7–9. Complete the summary using the list of words, A–F, below.', opts: [['A', 'price'], ['B', 'printed'], ['C', 'earnings'], ['D', 'covers'], ['E', 'readers'], ['F', 'written']], items: [
                    { q: 'Before Penguin, cheap books were often badly ______ and linked with sensational stories.', a: 'B', ev: 'they were usually poorly printed', why: 'Poorly printed = badly printed. F (written) подходит по грамматике, но в тексте про печать, а не про то, как написано.', en: { why: 'Poorly printed = badly printed. F (written) fits the grammar, but the text is about printing.' } },
                    { q: 'Lane combined serious literature and good design with a low ______.', a: 'A', ev: 'attractive design and a very low price', why: 'A very low price.', en: { why: 'A very low price.' } },
                    { q: 'Some writers were afraid that their ______ would go down.', a: 'C', ev: 'some authors worried that their earnings would fall', why: 'Authors = writers, fall = go down, earnings.', en: { why: 'Authors = writers, fall = go down: earnings.' } }
                ] },
                { type: 'ynng', instr: 'Questions 10–12. Do the following statements agree with the views of the writer? Write YES, NO or NOT GIVEN.', items: [
                    { q: 'The paperback had a greater educational effect than many government schemes of the time.', a: 'T', ev: 'the paperback did more to spread education than many official programmes of the period', why: 'In my view… did more to spread education than many official programmes = мнение автора совпадает.', en: { why: 'In my view… did more to spread education than many official programmes: the writer agrees.' } },
                    { q: 'The critics’ complaint about cheap books had no basis at all.', a: 'F', ev: 'there is some truth in this', why: 'Автор признаёт: there is some truth in this — значит, основания были.', en: { why: 'The writer admits there is some truth in this, so the complaint had some basis.' } },
                    { q: 'Hardback books will eventually disappear.', a: 'NG', ev: '', why: 'Автор сравнивает пользу книг, но о будущем твёрдых обложек не высказывается.', en: { why: 'The writer compares the usefulness of books but says nothing about the future of hardbacks.' } }
                ] }
            ]
        },
        {
            id: 'heat', title: 'Cooling the City', kind: 'Academic', time: 20,
            about: 'Научная статья о городском «острове тепла». Задания: в каком абзаце, True / False / Not Given, выбор ответа, пересказ.',
            en: { about: 'A science article about the urban heat island. Tasks: which paragraph, True / False / Not Given, multiple choice, summary.' },
            paras: [
                ['A', 'On a summer afternoon, the centre of a large city can be several degrees warmer than the farmland around it. This effect, known as the urban heat island, was first described in the early nineteenth century by Luke Howard, an amateur scientist who compared temperatures in London with those in the nearby countryside. Today it is a growing concern, because heat waves are becoming more frequent and more than half of the world’s population now lives in urban areas.'],
                ['B', 'The causes are well understood. Dark surfaces such as asphalt roads and roofs absorb a large share of the sunlight that falls on them and release the stored heat slowly. Tall buildings trap warm air and block the wind, while air conditioners, vehicles and factories add heat of their own. Perhaps surprisingly, the difference between city and countryside is often greatest not during the day but at night, when the countryside cools quickly and the city goes on giving off the heat it absorbed earlier.'],
                ['C', 'The consequences are more serious than mere discomfort. During heat waves, death rates rise sharply, particularly among elderly people living alone. Higher temperatures also increase demand for electricity, as more people switch on air conditioning, which in turn releases more heat into the streets. Some researchers have also linked hotter neighbourhoods with poorer sleep and lower school test results, although these links are harder to prove.'],
                ['D', 'One of the simplest responses is to change the colour of the city. So-called cool roofs, painted white or covered with reflective materials, can stay much cooler than ordinary dark roofs on a sunny day, reducing the need for air conditioning in the rooms below. Several cities have experimented with lighter-coloured road surfaces too. Critics point out, however, that bright surfaces can reflect sunlight onto pedestrians and the walls of nearby buildings, and that they lose some of their effect as they become dirty.'],
                ['E', 'Many planners prefer a greener approach. Trees cool the air in two ways: they provide shade, and they release water vapour through their leaves, a process that uses heat from the surrounding air. Parks, green roofs and even narrow strips of grass along roads all help. The drawback is time: a young tree may need twenty years or more to grow large enough to make a real difference, and it needs water, space for its roots and regular care.'],
                ['F', 'In the end, no single measure is likely to be enough. Experts increasingly recommend combining reflective surfaces, planting and changes in building design, such as shaded windows and streets oriented to catch the breeze. Equally important, they argue, is making sure that the benefits reach the poorer districts, which often have the fewest trees and the hottest streets.']
            ],
            groups: [
                { type: 'match', letters: true, instr: 'Questions 1–4. Which paragraph, A–F, contains the following information? NB You may use any letter more than once.', opts: [['A', 'A'], ['B', 'B'], ['C', 'C'], ['D', 'D'], ['E', 'E'], ['F', 'F']], items: [
                    { q: 'an example of a problem that makes itself worse', a: 'C', ev: 'which in turn releases more heat into the streets', why: 'Жара → включают кондиционеры → кондиционеры выпускают ещё больше тепла на улицы. Проблема усиливает сама себя.', en: { why: 'Heat → more air conditioning → even more heat in the streets: the problem feeds itself.' } },
                    { q: 'a reference to the person who first identified the effect', a: 'A', ev: 'was first described in the early nineteenth century by Luke Howard', why: 'First described = first identified, Luke Howard — человек, который впервые описал эффект.', en: { why: 'First described = first identified: Luke Howard.' } },
                    { q: 'a reason why one solution takes a long time to work', a: 'E', ev: 'a young tree may need twenty years or more', why: 'The drawback is time: дереву нужно 20 лет и больше, чтобы заметно помочь.', en: { why: 'The drawback is time: a tree needs twenty years or more to make a difference.' } },
                    { q: 'a concern about fairness', a: 'F', ev: 'making sure that the benefits reach the poorer districts', why: 'Польза должна доставаться и бедным районам — это вопрос справедливости (fairness). Слова fairness в тексте нет.', en: { why: 'The benefits should reach poorer districts too: a question of fairness, though the word is not used.' } }
                ] },
                { type: 'tfng', instr: 'Questions 5–8. Do the following statements agree with the information given in the passage? Write TRUE, FALSE or NOT GIVEN.', items: [
                    { q: 'The temperature difference between a city and the countryside is usually largest in the afternoon.', a: 'F', ev: 'is often greatest not during the day but at night', why: 'Разница больше всего не днём, а ночью — противоречие → FALSE. Ловушка: в первом предложении текста есть «summer afternoon».', en: { why: 'The difference is greatest at night, not during the day → FALSE. Trap: “summer afternoon” appears in the first sentence.' } },
                    { q: 'Old people who live by themselves are especially at risk during heat waves.', a: 'T', ev: 'particularly among elderly people living alone', why: 'Elderly = old, living alone = live by themselves, particularly = especially.', en: { why: 'Elderly = old, living alone = by themselves, particularly = especially.' } },
                    { q: 'It has been clearly shown that heat lowers children’s exam results.', a: 'F', ev: 'although these links are harder to prove', why: 'Текст говорит, что связь трудно доказать, а утверждение — что она ясно доказана. Это противоречие → FALSE.', en: { why: 'The text says the link is hard to prove; the statement says it has been clearly shown → FALSE.' } },
                    { q: 'Reflective roofs cost more to install than ordinary roofs.', a: 'NG', ev: '', why: 'О стоимости светлых крыш в тексте ничего нет: только о том, что они холоднее и пачкаются.', en: { why: 'Nothing is said about the cost of cool roofs, only that they stay cooler and get dirty.' } }
                ] },
                { type: 'choice', instr: 'Questions 9–10. Choose the correct letter, A, B, C or D.', items: [
                    { q: 'According to paragraph D, one disadvantage of bright surfaces is that they', opts: ['need to be repainted every year.', 'can send sunlight towards people walking nearby.', 'make buildings colder in winter.', 'are not allowed in historic areas.'], a: 'B', ev: 'bright surfaces can reflect sunlight onto pedestrians', why: 'Reflect sunlight onto pedestrians = send sunlight towards people walking nearby. A — ловушка: про грязь сказано, про перекраску — нет.', en: { why: 'Reflect sunlight onto pedestrians = send it towards people walking nearby. A is a trap: dirt is mentioned, repainting is not.' } },
                    { q: 'What does the writer say about how trees cool the air?', opts: ['They only work when planted in large parks.', 'They mainly reduce heat by blocking the wind.', 'They cool the air partly by giving off water.', 'They absorb heat from the ground through their roots.'], a: 'C', ev: 'release water vapour through their leaves', why: 'Деревья охлаждают двумя способами: тень и испарение воды через листья (release water vapour = give off water). Partly — потому что способ один из двух.', en: { why: 'Two ways: shade and releasing water vapour (= giving off water). “Partly” because it is one of the two.' } }
                ] },
                { type: 'gap', limit: 1, instr: 'Questions 11–13. Complete the summary below. Choose ONE WORD ONLY from the passage for each answer.', items: [
                    { q: 'Dark materials such as ______ absorb much of the sunlight that falls on roads and roofs.', a: ['asphalt'], ev: 'such as asphalt roads', why: 'Dark surfaces such as asphalt roads and roofs.', en: { why: 'Dark surfaces such as asphalt roads and roofs.' } },
                    { q: 'Tall buildings keep warm air in and stop the ______.', a: ['wind'], ev: 'block the wind', why: 'Trap warm air = keep warm air in, block the wind = stop the wind.', en: { why: 'Trap warm air = keep it in; block the wind = stop the wind.' } },
                    { q: 'At night, the ______ loses heat faster than the city.', a: ['countryside'], ev: 'when the countryside cools quickly', why: 'The countryside cools quickly = loses heat faster.', en: { why: 'The countryside cools quickly = loses heat faster.' } }
                ] }
            ]
        },
        {
            id: 'classes', title: 'Evening Classes at Northfield College', kind: 'General Training', time: 15,
            about: 'Часть 1 General Training: пять коротких объявлений о курсах. Задания: какое объявление, True / False / Not Given.',
            en: { about: 'General Training section 1: five short adverts for courses. Tasks: which advert, True / False / Not Given.' },
            paras: [
                ['A', 'Learn to shape bowls and cups on the wheel. All materials are included in the course fee, and you can take home up to six finished pieces. Tuesday evenings for ten weeks. Please wear old clothes, as clay can stain.', 'Pottery for Beginners'],
                ['B', 'For people who already know basic phrases and want to speak with more confidence. Classes are taught entirely in Spanish by a native speaker. Mondays and Thursdays for eight weeks. A short online test is required before you enrol.', 'Conversational Spanish'],
                ['C', 'Discover how to get the best out of your camera or phone. The final session is a guided walk through the old town to practise what you have learnt. Wednesday evenings for six weeks. Bring your own camera or smartphone, as the college cannot lend equipment.', 'Digital Photography'],
                ['D', 'A one-day course on Saturday covering burns, bleeding and what to do if someone stops breathing. Successful participants receive a certificate that is recognised by most employers and is valid for three years. Lunch is not provided.', 'First Aid at Work'],
                ['E', 'Build a simple website on your very first evening. No previous experience is needed. Laptops are provided, but you are welcome to bring your own. Students over 60 pay half price.', 'Introduction to Coding']
            ],
            groups: [
                { type: 'match', letters: true, instr: 'Questions 1–7. Look at the five adverts, A–E. For which class are the following statements true? NB You may use any letter more than once.', opts: [['A', 'A'], ['B', 'B'], ['C', 'C'], ['D', 'D'], ['E', 'E']], items: [
                    { q: 'You must check your level before joining.', a: 'B', ev: 'A short online test is required before you enrol', why: 'Тест перед записью (enrol = join) проверяет уровень.', en: { why: 'A test before you enrol (= join) checks your level.' } },
                    { q: 'Participants can keep some of the things they make.', a: 'A', ev: 'you can take home up to six finished pieces', why: 'Take home finished pieces = keep things they make.', en: { why: 'Take home finished pieces = keep the things they make.' } },
                    { q: 'The class takes place on a single day.', a: 'D', ev: 'A one-day course on Saturday', why: 'One-day course = a single day.', en: { why: 'One-day course = a single day.' } },
                    { q: 'Older learners receive a discount.', a: 'E', ev: 'Students over 60 pay half price', why: 'Over 60 = older learners, half price = a discount.', en: { why: 'Over 60 = older learners, half price = a discount.' } },
                    { q: 'Students need to bring their own equipment.', a: 'C', ev: 'Bring your own camera or smartphone', why: 'В E свой ноутбук можно принести, но не обязательно (laptops are provided). Обязательно — только в C.', en: { why: 'In E you may bring a laptop but do not have to (laptops are provided). Only C requires it.' } },
                    { q: 'Part of the course takes place outside the college.', a: 'C', ev: 'a guided walk through the old town', why: 'Последнее занятие — прогулка по старому городу, то есть вне колледжа. Буква C используется второй раз — это разрешено.', en: { why: 'The last session is a walk through the old town, outside the college. C is used twice, which is allowed.' } },
                    { q: 'You will get a document that proves you completed the course.', a: 'D', ev: 'receive a certificate', why: 'Certificate = document that proves you completed the course.', en: { why: 'A certificate = a document proving you completed the course.' } }
                ] },
                { type: 'tfng', instr: 'Questions 8–10. Do the following statements agree with the information in the adverts? Write TRUE, FALSE or NOT GIVEN.', items: [
                    { q: 'The pottery course fee covers the cost of materials.', a: 'T', ev: 'All materials are included in the course fee', why: 'Included in the course fee = the fee covers the cost.', en: { why: 'Included in the course fee = the fee covers the cost.' } },
                    { q: 'The Spanish teacher sometimes explains things in English.', a: 'F', ev: 'taught entirely in Spanish', why: 'Entirely in Spanish = только по-испански, без английского.', en: { why: 'Entirely in Spanish = no English at all.' } },
                    { q: 'Introduction to Coding is the most popular class at the college.', a: 'NG', ev: '', why: 'О популярности курсов ничего не сказано.', en: { why: 'Nothing is said about how popular the classes are.' } }
                ] }
            ]
        },
        {
            id: 'hotel', title: 'Harbourview Hotel: Information for New Staff', kind: 'General Training', time: 17,
            about: 'Часть 2 General Training: правила для новых сотрудников. Задания: заголовки к абзацам, короткий ответ, дополни предложение.',
            en: { about: 'General Training section 2: rules for new staff. Tasks: headings, short answers, sentence completion.' },
            paras: [
                ['A', 'Welcome to the Harbourview team. This guide explains the main rules that apply to all staff. Please read it carefully before your first shift and keep it for future reference. If anything is unclear, your line manager will be happy to help.'],
                ['B', 'Every member of staff receives two sets of uniform free of charge. Uniforms are cleaned by the hotel laundry: leave used items in the blue bags in the staff changing room before 10 am and they will be returned the next day. Name badges must be worn at all times in public areas of the hotel.'],
                ['C', 'Shift rotas are published every Friday for the following week and are displayed on the noticeboard next to the staff canteen. If you wish to swap a shift with a colleague, both of you must sign a swap form and have it approved by a supervisor. Staff working more than six hours are entitled to a 30-minute paid break, and meals in the canteen are free during this time.'],
                ['D', 'If you are unable to come to work because of illness, you must telephone the duty manager at least two hours before your shift starts. Text messages and emails are not accepted. For absences of more than three days, a doctor’s note is required.'],
                ['E', 'Guests sometimes leave personal belongings in rooms or public areas. Any item you find must be handed in to reception immediately, where it will be recorded in the lost property book. Items that are not claimed within three months are given to a local charity. Under no circumstances should staff keep items they have found.'],
                ['F', 'All new staff attend a fire safety session during their first week. After three months, you will have a review meeting with your manager to discuss your progress and any further training you would like, such as language courses, which the hotel pays for.']
            ],
            groups: [
                { type: 'match', instr: 'Questions 1–4. Choose the correct heading for paragraphs B, C, D and F from the list of headings below. (Paragraph A: Welcome.)', opts: [['i', 'Looking after your work clothes'], ['ii', 'Planning working hours'], ['iii', 'What to do if you are ill'], ['iv', 'Items left behind by guests'], ['v', 'How to get a pay rise'], ['vi', 'Developing your skills'], ['vii', 'Keeping guests’ rooms clean']], items: [
                    { q: 'Paragraph B', a: 'i', ev: 'Uniforms are cleaned by the hotel laundry', why: 'Абзац про униформу: сколько выдают, как стирать, бейджи. vii — ловушка: слово cleaned есть, но речь не о номерах.', en: { why: 'The paragraph is about uniforms: how many, how they are washed, badges. vii is a trap: “cleaned” appears, but not about rooms.' } },
                    { q: 'Paragraph C', a: 'ii', ev: 'Shift rotas are published every Friday', why: 'Графики смен, обмен сменами, перерывы — планирование рабочего времени.', en: { why: 'Rotas, swapping shifts and breaks: planning working hours.' } },
                    { q: 'Paragraph D', a: 'iii', ev: 'If you are unable to come to work because of illness', why: 'Illness = ill: как сообщить о болезни.', en: { why: 'Illness = ill: how to report sickness.' } },
                    { q: 'Paragraph F', a: 'vi', ev: 'any further training you would like', why: 'Обучение и курсы = развитие навыков. v — ловушка: «which the hotel pays for» — это об оплате курсов, а не о повышении зарплаты.', en: { why: 'Training and courses = developing your skills. v is a trap: “the hotel pays for” refers to courses, not a pay rise.' } }
                ] },
                { type: 'gap', limit: 2, instr: 'Questions 5–7. Answer the questions below. Choose NO MORE THAN TWO WORDS from the text for each answer.', items: [
                    { q: 'Where should staff put uniforms that need washing?', a: ['blue bags'], ev: 'leave used items in the blue bags', why: 'Leave used items in the blue bags. «The blue bags» или «in the blue bags» — уже три-четыре слова, больше лимита.', en: { why: 'Leave used items in the blue bags. “The blue bags” is already three words: over the limit.' } },
                    { q: 'Where can staff find the shift rota?', a: ['noticeboard', 'the noticeboard'], ev: 'displayed on the noticeboard', why: 'Displayed on the noticeboard next to the staff canteen.', en: { why: 'Displayed on the noticeboard next to the staff canteen.' } },
                    { q: 'Who has to approve a shift swap?', a: ['supervisor', 'a supervisor', 'the supervisor'], ev: 'approved by a supervisor', why: 'Approved by a supervisor. Line manager — ловушка из абзаца A.', en: { why: 'Approved by a supervisor. Line manager is a trap from paragraph A.' } }
                ] },
                { type: 'gap', limit: 1, instr: 'Questions 8–10. Complete the sentences below. Choose ONE WORD AND/OR A NUMBER from the text for each answer.', items: [
                    { q: 'Staff who are ill must phone at least ______ hours before their shift.', a: ['2', 'two'], ev: 'at least two hours before your shift starts', why: 'At least two hours. Число можно писать цифрой: 2.', en: { why: 'At least two hours. You may write the number as a figure: 2.' } },
                    { q: 'A note from a ______ is needed for absences of more than three days.', a: ['doctor', 'doctor’s'], ev: 'a doctor’s note is required', why: 'A doctor’s note = a note from a doctor.', en: { why: 'A doctor’s note = a note from a doctor.' } },
                    { q: 'Lost items that nobody claims are given to a ______ after three months.', a: ['charity'], ev: 'given to a local charity', why: 'Given to a local charity. Local — прилагательное, в пропуск нужно существительное.', en: { why: 'Given to a local charity. “Local” is an adjective; the gap needs a noun.' } }
                ] }
            ]
        }
    ];

    // ---------- о разделе ----------
    const GUIDE = {
        facts: [['⏱', '60 минут', 'На весь раздел. В бумажном варианте дополнительного времени на перенос ответов в бланк нет (в отличие от Listening).'],
            ['📄', '3 текста, 40 вопросов', 'Тексты идут от простого к сложному, всего около 2 150–2 750 слов. Каждый верный ответ — 1 балл.'],
            ['🎓', 'Academic', 'Три длинных текста из книг, журналов и газет: наука, история, общество. Один может содержать рассуждения автора.'],
            ['🏢', 'General Training', 'Часть 1 — короткие бытовые тексты (объявления, реклама), часть 2 — рабочие (инструкции, правила), часть 3 — один длинный текст на общую тему.'],
            ['✍️', 'Орфография', 'Ответ с ошибкой в написании не засчитывается. Регистр не важен: CROP и crop — одно и то же.'],
            ['🔢', 'Лимит слов', '«NO MORE THAN TWO WORDS AND/OR A NUMBER» — превысил лимит, ответ неверный. Слово через дефис считается одним, число можно писать цифрами.']],
        en: {
            facts: [['⏱', '60 minutes', 'For the whole test. On paper there is no extra time to transfer your answers (unlike Listening).'],
                ['📄', '3 texts, 40 questions', 'The texts go from easier to harder, about 2,150–2,750 words in total. Each correct answer is 1 mark.'],
                ['🎓', 'Academic', 'Three long texts from books, journals and newspapers: science, history, society. One may present the writer’s argument.'],
                ['🏢', 'General Training', 'Section 1: short everyday texts (notices, adverts); section 2: work-related texts (instructions, rules); section 3: one long text on a general topic.'],
                ['✍️', 'Spelling', 'A misspelt answer is wrong. Capital letters do not matter: CROP and crop are the same.'],
                ['🔢', 'Word limit', '“NO MORE THAN TWO WORDS AND/OR A NUMBER”: over the limit means wrong. A hyphenated word counts as one, numbers can be written as figures.']],
            skills: [['Skimming', 'Read quickly for the general idea: the title, the first sentences of paragraphs. 2–3 minutes per text.'],
                ['Scanning', 'Look for a particular detail: a name, a number, a date, a term. Your eyes run over the text without reading every word.'],
                ['Keywords', 'In each question, underline the words you will look for: names, numbers, rare terms. Words like “people” or “important” do not help.'],
                ['Paraphrase', 'Questions almost never repeat the text word for word: decreased → fell, compulsory → required by law. Look for the meaning.']],
            timePlan: [['~17 min', 'Text 1: the easiest. Save time here for the third text.'], ['~20 min', 'Text 2.'], ['~23 min', 'Text 3: the longest and hardest.'], ['1–2 min', 'Fill in every gap: there is no penalty for a wrong answer.']],
            checklist: ['Read the instruction for each group: the word limit and the type of answer.', 'Questions of most types follow the order of the text.', 'Do not spend more than 1.5–2 minutes on one question: move on and come back.', 'Copy the words from the text without changing their form.', 'Do not leave blanks: a guess can be right, a blank cannot.', 'Check spelling and singular/plural.']
        },
        skills: [['Skimming', 'Быстро прочитать ради общей мысли: заголовок, первые предложения абзацев. 2–3 минуты на текст.'],
            ['Scanning', 'Поиск конкретной детали: имени, числа, даты, термина. Глаза бегут по тексту, не читая каждое слово.'],
            ['Ключевые слова', 'В каждом вопросе подчеркни то, что будешь искать: имена, числа, редкие термины. Слова вроде «people» или «important» не помогают.'],
            ['Перефраз', 'Вопросы почти никогда не повторяют текст дословно: decreased → fell, compulsory → required by law. Ищи смысл.']],
        timePlan: [['~17 мин', 'Текст 1 — самый лёгкий. Сэкономь здесь время для третьего.'], ['~20 мин', 'Текст 2.'], ['~23 мин', 'Текст 3 — самый длинный и трудный.'], ['1–2 мин', 'Заполнить все пропуски: за неверный ответ баллы не снимают.']],
        checklist: ['Читай инструкцию к каждой группе: лимит слов и тип ответа.', 'Вопросы большинства типов идут по порядку текста.', 'Не трать на один вопрос больше 1,5–2 минут: пропусти и вернись.', 'Переписывай слова из текста без изменения формы.', 'Не оставляй пустых ответов: догадка может оказаться верной, пустая клетка — нет.', 'Проверь орфографию и единственное / множественное число.'],
        // примерный перевод баллов (из 40) в band: Academic и General Training
        bands: [['9', '39–40', '40'], ['8.5', '37–38', '39'], ['8', '35–36', '37–38'], ['7.5', '33–34', '36'], ['7', '30–32', '34–35'], ['6.5', '27–29', '32–33'], ['6', '23–26', '30–31'], ['5.5', '19–22', '27–29'], ['5', '15–18', '23–26'], ['4.5', '13–14', '19–22'], ['4', '10–12', '15–18']]
    };

    // ---------- состояние проверки: ответы ученика ----------
    // st[pid] = { a: { номер: ответ }, done: bool }
    const st = {};
    const S = pid => (st[pid] = st[pid] || { a: {}, done: false });
    const norm = s => String(s || '').toLowerCase().replace(/[’']/g, "'").replace(/[.,;:!?"“”()]/g, ' ').replace(/\s+/g, ' ').trim();
    const wordsIn = s => norm(s).split(' ').filter(Boolean).length;
    const TFL = { tfng: [['T', 'TRUE'], ['F', 'FALSE'], ['NG', 'NOT GIVEN']], ynng: [['T', 'YES'], ['F', 'NO'], ['NG', 'NOT GIVEN']] };
    const LET = 'ABCDEFGH';

    // номера вопросов по всем группам пассажа
    function numbered(p) {
        let n = 0;
        return p.groups.map(g => ({ g, items: g.items.map(it => ({ it, n: ++n })) }));
    }
    function isRight(g, it, v) {
        if (v == null || v === '') return false;
        if (g.type === 'gap') {
            const x = norm(v);
            return it.a.some(a => norm(a) === x) && (!g.limit || wordsIn(v) <= g.limit);
        }
        return v === it.a;
    }
    const answerText = (g, it) => (g.type === 'gap' ? it.a[0]
        : TFL[g.type] ? TFL[g.type].find(x => x[0] === it.a)[1]
        : g.type === 'choice' ? `${it.a}. ${it.opts[LET.indexOf(it.a)]}`
        : g.letters ? it.a : `${it.a}. ${(g.opts.find(o => o[0] === it.a) || [])[1] || ''}`);

    // ---------- отрисовка пассажа с вопросами (пробные тексты и мини-примеры) ----------
    function passageHtml(api, p, opt) {
        const { L, h, tx } = api;
        const s = S(p.id), done = s.done;
        const groups = numbered(p);
        // после проверки подсвечиваем в тексте место ответа и номер вопроса
        const evs = [];
        if (done) groups.forEach(({ items }) => items.forEach(({ it, n }) => { if (it.ev) evs.push({ ev: it.ev, n }); }));
        const paraHtml = ([letter, text, head]) => {
            let html = h(text);
            evs.forEach(({ ev, n }) => {
                const e = h(ev), i = html.indexOf(e);
                if (i >= 0) html = html.slice(0, i) + `<mark class="rd-ev" data-n="${n}">${e}</mark>` + html.slice(i + e.length);
            });
            return `<p class="rd-para">${letter ? `<b class="rd-letter">${h(letter)}</b>` : ''}${head ? `<b class="rd-para-head">${h(head)}</b><br>` : ''}${html}</p>`;
        };
        let right = 0, total = 0;
        const qs = groups.map(({ g, items }) => {
            const boxTitle = /heading/i.test(g.instr) ? 'List of Headings' : g.box ? 'List of words' : '';
            const box = g.type === 'match' && !g.letters ? `<div class="rd-box">${boxTitle ? `<p class="rd-box-title">${boxTitle}</p>` : ''}${g.opts.map(([k, t]) => `<span><b>${h(k)}</b> ${h(t)}</span>`).join('')}</div>` : '';
            const diag = g.diagram ? `<div class="rd-diagram"><p class="rd-box-title">${h(g.diagram.title)}</p>${g.diagram.rows.map(r => r.text
                ? `<div class="rd-layer">${h(r.text)}</div>`
                : `<div class="rd-layer rd-layer-gap"><b>${items[r.gap].n}</b> ______${r.note ? `<small>${h(r.note)}</small>` : ''}</div>`).join('')}</div>` : '';
            const list = items.map(({ it, n }) => {
                total++;
                const v = s.a[n];
                const ok = done && isRight(g, it, v);
                if (ok) right++;
                let ctrl = '';
                if (TFL[g.type] || g.type === 'choice' || g.type === 'match') {
                    const opts = TFL[g.type] || (g.type === 'choice' ? it.opts.map((o, i) => [LET[i], o]) : g.opts.map(([k, t]) => [k, g.letters ? k : k]));
                    ctrl = `<div class="rd-opts${g.type === 'choice' ? ' rd-opts-col' : ''}">${opts.map(([k, t]) => {
                        const cls = ['rd-opt', v === k ? 'sel' : '', done && k === it.a ? 'right' : '', done && v === k && k !== it.a ? 'wrong' : ''].filter(Boolean).join(' ');
                        return `<button class="${cls}" data-rd-pick="${h(p.id)}|${n}|${h(k)}"${done ? ' disabled' : ''}>${g.type === 'choice' ? `<b>${k}</b> ${h(t)}` : h(t)}</button>`;
                    }).join('')}</div>`;
                } else {
                    ctrl = `<input class="rd-input${done ? (ok ? ' right' : ' wrong') : ''}" data-rd-gap="${h(p.id)}|${n}" value="${h(v || '')}" ${done ? 'disabled' : ''} autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="${L('ответ', 'answer')}">`;
                }
                const fb = done ? `<div class="rd-fb ${ok ? 'ok' : 'bad'}">
                    <b>${ok ? '✅' : '❌'} ${ok ? L('Верно', 'Correct') : `${L('Ответ', 'Answer')}: ${h(answerText(g, it))}`}</b>
                    ${!ok && g.type === 'gap' && v && g.limit && wordsIn(v) > g.limit ? `<span class="rd-limit">${L(`Больше ${g.limit} ${g.limit === 1 ? 'слова' : 'слов'} — даже верный по смыслу ответ не засчитали бы.`, `Over the ${g.limit}-word limit: even a correct meaning would not count.`)}</span>` : ''}
                    <p>${h(tx(it, 'why'))}</p>
                    ${it.ev ? `<p class="rd-ev-line">📍 ${L('В тексте', 'In the text')}: «${h(it.ev)}»</p>` : ''}</div>` : '';
                return `<li class="rd-q"><span class="rd-n">${n}</span><div class="rd-q-body"><p>${h(it.q)}</p>${ctrl}${fb}</div></li>`;
            }).join('');
            return `<div class="rd-group"><p class="rd-instr">${h(g.instr)}</p>${box}${diag}<ol class="rd-qs">${list}</ol></div>`;
        }).join('');
        const score = done ? `<div class="rd-score ${right / total >= 0.7 ? 'ok' : ''}">${L('Результат', 'Score')}: <b>${right} / ${total}</b>${opt.full ? ` · ${L('лучший', 'best')}: ${api.best('rd_p_' + p.id)}%` : ''}</div>` : '';
        return `
            <div class="rd-pass${opt.full ? ' rd-full' : ''}">
                <div class="rd-text">${opt.full ? `<h3 class="rd-title">${h(p.title)}</h3>` : ''}${p.paras.map(paraHtml).join('')}</div>
                <div class="rd-questions">${qs}
                    ${score}
                    <div class="gr-row">${done
                        ? `<button class="btn-secondary" data-rd-reset="${h(p.id)}">${L('🔁 Пройти заново', '🔁 Try again')}</button>`
                        : `<button class="btn-primary" data-rd-check="${h(p.id)}">${L('Проверить ответы', 'Check answers')}</button>`}</div>
                </div>
            </div>`;
    }

    // ---------- экраны ----------
    function guideHtml(api) {
        const { L, h, tx } = api;
        const g = GUIDE;
        return `
            <div class="ie-facts">${tx(g, 'facts').map(([i, t, x]) => `<div class="tips-card ie-fact"><span class="ie-fact-ico">${i}</span><b>${h(t)}</b><p>${h(x)}</p></div>`).join('')}</div>
            <h3 class="ie-h">${L('🛠 Четыре навыка, на которых держится Reading', '🛠 Four skills Reading is built on')}</h3>
            <div class="rd-skills">${tx(g, 'skills').map(([t, x]) => `<div class="tips-card"><b>${h(t)}</b><p>${h(x)}</p></div>`).join('')}</div>
            <h3 class="ie-h">${L('📊 Сколько нужно правильных ответов на балл', '📊 How many correct answers for each band')}</h3>
            <div class="ie-chart-scroll"><table class="rd-bands"><thead><tr><th>Band</th><th>Academic</th><th>General Training</th></tr></thead>
                <tbody>${g.bands.map(([b, a, gt]) => `<tr><th>${b}</th><td>${a}</td><td>${gt}</td></tr>`).join('')}</tbody></table></div>
            <p class="ie-note">${L('Таблица примерная: точная шкала немного меняется от теста к тесту. В General Training тексты проще, поэтому на тот же балл нужно больше верных ответов.',
                'The table is approximate: the exact scale changes slightly from test to test. General Training texts are easier, so you need more correct answers for the same band.')}</p>
            <h3 class="ie-h">${L('⏱ Как распределить 60 минут', '⏱ How to spend the 60 minutes')}</h3>
            <ol class="tips-routine">${tx(g, 'timePlan').map(([m, t]) => `<li><span class="tips-min">${h(m)}</span><span class="tips-step">${h(t)}</span></li>`).join('')}</ol>
            <h3 class="ie-h">${L('✅ Правила на экзамене', '✅ Rules for the exam')}</h3>
            <ul class="ie-check">${tx(g, 'checklist').map(t => `<li>${h(t)}</li>`).join('')}</ul>
            <div class="gr-row"><button class="btn-primary" data-ie-sub="types">${L('Дальше: типы заданий →', 'Next: question types →')}</button></div>`;
    }

    function typesHtml(api) {
        const { L, h, tx } = api;
        const t = TYPES.find(x => x.id === api.view().type) || TYPES[0];
        return `
            <p class="ie-lead">${L('В Reading 11 типов заданий. У каждого своя стратегия: выбери тип, прочитай, как его решать, и попробуй на коротком примере. Ответы проверяются сразу, а место ответа подсвечивается в тексте.',
                'Reading has 11 question types, each with its own strategy. Pick a type, read how to tackle it and try a short example. Answers are checked at once and the place of the answer is highlighted in the text.')}</p>
            <div class="ie-chips ie-chips-sm">${TYPES.map(x => `<button class="tips-chip ie-chip${x.id === t.id ? ' active' : ''}" data-ie-type="${x.id}">${x.icon} ${h(x.title)}</button>`).join('')}</div>
            <div class="tips-card ie-type">
                <h3>${t.icon} ${h(t.title)}: ${h(tx(t, 'ru'))}</h3>
                <p class="ie-about">${h(tx(t, 'about'))}</p>
                <p class="rd-order">${t.order ? L('↓ Вопросы идут по порядку текста', '↓ Questions follow the order of the text') : L('↕ Вопросы НЕ по порядку текста', '↕ Questions do NOT follow the order of the text')}</p>
                <p class="ie-label">${L('Как выглядит инструкция', 'What the instruction looks like')}</p>
                <ul class="ie-recognize rd-instr-list">${t.recognize.map(r => `<li>${h(r)}</li>`).join('')}</ul>
                <p class="ie-label">${L('Как решать', 'How to do it')}</p>
                <ol class="ie-plan">${tx(t, 'steps').map(x => `<li>${h(x)}</li>`).join('')}</ol>
                <p class="ie-label">${L('Ловушки', 'Traps')}</p>
                <ul class="ie-tips rd-traps">${tx(t, 'traps').map(x => `<li>${h(x)}</li>`).join('')}</ul>
                <p class="ie-label">${L('🧪 Попробуй', '🧪 Try it')}</p>
                ${passageHtml(api, t.ex, {})}
            </div>`;
    }

    function tfngHtml(api) {
        const { L, h, tx } = api;
        const best = id => api.best(id);
        const ex = [TF[4], TF[12], TF[11], TF[15]];
        const lab = a => ({ T: 'TRUE', F: 'FALSE', NG: 'NOT GIVEN' }[a]);
        return `
            <p class="ie-lead">${L('Самый частый тип в Reading и самый коварный: ошибаются не из-за английского, а из-за логики. Главное — различать «текст говорит обратное» (FALSE) и «текст об этом молчит» (NOT GIVEN).',
                'The most common type in Reading and the trickiest: people get it wrong because of logic, not English. The key is to tell “the text says the opposite” (FALSE) from “the text says nothing” (NOT GIVEN).')}</p>
            <div class="rd-tf3">
                <div class="tips-card rd-tf rd-t"><b>TRUE / YES</b><p>${L('Утверждение говорит то же, что текст, другими словами.', 'The statement says the same as the text, in other words.')}</p></div>
                <div class="tips-card rd-tf rd-f"><b>FALSE / NO</b><p>${L('В тексте есть информация, которая прямо противоречит утверждению.', 'The text contains information that contradicts the statement.')}</p></div>
                <div class="tips-card rd-tf rd-ng"><b>NOT GIVEN</b><p>${L('В тексте нет информации, чтобы сказать «да» или «нет». Тема может быть, а нужной детали нет.', 'The text has no information to say yes or no. The topic may be there, but not the detail.')}</p></div>
            </div>
            <div class="tips-card"><b>${L('True / False или Yes / No?', 'True / False or Yes / No?')}</b>
                <p>${L('TRUE / FALSE / NOT GIVEN — проверяются факты текста. YES / NO / NOT GIVEN — мнения и утверждения автора: ищи I believe, in my view, it seems, clearly. Логика одна и та же.',
                    'TRUE / FALSE / NOT GIVEN checks facts in the text. YES / NO / NOT GIVEN checks the writer’s views and claims: look for I believe, in my view, it seems, clearly. The logic is the same.')}</p></div>
            <h3 class="ie-h">${L('🧭 Алгоритм', '🧭 Step by step')}</h3>
            <ol class="ie-plan">${L(['Прочитай утверждение и подчеркни ключевые слова и уточнения (all, only, most, always, first).', 'Найди нужное место: вопросы идут по порядку, обычно это одно-два предложения.', 'Спроси: текст говорит то же самое? → TRUE. Текст говорит обратное? → FALSE.', 'Не можешь найти ни подтверждения, ни противоречия? → NOT GIVEN. Не додумывай и не используй свои знания.'],
                ['Read the statement and underline the key words and qualifiers (all, only, most, always, first).', 'Find the place: questions follow the order, usually one or two sentences.', 'Ask: does the text say the same? → TRUE. Does it say the opposite? → FALSE.', 'Can you find neither support nor contradiction? → NOT GIVEN. Do not guess or use your own knowledge.']).map(x => `<li>${h(x)}</li>`).join('')}</ol>
            <h3 class="ie-h">${L('🚦 Слова-сигналы: здесь чаще всего подвох', '🚦 Signal words: where the trap usually is')}</h3>
            <div class="ie-chart-scroll"><table class="rd-signal"><thead><tr><th>${L('В утверждении', 'In the statement')}</th><th>${L('В тексте', 'In the text')}</th><th>${L('Обычно', 'Usually')}</th></tr></thead><tbody>
                <tr><td>all, every, always</td><td>most, many, usually, in most cases</td><td>FALSE</td></tr>
                <tr><td>most, the majority</td><td>many, some, a number of</td><td>NOT GIVEN</td></tr>
                <tr><td>only, the first, the largest</td><td>${L('без уточнения', 'no qualifier')}</td><td>NOT GIVEN</td></tr>
                <tr><td>causes, leads to, makes</td><td>is linked to, is associated with</td><td>NOT GIVEN</td></tr>
                <tr><td>has proved, has shown</td><td>may, might, suggests, has not yet</td><td>FALSE / NOT GIVEN</td></tr>
                <tr><td>increased, more</td><td>fell, declined, less</td><td>FALSE</td></tr>
            </tbody></table></div>
            <p class="ie-note">${L('Это подсказка, а не правило: всегда сверяй смысл конкретного предложения.', 'This is a hint, not a rule: always check the meaning of the actual sentence.')}</p>
            <h3 class="ie-h">${L('🔍 Разбор типичных случаев', '🔍 Typical cases explained')}</h3>
            <div class="rd-cases">${ex.map(x => `<div class="tips-card rd-case">
                <p class="rd-case-p">📄 ${h(x.p)}</p><p class="rd-case-s">❓ ${h(x.s)}</p>
                <details><summary>${L('Показать ответ', 'Show the answer')}</summary><p><b>${lab(x.a)}</b> — ${h(tx(x, 'why'))}</p></details></div>`).join('')}</div>
            <h3 class="ie-h">${L('🏋️ Тренировка', '🏋️ Practice')}</h3>
            <div class="rd-train">
                <div class="tips-card"><b>True / False / Not Given</b><p>${L('Факты: короткий отрывок и утверждение', 'Facts: a short extract and a statement')} · ${TF.filter(x => !x.v).length} ${L('заданий', 'items')}${best('rd_tfng') ? ` · ${L('лучший', 'best')} ${best('rd_tfng')}%` : ''}</p>
                    <button class="btn-primary" data-ie-train="rd_tfng">${L('🎯 Начать', '🎯 Start')}</button></div>
                <div class="tips-card"><b>Yes / No / Not Given</b><p>${L('Мнение автора', 'The writer’s views')} · ${TF.filter(x => x.v).length} ${L('заданий', 'items')}${best('rd_ynng') ? ` · ${L('лучший', 'best')} ${best('rd_ynng')}%` : ''}</p>
                    <button class="btn-primary" data-ie-train="rd_ynng">${L('🎯 Начать', '🎯 Start')}</button></div>
            </div>`;
    }

    function practiceHtml(api) {
        const { L, h, tx } = api;
        const p = PASSAGES.find(x => x.id === api.view().topic);
        if (p) return `
            <div class="rd-pass-head">
                <button class="btn-secondary" data-ie-topic="">${L('← Все тексты', '← All texts')}</button>
                <span class="badge">${h(p.kind)} · ${L(`~${p.time} мин`, `~${p.time} min`)}</span>
            </div>
            <p class="ie-note">${L('Читай текст и отвечай на вопросы. На телефоне текст сверху, вопросы под ним; на широком экране — рядом. После проверки место каждого ответа подсветится в тексте номером вопроса.',
                'Read the text and answer the questions. On a phone the text is above the questions; on a wide screen they are side by side. After checking, the place of each answer is highlighted in the text with the question number.')}</p>
            ${passageHtml(api, p, { full: true })}`;
        return `
            <p class="ie-lead">${L('Тексты в формате экзамена с вопросами разных типов. На экзамене на текст около 20 минут. Сначала проверь себя, потом смотри разбор: почему ответ такой и где он в тексте.',
                'Exam-style texts with questions of different types. In the exam you have about 20 minutes per text. Check yourself first, then read the explanations: why the answer is what it is and where it is in the text.')}</p>
            ${[['Academic', L('🎓 Academic — длинные научно-популярные тексты', '🎓 Academic: long popular-science texts')],
                ['General Training', L('🏢 General Training — объявления, правила на работе', '🏢 General Training: adverts, workplace rules')]].map(([kind, head]) => `
            <h3 class="ie-h">${head}</h3>
            <div class="gr-topics">${PASSAGES.filter(x => x.kind === kind).map(x => {
                const b = api.best('rd_p_' + x.id), n = x.groups.reduce((s, g) => s + g.items.length, 0);
                return `<button class="gr-topic ie-set" data-ie-topic="${x.id}">
                    <span class="gr-topic-title">📄 ${h(x.title)}</span>
                    <span class="gr-topic-sub">${h(tx(x, 'about'))}</span>
                    <span class="gr-topic-meta">${n} ${L('вопросов', 'questions')} · ~${x.time} ${L('мин', 'min')}${b ? ` · ${L('лучший', 'best')} ${b}%` : ''}</span>
                    <span class="gr-bar"><span class="gr-fill" style="width:${b}%"></span></span></button>`;
            }).join('')}</div>`).join('')}`;
    }

    // ---------- наборы для тренажёра ----------
    function qTF(api, x) {
        const { L, h, tx } = api;
        const labels = x.v ? ['YES', 'NO', 'NOT GIVEN'] : ['TRUE', 'FALSE', 'NOT GIVEN'];
        const ans = ['T', 'F', 'NG'].indexOf(x.a);
        return {
            label: x.v ? L('Мнение автора', 'The writer’s view') : L('Факты текста', 'Facts in the text'),
            task: x.v ? 'Yes / No / Not Given' : 'True / False / Not Given',
            q: `<p class="rd-case-p">📄 ${h(x.p)}</p><p class="rd-case-s">❓ ${h(x.s)}</p>`,
            opts: labels, ans,
            fb: `<p>${h(tx(x, 'why'))}</p>`,
            mist: x.s, right: labels[ans]
        };
    }
    // узнай тип задания по инструкции
    function qKind(api, t) {
        const { L, h, tx } = api;
        const others = api.pick(TYPES.filter(x => x.id !== t.id && !(t.id === 'tfng' && x.id === 'ynng') && !(t.id === 'ynng' && x.id === 'tfng')), 3);
        const opts = api.shuffle([t, ...others]);
        return {
            label: L('Узнай тип задания по инструкции', 'Recognise the type from the instruction'),
            task: L('Типы заданий', 'Question types'),
            q: `<blockquote class="ie-question">${h(t.recognize[0])}</blockquote>`,
            opts: opts.map(x => `${x.title}`), ans: opts.indexOf(t), wide: true,
            fb: `<p><b>${h(t.title)}</b>: ${h(tx(t, 'ru'))}. ${h(tx(t, 'steps')[0])}</p>`,
            mist: t.recognize[0], right: t.title
        };
    }

    window.IELTS_SKILLS = window.IELTS_SKILLS || {};
    window.IELTS_SKILLS.rd = {
        id: 'rd', icon: '📖', title: 'Reading',
        sub: '11 типов заданий, True / False / Not Given, пробные тексты с разбором',
        en: { sub: '11 question types, True / False / Not Given, practice texts with explanations', countLabel: 'Tasks and examples' },
        countLabel: 'Заданий и примеров',
        count: () => TF.length + PASSAGES.reduce((s, p) => s + p.groups.reduce((a, g) => a + g.items.length, 0), 0) + TYPES.reduce((s, t) => s + t.ex.groups.reduce((a, g) => a + g.items.length, 0), 0),
        ui: { subs: [['guide', '📋 О разделе'], ['types', '🧩 Типы заданий'], ['tfng', '⚖️ True / False / NG'], ['practice', '📖 Пробные тексты']] },
        uiEn: { subs: [['guide', '📋 About the test'], ['types', '🧩 Question types'], ['tfng', '⚖️ True / False / NG'], ['practice', '📖 Practice texts']] },
        render: { guide: guideHtml, types: typesHtml, tfng: tfngHtml, practice: practiceHtml },
        units: api => [
            { id: 'rd_tfng', title: 'True / False / Not Given', build: a => a.pick(TF.filter(x => !x.v), 10).map(x => qTF(a, x)) },
            { id: 'rd_ynng', title: 'Yes / No / Not Given', build: a => a.shuffle(TF.filter(x => x.v)).map(x => qTF(a, x)) },
            { id: 'rd_kinds', title: api.L('Узнай тип задания', 'Recognise the question type'), build: a => a.shuffle(TYPES).map(t => qKind(a, t)) }
        ],
        mixBuild: a => a.shuffle([...a.pick(TF.filter(x => !x.v), 6).map(x => qTF(a, x)), ...a.pick(TF.filter(x => x.v), 4).map(x => qTF(a, x)), ...a.pick(TYPES, 4).map(t => qKind(a, t))]),
        progressIds: () => PASSAGES.map(p => 'rd_p_' + p.id),
        _data: { TYPES, TF, PASSAGES }
    };

    // ---------- действия: выбор варианта, ввод, проверка ----------
    const api = () => window.IeltsUI && window.IeltsUI.api;
    const findPass = pid => PASSAGES.find(p => p.id === pid) || (TYPES.find(t => t.ex.id === pid) || {}).ex;
    document.addEventListener('click', ev => {
        const b = ev.target.closest && ev.target.closest('[data-rd-pick],[data-rd-check],[data-rd-reset]');
        if (!b) return;
        if (b.dataset.rdPick) {
            const [pid, n, k] = b.dataset.rdPick.split('|');
            const s = S(pid);
            if (s.done) return;
            s.a[n] = k;
            b.parentElement.querySelectorAll('.rd-opt').forEach(x => x.classList.toggle('sel', x === b));
            return;
        }
        const pid = b.dataset.rdCheck || b.dataset.rdReset;
        const p = findPass(pid);
        if (!p) return;
        const s = S(pid);
        if (b.dataset.rdCheck) {
            // пустые ответы тоже засчитываются как неверные, как на экзамене
            s.done = true;
            const all = numbered(p).flatMap(({ g, items }) => items.map(({ it, n }) => isRight(g, it, s.a[n])));
            const right = all.filter(Boolean).length, pct = Math.round(right / all.length * 100);
            if (PASSAGES.includes(p) && window.IeltsUI.api) window.IeltsUI.api.recordScore('rd_p_' + p.id, pct);
            if (window.Sound) Sound.play(pct >= 70 ? 'done' : 'hint');
            if (window.Daily) for (let i = 0; i < right; i++) Daily.add();
        } else {
            st[pid] = { a: {}, done: false };
        }
        const box = b.closest('.rd-pass');
        const top = box ? box.getBoundingClientRect().top + window.scrollY - 80 : null;
        window.IeltsUI.api.render();
        if (top != null) {
            // после проверки — к первому неверному ответу, после сброса — к началу пассажа
            const first = document.querySelector('.rd-fb.bad');
            if (b.dataset.rdCheck && first) first.scrollIntoView({ block: 'center', behavior: 'smooth' });
            else window.scrollTo({ top, behavior: 'smooth' });
        }
    });
    document.addEventListener('input', ev => {
        const t = ev.target;
        if (!t || !t.dataset || !t.dataset.rdGap) return;
        const [pid, n] = t.dataset.rdGap.split('|');
        S(pid).a[n] = t.value;
    });
})();
