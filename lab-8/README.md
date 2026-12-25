# Лабораторна робота №8

**Тема:** робота з даними з API на TypeScript.

Та сама сторінка, що в лабораторній №7, але логіка написана на TypeScript. Структуру відповіді описує `interface Sensor`, а поле `status` приймає лише `active` або `inactive`. `loadSensors()` отримує `Sensor[]`, `renderSensors()` створює картки.

## Запуск

```bash
npm install
npm run build:ts
```

`src/sensors.ts` компілюється в `dist/sensors.js`, який підключено в `index.html`. Сторінку відкривати через Live Server.

Перед компіляцією вписати адресу свого MockAPI в `API_URL` (можна взяти з лабораторної №7).
