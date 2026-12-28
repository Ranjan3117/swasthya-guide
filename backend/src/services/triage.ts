import type { SupportedLanguage } from '../db/types.js';

export interface TriageResult {
  isEmergency: boolean;
  urgency: 'routine' | 'urgent' | 'emergency';
  matchedSignals: string[];
  message: string;
  emergencyNumbers: string;
}

const RED_FLAG_RULES: { label: string; patterns: RegExp[] }[] = [
  {
    label: 'chest_pain_cardiac',
    patterns: [
      /chest pain/i,
      /chest tightness/i,
      /crushing chest/i,
      /heart attack/i,
      /सीने में दर्द/,
      /છાતીમાં દુખાવો/,
    ],
  },
  {
    label: 'stroke_signs',
    patterns: [
      /face droop/i,
      /slurred speech/i,
      /arm weakness/i,
      /sudden numbness/i,
      /stroke/i,
      /लकवा/,
      /પક્ષાઘાત/,
    ],
  },
  {
    label: 'breathing_emergency',
    patterns: [
      /can't breathe/i,
      /cannot breathe/i,
      /difficulty breathing/i,
      /severe shortness of breath/i,
      /blue lips/i,
      /सांस नहीं आ रही/,
      /શ્વાસ લેવામાં તકલીફ/,
    ],
  },
  {
    label: 'vision_emergency',
    patterns: [
      /sudden vision loss/i,
      /sudden blindness/i,
      /chemical in eye/i,
      /अचानक दिखाई देना बंद/,
      /અચાનક દેખાતું બંધ/,
    ],
  },
  {
    label: 'severe_bleeding_or_unconscious',
    patterns: [
      /unconscious/i,
      /unresponsive/i,
      /heavy bleeding/i,
      /won't stop bleeding/i,
      /seizure/i,
      /बेहोश/,
      /ખૂબ લોહી/,
    ],
  },
  {
    label: 'mental_health_crisis',
    patterns: [
      /suicidal/i,
      /kill myself/i,
      /end my life/i,
      /self[- ]harm/i,
      /आत्महत्या/,
      /આત્મહત્યા/,
    ],
  },
  {
    label: 'anaphylaxis_allergy',
    patterns: [
      /swelling of face/i,
      /swollen throat/i,
      /swollen tongue/i,
      /anaphylaxis/i,
    ],
  },
];

const URGENT_PATTERNS = [
  /high fever/i,
  /persistent vomiting/i,
  /severe tooth swelling/i,
  /eye injury/i,
  /blood in stool/i,
  /blood in urine/i,
  /severe headache/i,
  /तेज बुखार/,
  /તીવ્ર તાવ/,
];

const MESSAGES: Record<SupportedLanguage, { emergency: string; urgent: string; routine: string }> = {
  en: {
    emergency:
      'EMERGENCY WARNING: Your message mentions potential life-threatening warning signs. Do not rely on an app—seek immediate emergency medical care or call 108 / 112 (India) or your local emergency number right away.',
    urgent:
      'This sounds urgent and should be evaluated promptly by a qualified doctor, dentist, or eye specialist today.',
    routine: 'No immediate red-flag emergency keywords detected. Always consult a doctor if symptoms worsen or persist.',
  },
  hi: {
    emergency:
      'आपातकालीन चेतावनी: आपके संदेश में गंभीर खतरे के संकेत हैं। केवल ऐप पर निर्भर न रहें—तुरंत आपातकालीन चिकित्सा सहायता लें या 108 / 112 पर कॉल करें।',
    urgent:
      'यह स्थिति गंभीर लग रही है और आज ही किसी योग्य डॉक्टर, दंत चिकित्सक या नेत्र विशेषज्ञ को दिखाना चाहिए।',
    routine: 'कोई तत्काल आपातकालीन संकेत नहीं मिला। लक्षण बढ़ने या बने रहने पर डॉक्टर से सलाह लें।',
  },
  gu: {
    emergency:
      'કટોકટીની ચેતવણી: તમારા સંદેશમાં ગંભીર જોખમના સંકેતો છે. ફક્ત એપ પર નિર્ભર ન રહો—તાત્કાલિક તબીબી સહાય લો અથવા 108 / 112 પર કૉલ કરો.',
    urgent:
      'આ સ્થિતિ તાત્કાલિક તપાસ માંગે છે. આજે જ યોગ્ય ડૉક્ટર, દાંતના ડૉક્ટર અથવા આંખના નિષ્ણાતનો સંપર્ક કરો.',
    routine: 'કોઈ તાત્કાલિક કટોકટીના સંકેતો મળ્યા નથી. લક્ષણો વધે તો ડૉક્ટરની સલાહ લો.',
  },
};

export function runRedFlagTriage(query: string, language: SupportedLanguage): TriageResult {
  const matchedSignals: string[] = [];
  for (const rule of RED_FLAG_RULES) {
    if (rule.patterns.some((p) => p.test(query))) {
      matchedSignals.push(rule.label);
    }
  }

  if (matchedSignals.length > 0) {
    return {
      isEmergency: true,
      urgency: 'emergency',
      matchedSignals,
      message: MESSAGES[language].emergency,
      emergencyNumbers: '108 / 112 (India) • Tele-MANAS Mental Health: 14416',
    };
  }

  const isUrgent = URGENT_PATTERNS.some((p) => p.test(query));
  if (isUrgent) {
    return {
      isEmergency: false,
      urgency: 'urgent',
      matchedSignals: ['urgent_symptom'],
      message: MESSAGES[language].urgent,
      emergencyNumbers: '108 / 112 (India)',
    };
  }

  return {
    isEmergency: false,
    urgency: 'routine',
    matchedSignals: [],
    message: MESSAGES[language].routine,
    emergencyNumbers: '108 / 112 (India)',
  };
}
