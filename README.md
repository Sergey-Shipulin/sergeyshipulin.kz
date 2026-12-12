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
- `public/index.html` — заголовок, описание, счётчик Метрики (только в сборке)

## Публикация

Push в ветку `main` сам собирает сайт и публикует его на https://sergeyshipulin.kz
(GitHub Actions, файл `.github/workflows/deploy.yml`). Ход сборки виден на вкладке Actions.
