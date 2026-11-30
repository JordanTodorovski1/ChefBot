'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { UploadSection } from '@/components/UploadSection';
import { RecipeCard } from '@/components/RecipeCard';
import { CommunityFeed } from '@/components/CommunityFeed';
import { CookingGuideModal } from '@/components/CookingGuideModal';
import { GeneratedRecipe } from '@/types/recipe';
import { Language, translations } from '@/lib/i18n';
import { ChefHat, Leaf, Clock, Utensils, Heart } from 'lucide-react';

export default function Home() {
  const [activeRecipe, setActiveRecipe] = useState<GeneratedRecipe | null>(null);
  const [isMock, setIsMock] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [communityRecipes, setCommunityRecipes] = useState<GeneratedRecipe[]>([]);
  const [loadingCommunity, setLoadingCommunity] = useState<boolean>(true);
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<string[]>([]);

  // Default Language: English ('en')
  const [lang, setLang] = useState<Language>('en');

  // Theme: 'dark' by default with instant toggle to 'light'
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  // Load language and theme from localStorage on client mount
  useEffect(() => {
    try {
      // 1. Language preference
      const savedLang = localStorage.getItem('chefbot_lang') as Language | null;
      if (savedLang === 'mk' || savedLang === 'en') {
        setLang(savedLang);
      }

      // 2. Theme preference
      const savedTheme = localStorage.getItem('chefbot_theme') as 'light' | 'dark' | null;
      if (savedTheme === 'light' || savedTheme === 'dark') {
        setTheme(savedTheme);
        if (savedTheme === 'dark') {
          document.documentElement.classList.add('dark');
        } else {
          document.documentElement.classList.remove('dark');
        }
      } else {
        // Default to dark theme for modern culinary aesthetic
        document.documentElement.classList.add('dark');
      }

      // 3. Favorites
      const savedFavs = localStorage.getItem('chefbot_favorites');
      if (savedFavs) {
        setFavorites(JSON.parse(savedFavs));
      }
    } catch (e) {
      console.warn('LocalStorage error on mount:', e);
    }
  }, []);

  const toggleLang = (newLang: Language) => {
    setLang(newLang);
    try {
      localStorage.setItem('chefbot_lang', newLang);
    } catch (e) {
      console.warn('Could not save language preference:', e);
    }
  };

  const toggleTheme = () => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(nextTheme);
    if (nextTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    try {
      localStorage.setItem('chefbot_theme', nextTheme);
    } catch (e) {
      console.warn('Could not save theme preference:', e);
    }
  };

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

  const loadRecentRecipes = async () => {
    try {
      setLoadingCommunity(true);
      const res = await fetch('/api/recipes?limit=120');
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
    setCommunityRecipes((prev) => [recipe, ...prev]);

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

  const t = translations[lang];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col font-sans selection:bg-orange-500 selection:text-white transition-colors duration-200">
      {/* Navbar with Language & Theme Toggle */}
      <Navbar
        onOpenGuide={() => setIsGuideOpen(true)}
        onScrollToGallery={scrollToGallery}
        favoritesCount={favorites.length}
        onOpenFavorites={scrollToGallery}
        lang={lang}
        onToggleLang={toggleLang}
        theme={theme}
        onToggleTheme={toggleTheme}
        t={t}
      />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
        {/* Culinary Hero Section */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 text-xs font-bold border border-orange-200 dark:border-orange-800/80 shadow-xs">
            <ChefHat className="w-4 h-4 text-orange-600" />
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.15]">
            {t.hero.titleLine1} <br />
            <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 bg-clip-text text-transparent">
              {t.hero.titleGradient}
            </span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-lg mx-auto leading-relaxed">
            {t.hero.description}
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
              lang={lang}
              t={t}
            />
          ) : (
            <UploadSection
              onRecipeGenerated={handleRecipeGenerated}
              isLoading={isLoading}
              setIsLoading={setIsLoading}
              lang={lang}
              t={t}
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
              {t.badges.zeroWasteTitle}
            </h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              {t.badges.zeroWasteDesc}
            </p>
          </div>

          <div className="p-4 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 shadow-xs">
            <div className="w-10 h-10 rounded-2xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 mx-auto flex items-center justify-center mb-2.5">
              <Clock className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-1">
              {t.badges.quickTitle}
            </h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              {t.badges.quickDesc}
            </p>
          </div>

          <div className="p-4 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 shadow-xs">
            <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 mx-auto flex items-center justify-center mb-2.5">
              <Utensils className="w-5 h-5" />
            </div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-1">
              {t.badges.precisionTitle}
            </h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed">
              {t.badges.precisionDesc}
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
          t={t}
        />
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8 bg-white dark:bg-zinc-950 text-center text-xs text-zinc-500 transition-colors">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 font-medium">
            <span>ChefBot</span>
            <span>•</span>
            <span>{t.footer.tagline}</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline ml-1" />
          </div>
          <div className="text-zinc-400 flex items-center gap-4">
            <button
              onClick={() => setIsGuideOpen(true)}
              className="hover:text-orange-600 transition-colors cursor-pointer"
            >
              {t.nav.howItWorks}
            </button>
            <button
              onClick={scrollToGallery}
              className="hover:text-orange-600 transition-colors cursor-pointer"
            >
              {t.nav.cookbook}
            </button>
            <span>{t.footer.zeroWasteBadge}</span>
          </div>
        </div>
      </footer>

      {/* Cooking Guide Modal */}
      <CookingGuideModal
        isOpen={isGuideOpen}
        onClose={() => setIsGuideOpen(false)}
        t={t}
      />
    </div>
  );
}
