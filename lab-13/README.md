# Лабораторна робота №13

**Тема:** Angular-додаток з серверною частиною.

- `backend/` — Express і MongoDB з лабораторної №12
- `frontend/` — Angular 22: статистика, форма, пошук, сортування, таблиця

## Локальний запуск

```bash
cd backend
npm install
cp .env.example .env
npm start
```

```bash
cd frontend
npm install
npm start
```

У `backend/.env` вписати свій `MONGODB_URI`. Застосунок відкриється на http://localhost:4200/sensors.

## Render

**Web Service:** Root Directory `lab-13/backend`, Build `npm ci --omit=dev`, Start `npm start`, Health Check `/health`. Змінні: `MONGODB_URI`, `MONGODB_DB`, `SEED_ON_START`, `CORS_ORIGIN`, `NODE_VERSION=24`.

**Static Site:** Root Directory `lab-13/frontend`, Build `npm ci --include=dev && npm run build`, Publish Directory `dist/acoustic-watch/browser`, `NODE_VERSION=24`, Rewrite `/*` → `/index.html`.

Перед розгортанням вписати адресу API у `frontend/src/environments/environment.ts`. Після розгортання додати адресу сайту в `CORS_ORIGIN`.
