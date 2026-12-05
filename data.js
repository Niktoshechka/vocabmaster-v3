// data.js — База слов (Этап 2: 2 примера с переводом + Word Families) и текстов

// Версия базы: увеличивайте на 1, когда добавляете новые слова/тексты/глаголы.
// Новые элементы подтянутся у пользователя сами, его прогресс не изменится.
const DATA_VERSION = 31;

const BASE_WORDS = [
    {
        id: "w_1",
        word: "achieve",
        transcription: "/əˈtʃiːv/",
        translation: "достигать, добиваться",
        level: "A2",
        category: "verb",
        status: 0,
        examples: [
            { en: "She worked hard to achieve her goals.", ru: "Она усердно работала, чтобы достичь своих целей." },
            { en: "You can achieve anything if you stay consistent.", ru: "Ты можешь добиться чего угодно, если будешь последовательным." }
        ],
        family: [
            { word: "achievement", pos: "noun", translation: "достижение" },
            { word: "achievable", pos: "adj", translation: "достижимый" },
            { word: "achiever", pos: "noun", translation: "человек, добивающийся успеха" }
        ]
    },
    {
        id: "w_2",
        word: "reliable",
        transcription: "/rɪˈlaɪəbl/",
        translation: "надёжный",
        level: "B1",
        category: "adjective",
        status: 0,
        examples: [
            { en: "He is a very reliable friend who always keeps his word.", ru: "Он очень надёжный друг, который всегда держит своё слово." },
            { en: "We need a reliable source of information before making a decision.", ru: "Нам нужен надёжный источник информации перед принятием решения." }
        ],
        family: [
            { word: "rely", pos: "verb", translation: "полагаться, доверять" },
            { word: "reliability", pos: "noun", translation: "надёжность" },
            { word: "reliably", pos: "adv", translation: "надёжно, достоверно" },
            { word: "unreliable", pos: "adj", translation: "ненадёжный" }
        ]
    },
    {
        id: "w_3",
        word: "increase",
        transcription: "/ɪnˈkriːs/",
        translation: "увеличивать(ся), расти",
        level: "B1",
        category: "verb",
        status: 0,
        examples: [
            { en: "Regular practice will significantly increase your vocabulary.", ru: "Регулярная практика значительно увеличит твой словарный запас." },
            { en: "The company plans to increase production next year.", ru: "Компания планирует увеличить производство в следующем году." }
        ],
        family: [
            { word: "increase", pos: "noun", translation: "рост, увеличение" },
            { word: "increased", pos: "adj", translation: "увеличенный, возросший" },
            { word: "increasing", pos: "adj", translation: "возрастающий" },
            { word: "increasingly", pos: "adv", translation: "всё больше и больше" }
        ]
    },
    {
        id: "w_4",
        word: "beauty",
        transcription: "/ˈbjuːti/",
        translation: "красота",
        level: "A2",
        category: "noun",
        status: 0,
        examples: [
            { en: "They stopped to admire the beauty of the mountain landscape.", ru: "Они остановились, чтобы полюбоваться красотой горного пейзажа." },
            { en: "The beauty of this method lies in its simplicity.", ru: "Прелесть этого метода заключается в его простоте." }
        ],
        family: [
            { word: "beautify", pos: "verb", translation: "украшать, делать красивым" },
            { word: "beautiful", pos: "adj", translation: "красивый, прекрасный" },
            { word: "beautifully", pos: "adv", translation: "красиво, прекрасно" }
        ]
    },
    {
        id: "w_5",
        word: "make a decision",
        transcription: "/meɪk ə dɪˈsɪʒn/",
        translation: "принять решение",
        level: "B1",
        category: "collocation",
        status: 0,
        examples: [
            { en: "It is time to make a decision about your future career.", ru: "Пришло время принять решение о твоей будущей карьере." },
            { en: "She hesitated before making a final decision.", ru: "Она колебалась, прежде чем принять окончательное решение." }
        ],
        family: [
            { word: "decide", pos: "verb", translation: "решать" },
            { word: "decision", pos: "noun", translation: "решение" },
            { word: "decisive", pos: "adj", translation: "решительный" },
            { word: "decisively", pos: "adv", translation: "решительно" }
        ]
    },
    {
        id: "w_6",
        word: "break the ice",
        transcription: "/breɪk ði aɪs/",
        translation: "разрядить обстановку, начать общение",
        level: "B2",
        category: "idiom",
        status: 0,
        examples: [
            { en: "He told a funny joke to break the ice at the meeting.", ru: "Он рассказал смешную шутку, чтобы разрядить обстановку на встрече." },
            { en: "Playing a quick game is a great way to break the ice with new students.", ru: "Быстрая игра — отличный способ растопить лёд в общении с новыми учениками." }
        ],
        family: []
    },
    {
        id: "w_7",
        word: "ubiquitous",
        transcription: "/juːˈbɪkwɪtəs/",
        translation: "вездесущий, повсеместный",
        level: "C1",
        category: "ielts",
        status: 0,
        examples: [
            { en: "Smartphones have become ubiquitous in modern society.", ru: "Смартфоны стали повсеместными в современном обществе." },
            { en: "Coffee shops are ubiquitous in almost every major city.", ru: "Кофейни встречаются на каждом шагу почти в любом крупном городе." }
        ],
        family: [
            { word: "ubiquity", pos: "noun", translation: "повсеместность" },
            { word: "ubiquitously", pos: "adv", translation: "повсеместно" }
        ]
    },
    {
        id: "w_8",
        word: "mitigate",
        transcription: "/ˈmɪtɪɡeɪt/",
        translation: "смягчать, уменьшать (вред/риск)",
        level: "C1",
        category: "ielts",
        status: 0,
        examples: [
            { en: "Planting trees helps mitigate the effects of climate change.", ru: "Посадка деревьев помогает смягчить последствия изменения климата." },
            { en: "New safety measures were introduced to mitigate potential risks.", ru: "Новые меры безопасности были введены для снижения потенциальных рисков." }
        ],
        family: [
            { word: "mitigation", pos: "noun", translation: "смягчение, уменьшение" },
            { word: "mitigating", pos: "adj", translation: "смягчающий (обстоятельства)" }
        ]
    },
    {
        id: "w_9",
        word: "ephemeral",
        transcription: "/ɪˈfemərəl/",
        translation: "мимолётный, недолговечный",
        level: "C2",
        category: "adjective",
        status: 0,
        examples: [
            { en: "Fame in the internet age can be very ephemeral.", ru: "Слава в эпоху интернета может быть очень мимолётной." },
            { en: "Cherry blossoms are celebrated for their ephemeral beauty.", ru: "Цветение сакуры ценится за свою недолговечную красоту." }
        ],
        family: [
            { word: "ephemerally", pos: "adv", translation: "мимолётно" },
            { word: "ephemerality", pos: "noun", translation: "мимолётность, бренность" }
        ]
    },
    {
        id: "w_10",
        word: "opportunity",
        transcription: "/ˌɒpəˈtjuːnəti/",
        translation: "возможность, удобный случай",
        level: "A2",
        category: "noun",
        status: 0,
        examples: [
            { en: "This trip is a great opportunity to practice spoken English.", ru: "Эта поездка — отличная возможность попрактиковать разговорный английский." },
            { en: "Don't miss the opportunity to learn something new every day.", ru: "Не упускай возможность узнавать что-то новое каждый день." }
        ],
        family: [
            { word: "opportune", pos: "adj", translation: "своевременный, удачный" },
            { word: "opportunistic", pos: "adj", translation: "использующий любую возможность" }
        ]
    },
    {
        id: "w_11",
        word: "happy",
        transcription: "/ˈhæpi/",
        translation: "счастливый, довольный",
        level: "A1",
        category: "adjective",
        status: 0,
        examples: [
            { en: "I am happy to see you.", ru: "Я рад тебя видеть." },
            { en: "She looks happy today.", ru: "Сегодня она выглядит счастливой." }
        ],
        family: [
            { word: "happiness", pos: "noun", translation: "счастье" },
            { word: "happily", pos: "adv", translation: "счастливо, с радостью" },
            { word: "unhappy", pos: "adj", translation: "несчастный" }
        ]
    },
    {
        id: "w_12",
        word: "water",
        transcription: "/ˈwɔːtər/",
        translation: "вода",
        level: "A1",
        category: "noun",
        status: 0,
        examples: [
            { en: "Can I have a glass of water?", ru: "Можно мне стакан воды?" },
            { en: "Drink more water every day.", ru: "Пей больше воды каждый день." }
        ],
        family: [
            { word: "watery", pos: "adj", translation: "водянистый" },
            { word: "waterproof", pos: "adj", translation: "водонепроницаемый" }
        ]
    },
    {
        id: "w_13",
        word: "quickly",
        transcription: "/ˈkwɪkli/",
        translation: "быстро",
        level: "A1",
        category: "adverb",
        status: 0,
        examples: [
            { en: "He ran quickly to the station.", ru: "Он быстро побежал на станцию." },
            { en: "Please answer quickly.", ru: "Пожалуйста, отвечай быстро." }
        ],
        family: [
            { word: "quick", pos: "adj", translation: "быстрый" },
            { word: "quickness", pos: "noun", translation: "быстрота" }
        ]
    },
    {
        id: "w_14",
        word: "usually",
        transcription: "/ˈjuːʒuəli/",
        translation: "обычно",
        level: "A2",
        category: "adverb",
        status: 0,
        examples: [
            { en: "I usually wake up at seven.", ru: "Я обычно просыпаюсь в семь." },
            { en: "She usually walks to work.", ru: "Она обычно ходит на работу пешком." }
        ],
        family: [
            { word: "usual", pos: "adj", translation: "обычный" },
            { word: "unusual", pos: "adj", translation: "необычный" },
            { word: "unusually", pos: "adv", translation: "необычно" }
        ]
    },
    {
        id: "w_15",
        word: "fortunately",
        transcription: "/ˈfɔːrtʃənətli/",
        translation: "к счастью",
        level: "B1",
        category: "adverb",
        status: 0,
        examples: [
            { en: "Fortunately, nobody was hurt in the accident.", ru: "К счастью, в аварии никто не пострадал." },
            { en: "Fortunately, we arrived before the rain.", ru: "К счастью, мы приехали до дождя." }
        ],
        family: [
            { word: "fortune", pos: "noun", translation: "удача, состояние" },
            { word: "fortunate", pos: "adj", translation: "удачливый" },
            { word: "unfortunately", pos: "adv", translation: "к сожалению" }
        ]
    },
    {
        id: "w_16",
        word: "hardly",
        transcription: "/ˈhɑːrdli/",
        translation: "едва, почти не",
        level: "B1",
        category: "adverb",
        status: 0,
        examples: [
            { en: "I could hardly hear what he said.", ru: "Я едва мог расслышать, что он сказал." },
            { en: "She hardly ever eats sweets.", ru: "Она почти никогда не ест сладкое." }
        ],
        family: [
            { word: "hard", pos: "adj", translation: "трудный, твёрдый" },
            { word: "hardness", pos: "noun", translation: "твёрдость" }
        ]
    }
];

