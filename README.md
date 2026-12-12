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
- `src/config.js` — телефон, WhatsApp, Google Форма, номер Метрики
- `src/assets/styles/main.css` — все стили
- `public/index.html` — заголовок, описание, микроразметка, счётчик Метрики (только в сборке)
- `public/robots.txt`, `public/sitemap.xml` — файлы для поисковиков
- `public/og-image.jpg` — картинка для превью ссылки в соцсетях и мессенджерах
- `scripts/prerender.js` — после сборки вписывает готовый текст страницы в `dist/index.html`,
  чтобы поисковики видели его без JavaScript. Код вне `onMounted` выполняется и в Node,
  поэтому `window` и `document` там недоступны (см. `isBrowser` в `src/utils/env.js`)

Если меняете тарифы, обновите цены и в микроразметке `public/index.html`.

## Публикация

Push в ветку `main` сам собирает сайт и публикует его на https://sergeyshipulin.kz
(GitHub Actions, файл `.github/workflows/deploy.yml`). Ход сборки виден на вкладке Actions.
