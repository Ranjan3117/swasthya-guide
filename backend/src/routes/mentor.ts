import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db/database.js';
import type { HabitProfileRecord } from '../db/types.js';
import { requireAuth, type AuthenticatedRequest } from '../middleware/auth.js';
import { generateId } from '../services/crypto.js';
import { buildCustomizedDietPlan, computeHabitRisks } from '../services/mentor.js';

export const mentorRouter = Router();

mentorRouter.use(requireAuth);

// ===== 1. Personal Medical History Vault (Add / Edit / Delete) =====
const historySchema = z.object({
  title: z.string().trim().min(2).max(120),
  category: z
    .enum(['condition', 'allergy', 'surgery', 'lab_report', 'family_history', 'vaccination', 'prescription'])
    .default('condition'),
  phase: z.enum(['pre', 'present', 'post']).default('present'),
  status: z.enum(['active', 'monitoring', 'resolved']).default('active'),
  date: z.string().trim().max(40).default(() => new Date().toISOString().slice(0, 10)),
  doctorName: z.string().trim().max(100).default(''),
  medicines: z.string().trim().max(300).default(''),
  notes: z.string().trim().max(600).default(''),
});

mentorRouter.get('/history', (req: AuthenticatedRequest, res) => {
  const userId = req.user!.id;
  const phase = typeof req.query.phase === 'string' ? req.query.phase.trim() : '';
  const items = db.data.medicalHistory
    .filter((h) => h.userId === userId && (!phase || h.phase === phase))
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  res.json({ items });
});

mentorRouter.post('/history', (req: AuthenticatedRequest, res) => {
  const parsed = historySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid medical history record', details: parsed.error.flatten() });
    return;
  }
  const record = {
    id: generateId('medh'),
    userId: req.user!.id,
    ...parsed.data,
    updatedAt: new Date().toISOString(),
  };
  db.data.medicalHistory.push(record);
  db.save();
  res.status(201).json({ item: record });
});

mentorRouter.patch('/history/:id', (req: AuthenticatedRequest, res) => {
  const parsed = historySchema.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid update fields' });
    return;
  }
  const item = db.data.medicalHistory.find((h) => h.id === req.params.id && h.userId === req.user!.id);
  if (!item) {
    res.status(404).json({ error: 'Medical history record not found' });
    return;
  }
  Object.assign(item, parsed.data, { updatedAt: new Date().toISOString() });
  db.save();
  res.json({ item });
});

mentorRouter.delete('/history/:id', (req: AuthenticatedRequest, res) => {
  const idx = db.data.medicalHistory.findIndex((h) => h.id === req.params.id && h.userId === req.user!.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Medical history record not found' });
    return;
  }
  db.data.medicalHistory.splice(idx, 1);
  db.save();
  res.json({ deleted: true });
});

// ===== 2. Habit Mapper & Risk Predictor =====
const defaultHabit = (userId: string): HabitProfileRecord => ({
  userId,
  sleepHours: 7,
  exerciseMinutesPerWeek: 120,
  waterGlassesPerDay: 7,
  sugarIntake: 'moderate',
  saltIntake: 'moderate',
  screenHoursPerDay: 5,
  stressLevel: 'moderate',
  brushingPerDay: 2,
  smoking: false,
  alcohol: 'none',
  sunExposure: 'moderate',
  updatedAt: new Date().toISOString(),
});

const habitSchema = z.object({
  sleepHours: z.number().min(2).max(14),
  exerciseMinutesPerWeek: z.number().min(0).max(1500),
  waterGlassesPerDay: z.number().min(1).max(20),
  sugarIntake: z.enum(['low', 'moderate', 'high']),
  saltIntake: z.enum(['low', 'moderate', 'high']),
  screenHoursPerDay: z.number().min(0).max(18),
  stressLevel: z.enum(['low', 'moderate', 'high']),
  brushingPerDay: z.number().min(0).max(5),
  smoking: z.boolean(),
  alcohol: z.enum(['none', 'occasional', 'frequent']),
  sunExposure: z.enum(['low', 'moderate', 'high']),
});

mentorRouter.get('/habits', (req: AuthenticatedRequest, res) => {
  const profile = db.data.habits.find((h) => h.userId === req.user!.id) ?? defaultHabit(req.user!.id);
  res.json({ profile, analysis: computeHabitRisks(profile) });
});

mentorRouter.put('/habits', (req: AuthenticatedRequest, res) => {
  const parsed = habitSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid habit values', details: parsed.error.flatten() });
    return;
  }
  const idx = db.data.habits.findIndex((h) => h.userId === req.user!.id);
  const record: HabitProfileRecord = {
    userId: req.user!.id,
    ...parsed.data,
    updatedAt: new Date().toISOString(),
  };
  if (idx === -1) db.data.habits.push(record);
  else db.data.habits[idx] = record;
  db.save();
  res.json({ profile: record, analysis: computeHabitRisks(record) });
});

// ===== 3. AI Dietitian (Customized Diet Plans — Generate / Save / Edit / Delete) =====
const dietCreateSchema = z.object({
  title: z.string().trim().max(120).optional(),
  goal: z.enum(['weight_loss', 'blood_sugar', 'heart_bp', 'recovery', 'weight_gain', 'wellness']).default('wellness'),
  preference: z.enum(['veg', 'eggitarian', 'non_veg', 'vegan', 'jain']).default('veg'),
  age: z.number().min(5).max(110).default(30),
  sex: z.enum(['male', 'female', 'other']).default('other'),
  weightKg: z.number().min(15).max(250).default(65),
  heightCm: z.number().min(90).max(230).default(165),
  activityLevel: z.enum(['sedentary', 'light', 'moderate', 'active']).default('light'),
  conditions: z.array(z.string().trim().max(80)).max(12).default([]),
  allergies: z.string().trim().max(240).default(''),
});

