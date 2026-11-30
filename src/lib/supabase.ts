import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { GeneratedRecipe } from '@/types/recipe';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

// Fallback in-memory storage for development / when Supabase keys are not set yet
let localMemoryRecipes: GeneratedRecipe[] = [
  {
    id: 'mock-1',
    recipe_title: 'Кремаст селски омлет со зеленчук и сирење',
    short_description: 'Брз и неодолив појадок инспириран од јајца, домашно сирење и свежа пиперка.',
    detected_ingredients: ['Јајца', 'Краве сирење', 'Црвена пиперка', 'Домати', 'Млад кромид'],
    additional_ingredients: ['Маслиново масло', 'Морска сол', 'Црн бибер'],
    prep_time: '10 мин',
    cook_time: '10 мин',
    difficulty: 'Лесно',
    servings: '2 лица',
    calories: '~340 kcal',
    instructions: [
      'Исечкајте ги пиперката и младиот кромид на ситно.',
      'Загрејте масло во тава и запржете го зеленчукот 3-4 минути.',
      'Изматете ги јајцата со сол и бибер и прелијте врз зеленчукот.',
      'Одозгора издробете сирење, покријте со капак 2 минути и послужете.'
    ],
    chef_tip: 'За екстра воздушест омлет, додајте лажица ладна минерална вода при матењето.',
    image_url: 'https://images.unsplash.com/photo-1510693206972-df098062cb71?auto=format&fit=crop&w=600&q=80',
    created_at: new Date(Date.now() - 1000 * 60 * 30).toISOString(),
  },
  {
    id: 'mock-2',
    recipe_title: 'Медитеранска паста со домати, маслинки и лук',
    short_description: 'Прекрасен ручек за 15 минути користејќи зрели домати, маслинки и сушено оригано.',
    detected_ingredients: ['Домати', 'Маслинки', 'Лук', 'Магдонос'],
    additional_ingredients: ['Шпагети / Макарони', 'Маслиново масло', 'Сол'],
    prep_time: '5 мин',
    cook_time: '12 мин',
    difficulty: 'Лесно',
    servings: '3 лица',
    calories: '~420 kcal',
    instructions: [
      'Сварете ги тестенините во посолена зовриена вода.',
      'Во тава пропржете ситно сечкан лук на маслиново масло околу 1 минута.',
      'Додајте сечкани домати и маслинки и динстајте додека не се создаде сос.',
      'Измешајте ја пастата со сосот и декорирајте со свеж магдонос.'
    ],
    chef_tip: 'Зачувајте пола шолја од водата во која се вареше пастата и додајте ја во сосот за свиленкаста текстура.',
    image_url: 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=600&q=80',
    created_at: new Date(Date.now() - 1000 * 60 * 120).toISOString(),
  }
];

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
    localMemoryRecipes = [memoryRecipe, ...localMemoryRecipes];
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
      localMemoryRecipes = [memoryRecipe, ...localMemoryRecipes];
      return { saved: true, id: memoryRecipe.id };
    }

    return { saved: true, id: data?.id };
  } catch (err) {
    console.error('Unexpected error saving recipe:', err);
    return { saved: false };
  }
}

/**
 * Fetches recent recipes from Supabase or fallback memory
 */
export async function fetchRecentRecipes(limit: number = 12): Promise<GeneratedRecipe[]> {
  const supabase = getSupabaseClient();

  if (!supabase) {
    return localMemoryRecipes.slice(0, limit);
  }

  try {
    const { data, error } = await supabase
      .from('fridge_recipes')
      .select('*')
      .order('created_at', { ascending: false })
      .limit(limit);

    if (error || !data || data.length === 0) {
      return localMemoryRecipes.slice(0, limit);
    }

    return data as GeneratedRecipe[];
  } catch (e) {
    console.error('Failed to fetch recipes:', e);
    return localMemoryRecipes.slice(0, limit);
  }
}
