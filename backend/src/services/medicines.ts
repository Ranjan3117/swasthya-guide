export interface MedicineEntry {
  id: string;
  genericName: string;
  brandNames: string[];
  drugClass: string;
  prescriptionRequired: boolean;
  commonUses: string[];
  mechanism: string;
  sideEffectsCommon: string[];
  sideEffectsSerious: string[];
  majorInteractions: string[];
  foodAndAlcohol: string;
  specialPrecautions: string;
  prePresentPost: {
    pre: string;
    present: string;
    post: string;
  };
  doctorQuestions: string[];
  keywords: string[];
}

export const MEDICINE_CATALOG: MedicineEntry[] = [
  {
    id: 'paracetamol',
    genericName: 'Paracetamol (Acetaminophen)',
    brandNames: ['Dolo 650', 'Crocin', 'Calpol', 'Pacimol', 'Tylenol', 'P-500'],
    drugClass: 'Analgesic & Antipyretic',
    prescriptionRequired: false,
    commonUses: ['Fever (including viral fever & dengue fever safely)', 'Mild-to-moderate headache', 'Toothache & body ache'],
    mechanism: 'Reduces pain signals and resets the brain’s temperature thermostat (hypothalamus) without heavy anti-inflammatory stomach irritation.',
    sideEffectsCommon: ['Generally well tolerated at recommended doses', 'Occasional mild nausea'],
    sideEffectsSerious: ['Liver toxicity if overdosed or combined with other paracetamol-containing cold syrups', 'Rare severe skin rash'],
    majorInteractions: ['Heavy daily alcohol', 'Combination flu/cold medicines that secretly contain paracetamol', 'Warfarin (long-term high doses)'],
    foodAndAlcohol: 'Can be taken with or without food. Strictly avoid heavy alcohol to protect the liver.',
    specialPrecautions: 'Double-check maximum daily total across ALL tablets/syrups. Use extra caution in liver disease or low body weight.',
    prePresentPost: {
      pre: 'Verify you are not taking another cold/pain combo pill containing paracetamol.',
      present: 'Track exact times taken; hydrate well during fever and seek care if fever exceeds 3 days.',
      post: 'Stop once fever/pain resolves; review ongoing pain causes with a doctor.',
    },
    doctorQuestions: ['What is the safe daily limit for my weight/age?', 'Do my other medicines already contain paracetamol?'],
    keywords: ['fever', 'bukhar', 'taav', 'headache', 'dolo', 'crocin', 'acetaminophen'],
  },
  {
    id: 'ibuprofen',
    genericName: 'Ibuprofen',
    brandNames: ['Brufen', 'Advil', 'Combiflam (with Paracetamol)', 'Ibugesic', 'Motrin'],
    drugClass: 'NSAID (Anti-inflammatory)',
    prescriptionRequired: false,
    commonUses: ['Muscle sprains & inflammation', 'Dental pain & swelling', 'Period cramps & joint pain'],
    mechanism: 'Blocks COX enzymes to reduce inflammation, swelling, and pain prostaglandins.',
    sideEffectsCommon: ['Acidity / stomach upset', 'Nausea or heartburn', 'Mild dizziness'],
    sideEffectsSerious: ['Stomach ulcer or bleeding', 'Kidney strain (especially when dehydrated)', 'Blood pressure rise'],
    majorInteractions: ['AVOID in suspected Dengue fever (bleeding risk!)', 'Aspirin/blood thinners', 'Steroids & other NSAIDs (diclofenac, aceclofenac)'],
    foodAndAlcohol: 'Take WITH food or milk to protect the stomach. Avoid alcohol.',
    specialPrecautions: 'Avoid in kidney disease, active ulcers, asthma triggered by NSAIDs, third-trimester pregnancy, or dengue fever.',
    prePresentPost: {
      pre: 'Confirm no dengue risk, stomach ulcer history, or kidney issues before taking.',
      present: 'Always take with food, drink water, and use the shortest possible duration.',
      post: 'Switch to doctor-advised topical/physical recovery if swelling persists past a few days.',
    },
    doctorQuestions: ['Is an NSAID safe for my kidneys and blood pressure?', 'Should I take stomach protection if needed longer?'],
    keywords: ['pain', 'swelling', 'tooth', 'combiflam', 'brufen', 'nsaid'],
  },
  {
    id: 'metformin',
    genericName: 'Metformin',
    brandNames: ['Glycomet', 'Glyciphage', 'Glucophage', 'Obimet', 'Cetapin'],
    drugClass: 'Biguanide Antidiabetic',
    prescriptionRequired: true,
    commonUses: ['Type 2 Diabetes (first-line)', 'Insulin resistance / PCOS (specialist-guided)'],
    mechanism: 'Reduces excess glucose released by the liver and improves insulin sensitivity in muscle cells without usually causing low blood sugar alone.',
    sideEffectsCommon: ['Mild stomach upset, gas, or loose stools (often improves after 1–2 weeks)', 'Metallic taste'],
    sideEffectsSerious: ['Vitamin B12 deficiency with long-term use', 'Very rare lactic acidosis (mostly severe kidney impairment)'],
    majorInteractions: ['Heavy alcohol', 'Iodinated CT contrast dyes (doctor advises temporary pause if needed)', 'Dehydration during acute illness'],
    foodAndAlcohol: 'Take WITH meals to reduce stomach upset. Limit alcohol.',
    specialPrecautions: 'Periodic kidney function (eGFR) and Vitamin B12 checks are recommended by physicians.',
    prePresentPost: {
      pre: 'Baseline HbA1c, kidney (creatinine/eGFR), and Vitamin B12 testing.',
      present: 'Pair consistently with low-refined-carb meals and 150 min/week walking.',
      post: 'Never stop abruptly even when sugars improve — review dose adjustments with your physician.',
    },
    doctorQuestions: ['Should I check Vitamin B12 yearly?', 'Would extended-release (SR) be gentler on my stomach?'],
    keywords: ['diabetes', 'sugar', 'glycomet', 'glucophage', 'hba1c'],
  },
  {
    id: 'pantoprazole',
    genericName: 'Pantoprazole',
    brandNames: ['Pan 40', 'Pantocid', 'Pantop', 'Protonix', 'Pan-D (with Domperidone)'],
    drugClass: 'Proton Pump Inhibitor (PPI)',
    prescriptionRequired: true,
    commonUses: ['Acidity & acid reflux (GERD)', 'Gastritis & stomach ulcers', 'Stomach protection alongside prescribed painkillers'],
    mechanism: 'Switches off stomach acid pumps for up to 24 hours so irritated lining can heal.',
    sideEffectsCommon: ['Headache', 'Mild diarrhea or gas'],
    sideEffectsSerious: ['Low magnesium, B12, or calcium absorption if taken unnecessarily for years', 'Rebound acidity if stopped suddenly after long use'],
    majorInteractions: ['Clopidogrel (check preferred PPI with cardiologist)', 'Certain HIV/antifungal/thyroid meds (spacing needed)'],
    foodAndAlcohol: 'Best taken on an EMPTY stomach 30–45 minutes before breakfast.',
    specialPrecautions: 'Long-term unsupervised daily PPI use is discouraged; investigate recurring acidity or alarm symptoms (weight loss, black stools, trouble swallowing).',
    prePresentPost: {
      pre: 'Review spicy/late-night meals, caffeine, and painkiller triggers first.',
      present: 'Take before breakfast consistently for the prescribed course.',
      post: 'Ask your doctor about stepping down slowly once symptoms resolve to avoid rebound acid.',
    },
    doctorQuestions: ['How long should I take this PPI?', 'Should I test for H. pylori or lifestyle triggers?'],
    keywords: ['gas', 'acidity', 'gerd', 'pan40', 'pantocid', 'stomach', 'ulcer'],
  },
  {
    id: 'amoxicillin-clavulanate',
    genericName: 'Amoxicillin + Clavulanic Acid',
    brandNames: ['Augmentin 625', 'Moxikind-CV', 'Clavam 625', 'Amoxyclav', 'Mox'],
    drugClass: 'Beta-Lactam Antibiotic',
    prescriptionRequired: true,
    commonUses: ['Bacterial dental abscesses/spreading infection', 'Bacterial sinus, ear, chest, or skin infections (NOT viral colds/flu!)'],
    mechanism: 'Kills bacteria by blocking cell-wall synthesis while clavulanate defeats bacterial resistance enzymes.',
    sideEffectsCommon: ['Loose stools / mild diarrhea', 'Nausea', 'Oral/vaginal thrush (yeast)'],
    sideEffectsSerious: ['Severe allergic reaction (hives, face/throat swelling — EMERGENCY!)', 'C. difficile severe diarrhea'],
    majorInteractions: ['Allergy to penicillin (CRITICAL)', 'Warfarin / blood thinners', 'Methotrexate'],
    foodAndAlcohol: 'Take at the START of a meal to reduce stomach upset.',
    specialPrecautions: 'NEVER self-prescribe antibiotics for viral coughs/colds. Always finish the exact doctor-prescribed course.',
    prePresentPost: {
      pre: 'Confirm NO history of penicillin allergy and confirm bacterial indication.',
      present: 'Complete full course on schedule; hydrate well and add probiotic curd/yogurt if tolerated.',
      post: 'Seek urgent care for rash, swelling, or persistent diarrhea even weeks after stopping.',
    },
    doctorQuestions: ['Is this definitely a bacterial infection?', 'How many days do I need to take it?'],
    keywords: ['antibiotic', 'infection', 'augmentin', 'amoxyclav', 'clavam', 'dental'],
  },
  {
    id: 'azithromycin',
    genericName: 'Azithromycin',
    brandNames: ['Azithral 500', 'Azee 500', 'Zithromax', 'Azimax'],
    drugClass: 'Macrolide Antibiotic',
    prescriptionRequired: true,
    commonUses: ['Specific bacterial respiratory, throat, and skin infections (physician-prescribed)'],
    mechanism: 'Stops bacteria from making proteins needed to multiply.',
    sideEffectsCommon: ['Stomach cramps', 'Nausea', 'Mild loose stools'],
    sideEffectsSerious: ['Heart rhythm prolongation (QT interval) in susceptible people', 'Rare liver injury or allergic reaction'],
    majorInteractions: ['Heart rhythm medications', 'Certain antipsychotics/antidepressants', 'Antacids (space 2 hours apart)'],
    foodAndAlcohol: 'Can generally be taken with or without food; food helps stomach comfort.',
    specialPrecautions: 'Overuse drives antibiotic resistance across India — only take when prescribed by a doctor.',
    prePresentPost: {
      pre: 'Mention any heart rhythm issues or other daily medicines.',
      present: 'Space away from aluminum/magnesium antacids and finish prescribed days.',
      post: 'Do not save leftover pills for future colds.',
    },
    doctorQuestions: ['Do I have any heart-rhythm drug interactions?', 'When should I expect fever to improve?'],
    keywords: ['azee', 'azithral', 'throat', 'antibiotic'],
  },
  {
    id: 'amlodipine',
    genericName: 'Amlodipine',
    brandNames: ['Amlong', 'Stamlo', 'Norvasc', 'Amlokind', 'Amlopres'],
    drugClass: 'Calcium Channel Blocker (BP)',
    prescriptionRequired: true,
    commonUses: ['High Blood Pressure (Hypertension)', 'Chest pain (Angina) prevention'],
    mechanism: 'Relaxes blood vessel smooth muscles so blood flows more easily and pressure drops smoothly over 24 hours.',
    sideEffectsCommon: ['Mild ankle/foot swelling', 'Flushing', 'Mild headache initially'],
    sideEffectsSerious: ['Severe dizziness or fainting', 'Rare worsening chest pain when starting'],
    majorInteractions: ['Excess grapefruit juice', 'High-dose simvastatin', 'Other BP-lowering agents (monitor BP)'],
    foodAndAlcohol: 'With or without food at the same time daily. Limit alcohol & salt.',
    specialPrecautions: 'NEVER stop suddenly without medical guidance — rebound high BP raises stroke/heart risk.',
    prePresentPost: {
      pre: 'Establish 7-day home morning/evening BP log before reviewing dose.',
      present: 'Take at the same time daily and report ankle swelling to your doctor.',
      post: 'Long-term maintenance paired with low salt (<5g/day) and regular walking.',
    },
    doctorQuestions: ['Should I switch or add an ARB if I get ankle swelling?', 'What is my target home BP?'],
    keywords: ['bp', 'blood pressure', 'hypertension', 'amlong', 'stamlo'],
  },
  {
    id: 'telmisartan',
    genericName: 'Telmisartan',
    brandNames: ['Telma 40', 'Telvas', 'Telsartan', 'Micardis', 'Telmikind'],
    drugClass: 'ARB (Angiotensin II Receptor Blocker)',
    prescriptionRequired: true,
    commonUses: ['High Blood Pressure', 'Kidney protection in diabetes', 'Heart risk reduction'],
    mechanism: 'Blocks blood-vessel tightening signals (angiotensin II), gently lowering BP and protecting kidneys.',
    sideEffectsCommon: ['Mild dizziness when standing quickly', 'Low incidence of dry cough'],
    sideEffectsSerious: ['High potassium (hyperkalemia)', 'Kidney function shifts', 'STRICTLY AVOID in pregnancy'],
    majorInteractions: ['NSAIDs like ibuprofen/diclofenac (reduces BP effect & strains kidneys)', 'Potassium supplements/salt substitutes', 'ACE inhibitors'],
    foodAndAlcohol: 'Consistent timing daily with or without food.',
    specialPrecautions: 'Contraindicated in pregnancy. Doctors typically monitor creatinine & potassium after starting.',
    prePresentPost: {
      pre: 'Baseline kidney/potassium labs and confirm not pregnant or planning pregnancy.',
      present: 'Monitor BP weekly and avoid regular NSAID painkillers.',
      post: 'Keep follow-up labs every 6–12 months.',
    },
    doctorQuestions: ['How often should I check creatinine and potassium?', 'Is a morning or bedtime dose better for me?'],
    keywords: ['telma', 'bp', 'blood pressure', 'kidney', 'hypertension'],
  },
  {
    id: 'cetirizine',
    genericName: 'Cetirizine / Levocetirizine',
    brandNames: ['Cetzine', 'Zyrtec', 'Alerid', 'Okacet', 'Montair LC (with Montelukast)', 'Xyzal'],
    drugClass: '2nd-Generation Antihistamine',
    prescriptionRequired: false,
    commonUses: ['Allergic rhinitis (sneezing, runny nose)', 'Itchy watery eyes', 'Hives & skin itching'],
    mechanism: 'Blocks histamine H1 receptors to calm allergy sneezing, itching, and redness.',
    sideEffectsCommon: ['Mild drowsiness (more than fexofenadine in some people)', 'Dry mouth'],
    sideEffectsSerious: ['Very rare severe allergy or urinary retention'],
    majorInteractions: ['Alcohol & sedatives (increases sleepiness)', 'Adjust dose in kidney disease'],
    foodAndAlcohol: 'Often best taken in the evening if it makes you sleepy.',
    specialPrecautions: 'Check drowsiness before driving or operating machinery.',
    prePresentPost: {
      pre: 'Identify dust, pollen, food, or pet triggers to reduce need.',
      present: 'Avoid doubling doses if itching persists — consult a doctor.',
      post: 'Step back once allergen exposure passes.',
    },
    doctorQuestions: ['Would a non-drowsy option like fexofenadine suit me better?', 'Is a steroid nasal spray more effective?'],
    keywords: ['allergy', 'sneezing', 'itching', 'cold', 'cetzine', 'montair'],
  },
  {
    id: 'fexofenadine',
    genericName: 'Fexofenadine',
    brandNames: ['Allegra 120', 'Allegra 180', 'Fexova', 'Altiva'],
    drugClass: 'Non-Drowsy Antihistamine',
    prescriptionRequired: false,
    commonUses: ['Daytime allergies', 'Sneezing, runny nose', 'Chronic hives (urticaria)'],
    mechanism: 'Selectively blocks peripheral histamine without heavily crossing into the brain, keeping you alert.',
    sideEffectsCommon: ['Mild headache or fatigue (rare)'],
    sideEffectsSerious: ['Very rare allergic reaction'],
    majorInteractions: ['Fruit juices (orange/apple/grapefruit reduce absorption!)', 'Antacids with aluminum/magnesium'],
    foodAndAlcohol: 'Take with plain WATER (avoid fruit juice within 2 hours).',
    specialPrecautions: 'Good daytime alternative if cetirizine causes sleepiness.',
    prePresentPost: {
      pre: 'Note exact allergy triggers and timing.',
      present: 'Take with plain water, away from antacids.',
      post: 'Review chronic hives (>6 weeks) with a dermatologist/allergist.',
    },
    doctorQuestions: ['Is 120 mg or 180 mg right for my symptoms?', 'Can I pair this with saline nasal rinses?'],
    keywords: ['allegra', 'allergy', 'hives', 'non drowsy'],
  },
  {
    id: 'atorvastatin',
    genericName: 'Atorvastatin',
    brandNames: ['Atorva', 'Lipitor', 'Storvas', 'Tonact', 'Rosuvas (Rosuvastatin class)'],
    drugClass: 'Statin (Cholesterol & Heart Protection)',
    prescriptionRequired: true,
    commonUses: ['High LDL cholesterol', 'Heart attack & stroke prevention', 'Cardiovascular protection in diabetes'],
    mechanism: 'Lowers liver cholesterol production, stabilizes artery plaque, and cuts long-term cardiac events.',
    sideEffectsCommon: ['Mild muscle aches', 'Mild digestive upset'],
    sideEffectsSerious: ['Rare severe muscle breakdown (dark urine + severe pain — seek urgent care)', 'Mild liver enzyme elevation'],
    majorInteractions: ['Excess grapefruit juice', 'Certain antibiotics/antifungals', 'Cyclosporine'],
    foodAndAlcohol: 'Any time of day consistently; heart-healthy diet multiplies benefit.',
    specialPrecautions: 'Avoid in pregnancy. Never stop after a normal lipid report without your doctor — LDL rises back when stopped.',
    prePresentPost: {
      pre: 'Baseline fasting lipid profile & liver enzymes (SGOT/SGPT).',
      present: 'Pair with fiber, omega-rich foods, and daily walking.',
      post: 'Recheck lipid panel in 8–12 weeks with your cardiologist/physician.',
    },
    doctorQuestions: ['What is my target LDL cholesterol?', 'Should I report muscle soreness?'],
    keywords: ['cholesterol', 'heart', 'atorva', 'lipitor', 'rosuvas', 'statin'],
  },
  {
    id: 'levothyroxine',
    genericName: 'Levothyroxine',
    brandNames: ['Thyronorm', 'Eltroxin', 'Synthroid', 'Euthyrox'],
    drugClass: 'Thyroid Hormone Replacement',
    prescriptionRequired: true,
    commonUses: ['Hypothyroidism (underactive thyroid)'],
    mechanism: 'Replaces natural T4 thyroid hormone to restore energy, metabolism, heart rate, and mood.',
    sideEffectsCommon: ['Normal at right dose; too high causes palpitations, sweating, tremor, or weight loss'],
    sideEffectsSerious: ['Heart strain if heavily overdosed'],
    majorInteractions: ['Calcium, iron, multivitamins, antacids, coffee, and soy (space 4 hours apart!)'],
    foodAndAlcohol: 'Take FIRST THING in the morning on an EMPTY stomach with plain water, 30–60 minutes before tea/coffee/breakfast.',
    specialPrecautions: 'Stick to the same brand whenever possible for consistent absorption. Check TSH regularly.',
    prePresentPost: {
      pre: 'Confirm TSH/Free T4 labs before starting.',
      present: 'Take strictly before breakfast, spaced away from calcium/iron.',
      post: 'Retest TSH 6–8 weeks after any dose change.',
    },
    doctorQuestions: ['When is my next TSH blood test?', 'Is my calcium/iron timed far enough apart?'],
    keywords: ['thyroid', 'thyronorm', 'eltroxin', 'tsh', 'hypothyroid'],
  },
  {
    id: 'ors',
    genericName: 'WHO Oral Rehydration Salts (ORS)',
    brandNames: ['Electral', 'Enerzal (check WHO ratio)', 'Pedialyte', 'Prolyte ORS', 'WHO ORS'],
    drugClass: 'Electrolyte Rehydration',
    prescriptionRequired: false,
    commonUses: ['Diarrhea / loose motions', 'Heat exhaustion & sweating', 'Mild dehydration & dengue fluid care'],
    mechanism: 'Uses exact sodium-glucose ratio to rapidly absorb water directly across the gut wall.',
    sideEffectsCommon: ['Safe when mixed accurately'],
    sideEffectsSerious: ['Mixing too concentrated (too little water) can worsen dehydration or salt levels'],
    majorInteractions: ['Use caution in severe kidney/heart failure — follow medical fluid limits'],
    foodAndAlcohol: 'Mix 1 standard packet strictly in the EXACT volume printed on the packet using clean drinking water. Finish within 24 hours.',
    specialPrecautions: 'Seek urgent care for persistent vomiting, blood in stool, inability to drink, sunken eyes, or no urination for 8+ hours.',
    prePresentPost: {
      pre: 'Keep 2–3 WHO ORS packets at home during summer and monsoon.',
      present: 'Sip slowly in small spoonfuls every few minutes rather than gulping.',
      post: 'Resume light balanced foods (khichdi, banana, curd) as appetite returns.',
    },
    doctorQuestions: ['When should dehydration be treated with IV fluids?'],
    keywords: ['dehydration', 'electral', 'diarrhea', 'loose motion', 'heat', 'dengue'],
  },
  {
    id: 'carboxymethylcellulose',
    genericName: 'Carboxymethylcellulose Eye Drops (Artificial Tears)',
    brandNames: ['Refresh Tears', 'Systane', 'Tear Drops', 'Lubrex', 'Tears Naturale'],
    drugClass: 'Ophthalmic Lubricant',
    prescriptionRequired: false,
    commonUses: ['Dry eyes', 'Digital eye strain', 'Mild irritation from dust/AC'],
    mechanism: 'Stabilizes the natural tear film and cushions the cornea for smooth blinking.',
    sideEffectsCommon: ['Brief mild blur for a few seconds after instilling'],
    sideEffectsSerious: ['Contamination if tip touches eyelashes or shared between people'],
    majorInteractions: ['Space 5–10 minutes apart from any prescription eye drops'],
    foodAndAlcohol: 'External eye use only. Wash hands first.',
    specialPrecautions: 'Prefer preservative-free drops if used >4 times/day. Discard opened bottle after 30 days (or follow label).',
    prePresentPost: {
      pre: 'Pair with the 20-20-20 screen break rule.',
      present: 'Do NOT touch the dropper tip to the eye or share bottles.',
      post: 'See an ophthalmologist if redness, pain, or blurred vision persists.',
    },
    doctorQuestions: ['Should I switch to preservative-free single-use vials?'],
    keywords: ['eye', 'dry eye', 'refresh tears', 'lubrex', 'drops', 'strain'],
  },
  {
    id: 'clotrimazole',
    genericName: 'Clotrimazole / Terbinafine (Plain Antifungal)',
    brandNames: ['Candid Cream', 'Canesten', 'SurfAZ', 'Terbicip', 'Luliconazole (Lulifin)'],
    drugClass: 'Topical Antifungal',
    prescriptionRequired: false,
    commonUses: ['Ringworm (tinea)', 'Athlete’s foot', 'Jock itch & superficial fungal rashes'],
    mechanism: 'Breaks down fungal cell membranes so the rash stops spreading and clears.',
    sideEffectsCommon: ['Mild temporary skin warmth or tingling'],
    sideEffectsSerious: ['Rare contact allergy/worsening rash'],
    majorInteractions: ['AVOID mixed steroid combination creams (e.g. clobetasol/betamethasone + antifungal) unless prescribed by a dermatologist!'],
    foodAndAlcohol: 'External skin use only; keep area dry and clean.',
    specialPrecautions: 'Continue applying 1–2 weeks AFTER the rash looks gone to prevent relapse.',
    prePresentPost: {
      pre: 'Wash and thoroughly dry skin folds before applying.',
      present: 'Apply thin layer slightly beyond the ring border; wear loose cotton clothes.',
      post: 'Wash towels/bedsheets in hot water and avoid sharing items.',
    },
    doctorQuestions: ['Do I need an oral antifungal if the rash is widespread or on scalp/nails?'],
    keywords: ['fungal', 'ringworm', 'daad', 'candid', 'canesten', 'skin', 'itching'],
  },
  {
    id: 'aspirin',
    genericName: 'Aspirin (Low-Dose Cardioprotective)',
    brandNames: ['Ecosprin 75', 'Ecosprin 150', 'Disprin', 'Aspirin'],
    drugClass: 'Antiplatelet / NSAID',
    prescriptionRequired: true,
    commonUses: ['Heart attack/stroke secondary prevention (strictly doctor-prescribed low dose)'],
    mechanism: 'Prevents platelets from clumping to reduce artery clot risk.',
    sideEffectsCommon: ['Stomach acidity or heartburn'],
    sideEffectsSerious: ['Stomach bleeding', 'Severe bleeding risk in dengue fever or injury', 'Reye syndrome in children/teens with viral fever'],
    majorInteractions: ['Other blood thinners', 'Ibuprofen/diclofenac', 'Alcohol', 'Dengue fever'],
    foodAndAlcohol: 'Low-dose enteric-coated tablets are usually taken after food as advised by a cardiologist.',
    specialPrecautions: 'NEVER give aspirin to children/teens with fever, and NEVER take in suspected dengue!',
    prePresentPost: {
      pre: 'Start daily low-dose aspirin ONLY if a cardiologist/doctor prescribes it.',
      present: 'Report black/tarry stools, unusual bruising, or stomach pain immediately.',
      post: 'Never stop cardiac aspirin suddenly before dental/minor surgery without doctor clearance.',
    },
    doctorQuestions: ['Do I need stomach protection alongside aspirin?'],
    keywords: ['ecosprin', 'disprin', 'heart', 'blood thinner', 'clot'],
  },
  {
    id: 'vitamin-b12-bcomplex',
    genericName: 'Vitamin B-Complex / Methylcobalamin (B12)',
    brandNames: ['Becosules', 'Neurobion Forte', 'Methycobal', 'Nurokind'],
    drugClass: 'Water-Soluble Vitamin Supplement',
    prescriptionRequired: false,
    commonUses: ['Vitamin B12 deficiency (common in vegetarian diets or long-term metformin/PPI use)', 'Tingling/numbness support', 'Fatigue from proven deficiency'],
    mechanism: 'Supports nerve insulation (myelin), red blood cell formation, and cellular energy metabolism.',
    sideEffectsCommon: ['Bright yellow urine (harmless Vitamin B2 effect)', 'Very safe overall'],
    sideEffectsSerious: ['Avoid mega-dose Vitamin B6 long-term without supervision (nerve tingling)'],
    majorInteractions: ['Metformin & PPIs reduce natural dietary B12 absorption'],
    foodAndAlcohol: 'Can be taken after breakfast/lunch with water.',
    specialPrecautions: 'Lab-confirm deficiency (Serum B12) for best dosing instead of guessing.',
    prePresentPost: {
      pre: 'Check Serum B12 if feeling tired, vegetarian, or taking metformin/PPI long term.',
      present: 'Take prescribed duration consistently.',
      post: 'Maintain dairy/fortified foods or periodic maintenance as advised.',
    },
    doctorQuestions: ['Should I recheck Serum B12 after 3 months?'],
    keywords: ['vitamin', 'b12', 'becosules', 'neurobion', 'weakness', 'fatigue', 'nerve'],
  },
  {
    id: 'calcium-vitd3',
    genericName: 'Calcium + Vitamin D3',
    brandNames: ['Shelcal 500', 'Cipcal 500', 'Gemcal', 'Calcirol (Vit D3)'],
    drugClass: 'Bone & Mineral Supplement',
    prescriptionRequired: false,
    commonUses: ['Vitamin D deficiency', 'Bone density & osteoporosis support', 'Pregnancy/older-adult nutritional support (guided)'],
    mechanism: 'Vitamin D3 helps the gut absorb calcium into bones and supports immune/muscle health.',
    sideEffectsCommon: ['Mild constipation or bloating'],
    sideEffectsSerious: ['Kidney stones or high blood calcium if excessively overdosed'],
    majorInteractions: ['Space 4 hours apart from thyroid (levothyroxine) & iron tablets'],
    foodAndAlcohol: 'Calcium carbonate absorbs best WITH a meal.',
    specialPrecautions: 'Avoid mega-dose weekly Vitamin D3 indefinitely without lab checks.',
    prePresentPost: {
      pre: 'Get safe morning sunlight and check 25-OH Vitamin D if deficient.',
      present: 'Take with a meal and drink adequate water.',
      post: 'Pair with weight-bearing exercise (walking/strength) for stronger bones.',
    },
    doctorQuestions: ['Do I need a weekly Vit D3 booster or daily maintenance?'],
    keywords: ['calcium', 'vitamin d', 'bone', 'shelcal', 'cipcal', 'calcirol', 'joint'],
  },
  {
    id: 'azelastine-fluticasone',
    genericName: 'Chlorhexidine / Oral Antiseptic Rinse',
    brandNames: ['Hexidine', 'Periogard', 'Listerine (daily cosmetic rinse)'],
    drugClass: 'Dental Antiseptic Mouthwash',
    prescriptionRequired: false,
    commonUses: ['Short-term gum swelling (gingivitis)', 'Post-dental extraction care (dentist-guided)'],
    mechanism: 'Reduces oral bacteria & plaque biofilm along the gumline.',
    sideEffectsCommon: ['Temporary tooth staining or altered taste if chlorhexidine is used >2 weeks'],
    sideEffectsSerious: ['Do NOT swallow'],
    majorInteractions: ['Wait ~30 minutes after brushing with SLS fluoride toothpaste before chlorhexidine rinse'],
    foodAndAlcohol: 'Swish and spit; avoid eating/drinking for 30 min after.',
    specialPrecautions: 'Not a replacement for twice-daily brushing and flossing.',
    prePresentPost: {
      pre: 'Use soft toothbrush and warm salt-water first for mild irritation.',
      present: 'Follow dentist’s exact duration (typically 7–14 days for chlorhexidine).',
      post: 'Schedule scaling if gums keep bleeding.',
    },
    doctorQuestions: ['Should I dilute it and for how many days?'],
    keywords: ['mouthwash', 'hexidine', 'gums', 'bleeding gums', 'dental'],
  },
];

