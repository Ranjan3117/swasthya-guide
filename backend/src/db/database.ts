import fs from 'node:fs';
import path from 'node:path';
import { config } from '../config.js';
import { generateId, hashPassword } from '../services/crypto.js';
import type { DatabaseSchema, EntitlementInfo, UserRecord } from './types.js';

function addDaysIso(from: Date, days: number): string {
  return new Date(from.getTime() + days * 24 * 60 * 60 * 1000).toISOString();
}

export function todayDateKey(): string {
  return new Date().toISOString().slice(0, 10);
}

function createInitialDb(): DatabaseSchema {
  const now = new Date();
  const owner: UserRecord = {
    id: 'usr_owner_bootstrap',
    name: config.adminName,
    email: config.adminEmail,
    passwordHash: hashPassword(config.adminPassword),
    role: 'admin',
    preferredLanguage: 'en',
    createdAt: now.toISOString(),
    trialStartedAt: now.toISOString(),
    trialEndsAt: addDaysIso(now, 36500),
    proExpiresAt: null,
    isLifetimePro: true,
    blocked: false,
    activeDeviceIds: [],
    redeemedKeyCode: 'OWNER-FULL-ACCESS',
    lastActiveAt: now.toISOString(),
  };

  return {
    version: 1,
    users: [owner],
    trialDevices: [],
    licenseKeys: [],
    healthLogs: [],
    aiUsage: [],
    auditLogs: [
      {
        id: generateId('aud'),
        actorUserId: owner.id,
        actorEmail: owner.email,
        action: 'SYSTEM_BOOTSTRAP',
        target: owner.email,
        details: 'Initialized Phase 1 database and owner admin account',
        createdAt: now.toISOString(),
      },
    ],
    settings: {
      maintenanceMode: false,
      announcementEnabled: true,
      announcement: {
        en: 'SwasthyaGuide Phase 1 is live in English, Hindi, and Gujarati. Educational reference only — emergencies: call 108 / 112.',
        hi: 'स्वास्थ्यगाइड फेज 1 अब अंग्रेज़ी, हिन्दी और गुजराती में उपलब्ध है। आपातकाल में 108 / 112 पर कॉल करें।',
        gu: 'સ્વાસ્થ્યગાઈડ ફેઝ 1 હવે અંગ્રેજી, હિન્દી અને ગુજરાતીમાં ઉપલબ્ધ છે. કટોકટીમાં 108 / 112 પર કૉલ કરો.',
      },
      trialDays: config.trialDays,
      trialDailyAiLimit: config.trialDailyAiLimit,
      proDailyAiLimit: config.proDailyAiLimit,
      enableDeepModeForTrial: true,
      minAppVersion: '1.0.0',
      supportContact: 'support@swasthyaguide.local',
    },
  };
}

class JsonDatabase {
  private state: DatabaseSchema;
  private filePath: string;

  constructor(filePath: string) {
    this.filePath = filePath;
    this.state = this.loadOrCreate();
  }

