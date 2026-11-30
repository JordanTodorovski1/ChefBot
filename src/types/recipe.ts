export interface DetailedIngredient {
  item: string;
  amount: string; // пр. "3 парчиња", "150g", "1 лажица"
  fromFridge: boolean; // дали е директно од фрижидерот или зачин од кујна
}

export interface RecipeNutrition {
  calories: string;
  protein: string;
  carbs: string;
  fats: string;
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
  image_url?: string;
  created_at?: string;
}

export interface GenerateRecipeRequestOptions {
  dietaryPreference?: string;
  extraIngredients?: string;
  lang?: 'en' | 'mk';
}

export interface GenerateRecipeApiResponse {
  success: boolean;
  recipe: GeneratedRecipe;
  savedToDatabase: boolean;
  message?: string;
  isMock?: boolean;
}
