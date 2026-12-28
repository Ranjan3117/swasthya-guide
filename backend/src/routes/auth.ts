import { Router } from 'express';
import { z } from 'zod';
import { db, sanitizeUser } from '../db/database.js';
import type { UserRecord } from '../db/types.js';
import { requireAuth, type AuthenticatedRequest } from '../middleware/auth.js';
import { generateId, hashPassword, signToken, verifyPassword } from '../services/crypto.js';

export const authRouter = Router();

const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  password: z.string().min(6).max(120),
  deviceId: z.string().trim().min(4).max(128).default('unknown-device'),
  preferredLanguage: z.enum(['en', 'hi', 'gu']).default('en'),
});

const loginSchema = z.object({
  email: z.string().trim().email(),
  password: z.string().min(1),
  deviceId: z.string().trim().min(4).max(128).default('unknown-device'),
});

const languageSchema = z.object({
  preferredLanguage: z.enum(['en', 'hi', 'gu']),
});

authRouter.post('/register', (req, res) => {
  const parsed = registerSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid registration details', details: parsed.error.flatten() });
    return;
  }

  const email = parsed.data.email.toLowerCase();
  if (db.data.users.some((u) => u.email.toLowerCase() === email)) {
    res.status(409).json({ error: 'An account with this email already exists' });
    return;
  }

  const now = new Date();
  const existingDeviceTrial = db.data.trialDevices.find((d) => d.deviceId === parsed.data.deviceId);
  const trialDays = db.data.settings.trialDays;
  const trialStartedAt = existingDeviceTrial ? existingDeviceTrial.firstTrialStartedAt : now.toISOString();
  const trialEndsAt = existingDeviceTrial
    ? existingDeviceTrial.trialEndsAt
    : new Date(now.getTime() + trialDays * 24 * 60 * 60 * 1000).toISOString();

  const user: UserRecord = {
    id: generateId('usr'),
    name: parsed.data.name,
    email,
    passwordHash: hashPassword(parsed.data.password),
    role: 'user',
    preferredLanguage: parsed.data.preferredLanguage,
    createdAt: now.toISOString(),
    trialStartedAt,
    trialEndsAt,
    proExpiresAt: null,
    isLifetimePro: false,
    blocked: false,
    activeDeviceIds: [parsed.data.deviceId],
    redeemedKeyCode: null,
    lastActiveAt: now.toISOString(),
  };

  db.data.users.push(user);
  if (!existingDeviceTrial && parsed.data.deviceId !== 'unknown-device') {
    db.data.trialDevices.push({
      deviceId: parsed.data.deviceId,
      firstUserId: user.id,
      firstTrialStartedAt: trialStartedAt,
      trialEndsAt,
    });
  }
  db.save();

  const token = signToken({
    sub: user.id,
    email: user.email,
    role: user.role,
    deviceId: parsed.data.deviceId,
  });

  res.status(201).json({
    token,
    user: sanitizeUser(user),
    entitlement: db.computeEntitlement(user),
    deviceTrialReused: Boolean(existingDeviceTrial),
  });
});

authRouter.post('/login', (req, res) => {
  const parsed = loginSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid login credentials' });
    return;
  }

  const email = parsed.data.email.toLowerCase();
  const user = db.data.users.find((u) => u.email.toLowerCase() === email);
  if (!user || !verifyPassword(parsed.data.password, user.passwordHash)) {
    res.status(401).json({ error: 'Invalid email or password' });
    return;
  }

  if (user.blocked) {
    res.status(403).json({ error: 'Account has been suspended by the administrator' });
    return;
  }

  if (!user.activeDeviceIds.includes(parsed.data.deviceId)) {
    user.activeDeviceIds.push(parsed.data.deviceId);
  }
  user.lastActiveAt = new Date().toISOString();
  db.save();

  const token = signToken({
    sub: user.id,
    email: user.email,
    role: user.role,
    deviceId: parsed.data.deviceId,
  });

  res.json({
    token,
    user: sanitizeUser(user),
    entitlement: db.computeEntitlement(user),
  });
});

authRouter.get('/me', requireAuth, (req: AuthenticatedRequest, res) => {
  res.json({
    user: sanitizeUser(req.user!),
    entitlement: req.entitlement,
  });
});

authRouter.patch('/language', requireAuth, (req: AuthenticatedRequest, res) => {
  const parsed = languageSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Unsupported language' });
    return;
  }
  req.user!.preferredLanguage = parsed.data.preferredLanguage;
  db.save();
  res.json({ user: sanitizeUser(req.user!) });
});
