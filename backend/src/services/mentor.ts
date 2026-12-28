import type { DietMealSlot, DietPlanRecord, HabitProfileRecord } from '../db/types.js';

export interface RiskItem {
  id: string;
  title: string;
  score: number; // 0..100
  level: 'low' | 'moderate' | 'elevated';
  drivers: string[];
  precautions: string[];
}

export function computeHabitRisks(h: HabitProfileRecord): {
  overallWellnessScore: number;
  risks: RiskItem[];
  topPrecautions: string[];
} {
  const clamp = (n: number) => Math.max(5, Math.min(95, Math.round(n)));

  // Diabetes risk
  let dm = 14;
  const dmDrivers: string[] = [];
  if (h.sugarIntake === 'high') { dm += 28; dmDrivers.push('High sugar / refined carbs'); }
  else if (h.sugarIntake === 'moderate') { dm += 12; dmDrivers.push('Moderate sugar intake'); }
  if (h.exerciseMinutesPerWeek < 60) { dm += 22; dmDrivers.push('Low weekly physical activity (<60 min)'); }
  else if (h.exerciseMinutesPerWeek < 150) { dm += 10; dmDrivers.push('Activity below 150 min/week'); }
  if (h.sleepHours < 6) { dm += 12; dmDrivers.push('Short sleep (<6 hrs)'); }
  if (h.stressLevel === 'high') { dm += 8; dmDrivers.push('High chronic stress'); }

  // Hypertension & Heart risk
  let cvd = 12;
  const cvdDrivers: string[] = [];
  if (h.saltIntake === 'high') { cvd += 24; cvdDrivers.push('High salt / packaged food intake'); }
  else if (h.saltIntake === 'moderate') { cvd += 10; }
  if (h.smoking) { cvd += 30; cvdDrivers.push('Smoking / tobacco exposure'); }
  if (h.alcohol === 'frequent') { cvd += 16; cvdDrivers.push('Frequent alcohol intake'); }
  if (h.exerciseMinutesPerWeek < 90) { cvd += 14; cvdDrivers.push('Sedentary routine'); }
  if (h.stressLevel === 'high') { cvd += 12; cvdDrivers.push('High stress level'); }
  if (h.sleepHours < 6) { cvd += 8; }

  // Dental risk
  let dent = 10;
  const dentDrivers: string[] = [];
  if (h.brushingPerDay < 2) { dent += 32; dentDrivers.push('Brushing fewer than twice daily'); }
  if (h.sugarIntake === 'high') { dent += 24; dentDrivers.push('Frequent sugar exposure'); }
  else if (h.sugarIntake === 'moderate') { dent += 10; }
  if (h.smoking) { dent += 20; dentDrivers.push('Tobacco harms gums & enamel'); }
  if (h.waterGlassesPerDay < 5) { dent += 8; dentDrivers.push('Dry mouth / low water intake'); }

  // Digital Eye Strain risk
  let eye = 10;
  const eyeDrivers: string[] = [];
  if (h.screenHoursPerDay >= 8) { eye += 44; eyeDrivers.push('Heavy screen time (8+ hrs/day)'); }
  else if (h.screenHoursPerDay >= 5) { eye += 24; eyeDrivers.push('Elevated screen time (5–7 hrs/day)'); }
  if (h.sleepHours < 6) { eye += 12; eyeDrivers.push('Poor eye recovery sleep'); }
  if (h.waterGlassesPerDay < 6) { eye += 10; eyeDrivers.push('Low hydration aggravates dry eye'); }

  // Stress / Sleep / Burnout risk
  let mind = 10;
  const mindDrivers: string[] = [];
  if (h.stressLevel === 'high') { mind += 36; mindDrivers.push('High daily stress'); }
  else if (h.stressLevel === 'moderate') { mind += 16; mindDrivers.push('Moderate stress'); }
  if (h.sleepHours < 6) { mind += 28; mindDrivers.push('Sleep deficit (<6 hrs)'); }
  else if (h.sleepHours < 7) { mind += 12; }
  if (h.screenHoursPerDay >= 8) { mind += 10; mindDrivers.push('Excess late/heavy screen exposure'); }
  if (h.exerciseMinutesPerWeek < 60) { mind += 10; mindDrivers.push('Minimal mood-boosting exercise'); }

  // Dehydration / Heat Stress
  let hyd = 8;
  const hydDrivers: string[] = [];
  if (h.waterGlassesPerDay < 5) { hyd += 38; hydDrivers.push('Low water intake (<5 glasses/day)'); }
  else if (h.waterGlassesPerDay < 7) { hyd += 16; hydDrivers.push('Suboptimal hydration'); }
  if (h.sunExposure === 'high') { hyd += 24; hydDrivers.push('High afternoon sun exposure'); }
  if (h.alcohol === 'frequent') { hyd += 12; hydDrivers.push('Alcohol increases dehydration'); }

  const makeLevel = (s: number): 'low' | 'moderate' | 'elevated' =>
    s >= 60 ? 'elevated' : s >= 35 ? 'moderate' : 'low';

  const risks: RiskItem[] = [
    {
      id: 'diabetes',
      title: 'Type 2 Diabetes Risk',
      score: clamp(dm),
      level: makeLevel(clamp(dm)),
      drivers: dmDrivers.length ? dmDrivers : ['Healthy metabolic habits maintained'],
      precautions: [
        'Aim for 150 min/week brisk walking (15 min after meals helps glucose spikes).',
        'Replace sugary drinks & maida with whole grains, dal, sprouts, and vegetables.',
        'Schedule an annual HbA1c / fasting sugar test if age 30+ or family history exists.',
      ],
    },
    {
      id: 'heart_bp',
      title: 'Heart & Blood Pressure Risk',
      score: clamp(cvd),
      level: makeLevel(clamp(cvd)),
      drivers: cvdDrivers.length ? cvdDrivers : ['Strong cardiovascular lifestyle habits'],
      precautions: [
        'Keep total daily salt below 5g (about 1 level teaspoon); limit pickles/chips/instant noodles.',
        'Check home BP periodically and avoid tobacco completely.',
        'Include daily stress relief (paced breathing, walking) and 7–8 hrs sleep.',
      ],
    },
    {
      id: 'dental',
      title: 'Dental Cavity & Gum Risk',
      score: clamp(dent),
      level: makeLevel(clamp(dent)),
      drivers: dentDrivers.length ? dentDrivers : ['Great oral hygiene routine'],
      precautions: [
        'Brush twice daily for 2 minutes with fluoride toothpaste and rinse after sweets.',
        'Floss once daily and schedule a dental cleaning every 6 months.',
        'Avoid chewing tobacco and limit sticky sweets between meals.',
      ],
    },
    {
      id: 'eye_strain',
      title: 'Digital Eye Strain & Dry Eye',
      score: clamp(eye),
      level: makeLevel(clamp(eye)),
      drivers: eyeDrivers.length ? eyeDrivers : ['Balanced screen habits'],
      precautions: [
        'Use the 20-20-20 rule: every 20 min, look 20 ft away for 20 sec.',
        'Blink consciously and avoid harsh glare or direct AC airflow onto your eyes.',
        'Keep screens slightly below eye level and dim screens 1 hr before bed.',
      ],
    },
    {
      id: 'stress_sleep',
      title: 'Stress & Sleep Burnout Risk',
      score: clamp(mind),
      level: makeLevel(clamp(mind)),
      drivers: mindDrivers.length ? mindDrivers : ['Well-regulated sleep & recovery'],
      precautions: [
        'Keep fixed sleep & wake times (7–8 hrs) and cut caffeine 6–8 hrs before sleep.',
        'Practice 2 minutes of 4-4-6 slow breathing when overwhelmed.',
        'Free 24×7 support in India: Tele-MANAS 14416.',
      ],
    },
    {
      id: 'dehydration',
      title: 'Dehydration & Heat Stress',
      score: clamp(hyd),
      level: makeLevel(clamp(hyd)),
      drivers: hydDrivers.length ? hydDrivers : ['Good hydration balance'],
      precautions: [
        'Target 8–10 glasses of water/day (more in summer or heavy sweating).',
        'Carry WHO ORS or lemon-salt water during outdoor heat.',
        'Limit direct peak sun exposure between 12 PM and 4 PM.',
      ],
    },
  ].sort((a, b) => b.score - a.score);

  const avgRisk = risks.reduce((acc, r) => acc + r.score, 0) / risks.length;
  const overallWellnessScore = Math.max(15, Math.min(98, Math.round(100 - avgRisk * 0.88)));
  const topPrecautions = risks.slice(0, 3).map((r) => r.precautions[0]);

  return { overallWellnessScore, risks, topPrecautions };
}

