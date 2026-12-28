import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, before, test } from 'node:test';
import type { Server } from 'node:http';
import { config } from '../config.js';
import { db } from '../db/database.js';
import { createApp } from '../index.js';

let server: Server;
let baseUrl = '';
let tempDir = '';

before(async () => {
  tempDir = fs.mkdtempSync(path.join(os.tmpdir(), 'swasthya-test-'));
  db.resetForPath(path.join(tempDir, 'test_db.json'));

  const app = createApp();
  await new Promise<void>((resolve) => {
    server = app.listen(0, () => {
      const addr = server.address();
      if (addr && typeof addr === 'object') {
        baseUrl = `http://127.0.0.1:${addr.port}`;
      }
      resolve();
    });
  });
});

after(async () => {
  await new Promise<void>((resolve) => server.close(() => resolve()));
  fs.rmSync(tempDir, { recursive: true, force: true });
});

async function api(route: string, options: RequestInit = {}) {
  const res = await fetch(`${baseUrl}${route}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers ?? {}),
    },
  });
  const body = (await res.json()) as Record<string, any>;
  return { status: res.status, body };
}

test('health endpoint and public config return EN/HI/GU support', async () => {
  const health = await api('/api/health');
  assert.equal(health.status, 200);
  assert.equal(health.body.status, 'ok');
  assert.deepEqual(health.body.supportedLanguages, ['en', 'hi', 'gu']);

  const cfg = await api('/api/app/config');
  assert.equal(cfg.status, 200);
  assert.equal(cfg.body.trialDays, 7);
  assert.equal(cfg.body.emergencyNumbers.indiaAmbulance, '108');
});

test('user registration grants 7-day trial and reuses device trial window for anti-abuse', async () => {
  const reg1 = await api('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({
      name: 'Asha Patel',
      email: 'asha@example.com',
      password: 'password123',
      deviceId: 'device-abc-1',
      preferredLanguage: 'gu',
    }),
  });
  assert.equal(reg1.status, 201);
  assert.equal(reg1.body.entitlement.tier, 'trial');
  assert.equal(reg1.body.entitlement.daysRemaining, 7);
  assert.equal(reg1.body.deviceTrialReused, false);

  const reg2 = await api('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({
      name: 'Second Account',
      email: 'second@example.com',
      password: 'password123',
      deviceId: 'device-abc-1',
      preferredLanguage: 'hi',
    }),
  });
  assert.equal(reg2.status, 201);
  assert.equal(reg2.body.deviceTrialReused, true);
  assert.equal(reg2.body.user.trialEndsAt, reg1.body.user.trialEndsAt);
});

test('admin RBAC blocks regular users and supports license key lifecycle', async () => {
  const userLogin = await api('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: 'asha@example.com', password: 'password123', deviceId: 'device-abc-1' }),
  });
  const userToken = userLogin.body.token as string;

  const forbidden = await api('/api/admin/overview', {
    headers: { Authorization: `Bearer ${userToken}` },
  });
  assert.equal(forbidden.status, 403);

  const adminLogin = await api('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: config.adminEmail, password: config.adminPassword, deviceId: 'admin-console' }),
  });
  assert.equal(adminLogin.status, 200);
  assert.equal(adminLogin.body.entitlement.tier, 'owner');
  const adminToken = adminLogin.body.token as string;

  const genRes = await api('/api/admin/keys', {
    method: 'POST',
    headers: { Authorization: `Bearer ${adminToken}` },
    body: JSON.stringify({
      plan: 'lifetime',
      count: 1,
      maxDevices: 1,
      priceInr: 999,
      paymentRef: 'UPI-123456',
      note: 'Asha lifetime unlock',
    }),
  });
  assert.equal(genRes.status, 201);
  const key = genRes.body.keys[0];
  assert.match(key.code, /^HLTH-[A-Z0-9]{4}-[A-Z0-9]{4}-[A-Z0-9]{4}$/);

  // Redeem on Asha's account
  const redeem = await api('/api/license/redeem', {
    method: 'POST',
    headers: { Authorization: `Bearer ${userToken}` },
    body: JSON.stringify({ code: key.code, deviceId: 'device-abc-1' }),
  });
  assert.equal(redeem.status, 200);
  assert.equal(redeem.body.entitlement.tier, 'pro');
  assert.equal(redeem.body.entitlement.isLifetimePro, true);

  // Second account cannot redeem already-claimed key
  const secondLogin = await api('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: 'second@example.com', password: 'password123', deviceId: 'device-xyz-2' }),
  });
  const hijack = await api('/api/license/redeem', {
    method: 'POST',
    headers: { Authorization: `Bearer ${secondLogin.body.token}` },
    body: JSON.stringify({ code: key.code, deviceId: 'device-xyz-2' }),
  });
  assert.equal(hijack.status, 409);

  // Revoking removes Pro entitlement
  const revoke = await api(`/api/admin/keys/${key.id}/revoke`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${adminToken}` },
  });
  assert.equal(revoke.status, 200);
  assert.equal(revoke.body.key.status, 'revoked');

  const statusAfter = await api('/api/license/status', {
    headers: { Authorization: `Bearer ${userToken}` },
  });
  assert.equal(statusAfter.body.entitlement.isLifetimePro, false);
});

