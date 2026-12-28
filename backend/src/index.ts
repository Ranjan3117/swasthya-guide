import cors from 'cors';
import express from 'express';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { config } from './config.js';
import { db } from './db/database.js';
import { createRateLimiter } from './middleware/rateLimit.js';
import { adminRouter } from './routes/admin.js';
import { aiRouter } from './routes/ai.js';
import { authRouter } from './routes/auth.js';
import { encyclopediaRouter } from './routes/encyclopedia.js';
import { licenseRouter } from './routes/license.js';
import { mentorRouter } from './routes/mentor.js';
import { researchRouter } from './routes/research.js';
import { trackerRouter } from './routes/tracker.js';

export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.set('trust proxy', 1);
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'no-referrer');
    next();
  });

  const allowAnyOrigin = config.corsOrigins.includes('*');
  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || allowAnyOrigin || config.corsOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(null, false);
      },
      credentials: !allowAnyOrigin,
    }),
  );
  app.use(express.json({ limit: '512kb' }));

  app.get('/api/health', (_req, res) => {
    const storage = db.getStorageStatus();
    res.json({
      status: 'ok',
      service: 'swasthya-guide-backend',
      version: '3.0.0',
      geminiConfigured: Boolean(config.geminiApiKey),
      geminiModel: config.geminiModel,
      storage: storage.mode,
      supportedLanguages: ['en', 'hi', 'gu'],
      timestamp: new Date().toISOString(),
    });
  });

  app.get('/api/app/config', (_req, res) => {
    const s = db.data.settings;
    res.json({
      maintenanceMode: s.maintenanceMode,
      announcementEnabled: s.announcementEnabled,
      announcement: s.announcement,
      trialDays: s.trialDays,
      trialDailyAiLimit: s.trialDailyAiLimit,
      proDailyAiLimit: s.proDailyAiLimit,
      enableDeepModeForTrial: s.enableDeepModeForTrial,
      minAppVersion: s.minAppVersion,
      supportContact: s.supportContact,
      emergencyNumbers: { indiaAmbulance: '108', indiaNationalEmergency: '112', mentalHealth: '14416' },
    });
  });

  const authRateLimit = createRateLimiter({
    windowMs: 60 * 1000,
    max: 30,
    keyPrefix: 'auth',
  });

  app.use('/api/auth', authRateLimit, authRouter);
  app.use('/api/license', licenseRouter);
  app.use('/api/encyclopedia', encyclopediaRouter);
  app.use('/api/research', researchRouter);
  app.use('/api/tracker', trackerRouter);
  app.use('/api/mentor', mentorRouter);
  app.use('/api/ai', aiRouter);
  app.use('/api/admin', adminRouter);

  app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error('[SwasthyaGuide API Error]', err.message);
    res.status(500).json({ error: 'Internal server error' });
  });

  return app;
}

const isEntrypoint =
  Boolean(process.argv[1]) && import.meta.url === pathToFileURL(path.resolve(process.argv[1])).href;

async function startServer() {
  await db.init();
  const app = createApp();
  const server = app.listen(config.port, '0.0.0.0', () => {
    const storage = db.getStorageStatus();
    console.log(`SwasthyaGuide API v3.0.0 listening on http://0.0.0.0:${config.port}`);
    console.log(`[DB] Storage mode: ${storage.mode}`);
    console.log(`[Gemini] Active default model: ${config.geminiModel}`);
    if (config.usingDefaultJwtSecret) {
      console.warn('[SECURITY] Using default dev JWT_SECRET. Set a strong JWT_SECRET in .env before production.');
    }
    if (!config.geminiApiKey) {
      console.info('[INFO] GEMINI_API_KEY not set — AI route runs in grounded local reference preview mode.');
    }
  });

  const shutdown = async () => {
    console.log('[Server] Flushing database writes and shutting down...');
    await db.close();
    server.close(() => process.exit(0));
  };
  process.on('SIGTERM', () => void shutdown());
  process.on('SIGINT', () => void shutdown());
}

if (isEntrypoint) {
  void startServer();
}
