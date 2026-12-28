import type { NextFunction, Request, Response } from 'express';
import { db } from '../db/database.js';
import type { EntitlementInfo, UserRecord } from '../db/types.js';
import { verifyToken } from '../services/crypto.js';

export interface AuthenticatedRequest extends Request {
  user?: UserRecord;
  deviceId?: string;
  entitlement?: EntitlementInfo;
}

export function requireAuth(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    res.status(401).json({ error: 'Authentication required' });
    return;
  }

  const token = header.slice('Bearer '.length).trim();
  const payload = verifyToken(token);
  if (!payload) {
    res.status(401).json({ error: 'Invalid or expired session token' });
    return;
  }

  const user = db.data.users.find((u) => u.id === payload.sub);
  if (!user) {
    res.status(401).json({ error: 'Account not found' });
    return;
  }

  if (user.blocked) {
    res.status(403).json({ error: 'Account has been suspended by the administrator' });
    return;
  }

  user.lastActiveAt = new Date().toISOString();
  req.user = user;
  req.deviceId = payload.deviceId;
  req.entitlement = db.computeEntitlement(user);
  next();
}

export function requireAdmin(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  if (!req.user || req.user.role !== 'admin') {
    res.status(403).json({ error: 'Admin privileges required' });
    return;
  }
  next();
}

export function requireActiveAccess(req: AuthenticatedRequest, res: Response, next: NextFunction): void {
  const ent = req.entitlement;
  if (!ent || !ent.hasFullAccess) {
    res.status(402).json({
      error: 'Trial expired. Please redeem a license key to unlock full access.',
      code: 'TRIAL_EXPIRED',
      entitlement: ent,
    });
    return;
  }
  next();
}
