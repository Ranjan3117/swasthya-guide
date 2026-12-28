import { Router } from 'express';
import { z } from 'zod';
import { db } from '../db/database.js';
import { requireAuth, type AuthenticatedRequest } from '../middleware/auth.js';
import { generateId } from '../services/crypto.js';

export const trackerRouter = Router();

const createLogSchema = z.object({
  type: z.enum(['blood_pressure', 'blood_sugar', 'heart_rate', 'weight', 'temperature', 'symptom', 'medication', 'water']),
  value: z.string().trim().min(1).max(60),
  numericValue: z.number().finite().optional(),
  unit: z.string().trim().max(24).default(''),
  note: z.string().trim().max(280).default(''),
  recordedAt: z.string().datetime().optional(),
});

trackerRouter.use(requireAuth);

trackerRouter.get('/logs', (req: AuthenticatedRequest, res) => {
  const userId = req.user!.id;
  const typeFilter = typeof req.query.type === 'string' ? req.query.type.trim() : '';

  const logs = db.data.healthLogs
    .filter((l) => l.userId === userId && (!typeFilter || l.type === typeFilter))
    .sort((a, b) => new Date(b.recordedAt).getTime() - new Date(a.recordedAt).getTime())
    .slice(0, 200);

  res.json({ logs });
});

trackerRouter.post('/logs', (req: AuthenticatedRequest, res) => {
  const parsed = createLogSchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid health log entry', details: parsed.error.flatten() });
    return;
  }

  const record = {
    id: generateId('log'),
    userId: req.user!.id,
    type: parsed.data.type,
    value: parsed.data.value,
    numericValue: parsed.data.numericValue,
    unit: parsed.data.unit,
    note: parsed.data.note,
    recordedAt: parsed.data.recordedAt ?? new Date().toISOString(),
  };

  db.data.healthLogs.push(record);
  db.save();

  res.status(201).json({ log: record });
});

trackerRouter.patch('/logs/:id', (req: AuthenticatedRequest, res) => {
  const parsed = createLogSchema.partial().safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: 'Invalid health log update' });
    return;
  }
  const log = db.data.healthLogs.find((l) => l.id === req.params.id && l.userId === req.user!.id);
  if (!log) {
    res.status(404).json({ error: 'Health log not found' });
    return;
  }
  Object.assign(log, parsed.data);
  db.save();
  res.json({ log });
});

trackerRouter.delete('/logs/:id', (req: AuthenticatedRequest, res) => {
  const idx = db.data.healthLogs.findIndex((l) => l.id === req.params.id && l.userId === req.user!.id);
  if (idx === -1) {
    res.status(404).json({ error: 'Health log not found' });
    return;
  }

  db.data.healthLogs.splice(idx, 1);
  db.save();
  res.json({ deleted: true });
});
