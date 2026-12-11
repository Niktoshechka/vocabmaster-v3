// firebase-config.js — настройки облачного аккаунта (Firebase). См. FIREBASE_SETUP.md.
// Пока здесь null, кнопка «Аккаунт» сообщает, что вход не настроен, а приложение работает как раньше (всё хранится в браузере).
// Значения из консоли Firebase (Project settings → Your apps → Web app) не секретны: безопасность держится
// на правилах Firestore и списке разрешённых доменов, а не на скрытии этих полей.
//
// Пример (вставьте свои значения вместо null):
// window.FIREBASE_CONFIG = {
//     apiKey: '...',
//     authDomain: 'ваш-проект.firebaseapp.com',
//     projectId: 'ваш-проект',
//     appId: '...'
// };
window.FIREBASE_CONFIG = {
    apiKey: 'AIzaSyDzz88i8kjumSdU76CwEBE-vkyHZCDTprk',
    authDomain: 'vocabmaster-web.firebaseapp.com',
    projectId: 'vocabmaster-web',
    appId: '1:218623181474:web:5a0fdbe58d7e33edea4dfb'
};

// uid преподавателя (владельца): ему открывается панель «Преподаватель» в окне аккаунта, где можно бесплатно
// выдавать Про ученикам. Тот же uid нужно вписать в firestore.rules (функция isAdmin). Как узнать uid:
// войдите в приложение, откройте аккаунт и нажмите «Скопировать мой ID». Пока null, панели нет.
window.VM_ADMIN_UID = '7xg6YKszr1MY6WztWKyTXF0loyi1';

// Включение платных ограничений (Pro). false — всё открыто («ранний доступ»), гейты стоят, но всех пропускают.
// Перед открытым запуском поставьте true: тогда бесплатный пользователь увидит окно «Это входит в Про».
// Состав бесплатного — объект FREE в pro.js; описание — PRO_SETUP.md.
window.VM_PRO_ENFORCE = false;
