import { GeneratedRecipe, GenerateRecipeRequestOptions } from '@/types/recipe';

/**
 * Prioritized multimodal vision models supporting ?key= authentication (including AQ.Ab keys).
 */
const MODEL_CANDIDATES = [
  'gemini-3-flash-preview',
  'gemini-2.5-flash',
  'gemini-3.1-flash-lite',
  'gemini-2.5-flash-lite',
  'gemini-flash-latest',
];

function extractJsonFromParts(data: any): string | null {
  const parts: any[] = data?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts) || parts.length === 0) return null;

  const nonThought = parts
    .filter((p) => !p?.thought && typeof p?.text === 'string')
    .map((p) => p.text)
    .join('')
    .trim();

  const raw =
    nonThought ||
    parts
      .filter((p) => typeof p?.text === 'string')
      .map((p) => p.text)
      .join('')
      .trim();

  if (!raw) return null;
  const fenced = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
  return fenced ? fenced[1].trim() : raw;
}

export async function analyzeFridgeAndGenerateRecipe(
  imageBase64: string,
  mimeType: string = 'image/jpeg',
  options: GenerateRecipeRequestOptions = {}
): Promise<{ recipe: GeneratedRecipe; isMock: boolean }> {
  const apiKey = (process.env.GEMINI_API_KEY || '').trim();

  if (!apiKey) {
    console.warn('GEMINI_API_KEY is not defined. Returning accurate mock recipe.');
    return {
      recipe: getMockRecipe(options),
      isMock: true,
    };
  }

  try {
    const isMacedonian = options.lang === 'mk';
    const prompt = isMacedonian ? getMacedonianPrompt(options) : getEnglishPrompt(options);

    let lastError: any = null;

    for (const modelName of MODEL_CANDIDATES) {
      try {
        const restUrl = `https://generativelanguage.googleapis.com/v1beta/models/${modelName}:generateContent?key=${encodeURIComponent(apiKey)}`;
        const restRes = await fetch(restUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(25000),
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [
                  { text: prompt },
                  {
                    inlineData: {
                      mimeType,
                      data: imageBase64,
                    },
                  },
                ],
              },
            ],
            generationConfig: {
              temperature: 0.25,
              topP: 0.85,
              maxOutputTokens: 8192,
              responseMimeType: 'application/json',
            },
          }),
        });

        if (!restRes.ok) {
          const errText = await restRes.text();
          throw new Error(`HTTP ${restRes.status}: ${errText.slice(0, 200)}`);
        }

        const data = await restRes.json();
        const jsonText = extractJsonFromParts(data);
        if (!jsonText) {
          throw new Error(`Empty JSON response (${data?.candidates?.[0]?.finishReason || 'unknown'})`);
        }

        const recipe: GeneratedRecipe = JSON.parse(jsonText);
        return { recipe, isMock: false };
      } catch (err: any) {
        lastError = err;
        console.warn(`Gemini model ${modelName} failed, trying next candidate:`, err?.message || err);
      }
    }

    console.error('All Gemini model candidates failed. Using fallback accurate recipe:', lastError);
    return {
      recipe: getMockRecipe(options),
      isMock: true,
    };
  } catch (err) {
    console.error('Unexpected error in analyzeFridgeAndGenerateRecipe:', err);
    return {
      recipe: getMockRecipe(options),
      isMock: true,
    };
  }
}

