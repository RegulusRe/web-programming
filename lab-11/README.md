# Лабораторна робота №11

**Тема:** REST API для датчиків шуму на Node.js та Express.

Сервер підтримує створення, перегляд, зміну й видалення датчиків. Дані зберігаються в масиві в пам'яті, тому після перезапуску список повертається до початкового.

## Запуск

```bash
npm install
npm run dev
```

## Маршрути

| Метод | URL | Результат |
|---|---|---|
| GET | `/api/sensors` | усі датчики, фільтри `status` і `district` |
| GET | `/api/sensors/stats` | кількість датчиків і середній рівень шуму |
| GET | `/api/sensors/:id` | один датчик або 404 |
| POST | `/api/sensors` | 201, створено |
| PUT | `/api/sensors/:id` | повне оновлення |
| DELETE | `/api/sensors/:id` | 204 |

Некоректні дані або `id` дають відповідь 400. Приклади запитів зібрано у файлі `requests.http`.

## Render

Root Directory `lab-11`, Build Command `npm install`, Start Command `npm start`.

Публічна адреса: https://acoustic-watch-lab11-96gv.onrender.com
