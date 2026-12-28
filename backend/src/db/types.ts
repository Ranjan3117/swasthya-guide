export type SupportedLanguage = 'en' | 'hi' | 'gu';

export type UserRole = 'user' | 'admin';

export type LicensePlan = '30d' | '365d' | 'lifetime';

export type EntitlementTier = 'owner' | 'pro' | 'trial' | 'expired';

export interface LocalizedText {
  en: string;
  hi: string;
  gu: string;
}

export interface LocalizedList {
  en: string[];
  hi: string[];
  gu: string[];
}

export interface UserRecord {
  id: string;
  name: string;
  email: string;
  passwordHash: string;
  role: UserRole;
  preferredLanguage: SupportedLanguage;
  createdAt: string;
  trialStartedAt: string;
  trialEndsAt: string;
  proExpiresAt: string | null; // null when never upgraded or when lifetime? tracked with isLifetimePro
  isLifetimePro: boolean;
  blocked: boolean;
  activeDeviceIds: string[];
  redeemedKeyCode: string | null;
  lastActiveAt: string;
}

export interface TrialDeviceRecord {
  deviceId: string;
  firstUserId: string;
  firstTrialStartedAt: string;
  trialEndsAt: string;
}

export interface LicenseKeyRecord {
  id: string;
  code: string;
  plan: LicensePlan;
  durationDays: number | null; // null for lifetime
  maxDevices: number;
  note: string;
  paymentRef: string;
  priceInr: number;
  status: 'active' | 'redeemed' | 'revoked';
  createdBy: string;
  createdAt: string;
  redeemedByUserId: string | null;
  redeemedByEmail: string | null;
  redeemedAt: string | null;
  boundDeviceIds: string[];
  expiresAt: string | null;
}

export interface HealthLogRecord {
  id: string;
  userId: string;
  type: 'blood_pressure' | 'blood_sugar' | 'heart_rate' | 'weight' | 'temperature' | 'symptom' | 'medication' | 'water';
  value: string;
  numericValue?: number;
  unit: string;
  note: string;
  recordedAt: string;
}

export interface DiseaseEntry {
  id: string;
  domain: 'medicine' | 'dental' | 'eye' | 'dermatology' | 'cardiology' | 'first_aid' | 'pediatrics' | 'mental_health';
  bodyRegion: 'head' | 'eyes' | 'mouth' | 'chest' | 'abdomen' | 'skin' | 'mind' | 'full_body';
  severity: 'routine' | 'moderate' | 'urgent';
  title: LocalizedText;
  summarySimple: LocalizedText;
  clinicalOverview: LocalizedText;
  symptoms: LocalizedList;
  causes: LocalizedList;
  prevention: LocalizedList;
  homeCare: LocalizedList;
  relatedMedicines: LocalizedList;
  whenToSeeDoctor: LocalizedText;
  researchHighlights: {
    title: string;
    source: string;
    year: number;
    url: string;
    takeaway: LocalizedText;
  }[];
}

export interface AiUsageRecord {
  userId: string;
  dateKey: string; // YYYY-MM-DD (UTC)
  count: number;
}

export interface AuditLogRecord {
  id: string;
  actorUserId: string;
  actorEmail: string;
  action: string;
  target: string;
  details: string;
  createdAt: string;
}

export interface AppSettings {
  maintenanceMode: boolean;
  announcement: LocalizedText;
  announcementEnabled: boolean;
  trialDays: number;
  trialDailyAiLimit: number;
  proDailyAiLimit: number;
  enableDeepModeForTrial: boolean;
  minAppVersion: string;
  supportContact: string;
}

export interface DatabaseSchema {
  version: number;
  users: UserRecord[];
  trialDevices: TrialDeviceRecord[];
  licenseKeys: LicenseKeyRecord[];
  healthLogs: HealthLogRecord[];
  aiUsage: AiUsageRecord[];
  auditLogs: AuditLogRecord[];
  settings: AppSettings;
}

export interface EntitlementInfo {
  tier: EntitlementTier;
  hasFullAccess: boolean;
  daysRemaining: number;
  trialEndsAt: string;
  proExpiresAt: string | null;
  isLifetimePro: boolean;
  aiUsedToday: number;
  aiDailyLimit: number;
  deepModeAllowed: boolean;
}
