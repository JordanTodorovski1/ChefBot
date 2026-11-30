export interface DetailedIngredient {
  item: string;
  amount: string; // e.g. "3 pieces", "150g", "1 tbsp"
  fromFridge: boolean; // whether directly detected in fridge or a pantry staple
}

export interface RecipeNutrition {
  calories: string;
  protein: string;
  carbs: string;
  fats: string;
}

export interface DrinkPairing {
  type: 'wine' | 'cocktail' | 'non-alcoholic' | 'beer' | 'tea' | 'mocktail' | string;
  title: string;
  description: string;
  pairing_notes: string;
}

export interface CostSavings {
  home_cost: string; // e.g. "$3.20" or "150 ден."
  restaurant_cost: string; // e.g. "$16.00" or "580 ден."
  food_saved_grams: string; // e.g. "450g"
  monthly_estimate: string; // e.g. "$75" or "5.400 ден."
}

export interface MealPlanDay {
  day: string; // e.g. "Day 1 / Ден 1"
  breakfast: string;
  lunch: string;
  dinner: string;
}

export interface GeneratedRecipe {
  id?: string;
  recipe_title: string;
  short_description: string;
  detected_ingredients: string[];
  additional_ingredients: string[];
  detailed_ingredients?: DetailedIngredient[];
  prep_time: string;
  cook_time: string;
  difficulty: 'Лесно' | 'Средно' | 'Напредно' | string;
  servings: string;
  calories?: string;
  nutrition?: RecipeNutrition;
  instructions: string[];
  chef_tip: string;
  drink_pairing?: DrinkPairing;
  cost_savings?: CostSavings;
  meal_plan?: MealPlanDay[];
  allergens_free?: string[];
  is_mystery_box?: boolean;
  mystery_box_badge?: string;
  image_url?: string;
  created_at?: string;
}

export interface GenerateRecipeRequestOptions {
  dietaryPreference?: string;
  extraIngredients?: string;
  allergies?: string[];
  maxCalories?: number;
  minProtein?: number;
  isMysteryBox?: boolean;
  lang?: 'en' | 'mk';
}

export interface GenerateRecipeApiResponse {
  success: boolean;
  recipe: GeneratedRecipe;
  savedToDatabase: boolean;
  message?: string;
  isMock?: boolean;
}