  private loadOrCreate(): DatabaseSchema {
    const dir = path.dirname(this.filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (fs.existsSync(this.filePath)) {
      const raw = fs.readFileSync(this.filePath, 'utf8');
      const parsed = JSON.parse(raw) as DatabaseSchema;
      this.ensureAdminExists(parsed);
      return parsed;
    }
    const fresh = createInitialDb();
    this.writeAtomic(fresh);
    return fresh;
  }

  private ensureAdminExists(db: DatabaseSchema): void {
    const existing = db.users.find((u) => u.email.toLowerCase() === config.adminEmail);
    if (!existing) {
      const now = new Date();
      db.users.push({
        id: 'usr_owner_bootstrap',
        name: config.adminName,
        email: config.adminEmail,
        passwordHash: hashPassword(config.adminPassword),
        role: 'admin',
        preferredLanguage: 'en',
        createdAt: now.toISOString(),
        trialStartedAt: now.toISOString(),
        trialEndsAt: addDaysIso(now, 36500),
        proExpiresAt: null,
        isLifetimePro: true,
        blocked: false,
        activeDeviceIds: [],
        redeemedKeyCode: 'OWNER-FULL-ACCESS',
        lastActiveAt: now.toISOString(),
      });
      this.writeAtomic(db);
      return;
    }

    let changed = false;
    if (existing.role !== 'admin') {
      existing.role = 'admin';
      changed = true;
    }
    if (!existing.isLifetimePro) {
      existing.isLifetimePro = true;
      changed = true;
    }
    if (existing.blocked) {
      existing.blocked = false;
      changed = true;
    }
    if (config.adminPasswordExplicit) {
      existing.passwordHash = hashPassword(config.adminPassword);
      changed = true;
    }
    if (changed) {
      this.writeAtomic(db);
    }
  }

  private writeAtomic(data: DatabaseSchema): void {
    const dir = path.dirname(this.filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const tempPath = `${this.filePath}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf8');
    fs.renameSync(tempPath, this.filePath);
  }

  public get data(): DatabaseSchema {
    return this.state;
  }

  public save(): void {
    this.writeAtomic(this.state);
  }

  public resetForPath(newPath: string): void {
    this.filePath = newPath;
    this.state = this.loadOrCreate();
  }

  public logAudit(actorUserId: string, actorEmail: string, action: string, target: string, details: string): void {
    this.state.auditLogs.unshift({
      id: generateId('aud'),
      actorUserId,
      actorEmail,
      action,
      target,
      details,
      createdAt: new Date().toISOString(),
    });
    if (this.state.auditLogs.length > 500) {
      this.state.auditLogs = this.state.auditLogs.slice(0, 500);
    }
    this.save();
  }

  public getAiUsageToday(userId: string): number {
    const key = todayDateKey();
    const record = this.state.aiUsage.find((u) => u.userId === userId && u.dateKey === key);
    return record?.count ?? 0;
  }

  public incrementAiUsage(userId: string): number {
    const key = todayDateKey();
    let record = this.state.aiUsage.find((u) => u.userId === userId && u.dateKey === key);
    if (!record) {
      record = { userId, dateKey: key, count: 0 };
      this.state.aiUsage.push(record);
    }
    record.count += 1;
    this.save();
    return record.count;
  }

  public computeEntitlement(user: UserRecord): EntitlementInfo {
    const nowMs = Date.now();
    const aiUsedToday = this.getAiUsageToday(user.id);
    const { trialDailyAiLimit, proDailyAiLimit, enableDeepModeForTrial } = this.state.settings;

    if (user.role === 'admin') {
      return {
        tier: 'owner',
        hasFullAccess: true,
        daysRemaining: 9999,
        trialEndsAt: user.trialEndsAt,
        proExpiresAt: null,
        isLifetimePro: true,
        aiUsedToday,
        aiDailyLimit: 99999,
        deepModeAllowed: true,
      };
    }

    if (user.isLifetimePro) {
      return {
        tier: 'pro',
        hasFullAccess: true,
        daysRemaining: 9999,
        trialEndsAt: user.trialEndsAt,
        proExpiresAt: null,
        isLifetimePro: true,
        aiUsedToday,
        aiDailyLimit: proDailyAiLimit,
        deepModeAllowed: true,
      };
    }

    if (user.proExpiresAt) {
      const proEndMs = new Date(user.proExpiresAt).getTime();
      if (proEndMs > nowMs) {
        return {
          tier: 'pro',
          hasFullAccess: true,
          daysRemaining: Math.ceil((proEndMs - nowMs) / (1000 * 60 * 60 * 24)),
          trialEndsAt: user.trialEndsAt,
          proExpiresAt: user.proExpiresAt,
          isLifetimePro: false,
          aiUsedToday,
          aiDailyLimit: proDailyAiLimit,
          deepModeAllowed: true,
        };
      }
    }

    const trialEndMs = new Date(user.trialEndsAt).getTime();
    if (trialEndMs > nowMs) {
      return {
        tier: 'trial',
        hasFullAccess: true,
        daysRemaining: Math.max(1, Math.ceil((trialEndMs - nowMs) / (1000 * 60 * 60 * 24))),
        trialEndsAt: user.trialEndsAt,
        proExpiresAt: user.proExpiresAt,
        isLifetimePro: false,
        aiUsedToday,
        aiDailyLimit: trialDailyAiLimit,
        deepModeAllowed: enableDeepModeForTrial,
      };
    }

    return {
      tier: 'expired',
      hasFullAccess: false,
      daysRemaining: 0,
      trialEndsAt: user.trialEndsAt,
      proExpiresAt: user.proExpiresAt,
      isLifetimePro: false,
      aiUsedToday,
      aiDailyLimit: 0,
      deepModeAllowed: false,
    };
  }
}

export const db = new JsonDatabase(config.dataFilePath);

export function sanitizeUser(user: UserRecord) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    preferredLanguage: user.preferredLanguage,
    createdAt: user.createdAt,
    trialStartedAt: user.trialStartedAt,
    trialEndsAt: user.trialEndsAt,
    proExpiresAt: user.proExpiresAt,
    isLifetimePro: user.isLifetimePro,
    blocked: user.blocked,
    activeDeviceIds: user.activeDeviceIds,
    redeemedKeyCode: user.redeemedKeyCode,
    lastActiveAt: user.lastActiveAt,
  };
}
