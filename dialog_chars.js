// dialog_chars.js — 10 персонажей «Диалогов»: внешность (SVG), лор, темы, уровни, фоны (VocabMaster)
// Всё рисуется кодом (без картинок, работает офлайн). Подключается перед dialogs.js.
// Новый персонаж: добавить запись в CHARS (info + art) и фон в BG, затем сцены с npc: '<id>' в dialog_scenes*.js.
(function () {
    'use strict';
    const DARK = '#2d2a32';

    // ---------- паспорта персонажей ----------
    // levels: уровни, на которых персонаж говорит; topics: чем живёт; lore: короткая история
    const INFO = {
        mia: { name: 'Мия', role: 'Бариста и продавщица', emoji: '☕', levels: ['A1', 'A2', 'B1', 'B2'],
            topics: ['еда и напитки', 'магазины', 'повседневные покупки'],
            lore: 'Мия варит лучший флэт-уайт в городе, а по субботам помогает в обувном магазине. Знает вкусы всех постоянных гостей и любит, когда с ней вежливы.' },
        max: { name: 'Макс', role: 'Фитнес-тренер', emoji: '🏋️', levels: ['A1', 'A2', 'B1', 'C1'],
            topics: ['спорт', 'привычки', 'знакомства', 'здоровый образ жизни'],
            lore: 'Макс бегает марафоны и верит, что любое дело начинается с первого шага. Первым здоровается со всеми в зале и терпеливо поправляет новичков.' },
        rosa: { name: 'Роза', role: 'Бабушка-соседка', emoji: '🧶', levels: ['A2', 'B1', 'B2', 'C1'],
            topics: ['дом и семья', 'соседи', 'городская жизнь', 'традиции'],
            lore: 'Роза 40 лет живёт в одном доме и знает про него всё. Вяжет шарфы, печёт пироги и иногда теряется в новых районах, но всегда благодарит за помощь.' },
        leo: { name: 'Лео', role: 'Работник вокзала и путешественник', emoji: '🚆', levels: ['A2', 'B1', 'B2', 'C1'],
            topics: ['путешествия', 'вокзалы и отели', 'расписания', 'бронирование'],
            lore: 'Лео объехал 30 стран с одним рюкзаком, а теперь продаёт билеты и заселяет гостей в отеле. Его любимая фраза: «Дорога учит лучше школы».' },
        sofia: { name: 'София', role: 'Биолог', emoji: '🌿', levels: ['A2', 'B1', 'B2', 'C1'],
            topics: ['природа', 'экология', 'растения', 'здоровье'],
            lore: 'София выращивает редкие растения в своей теплице и учит людей сортировать мусор. Считает, что здоровье человека начинается с чистого воздуха и хорошего завтрака.' },
        kristofer: { name: 'Кристофер', role: 'Автомеханик', emoji: '🔧', levels: ['A2', 'B1', 'B2', 'C1'],
            topics: ['транспорт', 'машины и мотоциклы', 'техника', 'инструменты и оборудование'],
            lore: 'Кристофер с детства разбирает всё, что вертится: от велосипедов до самолётных двигателей. В его сервисе всегда пахнет маслом и кофе, а на стене висят любимые гаечные ключи.' },
        karl: { name: 'Карл', role: 'Программист', emoji: '💻', levels: ['A2', 'B1', 'B2', 'C1'],
            topics: ['компьютеры', 'телефоны и приложения', 'интернет', 'безопасность в сети'],
            lore: 'Карл пишет приложения ночью и спит днём, а соседи знают его по любимой громкой музыке. Объясняет сложное простыми словами, если не перебивать.' },
        zara: { name: 'Зара', role: 'Художница', emoji: '🎨', levels: ['A2', 'B1', 'B2', 'C1'],
            topics: ['искусство', 'музыка и мода', 'выставки', 'творчество'],
            lore: 'Зара выставляется в галереях двух континентов и красит волосы под цвет новой картины. Любит честное мнение и терпеть не может фразу «мой ребёнок так же нарисует».' },
        robert: { name: 'Роберт', role: 'Директор по персоналу', emoji: '💼', levels: ['B1', 'B2', 'C1'],
            topics: ['работа и карьера', 'собеседования', 'бизнес', 'деньги'],
            lore: 'Роберт провёл больше тысячи собеседований и за минуту видит, готов ли человек к работе. Строг, но справедлив и ценит уверенность без хвастовства.' },
        oliver: { name: 'Профессор Оливер', role: 'Историк', emoji: '📚', levels: ['B2', 'C1'],
            topics: ['история', 'культура', 'идеи и споры', 'общество'],
            lore: 'Оливер преподаёт 45 лет и до сих пор спорит с учениками, получая от этого удовольствие. Уважает аргументы и не любит громких слов без доказательств.' },
        bo: { name: 'Бо', role: 'Это вы', emoji: '🐻', levels: [], topics: [], lore: 'Ваш аватар в диалогах.' }
    };

    // ---------- внешность ----------
    // Каждая функция возвращает слои: back (за головой), body (одежда), front (волосы, головные уборы), over (поверх лица)
    const glasses = (c, fill) => `<circle cx="44" cy="58" r="11.5" fill="${fill || 'rgba(255,255,255,.25)'}" stroke="${c}" stroke-width="2.6"/>
        <circle cx="76" cy="58" r="11.5" fill="${fill || 'rgba(255,255,255,.25)'}" stroke="${c}" stroke-width="2.6"/><path d="M55.5 57 L64.5 57" stroke="${c}" stroke-width="2.6"/>`;
    const torso = (fill) => `<path d="M8 150 Q10 108 60 102 Q110 108 112 150 Z" fill="${fill}"/>`;

    const ART = {
        mia: { skin: '#ffd9b8',
            back: '<ellipse cx="60" cy="58" rx="45" ry="46" fill="#7a3f22"/><circle cx="60" cy="13" r="15" fill="#7a3f22"/>',
            body: torso('#3bbfa6') + '<path d="M32 150 L38 114 Q60 126 82 114 L88 150 Z" fill="#fff"/><path d="M38 114 L44 104 M82 114 L76 104" stroke="#fff" stroke-width="5" stroke-linecap="round"/>',
            front: '<path d="M22 58 Q28 24 60 24 Q92 24 98 58 Q80 40 60 42 Q40 40 22 58 Z" fill="#7a3f22"/><circle cx="92" cy="30" r="5" fill="#ff7b9c"/>', over: '' },
        max: { skin: '#d9a066',
            back: '',
            body: torso('#d9a066') + '<path d="M34 150 Q34 114 46 106 L74 106 Q86 114 86 150 Z" fill="#ff9f1c"/><path d="M52 124 h16" stroke="#fff" stroke-width="4" stroke-linecap="round"/>',
            front: '<path d="M22 50 Q28 18 60 18 Q92 18 98 50 Q60 32 22 50 Z" fill="#1a1a1a"/><path d="M20 46 Q60 28 100 46 L100 56 Q60 38 20 56 Z" fill="#ff5a36"/>', over: '' },
        rosa: { skin: '#f1cfae',
            back: '<ellipse cx="60" cy="56" rx="44" ry="46" fill="#cfd3da"/><circle cx="60" cy="13" r="15" fill="#cfd3da"/>',
            body: torso('#9b6bd1') + '<path d="M44 104 L60 126 L76 104 Z" fill="#f7efe3"/><circle cx="60" cy="134" r="3" fill="#fff"/><circle cx="60" cy="144" r="3" fill="#fff"/>',
            front: '<path d="M22 56 Q30 26 60 26 Q90 26 98 56 Q80 42 60 44 Q40 42 22 56 Z" fill="#cfd3da"/>', over: glasses('#c58a1a') },
        leo: { skin: '#e8b48a',
            back: '',
            body: torso('#3b82f6') + '<path d="M32 112 L38 150 M88 112 L82 150" stroke="#f5b400" stroke-width="8"/>',
            front: '<path d="M19 54 Q20 14 60 14 Q100 14 101 54 Q60 42 19 54 Z" fill="#e5483a"/><path d="M68 50 Q102 42 116 56 Q92 62 68 56 Z" fill="#b8322a"/><circle cx="60" cy="30" r="6" fill="#fff"/>', over: '' },
        sofia: { skin: '#b9794a',
            back: '<circle cx="60" cy="50" r="48" fill="#2a1a14"/>',
            body: torso('#f4fbf6') + '<path d="M46 104 L60 128 L74 104 Z" fill="#3aa65a"/>',
            front: '<path d="M24 56 Q30 26 60 26 Q90 26 96 56 Q78 40 60 42 Q42 40 24 56 Z" fill="#2a1a14"/><path d="M60 8 L60 28" stroke="#3a9a4a" stroke-width="4" stroke-linecap="round"/><path d="M60 16 Q42 4 36 16 Q50 26 60 16 Z" fill="#4cc261"/><path d="M60 14 Q78 0 86 12 Q72 24 60 14 Z" fill="#6fd67f"/>',
            over: glasses('#2d6b3d') },
        kristofer: { skin: '#e8b890',
            back: '',
            body: torso('#2f6bb3') + '<path d="M30 150 L36 112 M90 150 L84 112" stroke="#f2a33a" stroke-width="8" stroke-linecap="round"/><rect x="48" y="124" width="24" height="16" rx="3" fill="#24558f"/>',
            front: '<path d="M20 50 Q22 20 60 20 Q98 20 100 50 Q60 36 20 50 Z" fill="#e0452f"/><circle cx="101" cy="46" r="7" fill="#e0452f"/><path d="M24 54 Q26 38 36 36" stroke="#4a2c17" stroke-width="5" fill="none" stroke-linecap="round"/>',
            over: '<path d="M38 80 Q48 70 60 76 Q72 70 82 80 Q74 91 60 83 Q46 91 38 80 Z" fill="#3a2212"/><path d="M82 66 q6 -4 11 0" stroke="#555" stroke-width="3.5" opacity=".6" stroke-linecap="round" fill="none"/>' },
        karl: { skin: '#ffdcb8',
            back: '<path d="M18 62 Q60 -12 102 62" stroke="#2b2b33" stroke-width="6" fill="none" stroke-linecap="round"/>',
            body: torso('#7c5cff') + '<path d="M50 108 L52 130 M70 108 L68 130" stroke="#e6e0ff" stroke-width="3" stroke-linecap="round"/>',
            front: '<path d="M24 54 L30 28 L42 40 L52 18 L62 38 L74 18 L82 40 L94 26 L98 54 Q78 42 60 44 Q42 42 24 54 Z" fill="#1f2430"/><rect x="10" y="54" width="14" height="26" rx="6" fill="#ff4d6d"/><rect x="96" y="54" width="14" height="26" rx="6" fill="#ff4d6d"/>',
            over: '<rect x="31" y="47" width="26" height="22" rx="5" fill="rgba(160,210,255,.28)" stroke="#222" stroke-width="3"/><rect x="63" y="47" width="26" height="22" rx="5" fill="rgba(160,210,255,.28)" stroke="#222" stroke-width="3"/><path d="M57 56 L63 56" stroke="#222" stroke-width="3"/>' },
        zara: { skin: '#8d5a3b',
            back: '<path d="M14 104 Q4 40 60 16 Q116 40 106 104 Q98 112 92 96 L28 96 Q22 112 14 104 Z" fill="#1fb5a6"/>',
            body: torso('#ffd23f') + '<circle cx="36" cy="128" r="5" fill="#3b82f6"/><circle cx="84" cy="136" r="4" fill="#e63b60"/><circle cx="70" cy="120" r="3" fill="#7c5cff"/>',
            front: '<path d="M22 58 Q34 22 70 26 Q94 30 98 58 Q76 36 40 46 Z" fill="#1fb5a6"/><ellipse cx="70" cy="22" rx="30" ry="12" transform="rotate(-12 70 22)" fill="#e63b60"/><circle cx="86" cy="10" r="3.5" fill="#e63b60"/>', over: '' },
        robert: { skin: '#e0ac85',
            back: '',
            body: torso('#243b6b') + '<path d="M44 104 L60 134 L76 104 Z" fill="#fff"/><path d="M56 112 L64 112 L66 142 L60 148 L54 142 Z" fill="#d7263d"/>',
            front: '<path d="M22 56 Q26 20 62 20 Q96 22 98 56 Q80 34 56 38 Q36 40 22 56 Z" fill="#4b4b55"/><path d="M32 46 h20 M68 46 h20" stroke="#4b4b55" stroke-width="5" stroke-linecap="round"/>', over: '' },
        oliver: { skin: '#f1d0b0',
            back: '<circle cx="20" cy="58" r="17" fill="#f4f4f4"/><circle cx="100" cy="58" r="17" fill="#f4f4f4"/>',
            body: torso('#8b5a2b') + '<path d="M48 110 L60 118 L48 126 Z M72 110 L60 118 L72 126 Z" fill="#c0392b"/><circle cx="60" cy="118" r="4" fill="#a02d20"/>',
            front: '<path d="M20 52 Q22 16 60 16 Q98 16 100 52 Q80 32 60 36 Q40 32 20 52 Z" fill="#f4f4f4" stroke="#d9d9d9" stroke-width="2"/><path d="M24 72 Q26 114 60 118 Q94 114 96 72 Q84 94 60 94 Q36 94 24 72 Z" fill="#f4f4f4" stroke="#d9d9d9" stroke-width="2"/>',
            over: '<ellipse cx="44" cy="60" rx="11" ry="8" fill="none" stroke="#6b5a4a" stroke-width="2.5"/><ellipse cx="76" cy="60" rx="11" ry="8" fill="none" stroke="#6b5a4a" stroke-width="2.5"/><path d="M55 59 L65 59" stroke="#6b5a4a" stroke-width="2.5"/>' },
        bo: { skin: '#9ec1ff', bear: true,
            back: '<circle cx="22" cy="30" r="15" fill="#6d93e6"/><circle cx="98" cy="30" r="15" fill="#6d93e6"/><circle cx="22" cy="30" r="8" fill="#c9dbff"/><circle cx="98" cy="30" r="8" fill="#c9dbff"/>',
            body: torso('#ffd166') + '<path d="M44 104 L60 120 L76 104" stroke="#e6b13a" stroke-width="4" fill="none"/>',
            front: '<ellipse cx="60" cy="78" rx="22" ry="16" fill="#dbe8ff"/><ellipse cx="60" cy="72" rx="6" ry="4" fill="#2d2a32"/>', over: '' }
    };

    // Лица по эмоциям (глаза, брови, рот): общие для всех персонажей
    function faceParts(emotion) {
        const e = emotion || 'neutral';
        let eyes = `<circle cx="44" cy="58" r="5" fill="${DARK}"/><circle cx="76" cy="58" r="5" fill="${DARK}"/>
                    <circle cx="45.5" cy="56.5" r="1.6" fill="#fff"/><circle cx="77.5" cy="56.5" r="1.6" fill="#fff"/>`;
        let brows = `<path d="M35 47 L53 47 M67 47 L85 47" stroke="${DARK}" stroke-width="3" stroke-linecap="round"/>`;
        let mouth = `<path d="M50 86 L70 86" stroke="${DARK}" stroke-width="3.5" stroke-linecap="round" fill="none"/>`;
        let extra = '';
        if (e === 'happy') {
            eyes = `<path d="M37 60 Q44 51 51 60 M69 60 Q76 51 83 60" stroke="${DARK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
            brows = `<path d="M35 44 Q44 40 53 44 M67 44 Q76 40 85 44" stroke="${DARK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
            mouth = `<path d="M44 80 Q60 102 76 80 Z" fill="#7a2f3a" stroke="${DARK}" stroke-width="2.5" stroke-linejoin="round"/><path d="M50 87 Q60 95 70 87" fill="#ff8a9a" stroke="none"/>`;
            extra = '<ellipse cx="34" cy="74" rx="7" ry="4.5" fill="#ff8aa0" opacity=".55"/><ellipse cx="86" cy="74" rx="7" ry="4.5" fill="#ff8aa0" opacity=".55"/>';
        } else if (e === 'surprised') {
            eyes = `<circle cx="44" cy="58" r="8.5" fill="#fff" stroke="${DARK}" stroke-width="2.5"/><circle cx="76" cy="58" r="8.5" fill="#fff" stroke="${DARK}" stroke-width="2.5"/>
                    <circle cx="44" cy="58" r="3.4" fill="${DARK}"/><circle cx="76" cy="58" r="3.4" fill="${DARK}"/>`;
            brows = `<path d="M34 39 Q44 33 54 39 M66 39 Q76 33 86 39" stroke="${DARK}" stroke-width="3" fill="none" stroke-linecap="round"/>`;
            mouth = `<ellipse cx="60" cy="90" rx="7" ry="9" fill="#7a2f3a" stroke="${DARK}" stroke-width="2.5"/>`;
        } else if (e === 'sad') {
            brows = `<path d="M35 51 L53 44 M85 51 L67 44" stroke="${DARK}" stroke-width="3" stroke-linecap="round"/>`;
            mouth = `<path d="M47 94 Q60 80 73 94" stroke="${DARK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
            extra = '<path d="M40 68 Q36 76 40 80 Q44 76 40 68 Z" fill="#6ec3ff" opacity=".9"/>';
        } else if (e === 'angry') {
            eyes = `<circle cx="45" cy="60" r="4.5" fill="${DARK}"/><circle cx="75" cy="60" r="4.5" fill="${DARK}"/>`;
            brows = `<path d="M33 45 L54 54 M87 45 L66 54" stroke="${DARK}" stroke-width="4" stroke-linecap="round"/>`;
            mouth = `<path d="M47 92 Q60 82 73 92" stroke="${DARK}" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;
            extra = '<ellipse cx="34" cy="72" rx="8" ry="5" fill="#ff5a4d" opacity=".4"/><ellipse cx="86" cy="72" rx="8" ry="5" fill="#ff5a4d" opacity=".4"/>' +
                    '<path d="M94 28 l6 -8 M100 36 l8 -3 M92 20 l2 -9" stroke="#e5352b" stroke-width="3" stroke-linecap="round"/>';
        } else if (e === 'embarrassed') {
            eyes = `<circle cx="42" cy="59" r="5" fill="${DARK}"/><circle cx="74" cy="59" r="5" fill="${DARK}"/>
                    <circle cx="43.5" cy="57.5" r="1.6" fill="#fff"/><circle cx="75.5" cy="57.5" r="1.6" fill="#fff"/>`;
            brows = `<path d="M35 49 L53 45 M67 45 L85 49" stroke="${DARK}" stroke-width="3" stroke-linecap="round"/>`;
            mouth = `<path d="M48 87 Q54 82 60 87 T72 87" stroke="${DARK}" stroke-width="3.2" fill="none" stroke-linecap="round"/>`;
            extra = '<ellipse cx="33" cy="73" rx="9" ry="6" fill="#ff7a8f" opacity=".7"/><ellipse cx="87" cy="73" rx="9" ry="6" fill="#ff7a8f" opacity=".7"/>' +
                    '<path d="M98 38 Q93 46 98 50 Q103 46 98 38 Z" fill="#6ec3ff"/>';
        }
        return { eyes, brows, mouth, extra };
    }

    // ---------- готовые картинки (assets/dialogs) ----------
    // Список того, что реально лежит в папках. Добавили файл: допишите его сюда (и в DATA_FILES в sw.js).
    // Нет картинки: рисуется запасной SVG. Нет нужной эмоции: берётся neutral того же персонажа.
    const IMAGES = {
        chars: Object.fromEntries(['bo', 'karl', 'mia', 'max', 'rosa', 'leo', 'sofia', 'kristofer', 'zara', 'robert', 'oliver']
            .map(id => [id, ['neutral', 'happy', 'angry', 'sad', 'surprised', 'embarrassed']])),
        bg: ['karl', 'mia', 'max', 'rosa', 'leo', 'sofia', 'kristofer', 'zara', 'robert', 'oliver']
    };
    const IMG_DIR = 'assets/dialogs/';

    function charImage(id, emotion, info) {
        const have = IMAGES.chars[id];
        if (!have || !have.length) return '';
        const e = have.includes(emotion) ? emotion : (have.includes('neutral') ? 'neutral' : have[0]);
        return `<img class="dlg-face dlg-photo" src="${IMG_DIR}chars/${id}_${e}.webp" alt="${info.name}: ${emotion || 'neutral'}" draggable="false">`;
    }

    function charSvg(id, emotion) {
        const info0 = INFO[id] || INFO.mia;
        const photo = charImage(id, emotion, info0);
        if (photo) return photo;
        const a = ART[id] || ART.mia;
        const info = INFO[id] || INFO.mia;
        const p = faceParts(emotion);
        const ears = a.bear ? '' : `<circle cx="20" cy="68" r="7" fill="${a.skin}"/><circle cx="100" cy="68" r="7" fill="${a.skin}"/>`;
        const mouthShift = a.bear ? ' transform="translate(0 4)"' : '';
        return `<svg class="dlg-face" viewBox="0 0 120 150" role="img" aria-label="${info.name}: ${emotion || 'neutral'}">
            ${a.back}<rect x="47" y="92" width="26" height="22" rx="9" fill="${a.skin}"/>${a.body}${ears}
            <circle cx="60" cy="64" r="40" fill="${a.skin}" stroke="rgba(0,0,0,.12)" stroke-width="2"/>
            ${a.front}${p.extra}${p.eyes}${p.brows}<g${mouthShift}>${p.mouth}</g>${a.over}</svg>`;
    }

    // ---------- фоны (400x200, вид сзади персонажа) ----------
    const books = (x, y, w, n, seed) => {
        const cols = ['#c0392b', '#2e86c1', '#27ae60', '#f1c40f', '#8e44ad', '#e67e22', '#16a085'];
        let out = '', cx = x;
        for (let i = 0; i < n; i++) {
            const bw = 8 + ((i * 7 + seed) % 6), bh = 26 + ((i * 11 + seed) % 14);
            out += `<rect x="${cx}" y="${y - bh}" width="${bw}" height="${bh}" fill="${cols[(i + seed) % cols.length]}"/>`;
            cx += bw + 1;
            if (cx > x + w) break;
        }
        return out + `<rect x="${x - 4}" y="${y}" width="${w + 8}" height="5" fill="#6b4423"/>`;
    };

    const BG = {
        mia: `<rect width="400" height="200" fill="#ffe9d2"/><rect x="20" y="52" width="150" height="6" fill="#8a5a3a"/>
            ${[30, 52, 74, 96, 118, 140].map((x, i) => `<rect x="${x}" y="38" width="14" height="14" rx="3" fill="${['#e76f51', '#2a9d8f', '#e9c46a', '#f4a261', '#264653', '#e76f51'][i]}"/>`).join('')}
            <rect x="260" y="22" width="120" height="84" rx="6" fill="#bfe6ff" stroke="#8a5a3a" stroke-width="6"/><path d="M320 22 V106 M260 64 H380" stroke="#8a5a3a" stroke-width="4"/><ellipse cx="290" cy="44" rx="18" ry="8" fill="#fff"/>
            ${[90, 200, 310].map(x => `<path d="M${x} 0 V24" stroke="#555" stroke-width="2"/><path d="M${x - 14} 40 Q${x} 18 ${x + 14} 40 Z" fill="#f6c453"/>`).join('')}
            <rect y="146" width="400" height="54" fill="#8a5a3a"/><rect y="140" width="400" height="9" fill="#c98b5a"/>
            <ellipse cx="320" cy="132" rx="22" ry="12" fill="#f9dcc4" stroke="#c98b5a" stroke-width="2"/><ellipse cx="360" cy="134" rx="14" ry="9" fill="#f4b6c2"/>
            <rect x="170" y="108" width="38" height="32" rx="4" fill="#4a4a55"/><circle cx="189" cy="124" r="7" fill="#ccc"/>`,
        max: `<rect width="400" height="200" fill="#dff3ff"/><rect y="150" width="400" height="50" fill="#9aa5b1"/>
            <rect x="250" y="20" width="120" height="76" rx="6" fill="#fff" stroke="#6b7a89" stroke-width="5"/><path d="M280 80 Q310 30 340 80" fill="#9be08a"/><path d="M250 58 H370" stroke="#6b7a89" stroke-width="3"/>
            <rect x="20" y="60" width="130" height="8" rx="3" fill="#5a6672"/><rect x="26" y="68" width="6" height="82" fill="#5a6672"/><rect x="138" y="68" width="6" height="82" fill="#5a6672"/>
            ${[34, 64, 94].map((x, i) => `<rect x="${x}" y="${44 - i * 0}" width="22" height="14" rx="3" fill="${['#ff5a36', '#3b82f6', '#27ae60'][i]}"/><rect x="${x - 6}" y="48" width="6" height="6" fill="#333"/><rect x="${x + 22}" y="48" width="6" height="6" fill="#333"/>`).join('')}
            <rect x="190" y="136" width="60" height="14" rx="6" fill="#e94f37"/><circle cx="360" cy="140" r="12" fill="#ffb703"/><circle cx="380" cy="144" r="9" fill="#fb8500"/>`,
        rosa: `<rect width="400" height="200" fill="#f6e3ef"/>${Array.from({ length: 10 }, (_, i) => `<rect x="${i * 40 + 18}" y="0" width="6" height="150" fill="#ecc9de"/>`).join('')}
            <rect x="24" y="24" width="52" height="40" fill="#fff" stroke="#b98a4a" stroke-width="5"/><circle cx="50" cy="44" r="10" fill="#f1cfae"/><rect x="96" y="30" width="38" height="30" fill="#fff" stroke="#b98a4a" stroke-width="5"/><circle cx="115" cy="44" r="8" fill="#cfd3da"/>
            <rect x="250" y="18" width="110" height="90" rx="4" fill="#cfeaff" stroke="#b98a4a" stroke-width="6"/><path d="M250 18 Q270 60 252 108 M360 18 Q340 60 358 108" stroke="#d96a9a" stroke-width="14" fill="none"/>
            <rect y="150" width="400" height="50" fill="#a9744b"/><rect x="300" y="116" width="60" height="38" rx="14" fill="#7b4aa1"/><rect x="292" y="100" width="76" height="26" rx="12" fill="#9b6bd1"/>
            <rect x="28" y="124" width="22" height="26" fill="#b85c38"/><path d="M39 124 Q24 100 32 90 M39 124 Q54 100 46 88" stroke="#2fa34a" stroke-width="5" fill="none"/>`,
        leo: `<rect width="400" height="200" fill="#d7ecff"/><rect y="150" width="400" height="50" fill="#7d8896"/><path d="M0 164 H400" stroke="#fff" stroke-width="4" stroke-dasharray="26 16"/>
            <circle cx="70" cy="56" r="34" fill="#fff" stroke="#333" stroke-width="6"/><path d="M70 56 V34 M70 56 L86 64" stroke="#333" stroke-width="4" stroke-linecap="round"/>
            <rect x="130" y="30" width="100" height="40" rx="5" fill="#2a6bc9"/><path d="M146 50 H214 M206 42 L214 50 L206 58" stroke="#fff" stroke-width="5" fill="none" stroke-linecap="round"/>
            <rect x="260" y="70" width="140" height="70" rx="12" fill="#e5483a"/>${[272, 316, 360].map(x => `<rect x="${x}" y="82" width="30" height="26" rx="4" fill="#bfe6ff"/>`).join('')}<rect x="260" y="124" width="140" height="8" fill="#b8322a"/>
            <circle cx="290" cy="146" r="10" fill="#333"/><circle cx="370" cy="146" r="10" fill="#333"/>`,
        sofia: `<rect width="400" height="200" fill="#e2f7e6"/>${[0, 80, 160, 240, 320].map(x => `<rect x="${x + 4}" y="4" width="72" height="116" fill="rgba(180,230,255,.45)" stroke="#8fb9a0" stroke-width="3"/>`).join('')}
            <path d="M40 120 Q60 70 90 120 M300 120 Q330 60 360 120" fill="#3fae5a" opacity=".8"/><circle cx="200" cy="60" r="28" fill="#7ed482" opacity=".85"/><circle cx="224" cy="82" r="20" fill="#4cc261" opacity=".85"/>
            <rect y="148" width="400" height="52" fill="#8a6a4a"/>${[30, 110, 280, 350].map((x, i) => `<rect x="${x}" y="118" width="30" height="30" fill="#c8693f"/><circle cx="${x + 15}" cy="108" r="${i % 2 ? 14 : 18}" fill="${i % 2 ? '#2fa34a' : '#5bd06a'}"/>`).join('')}
            <circle cx="344" cy="40" r="10" fill="#ffd54a"/>`,
        kristofer: `<rect width="400" height="200" fill="#d9dde3"/><rect y="150" width="400" height="50" fill="#6b7078"/><path d="M0 150 H400" stroke="#f2c94c" stroke-width="5" stroke-dasharray="20 14"/>
            <rect x="12" y="14" width="130" height="86" fill="#aab1ba"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${28 + (i % 4) * 32}" cy="${34 + Math.floor(i / 4) * 34}" r="4" fill="#6b7078"/>`).join('')}
            <path d="M28 50 L44 30 M64 56 L90 30 M110 52 h18" stroke="#444" stroke-width="5" stroke-linecap="round"/>
            <path d="M180 122 L196 88 Q230 70 290 86 L342 100 Q370 106 372 134 L372 146 L180 146 Z" fill="#d94b3d"/><path d="M204 96 Q236 78 280 92 L284 118 L200 118 Z" fill="#bfe6ff"/>
            <rect x="196" y="112" width="40" height="30" fill="#2b2f36"/><circle cx="330" cy="146" r="22" fill="#222"/><circle cx="330" cy="146" r="10" fill="#999"/><path d="M215 144 L232 118" stroke="#f2a33a" stroke-width="6"/>
            <rect x="150" y="124" width="16" height="26" fill="#f2a33a"/><circle cx="388" cy="168" r="18" fill="#222"/>`,
        karl: `<rect width="400" height="200" fill="#1d2140"/><rect x="250" y="16" width="130" height="90" fill="#0d1226" stroke="#556" stroke-width="5"/>${[0, 1, 2, 3, 4, 5].map(i => `<rect x="${262 + i * 20}" y="${70 - (i * 17) % 40}" width="12" height="${36 + (i * 17) % 40}" fill="#33406e"/><rect x="${265 + i * 20}" y="${76 - (i * 17) % 40}" width="3" height="3" fill="#ffd54a"/>`).join('')}<circle cx="352" cy="36" r="7" fill="#f4f1d0"/>
            <rect y="150" width="400" height="50" fill="#2c3157"/>${[20, 90, 160].map((x, i) => `<rect x="${x}" y="${60 + (i % 2) * 10}" width="64" height="44" rx="4" fill="#0a0f24" stroke="#8892c9" stroke-width="4"/><rect x="${x + 6}" y="${66 + (i % 2) * 10}" width="52" height="30" fill="${['#2dd4bf', '#7c5cff', '#38bdf8'][i]}" opacity=".75"/><rect x="${x + 26}" y="${104 + (i % 2) * 10}" width="12" height="${36 - (i % 2) * 10}" fill="#8892c9"/>`).join('')}
            <rect x="240" y="124" width="26" height="26" rx="4" fill="#3a3f6b"/><circle cx="253" cy="136" r="5" fill="#ff4d6d"/><rect x="290" y="132" width="60" height="18" rx="4" fill="#444a78"/>`,
        zara: `<rect width="400" height="200" fill="#fff4e0"/><rect y="150" width="400" height="50" fill="#c9a77a"/>
            <path d="M20 0 L40 30 L60 0 M120 0 L140 24 L160 0" fill="#e63b60" opacity=".0"/>
            <rect x="24" y="24" width="86" height="64" fill="#fff" stroke="#8a5a3a" stroke-width="4"/><circle cx="52" cy="50" r="14" fill="#f94144"/><circle cx="80" cy="62" r="16" fill="#277da1"/><circle cx="70" cy="40" r="8" fill="#f9c74f"/>
            <path d="M150 150 L186 60 M222 150 L186 60 M186 150 V70" stroke="#8a5a3a" stroke-width="6"/><rect x="152" y="58" width="68" height="62" fill="#fff" stroke="#8a5a3a" stroke-width="5"/><path d="M158 112 Q186 60 214 108" fill="#43aa8b"/><circle cx="190" cy="80" r="9" fill="#f8961e"/>
            <rect x="262" y="22" width="110" height="82" fill="#cfeaff" stroke="#8a5a3a" stroke-width="6"/>${['#f94144', '#f9c74f', '#90be6d', '#277da1'].map((c, i) => `<rect x="${268 + i * 24}" y="128" width="18" height="22" rx="3" fill="${c}"/>`).join('')}`,
        robert: `<rect width="400" height="200" fill="#e8edf5"/><rect x="20" y="14" width="190" height="100" fill="#b9d6f2" stroke="#4a5568" stroke-width="6"/>${[0, 1, 2, 3, 4, 5, 6, 7].map(i => `<rect x="${30 + i * 22}" y="${100 - 28 - (i * 13) % 50}" width="14" height="${28 + (i * 13) % 50}" fill="#6b84a8"/>`).join('')}
            <rect x="250" y="24" width="120" height="70" fill="#fff" stroke="#4a5568" stroke-width="4"/><path d="M262 78 L292 56 L318 66 L358 38" stroke="#27ae60" stroke-width="5" fill="none"/>
            <rect y="148" width="400" height="52" fill="#5b4636"/><rect x="40" y="122" width="40" height="26" rx="3" fill="#2d3748"/><rect x="280" y="130" width="70" height="18" rx="4" fill="#d1d5db"/><rect x="330" y="108" width="24" height="26" fill="#9ca3af"/>`,
        oliver: `<rect width="400" height="200" fill="#4a3426"/>${books(14, 62, 170, 12, 1)}${books(14, 116, 170, 12, 4)}${books(210, 62, 176, 12, 7)}${books(210, 116, 176, 12, 2)}
            <rect y="156" width="400" height="44" fill="#2e1f16"/><circle cx="200" cy="140" r="22" fill="#2f6fb0" stroke="#d8b46a" stroke-width="4"/><path d="M180 134 Q200 124 214 140 M186 150 Q204 144 218 148" stroke="#6fc27a" stroke-width="5" fill="none"/><rect x="196" y="160" width="8" height="12" fill="#d8b46a"/>
            <circle cx="40" cy="30" r="14" fill="#ffd54a" opacity=".5"/>`,
        bo: `<rect width="400" height="200" fill="#eef2ff"/>`
    };

    function bgSvg(id) {
        if (IMAGES.bg.includes(id)) return `<img class="dlg-bg dlg-bg-img" src="${IMG_DIR}bg/${id}.webp" alt="" aria-hidden="true" draggable="false">`;
        return `<svg class="dlg-bg" viewBox="0 0 400 200" preserveAspectRatio="xMidYMax slice" aria-hidden="true">${BG[id] || BG.bo}</svg>`;
    }

    window.DIALOG_CHARS = INFO;
    window.DialogArt = { charSvg, bgSvg, ids: Object.keys(INFO).filter(k => k !== 'bo') };
})();
