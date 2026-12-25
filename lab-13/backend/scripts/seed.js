import 'dotenv/config';
import mongoose from 'mongoose';
import connectDatabase from '../src/config/database.js';
import { readDemoSensors } from '../src/config/seed.js';
import Sensor from '../src/models/sensor.model.js';

try {
  await connectDatabase();
  const data = await readDemoSensors();
  await Sensor.deleteMany({ name: { $in: data.map(item => item.name) } });
  await Sensor.insertMany(data);
  console.log(`Inserted ${data.length} demo sensors`);
} catch (err) {
  console.error('Seed failed:', err.name);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
