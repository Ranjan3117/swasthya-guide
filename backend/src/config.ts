import dotenv from 'dotenv';
import path from 'node:path';
import crypto from 'node:crypto';

dotenv.config();

const defaultDevSecret =
  process.env.JWT_SECRET && process.env.JWT_SECRET.length >= 16
    ? process.env.JWT_SECRET
    : crypto.createHash('sha256').update('swasthya-guide-dev-secret-change-in-prod').digest('hex');

export const config = {
  port: Number(process.env.PORT ?? 4000),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  corsOrigins: (process.env.CORS_ORIGINS ?? 'http://localhost:5173,http://localhost:3000,http://localhost:8080')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
  jwtSecret: defaultDevSecret,
  usingDefaultJwtSecret: !process.env.JWT_SECRET || process.env.JWT_SECRET.length < 16,
  dataFilePath: path.resolve(process.env.DATA_FILE_PATH ?? './data/swasthya_db.json'),
  trialDays: Math.max(1, Number(process.env.TRIAL_DAYS ?? 7)),
  trialDailyAiLimit: Math.max(1, Number(process.env.TRIAL_DAILY_AI_LIMIT ?? 10)),
  proDailyAiLimit: Math.max(1, Number(process.env.PRO_DAILY_AI_LIMIT ?? 200)),
  adminEmail: (process.env.ADMIN_EMAIL ?? 'owner@swasthyaguide.local').toLowerCase(),
  adminPassword: process.env.ADMIN_PASSWORD ?? 'ChangeMeAdmin!2026',
  adminName: process.env.ADMIN_NAME ?? 'SwasthyaGuide Owner',
  geminiApiKey: process.env.GEMINI_API_KEY ?? '',
  geminiModel: process.env.GEMINI_MODEL ?? 'gemini-2.5-flash',
} as const;
