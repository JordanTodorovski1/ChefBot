export type Language = 'en' | 'mk';

export interface Translations {
  nav: {
    brandSubtitle: string;
    cookbook: string;
    howItWorks: string;
    favorites: string;
    scanner: string;
    studio: string;
    inventory: string;
    ratePlate: string;
    cookShortcut: string;
  };
  hero: {
    badge: string;
    titleLine1: string;
    titleGradient: string;
    description: string;
  };
  badges: {
    zeroWasteTitle: string;
    zeroWasteDesc: string;
    quickTitle: string;
    quickDesc: string;
    precisionTitle: string;
    precisionDesc: string;
  };
  scanner: {
    headerBadge: string;
    title: string;
    subtitle: string;
    compressing: string;
    boxTitle: string;
    boxSubtitle: string;
    cameraButton: string;
    galleryButton: string;
    photoReady: string;
    changePhoto: string;
    deletePhoto: string;
    mealTypeLabel: string;
    pantryLabel: string;
    pantryPlaceholder: string;
    quickAddLabel: string;
    generateButton: string;
    loadingSteps: string[];
    mealTypes: { id: string; label: string }[];
    pantryStaples: string[];
    allergiesLabel: string;
    allergies: { id: string; label: string }[];
    mic: {
      start: string;
      listening: string;
      stop: string;
      unsupported: string;
    };
    mysteryBox: {
      toggle: string;
      desc: string;
    };
    fitnessSliders: {
      title: string;
      maxCaloriesLabel: string;
      minProteinLabel: string;
      caloriesSuffix: string;
      proteinSuffix: string;
      reset: string;
    };
    invalidImageError: string;
    selectImageFirstError: string;
    genericError: string;
  };
  recipe: {
    chefBadge: string;
    homeSpecialty: string;
    saveMeal: string;
    savedMeal: string;
    zeroWaste: string;
    prepTime: string;
    cookTime: string;
    servings: string;
    difficulty: string;
    nutritionTitle: string;
    nutritionBalanced: string;
    calories: string;
    protein: string;
    carbs: string;
    fats: string;
    ingredientsTitle: string;
    itemsCountSuffix: string;
    fromFridgeTag: string;
    fromPantryTag: string;
    timerTitle: string;
    timerDefaultSubtitle: string;
    timerFollowingSubtitle: string;
    timerPresets: { min: number; label: string }[];
    stepsTitle: string;
    stepsCompleted: string;
    chefTipTitle: string;
    snapAnother: string;
    shareRecipe: string;
    copiedFeedback: string;
    printCard: string;
    mysteryBoxBadge: string;
    servingsScaler: {
      label: string;
      servingsSuffix: string;
      reset: string;
    };
    kitchenDisplay: {
      button: string;
      title: string;
      wakeLockActive: string;
      step: string;
      of: string;
      exit: string;
    };
    voiceChef: {
      badge: string;
      title: string;
      start: string;
      pause: string;
      resume: string;
      stop: string;
      next: string;
      prev: string;
      readingStep: string;
      completed: string;
      unsupported: string;
    };
    shoppingList: {
      button: string;
      title: string;
      subtitle: string;
      inFridge: string;
      pantryOrBuy: string;
      copy: string;
      copied: string;
      close: string;
    };
    sommelier: {
      badge: string;
      title: string;
      tastingNotes: string;
    };
    savings: {
      title: string;
      homeCost: string;
      restaurantCost: string;
      foodSaved: string;
      monthlyEstimate: string;
    };
    mealPlan: {
      button: string;
      title: string;
      subtitle: string;
      breakfast: string;
      lunch: string;
      dinner: string;
      close: string;
    };
  };
  gallery: {
    badge: string;
    title: string;
    subtitle: string;
    countLabel: string;
    searchPlaceholder: string;
    categories: { id: string; label: string }[];
    noResultsTitle: string;
    noResultsDesc: string;
    viewRecipe: string;
    pagination: {
      showing: string;
      of: string;
      recipes: string;
      prev: string;
      next: string;
      page: string;
    };
  };
  guideModal: {
    badge: string;
    title: string;
    subtitle: string;
    step1Title: string;
    step1Desc: string;
    step2Title: string;
    step2Desc: string;
    step3Title: string;
    step3Desc: string;
    zeroWasteTitle: string;
    zeroWasteTips: string[];
    gotItButton: string;
  };
  footer: {
    tagline: string;
    zeroWasteBadge: string;
  };
  inventory: {
    badge: string;
    title: string;
    subtitle: string;
    addItemPlaceholder: string;
    addButton: string;
    freshTag: string;
    expiringTag: string;
    rescuedTag: string;
    selectedToCook: string;
    cookWithSelected: string;
    clearAll: string;
    quickAdd: string;
    defaultItems: string[];
    emptyState: string;
    daysSuffix: string;
    receipt: {
      title: string;
      subtitle: string;
      cameraBtn: string;
      galleryBtn: string;
      scanning: string;
      scanningSteps: string[];
      detectedTitle: string;
      addAllBtn: string;
      addedSuccess: string;
      noItemsError: string;
      cancelBtn: string;
      daysSuffix: string;
    };
  };
  ratePlate: {
    badge: string;
    title: string;
    subtitle: string;
    dishNamePlaceholder: string;
    cameraBtn: string;
    galleryBtn: string;
    judgeBtn: string;
    judging: string;
    judgingSteps: string[];
    overallScore: string;
    presentation: string;
    doneness: string;
    colorBalance: string;
    strengthsTitle: string;
    proTipsTitle: string;
    rateAnother: string;
    copyResult: string;
    copied: string;
    historyTitle: string;
    noFoodWarning: string;
    errorMsg: string;
  };
  copilot: {
    badge: string;
    title: string;
    subtitle: string;
    placeholder: string;
    askButton: string;
    thinking: string;
    thinkingSteps: string[];
    suggestionsTitle: string;
    chips: string[];
    chefBadge: string;
    youBadge: string;
    newChat: string;
    historyButton: string;
    historyTitle: string;
    historyEmpty: string;
    clearHistory: string;
    deleteChat: string;
    messagesCount: string;
  };
  workstation: {
    scannerTab: string;
    inventoryTab: string;
    spotlightBadge: string;
    spotlightTitle: string;
    spotlightSubtitle: string;
    cookSpotlight: string;
    activeRecipeActive: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    nav: {
      brandSubtitle: 'Personal Chef',
      cookbook: '100 Recipes',
      howItWorks: 'How it works?',
      favorites: 'Favorites',
      scanner: 'Scanner',
      studio: 'Kitchen Studio',
      inventory: 'My Fridge',
      ratePlate: 'Rate Plate',
      cookShortcut: 'Cook with Fridge 👨‍🍳',
    },
    hero: {
      badge: 'Smart AI Culinary Assistant in Your Pocket',
      titleLine1: 'Snap your fridge.',
      titleGradient: 'Cook like a Master Chef.',
      description:
        'Stop wondering what to cook and eliminate food waste. Take a photo of your fridge and get a personalized, delicious recipe with exact weights in under 20 minutes.',
    },
    badges: {
      zeroWasteTitle: 'Zero Kitchen Waste',
      zeroWasteDesc: 'Use up fresh ingredients and leftover items before they expire.',
      quickTitle: 'Under 20-Min Meals',
      quickDesc: 'Speed-optimized recipes designed for busy weeknight cooking.',
      precisionTitle: 'Exact Weights & Nutrition',
      precisionDesc: 'Precise measurements per serving, full macros, and professional culinary tips.',
    },
    scanner: {
      headerBadge: 'What do you have in your fridge today?',
      title: 'Take a photo of your open fridge',
      subtitle: 'ChefBot will detect ingredients and craft a wholesome meal with zero food waste.',
      compressing: 'Optimizing photo for cooking analysis...',
      boxTitle: 'Open your fridge and take a photo',
      boxSubtitle: 'Capture shelves, crisper drawers, and door racks for maximum accuracy',
      cameraButton: 'Snap with Camera',
      galleryButton: 'Choose from Gallery',
      photoReady: 'Fridge photo ready for analysis',
      changePhoto: 'Change photo',
      deletePhoto: 'Delete',
      mealTypeLabel: 'What type of meal do you feel like?',
      pantryLabel: 'Have extra pantry staples you would like to include? (Optional)',
      pantryPlaceholder: 'e.g., pasta, rice, onion, garlic, canned tuna, lentils...',
      quickAddLabel: 'Quick add:',
      allergiesLabel: 'Allergy & Dietary Safety Exclusions (Optional):',
      allergies: [
        { id: 'Gluten-Free', label: '🌾 Gluten-Free' },
        { id: 'Lactose-Free', label: '🥛 Lactose-Free' },
        { id: 'Nut-Free', label: '🥜 Nut-Free' },
        { id: 'Sugar-Free', label: '🍬 Sugar-Free' },
      ],
      mic: {
        start: 'Dictate staples with voice',
        listening: 'Listening... speak now',
        stop: 'Stop listening',
        unsupported: 'Microphone speech recognition not supported in this browser',
      },
      mysteryBox: {
        toggle: '🎲 Mystery Box Challenge Mode',
        desc: 'Challenge the AI to transform random fridge leftovers into a gourmet MasterChef dish!',
      },
      fitnessSliders: {
        title: 'Macro & Calorie Goals',
        maxCaloriesLabel: 'Calorie Limit',
        minProteinLabel: 'Min Protein',
        caloriesSuffix: 'kcal',
        proteinSuffix: 'g protein',
        reset: 'Reset',
      },
      generateButton: 'Generate Recipe from Fridge',
      loadingSteps: [
        '📸 ChefBot is scanning your fridge shelves...',
        '🔍 Identifying fresh produce and pantry items...',
        '👨‍🍳 Blending flavor profiles & culinary techniques...',
        '📝 Calculating exact grams, cook time & macros...',
        '✨ Your custom chef recipe is ready to cook!',
      ],
      mealTypes: [
        { id: '', label: '🍽️ Anything delicious' },
        { id: 'Quick breakfast', label: '🍳 Breakfast' },
        { id: 'Hearty family lunch', label: '🍲 Lunch' },
        { id: 'Light wholesome dinner', label: '🥗 Light Dinner' },
        { id: 'Quick under 15 minutes', label: '⏱️ Quick (< 15 min)' },
        { id: 'High protein fitness', label: '💪 High Protein' },
        { id: 'Keto low carb', label: '🥑 Keto / Low Carb' },
        { id: 'Calorie deficit light', label: '🔥 Calorie Deficit' },
        { id: 'Vegan / Plant based', label: '🌿 Vegan / Plant' },
      ],
      pantryStaples: ['Pasta', 'Rice', 'Onion', 'Garlic', 'Tomato puree', 'Olives', 'Lentils', 'Oats'],
      invalidImageError: 'Please select a valid image (JPG, PNG, or camera capture).',
      selectImageFirstError: 'Please take a photo of your fridge or select an image first.',
      genericError: 'Something went wrong while crafting the recipe. Please try again.',
    },
    recipe: {
      chefBadge: 'Fresh Chef Recommendation',
      homeSpecialty: 'Homemade Specialty',
      saveMeal: 'Save meal',
      savedMeal: 'Saved to favorites',
      zeroWaste: 'Zero Kitchen Waste',
      prepTime: 'Prep',
      cookTime: 'Cook',
      servings: 'Servings',
      difficulty: 'Difficulty',
      nutritionTitle: 'Nutritional breakdown (per serving):',
      nutritionBalanced: 'Balanced meal',
      calories: 'Calories',
      protein: 'Protein',
      carbs: 'Carbs',
      fats: 'Fats',
      ingredientsTitle: 'Required Ingredients & Exact Measurements:',
      itemsCountSuffix: 'ingredients',
      fromFridgeTag: 'Fridge item',
      fromPantryTag: 'Pantry staple',
      timerTitle: 'Kitchen Timer',
      timerDefaultSubtitle: 'Start a timer for boiling, sautéing or baking',
      timerFollowingSubtitle: 'Timer:',
      timerPresets: [
        { min: 3, label: '3 min (sauté)' },
        { min: 5, label: '5 min (eggs)' },
        { min: 10, label: '10 min (pasta)' },
        { min: 15, label: '15 min (bake)' },
      ],
      stepsTitle: 'Cooking Instructions (Step-by-Step)',
      stepsCompleted: 'completed',
      chefTipTitle: "Chef's Secret Tip:",
      snapAnother: 'Snap another fridge',
      shareRecipe: 'Share / Copy Recipe',
      copiedFeedback: 'Recipe copied to clipboard!',
      printCard: 'Print kitchen recipe card',
      mysteryBoxBadge: '🏆 MasterChef Mystery Box Winner',
      servingsScaler: {
        label: 'Scale Servings:',
        servingsSuffix: 'servings',
        reset: 'Reset to default',
      },
      kitchenDisplay: {
        button: 'Kitchen Display',
        title: 'Kitchen Cooking Mode',
        wakeLockActive: 'Screen kept awake (WakeLock)',
        step: 'Step',
        of: 'of',
        exit: 'Exit Screen',
      },
      voiceChef: {
        badge: 'Hands-Free Cooking Mode',
        title: 'Voice Chef Assistant',
        start: 'Read Recipe Aloud',
        pause: 'Pause Voice',
        resume: 'Resume Voice',
        stop: 'Stop Voice',
        next: 'Next Step',
        prev: 'Previous',
        readingStep: 'Speaking step',
        completed: '🎉 You completed all steps! Bon appétit!',
        unsupported: 'Audio speech is not supported in this browser.',
      },
      shoppingList: {
        button: 'Smart Grocery List',
        title: 'Smart Grocery Checklist',
        subtitle: 'Detected in your fridge vs extra staples you might need to buy',
        inFridge: 'Already in your fridge (Ready)',
        pantryOrBuy: 'Pantry staples / Need to buy',
        copy: 'Copy List for WhatsApp / Notes',
        copied: 'Shopping list copied to clipboard!',
        close: 'Close',
      },
      sommelier: {
        badge: 'Master Sommelier AI',
        title: 'Curated Drink & Wine Pairing',
        tastingNotes: "Sommelier's Tasting Notes:",
      },
      savings: {
        title: 'Zero-Waste Financial & Eco Impact',
        homeCost: 'Cooked at home',
        restaurantCost: 'Restaurant price',
        foodSaved: 'Fresh food rescued',
        monthlyEstimate: 'Est. monthly savings',
      },
      mealPlan: {
        button: '3-Day Meal Plan',
        title: '3-Day Zero-Waste Meal Plan',
        subtitle: 'Utilize all ingredients in your fridge across 3 days with zero waste',
        breakfast: 'Breakfast',
        lunch: 'Lunch',
        dinner: 'Dinner',
        close: 'Close Plan',
      },
    },
    gallery: {
      badge: 'Culinary Inspiration',
      title: "What's Cooking Today?",
      subtitle: 'Real home-cooked meals made from everyday fridge contents. Discover dinner inspiration!',
      countLabel: 'tasty recipes',
      searchPlaceholder: 'Search by title or ingredient (e.g., omelet, cheese, tomatoes)...',
      categories: [
        { id: 'all', label: '✨ All meals' },
        { id: 'quick', label: '⏱️ Quick (< 15 min)' },
        { id: 'eggs', label: '🍳 Eggs & Cheese' },
        { id: 'pasta', label: '🍝 Pasta & Mains' },
        { id: 'healthy', label: '🥗 Healthy & Light' },
      ],
      noResultsTitle: 'No recipes found for this search',
      noResultsDesc: 'Try another keyword or reset the category filters.',
      viewRecipe: 'View Full Recipe',
      pagination: {
        showing: 'Showing',
        of: 'of',
        recipes: 'recipes',
        prev: 'Previous',
        next: 'Next',
        page: 'Page',
      },
    },
    guideModal: {
      badge: 'Culinary Guide',
      title: 'How ChefBot Works Its Kitchen Magic',
      subtitle: 'Your personal AI chef is engineered to save you time, cut grocery bills, and eliminate food waste.',
      step1Title: '1. Snap your open fridge',
      step1Desc:
        'Open your fridge doors wide. Capture produce, cheeses, sauces, and leftovers. No need to tidy up — the AI analyzes every corner!',
      step2Title: '2. Instant culinary analysis',
      step2Desc:
        'Our culinary AI maps flavors, balances nutrition, and creates a delicious recipe that prioritizes ingredients before they spoil.',
      step3Title: '3. Cook with exact measurements & chef tips',
      step3Desc:
        'Get precise weights, accurate stove heat levels, macro nutrients, a built-in kitchen timer, and a professional culinary trick.',
      zeroWasteTitle: 'Golden Rules for a Zero-Waste Kitchen:',
      zeroWasteTips: [
        'Have leftover eggs and cheese? The ultimate base for an omelet, frittata, or savory bake.',
        'Softening tomatoes or bell peppers? Sauté them into rich pasta sauce, shakshuka, or rustic stew.',
        'Cooked rice or roasted chicken leftovers? In 5 minutes they turn into restaurant-grade fried rice with a splash of soy sauce.',
      ],
      gotItButton: "Got it, let's cook! 👨‍🍳✨",
    },
    footer: {
      tagline: 'Your AI Culinary Kitchen Companion',
      zeroWasteBadge: 'Zero Food Waste 🥗',
    },
    inventory: {
      badge: 'Smart Fridge Shelf',
      title: 'Fridge & Pantry Inventory',
      subtitle: 'Track shelf life, mark items expiring soon, and cook a zero-waste meal with selected ingredients.',
      addItemPlaceholder: 'Add ingredient (e.g. feta cheese, chicken, bell peppers)...',
      addButton: 'Add',
      freshTag: 'Fresh',
      expiringTag: 'Rescue (1-2 days left)',
      rescuedTag: 'Rescued',
      selectedToCook: 'Selected for cooking:',
      cookWithSelected: 'Cook Zero-Waste Recipe from Selected Items 🍳',
      clearAll: 'Clear all',
      quickAdd: 'Quick add:',
      defaultItems: ['Fresh eggs', 'Feta cheese', 'Ripe tomatoes', 'Spring onion', 'Olive oil', 'Pasta', 'Mushrooms', 'Butter'],
      emptyState: 'Your fridge shelf is empty. Add a few staples above to track freshness and generate instant meals!',
      daysSuffix: 'd left',
      receipt: {
        title: 'AI Receipt-to-Fridge Scanner',
        subtitle: 'Snap your grocery receipt (Kam, Vero, Tinex, Stokomak...) to auto-fill your fridge with estimated shelf life.',
        cameraBtn: 'Snap Receipt',
        galleryBtn: 'Upload Receipt',
        scanning: 'Reading receipt...',
        scanningSteps: [
          '🧾 Scanning grocery lines & decoding store abbreviations...',
          '🥗 Filtering out bags & non-food items...',
          '⏳ Estimating smart fridge shelf-life days...',
        ],
        detectedTitle: 'Detected Groceries',
        addAllBtn: 'Add to Fridge',
        addedSuccess: 'items added to your fridge!',
        noItemsError: 'No edible grocery items could be read from this receipt. Try a clearer, well-lit photo.',
        cancelBtn: 'Cancel',
        daysSuffix: 'd shelf life',
      },
    },
    ratePlate: {
      badge: 'AI MasterChef Judge',
      title: 'Rate My Plate',
      subtitle: 'Finished cooking? Snap your plated meal and get a 1-10 MasterChef scorecard plus 2 restaurant pro tips!',
      dishNamePlaceholder: 'Optional dish name (e.g. Grilled Salmon, Musaka, Omelet...)',
      cameraBtn: 'Snap Plate',
      galleryBtn: 'Upload Photo',
      judgeBtn: 'Rate My Plate',
      judging: 'MasterChef Judge is inspecting...',
      judgingSteps: [
        '📸 Inspecting plating geometry & sear color...',
        '🎨 Evaluating sauce gloss & ingredient contrast...',
        '🏆 Calculating your 1-10 MasterChef scorecard...',
      ],
      overallScore: 'Chef Score',
      presentation: 'Presentation & Plating',
      doneness: 'Doneness & Texture',
      colorBalance: 'Color & Contrast',
      strengthsTitle: 'What Shines',
      proTipsTitle: '2 Restaurant Upgrades',
      rateAnother: 'Rate Another Dish',
      copyResult: 'Copy Score',
      copied: 'Copied!',
      historyTitle: 'Recent Plate Scores',
      noFoodWarning: 'No plated dish detected in this photo. Snap a clear photo of your food!',
      errorMsg: 'Could not evaluate the plate right now. Please try again.',
    },
    copilot: {
      badge: 'Live AI Kitchen Copilot',
      title: 'Ask the Chef',
      subtitle: 'Have a cooking question about substitutions, air fryer conversions, or diet tweaks? Ask in real-time!',
      placeholder: 'Ask anything culinary (e.g. Can I substitute butter with olive oil?)...',
      askButton: 'Ask Chef',
      thinking: 'Chef is thinking...',
      thinkingSteps: [
        '👨‍🍳 Chef is analyzing your culinary question...',
        '🥘 Checking cooking techniques, temperatures & exact ratios...',
        '✍️ Writing your detailed MasterChef answer...',
      ],
      suggestionsTitle: 'Popular kitchen questions:',
      chips: [
        '🔄 What can I substitute for eggs in baking?',
        '⏱️ Air fryer temperature & timing conversion',
        '🥑 How to reduce calories in everyday cooking?',
        '🍳 What goes best with fried eggs for breakfast?',
        '💡 Suggest a quick 10-minute homemade dessert'
      ],
      chefBadge: "Chef's Answer",
      youBadge: 'You asked',
      newChat: 'New Chat',
      historyButton: 'Saved Chats',
      historyTitle: 'Saved Conversations & Past Questions (Stored Locally)',
      historyEmpty: 'No saved conversations yet. Ask a question to start!',
      clearHistory: 'Clear all',
      deleteChat: 'Delete chat',
      messagesCount: 'messages',
    },
    workstation: {
      scannerTab: '📸 Fridge Scanner',
      inventoryTab: '🧊 Fridge & Receipts',
      spotlightBadge: 'Chef Spotlight of the Day',
      spotlightTitle: 'Gourmet Dish of the Day',
      spotlightSubtitle: 'Hand-picked from our 100 recipe catalog ready to cook with hands-free Voice Chef!',
      cookSpotlight: 'Cook this Recipe 👨‍🍳',
      activeRecipeActive: 'Active Recipe in Cooking Mode',
    },
  },
  mk: {
    nav: {
      brandSubtitle: 'Личен Шеф',
      cookbook: '100 Рецепти',
      howItWorks: 'Како работи?',
      favorites: 'Омилени',
      scanner: 'Скенер',
      studio: 'Кујнско Студио',
      inventory: 'Мој Фрижидер',
      ratePlate: 'Оцени Јадење',
      cookShortcut: 'Готви со Фрижидер 👨‍🍳',
    },
    hero: {
      badge: 'Паметен готвачки помошник во твојот џеб',
      titleLine1: 'Сликај го фрижидерот.',
      titleGradient: 'Готви како врвен шеф.',
      description:
        'Не се мисли што да зготвиш и не фрлај намирници. Направи фотографија од фрижидерот и добиј прецизен, вкусен рецепт со точни мерки за помалку од 20 минути.',
    },
    badges: {
      zeroWasteTitle: 'Нула отпад во кујната',
      zeroWasteDesc: 'Искористи ги сите свежи намирници и остатоци пред да им помине рокот.',
      quickTitle: 'Брзи оброци под 20 минути',
      quickDesc: 'Рецепти специјално оптимизирани за брза подготовка по напорниот ден.',
      precisionTitle: 'Точни грамажи и калории',
      precisionDesc: 'Точни количини за порција, комплетен нутритивен состав и кулинарски трикови.',
    },
    scanner: {
      headerBadge: 'Што имаш во фрижидер денес?',
      title: 'Направи фотографија од фрижидерот',
      subtitle: 'Шефот ќе ги препознае намирниците и ќе ти предложи совршен оброк без фрлање храна.',
      compressing: 'Се оптимизира сликата за анализа...',
      boxTitle: 'Отвори го фрижидерот и сликај',
      boxSubtitle: 'Опфати ги полиците, преградите и фиоките со зеленчук за најточен предлог',
      cameraButton: 'Сликај со камера',
      galleryButton: 'Прикачи од галерија',
      photoReady: 'Фрижидерот е спремен за анализа',
      changePhoto: 'Смени слика',
      deletePhoto: 'Бриши',
      mealTypeLabel: 'Каков оброк ти се јаде?',
      pantryLabel: 'Имаш ли нешто во шкаф/кујна што сакаш да го вклучиме? (Опционално)',
      pantryPlaceholder: 'пр. тестенини, ориз, кромид, лук, туна, леќа...',
      quickAddLabel: 'Брзо додади:',
      allergiesLabel: 'Алергии и безбедносни филтри (Опционално):',
      allergies: [
        { id: 'Gluten-Free', label: '🌾 Без глутен' },
        { id: 'Lactose-Free', label: '🥛 Без лактоза' },
        { id: 'Nut-Free', label: '🥜 Без јатки' },
        { id: 'Sugar-Free', label: '🍬 Без шеќер' },
      ],
      mic: {
        start: 'Диктирај со глас',
        listening: 'Слушам... зборувај сега',
        stop: 'Сопри слушање',
        unsupported: 'Препознавањето на глас не е поддржано во овој прелистувач',
      },
      mysteryBox: {
        toggle: '🎲 Режим „Таинствена кутија“',
        desc: 'Предизвикај го AI шефот да создаде гурманско MasterChef јадење од случајните остатоци!',
      },
      fitnessSliders: {
        title: 'Фитнес и калориски цели',
        maxCaloriesLabel: 'Лимит на калории',
        minProteinLabel: 'Мин. Протеини',
        caloriesSuffix: 'kcal',
        proteinSuffix: 'g протеин',
        reset: 'Ресетирај',
      },
      generateButton: 'Генерирај Рецепт од Фрижидерот',
      loadingSteps: [
        '📸 Шефот го скенира фрижидерот...',
        '🔍 Препознавање на свежите намирници на полиците...',
        '👨‍🍳 Комбинирање на вкусови и кулинарски техники...',
        '📝 Пресметка на точни грамажи и калории...',
        '✨ Твојот персонализиран рецепт е речиси готов!',
      ],
      mealTypes: [
        { id: '', label: '🍽️ Што било вкусно' },
        { id: 'Брз појадок', label: '🍳 Појадок' },
        { id: 'Вкусен семеен ручек', label: '🍲 Ручек' },
        { id: 'Лесна вечера', label: '🥗 Лесна вечера' },
        { id: 'Брзо под 15 минути', label: '⏱️ Брзо (< 15 мин)' },
        { id: 'Здраво и високопротеинско', label: '💪 Фитнес / Протеин' },
        { id: 'Кето со малку јаглехидрати', label: '🥑 Кето / Ниски јаглехидрати' },
        { id: 'Калориски дефицит', label: '🔥 Калориски дефицит' },
        { id: 'Посно', label: '🌿 Посно' },
      ],
      pantryStaples: ['Тестенини', 'Ориз', 'Кромид', 'Лук', 'Доматно пире', 'Маслинки', 'Леќа', 'Овесни снегулки'],
      invalidImageError: 'Ве молиме изберете валидна слика (JPG, PNG или слика од камера).',
      selectImageFirstError: 'Ве молиме прво сликајте го фрижидерот или изберете фотографија.',
      genericError: 'Се појави проблем при подготовката на рецептот. Обидете се повторно.',
    },
    recipe: {
      chefBadge: 'Свежо подготвен предлог од Шефот',
      homeSpecialty: 'Домашен специјалитет',
      saveMeal: 'Зачувај оброк',
      savedMeal: 'Во омилени',
      zeroWaste: 'Нула отпад во кујната',
      prepTime: 'Подготовка',
      cookTime: 'Готвење',
      servings: 'Порции',
      difficulty: 'Тежина',
      nutritionTitle: 'Нутритивен состав (по порција):',
      nutritionBalanced: 'Балансиран оброк',
      calories: 'Калории',
      protein: 'Протеини',
      carbs: 'Јаглехидрати',
      fats: 'Масти',
      ingredientsTitle: 'Потребни состојки и точни грамажи:',
      itemsCountSuffix: 'намирници',
      fromFridgeTag: 'Од фрижидер',
      fromPantryTag: 'Од шкаф',
      timerTitle: 'Кујнски Тајмер',
      timerDefaultSubtitle: 'Пушти тајмер за варење, динстање или печење',
      timerFollowingSubtitle: 'Следи:',
      timerPresets: [
        { min: 3, label: '3 мин (динстање)' },
        { min: 5, label: '5 мин (омлет)' },
        { min: 10, label: '10 мин (паста)' },
        { min: 15, label: '15 мин (печење)' },
      ],
      stepsTitle: 'Чекори за подготовка (чекор по чекор)',
      stepsCompleted: 'завршени',
      chefTipTitle: 'Таен совет од Шефот:',
      snapAnother: 'Сликај нов оброк',
      shareRecipe: 'Сподели / Копирај го рецептот',
      copiedFeedback: 'Рецептот е ископиран во clipboard!',
      printCard: 'Печати кујнска картичка',
      mysteryBoxBadge: '🏆 Победник на MasterChef Таинствена Кутија',
      servingsScaler: {
        label: 'Број на порции:',
        servingsSuffix: 'лица',
        reset: 'Врати на стандардно',
      },
      kitchenDisplay: {
        button: 'Кујнски Дисплеј',
        title: 'Режим на Готвење на Екран',
        wakeLockActive: 'Екранот останува буден (WakeLock)',
        step: 'Чекор',
        of: 'од',
        exit: 'Излези од екранот',
      },
      voiceChef: {
        badge: 'Режим за готвење со слободни раце',
        title: 'Гласовен Шеф Асистент',
        start: 'Пушти гласовно читање',
        pause: 'Паузирај глас',
        resume: 'Продолжи глас',
        stop: 'Сопри глас',
        next: 'Следен чекор',
        prev: 'Претходен',
        readingStep: 'Се чита чекор',
        completed: '🎉 Сите чекори за готвење се завршени! Добар апетит!',
        unsupported: 'Гласовната синтеза не е поддржана во овој прелистувач.',
      },
      shoppingList: {
        button: 'Паметна Шопинг Листа',
        title: 'Паметен список за пазарење',
        subtitle: 'Што веќе имаш во фрижидер наспроти дополнителни намирници што ти требаат',
        inFridge: 'Веќе имаш во фрижидер (Подготвено)',
        pantryOrBuy: 'Потребни намирници / Шкаф',
        copy: 'Копирај за WhatsApp / Белешки',
        copied: 'Шопинг листата е ископирана во clipboard!',
        close: 'Затвори',
      },
      sommelier: {
        badge: 'AI Сомелиер Препорака',
        title: 'Препорачан пијалак & вино',
        tastingNotes: 'Зошто одговара со јадењето:',
      },
      savings: {
        title: 'Заштеда на пари и храна',
        homeCost: 'Домашно зготвено',
        restaurantCost: 'Во ресторан',
        foodSaved: 'Спасена храна',
        monthlyEstimate: 'Месечна заштеда',
      },
      mealPlan: {
        button: '3-дневен план',
        title: '3-дневен нула-отпад план за оброци',
        subtitle: 'Искористи ја секоја намирница од фрижидерот за 3 дена без фрлање храна',
        breakfast: 'Појадок',
        lunch: 'Ручек',
        dinner: 'Вечера',
        close: 'Затвори план',
      },
    },
    gallery: {
      badge: 'Кулинарска Инспирација',
      title: 'Што се крчка денес?',
      subtitle: 'Вистински оброци направени од она што луѓето го имале во својот фрижидер. Најди инспирација за денешниот ручек!',
      countLabel: 'вкусни рецепти',
      searchPlaceholder: 'Пребарувај по назив или состојка (пр. омлет, сирење, домати)...',
      categories: [
        { id: 'all', label: '✨ Сите оброци' },
        { id: 'quick', label: '⏱️ Брзи (< 15 мин)' },
        { id: 'eggs', label: '🍳 Со јајца и сирење' },
        { id: 'pasta', label: '🍝 Паста & ручеци' },
        { id: 'healthy', label: '🥗 Здраво & лесно' },
      ],
      noResultsTitle: 'Не се пронајдени рецепти за ова пребарување',
      noResultsDesc: 'Обидете се со друг збор или ресетирајте ги филтрите.',
      viewRecipe: 'Види цел рецепт',
      pagination: {
        showing: 'Прикажани',
        of: 'од',
        recipes: 'рецепти',
        prev: 'Претходна',
        next: 'Следна',
        page: 'Страна',
      },
    },
    guideModal: {
      badge: 'Кулинарски Водич',
      title: 'Како ChefBot прави магија во твојата кујна?',
      subtitle: 'Твојот дигитален главен шеф-готвач е создаден да ти заштеди време, пари и да стави крај на фрлањето храна.',
      step1Title: '1. Сликај го отворениот фрижидер',
      step1Desc:
        'Отвори го фрижидерот широко. Сликата опфаќа зеленчук, сирења, сосови и остатоци од претходни јадења. Не мора сѐ да биде наредено совршено – AI го гледа секој агол!',
      step2Title: '2. AI кулинарска анализа во секунда',
      step2Desc:
        'Нашиот готвачки алгоритам ги мапира состојките, пресметува компатибилност на вкусови и смислува оброк што максимално ќе ги искористи намирниците пред да им помине рокот.',
      step3Title: '3. Готви со точни мерки и таен совет',
      step3Desc:
        'Добиваш точни грамажи, време на термичка обработка, калории и макронутриенти, интерактивни чекори за штиклирање додека готвиш и професионален кулинарски трик!',
      zeroWasteTitle: 'Златни правила за нула отпад во кујната:',
      zeroWasteTips: [
        'Имаш малку сирење и јајца? Совршена основа за омлет, фритата или солени мафини.',
        'Омекнати домати или пиперки? Идеални за сос за паста, манџа или селско сатараш јадење.',
        'Остатоци од варен ориз или пилешко? За 5 минути се претвораат во пржен ориз на тава со малку соја сос.',
      ],
      gotItButton: 'Сфатив, да готвам! 👨‍🍳✨',
    },
    footer: {
      tagline: 'Твојот дигитален готвачки помошник',
      zeroWasteBadge: 'Нула отпад во кујната 🥗',
    },
    inventory: {
      badge: 'Интелигентен Шпајз',
      title: 'Инвентар на Твојот Фрижидер',
      subtitle: 'Следи ги роковите на траење и зготви оброк со намирниците што треба да се искористат денес.',
      addItemPlaceholder: 'Додај намирница (пр. кашкавал, пилешко, печурки)...',
      addButton: 'Додај',
      freshTag: 'Свежо',
      expiringTag: 'Спаси го (1-2 дена)',
      rescuedTag: 'Спасено',
      selectedToCook: 'Селектирани за готвење:',
      cookWithSelected: 'Зготви оброк од селектираните намирници 🍳',
      clearAll: 'Исчисти',
      quickAdd: 'Брзо додај:',
      defaultItems: ['Јајца', 'Кравјо сирење', 'Домати', 'Млад кромид', 'Маслиново масло', 'Паста', 'Печурки', 'Путер'],
      emptyState: 'Вашиот фрижидер е празен. Додајте неколку намирници погоре за да ги следите роковите и да генерирате оброци!',
      daysSuffix: 'д. рок',
      receipt: {
        title: 'AI Скенер на Фискална Сметка',
        subtitle: 'Сликај фискална од маркет (Кам, Веро, Тинекс, Стокомак...) за автоматски да го наполниш фрижидерот со рокови.',
        cameraBtn: 'Сликај Фискална',
        galleryBtn: 'Прикачи Сметка',
        scanning: 'Се чита сметката...',
        scanningSteps: [
          '🧾 Ги читам редовите и ги дешифрирам кратенките од маркетот...',
          '🥗 Ги издвојувам само прехранбените производи...',
          '⏳ Пресметувам паметни рокови на траење за во фрижидер...',
        ],
        detectedTitle: 'Пронајдени Намирници',
        addAllBtn: 'Додај во Фрижидер',
        addedSuccess: 'намирници се додадени во фрижидерот!',
        noItemsError: 'Не се пронајдени читливи прехранбени производи на сликата. Обиди се со појасна слика.',
        cancelBtn: 'Откажи',
        daysSuffix: 'дена рок',
      },
    },
    ratePlate: {
      badge: 'AI MasterChef Жири',
      title: 'Оцени го Моето Јадење',
      subtitle: 'Го зготви оброкот? Сликај ја чинијата и добиј оценка од 1 до 10, забавен коментар и 2 ресторански трика!',
      dishNamePlaceholder: 'Име на јадењето (опционално, пр. Лосос, Мусака, Омлет...)',
      cameraBtn: 'Сликај Чинија',
      galleryBtn: 'Прикачи Слика',
      judgeBtn: 'Оцени го Јадењето',
      judging: 'MasterChef жирито оценува...',
      judgingSteps: [
        '📸 Ја анализирам презентацијата и запеченоста на храната...',
        '🎨 Ги проверувам сјајот на сосот и контрастот на боите...',
        '🏆 Ја пресметувам твојата оценка од 1 до 10...',
      ],
      overallScore: 'Оценка од Шефот',
      presentation: 'Презентација & Сервирање',
      doneness: 'Запеченост & Текстура',
      colorBalance: 'Баланс на Бои',
      strengthsTitle: 'Што е Топ',
      proTipsTitle: '2 Ресторански Трика',
      rateAnother: 'Оцени Друго Јадење',
      copyResult: 'Копирај Оценка',
      copied: 'Копирано!',
      historyTitle: 'Последни Оценети Чинии',
      noFoodWarning: 'На сликата не е препознаено јадење. Сликај ја чинијата со храна одблиску!',
      errorMsg: 'Во моментов не успеавме да ја оцениме сликата. Обиди се повторно.',
    },
    copilot: {
      badge: 'AI Кулинарски Копилот во Живо',
      title: 'Прашај го Шефот',
      subtitle: 'Имаш прашање за замена на состојка, време на печење, air fryer или прилагодување на калории?',
      placeholder: 'Прашај било што за готвењето (пр. Со што да заменам путер?)...',
      askButton: 'Прашај',
      thinking: 'Шефот размислува...',
      thinkingSteps: [
        '👨‍🍳 Шефот го анализира твоето кулинарско прашање...',
        '🥘 Проверува техники, температури и точни соодноси...',
        '✍️ Го пишува деталниот одговор за тебе...',
      ],
      suggestionsTitle: 'Чести прашања:',
      chips: [
        '🔄 Со што можам да заменам јајца во печива?',
        '⏱️ Колку време и степени се пече во Air Fryer?',
        '🥑 Како да готвам со помалку калории секој ден?',
        '🍳 Што оди најдобро со пржени јајца за појадок?',
        '💡 Предложи ми брз домашен десерт за 10 минути'
      ],
      chefBadge: 'Одговор од Шефот',
      youBadge: 'Твое прашање',
      newChat: 'Нов муабет',
      historyButton: 'Стари муабети',
      historyTitle: 'Зачувани муабети и претходни прашања (во твојот прелистувач)',
      historyEmpty: 'Сѐ уште немаш зачувани прашања. Постави прашање погоре!',
      clearHistory: 'Избриши сѐ',
      deleteChat: 'Избриши муабет',
      messagesCount: 'пораки',
    },
    workstation: {
      scannerTab: '📸 Скенирај Фрижидер',
      inventoryTab: '🧊 Фрижидер & Фискална',
      spotlightBadge: 'Препорачан Шеф Избор на Денот',
      spotlightTitle: 'Гурманско Јадење на Денот',
      spotlightSubtitle: 'Одбрано од нашиот каталог од 100 рецепти подготвено за готвење со гласовен асистент!',
      cookSpotlight: 'Отвори и Готви го овој Рецепт 👨‍🍳',
      activeRecipeActive: 'Активен Рецепт за Готвење',
    },
  },
};