function normalize(input: string): string {
  return input.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
}

function compact(input: string): string {
  return input.toLowerCase().replace(/[^a-z0-9]+/g, '');
}

function levenshtein(a: string, b: string): number {
  const m = a.length;
  const n = b.length;
  if (m === 0) return n;
  if (n === 0) return m;
  const dp: number[] = Array.from({ length: n + 1 }, (_, i) => i);
  for (let i = 1; i <= m; i++) {
    let prev = dp[0];
    dp[0] = i;
    for (let j = 1; j <= n; j++) {
      const temp = dp[j];
      const cost = a[i - 1] === b[j - 1] ? 0 : 1;
      dp[j] = Math.min(dp[j] + 1, dp[j - 1] + 1, prev + cost);
      prev = temp;
    }
  }
  return dp[n];
}

function similarity(aRaw: string, bRaw: string): number {
  const a = compact(aRaw);
  const b = compact(bRaw);
  if (!a || !b) return 0;
  if (a === b) return 1;
  if (b.includes(a) || a.includes(b)) {
    const ratio = Math.min(a.length, b.length) / Math.max(a.length, b.length);
    return Math.max(0.78, ratio);
  }
  const dist = levenshtein(a, b);
  return Math.max(0, 1 - dist / Math.max(a.length, b.length));
}

