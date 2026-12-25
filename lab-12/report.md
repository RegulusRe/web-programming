# Звіт до лабораторної роботи №12

**Виконав:** Ростислав Гасюк, КН-42

- GitHub: https://github.com/RegulusRe/web-programming/tree/main/lab-12
- API на Render: _додати після розгортання_

## Що зроблено

Дані датчиків зберігаються в MongoDB Atlas і не зникають після перезапуску сервера. Схема Mongoose перевіряє типи, діапазони та перелік статусів. Статистику рахує база через aggregation pipeline. Самостійно реалізовано `by-status` (`$group` → `$project` → `$sort`) і `search` (`$match` → `$sort` → `$facet`).

## Результати тестів

`npm test`: 9 тестів, усі пройшли. Вони перевіряють розбір параметрів і pipeline на 30 демонстраційних записах.

## Перевірка розгорнутого API

| Запит | Очікування | Результат |
|---|---|---|
| `/health` | 200, `connected` | |
| `/api/sensors?status=active` | 15 записів | |
| `/api/sensors?page=2&limit=10` | 10 записів, total 30 | |
| `/statistics/summary` | total 30, avgNoise 62 | |
| `/statistics/by-status` | 15 / 10 / 5 | |
| `/search?location=Львів&minNoise=40` | total 5 | |

## Скріншоти

_Додати відповіді API та колекцію `sensors` з Atlas. Не показувати URI і пароль._
