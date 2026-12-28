import dotenv from 'dotenv';
import path from 'node:path';
import crypto from 'node:crypto';

dotenv.config();

const rawJwt = (process.env.JWT_SECRET ?? '').trim();
const rawAdminEmail = (process.env.ADMIN_EMAIL ?? '').trim().toLowerCase();
const rawAdminPassword = (process.env.ADMIN_PASSWORD ?? '').trim();
const rawGeminiKey = (process.env.GEMINI_API_KEY ?? '').trim();
const rawGeminiModel = (process.env.GEMINI_MODEL ?? '').trim();

const defaultDevSecret =
  rawJwt.length >= 16
    ? rawJwt
    : crypto.createHash('sha256').update('swasthya-guide-dev-secret-change-in-prod').digest('hex');

export const config = {
  port: Number(process.env.PORT ?? 4000),
  nodeEnv: process.env.NODE_ENV ?? 'development',
  corsOrigins: (process.env.CORS_ORIGINS ?? '*')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean),
  jwtSecret: defaultDevSecret,
  usingDefaultJwtSecret: rawJwt.length < 16,
  dataFilePath: path.resolve(process.env.DATA_FILE_PATH ?? './data/swasthya_db.json'),
  trialDays: Math.max(1, Number(process.env.TRIAL_DAYS ?? 7)),
  trialDailyAiLimit: Math.max(1, Number(process.env.TRIAL_DAILY_AI_LIMIT ?? 10)),
  proDailyAiLimit: Math.max(1, Number(process.env.PRO_DAILY_AI_LIMIT ?? 200)),
  adminEmail: rawAdminEmail || 'owner@swasthyaguide.local',
  adminPassword: rawAdminPassword || 'ChangeMeAdmin!2026',
  adminPasswordExplicit: rawAdminPassword.length > 0,
  adminName: (process.env.ADMIN_NAME ?? '').trim() || 'SwasthyaGuide Owner',
  geminiApiKey: rawGeminiKey,
  geminiModel: rawGeminiModel || 'gemini-2.5-flash',
} as const;