test('multilingual encyclopedia, tracker CRUD, and emergency triage work end-to-end', async () => {
  const dentalHi = await api('/api/encyclopedia?lang=hi&domain=dental');
  assert.equal(dentalHi.status, 200);
  assert.equal(dentalHi.body.count, 2);
  assert.match(dentalHi.body.items[0].title, /दांतों|मसूड़ों/);

  const eyeGu = await api('/api/encyclopedia?lang=gu&domain=eye');
  assert.equal(eyeGu.status, 200);
  assert.equal(eyeGu.body.count, 2);
  assert.match(eyeGu.body.items[0].title, /આંખ|ડિજિટલ/);

  const allEn = await api('/api/encyclopedia?lang=en');
  assert.equal(allEn.status, 200);
  assert.equal(allEn.body.count, 12);

  const badPubmed = await api('/api/research/pubmed?q=a');
  assert.equal(badPubmed.status, 400);

  const badDrug = await api('/api/research/drug?name=x');
  assert.equal(badDrug.status, 400);

  const login = await api('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: 'asha@example.com', password: 'password123', deviceId: 'device-abc-1' }),
  });
  const token = login.body.token as string;

  const created = await api('/api/tracker/logs', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      type: 'blood_sugar',
      value: '112',
      numericValue: 112,
      unit: 'mg/dL',
      note: 'Fasting reading',
    }),
  });
  assert.equal(created.status, 201);

  const list = await api('/api/tracker/logs', {
    headers: { Authorization: `Bearer ${token}` },
  });
  assert.equal(list.body.logs.length, 1);

  const aiEmergency = await api('/api/ai/ask', {
    method: 'POST',
    headers: { Authorization: `Bearer ${token}` },
    body: JSON.stringify({
      question: 'I have severe chest pain and difficulty breathing',
      mode: 'simple',
      language: 'en',
    }),
  });
  assert.equal(aiEmergency.status, 200);
  assert.equal(aiEmergency.body.triage.isEmergency, true);
  assert.match(aiEmergency.body.answer, /108/);

  const del = await api(`/api/tracker/logs/${created.body.log.id}`, {
    method: 'DELETE',
    headers: { Authorization: `Bearer ${token}` },
  });
  assert.equal(del.status, 200);
});