// Умное объединение словарей без потери примеров при совпадении слов
function mergeDictionaries(...lists) {
    const result = [];
    const indexMap = new Map();

    lists.flat().forEach(item => {
        if (!item || !item.word) return;
        const key = `${item.word.toLowerCase().trim()}_${item.level}_${item.category}`;

        if (!indexMap.has(key)) {
            const copy = {
                ...item,
                examples: Array.isArray(item.examples) ? [...item.examples] : [],
                family: Array.isArray(item.family) ? [...item.family] : []
            };
            indexMap.set(key, copy);
            result.push(copy);
        } else {
            const existing = indexMap.get(key);
            if (Array.isArray(item.examples)) {
                item.examples.forEach(ex => {
                    if (!existing.examples.some(e => e.en === ex.en)) {
                        existing.examples.push(ex);
                    }
                });
            }
            if (Array.isArray(item.family)) {
                item.family.forEach(fam => {
                    if (!existing.family.some(f => f.word === fam.word)) {
                        existing.family.push(fam);
                    }
                });
            }
        }
    });

    return result;
}

// Объединяем базовые слова и все подключённые внешние словари (dict_verbs_a1.js и др.)
const INITIAL_WORDS = mergeDictionaries(
    BASE_WORDS,
    window.EXTRA_DICTIONARIES || []
);

