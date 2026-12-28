import { Router } from 'express';
import { lookupDrugOpenFda, searchPubMed } from '../services/medicalSources.js';
import { MEDICINE_CATALOG, searchMedicinesFuzzy } from '../services/medicines.js';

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

researchRouter.get('/medicines', (req, res) => {
  const q = typeof req.query.q === 'string' ? req.query.q.trim() : '';
  if (!q) {
    res.json({
      query: '',
      autoCorrectedTo: null,
      didYouMean: [],
      matches: MEDICINE_CATALOG.slice(0, 12).map((m) => ({ ...m, score: 1, matchedTerm: m.genericName })),
      similarAlternatives: [],
    });
    return;
  }
  const result = searchMedicinesFuzzy(q);
  res.json(result);
});

researchRouter.get('/drug', async (req, res) => {
  const name = typeof req.query.name === 'string' ? req.query.name.trim() : '';
  if (name.length < 2) {
    res.status(400).json({ error: 'Query parameter name must be at least 2 characters.' });
    return;
  }

  const fuzzy = searchMedicinesFuzzy(name);
  const fdaQuery = fuzzy.matches[0]?.genericName.split(/[\s/+]+/)[0] ?? name;
  const fdaDrugs = await lookupDrugOpenFda(fdaQuery);

  res.json({
    query: name,
    autoCorrectedTo: fuzzy.autoCorrectedTo,
    didYouMean: fuzzy.didYouMean,
    source: 'SwasthyaGuide Brand+Generic Index + OpenFDA',
    count: fuzzy.matches.length + fdaDrugs.length,
    disclaimer:
      'Educational drug label summary only — never start, stop, or adjust medication without consulting a licensed doctor or pharmacist.',
    medicines: fuzzy.matches,
    similarAlternatives: fuzzy.similarAlternatives,
    drugs: fdaDrugs,
  });
});
