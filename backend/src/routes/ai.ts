import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db/database.js';
import { requireActiveAccess, requireAuth, type AuthenticatedRequest } from '../middleware/auth.js';
import { createRateLimiter } from '../middleware/rateLimit.js';
import { askHealthAi } from '../services/gemini.js';

export const aiRouter = Router();

const askSchema = z.object({
  question: z.string().trim().min(2).max(1200),
  mode: z.enum(['simple', 'deep']).default('simple'),
  language: z.enum(['en', 'hi', 'gu']).optional(),
  domain: z.string().trim().max(40).optional(),
});

const aiRateLimit = createRateLimiter({
  windowMs: 60 * 1000,
  max: 25,
  keyPrefix: 'ai',
});

aiRouter.post('/ask', aiRateLimit, requireAuth, requireActiveAccess, async (req: AuthenticatedRequest, res) => {
  const parsed = askSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Please enter a valid health question (2–1200 chars).' });
    return;
  }

  const user = req.user!;
  const ent = db.computeEntitlement(user);

  if (parsed.data.mode === 'deep' && !ent.deepModeAllowed) {
    res.status(403).json({
      error: 'Deep Clinical mode requires a Pro license key.',
      code: 'PRO_REQUIRED',
    });
    return;
  }

  if (ent.aiUsedToday >= ent.aiDailyLimit) {
    res.status(429).json({
      error: `Daily AI question limit reached (${ent.aiDailyLimit}/day). Upgrade to Pro or try again tomorrow.`,
      code: 'AI_QUOTA_REACHED',
      entitlement: ent,
    });
    return;
  }

  const language = parsed.data.language ?? user.preferredLanguage;
  const result = await askHealthAi({
    question: parsed.data.question,
    mode: parsed.data.mode,
    language,
    domain: parsed.data.domain,
  });

  const usedCount = db.incrementAiUsage(user.id);
  res.json({
    ...result,
    entitlement: {
      ...db.computeEntitlement(user),
      aiUsedToday: usedCount,
    },
  });
});