const BASE_ARTICLES = [
    {
        id: "art_3",
        title: "A Day at the Market",
        level: "A2",
        category: "Story",
        content: "On Saturday morning, Anna goes to the market near her house. She usually buys fresh fruit, vegetables and a bottle of water. The seller is a happy old man who always smiles. Anna talks to him for a few minutes and then walks home quickly because she wants to cook a big lunch for her family."
    },
    {
        id: "art_1",
        title: "The Power of Micro-Habits",
        level: "B1",
        category: "Article",
        content: "Many people fail to achieve their goals because they try to change everything at once. Instead of making massive changes, experts suggest focusing on micro-habits. A micro-habit is a small action that takes less than two minutes to complete. Over time, these tiny steps build momentum and lead to reliable, long-term results."
    },
    {
        id: "art_2",
        title: "Urbanization and Modern Cities",
        level: "C1",
        category: "IELTS Reading",
        content: "As technology has become ubiquitous, remote work has reshaped urban planning. Megacities are now attempting to mitigate traffic congestion and pollution by creating sustainable green zones. However, economists argue that the ephemeral nature of modern tech trends makes long-term infrastructure investment a complex challenge."
    }
];

// Объединяем базовые тексты и все подключённые внешние подборки
const INITIAL_ARTICLES = [
    ...BASE_ARTICLES,
    ...(window.EXTRA_ARTICLES || [])
];