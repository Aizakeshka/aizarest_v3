# 🍽 AizaRest — Платформа бронирования ресторанов Кыргызстана

## 🚀 Быстрый старт

### Установка и запуск

```bash
# Установите зависимости
npm install

# Запустите в режиме разработки
npm run dev

# Сборка для продакшена
npm run build
```

Откройте: http://localhost:5173

---

## 🔐 Демо аккаунты

| Роль | Email | Пароль |
|------|-------|--------|
| **Администратор** | admin@aizarest.kg | admin123 |
| **Пользователь** | user@aizarest.kg | user123 |

---

## 📄 Страницы (10 штук)

| Маршрут | Страница |
|---------|----------|
| `/` | Главная |
| `/restaurants` | Список ресторанов |
| `/restaurants/:id` | Детали ресторана |
| `/login` | Вход |
| `/register` | Регистрация |
| `/dashboard` | Личный кабинет (брони) |
| `/profile` | Профиль |
| `/admin` | Панель администратора |
| `/restaurants/create` | Создание ресторана |
| `/restaurants/:id/edit` | Редактирование |
| `/bookings/create` | Новое бронирование |
| `/bookings/:id/edit` | Редактирование брони |
| `*` | 404 |

---

## ⚙️ Технологии

- **React 18** + функциональные компоненты
- **React Router v6** — маршрутизация (базовые, динамические, защищённые)
- **React Hooks** — useState, useEffect, useCallback, useMemo, useContext
- **Context API** — AuthContext + AppContext (управление состоянием)
- **Recharts** — графики и статистика
- **Vite** — сборщик
- **LocalStorage** — хранение сессии авторизации

---

## ✅ Реализовано

- [x] 10+ страниц
- [x] Маршрутизация: базовые, динамические (`/:id`), защищённые
- [x] Авторизация: вход, регистрация, logout, роли (admin/user)
- [x] CRUD: рестораны и бронирования
- [x] Формы с валидацией и сообщениями об ошибках
- [x] Поиск + фильтрация + сортировка
- [x] Admin Panel: статистика, таблицы, графики
- [x] Состояния: загрузка, пустые данные, ошибки, успех
- [x] Toast-уведомления
- [x] Подтверждение удаления
- [x] Адаптивный дизайн (мобильный)
- [x] Кыргызстанские адреса, номера (+996), валюта (сом)
- [x] Единая фиксированная цена на блюда по каждому ресторану

---

## 🏗 Структура проекта

```
src/
├── components/
│   ├── Navbar.jsx
│   ├── Footer.jsx
│   ├── RestaurantCard.jsx
│   ├── ProtectedRoute.jsx
│   └── UI.jsx
├── pages/
│   ├── Home.jsx
│   ├── Restaurants.jsx
│   ├── RestaurantDetail.jsx
│   ├── RestaurantForm.jsx   (создание + редактирование)
│   ├── BookingForm.jsx      (создание + редактирование)
│   ├── Login.jsx
│   ├── Register.jsx
│   ├── Dashboard.jsx
│   ├── AdminPanel.jsx
│   ├── Profile.jsx
│   └── NotFound.jsx
├── context/
│   ├── AuthContext.jsx
│   └── AppContext.jsx
├── utils/
│   └── data.js
├── App.jsx
├── main.jsx
└── index.css
```

---

## 🌐 Публикация (Vercel/Netlify)

```bash
npm run build
```

Загрузите папку `dist/` на Vercel или Netlify.  
**Важно:** добавьте редирект `/* → /index.html` для корректной работы маршрутов.

### netlify.toml
```toml
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

### vercel.json
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```
