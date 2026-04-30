

# Esports Tournament Platform

## Опис

Веб-застосунок для організації та управління кіберспортивними турнірами.
Дозволяє створювати турніри, керувати командами, формувати турнірну сітку та відстежувати результати матчів.

---

## Технології

### Backend

* Node.js
* Express
* TypeScript
* Prisma ORM
* SQLite
* JWT (автентифікація)

### Frontend

* React
* TypeScript
* Vite
* CSS

---

## Функціонал

* Реєстрація та авторизація користувачів
* Створення та управління турнірами
* Додавання команд
* Генерація турнірної сітки (Single Elimination)
* Ведення результатів матчів

---

## Архітектура

Проєкт побудований за клієнт-серверною архітектурою:

* Frontend відповідає за інтерфейс користувача
* Backend обробляє бізнес-логіку
* База даних керується через Prisma ORM

---

## Запуск проєкту

### 1. Клонування

git clone https://github.com/Fro5ty0905/tournament-platform.git

---

### 2. Backend

cd backend
npm install
npx prisma generate
npx prisma db push
npm run dev

---

### 3. Frontend

cd frontend
npm install
npm run dev

---

## Налаштування

Створи файл `.env` в папці backend:

DATABASE_URL="file:./dev.db"
JWT_SECRET="your-secret-key"
PORT=4000

---

## Автор

Дипломний проєкт студента групи тцр-44
Бурий Максим Сергійовіч
Спеціальність:Інженерія програмного забезпечення
Рік: 2026

