# Звіт до лабораторної роботи №12

**Виконав:** Ростислав Гасюк, КН-42

- GitHub: https://github.com/RegulusRe/web-programming/tree/main/lab-12
- API на Render: https://acoustic-watch-lab12-ku5v.onrender.com

## Що зроблено

Дані датчиків зберігаються в MongoDB Atlas і не зникають після перезапуску сервера. Схема Mongoose перевіряє типи, діапазони та перелік статусів. Статистику рахує база через aggregation pipeline. Самостійно реалізовано `by-status` (`$group` → `$project` → `$sort`) і `search` (`$match` → `$sort` → `$facet`).

## Результати тестів

`npm test`: 9 тестів, усі пройшли. Вони перевіряють розбір параметрів і pipeline на 30 демонстраційних записах.

## Перевірка розгорнутого API

| Запит | Очікування | Результат |
|---|---|---|
| `/health` | 200, `connected` | 200, `connected` |
| `/api/sensors?status=active` | 15 записів | 200, 15 записів |
| `/api/sensors?page=2&limit=10` | 10 записів, total 30 | 200, 10 записів, total 30, 3 сторінки |
| `/api/sensors/statistics/summary` | total 30, avgNoise 62 | 200, total 30, avgNoise 62 |
| `/api/sensors/statistics/by-status` | 15 / 10 / 5 | 200, 15 / 10 / 5 |
| `/api/sensors/search?location=Львів&minNoise=40` | total 5 | 200, total 5 |

## Скріншоти

`/health`

![Стан сервера і бази](screenshots/health.png)

`/api/sensors?status=active&limit=2`

![Активні датчики](screenshots/status-active.png)

`/api/sensors/statistics/summary`

![Загальна статистика](screenshots/summary.png)

`/api/sensors/statistics/by-status`

![Кількість датчиків за статусом](screenshots/by-status.png)

`/api/sensors/search?location=Львів&minNoise=40&limit=2`

![Пошук за містом і рівнем шуму](screenshots/search.png)

Колекція `sensors` у MongoDB Atlas

![Документи в Atlas](screenshots/atlas.jpg)