function getEnglishPrompt(options: GenerateRecipeRequestOptions): string {
  const dietaryInstruction = options.dietaryPreference
    ? `MANDATORY DIETARY REQUIREMENT: The user requested "${options.dietaryPreference}". The recipe must strictly adhere to this requirement.`
    : '';

  const extraIngredientsInstruction = options.extraIngredients
    ? `ADDITIONAL PANTRY STAPLES: The user specified they have these available: "${options.extraIngredients}". Feel free to incorporate them naturally.`
    : '';

  const allergyInstruction = options.allergies && options.allergies.length > 0
    ? `ALLERGY & DIETARY SAFETY: STRICTLY EXCLUDE: ${options.allergies.join(', ')}. Guarantee zero contamination and use safe alternatives.`
    : '';

  const fitnessInstruction =
    (options.maxCalories ? `CALORIE LIMIT: Maximum ${options.maxCalories} kcal per serving. ` : '') +
    (options.minProtein ? `PROTEIN TARGET: Minimum ${options.minProtein}g of protein per serving. ` : '');

  const mysteryBoxInstruction = options.isMysteryBox
    ? `MASTERCHEF MYSTERY BOX MODE: Craft an audacious, creative gourmet restaurant-quality dish featuring at least 2 unusual or leftover ingredients spotted in the fridge. Set "is_mystery_box": true and "mystery_box_badge": "MasterChef Mystery Box Winner 🏆".`
    : '';

  return `
You are an expert culinary software, Master Chef AI Vision, and professional Sommelier.
Your mission is to perform a MAXIMUM ACCURACY scan of the provided open fridge photograph, and construct a precise, mouthwatering, and realistic home recipe in ENGLISH.

MAXIMUM ACCURACY GUIDELINES:
1. Examine all shelves, door compartments, and crisper drawers carefully.
2. Identify ONLY ingredients genuinely visible in the photograph (produce, eggs, dairy, meats, condiments, etc.). Do not hallucinate items that are not in the fridge.
3. Assume standard kitchen staples are always available at home: cooking oil, salt, black pepper, water, flour, and vinegar.
4. Provide EXACT QUANTITIES (grams, pieces, tablespoons) appropriate for the servings count.
5. Cooking instructions must be highly detailed: exact minutes of sautéing/baking, stove heat levels (low, medium, medium-high), and oven temperatures if applicable.
6. Calculate a realistic nutritional estimation (calories, protein, carbs, fats) per serving.
7. Include an AI Sommelier drink pairing (wine, beer, or non-alcoholic cocktail) with tasting notes explaining why it balances the food.
8. Include estimated cost savings (home cost vs restaurant cost, food saved in grams, monthly savings).
9. Include a 3-Day Zero-Waste meal plan utilizing other ingredients visible in the fridge so nothing spoils.

${dietaryInstruction}
${extraIngredientsInstruction}
${allergyInstruction}
${fitnessInstruction}
${mysteryBoxInstruction}

Respond STRICTLY with valid JSON matching this schema:
{
  "recipe_title": "Appetizing specific recipe title in English",
  "short_description": "Crisp 2-sentence description of why this dish is perfect for the detected items",
  "detected_ingredients": ["list", "of", "clearly", "visible", "fridge", "ingredients"],
  "additional_ingredients": ["pantry", "staples", "like", "olive oil", "salt"],
  "detailed_ingredients": [
    { "item": "Fresh Eggs", "amount": "3 large", "fromFridge": true },
    { "item": "Feta or White Cheese", "amount": "120g (crumbled)", "fromFridge": true },
    { "item": "Olive oil", "amount": "2 tbsp (30ml)", "fromFridge": false },
    { "item": "Sea salt & black pepper", "amount": "to taste (1/3 tsp)", "fromFridge": false }
  ],
  "prep_time": "e.g. 10 min",
  "cook_time": "e.g. 15 min",
  "difficulty": "Easy" or "Medium" or "Advanced",
  "servings": "e.g. 2 servings",
  "calories": "e.g. 360 kcal",
  "nutrition": {
    "calories": "360 kcal",
    "protein": "22g",
    "carbs": "8g",
    "fats": "26g"
  },
  "instructions": [
    "Step 1: Prep instruction with exact heat and timing...",
    "Step 2: ...",
    "Step 3: ..."
  ],
  "chef_tip": "A professional culinary trick to enhance flavor or retain texture",
  "drink_pairing": {
    "type": "wine",
    "title": "Crisp Sauvignon Blanc or Greek Assyrtiko",
    "description": "Dry white wine with crisp acidity and mineral undertones",
    "pairing_notes": "The high acidity cuts cleanly through rich melted cheese and egg yolks, refreshing the palate after each bite."
  },
  "cost_savings": {
    "home_cost": "$2.80",
    "restaurant_cost": "$15.00",
    "food_saved_grams": "420g",
    "monthly_estimate": "$75"
  },
  "meal_plan": [
    {
      "day": "Day 1",
      "breakfast": "Rustic Garden Omelet with Feta",
      "lunch": "Mediterranean Tomato & Herb Bruschetta",
      "dinner": "Pan-seared Vegetable Hash with Soft Eggs"
    },
    {
      "day": "Day 2",
      "breakfast": "Scrambled Eggs with Spring Onion & Toast",
      "lunch": "Warm Bell Pepper & Feta Grain Bowl",
      "dinner": "Quick Vegetable Pasta Skillet"
    },
    {
      "day": "Day 3",
      "breakfast": "Herb & Cheese Savory Egg Muffins",
      "lunch": "Crisp Garden Green Salad with Olive Oil",
      "dinner": "Zero-Waste Fridge Frittata Bake"
    }
  ]
}
`;
}

