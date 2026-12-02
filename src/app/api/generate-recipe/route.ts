import { NextRequest, NextResponse } from 'next/server';
import { analyzeFridgeAndGenerateRecipe } from '@/lib/gemini';
import { uploadFridgeImage, saveRecipeToDatabase } from '@/lib/supabase';
import { GeneratedRecipe } from '@/types/recipe';

export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const imageFile = formData.get('image') as File | null;
    const dietaryPreference = (formData.get('dietaryPreference') as string) || '';
    const extraIngredients = (formData.get('extraIngredients') as string) || '';
    const allergiesRaw = (formData.get('allergies') as string) || '';
    let allergies: string[] = [];
    if (allergiesRaw) {
      try {
        allergies = JSON.parse(allergiesRaw);
      } catch {
        allergies = allergiesRaw.split(',').map((s) => s.trim()).filter(Boolean);
      }
    }
    const maxCaloriesRaw = formData.get('maxCalories') as string;
    const maxCalories = maxCaloriesRaw ? parseInt(maxCaloriesRaw, 10) : undefined;
    const minProteinRaw = formData.get('minProtein') as string;
    const minProtein = minProteinRaw ? parseInt(minProteinRaw, 10) : undefined;
    const isMysteryBox = formData.get('isMysteryBox') === 'true';

    const lang = ((formData.get('lang') as string) === 'mk' ? 'mk' : 'en') as 'en' | 'mk';

    if (!imageFile) {
      return NextResponse.json(
        { success: false, message: lang === 'mk' ? 'Не е испратена слика од фрижидерот.' : 'No fridge image was provided.' },
        { status: 400 }
      );
    }

    const mimeType = imageFile.type || 'image/jpeg';
    const arrayBuffer = await imageFile.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const imageBase64 = buffer.toString('base64');

    // 1. Upload to Supabase Storage (if configured)
    let imageUrl = await uploadFridgeImage(buffer, mimeType);

    // If no Supabase storage URL, create a data URL for UI display
    if (!imageUrl) {
      imageUrl = `data:${mimeType};base64,${imageBase64}`;
    }

    // 2. Call Gemini AI Vision model
    const { recipe, isMock } = await analyzeFridgeAndGenerateRecipe(imageBase64, mimeType, {
      dietaryPreference,
      extraIngredients,
      allergies,
      maxCalories,
      minProtein,
      isMysteryBox,
      lang,
    });

    // 3. Attach the image URL
    const recipeToSave: GeneratedRecipe = {
      ...recipe,
      image_url: imageUrl,
      created_at: new Date().toISOString(),
    };

    // 4. Save to Database
    const saveResult = await saveRecipeToDatabase(recipeToSave);
    if (saveResult.id) {
      recipeToSave.id = saveResult.id;
    }

    return NextResponse.json({
      success: true,
      recipe: recipeToSave,
      savedToDatabase: saveResult.saved,
      isMock,
      message: isMock
        ? lang === 'mk'
          ? '⚠️ Прикажан е демо рецепт бидејќи GEMINI_API_KEY сѐ уште не е внесен во .env.local'
          : '⚠️ Showing demo recipe because GEMINI_API_KEY is not configured.'
        : lang === 'mk'
          ? 'Рецептот е успешно генериран и зачуван во базата!'
          : 'Recipe generated and saved successfully!',
    });
  } catch (error: any) {
    if (error?.digest?.startsWith?.('NEXT_')) {
      throw error;
    }
    console.error('API /api/generate-recipe error:', error);
    return NextResponse.json(
      {
        success: false,
        message: error?.message || 'An error occurred while analyzing the fridge photo.',
      },
      { status: 500 }
    );
  }
}
