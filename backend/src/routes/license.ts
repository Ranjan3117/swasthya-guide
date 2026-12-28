import { Router } from 'express';
import { z } from 'zod';
import { db, sanitizeUser } from '../db/database.js';
import { requireAuth, type AuthenticatedRequest } from '../middleware/auth.js';

export const licenseRouter = Router();

const redeemSchema = z.object({
  code: z.string().trim().min(8).max(40),
  deviceId: z.string().trim().min(4).max(128).optional(),
});

licenseRouter.get('/status', requireAuth, (req: AuthenticatedRequest, res) => {
  res.json({
    entitlement: db.computeEntitlement(req.user!),
    redeemedKeyCode: req.user!.redeemedKeyCode,
    supportContact: db.data.settings.supportContact,
  });
});

licenseRouter.post('/redeem', requireAuth, (req: AuthenticatedRequest, res) => {
  const parsed = redeemSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Please enter a valid license key code (e.g. HLTH-XXXX-XXXX-XXXX).' });
    return;
  }

  const normalizedCode = parsed.data.code.toUpperCase().replace(/\s+/g, '');
  const keyRecord = db.data.licenseKeys.find((k) => k.code.toUpperCase() === normalizedCode);

  if (!keyRecord) {
    res.status(404).json({ error: 'License key not found. Please verify the code.' });
    return;
  }

  if (keyRecord.status === 'revoked') {
    res.status(403).json({ error: 'This license key has been revoked by the administrator.' });
    return;
  }

  const user = req.user!;
  const deviceId = parsed.data.deviceId ?? req.deviceId ?? 'unknown-device';

  if (keyRecord.status === 'redeemed' && keyRecord.redeemedByUserId !== user.id) {
    res.status(409).json({ error: 'This license key has already been redeemed on another account.' });
    return;
  }

  if (!keyRecord.boundDeviceIds.includes(deviceId)) {
    if (keyRecord.boundDeviceIds.length >= keyRecord.maxDevices) {
      res.status(403).json({
        error: `Device limit reached (${keyRecord.maxDevices} device${keyRecord.maxDevices > 1 ? 's' : ''}). Contact admin to reset devices.`,
      });
      return;
    }
    keyRecord.boundDeviceIds.push(deviceId);
  }

  const now = new Date();
  if (keyRecord.status === 'active') {
    keyRecord.status = 'redeemed';
    keyRecord.redeemedByUserId = user.id;
    keyRecord.redeemedByEmail = user.email;
    keyRecord.redeemedAt = now.toISOString();

    if (keyRecord.plan === 'lifetime' || keyRecord.durationDays === null) {
      keyRecord.expiresAt = null;
      user.isLifetimePro = true;
      user.proExpiresAt = null;
    } else {
      const baseMs =
        user.proExpiresAt && new Date(user.proExpiresAt).getTime() > now.getTime()
          ? new Date(user.proExpiresAt).getTime()
          : now.getTime();
      const newExpiry = new Date(baseMs + keyRecord.durationDays * 24 * 60 * 60 * 1000).toISOString();
      keyRecord.expiresAt = newExpiry;
      user.proExpiresAt = newExpiry;
    }

    user.redeemedKeyCode = keyRecord.code;
  }

  if (!user.activeDeviceIds.includes(deviceId)) {
    user.activeDeviceIds.push(deviceId);
  }

  db.logAudit(
    user.id,
    user.email,
    'LICENSE_REDEEMED',
    keyRecord.code,
    `Plan=${keyRecord.plan} device=${deviceId}`,
  );

  res.json({
    message: 'License key activated successfully! Full access unlocked.',
    user: sanitizeUser(user),
    entitlement: db.computeEntitlement(user),
    license: {
      code: keyRecord.code,
      plan: keyRecord.plan,
      expiresAt: keyRecord.expiresAt,
      boundDevices: keyRecord.boundDeviceIds.length,
      maxDevices: keyRecord.maxDevices,
    },
  });
});
