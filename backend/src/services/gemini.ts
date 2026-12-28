import { config } from '../config.js';
import { SEED_ENCYCLOPEDIA } from '../db/seed.js';
import type { SupportedLanguage } from '../db/types.js';
import { searchPubMed } from './medicalSources.js';
import { runRedFlagTriage, type TriageResult } from './triage.js';

export interface AiAnswerResult {
  answer: string;
  mode: 'simple' | 'deep';
  language: SupportedLanguage;
  provider: 'gemini' | 'local_grounded_fallback';
  triage: TriageResult;
  citations: { title: string; source: string; url: string }[];
  disclaimer: string;
}

const DISCLAIMERS: Record<SupportedLanguage, string> = {
  en: 'Educational health guidance only — not a medical diagnosis or prescription. Consult a licensed doctor, dentist, or eye specialist for personal care.',
  hi: 'यह केवल शैक्षिक स्वास्थ्य मार्गदर्शन है — चिकित्सा निदान या पर्चे का विकल्प नहीं। व्यक्तिगत उपचार के लिए योग्य डॉक्टर से मिलें।',
  gu: 'આ ફક્ત શૈક્ષણિક આરોગ્ય માર્ગદર્શન છે — તબીબી નિદાન કે પ્રિસ્ક્રિપ્શનનો વિકલ્પ નથી. યોગ્ય સારવાર માટે ડૉક્ટરની સલાહ લો.',
};

const LANGUAGE_NAME: Record<SupportedLanguage, string> = {
  en: 'English',
  hi: 'Hindi (हिन्दी)',
  gu: 'Gujarati (ગુજરાતી)',
};

function findRelevantEntries(query: string) {
  const tokens = query
    .toLowerCase()
    .split(/[^a-z0-9\u0900-\u097f\u0a80-\u0aff]+/)
    .filter((t) => t.length >= 3);

  return SEED_ENCYCLOPEDIA.map((entry) => {
    const haystack = [
      entry.title.en,
      entry.title.hi,
      entry.title.gu,
      entry.domain,
      entry.bodyRegion,
      entry.summarySimple.en,
      entry.symptoms.en.join(' '),
      entry.symptoms.hi.join(' '),
      entry.symptoms.gu.join(' '),
    ]
      .join(' ')
      .toLowerCase();

    const score = tokens.reduce((acc, tok) => (haystack.includes(tok) ? acc + 1 : acc), 0);
    return { entry, score };
  })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, 2)
    .map((item) => item.entry);
}

