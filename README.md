# Telegram Bot Template (TypeScript + Telegraf)

Простой шаблон Telegram-бота на **TypeScript** с использованием **Telegraf**.  
Подходит как стартовая база для любого проекта.

---

## Возможности

- Команды `/start` и `/help`
- Обработка текста и кнопок
- Клавиатуры и inline-кнопки
- Структурированный проект с разделением на файлы:
  - `commands/` — команды бота
  - `middlewares/` — middleware, например логирование
  - `keyboards/` — кнопки и меню
  - `config/` — конфигурация и переменные окружения

---

## Установка

1. Клонируем репозиторий:

```bash
git clone https://github.com/username/tg-bot-template.git
cd tg-bot-template
```
2. Устанавливаем зависимости:

```bash
npm install
```

3. Создаём .env с токеном бота:

```bash
BOT_TOKEN=ваш_токен_бота
NODE_ENV=development
```

## Скрипты

- `npm run dev` — запуск бота в dev-режиме через `ts-node` (файл `src/index.ts`)
- `npm run build` — компиляция в `dist/`
- `npm start` — запуск собранной версии `dist/index.js`
- `npm run typecheck` — проверка типов без эмита

## Запуск

1) Dev-режим:
```bash
npm run dev
```

2) Прод/сборка:
```bash
npm run build && npm start
```

## Настройки окружения

Создайте `.env` в корне:

```bash
BOT_TOKEN=ваш_токен_бота
NODE_ENV=development
# WEBHOOK_URL=https://example.com/telegram/webhook (опционально)
```

## Архитектура

- `src/index.ts` — точка входа, запуск/ретраи/корректное завершение
- `src/bot.ts` — фабрика `buildBot()`, регистрирует middleware и команды
- `src/config.ts` — конфиг из env
- `src/commands/` — команды (`start`, `help`, `menu`)
- `src/keyboards/` — клавиатуры
- `src/middlewares/` — middleware (напр. логгер)
- `src/types/` — типы (напр. session)

Лицензия: `MIT License`