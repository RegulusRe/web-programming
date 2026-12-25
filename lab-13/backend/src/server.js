import 'dotenv/config';
import app from './app.js';
import connectDatabase from './config/database.js';
import { seedIfEmpty } from './config/seed.js';

const PORT = process.env.PORT || 3000;

try {
  await connectDatabase();
  if (process.env.SEED_ON_START === 'true') {
    await seedIfEmpty();
  }
  app.listen(PORT, '0.0.0.0', () => console.log(`HTTP port ${PORT}`));
} catch (err) {
  console.error('Startup failed:', err.name);
  process.exit(1);
}
