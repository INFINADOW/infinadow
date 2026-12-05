# INFINADOW — Fan Archive

Статический сайт на HTML, CSS и JavaScript. Не требует сборки и может быть размещён на GitHub Pages.

## Локальный запуск
Открой `index.html` в браузере. Для разработки удобнее использовать расширение Live Server в VS Code.

## Публикация через GitHub Pages
1. Создай репозиторий GitHub с именем `infinadow`.
2. Загрузи в него `index.html`, `styles.css`, `app.js` и папку `assets`.
3. Открой Settings → Pages.
4. В разделе Build and deployment выбери Deploy from a branch.
5. Выбери ветку `main`, папку `/ (root)` и нажми Save.
6. Подожди завершения публикации. GitHub покажет адрес сайта в настройках Pages.

Если нужен адрес вида `https://ИМЯ-ПОЛЬЗОВАТЕЛЯ.github.io/`, назови репозиторий `ИМЯ-ПОЛЬЗОВАТЕЛЯ.github.io`.

## Как добавить свой арт
1. Положи изображение в папку `assets`, например `shadow-art.jpg`.
2. В `index.html` найди нужную карточку внутри `#gallery-grid`.
3. Замени её содержимое на, например:
   `<img src="assets/shadow-art.jpg" alt="Shadow the Hedgehog">`
4. При необходимости добавь стили для `#gallery-grid img` в `styles.css`.

## Важно
- Секретный код `INFINITE` нужен только для игровой функции. Он находится в `app.js`, поэтому это не настоящая защита.
- Сайт — неофициальный фан-проект и не связан с SEGA или Sonic Team.
- Не загружай личные данные или материалы, на публикацию которых у тебя нет разрешения.