function getMacedonianPrompt(options: GenerateRecipeRequestOptions): string {
  const dietaryInstruction = options.dietaryPreference
    ? `ЗАДОЛЖИТЕЛНО БАРАЊЕ ЗА ИСХРАНА: Корисникот избра "${options.dietaryPreference}". Рецептот мора строго да го почитува ова барање.`
    : '';

  const extraIngredientsInstruction = options.extraIngredients
    ? `ДОПОЛНИТЕЛНИ СОСТОЈКИ ОД ШКАФ: Корисникот напомена дека ги има и овие состојки: "${options.extraIngredients}". Вклучи ги доколку природно одговараат во рецептот.`
    : '';

  const allergyInstruction = options.allergies && options.allergies.length > 0
    ? `БЕЗБЕДНОСЕН ФИЛТЕР ЗА АЛЕРГИИ: СТРОГО ИСКЛУЧИ: ${options.allergies.join(', ')}. Гарантирај сигурни алтернативи.`
    : '';

  const fitnessInstruction =
    (options.maxCalories ? `ЛИМИТ НА КАЛОРИИ: Максимум ${options.maxCalories} kcal по порција. ` : '') +
    (options.minProtein ? `ПРОТЕИНСКА ЦЕЛ: Минимум ${options.minProtein}g протеини по порција. ` : '');

  const mysteryBoxInstruction = options.isMysteryBox
    ? `РЕЖИМ MASTERCHEF ТАИНСТВЕНА КУТИЈА: Состави исклучително креативно, гурманско јадење инспирирано од најнеобичните остатоци од фрижидерот. Постави "is_mystery_box": true и "mystery_box_badge": "Победник на MasterChef Таинствена Кутија 🏆".`
    : '';

  return `
Ти си експерт кулинарски софтвер, врвен шеф-готвач (Master Chef AI Vision) и професионален AI Сомелиер за пијалаци.
Твојата клучна задача е МАКСИМАЛНО ТОЧНО да ја скенираш сликата од фрижидер и врз основа на НЕА да составиш прецизен, вкусен и реалистичен рецепт на МАКЕДОНСКИ ЈАЗИК.

УПАТСТВА ЗА МАКСИМАЛНА ТОЧНОСТ:
1. Скенирај ги внимателно сите полици, прегради на вратата и фиоки.
2. Идентификувај САМО состојки што навистина се гледаат на сликата (јајца, зеленчук, млечни производи, месо, сосови итн.). Не измислувај непостоечки производи.
3. Претпостави дека дома секогаш има основни кујнски зачини: сол, бибер, масло, вода, оцет и брашно.
4. За секоја состојка дај ТОЧНА КОЛИЧИНА (грамови, парчиња, лажици) соодветна за бројот на порции.
5. Чекорите за подготовка мора да бидат исклучително прецизни: со точни минути на термичка обработка, јачина на оган (слаб, умерен, силен) и температура.
6. Пресметај реалистична проценка на нутритивните вредности (калории, протеини, јаглехидрати, масти).
7. Додај препорака од AI Сомелиер (вино, пиво или безалкохолен пијалак) со стручно кулинарско објаснување зошто одговара со јадењето.
8. Додај проценка за заштеда на пари и храна (домашна цена наспроти ресторан, спасена храна во грамови, месечна заштеда).
9. Состави 3-дневен нула-отпад план за оброци од состојките во фрижидерот.

${dietaryInstruction}
${extraIngredientsInstruction}
${allergyInstruction}
${fitnessInstruction}
${mysteryBoxInstruction}

Врати исклучиво валиден JSON во следната точна структура:
{
  "recipe_title": "Апетитно и конкретно име на рецептот на македонски",
  "short_description": "Краток прецизен опис зошто ова јадење е идеално за детектираните намирници",
  "detected_ingredients": ["точно", "видени", "состојки", "од", "фрижидерот"],
  "additional_ingredients": ["основни", "кујнски", "зачини", "како сол, масло"],
  "detailed_ingredients": [
    { "item": "Јајца", "amount": "3 парчиња", "fromFridge": true },
    { "item": "Краве сирење", "amount": "120g", "fromFridge": true },
    { "item": "Маслиново масло", "amount": "2 супени лажици", "fromFridge": false },
    { "item": "Сол и црн бибер", "amount": "по вкус (1/2 кафена лажичка)", "fromFridge": false }
  ],
  "prep_time": "пр. 10 мин",
  "cook_time": "пр. 15 мин",
  "difficulty": "Лесно" или "Средно" или "Напредно",
  "servings": "пр. 2 лица",
  "calories": "пр. 360 kcal",
  "nutrition": {
    "calories": "360 kcal",
    "protein": "22g",
    "carbs": "8g",
    "fats": "26g"
  },
  "instructions": [
    "Чекор 1: Прецизно упатство со температура и минути...",
    "Чекор 2: ...",
    "Чекор 3: ..."
  ],
  "chef_tip": "Професионален кулинарски трик за подобар вкус или зачувување на свежината",
  "drink_pairing": {
    "type": "wine",
    "title": "Македонски Траминец или Свежо Шардоне",
    "description": "Суво бело вино со цветни ароми и урамнотежена свежина",
    "pairing_notes": "Свежата киселост и дискретните овошни ноти совршено ја балансираат маснотијата на сирењето и јајцата."
  },
  "cost_savings": {
    "home_cost": "140 ден.",
    "restaurant_cost": "520 ден.",
    "food_saved_grams": "450g",
    "monthly_estimate": "5.400 ден."
  },
  "meal_plan": [
    {
      "day": "Ден 1",
      "breakfast": "Кремаст селски омлет со зеленчук и сирење",
      "lunch": "Медитеранска брускета со домати и лук",
      "dinner": "Динстан зеленчук на тава со јајце на око"
    },
    {
      "day": "Ден 2",
      "breakfast": "Кајгана со млад кромид и топол леб",
      "lunch": "Топла чорба од пиперки и домати",
      "dinner": "Брза тестенина со сос од свежи домати"
    },
    {
      "day": "Ден 3",
      "breakfast": "Печени јајца во рерна со сирење и оригано",
      "lunch": "Свежа салата со маслинки и кравјо сирење",
      "dinner": "Селска фритата од сите преостанати намирници"
    }
  ]
}
`;
}