const dietPatchSchema = z.object({
  title: z.string().trim().min(2).max(120).optional(),
  notes: z.string().trim().max(600).optional(),
});

mentorRouter.get('/diet-plans', (req: AuthenticatedRequest, res) => {
  const plans = db.data.dietPlans
    .filter((p) => p.userId === req.user!.id)
    .sort((a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime());
  res.json({ plans });
});

mentorRouter.post('/diet-plans', (req: AuthenticatedRequest, res) => {
  const parsed = dietCreateSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid diet plan inputs', details: parsed.error.flatten() });
    return;
  }

  // Auto-include active medical conditions if user didn't pass any explicitly
  const autoConditions =
    parsed.data.conditions.length > 0
      ? parsed.data.conditions
      : db.data.medicalHistory
          .filter((h) => h.userId === req.user!.id && h.status === 'active')
          .map((h) => h.title)
          .slice(0, 6);

  const built = buildCustomizedDietPlan({
    ...parsed.data,
    conditions: autoConditions,
  });
  const now = new Date().toISOString();
  const plan = {
    id: generateId('diet'),
    userId: req.user!.id,
    ...built,
    createdAt: now,
    updatedAt: now,
  };
  db.data.dietPlans.push(plan);
  db.save();
  res.status(201).json({ plan });
});

mentorRouter.patch('/diet-plans/:id', (req: AuthenticatedRequest, res) => {
  const parsed = dietPatchSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid diet plan update' });
    return;
  }
  const plan = db.data.dietPlans.find((p) => p.id === req.params.id && p.userId === req.user!.id);
  if (!plan) {
    res.status(404).json({ error: 'Diet plan not found' });
    return;
  }
  Object.assign(plan, parsed.data, { updatedAt: new Date().toISOString() });
  db.save();
  res.json({ plan });
});

mentorRouter.delete('/diet-plans/:id', (req: AuthenticatedRequest, res) => {
  const idx = db.data.dietPlans.findIndex((p) => p.id === req.params.id && p.userId === req.user!.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Diet plan not found' });
    return;
  }
  db.data.dietPlans.splice(idx, 1);
  db.save();
  res.json({ deleted: true });
});

// ===== 4. Medication & Checkup Reminders (Add / Edit / Toggle / Delete) =====
const reminderSchema = z.object({
  title: z.string().trim().min(2).max(120),
  category: z.enum(['medication', 'checkup', 'hydration', 'exercise', 'diet']).default('medication'),
  time: z.string().trim().min(3).max(16).default('08:00'),
  frequency: z.enum(['daily', 'weekly', 'as_needed']).default('daily'),
  enabled: z.boolean().default(true),
  note: z.string().trim().max(240).default(''),
});

mentorRouter.get('/reminders', (req: AuthenticatedRequest, res) => {
  const reminders = db.data.reminders
    .filter((r) => r.userId === req.user!.id)
    .sort((a, b) => a.time.localeCompare(b.time));
  res.json({ reminders });
});

mentorRouter.post('/reminders', (req: AuthenticatedRequest, res) => {
  const parsed = reminderSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid reminder' });
    return;
  }
  const record = {
    id: generateId('rem'),
    userId: req.user!.id,
    ...parsed.data,
    updatedAt: new Date().toISOString(),
  };
  db.data.reminders.push(record);
  db.save();
  res.status(201).json({ reminder: record });
});

mentorRouter.patch('/reminders/:id', (req: AuthenticatedRequest, res) => {
  const parsed = reminderSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid reminder update' });
    return;
  }
  const item = db.data.reminders.find((r) => r.id === req.params.id && r.userId === req.user!.id);
  if (!item) {
    res.status(404).json({ error: 'Reminder not found' });
    return;
  }
  Object.assign(item, parsed.data, { updatedAt: new Date().toISOString() });
  db.save();
  res.json({ reminder: item });
});

mentorRouter.delete('/reminders/:id', (req: AuthenticatedRequest, res) => {
  const idx = db.data.reminders.findIndex((r) => r.id === req.params.id && r.userId === req.user!.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Reminder not found' });
    return;
  }
  db.data.reminders.splice(idx, 1);
  db.save();
  res.json({ deleted: true });
});

// ===== 5. Pre-Doctor Visit Complete Summary Report =====
mentorRouter.get('/doctor-summary', (req: AuthenticatedRequest, res) => {
  const userId = req.user!.id;
  const history = db.data.medicalHistory.filter((h) => h.userId === userId);
  const logs = db.data.healthLogs
    .filter((l) => l.userId === userId)
    .sort((a, b) => new Date(b.recordedAt).getTime() - new Date(a.recordedAt).getTime())
    .slice(0, 10);
  const habit = db.data.habits.find((h) => h.userId === userId) ?? defaultHabit(userId);
  const analysis = computeHabitRisks(habit);

  res.json({
    generatedAt: new Date().toISOString(),
    patientName: req.user!.name,
    counts: {
      pre: history.filter((h) => h.phase === 'pre').length,
      present: history.filter((h) => h.phase === 'present').length,
      post: history.filter((h) => h.phase === 'post').length,
      recentLogs: logs.length,
    },
    history,
    recentLogs: logs,
    overallWellnessScore: analysis.overallWellnessScore,
    topRisks: analysis.risks.slice(0, 3),
    suggestedDoctorQuestions: [
      'Are my current medications safe together with no interactions?',
      'Which preventive blood tests or screenings should I schedule next?',
      'What warning signs should prompt an urgent hospital visit?',
    ],
  });
});
