# Лабораторна робота №5

**Тема:** проєктування системи класів у JavaScript на прикладі проєкту «Акустична варта».

## Що рефакторилось із лаби 4

| Було (функція) | Стало |
|---|---|
| `isValidLevel()` | `NoiseSensor.isValidNoiseLevel()` (static) |
| `countByCategory()` з порогами всередині | `NoiseSensor.getStatus()` і `NOISE_LIMITS` |
| `calculateAverage()` | `MonitoringSystem.getAverageNoiseLevel()` |
| `findFirstCritical()` | `MonitoringSystem.getCriticalSensors()` |

## Таблиця класів

| Клас | Стан | Поведінка | Взаємодіє з |
|---|---|---|---|
| `NoiseSensor` | id, district, location, noiseLevel, measurements | `getStatus`, `updateNoiseLevel`, `addMeasurement`, static `isValidNoiseLevel`, `fromObject` | `NoiseMeasurement` |
| `NoiseMeasurement` | value, measuredAt | `toString` | `NoiseSensor` |
| `MonitoringSystem` | sensors | `addSensor`, `findSensorById`, `getSensorsByDistrict`, `getCriticalSensors`, `getAverageNoiseLevel` | `NoiseSensor` |
| `MobileNoiseSensor` | те саме + batteryLevel | `needsCharging` | наслідує `NoiseSensor` |

```
MonitoringSystem ── sensors ──> NoiseSensor[] ── measurements ──> NoiseMeasurement[]
                                    ^
                                    └── extends ── MobileNoiseSensor
```

## Рішення

- `isValidNoiseLevel` статичний, бо перевіряє передане число і не звертається до стану датчика.
- Екземпляри створюються через `map` і `NoiseSensor.fromObject`, тому перевірка полів зібрана в одному місці.
- Для порожньої системи середнє значення дорівнює `null`, а не `NaN`.
- Датчик з уже наявним id відхиляється помилкою.
- Картку створює `renderSensorCard` у `view.js`: HTML не є поведінкою датчика.

## Запуск

Відкрити папку через Live Server (модулі не працюють через `file://`). Результати експериментів із prototype видно в Console.