function getMockRecipe(options: GenerateRecipeRequestOptions): GeneratedRecipe {
  const isMacedonian = options.lang === 'mk';

  if (isMacedonian) {
    const extra = options.extraIngredients ? ` и ${options.extraIngredients}` : '';
    return {
      recipe_title: 'Кремаст селски омлет со зеленчук и кравјо сирење',
      short_description: `Максимално прецизен рецепт оптимизиран за состојките забележани во вашиот фрижидер${extra}. Балансиран оброк со висока хранлива вредност готов за 15 минути.`,
      detected_ingredients: ['Јајца', 'Краве сирење', 'Црвена пиперка', 'Домати', 'Млад кромид', 'Путер'],
      additional_ingredients: ['Маслиново масло', 'Морска сол', 'Свежо мелен црн бибер', 'Суво оригано'],
      detailed_ingredients: [
        { item: 'Свежи јајца', amount: '3 парчиња (класа L)', fromFridge: true },
        { item: 'Кравјо сирење', amount: '100g (издробено)', fromFridge: true },
        { item: 'Црвена пиперка', amount: '1 средно парче (сечкана на ленти)', fromFridge: true },
        { item: 'Домат', amount: '1 средно парче (исечкан на коцки)', fromFridge: true },
        { item: 'Млад кромид', amount: '2 страка (ситно сечкани)', fromFridge: true },
        { item: 'Путер', amount: '15g', fromFridge: true },
        { item: 'Маслиново масло', amount: '1 супена лажица (15ml)', fromFridge: false },
        { item: 'Морска сол', amount: '1/3 кафена лажичка (по вкус)', fromFridge: false },
        { item: 'Свежо мелен црн бибер', amount: '1 прстофат', fromFridge: false },
        { item: 'Суво оригано', amount: '1/2 кафена лажичка', fromFridge: false },
      ],
      prep_time: '5 мин',
      cook_time: '10 мин',
      difficulty: 'Лесно',
      servings: '2 лица',
      calories: '345 kcal',
      nutrition: {
        calories: '345 kcal',
        protein: '21g',
        carbs: '7g',
        fats: '25g',
      },
      instructions: [
        'Чекор 1 (Подготовка): Измијте ги зеленчуците под ладна вода. Исечкајте ја пиперката на тенки ленти (0.5cm), младиот кромид на крукчиња, а доматот на мали коцки.',
        'Чекор 2 (Термичка обработка на зеленчукот): Во нелеплива тава на умерена температура загрејте 1 лажица маслиново масло и 15g путер. Додајте ги кромидот и пиперката и динстајте точно 3 минути додека благо не омекнат.',
        'Чекор 3 (Матење јајца): Во сад скршете 3 јајца со 1/3 лажичка сол и бибер. Изматете 45 секунди со вилушка додека не стане воздушеста смеса.',
        'Чекор 4 (Печење): Истурете ги јајцата врз зеленчукот. Нежно повлекувајте ги краевите кон центарот со шпатула за меки слоеви.',
        'Чекор 5 (Сирење): Распоредете домат и издробено сирење одозгора. Наросете оригано, покријте со капак 2.5 минути на тивко да се стопи сирењето.',
        'Чекор 6 (Сервирање): Преклопете на половина и веднаш послужете топол омлет.'
      ],
      chef_tip: 'За совршено кремаст омлет, извадете го од оган кога површината е сѐ уште сочна – топлината на чинијата ќе го допече.',
      is_mystery_box: options.isMysteryBox,
      mystery_box_badge: options.isMysteryBox ? '🏆 Победник на MasterChef Таинствена Кутија' : undefined,
      drink_pairing: {
        type: 'wine',
        title: 'Македонски Траминец или Свежо Шардоне',
        description: 'Суво бело вино со цветни ароми и пријатна свежина',
        pairing_notes: 'Свежата киселост и дискретните минерални ноти совршено ја балансираат маснотијата на сирењето и јајцата.',
      },
      cost_savings: {
        home_cost: '140 ден.',
        restaurant_cost: '520 ден.',
        food_saved_grams: '450g',
        monthly_estimate: '5.400 ден.',
      },
      meal_plan: [
        {
          day: 'Ден 1',
          breakfast: 'Кремаст селски омлет со зеленчук и сирење',
          lunch: 'Медитеранска брускета со домати и лук',
          dinner: 'Динстан зеленчук на тава со јајце на око',
        },
        {
          day: 'Ден 2',
          breakfast: 'Кајгана со млад кромид и топол леб',
          lunch: 'Топла чорба од пиперки и домати',
          dinner: 'Брза тестенина со сос од свежи домати',
        },
        {
          day: 'Ден 3',
          breakfast: 'Печени јајца во рерна со сирење и оригано',
          lunch: 'Свежа салата со маслинки и кравјо сирење',
          dinner: 'Селска фритата од сите преостанати намирници',
        },
      ],
    };
  }

  // Default English mock recipe
  const extra = options.extraIngredients ? ` and ${options.extraIngredients}` : '';
  return {
    recipe_title: 'Rustic Garden Omelet with Crumbled Feta & Herbs',
    short_description: `Speed-crafted precision recipe utilizing the fresh produce and dairy detected in your fridge${extra}. High-protein, nutrient-dense breakfast or dinner in under 15 minutes.`,
    detected_ingredients: ['Eggs', 'Feta Cheese', 'Red Bell Pepper', 'Tomatoes', 'Scallions / Green Onions', 'Butter'],
    additional_ingredients: ['Extra Virgin Olive Oil', 'Sea Salt', 'Black Pepper', 'Dried Oregano'],
    detailed_ingredients: [
      { item: 'Fresh Farm Eggs', amount: '3 large eggs', fromFridge: true },
      { item: 'Feta or White Cheese', amount: '100g (crumbled)', fromFridge: true },
      { item: 'Red Bell Pepper', amount: '1 medium (thinly sliced)', fromFridge: true },
      { item: 'Ripe Tomato', amount: '1 medium (diced)', fromFridge: true },
      { item: 'Scallions / Spring Onions', amount: '2 stalks (sliced)', fromFridge: true },
      { item: 'Unsalted Butter', amount: '15g (1 tbsp)', fromFridge: true },
      { item: 'Extra Virgin Olive Oil', amount: '1 tbsp (15ml)', fromFridge: false },
      { item: 'Sea Salt', amount: '1/3 tsp (to taste)', fromFridge: false },
      { item: 'Freshly Ground Black Pepper', amount: '1 pinch', fromFridge: false },
      { item: 'Dried Mediterranean Oregano', amount: '1/2 tsp', fromFridge: false },
    ],
    prep_time: '5 min',
    cook_time: '10 min',
    difficulty: 'Easy',
    servings: '2 servings',
    calories: '345 kcal',
    nutrition: {
      calories: '345 kcal',
      protein: '21g',
      carbs: '7g',
      fats: '25g',
    },
    instructions: [
      'Step 1 (Prep): Rinse vegetables under cold water. Thinly slice the red pepper, chop scallions, and dice the tomato into bite-sized cubes.',
      'Step 2 (Sauté aromatics): In a 10-inch non-stick skillet over medium heat (level 5/9), melt 1 tbsp olive oil and 15g butter. Sauté scallions and bell pepper for exactly 3 minutes until tender-crisp.',
      'Step 3 (Whisk): In a mixing bowl, crack 3 eggs with 1/3 tsp salt and a pinch of black pepper. Whisk vigorously for 45 seconds until light and airy.',
      'Step 4 (Cook): Pour whisked eggs evenly over the skillet vegetables. Using a heatproof spatula, gently draw edges toward the center to form soft, velvety curds.',
      'Step 5 (Cheese melt): Scatter diced tomatoes and crumbled feta on top. Sprinkle dried oregano, cover with a lid on low heat for 2.5 minutes until cheese softens.',
      'Step 6 (Plate & Serve): Fold the omelet in half and gently slide onto a warm serving plate. Garnish with fresh herbs if desired.'
    ],
    chef_tip: 'Pull the omelet off the heat while the center is still glossy and tender; residual heat on the plate completes cooking without rubbery dryness.',
    is_mystery_box: options.isMysteryBox,
    mystery_box_badge: options.isMysteryBox ? '🏆 MasterChef Mystery Box Winner' : undefined,
    drink_pairing: {
      type: 'wine',
      title: 'Crisp Sauvignon Blanc or Greek Assyrtiko',
      description: 'Dry white wine with crisp acidity, citrus zest and mineral undertones',
      pairing_notes: 'The lively acidity cuts cleanly through rich melted cheese and egg yolks, refreshing the palate after each bite.',
    },
    cost_savings: {
      home_cost: '$2.80',
      restaurant_cost: '$15.00',
      food_saved_grams: '420g',
      monthly_estimate: '$75',
    },
    meal_plan: [
      {
        day: 'Day 1',
        breakfast: 'Rustic Garden Omelet with Feta',
        lunch: 'Mediterranean Tomato & Herb Bruschetta',
        dinner: 'Pan-seared Vegetable Hash with Soft Eggs',
      },
      {
        day: 'Day 2',
        breakfast: 'Scrambled Eggs with Spring Onion & Toast',
        lunch: 'Warm Bell Pepper & Feta Grain Bowl',
        dinner: 'Quick Vegetable Pasta Skillet',
      },
      {
        day: 'Day 3',
        breakfast: 'Herb & Cheese Savory Egg Muffins',
        lunch: 'Crisp Garden Green Salad with Olive Oil',
        dinner: 'Zero-Waste Fridge Frittata Bake',
      },
    ],
  };
}
