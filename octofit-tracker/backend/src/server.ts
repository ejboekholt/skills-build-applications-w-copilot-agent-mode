import app from './app.js';
import { apiBaseUrl } from './config/api.js';
import { connectDatabase } from './config/database.js';

const port = Number(process.env.PORT ?? 8000);
const host = process.env.HOST ?? '0.0.0.0';

try {
  await connectDatabase();
  app.listen(port, host, () => {
    console.log(`OctoFit backend listening at ${apiBaseUrl}`);
  });
} catch (error) {
  console.error('Unable to start OctoFit backend:', error);
  process.exitCode = 1;
}
