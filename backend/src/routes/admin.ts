import { Router } from 'express';
import { z } from 'zod';
import { db, sanitizeUser } from '../db/database.js';
import type { LicenseKeyRecord, LicensePlan } from '../db/types.js';
import { requireAdmin, requireAuth, type AuthenticatedRequest } from '../middleware/auth.js';
import { generateId, generateLicenseKeyCode } from '../services/crypto.js';
import { getGeminiStatus, testGeminiConnection } from '../services/gemini.js';

export const adminRouter = Router();

adminRouter.use(requireAuth, requireAdmin);

const PLAN_DAYS: Record<LicensePlan, number | null> = {
  '30d': 30,
  '365d': 365,
  lifetime: null,
};

const createKeySchema = z.object({
  plan: z.enum(['30d', '365d', 'lifetime']),
  count: z.number().int().min(1).max(25).default(1),
  maxDevices: z.number().int().min(1).max(5).default(1),
  note: z.string().trim().max(200).default(''),
  paymentRef: z.string().trim().max(120).default(''),
  priceInr: z.number().min(0).max(500000).default(0),
});

const extendTrialSchema = z.object({
  days: z.number().int().min(1).max(365),
});

const blockSchema = z.object({
  blocked: z.boolean(),
});

const settingsSchema = z.object({
  maintenanceMode: z.boolean().optional(),
  announcementEnabled: z.boolean().optional(),
  announcement: z
    .object({
      en: z.string().max(400),
      hi: z.string().max(400),
      gu: z.string().max(400),
    })
    .optional(),
  trialDays: z.number().int().min(1).max(60).optional(),
  trialDailyAiLimit: z.number().int().min(1).max(200).optional(),
  proDailyAiLimit: z.number().int().min(1).max(2000).optional(),
  enableDeepModeForTrial: z.boolean().optional(),
  minAppVersion: z.string().trim().min(1).max(20).optional(),
  supportContact: z.string().trim().max(120).optional(),
});

adminRouter.get('/overview', (_req, res) => {
  const users = db.data.users;
  const entitlements = users.map((u) => db.computeEntitlement(u));
  const keys = db.data.licenseKeys;
  const today = new Date().toISOString().slice(0, 10);
  const aiCallsToday = db.data.aiUsage
    .filter((a) => a.dateKey === today)
    .reduce((sum, a) => sum + a.count, 0);

  const revenueInr = keys
    .filter((k) => k.status === 'redeemed')
    .reduce((sum, k) => sum + (k.priceInr || 0), 0);

  res.json({
    totalUsers: users.length,
    activeTrials: entitlements.filter((e) => e.tier === 'trial').length,
    proUsers: entitlements.filter((e) => e.tier === 'pro').length,
    expiredUsers: entitlements.filter((e) => e.tier === 'expired').length,
    keysActive: keys.filter((k) => k.status === 'active').length,
    keysRedeemed: keys.filter((k) => k.status === 'redeemed').length,
    keysRevoked: keys.filter((k) => k.status === 'revoked').length,
    revenueInr,
    aiCallsToday,
    totalHealthLogs: db.data.healthLogs.length,
    gemini: getGeminiStatus(),
    storage: db.getStorageStatus(),
  });
});

adminRouter.post('/test-gemini', async (_req, res) => {
  const result = await testGeminiConnection();
  res.json(result);
});

adminRouter.get('/users', (_req, res) => {
  const users = db.data.users
    .map((u) => ({
      ...sanitizeUser(u),
      entitlement: db.computeEntitlement(u),
    }))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());

  res.json({ users });
});

adminRouter.post('/users/:id/extend-trial', (req: AuthenticatedRequest, res) => {
  const parsed = extendTrialSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid days count (1–365)' });
    return;
  }

  const target = db.data.users.find((u) => u.id === req.params.id);
  if (!target) {
    res.status(404).json({ error: 'User not found' });
    return;
  }

  const baseMs = Math.max(Date.now(), new Date(target.trialEndsAt).getTime());
  target.trialEndsAt = new Date(baseMs + parsed.data.days * 24 * 60 * 60 * 1000).toISOString();
  db.logAudit(
    req.user!.id,
    req.user!.email,
    'TRIAL_EXTENDED',
    target.email,
    `+${parsed.data.days} days (new end: ${target.trialEndsAt})`,
  );

  res.json({
    user: sanitizeUser(target),
    entitlement: db.computeEntitlement(target),
  });
});

