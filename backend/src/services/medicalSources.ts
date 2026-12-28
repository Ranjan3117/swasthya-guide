export interface PubMedArticle {
  pmid: string;
  title: string;
  journal: string;
  year: string;
  authors: string[];
  url: string;
}

export interface DrugReference {
  name: string;
  genericName: string;
  brandNames: string[];
  purpose: string;
  warnings: string;
  dosageOverview: string;
  source: string;
  sourceUrl: string;
}

interface CacheEntry<T> {
  value: T;
  expiresAt: number;
}

const cache = new Map<string, CacheEntry<unknown>>();
const CACHE_TTL_MS = 15 * 60 * 1000;

function getCached<T>(key: string): T | null {
  const entry = cache.get(key);
  if (!entry || entry.expiresAt <= Date.now()) {
    cache.delete(key);
    return null;
  }
  return entry.value as T;
}

function setCached<T>(key: string, value: T): void {
  if (cache.size > 200) {
    const firstKey = cache.keys().next().value;
    if (firstKey) cache.delete(firstKey);
  }
  cache.set(key, { value, expiresAt: Date.now() + CACHE_TTL_MS });
}

function truncateText(text: string | undefined, max = 420): string {
  if (!text) return '';
  const clean = text.replace(/\s+/g, ' ').trim();
  return clean.length > max ? `${clean.slice(0, max - 1)}…` : clean;
}

export async function searchPubMed(query: string, maxResults = 5): Promise<PubMedArticle[]> {
  const cleanQuery = query.trim();
  if (!cleanQuery) return [];
  const limit = Math.min(Math.max(1, maxResults), 10);
  const cacheKey = `pubmed:${cleanQuery.toLowerCase()}:${limit}`;
  const cached = getCached<PubMedArticle[]>(cacheKey);
  if (cached) return cached;

  try {
    const searchUrl =
      `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esearch.fcgi` +
      `?db=pubmed&retmode=json&sort=relevance&retmax=${limit}&term=${encodeURIComponent(cleanQuery)}`;
    const searchRes = await fetch(searchUrl, { signal: AbortSignal.timeout(5000) });
    if (!searchRes.ok) return [];
    const searchJson = (await searchRes.json()) as {
      esearchresult?: { idlist?: string[] };
    };
    const ids = searchJson.esearchresult?.idlist ?? [];
    if (ids.length === 0) return [];

    const summaryUrl =
      `https://eutils.ncbi.nlm.nih.gov/entrez/eutils/esummary.fcgi` +
      `?db=pubmed&retmode=json&id=${ids.join(',')}`;
    const summaryRes = await fetch(summaryUrl, { signal: AbortSignal.timeout(5000) });
    if (!summaryRes.ok) return [];
    const summaryJson = (await summaryRes.json()) as {
      result?: Record<string, {
        uid?: string;
        title?: string;
        fulljournalname?: string;
        source?: string;
        pubdate?: string;
        authors?: { name?: string }[];
      }>;
    };

    const result = summaryJson.result ?? {};
    const articles: PubMedArticle[] = ids
      .map((id) => result[id])
      .filter((item): item is NonNullable<typeof item> => Boolean(item?.title))
      .map((item) => ({
        pmid: item.uid ?? '',
        title: (item.title ?? '').replace(/\.$/, '').trim(),
        journal: item.fulljournalname ?? item.source ?? 'PubMed',
        year: (item.pubdate ?? '').slice(0, 4),
        authors: (item.authors ?? [])
          .slice(0, 3)
          .map((a) => a.name ?? '')
          .filter(Boolean),
        url: `https://pubmed.ncbi.nlm.nih.gov/${item.uid}/`,
      }));

    setCached(cacheKey, articles);
    return articles;
  } catch {
    return [];
  }
}

export async function lookupDrugOpenFda(drugName: string): Promise<DrugReference[]> {
  const cleanName = drugName.trim();
  if (!cleanName) return [];
  const cacheKey = `openfda:${cleanName.toLowerCase()}`;
  const cached = getCached<DrugReference[]>(cacheKey);
  if (cached) return cached;

  try {
    const escaped = cleanName.replace(/["\\]/g, '');
    const search = `openfda.brand_name:"${escaped}"+OR+openfda.generic_name:"${escaped}"`;
    const url = `https://api.fda.gov/drug/label.json?search=${encodeURIComponent(search)}&limit=3`;
    const res = await fetch(url, { signal: AbortSignal.timeout(5000) });
    if (!res.ok) return [];
    const json = (await res.json()) as {
      results?: {
        openfda?: { brand_name?: string[]; generic_name?: string[] };
        purpose?: string[];
        indications_and_usage?: string[];
        warnings?: string[];
        boxed_warning?: string[];
        dosage_and_administration?: string[];
        set_id?: string;
      }[];
    };

    const items: DrugReference[] = (json.results ?? []).map((r) => {
      const brandNames = (r.openfda?.brand_name ?? []).slice(0, 3);
      const genericName = r.openfda?.generic_name?.[0] ?? cleanName;
      return {
        name: brandNames[0] ?? genericName,
        genericName,
        brandNames,
        purpose: truncateText(r.purpose?.[0] ?? r.indications_and_usage?.[0], 360),
        warnings: truncateText(r.boxed_warning?.[0] ?? r.warnings?.[0], 420),
        dosageOverview: truncateText(r.dosage_and_administration?.[0], 280),
        source: 'OpenFDA Drug Label Database (U.S. FDA)',
        sourceUrl: r.set_id
          ? `https://dailymed.nlm.nih.gov/dailymed/drugInfo.cfm?setid=${encodeURIComponent(r.set_id)}`
          : 'https://open.fda.gov/apis/drug/label/',
      };
    });

    setCached(cacheKey, items);
    return items;
  } catch {
    return [];
  }
}