function buildFallbackAnswer(query: string, mode: 'simple' | 'deep', language: SupportedLanguage, triage: TriageResult): AiAnswerResult {
  const matches = findRelevantEntries(query);
  const citations = matches.flatMap((m) =>
    m.researchHighlights.map((r) => ({ title: r.title, source: r.source, url: r.url })),
  );

  if (matches.length > 0) {
    const top = matches[0];
    const parts =
      mode === 'simple'
        ? [
            `**${top.title[language]}**`,
            top.summarySimple[language],
            `\n• **${language === 'en' ? 'Common symptoms' : language === 'hi' ? 'मुख्य लक्षण' : 'મુખ્ય લક્ષણો'}:** ${top.symptoms[language].join(', ')}`,
            `• **${language === 'en' ? 'Prevention' : language === 'hi' ? 'बचाव' : 'બચાવ'}:** ${top.prevention[language].join('; ')}`,
            `• **${language === 'en' ? 'Safe home care' : language === 'hi' ? 'सुरक्षित घरेलू देखभाल' : 'સુરક્ષિત ઘરગથ્થુ સંભાળ'}:** ${top.homeCare[language].join('; ')}`,
            `• **${language === 'en' ? 'When to see a doctor' : language === 'hi' ? 'डॉक्टर को कब दिखाएं' : 'ડૉક્ટરને ક્યારે બતાવવું'}:** ${top.whenToSeeDoctor[language]}`,
          ]
        : [
            `**${top.title[language]} — ${language === 'en' ? 'Deep Clinical & Research Summary' : language === 'hi' ? 'गहन नैदानिक एवं शोध सारांश' : 'ઊંડો તબીબી અને સંશોધન સારાંશ'}**`,
            `\n${top.clinicalOverview[language]}`,
            `\n**${language === 'en' ? 'Etiology & Risk Factors' : language === 'hi' ? 'कारण और जोखिम कारक' : 'કારણો અને જોખમ પરિબળો'}:**\n- ${top.causes[language].join('\n- ')}`,
            `\n**${language === 'en' ? 'Medication Classes / Reference' : language === 'hi' ? 'संबंधित दवा श्रेणियां' : 'સંબંધિત દવાઓ'}:**\n- ${top.relatedMedicines[language].join('\n- ')}`,
            `\n**${language === 'en' ? 'Red Flags' : language === 'hi' ? 'चेतावनी संकेत' : 'ચેતવણીના સંકેતો'}:** ${top.whenToSeeDoctor[language]}`,
          ];

    return {
      answer: `${triage.isEmergency ? `⚠️ ${triage.message}\n\n` : ''}${parts.join('\n')}`,
      mode,
      language,
      provider: 'local_grounded_fallback',
      triage,
      citations,
      disclaimer: DISCLAIMERS[language],
    };
  }

  const generic: Record<SupportedLanguage, string> = {
    en: `SwasthyaGuide received your question: "${query}". Add your free Google GEMINI_API_KEY in backend/.env to unlock full live AI answers across all medical, dental, and eye domains. Right now, try searching Diabetes, Blood Pressure, Tooth Decay, Pink Eye, Ringworm, or Heat Stroke in the grounded library.`,
    hi: `स्वास्थ्यगाइड को आपका प्रश्न मिला: "${query}"। सभी चिकित्सा, दंत और नेत्र विषयों के लाइव AI उत्तर पाने के लिए backend/.env में अपना मुफ्त Google GEMINI_API_KEY जोड़ें। अभी आप लाइब्रेरी में मधुमेह, रक्तचाप, कैविटी, आंख आना, दाद या लू के बारे में देख सकते हैं।`,
    gu: `સ્વાસ્થ્યગાઈડને તમારો પ્રશ્ન મળ્યો: "${query}". તમામ તબીબી, દાંત અને આંખના લાઈવ AI જવાબો માટે backend/.env માં તમારી ફ્રી Google GEMINI_API_KEY ઉમેરો. હાલમાં તમે લાઇબ્રેરીમાં ડાયાબિટીસ, બ્લડ પ્રેશર, કેવિટી, આંખ આવવી, દાદર કે લૂ વિશે વાંચી શકો છો.`,
  };

  return {
    answer: `${triage.isEmergency ? `⚠️ ${triage.message}\n\n` : ''}${generic[language]}`,
    mode,
    language,
    provider: 'local_grounded_fallback',
    triage,
    citations: [],
    disclaimer: DISCLAIMERS[language],
  };
}

let lastGeminiError: string | null = null;
let lastWorkingModel: string | null = null;

export function getGeminiStatus() {
  return {
    configured: Boolean(config.geminiApiKey),
    model: lastWorkingModel ?? config.geminiModel,
    lastError: lastGeminiError,
  };
}

