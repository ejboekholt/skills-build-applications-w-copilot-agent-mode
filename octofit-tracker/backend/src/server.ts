import app from './app.js';
import { connectDatabase } from './config/database.js';

const port = Number(process.env.PORT ?? 8000);
const host = process.env.HOST ?? '0.0.0.0';
const codespaceName = process.env.CODESPACE_NAME;
const apiBaseUrl = codespaceName
  ? `https://${codespaceName}-8000.app.github.dev`
  : 'http://localhost:8000';

try {
  await connectDatabase();
  app.listen(port, host, () => {
    console.log(`OctoFit backend listening at ${apiBaseUrl}`);
  });
} catch (error) {
  console.error('Unable to start OctoFit backend:', error);
  process.exitCode = 1;
}
