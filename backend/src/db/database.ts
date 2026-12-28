import fs from 'node:fs';
import path from 'node:path';
import { Pool } from 'pg';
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
    version: 2,
    users: [owner],
    trialDevices: [],
    licenseKeys: [],
    healthLogs: [],
    medicalHistory: [],
    habits: [],
    dietPlans: [],
    reminders: [],
    aiUsage: [],
    auditLogs: [
      {
        id: generateId('aud'),
        actorUserId: owner.id,
        actorEmail: owner.email,
        action: 'SYSTEM_BOOTSTRAP',
        target: owner.email,
        details: 'Initialized database and owner admin account',
        createdAt: now.toISOString(),
      },
    ],
    settings: {
      maintenanceMode: false,
      announcementEnabled: true,
      announcement: {
        en: 'SwasthyaGuide v3.0 AI Health Mentor is live! Try fuzzy Medicine Search, Medical Vault, AI Dietitian & Habit Risk Mapper.',
        hi: 'स्वास्थ्यगाइड v3.0 AI हेल्थ मेंटर अब लाइव है! दवा खोज, मेडिकल वॉल्ट, डाइटीशियन और आदत जोखिम मैपर आज़माएं।',
        gu: 'સ્વાસ્થ્યગાઈડ v3.0 AI હેલ્થ મેન્ટર હવે લાઈવ છે! દવા શોધ, મેડિકલ વૉલ્ટ, ડાયેટિશિયન અને હેબિટ રિસ્ક મેપર અજમાવો.',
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

function normalizeSchema(parsed: Partial<DatabaseSchema>): DatabaseSchema {
  return {
    version: Math.max(2, parsed.version ?? 1),
    users: Array.isArray(parsed.users) ? parsed.users : [],
    trialDevices: Array.isArray(parsed.trialDevices) ? parsed.trialDevices : [],
    licenseKeys: Array.isArray(parsed.licenseKeys) ? parsed.licenseKeys : [],
    healthLogs: Array.isArray(parsed.healthLogs) ? parsed.healthLogs : [],
    medicalHistory: Array.isArray(parsed.medicalHistory) ? parsed.medicalHistory : [],
    habits: Array.isArray(parsed.habits) ? parsed.habits : [],
    dietPlans: Array.isArray(parsed.dietPlans) ? parsed.dietPlans : [],
    reminders: Array.isArray(parsed.reminders) ? parsed.reminders : [],
    aiUsage: Array.isArray(parsed.aiUsage) ? parsed.aiUsage : [],
    auditLogs: Array.isArray(parsed.auditLogs) ? parsed.auditLogs : [],
    settings: parsed.settings ?? createInitialDb().settings,
  };
}

export interface StorageStatus {
  mode: 'postgres' | 'local_json';
  connected: boolean;
  lastError: string | null;
}

class SwasthyaDatabase {
  private state: DatabaseSchema;
  private filePath: string;
  private pool: Pool | null = null;
  private saveChain: Promise<void> = Promise.resolve();
  private storageMode: 'postgres' | 'local_json' = 'local_json';
  private pgConnected = false;
  private lastStorageError: string | null = null;

  constructor(filePath: string) {
    this.filePath = filePath;
    this.state = this.loadLocalOrCreate();
  }

  private loadLocalOrCreate(): DatabaseSchema {
    const dir = path.dirname(this.filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    if (fs.existsSync(this.filePath)) {
      const raw = fs.readFileSync(this.filePath, 'utf8');
      const parsed = normalizeSchema(JSON.parse(raw) as Partial<DatabaseSchema>);
      this.ensureAdminExists(parsed, true);
      return parsed;
    }
    const fresh = createInitialDb();
    this.writeLocalAtomic(fresh);
    return fresh;
  }

  public async init(): Promise<void> {
    if (!config.databaseUrl) {
      this.storageMode = 'local_json';
      this.pgConnected = false;
      this.lastStorageError = null;
      return;
    }

    const isLocalHost = /localhost|127\.0\.0\.1/i.test(config.databaseUrl);
    try {
      this.pool = new Pool({
        connectionString: config.databaseUrl,
        ssl: isLocalHost ? false : { rejectUnauthorized: false },
        max: 5,
        idleTimeoutMillis: 30000,
        connectionTimeoutMillis: 15000,
      });

      await this.pool.query(`
        CREATE TABLE IF NOT EXISTS swasthya_state (
          id TEXT PRIMARY KEY,
          data JSONB NOT NULL,
          updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
        );
      `);

      const existing = await this.pool.query<{ data: Partial<DatabaseSchema> }>(
        'SELECT data FROM swasthya_state WHERE id = $1',
        ['main'],
      );

      if (existing.rows.length > 0 && existing.rows[0].data) {
        this.state = normalizeSchema(existing.rows[0].data);
        this.ensureAdminExists(this.state, false);
        await this.writePostgresNow(this.state);
      } else {
        this.ensureAdminExists(this.state, false);
        await this.writePostgresNow(this.state);
      }

      this.storageMode = 'postgres';
      this.pgConnected = true;
      this.lastStorageError = null;
      console.log('[DB] Connected to persistent PostgreSQL storage (free cloud safe).');
    } catch (err) {
      this.storageMode = 'local_json';
      this.pgConnected = false;
      this.lastStorageError = err instanceof Error ? err.message : 'Failed to connect to PostgreSQL';
      console.error('[DB] PostgreSQL connection failed; falling back to local JSON:', this.lastStorageError);
      if (this.pool) {
        await this.pool.end().catch(() => {});
        this.pool = null;
      }
    }
  }

  public getStorageStatus(): StorageStatus {
    return {
      mode: this.storageMode,
      connected: this.storageMode === 'postgres' ? this.pgConnected : true,
      lastError: this.lastStorageError,
    };
  }

  private ensureAdminExists(db: DatabaseSchema, writeLocalIfChanged: boolean): void {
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
      if (writeLocalIfChanged) this.writeLocalAtomic(db);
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
    if (changed && writeLocalIfChanged) {
      this.writeLocalAtomic(db);
    }
  }

  private writeLocalAtomic(data: DatabaseSchema): void {
    const dir = path.dirname(this.filePath);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const tempPath = `${this.filePath}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf8');
    fs.renameSync(tempPath, this.filePath);
  }

  private async writePostgresNow(data: DatabaseSchema): Promise<void> {
    if (!this.pool) return;
    await this.pool.query(
      `INSERT INTO swasthya_state (id, data, updated_at)
       VALUES ($1, $2::jsonb, NOW())
       ON CONFLICT (id) DO UPDATE SET data = EXCLUDED.data, updated_at = NOW();`,
      ['main', JSON.stringify(data)],
    );
  }

  public get data(): DatabaseSchema {
    return this.state;
  }

  public save(): void {
    if (this.storageMode === 'postgres' && this.pool) {
      const snapshot = structuredClone(this.state);
      this.saveChain = this.saveChain
        .then(() => this.writePostgresNow(snapshot))
        .then(() => {
          this.pgConnected = true;
          this.lastStorageError = null;
        })
        .catch((err) => {
          this.lastStorageError = err instanceof Error ? err.message : 'PostgreSQL write failed';
          console.error('[DB] PostgreSQL write failed:', this.lastStorageError);
        });
      return;
    }
    this.writeLocalAtomic(this.state);
  }

  public async flush(): Promise<void> {
    await this.saveChain;
  }

  public async close(): Promise<void> {
    await this.flush();
    if (this.pool) {
      await this.pool.end().catch(() => {});
      this.pool = null;
    }
  }

  public resetForPath(newPath: string): void {
    this.storageMode = 'local_json';
    this.pool = null;
    this.pgConnected = false;
    this.lastStorageError = null;
    this.filePath = newPath;
    this.state = this.loadLocalOrCreate();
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

export const db = new SwasthyaDatabase(config.dataFilePath);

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