export async function askHealthAi(params: {
  question: string;
  mode: 'simple' | 'deep';
  language: SupportedLanguage;
  domain?: string;
}): Promise<AiAnswerResult> {
  const { question, mode, language, domain } = params;
  const triage = runRedFlagTriage(question, language);

  if (!config.geminiApiKey) {
    return buildFallbackAnswer(question, mode, language, triage);
  }

  const depthInstruction =
    mode === 'simple'
      ? 'Explain in very simple, reassuring, plain everyday words with short bullet points and clear action steps so someone with no medical background can understand immediately.'
      : 'Provide a structured, deep clinical and research-informed explanation covering pathophysiology, differential considerations, evidence-based prevention, medication classes (never prescribe exact personal doses), and questions to ask a doctor.';

  const systemPrompt = [
    'You are SwasthyaGuide, a responsible multilingual medical education companion covering general medicine, dental care, ophthalmology (eye), dermatology, cardiology, pediatrics, mental wellness, and first aid.',
    `ALWAYS respond strictly in ${LANGUAGE_NAME[language]}.`,
    depthInstruction,
    'SAFETY RULES: Never diagnose definitively, never prescribe personal drug dosages, flag urgent/emergency red flags clearly (India emergency numbers: 108 / 112; Tele-MANAS: 14416), and warn against unsafe remedies (like unprescribed steroid eye drops or mixed steroid antifungal creams).',
    triage.isEmergency ? `IMPORTANT: Red-flag signals were detected (${triage.matchedSignals.join(', ')}). Put an urgent emergency notice FIRST.` : '',
    domain ? `Focus domain context: ${domain}.` : '',
  ]
    .filter(Boolean)
    .join('\n');

  const modelsToTry = Array.from(
    new Set([
      config.geminiModel,
      'gemini-3.5-flash-lite',
      'gemini-3.1-flash-lite',
      'gemini-3.6-flash',
      'gemini-3.8-flash',
    ]),
  );

  const deadline = Date.now() + 34000;
  let text = '';
  const errors: string[] = [];

  for (const model of modelsToTry) {
    const remainingMs = deadline - Date.now();
    if (remainingMs < 3500) break;

    const perAttemptTimeout = Math.min(16000, remainingMs);
    const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`;

    try {
      const payload = (includeThinking: boolean) => ({
        system_instruction: { parts: [{ text: systemPrompt }] },
        contents: [{ role: 'user', parts: [{ text: question }] }],
        generationConfig: {
          maxOutputTokens: mode === 'simple' ? 850 : 1600,
          ...(includeThinking
            ? { thinkingConfig: { thinkingLevel: mode === 'deep' ? 'LOW' : 'MINIMAL' } }
            : {}),
        },
      });

      let response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'x-goog-api-key': config.geminiApiKey,
        },
        body: JSON.stringify(payload(true)),
        signal: AbortSignal.timeout(perAttemptTimeout),
      });

      // Retry without thinkingConfig if a specific model rejects it with HTTP 400
      if (response.status === 400 && deadline - Date.now() > 4000) {
        response = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            'x-goog-api-key': config.geminiApiKey,
          },
          body: JSON.stringify(payload(false)),
          signal: AbortSignal.timeout(Math.min(14000, deadline - Date.now())),
        });
      }

      if (!response.ok) {
        let reason = '';
        try {
          const errJson = (await response.json()) as { error?: { message?: string } };
          reason = errJson.error?.message ? ` (${errJson.error.message.slice(0, 120)})` : '';
        } catch {
          // ignore body parse failure
        }
        const msg = `HTTP ${response.status} on ${model}${reason}`;
        errors.push(msg);
        console.warn(`[Gemini] ${msg}`);
        if (response.status === 404 || response.status === 429 || response.status === 503 || response.status === 500) {
          continue;
        }
        lastGeminiError = msg;
        return buildFallbackAnswer(question, mode, language, triage);
      }

      const json = (await response.json()) as {
        candidates?: { content?: { parts?: { text?: string }[] } }[];
      };
      text = json.candidates?.[0]?.content?.parts?.map((p) => p.text ?? '').join('').trim() ?? '';
      if (text) {
        lastWorkingModel = model;
        lastGeminiError = null;
        break;
      }
      errors.push(`Empty response on ${model}`);
    } catch (err) {
      const msg = `${model}: ${err instanceof Error ? err.message : 'Network error'}`;
      errors.push(msg);
      console.warn(`[Gemini] ${msg}`);
      continue;
    }
  }

  if (!text) {
    lastGeminiError = errors[errors.length - 1] ?? 'Empty response from Gemini API';
    return buildFallbackAnswer(question, mode, language, triage);
  }

  const matches = findRelevantEntries(question);
  const localCitations = matches.flatMap((m) =>
    m.researchHighlights.map((r) => ({ title: r.title, source: r.source, url: r.url })),
  );
  const pubmedCitations =
    mode === 'deep'
      ? (await searchPubMed(question, 3)).map((a) => ({
          title: a.title,
          source: `${a.journal} (${a.year}) • PMID ${a.pmid}`,
          url: a.url,
        }))
      : [];
  return {
    answer: `${triage.isEmergency ? `⚠️ ${triage.message}\n\n` : ''}${text}`,
    mode,
    language,
    provider: 'gemini',
    triage,
    citations: [...pubmedCitations, ...localCitations].slice(0, 5),
    disclaimer: DISCLAIMERS[language],
  };
}

export async function testGeminiConnection(): Promise<{
  ok: boolean;
  model: string;
  latencyMs: number;
  error: string | null;
}> {
  const start = Date.now();
  if (!config.geminiApiKey) {
    return { ok: false, model: config.geminiModel, latencyMs: 0, error: 'GEMINI_API_KEY is not set' };
  }
  const result = await askHealthAi({
    question: 'Reply with exactly: OK',
    mode: 'simple',
    language: 'en',
  });
  const latencyMs = Date.now() - start;
  const ok = result.provider === 'gemini';
  return {
    ok,
    model: lastWorkingModel ?? config.geminiModel,
    latencyMs,
    error: ok ? null : (lastGeminiError ?? 'Fallback returned'),
  };
}
