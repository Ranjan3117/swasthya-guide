import { Router } from 'express';
import { SEED_ENCYCLOPEDIA } from '../db/seed.js';
import type { SupportedLanguage } from '../db/types.js';

export const encyclopediaRouter = Router();

function pickLang(raw: unknown): SupportedLanguage {
  if (raw === 'hi' || raw === 'gu') return raw;
  return 'en';
}

encyclopediaRouter.get('/regions', (_req, res) => {
  const counts = new Map<string, number>();
  for (const item of SEED_ENCYCLOPEDIA) {
    counts.set(item.bodyRegion, (counts.get(item.bodyRegion) ?? 0) + 1);
  }
  const regions = Array.from(counts.entries()).map(([id, count]) => ({ id, count }));
  res.json({ regions });
});

encyclopediaRouter.get('/', (req, res) => {
  const lang = pickLang(req.query.lang);
  const domain = typeof req.query.domain === 'string' ? req.query.domain.trim() : '';
  const region = typeof req.query.region === 'string' ? req.query.region.trim() : '';
  const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';

  const filtered = SEED_ENCYCLOPEDIA.filter((entry) => {
    if (domain && entry.domain !== domain) return false;
    if (region && entry.bodyRegion !== region) return false;
    if (!q) return true;
    const text = [
      entry.title.en,
      entry.title.hi,
      entry.title.gu,
      entry.summarySimple[lang],
      entry.symptoms[lang].join(' '),
      entry.domain,
      entry.bodyRegion,
    ]
      .join(' ')
      .toLowerCase();
    return text.includes(q);
  }).map((entry) => ({
    id: entry.id,
    domain: entry.domain,
    bodyRegion: entry.bodyRegion,
    severity: entry.severity,
    title: entry.title[lang],
    summarySimple: entry.summarySimple[lang],
    clinicalOverview: entry.clinicalOverview[lang],
    symptoms: entry.symptoms[lang],
    causes: entry.causes[lang],
    prevention: entry.prevention[lang],
    homeCare: entry.homeCare[lang],
    relatedMedicines: entry.relatedMedicines[lang],
    whenToSeeDoctor: entry.whenToSeeDoctor[lang],
    researchHighlights: entry.researchHighlights.map((r) => ({
      title: r.title,
      source: r.source,
      year: r.year,
      url: r.url,
      takeaway: r.takeaway[lang],
    })),
  }));

  res.json({
    language: lang,
    count: filtered.length,
    items: filtered,
  });
});

encyclopediaRouter.get('/:id', (req, res) => {
  const lang = pickLang(req.query.lang);
  const entry = SEED_ENCYCLOPEDIA.find((item) => item.id === req.params.id);
  if (!entry) {
    res.status(404).json({ error: 'Health topic not found' });
    return;
  }

  res.json({
    id: entry.id,
    domain: entry.domain,
    bodyRegion: entry.bodyRegion,
    severity: entry.severity,
    title: entry.title[lang],
    summarySimple: entry.summarySimple[lang],
    clinicalOverview: entry.clinicalOverview[lang],
    symptoms: entry.symptoms[lang],
    causes: entry.causes[lang],
    prevention: entry.prevention[lang],
    homeCare: entry.homeCare[lang],
    relatedMedicines: entry.relatedMedicines[lang],
    whenToSeeDoctor: entry.whenToSeeDoctor[lang],
    researchHighlights: entry.researchHighlights.map((r) => ({
      title: r.title,
      source: r.source,
      year: r.year,
      url: r.url,
      takeaway: r.takeaway[lang],
    })),
  });
});
