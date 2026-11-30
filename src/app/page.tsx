'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { UploadSection } from '@/components/UploadSection';
import { RecipeCard } from '@/components/RecipeCard';
import { CommunityFeed } from '@/components/CommunityFeed';
import { CookingGuideModal } from '@/components/CookingGuideModal';
import { GeneratedRecipe } from '@/types/recipe';
import { Sparkles, Utensils, Heart, Leaf, Clock, ChefHat, CheckCircle2 } from 'lucide-react';

export default function Home() {
  const [activeRecipe, setActiveRecipe] = useState<GeneratedRecipe | null>(null);
  const [isMock, setIsMock] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [communityRecipes, setCommunityRecipes] = useState<GeneratedRecipe[]>([]);
  const [loadingCommunity, setLoadingCommunity] = useState<boolean>(true);
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<string[]>([]);

  // Load favorites from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem('chefbot_favorites');
      if (saved) {
        setFavorites(JSON.parse(saved));
      }
    } catch (e) {
      console.warn('Could not load favorites from localStorage', e);
    }
  }, []);

  const toggleFavorite = (recipe: GeneratedRecipe) => {
    const key = recipe.id || recipe.recipe_title;
    setFavorites((prev) => {
      let updated: string[];
      if (prev.includes(key)) {
        updated = prev.filter((k) => k !== key);
      } else {
        updated = [key, ...prev];
      }
      try {
        localStorage.setItem('chefbot_favorites', JSON.stringify(updated));
      } catch (e) {
        console.warn('Could not save favorite', e);
      }
      return updated;
    });
  };

  // Fetch recent recipes from API on load
  const loadRecentRecipes = async () => {
    try {
      setLoadingCommunity(true);
      const res = await fetch('/api/recipes?limit=15');
      const data = await res.json();
      if (data.success && data.recipes) {
        setCommunityRecipes(data.recipes);
      }
    } catch (e) {
      console.error('Failed to load recent recipes:', e);
    } finally {
      setLoadingCommunity(false);
    }
  };

  useEffect(() => {
    loadRecentRecipes();
  }, []);

  const handleRecipeGenerated = (recipe: GeneratedRecipe, mockState: boolean) => {
    setActiveRecipe(recipe);
    setIsMock(mockState);
    // Add the newly created recipe to the community feed at top
    setCommunityRecipes((prev) => [recipe, ...prev]);

    // Smoothly scroll to the recipe card
    setTimeout(() => {
      window.scrollTo({ top: 380, behavior: 'smooth' });
    }, 150);
  };

  const handleReset = () => {
    setActiveRecipe(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const scrollToGallery = () => {
    const el = document.getElementById('community-gallery');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col font-sans selection:bg-orange-500 selection:text-white">
      {/* Navbar */}
      <Navbar
        onOpenGuide={() => setIsGuideOpen(true)}
        onScrollToGallery={scrollToGallery}
        favoritesCount={favorites.length}
        onOpenFavorites={scrollToGallery}
      />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
        {/* Culinary Hero Section */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 text-xs font-bold border border-orange-200 dark:border-orange-800/80 shadow-xs">
            <ChefHat className="w-4 h-4 text-orange-600" />
            <span>Паметен готвачки помошник во твојот џеб</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.15]">
            Сликај го фрижидерот. <br />
            <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 bg-clip-text text-transparent">
              Готви како врвен шеф.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-lg mx-auto leading-relaxed">
            Не се мисли што да зготвиш и не фрлај намирници. Направи фотографија од фрижидерот и добиј прецизен, вкусен рецепт со точни мерки за помалку од 20 минути.
          </p>
        </div>

        {/* Upload or Active Recipe */}
        <div className="max-w-2xl mx-auto">
          {activeRecipe ? (
            <RecipeCard
              recipe={activeRecipe}
              isMock={isMock}
              onReset={handleReset}
              isFavorite={favorites.includes(activeRecipe.id || activeRecipe.recipe_title)}
              onToggleFavorite={toggleFavorite}
            />
          ) : (
            <UploadSection
              onRecipeGenerated={handleRecipeGenerated}
              isLoading={isLoading}
              setIsLoading={setIsLoading}
            />
          )}
        </div>

        {/* Real Culinary Value Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto pt-6 border-t border-zinc-200 dark:border-zinc-800 text-center">
          <div className="p-4 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 shadow-xs">
            <div className="w-10 h-10 rounded-2xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 mx-auto flex items-center justify-center mb-2.5">
              <Leaf className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-1">
              Нула отпад во кујната
            </h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Искористи ги сите свежи намирници и остатоци пред да им помине рокот.
            </p>
          </div>

          <div className="p-4 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 shadow-xs">
            <div className="w-10 h-10 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 mx-auto flex items-center justify-center mb-2.5">
              <Clock className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-1">
              Брзи оброци под 20 минути
            </h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Рецепти специјално оптимизирани за брза подготовка по напорниот ден.
            </p>
          </div>

          <div className="p-4 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 shadow-xs">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 mx-auto flex items-center justify-center mb-2.5">
              <Utensils className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-1">
              Точни грамажи и совети
            </h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              Точни количини за порција, нутритивни вредности и кулинарски трикови.
            </p>
          </div>
        </div>

        {/* Culinary Inspiration Feed */}
        <CommunityFeed
          recipes={communityRecipes}
          isLoading={loadingCommunity}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onSelectRecipe={(recipe) => {
            setActiveRecipe(recipe);
            window.scrollTo({ top: 380, behavior: 'smooth' });
          }}
        />
      </main>

      {/* Footer - Culinary & Polished */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8 bg-white dark:bg-zinc-950 text-center text-xs text-zinc-500">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 font-medium">
            <span>ChefBot</span>
            <span>•</span>
            <span>Твојот дигитален готвачки помошник</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline ml-1" />
          </div>
          <div className="text-zinc-400 flex items-center gap-4">
            <button
              onClick={() => setIsGuideOpen(true)}
              className="hover:text-orange-600 transition-colors cursor-pointer"
            >
              Како работи
            </button>
            <button
              onClick={scrollToGallery}
              className="hover:text-orange-600 transition-colors cursor-pointer"
            >
              Книга со рецепти
            </button>
            <span>Нула отпад во кујната 🥗</span>
          </div>
        </div>
      </footer>

      {/* Cooking Guide Modal (Zero Waste & Culinary Guide) */}
      <CookingGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
      />
    </div>
  );
}
