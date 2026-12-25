# Лабораторна робота №10

**Тема:** створення серверного застосунку на Node.js.

Сервер на Express віддає дані про датчики шуму у форматі JSON. Дані поки зберігаються в масиві `src/data/sensors.js`.

## Запуск

```bash
npm install
npm run dev
```

## Маршрути

| Метод | URL | Результат |
|---|---|---|
| GET | `/` | повідомлення про роботу сервера |
| GET | `/api/sensors` | усі датчики |
| GET | `/api/sensors/1` | датчик з id = 1 |
| GET | `/api/sensors/999` | 404, `Sensor not found` |
| GET | `/api/districts` | список районів (додатковий маршрут) |
| GET | `/api/districts/Сихівський/sensors` | датчики району (додатковий маршрут) |

## Render

New → Web Service → репозиторій `web-programming`.

| Поле | Значення |
|---|---|
| Root Directory | `lab-10` |
| Build Command | `npm install` |
| Start Command | `npm start` |
| Plan | Free |

Публічна адреса: https://acoustic-watch-lab10-n1ei.onrender.com
