import assert from 'node:assert/strict';
import test from 'node:test';
import { parseQuery } from '../src/controllers/query.js';

test('значення за замовчуванням', () => {
  assert.deepEqual(parseQuery({}), {
    filter: {}, sort: { createdAt: -1, _id: 1 }, page: 1, limit: 10, skip: 0
  });
});

test('діапазон і прапорець перетворюються на потрібні типи', () => {
  const { filter } = parseQuery({ minBattery: '20', maxBattery: '80', isOnline: 'false' });
  assert.deepEqual(filter, { batteryLevel: { $gte: 20, $lte: 80 }, isOnline: false });
});

test('спецсимволи пошуку екрануються', () => {
  const { filter } = parseQuery({ search: 'a.*b' });
  assert.equal(filter.$or[0].name.$regex, 'a\\.\\*b');
});

test('некоректні параметри дають помилку 400', () => {
  const cases = [
    { status: 'broken' }, { unknown: '1' }, { page: '0' }, { limit: '1.5' },
    { minBattery: '80', maxBattery: '20' }, { status: ['active', 'inactive'] }
  ];
  for (const query of cases) {
    assert.throws(() => parseQuery(query), { status: 400 });
  }
});
