import { readFile } from 'node:fs/promises';
import Sensor from '../models/sensor.model.js';

const dataUrl = new URL('../../data/sensors.json', import.meta.url);

export async function readDemoSensors() {
  return JSON.parse(await readFile(dataUrl, 'utf8'));
}

export async function seedIfEmpty() {
  if (await Sensor.countDocuments() > 0) {
    console.log('Seed skipped: collection is not empty');
    return;
  }

  const data = await readDemoSensors();
  await Sensor.insertMany(data);
  console.log(`Inserted ${data.length} demo sensors`);
}
