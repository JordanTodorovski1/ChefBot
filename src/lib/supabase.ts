import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { GeneratedRecipe } from '@/types/recipe';
import { PREDEFINED_RECIPES } from '@/lib/predefinedRecipes';
import { PREDEFINED_RECIPES_EN } from '@/lib/predefinedRecipesEn';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// In-memory store for newly generated user recipes (outside the predefined catalog)
let customMemoryRecipes: GeneratedRecipe[] = [];

export function getSupabaseClient(): SupabaseClient | null {
  if (!supabaseUrl || !supabaseKey || supabaseUrl.trim() === '' || supabaseKey.trim() === '') {
    return null;
  }
  try {
    return createClient(supabaseUrl, supabaseKey);
  } catch (e) {
    console.error('Supabase init error:', e);
    return null;
  }
}

/**
 * Uploads an image buffer or base64 to Supabase storage bucket 'fridge-images'
 */
export async function uploadFridgeImage(
  buffer: Buffer,
  mimeType: string,
  filenamePrefix: string = 'fridge'
): Promise<string | null> {
  const supabase = getSupabaseClient();
  if (!supabase) {
    return null;
  }

  try {
    const ext = mimeType.includes('png') ? 'png' : mimeType.includes('webp') ? 'webp' : 'jpg';
    const filename = `${filenamePrefix}-${Date.now()}-${Math.random().toString(36).substring(2, 8)}.${ext}`;
    const filePath = `uploads/${filename}`;

    const { error: uploadError } = await supabase.storage
      .from('fridge-images')
      .upload(filePath, buffer, {
        contentType: mimeType,
        upsert: false,
      });

    if (uploadError) {
      console.warn('Supabase image upload warning:', uploadError.message);
      return null;
    }

    const { data: publicUrlData } = supabase.storage
      .from('fridge-images')
      .getPublicUrl(filePath);

    return publicUrlData?.publicUrl || null;
  } catch (error) {
    console.error('Failed to upload image to Supabase:', error);
    return null;
  }
}

/**
 * Saves a recipe record to the Supabase database
 */
export async function saveRecipeToDatabase(recipe: GeneratedRecipe): Promise<{ saved: boolean; id?: string }> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    // Save to local in-memory store so it appears in the feed
    const memoryRecipe: GeneratedRecipe = {
      ...recipe,
      id: `local-${Date.now()}`,
      created_at: new Date().toISOString(),
    };
    customMemoryRecipes = [memoryRecipe, ...customMemoryRecipes];
    return { saved: true, id: memoryRecipe.id };
  }

  try {
    const { data, error } = await supabase
      .from('fridge_recipes')
      .insert({
        recipe_title: recipe.recipe_title,
        short_description: recipe.short_description,
        detected_ingredients: recipe.detected_ingredients,
        additional_ingredients: recipe.additional_ingredients,
        prep_time: recipe.prep_time,
        cook_time: recipe.cook_time,
        difficulty: recipe.difficulty,
        servings: recipe.servings,
        calories: recipe.calories,
        instructions: recipe.instructions,
        chef_tip: recipe.chef_tip,
        image_url: recipe.image_url,
      })
      .select('id')
      .single();

    if (error) {
      console.error('Error inserting into fridge_recipes:', error);
      // Fallback to in-memory
      const memoryRecipe: GeneratedRecipe = {
        ...recipe,
        id: `local-${Date.now()}`,
        created_at: new Date().toISOString(),
      };
      customMemoryRecipes = [memoryRecipe, ...customMemoryRecipes];
      return { saved: true, id: memoryRecipe.id };
    }

    return { saved: true, id: data?.id };
  } catch (err) {
    console.error('Unexpected error saving recipe:', err);
    return { saved: false };
  }
}

/**
 * Fetches recent recipes from Supabase combined with the language-matched predefined 100-recipe catalog
 */
export async function fetchRecentRecipes(
  limit: number = 120,
  lang: 'en' | 'mk' = 'en'
): Promise<GeneratedRecipe[]> {
  const catalog = lang === 'mk' ? PREDEFINED_RECIPES : PREDEFINED_RECIPES_EN;
  const fallbackCombined = [...customMemoryRecipes, ...catalog].slice(0, limit);

  const supabase = getSupabaseClient();
  if (!supabase) {
    return fallbackCombined;
  }

  try {
    const { data, error } = await supabase
      .from('fridge_recipes')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error || !data || data.length === 0) {
      return fallbackCombined;
    }

    // Exclude any predefined-ID records that might be stored in DB in the wrong language
    const nonPredefined = data.filter((d) => !String(d.id || '').startsWith('predefined-'));
    const combined = [
      ...nonPredefined,
      ...customMemoryRecipes,
      ...catalog.filter((p) => !nonPredefined.some((d) => d.id === p.id)),
    ];
    return combined.slice(0, limit) as GeneratedRecipe[];
  } catch (e) {
    console.error('Failed to fetch recipes:', e);
    return fallbackCombined;
  }
}
