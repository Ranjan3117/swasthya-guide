import cors from 'cors';
import express from 'express';
import { config } from './config.js';
import { db } from './db/database.js';
import { createRateLimiter } from './middleware/rateLimit.js';
import { adminRouter } from './routes/admin.js';
import { aiRouter } from './routes/ai.js';
import { authRouter } from './routes/auth.js';
import { encyclopediaRouter } from './routes/encyclopedia.js';
import { licenseRouter } from './routes/license.js';
import { researchRouter } from './routes/research.js';
import { trackerRouter } from './routes/tracker.js';

export function createApp() {
  const app = express();

  app.disable('x-powered-by');
  app.use((_req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('Referrer-Policy', 'no-referrer');
    next();
  });

  app.use(
    cors({
      origin(origin, callback) {
        if (!origin || config.corsOrigins.includes('*') || config.corsOrigins.includes(origin)) {
          callback(null, true);
          return;
        }
        callback(null, false);
      },
      credentials: true,
    }),
  );
  app.use(express.json({ limit: '512kb' }));

  app.get('/api/health', (_req, res) => {
    res.json({
      status: 'ok',
      service: 'swasthya-guide-backend',
      version: '1.0.0',
      geminiConfigured: Boolean(config.geminiApiKey),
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
  app.use('/api/ai', aiRouter);
  app.use('/api/admin', adminRouter);

  app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
    console.error('[SwasthyaGuide API Error]', err.message);
    res.status(500).json({ error: 'Internal server error' });
  });

  return app;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const app = createApp();
  app.listen(config.port, () => {
    console.log(`SwasthyaGuide API listening on http://localhost:${config.port}`);
    if (config.usingDefaultJwtSecret) {
      console.warn('[SECURITY] Using default dev JWT_SECRET. Set a strong JWT_SECRET in .env before production.');
    }
    if (!config.geminiApiKey) {
      console.info('[INFO] GEMINI_API_KEY not set — AI route runs in grounded local reference preview mode.');
    }
  });
}
