import { env } from './config/env';
import { connectDB } from './db';
import app from './app';
import { log } from './config/logger';

async function bootstrap() {
  try {
    await connectDB();
    app.listen(env.PORT, () => log.info(`Server running on http://localhost:${env.PORT}`));
  } catch (e) {
    log.error('Failed to start', e);
    process.exit(1);
  }
}

bootstrap();
