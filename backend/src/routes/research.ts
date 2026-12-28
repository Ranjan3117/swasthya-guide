import { Router } from 'express';
import { lookupDrugOpenFda, searchPubMed } from '../services/medicalSources.js';

export const researchRouter = Router();

researchRouter.get('/pubmed', async (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  const limit = Number(req.query.limit ?? 5);
  if (q.length < 2) {
    res.status(400).json({ error: 'Query parameter q must be at least 2 characters.' });
    return;
  }

  const articles = await searchPubMed(q, Number.isFinite(limit) ? limit : 5);
  res.json({
    query: q,
    source: 'NCBI PubMed',
    count: articles.length,
    articles,
  });
});

researchRouter.get('/drug', async (req, res) => {
  const name = typeof req.query.name === 'string' ? req.query.name.trim() : '';
  if (name.length < 2) {
    res.status(400).json({ error: 'Query parameter name must be at least 2 characters.' });
    return;
  }

  const drugs = await lookupDrugOpenFda(name);
  res.json({
    query: name,
    source: 'OpenFDA',
    count: drugs.length,
    disclaimer:
      'Educational drug label summary only — never start, stop, or adjust medication without consulting a licensed doctor or pharmacist.',
    drugs,
  });
});