test('phase 3: fuzzy medicine brand+typo search, medical vault CRUD, dietitian, habits, reminders, and doctor summary', async () => {
  // Typo autocorrect: "paracetmol" -> Paracetamol
  const fuzzyTypo = await api('/api/research/medicines?q=paracetmol');
  assert.equal(fuzzyTypo.status, 200);
  assert.equal(fuzzyTypo.body.matches[0].id, 'paracetamol');
  assert.ok(fuzzyTypo.body.autoCorrectedTo);

  // Brand name search: "dolo" -> Paracetamol (Dolo 650)
  const fuzzyBrand = await api('/api/research/medicines?q=dolo');
  assert.equal(fuzzyBrand.status, 200);
  assert.equal(fuzzyBrand.body.matches[0].id, 'paracetamol');

  // Auth user
  const login = await api('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email: 'asha@example.com', password: 'password123', deviceId: 'device-abc-1' }),
  });
  const token = login.body.token as string;
  const auth = { Authorization: `Bearer ${token}` };

  // Medical History CRUD (Add -> Edit -> List -> Delete)
  const added = await api('/api/mentor/history', {
    method: 'POST',
    headers: auth,
    body: JSON.stringify({
      title: 'Borderline Sugar',
      category: 'condition',
      phase: 'pre',
      status: 'monitoring',
      doctorName: 'Dr. Mehta',
      medicines: 'Lifestyle',
      notes: 'HbA1c 5.9%',
    }),
  });
  assert.equal(added.status, 201);
  const hid = added.body.item.id as string;

  const edited = await api(`/api/mentor/history/${hid}`, {
    method: 'PATCH',
    headers: auth,
    body: JSON.stringify({ phase: 'present', notes: 'Updated HbA1c 5.7%' }),
  });
  assert.equal(edited.status, 200);
  assert.equal(edited.body.item.phase, 'present');

  // Habits Risk Engine
  const habitRes = await api('/api/mentor/habits', {
    method: 'PUT',
    headers: auth,
    body: JSON.stringify({
      sleepHours: 5.5,
      exerciseMinutesPerWeek: 30,
      waterGlassesPerDay: 4,
      sugarIntake: 'high',
      saltIntake: 'high',
      screenHoursPerDay: 9,
      stressLevel: 'high',
      brushingPerDay: 1,
      smoking: true,
      alcohol: 'occasional',
      sunExposure: 'moderate',
    }),
  });
  assert.equal(habitRes.status, 200);
  assert.equal(habitRes.body.analysis.risks.length, 6);
  assert.ok(habitRes.body.analysis.risks[0].score >= 60);

  // Dietitian Plan Generator + Edit + Delete
  const dietRes = await api('/api/mentor/diet-plans', {
    method: 'POST',
    headers: auth,
    body: JSON.stringify({
      goal: 'blood_sugar',
      preference: 'jain',
      age: 34,
      sex: 'female',
      weightKg: 68,
      heightCm: 160,
      activityLevel: 'light',
      allergies: 'peanuts',
    }),
  });
  assert.equal(dietRes.status, 201);
  assert.equal(dietRes.body.plan.meals.length, 7);
  assert.ok(dietRes.body.plan.dailyCalories >= 1200);

  const dietId = dietRes.body.plan.id as string;
  const dietEdit = await api(`/api/mentor/diet-plans/${dietId}`, {
    method: 'PATCH',
    headers: auth,
    body: JSON.stringify({ title: 'My Jain Sugar Plan' }),
  });
  assert.equal(dietEdit.status, 200);
  assert.equal(dietEdit.body.plan.title, 'My Jain Sugar Plan');

  // Reminder CRUD
  const rem = await api('/api/mentor/reminders', {
    method: 'POST',
    headers: auth,
    body: JSON.stringify({ title: 'Walk 20 min after dinner', category: 'exercise', time: '20:30' }),
  });
  assert.equal(rem.status, 201);

  // Doctor Summary
  const summary = await api('/api/mentor/doctor-summary', { headers: auth });
  assert.equal(summary.status, 200);
  assert.equal(summary.body.counts.present, 1);

  // Tracker Edit test
  const logAdd = await api('/api/tracker/logs', {
    method: 'POST',
    headers: auth,
    body: JSON.stringify({ type: 'weight', value: '68', unit: 'kg' }),
  });
  const logPatch = await api(`/api/tracker/logs/${logAdd.body.log.id}`, {
    method: 'PATCH',
    headers: auth,
    body: JSON.stringify({ value: '67.5', note: 'Morning weight' }),
  });
  assert.equal(logPatch.status, 200);
  assert.equal(logPatch.body.log.value, '67.5');

  // Clean up
  assert.equal((await api(`/api/mentor/history/${hid}`, { method: 'DELETE', headers: auth })).status, 200);
  assert.equal((await api(`/api/mentor/diet-plans/${dietId}`, { method: 'DELETE', headers: auth })).status, 200);
  assert.equal((await api(`/api/mentor/reminders/${rem.body.reminder.id}`, { method: 'DELETE', headers: auth })).status, 200);
  assert.equal((await api(`/api/tracker/logs/${logAdd.body.log.id}`, { method: 'DELETE', headers: auth })).status, 200);
});