export interface DietInput {
  title?: string;
  goal: DietPlanRecord['goal'];
  preference: DietPlanRecord['preference'];
  age: number;
  sex: DietPlanRecord['sex'];
  weightKg: number;
  heightCm: number;
  activityLevel: DietPlanRecord['activityLevel'];
  conditions: string[];
  allergies: string;
}

export function buildCustomizedDietPlan(input: DietInput): Omit<DietPlanRecord, 'id' | 'userId' | 'createdAt' | 'updatedAt'> {
  const hM = Math.max(1.2, input.heightCm / 100);
  const bmi = Number((input.weightKg / (hM * hM)).toFixed(1));

  // Mifflin-St Jeor estimate
  const sexOffset = input.sex === 'male' ? 5 : input.sex === 'female' ? -161 : -78;
  const bmr = 10 * input.weightKg + 6.25 * input.heightCm - 5 * input.age + sexOffset;
  const mult =
    input.activityLevel === 'active'
      ? 1.72
      : input.activityLevel === 'moderate'
        ? 1.55
        : input.activityLevel === 'light'
          ? 1.375
          : 1.2;

  let calories = bmr * mult;
  if (input.goal === 'weight_loss') calories -= 400;
  else if (input.goal === 'weight_gain') calories += 350;
  else if (input.goal === 'recovery') calories += 150;
  const dailyCalories = Math.max(1200, Math.min(3400, Math.round(calories / 50) * 50));

  const condLower = input.conditions.map((c) => c.toLowerCase()).join(' ');
  const isDiabetes = input.goal === 'blood_sugar' || condLower.includes('diabet') || condLower.includes('sugar');
  const isHeartBp = input.goal === 'heart_bp' || condLower.includes('bp') || condLower.includes('hyperten') || condLower.includes('heart');

  const proteinRatio = input.goal === 'weight_loss' || input.goal === 'recovery' ? 0.25 : 0.22;
  const fatRatio = isHeartBp ? 0.24 : 0.27;
  const carbRatio = 1 - proteinRatio - fatRatio;

  const proteinG = Math.round((dailyCalories * proteinRatio) / 4);
  const fatsG = Math.round((dailyCalories * fatRatio) / 9);
  const carbsG = Math.round((dailyCalories * carbRatio) / 4);
  const fiberG = isDiabetes ? 35 : 30;
  const waterLiters = Number(Math.max(2.0, Math.min(4.0, input.weightKg * 0.035)).toFixed(1));

  const isJain = input.preference === 'jain';
  const isVegan = input.preference === 'vegan';
  const hasEgg = input.preference === 'eggitarian' || input.preference === 'non_veg';
  const isNonVeg = input.preference === 'non_veg';

  const breakfast = isJain
    ? 'Moong dal chilla (2) with mint coriander chutney & soaked almonds (no onion/garlic)'
    : hasEgg
      ? '2 boiled/poached eggs + 1 multigrain toast or vegetable oats upma'
      : isVegan
        ? 'Ragi/oats porridge with chia seeds, walnuts & almond milk (or besan chilla)'
        : 'Vegetable oats/daliya poha or 2 moong dal chillas + low-fat curd';

  const lunchProtein = isNonVeg
    ? 'Grilled fish/chicken (100g) or thick dal'
    : isVegan
      ? 'Rajma / chana / tofu curry'
      : isJain
        ? 'Yellow moong dal + paneer bhurji (no onion/garlic)'
        : 'Thick dal / paneer bhurji / sprouts';

  const dinner = isJain
    ? 'Lauki/turi sabzi + moong khichdi (light, low ghee) + cucumber salad'
    : isNonVeg
      ? 'Grilled chicken/fish or dal + 1–2 multigrain rotis + sautéed greens'
      : isVegan
        ? 'Tofu & mixed vegetable stir-fry + 1–2 jowar/bajra rotis'
        : '1–2 jowar/whole-wheat rotis + seasonal sabzi + light dal soup';

  const midSnack = isDiabetes
    ? 'Roasted chana (1 handful) or guava/apple slices with 4 almonds'
    : 'Seasonal whole fruit (apple, papaya, orange) + 5 soaked almonds/walnuts';

  const eveningSnack = isHeartBp
    ? 'Unsalted roasted makhana + green tea (no added salt/sugar)'
    : 'Roasted makhana or sprout chaat + unsweetened buttermilk / green tea';

  const meals: DietMealSlot[] = [
    {
      slot: 'Early Morning',
      time: '06:30 – 07:00',
      suggestion: isDiabetes
        ? '1 glass warm water + soaked methi seeds (1 tsp) or plain cinnamon water'
        : '1–2 glasses warm water with 4–5 soaked almonds + 2 walnuts',
      benefit: 'Kickstarts hydration and gentle metabolic support',
    },
    {
      slot: 'Breakfast',
      time: '08:00 – 09:00',
      suggestion: breakfast,
      benefit: 'Steady protein + complex fiber to avoid mid-morning sugar crash',
    },
    {
      slot: 'Mid-Morning',
      time: '11:00 – 11:30',
      suggestion: midSnack,
      benefit: 'Prevents overeating at lunch and supplies micronutrients',
    },
    {
      slot: 'Lunch',
      time: '13:00 – 14:00',
      suggestion: `1 large bowl salad first + 1–2 whole-grain rotis (or brown rice/millets) + ${lunchProtein} + seasonal sabzi`,
      benefit: 'Balanced plate method supports stable blood sugar and satiety',
    },
    {
      slot: 'Evening Snack',
      time: '16:30 – 17:30',
      suggestion: eveningSnack,
      benefit: 'Clean energy without fried snacks or excess sugar',
    },
    {
      slot: 'Dinner',
      time: '19:30 – 20:30',
      suggestion: dinner,
      benefit: 'Light dinner 2–3 hrs before bed improves sleep and digestion',
    },
    {
      slot: 'Bedtime',
      time: '21:30 – 22:00',
      suggestion: isVegan
        ? 'Warm chamomile tea or turmeric almond milk (unsweetened)'
        : 'Warm haldi low-fat milk (unsweetened) or warm water if needed',
      benefit: 'Calming recovery ritual for deeper sleep',
    },
  ];

  const enjoyFoods = [
    'Leafy greens (palak, methi, lauki, bhindi)',
    'Whole pulses, dal, moong sprouts, roasted chana',
    'Millets (jowar, bajra, ragi) & oats',
    'Nuts & seeds (almonds, walnuts, flaxseed, chia)',
    ...(isDiabetes ? ['Low-GI fruits: guava, apple, papaya, jamun, berries'] : ['Seasonal colorful whole fruits']),
    ...(isHeartBp ? ['Potassium-rich veggies & unsalted homemade meals (<5g salt/day)'] : []),
  ];

  const limitFoods = [
    'Sugary drinks, packaged juices, colas & excessive sweets',
    'Refined flour (maida), bakery items & deep-fried snacks',
    'Ultra-processed chips, namkeen, pickles & instant noodles (high sodium)',
    'Late-night heavy dinners & excessive tea/coffee after 4 PM',
    ...(isDiabetes ? ['White rice in huge portions & sweetened breakfast cereals'] : []),
    ...(isHeartBp ? ['Extra table salt, papad & high-saturated-fat fried ghee dishes'] : []),
  ];

  const goalLabel = input.goal.replaceAll('_', ' ').toUpperCase();
  const title = input.title?.trim() || `${goalLabel} • ${input.preference.toUpperCase()} Plan`;

  return {
    title,
    goal: input.goal,
    preference: input.preference,
    age: input.age,
    sex: input.sex,
    weightKg: input.weightKg,
    heightCm: input.heightCm,
    activityLevel: input.activityLevel,
    conditions: input.conditions,
    allergies: input.allergies,
    bmi,
    dailyCalories,
    macros: { proteinG, carbsG, fatsG, fiberG, waterLiters },
    meals,
    enjoyFoods,
    limitFoods,
    aiEnhanced: false,
    notes: input.allergies
      ? `Avoid listed allergens: ${input.allergies}. Educational meal template — consult a registered dietitian or physician for kidney/liver/pregnancy-specific plans.`
      : 'Educational meal template — consult a registered dietitian or physician for kidney disease, liver disease, or pregnancy-specific plans.',
  };
}
