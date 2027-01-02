# sergeyshipulin.kz

Сайт на Vue 3 (Vue CLI).

```
npm install        # один раз после клонирования
npm run serve      # разработка: http://localhost:8080
npm run build      # готовый сайт в папке dist
npm run lint       # проверка кода
```

## Где что лежит

- `src/components/sections/` — секции страницы, по файлу на каждую
- `src/components/` — шапка, меню, форма заявки, чат, видеоотзыв
- `src/data/` — вопросы теста, пункты меню, иконки
- `src/data/tools/` — тексты раздела «Инструменты» (`/tools/`), по файлу на страницу;
  страницы собирает `src/ToolsApp.vue` из блоков в `src/components/tools/`
- `src/data/topics/` — страницы о частых проблемах (`/malo-zayavok/` и другие): `links.js` — адреса и названия,
  `index.js` — тексты; страницу собирает `src/TopicsApp.vue`;
- `src/data/about/` — раздел «Обо мне» (`/about/`): `index.js` — опыт, навыки, мероприятия и СМИ,
  `projects.js` — проекты, `documents.js` — письма и сертификаты, `facts.js` — цифры;
  страницы собирает `src/AboutApp.vue` из `src/components/about/`
- `src/utils/experience.js` — стаж в IT считается от 2021 года и сам растёт каждое 1 января
- `src/utils/taplink.js` — ссылки на Taplink и блог с UTM-метками страницы и места
- `src/config.js` — телефон, WhatsApp, Google Форма
- `src/assets/styles/main.css` — общие стили, `tools.css` и `about.css` — стили разделов
- `public/index.html` — заголовок, описание, микроразметка
- `public/robots.txt` — файл для поисковиков, `sitemap.xml` создаётся при сборке
- `public/404.html` — страница для несуществующих адресов
- `scripts/indexnow.js` — после публикации сообщает Яндексу и Bing об обновлении
- `public/og-image.jpg` — картинка для превью ссылки в соцсетях и мессенджерах
- `scripts/prerender.js` — после сборки вписывает готовый текст в страницы `dist`,
  чтобы поисковики видели его без JavaScript. Код вне `onMounted` выполняется и в Node,
  поэтому `window` и `document` там недоступны (см. `isBrowser` в `src/utils/env.js`)

Если меняете тарифы, обновите их и в микроразметке `public/index.html`.

## Публикация

Push в ветку `main` сам собирает сайт и публикует его на https://sergeyshipulin.kz
(GitHub Actions, файл `.github/workflows/deploy.yml`). Ход сборки виден на вкладке Actions.
