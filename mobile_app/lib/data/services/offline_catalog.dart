import '../../domain/models/health_models.dart';

/// Embedded offline starter catalog so core medical, dental, and eye
/// guidance stays accessible even without internet or backend connectivity.
List<DiseaseTopic> getOfflineTopics(String lang) {
  final isHi = lang == 'hi';
  final isGu = lang == 'gu';

  return [
    DiseaseTopic(
      id: 'dental-caries',
      domain: 'dental',
      bodyRegion: 'mouth',
      severity: 'routine',
      title: isHi
          ? 'दांतों की सड़न और कैविटी'
          : isGu
              ? 'દાંતનો સડો (કેવિટી)'
              : 'Tooth Decay & Cavities',
      summarySimple: isHi
          ? 'मुंह के बैक्टीरिया मीठे से एसिड बनाकर दांत की परत में छेद कर देते हैं।'
          : isGu
              ? 'બેક્ટેરિયા ખાંડમાંથી એસિડ બનાવી દાંતમાં પોલાણ કરે છે.'
              : 'Bacteria turn leftover sugars into acid that slowly creates holes in tooth enamel.',
      clinicalOverview: isHi
          ? 'शुरुआती क्षति फ्लोराइड से रुक सकती है; गहरी कैविटी में फिलिंग या RCT आवश्यक है।'
          : isGu
              ? 'શરૂઆતનો સડો ફ્લોરાઈડથી અટકે છે; ઊંડા સડામાં ફિલિંગ જરૂરી છે.'
              : 'Early enamel demineralization can be halted with fluoride; cavitated lesions require restorative care.',
      symptoms: isHi
          ? ['गर्म/ठंडा लगने पर झनझनाहट', 'दांत पर काले दाग', 'चबाने में दर्द']
          : isGu
              ? ['ગરમ/ઠંડુ ખાતી વખતે કળતર', 'કાળા ડાઘ', 'ચાવવામાં દુખાવો']
              : ['Sensitivity to hot/cold/sweet', 'Brown or black spots', 'Pain when chewing'],
      causes: isHi
          ? ['बार-बार मीठा खाना', 'ब्रश न करना', 'मुंह सूखना']
          : isGu
              ? ['વધુ મીઠું ખાવું', 'નિયમિત બ્રશ ન કરવું']
              : ['Frequent sugary snacks', 'Irregular brushing/flossing', 'Dry mouth'],
      prevention: isHi
          ? ['दिन में 2 बार फ्लोराइड टूथपेस्ट से ब्रश करें', 'हर 6 महीने में दंत जांच']
          : isGu
              ? ['દિવસમાં 2 વાર ફ્લોરાઈડ ટૂથપેસ્ટથી બ્રશ', 'દર 6 મહિને ડેન્ટલ તપાસ']
              : ['Brush twice daily with fluoride toothpaste', 'Rinse after meals', 'Checkup every 6 months'],
      homeCare: isHi
          ? ['गुनगुने नमक के पानी से कुल्ला करें', 'दर्द वाली तरफ न चबाएं']
          : isGu
              ? ['હૂંફાળા મીઠાના પાણીથી કોગળા કરો']
              : ['Warm salt-water rinses soothe mild irritation', 'Avoid chewing hard foods on the sore side'],
      relatedMedicines: isHi
          ? ['फ्लोराइड टूथपेस्ट (1000–1450 ppm)', 'दर्द की दवा केवल डॉक्टर की सलाह से']
          : isGu
              ? ['ફ્લોરાઈડ ટૂથપેસ્ટ (1000–1450 ppm)']
              : ['Fluoride toothpaste (1000–1450 ppm)', 'Avoid unprescribed antibiotics for simple toothache'],
      whenToSeeDoctor: isHi
          ? 'गाल में सूजन, बुखार या मवाद हो तो तुरंत दंत चिकित्सक से मिलें।'
          : isGu
              ? 'ચહેરા પર સોજો, તાવ કે પરુ હોય તો તરત દાંતના ડૉક્ટરને બતાવો.'
              : 'See a dentist urgently for facial swelling, fever, pus, or trouble swallowing.',
      researchHighlights: const [
        ResearchHighlight(
          title: 'Oral Health & Fluoride Prevention',
          source: 'WHO',
          year: 2024,
          url: 'https://www.who.int/news-room/fact-sheets/detail/oral-health',
          takeaway: 'Fluoride toothpaste and lower sugar intake remain the strongest evidence-based prevention.',
        ),
      ],
    ),
    DiseaseTopic(
      id: 'conjunctivitis',
      domain: 'eye',
      bodyRegion: 'eyes',
      severity: 'routine',
      title: isHi
          ? 'आंख आना (कंजंक्टिवाइटिस)'
          : isGu
              ? 'આંખ આવવી (કન્જંક્ટિવાઇટિસ)'
              : 'Pink Eye (Conjunctivitis)',
      summarySimple: isHi
          ? 'आंख की बाहरी पतली झिल्ली में सूजन या संक्रमण से आंख लाल व पानीदार होती है।'
          : isGu
              ? 'આંખની પાતળી પડમાં ચેપ કે એલર્જીથી આંખ લાલ થાય છે.'
              : 'Swelling or infection of the clear layer over the white of the eye, making it pink or red.',
      clinicalOverview: isHi
          ? 'अधिकांश मामले वायरल होते हैं जो स्वच्छता से ठीक होते हैं; बिना सलाह स्टेरॉयड ड्रॉप न डालें।'
          : isGu
              ? 'મોટાભાગના કેસ વાયરલ હોય છે; ડૉક્ટરની સલાહ વગર સ્ટીરોઈડ ટીપાં ન વાપરો.'
              : 'Most acute cases are viral or allergic. Careful hygiene prevents household transmission.',
      symptoms: isHi
          ? ['लाल आंखें', 'पानी या चिपचिपा स्राव', 'खुजली']
          : isGu
              ? ['લાલ આંખો', 'પાણી નીકળવું', 'ખંજવાળ']
              : ['Red or pink eyes', 'Watery or sticky discharge', 'Gritty itching'],
      causes: isHi
          ? ['वायरस संक्रमण', 'बैक्टीरिया', 'धूल या एलर्जी']
          : isGu
              ? ['વાયરસ', 'બેક્ટેરિયા', 'એલર્જી']
              : ['Viruses', 'Bacteria', 'Dust/pollen allergens'],
      prevention: isHi
          ? ['हाथ साबुन से धोएं', 'तौलिया साझा न करें', 'आंखें न मलें']
          : isGu
              ? ['વારંવાર હાથ ધોવો', 'રૂમાલ શેર ન કરો']
              : ['Wash hands frequently', 'Do not share towels or drops', 'Pause contact lenses'],
      homeCare: isHi
          ? ['साफ ठंडी रुई से सिंकाई करें', 'घरेलू तरल आंख में न डालें']
          : isGu
              ? ['ઠંડા પાણીનો શેક કરો', 'ઘરગથ્થુ પ્રવાહી આંખમાં ન નાખો']
              : ['Cool clean compresses', 'Never put unprescribed steroid drops in eyes'],
      relatedMedicines: isHi
          ? ['लुब्रिकेंट आई ड्रॉप', 'डॉक्टर द्वारा सुझाए एंटीबायोटिक ड्रॉप (जरूरत होने पर)']
          : isGu
              ? ['લુબ્રિકેટિંગ આંખના ટીપાં']
              : ['Preservative-free artificial tears', 'Prescription drops only after eye exam'],
      whenToSeeDoctor: isHi
          ? 'आंख में तेज दर्द, धुंधला दिखना या रोशनी से परेशानी हो तो तुरंत दिखाएं।'
          : isGu
              ? 'આંખમાં દુખાવો કે ઝાંખું દેખાય તો તરત ડૉક્ટરને બતાવો.'
              : 'Urgent eye exam for pain, blurred vision, light sensitivity, or chemical exposure.',
      researchHighlights: const [
        ResearchHighlight(
          title: 'Pink Eye: Viral vs Bacterial Care',
          source: 'NIH / NEI',
          year: 2024,
          url: 'https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/pink-eye',
          takeaway: 'Hygiene and supportive care resolve most viral pink eye safely without steroids.',
        ),
      ],
    ),
    DiseaseTopic(
      id: 'hypertension',
      domain: 'cardiology',
      bodyRegion: 'chest',
      severity: 'moderate',
      title: isHi
          ? 'उच्च रक्तचाप (हाइपरटेंशन)'
          : isGu
              ? 'હાઈ બ્લડ પ્રેશર'
              : 'High Blood Pressure',
      summarySimple: isHi
          ? 'धमनियों में खून का दबाव लगातार बढ़ा रहता है और अक्सर शुरुआती लक्षण नहीं दिखते।'
          : isGu
              ? 'ધમનીઓમાં લોહીનું દબાણ વધેલું રહે છે; ઘણીવાર શરૂઆતના લક્ષણ નથી દેખાતા.'
              : 'Blood pushes too strongly against artery walls—often without early warning symptoms.',
      clinicalOverview: isHi
          ? 'लगातार बढ़ा BP हृदय रोग, स्ट्रोक और किडनी क्षति का जोखिम बढ़ाता है।'
          : isGu
              ? 'સતત વધેલું BP હૃદયરોગ, સ્ટ્રોક અને કિડનીનું જોખમ વધારે છે.'
              : 'Chronic elevated arterial pressure raises long-term risk of stroke, CAD, and kidney disease.',
      symptoms: isHi
          ? ['अक्सर कोई लक्षण नहीं', 'गंभीर स्थिति में सिरदर्द', 'सांस फूलना']
          : isGu
              ? ['સામાન્ય રીતે કોઈ લક્ષણ નહીં', 'તીવ્ર સ્થિતિમાં માથાનો દુખાવો']
              : ['Usually silent', 'Severe cases: headache, breathlessness'],
      causes: isHi
          ? ['अधिक नमक', 'तनाव', 'व्यायाम की कमी']
          : isGu
              ? ['વધુ મીઠું', 'તણાવ', 'કસરતની કમી']
              : ['High salt intake', 'Sedentary lifestyle', 'Genetics & stress'],
      prevention: isHi
          ? ['नमक 5g/दिन से कम रखें', 'नियमित चलना व BP जांच']
          : isGu
              ? ['મીઠું 5g/દિવસથી ઓછું', 'નિયમિત ચાલવું અને BP માપવું']
              : ['Keep salt under 5g/day', 'Exercise regularly', 'Routine BP checks'],
      homeCare: isHi
          ? ['5 मिनट शांत बैठकर BP मापें', 'दवा बिना पूछे बंद न करें']
          : isGu
              ? ['5 મિનિટ શાંત બેસીને BP માપો', 'દવા બંધ ન કરો']
              : ['Rest 5 minutes before measuring BP', 'Never stop prescribed meds abruptly'],
      relatedMedicines: isHi
          ? ['ACE इनहिबिटर / ARB / CCB (डॉक्टर द्वारा)']
          : isGu
              ? ['ACE / ARB / CCB (ડૉક્ટર દ્વારા)']
              : ['ACE inhibitors, ARBs, CCBs, or diuretics (doctor-prescribed)'],
      whenToSeeDoctor: isHi
          ? 'BP ≥180/120 के साथ सीने में दर्द या सांस फूलने पर तुरंत 108/112 पर कॉल करें।'
          : isGu
              ? 'BP ≥180/120 સાથે છાતીમાં દુખાવો હોય તો તરત 108/112 પર કૉલ કરો.'
              : 'Call 108/112 immediately if BP ≥180/120 with chest pain, numbness, or vision changes.',
      researchHighlights: const [
        ResearchHighlight(
          title: 'Hypertension Key Facts',
          source: 'WHO',
          year: 2023,
          url: 'https://www.who.int/news-room/fact-sheets/detail/hypertension',
          takeaway: 'Early detection and sodium reduction significantly cut stroke risk.',
        ),
      ],
    ),
    DiseaseTopic(
      id: 'heat-stroke-first-aid',
      domain: 'first_aid',
      bodyRegion: 'full_body',
      severity: 'urgent',
      title: isHi
          ? 'लू लगना / हीट स्ट्रोक'
          : isGu
              ? 'લૂ લાગવી / હીટ સ્ટ્રોક'
              : 'Heat Stroke (First Aid)',
      summarySimple: isHi
          ? 'अत्यधिक गर्मी में शरीर का तापमान खतरनाक रूप से बढ़ना। यह आपात स्थिति है।'
          : isGu
              ? 'વધુ ગરમીથી શરીરનું તાપમાન ખતરનાક વધવું. આ કટોકટી છે.'
              : 'Dangerous overheating in extreme heat. Rapid cooling and emergency care save lives.',
      clinicalOverview: isHi
          ? '40°C से ऊपर तापमान और बेहोशी/भ्रम होने पर तुरंत अस्पताल व ठंडा करने की आवश्यकता होती है।'
          : isGu
              ? '40°C થી વધુ તાપમાન અને બેભાન થવું એ જીવલેણ કટોકટી છે.'
              : 'Core temp >40°C with CNS dysfunction demands immediate evaporative cooling and EMS.',
      symptoms: isHi
          ? ['चक्कर, पसीना, मतली', 'गंभीर: बेहोशी, भ्रम, तेज बुखार']
          : isGu
              ? ['ચક્કર, પરસેવો', 'ગંભીર: બેભાન, ગભરાટ, ખૂબ તાવ']
              : ['Dizziness & nausea', 'Emergency: confusion, fainting, temp >104°F'],
      causes: isHi
          ? ['दोपहर की तेज धूप', 'पानी की कमी']
          : isGu
              ? ['બપોરનો તડકો', 'પાણીની કમી']
              : ['Prolonged peak sun', 'Dehydration & high humidity'],
      prevention: isHi
          ? ['ORS/पानी पिएं', 'दोपहर 12–4 धूप से बचें']
          : isGu
              ? ['ORS/પાણી પીવો', 'બપોરે 12–4 તડકો ટાળો']
              : ['Stay hydrated with water/ORS', 'Avoid peak sun (12–4 PM)'],
      homeCare: isHi
          ? ['छाया में लाएं', 'गीले कपड़े व पंखे से ठंडा करें']
          : isGu
              ? ['છાંયડામાં લાવો', 'ભીના કપડાં અને પંખાથી ઠંડુ કરો']
              : ['Move to shade/AC immediately', 'Wet towels + fan airflow', 'Sips of ORS only if fully awake'],
      relatedMedicines: isHi
          ? ['WHO ORS (होश में होने पर)']
          : isGu
              ? ['WHO ORS (ભાનમાં હોય તો)']
              : ['WHO ORS for mild heat exhaustion when awake'],
      whenToSeeDoctor: isHi
          ? 'बेहोशी, भ्रम या 104°F बुखार पर तुरंत 108 / 112 पर कॉल करें।'
          : isGu
              ? 'બેભાન કે 104°F થી વધુ તાવ હોય તો તરત 108 / 112 પર કૉલ કરો.'
              : 'Call 108 / 112 immediately for confusion, fainting, vomiting, or temp >104°F.',
      researchHighlights: const [
        ResearchHighlight(
          title: 'Heat-Related Illness Recognition',
          source: 'WHO',
          year: 2024,
          url: 'https://www.who.int/news-room/fact-sheets/detail/climate-change-heat-and-health',
          takeaway: 'Immediate cooling dramatically improves heat stroke survival.',
        ),
      ],
    ),
  ];
}
