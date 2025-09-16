import dotenv from 'dotenv';
dotenv.config();

if (!process.env.DB_USER || !process.env.DB_PASSWORD) {
  throw new Error('Missing DB config in .env');
}

export const DB_CONFIG = {
  user: process.env.DB_USER!,
  host: process.env.DB_HOST!,
  database: process.env.DB_NAME!,
  password: process.env.DB_PASSWORD!,
  port: Number(process.env.DB_PORT),
};
