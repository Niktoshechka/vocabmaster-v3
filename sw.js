// sw.js — офлайн-режим VocabMaster.
//
// ВАЖНО: при каждом обновлении файлов приложения (app.js, data.js, style.css, dict/*, articles/* и т.д.)
// увеличивайте номер в CACHE_VERSION. Тогда у пользователей новая версия скачается целиком
// и заменит старую; пока номер тот же, устройство отдаёт файлы из кэша.
// Новый файл, подключённый в index.html через <script>, нужно добавить в APP_SHELL (код) или DATA_FILES (словари и статьи).
const CACHE_VERSION = 'vocabmaster-v3-113';

// Код и оболочка: кладутся в кэш за один раз (или не кладётся ничего), без них приложение не откроется
const APP_SHELL = [
    './',
    './index.html',
    './style.css',
    './app.js',
    './placement.js',
    './synonyms.js',
    './trainers.js',
    './dialog_scenes.js',
    './dialog_chars.js',
    './dialog_scenes_2.js',
    './dialog_scenes_3.js',
    './dialog_tones.js',
    './dialog_scenes_4.js',
    './dialog_scenes_5.js',
    './dialog_scenes_6.js',
    './dialog_scenes_7.js',
    './dialog_scenes_8.js',
    './dialog_ext.js',
    './dialogs.js',
    './grammar_data.js',
    './grammar.js',
    './ielts_w2.js',
    './ielts_sp.js',
    './ielts_sp_bank.js',
    './ielts_w1a.js',
    './ielts_w1g.js',
    './ielts_rd.js',
    './ielts_ls.js',
    './ielts.js',
    './userwords.js',
    './topics_home.js',
    './topics_person.js',
    './topics_food.js',
    './topics_city.js',
    './topics_work.js',
    './topics_leisure.js',
    './audio/manifest.json',
    './audio/words_uk/manifest.json',
    './audio/grammar/manifest.json',
    './audio/ielts/manifest.json',
    './audio/dialogs/manifest.json',
    './audio/listening/manifest.json',
    './topics_world.js',
    './topics_data.js',
    './topics.js',
    './sounds.js',
    './daily.js',
    './review.js',
    './achievements.js',
    './tips.js',
    './firebase-config.js',
    './pro.js',
    './account.js',
    './friends.js',
    './duels.js',
    './chat.js',
    './cards.js',
    './series_data.js',
    './series.js',
    './privacy.html',
    './progress.js',
    './guide.js',
    './theme.js',
    './data.js',
    './verbs.js',
    './manifest.json',
    './icons/icon-192.png',
    './icons/icon-512.png',
    './icons/icon-maskable-512.png',
    './icons/apple-touch-icon.png'
];

