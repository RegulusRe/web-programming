import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import test from 'node:test';
import 'mingo/init/system';
import { Aggregator } from 'mingo';
import * as pipelines from '../src/controllers/pipelines.js';
import { parseQuery } from '../src/controllers/query.js';

const json = await readFile(new URL('../data/sensors.json', import.meta.url), 'utf8');
const sensors = JSON.parse(json).map((sensor, index) => ({ _id: index + 1, ...sensor }));
const run = pipeline => new Aggregator(pipeline).run(sensors);

test('загальна статистика', () => {
  assert.deepEqual(run(pipelines.summaryPipeline), [{
    total: 30, active: 15, inactive: 10, lowBattery: 5,
    avgBattery: 56.5, avgNoise: 62, maxNoise: 94
  }]);
});

test('статистика за містом', () => {
  const result = run(pipelines.byLocationPipeline);
  assert.equal(result.length, 5);
  assert.deepEqual(result.find(row => row.location === 'Львів'), {
    location: 'Львів', total: 6, avgBattery: 54.5, avgNoise: 60, minNoise: 30, maxNoise: 90
  });
});

test('статистика за статусом', () => {
  assert.deepEqual(run(pipelines.byStatusPipeline), [
    { status: 'active', total: 15 },
    { status: 'inactive', total: 10 },
    { status: 'maintenance', total: 5 }
  ]);
});

test('критичний заряд і найбільший шум', () => {
  const low = run(pipelines.lowBatteryPipeline);
  assert.equal(low.length, 5);
  assert.equal(low[0].name, 'Sensor-001');
  assert.equal(low[0].isCritical, true);

  const top = run(pipelines.topNoisePipeline(5));
  assert.equal(top.length, 5);
  assert.equal(top[0].name, 'Sensor-030');
});

test('пошук повертає сторінку і загальну кількість', () => {
  const query = parseQuery({ location: 'Львів', minNoise: '40', page: '1', limit: '3' });
  const [result] = run(pipelines.searchPipeline(query));
  assert.equal(result.data.length, 3);
  assert.equal(result.metadata[0].total, 5);
});
