export interface OverviewStats {
  totalUsers: number;
  activeTrials: number;
  proUsers: number;
  expiredUsers: number;
  keysActive: number;
  keysRedeemed: number;
  keysRevoked: number;
  revenueInr: number;
  aiCallsToday: number;
  totalHealthLogs: number;
  gemini?: {
    configured: boolean;
    model: string;
    lastError: string | null;
  };
  storage?: {
    mode: 'postgres' | 'local_json';
    connected: boolean;
    lastError: string | null;
  };
}

export interface Entitlement {
  tier: 'owner' | 'pro' | 'trial' | 'expired';
  hasFullAccess: boolean;
  daysRemaining: number;
  trialEndsAt: string;
  proExpiresAt: string | null;
  isLifetimePro: boolean;
  aiUsedToday: number;
  aiDailyLimit: number;
  deepModeAllowed: boolean;
}

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  preferredLanguage: 'en' | 'hi' | 'gu';
  blocked: boolean;
  activeDeviceIds: string[];
  redeemedKeyCode: string | null;
  createdAt: string;
  entitlement: Entitlement;
}

export interface LicenseKey {
  id: string;
  code: string;
  plan: '30d' | '365d' | 'lifetime';
  durationDays: number | null;
  maxDevices: number;
  note: string;
  paymentRef: string;
  priceInr: number;
  status: 'active' | 'redeemed' | 'revoked';
  createdAt: string;
  redeemedByEmail: string | null;
  redeemedAt: string | null;
  boundDeviceIds: string[];
  expiresAt: string | null;
}

export interface AppSettings {
  maintenanceMode: boolean;
  announcementEnabled: boolean;
  announcement: { en: string; hi: string; gu: string };
  trialDays: number;
  trialDailyAiLimit: number;
  proDailyAiLimit: number;
  enableDeepModeForTrial: boolean;
  minAppVersion: string;
  supportContact: string;
}

export interface AuditLog {
  id: string;
  actorEmail: string;
  action: string;
  target: string;
  details: string;
  createdAt: string;
}