// Словари и статьи (около 5,6 МБ): кладутся в кэш следом за оболочкой. Если какой-то файл не скачался,
// установка не срывается: он попадёт в кэш при первой загрузке (см. обработчик fetch).
const DATA_FILES = [
    './assets/dialogs/bg/karl.webp',
    './assets/dialogs/bg/mia.webp',
    './assets/dialogs/bg/max.webp',
    './assets/dialogs/bg/rosa.webp',
    './assets/dialogs/bg/leo.webp',
    './assets/dialogs/bg/sofia.webp',
    './assets/dialogs/bg/kristofer.webp',
    './assets/dialogs/bg/zara.webp',
    './assets/dialogs/bg/robert.webp',
    './assets/dialogs/bg/oliver.webp',
    './assets/dialogs/chars/bo_neutral.webp',
    './assets/dialogs/chars/bo_happy.webp',
    './assets/dialogs/chars/bo_angry.webp',
    './assets/dialogs/chars/bo_sad.webp',
    './assets/dialogs/chars/bo_surprised.webp',
    './assets/dialogs/chars/bo_embarrassed.webp',
    './assets/dialogs/chars/karl_neutral.webp',
    './assets/dialogs/chars/karl_happy.webp',
    './assets/dialogs/chars/karl_angry.webp',
    './assets/dialogs/chars/karl_sad.webp',
    './assets/dialogs/chars/karl_surprised.webp',
    './assets/dialogs/chars/karl_embarrassed.webp',
    './assets/dialogs/chars/mia_neutral.webp',
    './assets/dialogs/chars/mia_happy.webp',
    './assets/dialogs/chars/mia_angry.webp',
    './assets/dialogs/chars/mia_sad.webp',
    './assets/dialogs/chars/mia_surprised.webp',
    './assets/dialogs/chars/mia_embarrassed.webp',
    './assets/dialogs/chars/max_neutral.webp',
    './assets/dialogs/chars/max_happy.webp',
    './assets/dialogs/chars/max_angry.webp',
    './assets/dialogs/chars/max_sad.webp',
    './assets/dialogs/chars/max_surprised.webp',
    './assets/dialogs/chars/max_embarrassed.webp',
    './assets/dialogs/chars/rosa_neutral.webp',
    './assets/dialogs/chars/rosa_happy.webp',
    './assets/dialogs/chars/rosa_angry.webp',
    './assets/dialogs/chars/rosa_sad.webp',
    './assets/dialogs/chars/rosa_surprised.webp',
    './assets/dialogs/chars/rosa_embarrassed.webp',
    './assets/dialogs/chars/leo_neutral.webp',
    './assets/dialogs/chars/leo_happy.webp',
    './assets/dialogs/chars/leo_angry.webp',
    './assets/dialogs/chars/leo_sad.webp',
    './assets/dialogs/chars/leo_surprised.webp',
    './assets/dialogs/chars/leo_embarrassed.webp',
    './assets/dialogs/chars/sofia_neutral.webp',
    './assets/dialogs/chars/sofia_happy.webp',
    './assets/dialogs/chars/sofia_angry.webp',
    './assets/dialogs/chars/sofia_sad.webp',
    './assets/dialogs/chars/sofia_surprised.webp',
    './assets/dialogs/chars/sofia_embarrassed.webp',
    './assets/dialogs/chars/kristofer_neutral.webp',
    './assets/dialogs/chars/kristofer_happy.webp',
    './assets/dialogs/chars/kristofer_angry.webp',
    './assets/dialogs/chars/kristofer_sad.webp',
    './assets/dialogs/chars/kristofer_surprised.webp',
    './assets/dialogs/chars/kristofer_embarrassed.webp',
    './assets/dialogs/chars/zara_neutral.webp',
    './assets/dialogs/chars/zara_happy.webp',
    './assets/dialogs/chars/zara_angry.webp',
    './assets/dialogs/chars/zara_sad.webp',
    './assets/dialogs/chars/zara_surprised.webp',
    './assets/dialogs/chars/zara_embarrassed.webp',
    './assets/dialogs/chars/robert_neutral.webp',
    './assets/dialogs/chars/robert_happy.webp',
    './assets/dialogs/chars/robert_angry.webp',
    './assets/dialogs/chars/robert_sad.webp',
    './assets/dialogs/chars/robert_surprised.webp',
    './assets/dialogs/chars/robert_embarrassed.webp',
    './assets/dialogs/chars/oliver_neutral.webp',
    './assets/dialogs/chars/oliver_happy.webp',
    './assets/dialogs/chars/oliver_angry.webp',
    './assets/dialogs/chars/oliver_sad.webp',
    './assets/dialogs/chars/oliver_surprised.webp',
    './assets/dialogs/chars/oliver_embarrassed.webp',
    './dict/adverbs/dict_adv_a1.js',
    './dict/adverbs/dict_adv_a2.js',
    './dict/adverbs/dict_adv_b1.js',
    './dict/adverbs/dict_adv_b2.js',
    './dict/adverbs/dict_adv_c1.js',
    './dict/adverbs/dict_adv_c2.js',
    './dict/adjectives/dict_adj_a1.js',
    './dict/adjectives/dict_adj_a2.js',
    './dict/adjectives/dict_adj_b1.js',
    './dict/adjectives/dict_adj_b2.js',
    './dict/adjectives/dict_adj_c1.js',
    './dict/adjectives/dict_adj_c2.js',
    './dict/nouns/dict_nouns_a1_1.js',
    './dict/nouns/dict_nouns_a2_1.js',
    './dict/nouns/dict_nouns_b1_1.js',
    './dict/nouns/dict_nouns_b2_1.js',
    './dict/nouns/dict_nouns_c1.js',
    './dict/nouns/dict_nouns_c2.js',
    './dict/verbs/dict_verbs_a1.js',
    './dict/verbs/dict_verbs_a2.js',
    './dict/verbs/dict_verbs_b1.js',
    './dict/verbs/dict_verbs_b2.js',
    './dict/verbs/dict_verbs_c1.js',
    './dict/verbs/dict_verbs_c2.js',
    './dict/collocations/dict_collocations_a1.js',
    './dict/collocations/dict_collocations_a2.js',
    './dict/collocations/dict_collocations_b1.js',
    './dict/collocations/dict_collocations_b2.js',
    './dict/idioms/dict_idioms_a2.js',
    './dict/idioms/dict_idioms_b1.js',
    './dict/idioms/dict_idioms_b2.js',
    './dict/ielts/dict_ielts_a2.js',
    './dict/ielts/dict_ielts_b1.js',
    './dict/ielts/dict_ielts_b2.js',
    './dict/ielts/dict_ielts_c1.js',
    './dict/ielts/dict_ielts_c2.js',
    './articles/articles_a1.js',
    './articles/articles_a2.js',
    './articles/articles_b1.js',
    './articles/articles_b2.js',
    './articles/articles_c1.js',
    './articles/articles_c2.js'
];