adminRouter.post('/users/:id/block', (req: AuthenticatedRequest, res) => {
  const parsed = blockSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid blocked status' });
    return;
  }

  const target = db.data.users.find((u) => u.id === req.params.id);
  if (!target) {
    res.status(404).json({ error: 'User not found' });
    return;
  }
  if (target.role === 'admin') {
    res.status(400).json({ error: 'Cannot block an admin owner account' });
    return;
  }

  target.blocked = parsed.data.blocked;
  db.logAudit(
    req.user!.id,
    req.user!.email,
    parsed.data.blocked ? 'USER_BLOCKED' : 'USER_UNBLOCKED',
    target.email,
    'Updated via admin console',
  );

  res.json({ user: sanitizeUser(target) });
});

adminRouter.get('/keys', (_req, res) => {
  const keys = [...db.data.licenseKeys].sort(
    (a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
  res.json({ keys });
});

adminRouter.post('/keys', (req: AuthenticatedRequest, res) => {
  const parsed = createKeySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid key generation request', details: parsed.error.flatten() });
    return;
  }

  const created: LicenseKeyRecord[] = [];
  const now = new Date().toISOString();
  const durationDays = PLAN_DAYS[parsed.data.plan];

  for (let i = 0; i < parsed.data.count; i++) {
    let code = generateLicenseKeyCode();
    while (db.data.licenseKeys.some((k) => k.code === code)) {
      code = generateLicenseKeyCode();
    }

    const record: LicenseKeyRecord = {
      id: generateId('key'),
      code,
      plan: parsed.data.plan,
      durationDays,
      maxDevices: parsed.data.maxDevices,
      note: parsed.data.note,
      paymentRef: parsed.data.paymentRef,
      priceInr: parsed.data.priceInr,
      status: 'active',
      createdBy: req.user!.email,
      createdAt: now,
      redeemedByUserId: null,
      redeemedByEmail: null,
      redeemedAt: null,
      boundDeviceIds: [],
      expiresAt: null,
    };

    db.data.licenseKeys.push(record);
    created.push(record);
  }

  db.logAudit(
    req.user!.id,
    req.user!.email,
    'KEYS_GENERATED',
    `${created.length}x ${parsed.data.plan}`,
    `priceInr=${parsed.data.priceInr} ref=${parsed.data.paymentRef || 'none'}`,
  );

  res.status(201).json({ keys: created });
});

adminRouter.post('/keys/:id/revoke', (req: AuthenticatedRequest, res) => {
  const keyRecord = db.data.licenseKeys.find((k) => k.id === req.params.id);
  if (!keyRecord) {
    res.status(404).json({ error: 'License key not found' });
    return;
  }

  keyRecord.status = 'revoked';
  if (keyRecord.redeemedByUserId) {
    const ownerUser = db.data.users.find((u) => u.id === keyRecord.redeemedByUserId);
    if (ownerUser && ownerUser.redeemedKeyCode === keyRecord.code) {
      ownerUser.isLifetimePro = false;
      ownerUser.proExpiresAt = null;
      ownerUser.redeemedKeyCode = null;
    }
  }

  db.logAudit(req.user!.id, req.user!.email, 'KEY_REVOKED', keyRecord.code, 'Revoked via admin console');
  res.json({ key: keyRecord });
});

adminRouter.post('/keys/:id/reset-devices', (req: AuthenticatedRequest, res) => {
  const keyRecord = db.data.licenseKeys.find((k) => k.id === req.params.id);
  if (!keyRecord) {
    res.status(404).json({ error: 'License key not found' });
    return;
  }

  keyRecord.boundDeviceIds = [];
  db.logAudit(req.user!.id, req.user!.email, 'KEY_DEVICES_RESET', keyRecord.code, 'Cleared bound device list');
  res.json({ key: keyRecord });
});

adminRouter.get('/settings', (_req, res) => {
  res.json({ settings: db.data.settings });
});

adminRouter.patch('/settings', (req: AuthenticatedRequest, res) => {
  const parsed = settingsSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid settings update', details: parsed.error.flatten() });
    return;
  }

  db.data.settings = {
    ...db.data.settings,
    ...parsed.data,
  };
  db.logAudit(
    req.user!.id,
    req.user!.email,
    'SETTINGS_UPDATED',
    'app_settings',
    Object.keys(parsed.data).join(', '),
  );

  res.json({ settings: db.data.settings });
});

adminRouter.get('/audit-logs', (_req, res) => {
  res.json({ logs: db.data.auditLogs.slice(0, 100) });
});
