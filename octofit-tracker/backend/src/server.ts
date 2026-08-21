import app from './app.js';
import { connectDatabase } from './config/database.js';

const port = Number(process.env.PORT ?? 8000);

try {
  await connectDatabase();
  app.listen(port, () => {
    console.log(`OctoFit backend listening on port ${port}`);
  });
} catch (error) {
  console.error('Unable to start OctoFit backend:', error);
  process.exitCode = 1;
}
