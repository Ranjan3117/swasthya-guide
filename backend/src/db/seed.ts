import type { DiseaseEntry } from './types.js';

export const SEED_ENCYCLOPEDIA: DiseaseEntry[] = [
  {
    id: 'type2-diabetes',
    domain: 'medicine',
    bodyRegion: 'abdomen',
    severity: 'moderate',
    title: {
      en: 'Type 2 Diabetes',
      hi: 'टाइप 2 मधुमेह (डायबिटीज)',
      gu: 'ટાઈપ 2 ડાયાબિટીસ',
    },
    summarySimple: {
      en: 'A long-term condition where your body cannot use insulin properly, causing high blood sugar over time.',
      hi: 'एक दीर्घकालिक स्थिति जिसमें शरीर इंसुलिन का सही उपयोग नहीं कर पाता और रक्त में शर्करा बढ़ जाती है।',
      gu: 'એક લાંબા ગાળાની સ્થિતિ જેમાં શરીર ઇન્સ્યુલિનનો યોગ્ય ઉપયોગ કરી શકતું નથી અને લોહીમાં શર્કરા વધી જાય છે.',
    },
    clinicalOverview: {
      en: 'Insulin resistance in skeletal muscle, liver, and adipose tissue combined with progressive pancreatic beta-cell dysfunction leads to chronic hyperglycemia. Early screening via HbA1c or fasting plasma glucose reduces microvascular and macrovascular complications.',
      hi: 'मांसपेशियों और यकृत में इंसुलिन प्रतिरोध तथा अग्न्याशय की बीटा-कोशिकाओं की कमजोरी से रक्त शर्करा लगातार बढ़ी रहती है। समय पर HbA1c या फास्टिंग ग्लूकोज जांच से जटिलताएं रोकी जा सकती हैं।',
      gu: 'ઇન્સ્યુલિન રેઝિસ્ટન્સ અને સ્વાદુપિંડના બીટા-સેલની કાર્યક્ષમતા ઘટવાથી ક્રોનિક હાઈપરગ્લાયસીમિયા થાય છે. સમયસર HbA1c તપાસથી જટિલતાઓ અટકાવી શકાય છે.',
    },
    symptoms: {
      en: ['Increased thirst and frequent urination', 'Persistent fatigue', 'Blurred vision', 'Slow-healing cuts'],
      hi: ['अधिक प्यास और बार-बार पेशाब', 'लगातार थकान', 'धुंधली दृष्टि', 'घाव देर से भरना'],
      gu: ['વધુ તરસ અને વારંવાર પેશાબ', 'સતત થાક', 'ઝાંખી દ્રષ્ટિ', 'ઘા ધીમે રૂઝાવો'],
    },
    causes: {
      en: ['Insulin resistance', 'Sedentary lifestyle & visceral adiposity', 'Family history / genetics', 'High refined-sugar diet'],
      hi: ['इंसुलिन प्रतिरोध', 'शारीरिक निष्क्रियता और मोटापा', 'पारिवारिक इतिहास', 'अधिक रिफाइंड शुगर वाला आहार'],
      gu: ['ઇન્સ્યુલિન રેઝિસ્ટન્સ', 'બેઠાડુ જીવનશૈલી', 'કૌટુંબિક ઇતિહાસ', 'વધુ ખાંડયુક્ત આહાર'],
    },
    prevention: {
      en: ['150 min/week brisk walking or exercise', 'High-fiber whole grains, vegetables & protein', 'Maintain healthy waist circumference', 'Annual HbA1c screening after age 30–35'],
      hi: ['सप्ताह में 150 मिनट तेज चलना/व्यायाम', 'फाइबर युक्त आहार और सब्जियां', 'स्वस्थ वजन बनाए रखें', '30–35 वर्ष के बाद वार्षिक HbA1c जांच'],
      gu: ['અઠવાડિયામાં 150 મિનિટ ચાલવું/કસરત', 'ફાઈબરયુક્ત અને સંતુલિત આહાર', 'યોગ્ય વજન જાળવો', 'વાર્ષિક HbA1c તપાસ'],
    },
    homeCare: {
      en: ['Track fasting & post-meal glucose regularly', 'Stay hydrated with water instead of sweet drinks', 'Inspect feet daily for blisters or numbness', 'Follow prescribed medication timing consistently'],
      hi: ['फास्टिंग और खाने के बाद शुगर नियमित नोट करें', 'मीठे पेय की जगह पानी पिएं', 'रोज़ पैरों में घाव या सुन्नपन जांचें', 'डॉक्टर की दवा समय पर लें'],
      gu: ['નિયમિત શુગર ટ્રેક કરો', 'મીઠા પીણાંને બદલે પાણી પીવો', 'રોજ પગની તપાસ કરો', 'ડૉક્ટરની દવા સમયસર લો'],
    },
    relatedMedicines: {
      en: ['Metformin (first-line, doctor-prescribed)', 'SGLT2 inhibitors / GLP-1 RAs (specialist-guided)', 'Always confirm dose with a physician'],
      hi: ['मेटफॉर्मिन (डॉक्टर के परामर्श से प्रथम दवा)', 'SGLT2 अवरोधक (विशेषज्ञ की सलाह से)', 'खुराक हमेशा चिकित्सक से सुनिश्चित करें'],
      gu: ['મેટફોર્મિન (ડૉક્ટરની સલાહ મુજબ)', 'SGLT2 ઇન્હિબિટર્સ (નિષ્ણાતની સલાહથી)', 'ડોઝ હંમેશા ડૉક્ટર પાસે નક્કી કરાવો'],
    },
    whenToSeeDoctor: {
      en: 'Seek prompt care for blood sugar >300 mg/dL, persistent vomiting, confusion, fruity breath, or sudden vision changes.',
      hi: 'शुगर >300 mg/dL, लगातार उल्टी, भ्रम या अचानक धुंधली दृष्टि होने पर तुरंत डॉक्टर से मिलें।',
      gu: 'શુગર >300 mg/dL, સતત ઊલટી, ગભરાટ અથવા અચાનક દ્રષ્ટિ બદલાય તો તરત ડૉક્ટરનો સંપર્ક કરો.',
    },
    researchHighlights: [
      {
        title: 'Diabetes Fact Sheet & Global Prevention Guidance',
        source: 'World Health Organization (WHO)',
        year: 2024,
        url: 'https://www.who.int/news-room/fact-sheets/detail/diabetes',
        takeaway: {
          en: 'Lifestyle modification achieves substantial risk reduction in high-risk adults before diabetes develops.',
          hi: 'उच्च जोखिम वाले वयस्कों में जीवनशैली सुधार से मधुमेह का खतरा काफी कम होता है।',
          gu: 'જીવનશૈલીમાં ફેરફારથી ડાયાબિટીસ થવાનું જોખમ નોંધપાત્ર રીતે ઘટે છે.',
        },
      },
    ],
  },
  {
    id: 'hypertension',
    domain: 'cardiology',
    bodyRegion: 'chest',
    severity: 'moderate',
    title: {
      en: 'High Blood Pressure (Hypertension)',
      hi: 'उच्च रक्तचाप (हाइपरटेंशन)',
      gu: 'હાઈ બ્લડ પ્રેશર (હાઈપરટેન્શન)',
    },
    summarySimple: {
      en: 'Blood pushes too strongly against artery walls. Often called a "silent" condition because it rarely shows early symptoms.',
      hi: 'रक्त धमनियों की दीवारों पर बहुत अधिक दबाव डालता है। अक्सर इसके शुरुआती लक्षण नहीं दिखते।',
      gu: 'લોહી ધમનીઓની દિવાલો પર વધુ દબાણ કરે છે. ઘણીવાર તેના શરૂઆતના લક્ષણો દેખાતા નથી.',
    },
    clinicalOverview: {
      en: 'Persistent elevation of systemic arterial blood pressure (typically ≥130/80 or ≥140/90 mmHg depending on guidelines) increases risk of ischemic heart disease, stroke, heart failure, and chronic kidney disease.',
      hi: 'लगातार बढ़ा हुआ रक्तचाप हृदय रोग, स्ट्रोक, हार्ट फेलियर और किडनी रोग का प्रमुख कारण है।',
      gu: 'સતત વધેલું બ્લડ પ્રેશર હૃદયરોગ, સ્ટ્રોક અને કિડનીની બીમારીનું જોખમ વધારે છે.',
    },
    symptoms: {
      en: ['Usually no symptoms', 'Morning headaches (in severe cases)', 'Shortness of breath or nosebleeds (if dangerously high)'],
      hi: ['अधिकतर कोई लक्षण नहीं', 'गंभीर स्थिति में सिरदर्द', 'सांस फूलना या नाक से खून (बहुत अधिक बढ़ने पर)'],
      gu: ['સામાન્ય રીતે કોઈ લક્ષણ નહીં', 'ગંભીર સ્થિતિમાં માથાનો દુખાવો', 'શ્વાસ ચડવો (વધુ વધી જાય ત્યારે)'],
    },
    causes: {
      en: ['High sodium (salt) intake', 'Stress & poor sleep', 'Lack of exercise', 'Genetics & kidney/endocrine conditions'],
      hi: ['अधिक नमक का सेवन', 'तनाव और नींद की कमी', 'व्यायाम की कमी', 'आनुवंशिकता या किडनी समस्या'],
      gu: ['વધુ મીઠું ખાવું', 'તણાવ અને ઊંઘની કમી', 'કસરતનો અભાવ', 'કૌટુંબિક કારણો'],
    },
    prevention: {
      en: ['Limit salt below 5g/day', 'DASH-style diet rich in fruits & potassium', 'Regular aerobic activity & stress management', 'Routine home BP monitoring'],
      hi: ['नमक प्रतिदिन 5 ग्राम से कम रखें', 'फल, हरी सब्जियां और संतुलित आहार लें', 'नियमित व्यायाम और तनाव प्रबंधन', 'घर पर BP जांचते रहें'],
      gu: ['રોજ મીઠું 5 ગ્રામથી ઓછું લો', 'ફળો અને શાકભાજીથી ભરપૂર આહાર', 'નિયમિત કસરત અને યોગ', 'ઘરે BP નિયમિત માપો'],
    },
    homeCare: {
      en: ['Sit quietly for 5 minutes before checking BP', 'Avoid smoking and excess alcohol', 'Never stop BP medication abruptly without doctor advice'],
      hi: ['BP जांचने से पहले 5 मिनट शांत बैठें', 'धूम्रपान व शराब से बचें', 'डॉक्टर से पूछे बिना दवा बंद न करें'],
      gu: ['BP માપતા પહેલા 5 મિનિટ શાંત બેસો', 'ધૂમ્રપાન ટાળો', 'ડૉક્ટરને પૂછ્યા વગર દવા બંધ ન કરો'],
    },
    relatedMedicines: {
      en: ['ACE inhibitors / ARBs (prescribed)', 'Calcium channel blockers (e.g. amlodipine class, prescribed)', 'Thiazide diuretics (prescribed)'],
      hi: ['ACE इनहिबिटर / ARB (डॉक्टर द्वारा)', 'कैल्शियम चैनल ब्लॉकर (डॉक्टर द्वारा)', 'डाययूरेटिक्स (डॉक्टर द्वारा)'],
      gu: ['ACE ઇન્હિબિટર્સ / ARBs (ડૉક્ટર દ્વારા)', 'કેલ્શિયમ ચેનલ બ્લોકર્સ (ડૉક્ટર દ્વારા)', 'ડાયયુરેટિક્સ (ડૉક્ટર દ્વારા)'],
    },
    whenToSeeDoctor: {
      en: 'CALL 108/112 IMMEDIATELY if BP is ≥180/120 mmHg with chest pain, breathlessness, numbness, vision loss, or speaking difficulty.',
      hi: 'BP ≥180/120 mmHg के साथ सीने में दर्द, सांस फूलना या सुन्नपन हो तो तुरंत 108/112 पर कॉल करें।',
      gu: 'BP ≥180/120 mmHg સાથે છાતીમાં દુખાવો, શ્વાસ તકલીફ અથવા ઝાંખું દેખાય તો તરત 108/112 પર કૉલ કરો.',
    },
    researchHighlights: [
      {
        title: 'Hypertension Key Facts & Salt Reduction',
        source: 'WHO',
        year: 2023,
        url: 'https://www.who.int/news-room/fact-sheets/detail/hypertension',
        takeaway: {
          en: 'Early detection and modest sodium reduction meaningfully lower stroke and heart attack risk.',
          hi: 'समय पर पहचान और नमक कम करने से स्ट्रोक और हार्ट अटैक का खतरा काफी घटता है।',
          gu: 'વહેલી તપાસ અને મીઠું ઘટાડવાથી સ્ટ્રોક અને હાર્ટ એટેકનું જોખમ ઘટે છે.',
        },
      },
    ],
  },
  {
    id: 'dental-caries',
    domain: 'dental',
    bodyRegion: 'mouth',
    severity: 'routine',
    title: {
      en: 'Tooth Decay & Cavities (Dental Caries)',
      hi: 'दांतों की सड़न और कैविटी',
      gu: 'દાંતનો સડો અને પોલાણ (કેવિટી)',
    },
    summarySimple: {
      en: 'Bacteria feed on leftover sugars and release acid that slowly creates tiny holes in tooth enamel.',
      hi: 'मुंह में मौजूद बैक्टीरिया बचे हुए मीठे से एसिड बनाते हैं, जिससे दांत की ऊपरी परत गलकर छेद बन जाता है।',
      gu: 'મોઢામાં રહેલા બેક્ટેરિયા ખાંડમાંથી એસિડ બનાવે છે જે દાંતના ઇનેમલને નુકસાન કરીને પોલાણ કરે છે.',
    },
    clinicalOverview: {
      en: 'Biofilm acid production demineralizes enamel and dentin. Early white-spot lesions may remineralize with fluoride; cavitated lesions require restorative dentistry to prevent pulpitis or abscess.',
      hi: 'प्लाक एसिड से इनेमल का क्षरण होता है। शुरुआती सफेद धब्बे फ्लोराइड से ठीक हो सकते हैं, जबकि गहरी कैविटी में डेंटल फिलिंग या RCT आवश्यक होती है।',
      gu: 'પ્લાક એસિડ દાંતના ઇનેમલને ઓગાળે છે. ઊંડા સડામાં દાંતના ડૉક્ટર દ્વારા ફિલિંગ અથવા રૂટ કેનાલ જરૂરી પડે છે.',
    },
    symptoms: {
      en: ['Toothache or sharp sensitivity to hot/cold/sweet', 'Visible brown or black pits on teeth', 'Bad breath or pain while chewing'],
      hi: ['गर्म/ठंडा या मीठा लगने से झनझनाहट', 'दांत पर भूरे या काले दाग/छेद', 'चबाने में दर्द या सांस की बदबू'],
      gu: ['ગરમ/ઠંડુ કે મીઠું ખાતી વખતે કળતર', 'દાંત પર કાળા-ભૂરા ડાઘ', 'ચાવતી વખતે દુખાવો'],
    },
    causes: {
      en: ['Frequent sugary snacks & sodas', 'Inadequate brushing/flossing', 'Dry mouth (low saliva)'],
      hi: ['बार-बार मीठा खाना और कोल्ड ड्रिंक', 'नियमित ब्रश/फ्लॉस न करना', 'मुंह सूखना'],
      gu: ['વારંવાર મીઠો ખોરાક લેવો', 'નિયમિત બ્રશ ન કરવું', 'મોઢું સુકાવું'],
    },
    prevention: {
      en: ['Brush twice daily for 2 minutes with fluoride toothpaste', 'Rinse mouth after meals & floss daily', 'Limit sticky sweets between meals', 'Dental checkup every 6 months'],
      hi: ['दिन में दो बार फ्लोराइड टूथपेस्ट से 2 मिनट ब्रश करें', 'खाने के बाद कुल्ला करें और फ्लॉस करें', 'हर 6 महीने में दंत जांच कराएं'],
      gu: ['દિવસમાં બે વાર ફ્લોરાઈડ ટૂથપેસ્ટથી બ્રશ કરો', 'જમ્યા પછી કોગળા કરો', 'દર 6 મહિને ડેન્ટલ તપાસ કરાવો'],
    },
    homeCare: {
      en: ['Warm salt-water rinses can soothe mild gum irritation', 'Avoid chewing hard food on the painful side', 'Do not apply aspirin directly on the tooth or gum'],
      hi: ['हल्के गुनगुने नमक के पानी से कुल्ला करें', 'दर्द वाली तरफ से सख्त चीजें न चबाएं', 'दांत पर सीधे एस्पिरिन न रखें'],
      gu: ['હૂંફાળા મીઠાના પાણીથી કોગળા કરો', 'દુખાવાવાળી બાજુથી કઠણ વસ્તુ ન ચાવો', 'દાંત પર સીધી દવા ન ઘસો'],
    },
    relatedMedicines: {
      en: ['Fluoride toothpaste (1000–1450 ppm for adults)', 'OTC pain relief only short-term if safe for you (ask pharmacist/dentist)', 'Antibiotics are NOT needed for simple toothache without spreading infection'],
      hi: ['फ्लोराइड टूथपेस्ट (वयस्कों के लिए 1000–1450 ppm)', 'अस्थायी दर्द निवारक केवल डॉक्टर/फार्मासिस्ट से पूछकर', 'बिना सूजन/संक्रमण के एंटीबायोटिक आवश्यक नहीं'],
      gu: ['ફ્લોરાઈડ ટૂથપેસ્ટ (1000–1450 ppm)', 'દુખાવાની દવા ફક્ત ડૉક્ટરની સલાહથી', 'દરેક દાંતના દુખાવામાં એન્ટિબાયોટિક જરૂરી નથી'],
    },
    whenToSeeDoctor: {
      en: 'See a dentist urgently for facial/cheek swelling, fever, pus, severe throbbing pain, or trouble swallowing.',
      hi: 'चेहरे या गाल में सूजन, बुखार, मवाद या निगलने में परेशानी हो तो तुरंत दंत चिकित्सक से मिलें।',
      gu: 'ચહેરા પર સોજો, તાવ, પરુ અથવા ગળવામાં તકલીફ હોય તો તરત દાંતના ડૉક્ટરને બતાવો.',
    },
    researchHighlights: [
      {
        title: 'Oral Health & Fluoride Prevention',
        source: 'WHO Oral Health',
        year: 2024,
        url: 'https://www.who.int/news-room/fact-sheets/detail/oral-health',
        takeaway: {
          en: 'Reducing free sugars and using fluoride toothpaste remain the strongest evidence-based defenses against cavities.',
          hi: 'मीठा कम करना और फ्लोराइड टूथपेस्ट का उपयोग कैविटी रोकने के सबसे प्रभावी उपाय हैं।',
          gu: 'ખાંડ ઘટાડવી અને ફ્લોરાઈડ ટૂથપેસ્ટનો ઉપયોગ સડો રોકવાનો શ્રેષ્ઠ ઉપાય છે.',
        },
      },
    ],
  },
  {
    id: 'conjunctivitis',
    domain: 'eye',
    bodyRegion: 'eyes',
    severity: 'routine',
    title: {
      en: 'Pink Eye (Conjunctivitis)',
      hi: 'आंख आना (कंजंक्टिवाइटिस)',
      gu: 'આંખ આવવી (કન્જંક્ટિવાઇટિસ)',
    },
    summarySimple: {
      en: 'Swelling or infection of the thin clear layer covering the white part of the eye, making it look pink or red.',
      hi: 'आंख के सफेद हिस्से की पतली झिल्ली में सूजन या संक्रमण, जिससे आंख लाल और पानीदार हो जाती है।',
      gu: 'આંખના સફેદ ભાગની પાતળી પડમાં સોજો અથવા ચેપ લાગવાથી આંખ લાલ થાય છે અને પાણી નીકળે છે.',
    },
    clinicalOverview: {
      en: 'Most acute cases are viral (self-limiting) or allergic; bacterial conjunctivitis typically presents with thicker purulent discharge. Careful hygiene prevents rapid household spread.',
      hi: 'अधिकतर मामले वायरल या एलर्जी के होते हैं जो अपने आप ठीक हो जाते हैं। बैक्टीरियल मामलों में गाढ़ा चिपचिपा स्राव होता है।',
      gu: 'મોટાભાગના કેસ વાયરલ અથવા એલર્જીક હોય છે. બેક્ટેરિયલ કેસમાં ઘટ્ટ પીળું પ્રવાહી નીકળે છે.',
    },
    symptoms: {
      en: ['Red or pink eyes', 'Watery or sticky yellow/green discharge', 'Gritty feeling or mild itching', 'Crusting on eyelids after sleep'],
      hi: ['आंखों का लाल होना', 'पानी या चिपचिपा स्राव', 'खुजली या किरकिराहट', 'सुबह पलकों पर पपड़ी'],
      gu: ['આંખો લાલ થવી', 'પાણી અથવા ચીકણું પ્રવાહી નીકળવું', 'ખંજવાળ કે કચરો પડ્યા જેવું લાગવું', 'સવારે પાંપણ ચોંટી જવી'],
    },
    causes: {
      en: ['Viruses (adenovirus, common cold)', 'Bacteria', 'Allergens (dust, pollen)', 'Irritants (smoke, chlorine)'],
      hi: ['वायरस संक्रमण', 'बैक्टीरिया', 'धूल या पराग एलर्जी', 'धुआं या रसायन'],
      gu: ['વાયરસ', 'બેક્ટેરિયા', 'ધૂળ/એલર્જી', 'ધુમાડો કે ક્લોરિન'],
    },
    prevention: {
      en: ['Wash hands frequently with soap', 'Avoid touching or rubbing eyes', 'Do not share towels, pillowcases, or eye drops', 'Pause contact lens wear until cleared'],
      hi: ['हाथ बार-बार साबुन से धोएं', 'आंखों को मलने से बचें', 'तौलिया, तकिया या ड्रॉप साझा न करें', 'ठीक होने तक कॉन्टैक्ट लेंस न पहनें'],
      gu: ['વારંવાર સાબુથી હાથ ધોવો', 'આંખોને ચોળવી નહીં', 'રૂમાલ કે ટીપાં શેર ન કરો', 'સાજા થાય ત્યાં સુધી કોન્ટેક્ટ લેન્સ ન પહેરો'],
    },
    homeCare: {
      en: ['Clean eyelids gently with clean cooled boiled water & fresh cotton', 'Use cool compresses to reduce itching', 'Never put rose water, breast milk, urine, or unprescribed steroid drops in eyes'],
      hi: ['साफ उबले-ठंडे पानी व नई रुई से पलकें साफ करें', 'खुजली में ठंडी सिंकाई करें', 'बिना डॉक्टर की सलाह के स्टेरॉयड ड्रॉप या घरेलू तरल आंख में न डालें'],
      gu: ['સ્વચ્છ ઉકાળીને ઠંડા કરેલા પાણીથી પાંપણ સાફ કરો', 'ઠંડો શેક કરો', 'ડૉક્ટરની સલાહ વગર સ્ટીરોઈડ ટીપાં ક્યારેય ન નાખો'],
    },
    relatedMedicines: {
      en: ['Preservative-free lubricating artificial tears', 'Allergy or antibiotic drops ONLY if prescribed by an ophthalmologist'],
      hi: ['प्रिजर्वेटिव-फ्री लुब्रिकेंट आई ड्रॉप्स', 'एंटीबायोटिक या एलर्जी ड्रॉप केवल नेत्र चिकित्सक की सलाह से'],
      gu: ['લુબ્રિકેટિંગ આંખના ટીપાં', 'એન્ટિબાયોટિક અથવા એલર્જીના ટીપાં ફક્ત આંખના ડૉક્ટરની સલાહથી'],
    },
    whenToSeeDoctor: {
      en: 'Seek urgent eye care for eye pain, blurred vision, extreme light sensitivity, chemical exposure, or symptoms in newborns.',
      hi: 'आंख में तेज दर्द, धुंधला दिखना, रोशनी से परेशानी या नवजात शिशु में लक्षण हों तो तुरंत नेत्र विशेषज्ञ को दिखाएं।',
      gu: 'આંખમાં દુખાવો, ઝાંખું દેખાવું, પ્રકાશ સહન ન થવો કે નવજાત શિશુમાં લક્ષણ હોય તો તરત ડૉક્ટરનો સંપર્ક કરો.',
    },
    researchHighlights: [
      {
        title: 'Pink Eye: Viral vs Bacterial Care',
        source: 'NIH / NEI',
        year: 2024,
        url: 'https://www.nei.nih.gov/learn-about-eye-health/eye-conditions-and-diseases/pink-eye',
        takeaway: {
          en: 'Avoid unnecessary antibiotic or steroid drops; hygienic supportive care resolves most viral cases safely.',
          hi: 'अनावश्यक एंटीबायोटिक या स्टेरॉयड ड्रॉप्स से बचें; स्वच्छता और देखभाल से वायरल मामले ठीक होते हैं।',
          gu: 'બિનજરૂરી એન્ટિબાયોટિક કે સ્ટીરોઈડ ટીપાં ટાળો; સ્વચ્છતાથી મોટાભાગના વાયરલ કેસ મટે છે.',
        },
      },
    ],
  },
  {
    id: 'fungal-ringworm',
    domain: 'dermatology',
    bodyRegion: 'skin',
    severity: 'routine',
    title: {
      en: 'Ringworm / Fungal Skin Infection (Tinea)',
      hi: 'दाद / फंगल त्वचा संक्रमण',
      gu: 'દાદર / ફંગલ ચામડીનો ચેપ',
    },
    summarySimple: {
      en: 'A common, contagious fungal rash that often forms an itchy, scaly ring on warm, moist skin.',
      hi: 'पसीने और नमी वाली जगहों पर होने वाला सामान्य फंगल संक्रमण, जिसमें खुजलीदार गोल चकत्ते बनते हैं।',
      gu: 'ગરમ અને ભેજવાળી ચામડી પર થતો સામાન્ય ચેપ, જેમાં ખંજવાળવાળા ગોળ ચકામા થાય છે.',
    },
    clinicalOverview: {
      en: 'Superficial dermatophytosis thrives in humid climates. Importantly, misuse of over-the-counter mixed steroid creams (e.g., clobetasol combinations) causes tinea incognito, severe worsening, and treatment resistance.',
      hi: 'नमी वाले मौसम में यह तेजी से फैलता है। बिना सलाह के स्टेरॉयड युक्त मिक्स क्रीम लगाने से दाद गंभीर और जिद्दी हो जाता है।',
      gu: 'ભેજવાળા વાતાવરણમાં દાદર ઝડપથી ફેલાય છે. મિક્સ સ્ટીરોઈડ ક્રીમ લગાવવાથી ચેપ વધુ બગડી શકે છે.',
    },
    symptoms: {
      en: ['Ring-shaped red/scaly itchy patch', 'Clearer center with raised bumpy border', 'Spreading to groin, neck, feet, or torso'],
      hi: ['गोल लाल और खुजलीदार दाने', 'उभरे हुए किनारे और बीच में हल्का हिस्सा', 'जाँघ, गर्दन या शरीर पर फैलना'],
      gu: ['ગોળ લાલ ખંજવાળવાળા ચકામા', 'ઉપસેલી કિનારીઓ', 'શરીરના અન્ય ભાગોમાં ફેલાવું'],
    },
    causes: {
      en: ['Dermatophyte fungi', 'Sweating and tight synthetic clothes', 'Sharing towels or wet footwear'],
      hi: ['फंगल जीवाणु (डर्माटोफाइट)', 'पसीना और तंग कपड़े', 'गीला तौलिया या जूते साझा करना'],
      gu: ['ફંગલ જીવાણુ', 'પરસેવો અને ચુસ્ત કપડાં', 'રૂમાલ કે કપડાં શેર કરવા'],
    },
    prevention: {
      en: ['Keep skin clean and completely dry after bathing', 'Wear loose breathable cotton clothes', 'Wash towels/bedsheets in hot water', 'Avoid sharing personal items'],
      hi: ['नहाने के बाद शरीर को पूरी तरह सुखाएं', 'ढीले सूती कपड़े पहनें', 'तौलिया और चादर गर्म पानी से धोएं', 'व्यक्तिगत सामान साझा न करें'],
      gu: ['સ્નાન પછી ચામડી કોરી રાખો', 'ઢીલા સુતરાઉ કપડાં પહેરો', 'રૂમાલ અને ચાદર ગરમ પાણીથી ધોવો', 'અંગત વસ્તુઓ શેર ન કરો'],
    },
    homeCare: {
      en: ['Apply prescribed plain antifungal cream slightly beyond the ring edge for full course', 'STOP mixed steroid creams if applied without a dermatologist prescription'],
      hi: ['डॉक्टर की सादी एंटीफंगल क्रीम पूरे समय तक लगाएं', 'स्टेरॉयड मिक्स क्रीम बिना सलाह बिल्कुल न लगाएं'],
      gu: ['ડૉક્ટરની સાદી એન્ટિફંગલ ક્રીમ પૂરો કોર્સ લગાવો', 'મિક્સ સ્ટીરોઈડ ક્રીમ બિલકુલ ન વાપરો'],
    },
    relatedMedicines: {
      en: ['Plain topical antifungals (e.g., clotrimazole / terbinafine — confirm with pharmacist/doctor)', 'Avoid triple-action steroid combo creams unless diagnosed'],
      hi: ['सादी एंटीफंगल क्रीम (क्लोट्रिमाजोल / टरबिनाफाइन — डॉक्टर की सलाह से)', 'स्टेरॉयड कॉम्बो क्रीम से बचें'],
      gu: ['સાદી એન્ટિફંગલ ક્રીમ (ડૉક્ટરની સલાહથી)', 'સ્ટીરોઈડ કોમ્બો ક્રીમ ટાળો'],
    },
    whenToSeeDoctor: {
      en: 'See a dermatologist if the rash spreads rapidly, becomes painful/oozing, involves scalp/nails, or does not improve in 2 weeks.',
      hi: 'दाद तेजी से फैले, दर्द या मवाद हो, सिर/नाखून पर हो या 2 सप्ताह में ठीक न हो तो त्वचा विशेषज्ञ को दिखाएं।',
      gu: 'ચેપ ઝડપથી ફેલાય, દુખાવો કે પરુ થાય અથવા 2 અઠવાડિયામાં સુધારો ન થાય તો ડૉક્ટરને બતાવો.',
    },
    researchHighlights: [
      {
        title: 'Avoiding Steroid Abuse in Dermatophytosis',
        source: 'MedlinePlus / Dermatologic Consensus',
        year: 2024,
        url: 'https://medlineplus.gov/tineainfections.html',
        takeaway: {
          en: 'Completing the full course of plain antifungal therapy prevents chronic relapse and steroid-induced resistance.',
          hi: 'सादी एंटीफंगल दवा का पूरा कोर्स लेने से दाद के बार-बार लौटने की संभावना कम होती है।',
          gu: 'સાદી એન્ટિફંગલ દવાનો પૂરો કોર્સ કરવાથી દાદર ફરીથી થતો અટકે છે.',
        },
      },
    ],
  },
  {
    id: 'heat-stroke-first-aid',
    domain: 'first_aid',
    bodyRegion: 'full_body',
    severity: 'urgent',
    title: {
      en: 'Heat Exhaustion & Heat Stroke (First Aid)',
      hi: 'लू लगना / हीट स्ट्रोक (प्राथमिक उपचार)',
      gu: 'લૂ લાગવી / હીટ સ્ટ્રોક (પ્રાથમિક સારવાર)',
    },
    summarySimple: {
      en: 'Overheating of the body in extreme heat. Heat stroke is a life-threatening emergency that requires rapid cooling and hospital care.',
      hi: 'अत्यधिक गर्मी से शरीर का बहुत अधिक गर्म हो जाना। हीट स्ट्रोक एक जानलेवा आपात स्थिति है।',
      gu: 'અત્યધિક ગરમીથી શરીરનું તાપમાન ખતરનાક રીતે વધી જવું. હીટ સ્ટ્રોક એ જીવલેણ કટોકટી છે.',
    },
    clinicalOverview: {
      en: 'Core body temperature >40°C with central nervous system dysfunction (confusion, seizures, unconsciousness) defines classic or exertional heat stroke. Immediate rapid cooling before transport improves survival.',
      hi: '40°C से ऊपर शरीर का तापमान और भ्रम/बेहोशी हीट स्ट्रोक के लक्षण हैं। तुरंत ठंडा करना जीवन बचाता है।',
      gu: '40°C થી વધુ તાપમાન અને બેભાન થવું હીટ સ્ટ્રોકના સંકેત છે. તરત જ શરીર ઠંડુ કરવું જીવન બચાવે છે.',
    },
    symptoms: {
      en: ['Heat exhaustion: heavy sweating, dizziness, nausea, weakness', 'HEAT STROKE EMERGENCY: confusion, fainting, slurred speech, hot dry or drenched skin, very high fever'],
      hi: ['गर्मी से थकान: पसीना, चक्कर, मतली', 'हीट स्ट्रोक आपातकाल: बेहोशी, भ्रम, तेज बुखार, बोलने में दिक्कत'],
      gu: ['ગરમીથી થાક: પરસેવો, ચક્કર, ઉબકા', 'હીટ સ્ટ્રોક કટોકટી: બેભાન, ગભરાટ, ખૂબ તાવ, બોલવામાં તકલીફ'],
    },
    causes: {
      en: ['Prolonged outdoor sun exposure', 'Dehydration & high humidity', 'Hard physical work during peak afternoon heat'],
      hi: ['दोपहर की तेज धूप में अधिक समय रहना', 'पानी की कमी', 'अत्यधिक गर्मी में कठिन परिश्रम'],
      gu: ['બપોરના તડકામાં વધુ રહેવું', 'પાણીની કમી', 'ગરમીમાં ભારે શ્રમ'],
    },
    prevention: {
      en: ['Drink water/ORS regularly during summer', 'Avoid peak sun (12 PM – 4 PM)', 'Wear light loose clothing & hat/umbrella'],
      hi: ['गर्मी में नियमित पानी/ORS पिएं', 'दोपहर 12 से 4 बजे सीधी धूप से बचें', 'हल्के सूती कपड़े व छाता/टोपी उपयोग करें'],
      gu: ['ઉનાળામાં નિયમિત પાણી/ORS પીવો', 'બપોરે 12 થી 4 તડકો ટાળો', 'હળવા સુતરાઉ કપડાં અને ટોપી વાપરો'],
    },
    homeCare: {
      en: ['Move person immediately to shade or AC', 'Cool with wet cloths on neck, armpits, groin + fan air', 'Give sips of cool water/ORS ONLY if fully awake and alert'],
      hi: ['व्यक्ति को तुरंत छाया या ठंडी जगह पर ले जाएं', 'गर्दन, बगल व कमर पर गीले कपड़े रखें और पंखा चलाएं', 'पूरी तरह होश में होने पर ही ठंडा पानी/ORS पिलाएं'],
      gu: ['વ્યક્તિને તરત છાંયડામાં કે AC માં લઈ જાઓ', 'ગળા, બગલમાં ભીનું કપડું મૂકો અને પંખો ચલાવો', 'સંપૂર્ણ ભાનમાં હોય તો જ પાણી/ORS આપો'],
    },
    relatedMedicines: {
      en: ['WHO Oral Rehydration Salts (ORS) for mild dehydration when awake', 'Avoid fever pills like paracetamol as a substitute for physical cooling in heat stroke'],
      hi: ['होश में होने पर WHO ORS घोल', 'हीट स्ट्रोक में पैरासिटामोल को ठंडा करने के विकल्प के रूप में न मानें'],
      gu: ['ભાનમાં હોય તો WHO ORS', 'હીટ સ્ટ્રોકમાં માત્ર તાવની ગોળી પર નિર્ભર ન રહો'],
    },
    whenToSeeDoctor: {
      en: 'CALL 108/112 IMMEDIATELY for confusion, unconsciousness, vomiting, seizures, or temperature above 104°F (40°C).',
      hi: 'भ्रम, बेहोशी, उल्टी, दौरे या 104°F से अधिक तापमान होने पर तुरंत 108/112 पर कॉल करें।',
      gu: 'બેભાન, ગભરાટ, ઊલટી કે 104°F થી વધુ તાવ હોય તો તરત 108/112 પર કૉલ કરો.',
    },
    researchHighlights: [
      {
        title: 'Heat-Related Illness Emergency Recognition',
        source: 'WHO Heat & Health',
        year: 2024,
        url: 'https://www.who.int/news-room/fact-sheets/detail/climate-change-heat-and-health',
        takeaway: {
          en: 'Immediate evaporative cooling with wet towels and airflow dramatically lowers heat stroke mortality.',
          hi: 'गीले कपड़ों और हवा से तुरंत ठंडा करना हीट स्ट्रोक में जान बचाने का सबसे तेज उपाय है।',
          gu: 'ભીના કપડાં અને પવનથી તરત ઠંડુ કરવું હીટ સ્ટ્રોકમાં જીવનરક્ષક છે.',
        },
      },
    ],
  },
  {
    id: 'gingivitis',
    domain: 'dental',
    bodyRegion: 'mouth',
    severity: 'routine',
    title: {
      en: 'Gum Disease & Bleeding Gums (Gingivitis)',
      hi: 'मसूड़ों की सूजन और खून आना (जिंजीवाइटिस)',
      gu: 'પેઢાનો સોજો અને લોહી નીકળવું (જિંજીવાઇટિસ)',
    },
    summarySimple: {
      en: 'Early, reversible inflammation of the gums caused by sticky plaque buildup along the gumline.',
      hi: 'दांतों के किनारे प्लाक जमने से मसूड़ों में शुरुआती सूजन और ब्रश करते समय खून आना।',
      gu: 'દાંતની કિનારી પર પ્લાક જામવાથી પેઢામાં સોજો અને બ્રશ કરતી વખતે લોહી નીકળવું.',
    },
    clinicalOverview: {
      en: 'Bacterial biofilm triggers gingival inflammation without alveolar bone loss. Untreated gingivitis may progress to periodontitis and tooth mobility.',
      hi: 'यदि समय पर इलाज न हो तो जिंजीवाइटिस बढ़कर पायरिया (पीरियोडोंटाइटिस) बन सकता है।',
      gu: 'સમયસર સારવાર ન થાય તો આ સ્થિતિ વધીને પાયોરિયા બની શકે છે.',
    },
    symptoms: {
      en: ['Red, puffy, tender gums', 'Bleeding during brushing/flossing', 'Persistent bad breath'],
      hi: ['लाल व सूजे मसूड़े', 'ब्रश करते समय खून आना', 'लगातार मुंह की बदबू'],
      gu: ['લાલ અને સૂજેલા પેઢા', 'બ્રશ કરતી વખતે લોહી', 'મોઢાની દુર્ગંધ'],
    },
    causes: {
      en: ['Plaque & tartar buildup', 'Tobacco chewing/smoking', 'Diabetes or vitamin C deficiency'],
      hi: ['प्लाक व टार्टर जमना', 'तम्बाकू/धूम्रपान', 'डायबिटीज या विटामिन C की कमी'],
      gu: ['પ્લાક અને ટાર્ટર', 'તમાકુ/ધૂમ્રપાન', 'ડાયાબિટીસ કે વિટામિન C ની કમી'],
    },
    prevention: {
      en: ['Gentle brushing twice daily along gumline', 'Daily flossing/interdental cleaning', 'Professional dental scaling every 6–12 months'],
      hi: ['दिन में दो बार कोमल ब्रश से सफाई', 'रोज़ फ्लॉस करें', 'हर 6–12 महीने में डेंटल क्लीनिंग'],
      gu: ['દિવસમાં બે વાર હળવું બ્રશ', 'રોજ ફ્લોસ કરો', 'દર 6–12 મહિને સ્કેલિંગ કરાવો'],
    },
    homeCare: {
      en: ['Warm saline rinses twice daily', 'Switch to a soft-bristle toothbrush', 'Avoid tobacco'],
      hi: ['गुनगुने नमक के पानी से कुल्ला करें', 'सॉफ्ट ब्रश का उपयोग करें', 'तम्बाकू से बचें'],
      gu: ['હૂંફાળા મીઠાના પાણીથી કોગળા કરો', 'સોફ્ટ બ્રશ વાપરો'],
    },
    relatedMedicines: {
      en: ['Fluoride toothpaste', 'Short-term chlorhexidine rinse only if prescribed by a dentist'],
      hi: ['फ्लोराइड टूथपेस्ट', 'क्लोरहेक्सिडीन माउथवॉश केवल डेंटिस्ट की सलाह से'],
      gu: ['ફ્લોરાઈડ ટૂથપેસ્ટ', 'માઉથવોશ ફક્ત ડૉક્ટરની સલાહથી'],
    },
    whenToSeeDoctor: {
      en: 'Visit a dentist if gums bleed for over 2 weeks, teeth feel loose, or pus/abscess develops.',
      hi: '2 सप्ताह से अधिक मसूड़ों से खून आए, दांत हिलें या मवाद हो तो डेंटिस्ट से मिलें।',
      gu: '2 અઠવાડિયાથી વધુ લોહી નીકળે કે દાંત હલે તો દાંતના ડૉક્ટરને બતાવો.',
    },
    researchHighlights: [
      {
        title: 'Periodontal Disease Prevention Basics',
        source: 'NIH / NIDCR',
        year: 2024,
        url: 'https://www.nidcr.nih.gov/health-info/gum-disease',
        takeaway: {
          en: 'Consistent plaque removal reverses gingivitis before permanent bone damage occurs.',
          hi: 'नियमित प्लाक सफाई से शुरुआती मसूड़ों की सूजन पूरी तरह ठीक हो जाती है।',
          gu: 'નિયમિત સફાઈથી પેઢાનો શરૂઆતનો સોજો સંપૂર્ણ મટી શકે છે.',
        },
      },
    ],
  },
  {
    id: 'digital-eye-strain',
    domain: 'eye',
    bodyRegion: 'eyes',
    severity: 'routine',
    title: {
      en: 'Digital Eye Strain & Dry Eyes',
      hi: 'डिजिटल आई स्ट्रेन और सूखी आंखें',
      gu: 'ડિજિટલ આઈ સ્ટ્રેન અને સૂકી આંખો',
    },
    summarySimple: {
      en: 'Tired, burning, or dry eyes caused by long hours on phones, laptops, or TVs with reduced blinking.',
      hi: 'मोबाइल व कंप्यूटर के लंबे उपयोग और कम पलकें झपकने से आंखों में थकान, जलन व सूखापन।',
      gu: 'મોબાઈલ અને લેપટોપના વધુ ઉપયોગથી આંખોમાં થાક, બળતરા અને સુકાપણું.',
    },
    clinicalOverview: {
      en: 'Prolonged near focus reduces spontaneous blink rate by up to 50%, destabilizing the tear film and causing accommodative fatigue.',
      hi: 'लंबे समय तक स्क्रीन देखने से पलकें झपकने की दर आधी हो जाती है जिससे आंसू की परत सूखती है।',
      gu: 'સ્ક્રીન સામે વધુ સમય જોવાથી આંસુનું સ્તર ઝડપથી સુકાઈ જાય છે.',
    },
    symptoms: {
      en: ['Dry, burning, or gritty eyes', 'Blurred focus after screen use', 'Headache, neck or shoulder tension'],
      hi: ['आंखों में सूखापन या जलन', 'धुंधला दिखना', 'सिरदर्द और गर्दन दर्द'],
      gu: ['આંખમાં બળતરા/સુકાપણું', 'ઝાંખું દેખાવું', 'માથાનો દુખાવો'],
    },
    causes: {
      en: ['Long screen time without breaks', 'Poor lighting/glare', 'AC airflow directly on face', 'Uncorrected glasses prescription'],
      hi: ['बिना ब्रेक स्क्रीन देखना', 'कम रोशनी या चमक', 'चश्मे का गलत नंबर'],
      gu: ['બ્રેક વગર સ્ક્રીન', 'ઓછો પ્રકાશ', 'ચશ્માના નંબરમાં ફેરફાર'],
    },
    prevention: {
      en: ['Follow the 20-20-20 rule (every 20 min, look 20 ft away for 20 sec)', 'Keep screen slightly below eye level', 'Increase text size & room lighting'],
      hi: ['20-20-20 नियम अपनाएं (हर 20 मिनट में 20 फीट दूर 20 सेकंड देखें)', 'कमरे की रोशनी संतुलित रखें'],
      gu: ['20-20-20 નિયમ પાળો (દર 20 મિનિટે 20 ફૂટ દૂર 20 સેકન્ડ જુઓ)', 'યોગ્ય લાઇટિંગ રાખો'],
    },
    homeCare: {
      en: ['Practice conscious full blinks', 'Warm clean compress over closed eyes for 5 min', 'Stay hydrated'],
      hi: ['पूरी तरह पलकें झपकाने की आदत डालें', '5 मिनट हल्की गर्म सिकाई करें'],
      gu: ['સંપૂર્ણ પલકારા મારો', '5 મિનિટ હૂંફાળો શેક કરો'],
    },
    relatedMedicines: {
      en: ['Preservative-free lubricating eye drops (artificial tears)', 'Never use redness-relief vasoconstrictor drops daily without advice'],
      hi: ['प्रिजर्वेटिव-फ्री लुब्रिकेंट आई ड्रॉप्स', 'रोज़ाना बिना सलाह रेडनेस ड्रॉप्स न डालें'],
      gu: ['લુબ્રિકેટિંગ આંખના ટીપાં', 'બિનસલાહ રોજિંદા લાલાશના ટીપાં ટાળો'],
    },
    whenToSeeDoctor: {
      en: 'See an ophthalmologist for persistent blurry/double vision, eye pain, flashes/floaters, or sudden loss of vision.',
      hi: 'लगातार धुंधला दिखना, दोहरा दिखना या आंख में तेज दर्द हो तो नेत्र विशेषज्ञ से मिलें।',
      gu: 'સતત ઝાંખું કે બેવડું દેખાય કે આંખમાં દુખાવો હોય તો ડૉક્ટરને બતાવો.',
    },
    researchHighlights: [
      {
        title: 'Digital Eye Strain Ergonomics',
        source: 'American Academy of Ophthalmology (AAO)',
        year: 2024,
        url: 'https://www.aao.org/eye-health/tips-prevention/computer-usage',
        takeaway: {
          en: 'Scheduled visual breaks and proper ergonomics outperform blue-light glasses alone for reducing eye fatigue.',
          hi: 'नियमित आंखों के ब्रेक और सही स्क्रीन दूरी सबसे प्रभावी उपाय हैं।',
          gu: 'નિયમિત બ્રેક અને યોગ્ય અંતર આંખનો થાક ઘટાડવાનો શ્રેષ્ઠ ઉપાય છે.',
        },
      },
    ],
  },
  {
    id: 'migraine-headache',
    domain: 'medicine',
    bodyRegion: 'head',
    severity: 'moderate',
    title: {
      en: 'Migraine & Tension Headache',
      hi: 'माइग्रेन और तनाव सिरदर्द',
      gu: 'માઇગ્રેન અને તણાવ માથાનો દુખાવો',
    },
    summarySimple: {
      en: 'Migraines cause throbbing one-sided headaches, often with nausea or light sensitivity; tension headaches feel like a tight band.',
      hi: 'माइग्रेन में आमतौर पर आधे सिर में तेज धड़कन वाला दर्द व रोशनी से परेशानी होती है।',
      gu: 'માઇગ્રેનમાં ઘણીવાર માથાની એક બાજુ ધબકારાવાળો દુખાવો અને પ્રકાશથી અકળામણ થાય છે.',
    },
    clinicalOverview: {
      en: 'Trigeminovascular neurogenic inflammation drives migraine attacks. Maintaining a trigger diary (sleep, dehydration, skipped meals, stress) helps tailor prevention.',
      hi: 'ट्राइजेमिनोवैस्कुलर संवेदनशीलता से माइग्रेन होता है। नींद, पानी व तनाव डायरी रखने से रोकथाम आसान होती है।',
      gu: 'ઊંઘની કમી, ભૂખ્યા રહેવું અને તણાવ જેવા ટ્રિગર્સ ઓળખીને માઇગ્રેન અટકાવી શકાય છે.',
    },
    symptoms: {
      en: ['Throbbing one-sided head pain (4–72 hrs)', 'Sensitivity to light/sound', 'Nausea or visual aura (zig-zag lines)'],
      hi: ['आधे सिर में तेज दर्द', 'रोशनी या शोर से परेशानी', 'मतली या आंखों के आगे चमक'],
      gu: ['એક બાજુ ધબકારાવાળો દુખાવો', 'પ્રકાશ/અવાજથી તકલીફ', 'ઉબકા'],
    },
    causes: {
      en: ['Irregular sleep or skipped meals', 'Dehydration & excess caffeine withdrawal', 'Stress & hormonal shifts'],
      hi: ['अनियमित नींद या भूखे रहना', 'पानी की कमी', 'तनाव व हार्मोन बदलाव'],
      gu: ['અનિયમિત ઊંઘ/ભોજન', 'પાણીની કમી', 'તણાવ'],
    },
    prevention: {
      en: ['Consistent sleep & meal times', 'Daily hydration', 'Track personal triggers', 'Regular aerobic exercise'],
      hi: ['नियमित नींद व भोजन का समय', 'पर्याप्त पानी पिएं', 'ट्रिगर डायरी बनाएं'],
      gu: ['નિયમિત ઊંઘ અને ભોજન', 'પૂરતું પાણી પીવો', 'ટ્રિગર ડાયરી રાખો'],
    },
    homeCare: {
      en: ['Rest in a quiet, dark room', 'Cool cloth on forehead', 'Avoid frequent overuse of painkillers (>10–15 days/month)'],
      hi: ['शांत और अंधेरे कमरे में आराम करें', 'माथे पर ठंडी पट्टी रखें', 'अधिक दर्द निवारक गोलियों से बचें'],
      gu: ['શાંત અને અંધારા રૂમમાં આરામ કરો', 'માથા પર ઠંડુ કપડું મૂકો'],
    },
    relatedMedicines: {
      en: ['Standard acute pain relievers or triptans (confirm suitability with a doctor)', 'Daily preventives if frequent (physician-guided)'],
      hi: ['डॉक्टर की सलाह से दर्द निवारक या ट्रिप्टान दवाएं'],
      gu: ['ડૉક્ટરની સલાહ મુજબ દુખાવાની કે નિવારક દવાઓ'],
    },
    whenToSeeDoctor: {
      en: 'EMERGENCY 108/112: sudden "thunderclap" worst headache ever, fever + stiff neck, weakness, confusion, or headache after head injury.',
      hi: 'अचानक जीवन का सबसे तेज सिरदर्द, बुखार व गर्दन अकड़ना या बेहोशी होने पर तुरंत 108/112 पर कॉल करें।',
      gu: 'અચાનક અતિશય માથાનો દુખાવો, તાવ સાથે ગરદન અકડાઈ જવી કે બેભાન થાય તો તરત 108/112 પર કૉલ કરો.',
    },
    researchHighlights: [
      {
        title: 'Migraine & Headache Disorders',
        source: 'WHO',
        year: 2024,
        url: 'https://www.who.int/news-room/fact-sheets/detail/headache-disorders',
        takeaway: {
          en: 'Avoiding medication-overuse headache is essential for long-term migraine control.',
          hi: 'दर्द निवारक दवाओं के अत्यधिक उपयोग से बचना माइग्रेन नियंत्रण के लिए जरूरी है।',
          gu: 'દુખાવાની ગોળીઓનો વધુ પડતો ઉપયોગ ટાળવો જરૂરી છે.',
        },
      },
    ],
  },
  {
    id: 'dengue-fever',
    domain: 'medicine',
    bodyRegion: 'full_body',
    severity: 'urgent',
    title: {
      en: 'Dengue Fever & Mosquito Safety',
      hi: 'डेंगू बुखार और मच्छर सुरक्षा',
      gu: 'ડેન્ગ્યુ તાવ અને મચ્છરથી બચાવ',
    },
    summarySimple: {
      en: 'A viral fever spread by daytime Aedes mosquitoes. Most people recover with fluids and rest, but warning signs require urgent hospital care.',
      hi: 'एडीज मच्छर से फैलने वाला वायरल बुखार। अधिकतर लोग आराम व तरल पदार्थों से ठीक होते हैं, पर चेतावनी संकेतों पर अस्पताल जरूरी है।',
      gu: 'એડીસ મચ્છરથી ફેલાતો વાયરલ તાવ. ચેતવણીના સંકેતો દેખાય તો તરત હોસ્પિટલમાં સારવાર જરૂરી છે.',
    },
    clinicalOverview: {
      en: 'The critical phase (days 3–7 around defervescence) carries plasma leakage and thrombocytopenia risk. NSAIDs (aspirin/ibuprofen) are strictly avoided due to bleeding risk.',
      hi: 'बुखार उतरने के समय (तीसरे से सातवें दिन) प्लेटलेट गिरने व ब्लीडिंग का खतरा रहता है। एस्पिरिन/इबुप्रोफेन बिल्कुल न लें।',
      gu: 'ત્રીજાથી સાતમા દિવસે પ્લેટલેટ ઘટવાનું જોખમ રહે છે. એસ્પિરિન કે ઇબુપ્રોફેન બિલકુલ ન લેવી.',
    },
    symptoms: {
      en: ['Sudden high fever', 'Severe body/joint/behind-eye pain', 'Skin rash, nausea', 'WARNING: belly pain, persistent vomiting, gum/nose bleeding, extreme drowsiness'],
      hi: ['अचानक तेज बुखार', 'जोड़ों व आंखों के पीछे तेज दर्द', 'लाल चकत्ते', 'चेतावनी: पेट दर्द, उल्टी, मसूड़ों से खून, बहुत सुस्ती'],
      gu: ['અચાનક તીવ્ર તાવ', 'સાંધા અને આંખ પાછળ દુખાવો', 'ચામડી પર ચકામા', 'ચેતવણી: પેટમાં દુખાવો, ઊલટી, લોહી નીકળવું'],
    },
    causes: {
      en: ['Dengue virus transmitted by Aedes aegypti mosquito', 'Standing clean water around homes'],
      hi: ['एडीज मच्छर का काटना', 'घर के आसपास जमा साफ पानी'],
      gu: ['એડીસ મચ્છરનો ડંખ', 'ઘર પાસે જમા થયેલું પાણી'],
    },
    prevention: {
      en: ['Empty stagnant water in coolers, pots, and trays weekly', 'Use mosquito nets/repellents', 'Wear full-sleeve clothing'],
      hi: ['कूलर व गमलों का जमा पानी हर हफ्ते बदलें', 'मच्छरदानी व रेपेलेंट उपयोग करें', 'पूरी बाजू के कपड़े पहनें'],
      gu: ['દર અઠવાડિયે કૂલર અને કુંડાનું પાણી સાફ કરો', 'મચ્છરદાની વાપરો'],
    },
    homeCare: {
      en: ['Generous ORS, coconut water, soups, and rest', 'Monitor temperature & urine output', 'ONLY doctor-approved paracetamol — NEVER aspirin, ibuprofen, or diclofenac'],
      hi: ['भरपूर ORS, नारियल पानी व आराम', 'डॉक्टर की सलाह से केवल पैरासिटामोल — एस्पिरिन/इबुप्रोफेन कभी नहीं'],
      gu: ['ભરપૂર ORS, નારિયેળ પાણી અને આરામ', 'એસ્પિરિન કે ઇબુપ્રોફેન બિલકુલ ન લો'],
    },
    relatedMedicines: {
      en: ['Paracetamol (physician-dosed)', 'WHO Oral Rehydration Salts (ORS)', 'AVOID NSAIDs (aspirin, ibuprofen, mefenamic acid)'],
      hi: ['पैरासिटामोल (डॉक्टर की खुराक)', 'WHO ORS', 'NSAID दवाओं से सख्त बचाव'],
      gu: ['પેરાસિટામોલ (ડૉક્ટરની સલાહ મુજબ)', 'WHO ORS', 'NSAID દવાઓ ટાળો'],
    },
    whenToSeeDoctor: {
      en: 'Go to a hospital immediately for persistent vomiting, severe stomach pain, bleeding gums/nose, cold clammy skin, dizziness, or falling platelet counts.',
      hi: 'लगातार उल्टी, तेज पेट दर्द, खून आना, चक्कर या प्लेटलेट तेजी से गिरने पर तुरंत अस्पताल जाएं।',
      gu: 'સતત ઊલટી, પેટમાં દુખાવો, લોહી નીકળવું કે ચક્કર આવે તો તરત હોસ્પિટલ જાઓ.',
    },
    researchHighlights: [
      {
        title: 'Dengue and Severe Dengue Fact Sheet',
        source: 'WHO',
        year: 2024,
        url: 'https://www.who.int/news-room/fact-sheets/detail/dengue-and-severe-dengue',
        takeaway: {
          en: 'Early fluid management and avoiding NSAIDs dramatically cut severe dengue fatalities.',
          hi: 'समय पर तरल प्रबंधन और NSAID से बचाव डेंगू में मृत्यु दर काफी घटाता है।',
          gu: 'સમયસર પ્રવાહી અને NSAID થી બચાવ ગંભીર જોખમ ઘટાડે છે.',
        },
      },
    ],
  },
  {
    id: 'acne-vulgaris',
    domain: 'dermatology',
    bodyRegion: 'skin',
    severity: 'routine',
    title: {
      en: 'Acne & Gentle Skin Care',
      hi: 'मुंहासे (एक्ने) और त्वचा की देखभाल',
      gu: 'ખીલ (એક્ને) અને ચામડીની સંભાળ',
    },
    summarySimple: {
      en: 'Pimples form when hair pores get clogged with natural oil, dead skin cells, and bacteria.',
      hi: 'त्वचा के रोमछिद्र तेल, मृत कोशिकाओं व बैक्टीरिया से बंद होने पर मुंहासे होते हैं।',
      gu: 'ચામડીના છિદ્રો તેલ અને બેક્ટેરિયાથી બંધ થવાથી ખીલ થાય છે.',
    },
    clinicalOverview: {
      en: 'Evidence-based care favors gentle cleansing, non-comedogenic moisturizers, benzoyl peroxide, or topical retinoids introduced slowly. Avoid popping lesions to prevent scarring.',
      hi: 'सौम्य फेसवॉश, नॉन-कॉमेडोजेनिक मॉइस्चराइजर और डॉक्टर की सलाह से बेंजोइल पेरोक्साइड/रेटिनोइड प्रभावी होते हैं।',
      gu: 'હળવો ફેસવોશ વાપરો અને ખીલ ફોડવાનું ટાળો જેથી ડાઘ ન પડે.',
    },
    symptoms: {
      en: ['Whiteheads & blackheads', 'Red tender bumps or pustules', 'Deep cysts (severe cases)'],
      hi: ['व्हाइटहेड व ब्लैकहेड', 'लाल दर्दनाक दाने', 'गहरे सिस्ट (गंभीर मामले)'],
      gu: ['વ્હાઈટહેડ/બ્લેકહેડ', 'લાલ દાણા', 'ઊંડા ખીલ'],
    },
    causes: {
      en: ['Excess sebum & clogged pores', 'Hormonal changes', 'Heavy oily cosmetics'],
      hi: ['अधिक तैलीयता', 'हार्मोन बदलाव', 'भारी कॉस्मेटिक उत्पाद'],
      gu: ['વધુ તેલ', 'હોર્મોનલ ફેરફારો', 'ભારે ક્રીમ'],
    },
    prevention: {
      en: ['Wash gently twice daily — do not scrub harshly', 'Use oil-free sunscreen', 'Change pillowcases weekly'],
      hi: ['दिन में 2 बार हल्के फेसवॉश से चेहरा धोएं', 'ऑयल-फ्री सनस्क्रीन लगाएं'],
      gu: ['દિવસમાં 2 વાર હળવા ફેસવોશથી ધોવો', 'ઓઈલ-ફ્રી સનસ્ક્રીન વાપરો'],
    },
    homeCare: {
      en: ['Never squeeze or pick pimples', 'Avoid harsh lemon/toothpaste DIY pastes'],
      hi: ['मुंहासे कभी न फोड़ें', 'नींबू या टूथपेस्ट जैसी चीजें चेहरे पर न लगाएं'],
      gu: ['ખીલ ક્યારેય ફોડશો નહીં', 'ટૂથપેસ્ટ કે લીંબુ ચહેરા પર ન લગાવો'],
    },
    relatedMedicines: {
      en: ['Benzoyl peroxide / salicylic acid / adapalene (dermatologist-guided)', 'Do NOT apply topical steroid creams for acne'],
      hi: ['बेंजोइल पेरोक्साइड / एडापलीन (त्वचा विशेषज्ञ की सलाह से)', 'स्टेरॉयड क्रीम बिल्कुल न लगाएं'],
      gu: ['ડૉક્ટરની સલાહથી બેન્ઝોઈલ પેરોક્સાઇડ', 'સ્ટીરોઈડ ક્રીમ ન વાપરો'],
    },
    whenToSeeDoctor: {
      en: 'Consult a dermatologist for painful deep nodules, scarring, or acne not improving after 8–12 weeks of gentle care.',
      hi: 'दर्दनाक गहरे मुंहासे या निशान पड़ रहे हों तो त्वचा विशेषज्ञ को दिखाएं।',
      gu: 'ઊંડા દુખાવાવાળા ખીલ કે ડાઘ પડતા હોય તો ડૉક્ટરને બતાવો.',
    },
    researchHighlights: [
      {
        title: 'Acne Management Guidance',
        source: 'MedlinePlus / NIH',
        year: 2024,
        url: 'https://medlineplus.gov/acne.html',
        takeaway: {
          en: 'Gentle consistent routines for 8–12 weeks outperform harsh scrubs and unprescribed steroid creams.',
          hi: '8–12 सप्ताह की सौम्य नियमित देखभाल सबसे सुरक्षित और प्रभावी होती है।',
          gu: '8–12 અઠવાડિયાની હળવી નિયમિત સંભાળ શ્રેષ્ઠ પરિણામ આપે છે.',
        },
      },
    ],
  },
  {
    id: 'anxiety-sleep',
    domain: 'mental_health',
    bodyRegion: 'mind',
    severity: 'moderate',
    title: {
      en: 'Stress, Anxiety & Sleep Wellness',
      hi: 'तनाव, चिंता और अच्छी नींद',
      gu: 'તણાવ, ચિંતા અને સારી ઊંઘ',
    },
    summarySimple: {
      en: 'Persistent worry or poor sleep activates the body’s alarm system. Breathing exercises, routine, and support genuinely help calm the brain.',
      hi: 'लगातार चिंता या नींद की कमी शरीर को तनाव मोड में रखती है। गहरी सांस, दिनचर्या और सहायता से मन शांत होता है।',
      gu: 'સતત ચિંતા કે ઊંઘની કમી મગજને થાકેલું રાખે છે. શ્વાસની કસરત અને સારી દિનચર્યા મદદ કરે છે.',
    },
    clinicalOverview: {
      en: 'Chronic sympathetic activation impairs sleep architecture, blood pressure, and concentration. Evidence-based first-line tools include CBT, sleep hygiene, and paced breathing (4-7-8 or box breathing).',
      hi: 'लगातार तनाव से नींद, रक्तचाप व एकाग्रता प्रभावित होती है। CBT, स्लीप हाइजीन और धीमी सांस प्रभावी उपाय हैं।',
      gu: 'લાંબા ગાળાનો તણાવ ઊંઘ અને બ્લડ પ્રેશર પર અસર કરે છે. CBT અને પ્રાણાયામ અસરકારક છે.',
    },
    symptoms: {
      en: ['Racing thoughts or constant worry', 'Trouble falling or staying asleep', 'Fast heartbeat, tight shoulders, irritability'],
      hi: ['लगातार चिंता और बेचैनी', 'नींद न आना', 'दिल की धड़कन तेज होना'],
      gu: ['સતત ચિંતા', 'ઊંઘ ન આવવી', 'ધબકારા વધવા'],
    },
    causes: {
      en: ['Work/family pressure', 'Late-night screens & caffeine', 'Chronic illness or sleep deprivation'],
      hi: ['काम/पारिवारिक दबाव', 'रात में मोबाइल व कैफीन', 'नींद की कमी'],
      gu: ['કામનું દબાણ', 'રાત્રે મોબાઈલ/ચા-કોફી', 'ઊંઘની કમી'],
    },
    prevention: {
      en: ['Fixed sleep/wake time (7–8 hrs)', 'No caffeine 6–8 hours before bed', 'Morning sunlight & 20–30 min walking'],
      hi: ['रोज़ एक समय पर सोएं व जागें (7–8 घंटे)', 'सोने से पहले कैफीन न लें', 'सुबह धूप व टहलना'],
      gu: ['રોજ નિશ્ચિત સમયે ઊંઘ (7–8 કલાક)', 'સૂતા પહેલા મોબાઈલ અને ચા-કોફી ટાળો'],
    },
    homeCare: {
      en: ['Try 4-second inhale, 4-second hold, 6-second exhale for 2 minutes', 'Talk openly with trusted family or friends'],
      hi: ['4 सेकंड सांस लें, 4 रोकें, 6 सेकंड छोड़ें (2 मिनट)', 'विश्वसनीय व्यक्ति से बात करें'],
      gu: ['4 સેકન્ડ શ્વાસ લો, 4 રોકો, 6 સેકન્ડ છોડો', 'વિશ્વાસપાત્ર વ્યક્તિ સાથે વાત કરો'],
    },
    relatedMedicines: {
      en: ['Evidence-based therapy (CBT) is first-line', 'Prescription support only through a qualified doctor/psychiatrist — avoid self-medicating sleeping pills'],
      hi: ['काउंसलिंग/CBT प्रथम विकल्प है', 'नींद की गोलियां कभी बिना डॉक्टर की सलाह न लें'],
      gu: ['કાઉન્સેલિંગ/CBT પ્રથમ ઉપાય છે', 'ઊંઘની ગોળીઓ જાતે ક્યારેય ન લો'],
    },
    whenToSeeDoctor: {
      en: 'If worry lasts weeks, stops daily work, or you ever feel unsafe or hopeless, call Tele-MANAS free 24×7 helpline: 14416 (India) or emergency 112.',
      hi: 'तनाव रोज़मर्रा के काम रोक दे या निराशा अधिक हो तो भारत की मुफ्त 24×7 टेली-मानस हेल्पलाइन 14416 पर कॉल करें।',
      gu: 'ચિંતા વધુ રહે તો ભારતની મફત 24×7 ટેલી-માનસ હેલ્પલાઇન 14416 અથવા 112 પર કૉલ કરો.',
    },
    researchHighlights: [
      {
        title: 'Mental Health & Stress Management',
        source: 'WHO',
        year: 2024,
        url: 'https://www.who.int/news-room/fact-sheets/detail/mental-health-strengthening-our-response',
        takeaway: {
          en: 'Early support, structured sleep routines, and talk therapy strongly improve recovery.',
          hi: 'समय पर सहायता, नियमित नींद और बातचीत से मानसिक स्वास्थ्य में तेजी से सुधार होता है।',
          gu: 'સમયસર સહાય, નિયમિત ઊંઘ અને યોગ્ય વાતચીતથી માનસિક સ્વાસ્થ્ય સુધરે છે.',
        },
      },
    ],
  },
];
