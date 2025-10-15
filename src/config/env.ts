import 'dotenv/config';

const get = (k: string, fallback?: string) => process.env[k] ?? fallback;

export const env = {
  NODE_ENV: get('NODE_ENV', 'development')!,
  PORT: Number(get('PORT', '4000')),
  MONGO_URI: get('MONGO_URI', 'mongodb://localhost:27017/express_mongo_ts')!
};
