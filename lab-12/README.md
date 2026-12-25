# Лабораторна робота №12

**Тема:** операції CRUD та пошук даних з використанням агрегацій в MongoDB.

Сервер з лабораторної №11 переведено з масиву на MongoDB Atlas через Mongoose. Додано фільтри, сортування, пагінацію та статистику на aggregation pipeline. Проєкт використовує ES-модулі, як і попередні роботи.

## Запуск

```bash
npm install
cp .env.example .env
npm test
npm start
```

У `.env` вписати свій `MONGODB_URI`. З `SEED_ON_START=true` порожня колекція наповниться 30 записами. `npm run seed` перезаписує демонстраційні дані.

## Маршрути

| Метод | Шлях | Результат |
|---|---|---|
| GET | `/health` | стан сервера і бази |
| GET | `/api/sensors` | масив до 100 записів; з `page` або `limit` — об'єкт із пагінацією |
| GET | `/api/sensors/:id` | один датчик |
| POST | `/api/sensors` | 201, створено |
| PUT / PATCH | `/api/sensors/:id` | часткове оновлення |
| DELETE | `/api/sensors/:id` | 204 |
| GET | `/api/sensors/search` | пошук через `$facet` |
| GET | `/api/sensors/statistics/summary` | загальна статистика |
| GET | `/api/sensors/statistics/by-location` | за містом |
| GET | `/api/sensors/statistics/by-status` | за статусом |
| GET | `/api/sensors/statistics/low-battery` | заряд нижче 20 % |
| GET | `/api/sensors/statistics/top-noise?limit=5` | найбільший шум |

Фільтри: `status`, `location`, `minBattery`, `maxBattery`, `minNoise`, `maxNoise`, `isOnline`, `search`, `sort`, `order`, `page`, `limit`.

## Render

Root Directory: `lab-12`. Змінні середовища: `MONGODB_URI`, `MONGODB_DB`, `SEED_ON_START`, `CORS_ORIGIN`.
