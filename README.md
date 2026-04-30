# Esports Tournament Platform Demo

Демонстраційна програмна реалізація веб-платформи для організації та управління кіберспортивними турнірами.

## Основні можливості
- реєстрація та автентифікація користувачів;
- створення команд і керування складом;
- створення турнірів;
- автоматичне формування сітки Single Elimination;
- внесення результатів матчів;
- адміністративна панель;
- журнал аудиту критичних дій.

## Технологічний стек
- **Backend:** Node.js, Express, TypeScript, Prisma ORM, SQLite/JWT
- **Frontend:** React, TypeScript, Vite, CSS
- **Data layer:** Prisma schema, migration-ready structure

## Швидкий старт
### Backend
```bash
cd backend
npm install
npx prisma generate
npx prisma db push
npm run seed
npm run dev
```

### Frontend
```bash
cd frontend
npm install
npm run dev
```

## Облікові записи
Після запуску seed-скрипту створюються:
- Адміністратор: `admin@example.com` / `Admin123!`
- Капітан: `captain@example.com` / `Captain123!`

## Примітки
- У демо-версії використано SQLite, щоб спростити локальний запуск.
- Для промислової експлуатації варто замінити SQLite на PostgreSQL, додати rate limiting, e-mail verification, refresh tokens, CSRF-захист для cookie-схем та розширене журналювання.
