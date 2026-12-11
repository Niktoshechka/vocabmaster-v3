# Выкладка FluentMaster на Cloudflare Pages

Домен: `fluentmaster.app` (куплен на Cloudflare). Автопродление включено, цена продления $14.20 в год.

## Каждый раз при выпуске новой версии

1. Увеличьте номер `CACHE_VERSION` в `sw.js` (иначе у пользователей останется старая версия из кэша).
2. Соберите папку для загрузки (в PowerShell, из папки проекта):

```powershell
powershell -ExecutionPolicy Bypass -File .\build-dist.ps1
```

Скрипт кладёт на сайт только нужные файлы в папку `dist` (без отчётов, исходников и правил Firestore) и печатает число файлов. Лимит Cloudflare Pages на бесплатном плане: 20 000 файлов на сайт. Сейчас около 19 550. Если скрипт предупреждает о приближении к лимиту, озвучку надо выносить в хранилище R2 (скажите, я перенесу).

## Первая выкладка

Вариант А: через консоль (без установки программ)
1. dash.cloudflare.com → Workers & Pages → Create → вкладка Pages → Upload assets.
2. Имя проекта: `fluentmaster`. Загрузите папку `dist` целиком.
3. После загрузки сайт откроется на `fluentmaster.pages.dev`.

Вариант Б: из командной строки (удобнее для повторных выкладок; нужен Node.js, он у вас есть)
```powershell
npx wrangler login
npx wrangler pages deploy dist --project-name fluentmaster
```
Первый запуск откроет браузер для входа в Cloudflare. Последующие выкладки: сборка и вторая команда.

## Подключение домена

1. Cloudflare → Workers & Pages → проект `fluentmaster` → Custom domains → Set up a custom domain.
2. Введите `fluentmaster.app`. Так как домен куплен на Cloudflare, записи DNS создаются автоматически.
3. Подождите несколько минут, пока выпустится сертификат HTTPS.
4. По желанию добавьте и `www.fluentmaster.app` с перенаправлением на основной адрес.

## Firebase (обязательно, иначе не будет входа)

Firebase Console → Authentication → Settings → Authorized domains → Add domain: добавьте `fluentmaster.app` и `fluentmaster.pages.dev`.

## Проверка после выкладки

- Откройте `https://fluentmaster.app`, дождитесь загрузки и выключите интернет: приложение должно открыться.
- Войдите через Google и почту, проверьте синхронизацию.
- В Chrome: меню → «Установить FluentMaster». В Lighthouse (DevTools) раздел PWA не должен показывать ошибок.
- Данные, которые люди накопили на старом адресе (если он был), на новый не переносятся: localStorage привязан к адресу. Аккаунты и облачный прогресс сохраняются.
