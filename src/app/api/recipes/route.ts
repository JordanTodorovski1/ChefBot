import { NextRequest, NextResponse } from 'next/server';
import { fetchRecentRecipes } from '@/lib/supabase';

export async function GET(req: NextRequest) {
  try {
    const limit = parseInt(req.nextUrl.searchParams.get('limit') || '120', 10);

    const recipes = await fetchRecentRecipes(limit);
    return NextResponse.json({
      success: true,
      total: recipes.length,
      recipes,
    });
  } catch (error: any) {
    if (error?.digest?.startsWith?.('NEXT_')) {
      throw error;
    }
    console.error('API /api/recipes error:', error);
    return NextResponse.json(
      { success: false, recipes: [], message: error?.message || 'Грешка при вчитување на рецептите.' },
      { status: 500 }
    );
  }
}
