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

export type ConditionPhase = 'pre' | 'present' | 'post';

export interface MedicalHistoryRecord {
  id: string;
  userId: string;
  title: string;
  category: 'condition' | 'allergy' | 'surgery' | 'lab_report' | 'family_history' | 'vaccination' | 'prescription';
  phase: ConditionPhase;
  status: 'active' | 'monitoring' | 'resolved';
  date: string;
  doctorName: string;
  medicines: string;
  notes: string;
  updatedAt: string;
}

export interface HabitProfileRecord {
  userId: string;
  sleepHours: number;
  exerciseMinutesPerWeek: number;
  waterGlassesPerDay: number;
  sugarIntake: 'low' | 'moderate' | 'high';
  saltIntake: 'low' | 'moderate' | 'high';
  screenHoursPerDay: number;
  stressLevel: 'low' | 'moderate' | 'high';
  brushingPerDay: number;
  smoking: boolean;
  alcohol: 'none' | 'occasional' | 'frequent';
  sunExposure: 'low' | 'moderate' | 'high';
  updatedAt: string;
}

export interface DietMealSlot {
  slot: string;
  time: string;
  suggestion: string;
  benefit: string;
}

export interface DietPlanRecord {
  id: string;
  userId: string;
  title: string;
  goal: 'weight_loss' | 'blood_sugar' | 'heart_bp' | 'recovery' | 'weight_gain' | 'wellness';
  preference: 'veg' | 'eggitarian' | 'non_veg' | 'vegan' | 'jain';
  age: number;
  sex: 'male' | 'female' | 'other';
  weightKg: number;
  heightCm: number;
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active';
  conditions: string[];
  allergies: string;
  bmi: number;
  dailyCalories: number;
  macros: { proteinG: number; carbsG: number; fatsG: number; fiberG: number; waterLiters: number };
  meals: DietMealSlot[];
  enjoyFoods: string[];
  limitFoods: string[];
  aiEnhanced: boolean;
  notes: string;
  createdAt: string;
  updatedAt: string;
}

export interface ReminderRecord {
  id: string;
  userId: string;
  title: string;
  category: 'medication' | 'checkup' | 'hydration' | 'exercise' | 'diet';
  time: string; // e.g. "08:00"
  frequency: 'daily' | 'weekly' | 'as_needed';
  enabled: boolean;
  note: string;
  updatedAt: string;
}

export interface DatabaseSchema {
  version: number;
  users: UserRecord[];
  trialDevices: TrialDeviceRecord[];
  licenseKeys: LicenseKeyRecord[];
  healthLogs: HealthLogRecord[];
  medicalHistory: MedicalHistoryRecord[];
  habits: HabitProfileRecord[];
  dietPlans: DietPlanRecord[];
  reminders: ReminderRecord[];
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