export interface FuzzyMedicineResult {
  query: string;
  autoCorrectedTo: string | null;
  didYouMean: string[];
  matches: (MedicineEntry & { score: number; matchedTerm: string })[];
  similarAlternatives: MedicineEntry[];
}

export function searchMedicinesFuzzy(rawQuery: string): FuzzyMedicineResult {
  const qNorm = normalize(rawQuery);
  const qCompact = compact(rawQuery);
  if (!qCompact) {
    return { query: rawQuery, autoCorrectedTo: null, didYouMean: [], matches: [], similarAlternatives: [] };
  }

  const scored = MEDICINE_CATALOG.map((med) => {
    const terms = [med.genericName, ...med.brandNames, ...med.keywords, med.drugClass];
    let bestScore = 0;
    let matchedTerm = med.genericName;

    for (const term of terms) {
      const s = similarity(qNorm, term);
      if (s > bestScore) {
        bestScore = s;
        matchedTerm = term;
      }
      // Also compare against first word of brand name (e.g., "dolo" vs "Dolo 650")
      const firstToken = term.split(/[\s(]+/)[0];
      if (firstToken && firstToken.length >= 3) {
        const sTok = similarity(qNorm, firstToken);
        if (sTok > bestScore) {
          bestScore = sTok;
          matchedTerm = term;
        }
      }
    }

    return { med, score: Number(bestScore.toFixed(3)), matchedTerm };
  })
    .filter((item) => item.score >= 0.44)
    .sort((a, b) => b.score - a.score);

  const top = scored[0];
  let autoCorrectedTo: string | null = null;
  if (top) {
    const topBrandMatch = compact(top.matchedTerm);
    const exactMatch = topBrandMatch === qCompact || topBrandMatch.includes(qCompact);
    if (!exactMatch && top.score >= 0.56) {
      autoCorrectedTo = top.matchedTerm.replace(/\s*\(.*/, '').trim();
    }
  }

  const matches = scored.slice(0, 6).map((s) => ({
    ...s.med,
    score: s.score,
    matchedTerm: s.matchedTerm,
  }));

  const matchedIds = new Set(matches.map((m) => m.id));
  const topClassPrefix = matches[0]?.drugClass.toLowerCase().split(/[\s(]+/)[0] ?? '';
  const similarAlternatives = topClassPrefix
    ? MEDICINE_CATALOG.filter(
        (m) => !matchedIds.has(m.id) && m.drugClass.toLowerCase().includes(topClassPrefix),
      ).slice(0, 3)
    : [];

  const didYouMean = scored
    .slice(0, 3)
    .map((s) => s.matchedTerm.replace(/\s*\(.*/, '').trim())
    .filter((v, idx, arr) => arr.indexOf(v) === idx && compact(v) !== qCompact);

  return {
    query: rawQuery,
    autoCorrectedTo,
    didYouMean,
    matches,
    similarAlternatives,
  };
}
