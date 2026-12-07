# KRYPTON Website — публикация с минимальным числом действий

## Что делает PUBLISH_TO_GITHUB.sh

1. Проверяет Node.js (22.12.0+).
2. Устанавливает зависимости сайта.
3. Выполняет проверку контента.
4. Собирает сайт (`astro check` + `astro build`).
5. При необходимости устанавливает GitHub CLI в Termux.
6. Авторизует GitHub через официальный браузерный device flow.
7. Проверяет, что `origin` — именно `bogdancojan91-bot/KRYPTON`.
8. Создаёт коммит и отправляет ветку `main` в GitHub.

Скрипт не использует force push, не удаляет файлы и не меняет KRYPTON CORE. Он останавливается, если ветка или адрес репозитория отличаются от ожидаемых.

## Запуск в Termux

Из папки сайта:

```bash
bash PUBLISH_TO_GITHUB.sh
```

При первом входе GitHub покажет одноразовый код. Введи его только на официальной странице `https://github.com/login/device`. Не отправляй код или пароль в чат.

## После отправки в GitHub

Открой Vercel и импортируй репозиторий `bogdancojan91-bot/KRYPTON` (ветка `main`). Настройки:

- Framework: Astro
- Root Directory: `.`
- Build Command: `npm run build`
- Output Directory: `dist`
- Install Command: `npm install`

Пока Vercel не покажет успешный Deployment и URL, сайт не считается опубликованным. Не удаляй `noindex, nofollow` до отдельного одобрения владельца.
