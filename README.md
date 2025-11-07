# TestTask

Тестовый проект, реализующий базовую авторизацию, страницы с адаптивной вёрсткой и мок-API на JSON.

Технологический стек

- **Vue 3** + **Composition API**
- **TypeScript**
- **Vite**
- **Pinia**
- **Vue Router**
- **SCSS** — стилизация (BEM-методология)
- **ESLint + Prettier**
- **Vite SVG Loader**
- **Mock JSON API** — имитация backend (`public/mock/users.json`)

Как запустить проект

### Установка зависимостей
```bash
npm install
```

Запуск в режиме разработки
```bash
npm run dev
```

> Проект будет доступен по адресу: [http://localhost:5173](http://localhost:5173)

Мок-пользователи хранятся в `public/mock/users.json`:
```json
{
  "users": [
    { "login": "nikita", "password": "qwertyui", "name": "Никита" },
    { "login": "admin",  "password": "admin1234", "name": "Админ" }
  ]
}
```