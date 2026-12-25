# Лабораторна робота №9

**Тема:** створення простого Angular-застосунку.

Застосунок показує список датчиків шуму, дозволяє додати датчик, змінити його статус і видалити. Дані зберігаються в пам'яті, тому після перезавантаження сторінки список повертається до початкового.

- Angular 22, standalone-компонент, `FormsModule`
- `src/app/sensor.ts` — модель
- `src/app/app.ts`, `app.html`, `app.css` — компонент

## Запуск

```bash
npm install
npm start
```

## Збірка

```bash
npm run build
npx http-server dist/acoustic-watch/browser
```

`npm run build` викликає `ng build --base-href ./`, щоб застосунок відкривався з підпапки GitHub Pages:

https://regulusre.github.io/web-programming/lab-9/dist/acoustic-watch/browser/

## Перевірка

1. Видно три початкові датчики.
2. Після заповнення форми з'являється нова картка.
3. «Змінити статус» перемикає `active` / `inactive`, картка блідне.
4. «Видалити» прибирає картку.