// Установка: оболочка обязательно, словари по возможности
self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(CACHE_VERSION).then(async (cache) => {
            await cache.addAll(APP_SHELL.map(url => new Request(url, { cache: 'reload' })));
            await Promise.allSettled(DATA_FILES.map(url => cache.add(new Request(url, { cache: 'reload' }))));
        }).then(() => self.skipWaiting())
    );
});

// Активация: удаляем кэши старых версий
self.addEventListener('activate', (event) => {
    event.waitUntil(
        caches.keys()
            // офлайн-озвучка тем живёт в своём кэше (topics.js), его не трогаем; старые версии этого кэша удаляем
            .then(keys => Promise.all(keys.filter(k => k !== CACHE_VERSION && k !== 'vm-audio-2').map(k => caches.delete(k))))
            .then(() => self.clients.claim())
    );
});

// Запросы: свои файлы из кэша; если файла там нет, берём из сети и докладываем в кэш (на случай, если
// предзагрузка что-то пропустила). Внешние API (переводчик, словарь) идут напрямую в сеть.
self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;

    const url = new URL(req.url);
    if (url.origin !== self.location.origin) return;

    event.respondWith(
        caches.match(req, { ignoreSearch: true }).then(cached => {
            // Safari проигрывает аудио только по частям (Range), поэтому из кэша тоже отдаём часть (206)
            const range = cached && /^bytes=(\d+)-(\d*)$/.exec(req.headers.get('range') || '');
            if (range) {
                return cached.arrayBuffer().then(buf => {
                    const from = Number(range[1]);
                    const to = range[2] ? Math.min(Number(range[2]), buf.byteLength - 1) : buf.byteLength - 1;
                    return new Response(buf.slice(from, to + 1), {
                        status: 206,
                        headers: {
                            'Content-Type': cached.headers.get('Content-Type') || 'audio/mpeg',
                            'Content-Range': `bytes ${from}-${to}/${buf.byteLength}`,
                            'Content-Length': String(to - from + 1)
                        }
                    });
                });
            }
            if (cached) return cached;
            return fetch(req).then(res => {
                if (res && res.ok && res.type === 'basic') {
                    const copy = res.clone();
                    event.waitUntil(caches.open(CACHE_VERSION).then(c => c.put(req, copy)).catch(() => {}));
                }
                return res;
            }).catch(() => {
                // Нет сети и файла нет в кэше: для переходов по страницам отдаём главную
                if (req.mode === 'navigate') return caches.match('./index.html');
                return Response.error();
            });
        })
    );
});
