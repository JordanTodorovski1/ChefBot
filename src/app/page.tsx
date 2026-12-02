'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { UploadSection } from '@/components/UploadSection';
import { RecipeCard } from '@/components/RecipeCard';
import { FridgeInventory } from '@/components/FridgeInventory';
import { ChefCopilot } from '@/components/ChefCopilot';
import { RateMyPlate } from '@/components/RateMyPlate';
import { CommunityFeed } from '@/components/CommunityFeed';
import { CookingGuideModal } from '@/components/CookingGuideModal';
import { GeneratedRecipe } from '@/types/recipe';
import { getPredefinedRecipes } from '@/lib/predefinedRecipes';
import { Language, translations } from '@/lib/i18n';
import { ChefHat, Leaf, Clock, Utensils, Heart, Sparkles, Refrigerator } from 'lucide-react';

export default function Home() {
  const [activeRecipe, setActiveRecipe] = useState<GeneratedRecipe | null>(null);
  const [isMock, setIsMock] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [communityRecipes, setCommunityRecipes] = useState<GeneratedRecipe[]>([]);
  const [loadingCommunity, setLoadingCommunity] = useState<boolean>(true);
  const [isGuideOpen, setIsGuideOpen] = useState<boolean>(false);
  const [favorites, setFavorites] = useState<string[]>([]);
  const [leftTab, setLeftTab] = useState<'scanner' | 'inventory'>('scanner');
  const [inventoryStaples, setInventoryStaples] = useState<string>('');

  // Default Language: English ('en')
  const [lang, setLang] = useState<Language>('en');
  const [langHydrated, setLangHydrated] = useState<boolean>(false);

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
    } finally {
      setLangHydrated(true);
    }
  }, []);

  const toggleLang = (newLang: Language) => {
    setLang(newLang);
    if (activeRecipe?.id?.startsWith('predefined-')) {
      const translated = getPredefinedRecipes(newLang).find((r) => r.id === activeRecipe.id);
      if (translated) {
        setActiveRecipe(translated);
      }
    }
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

  const loadRecentRecipes = async (targetLang: Language) => {
    try {
      setLoadingCommunity(true);
      const res = await fetch(`/api/recipes?limit=120&lang=${targetLang}`);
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
    if (!langHydrated) return;
    loadRecentRecipes(lang);
  }, [lang, langHydrated]);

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

  const scrollToScanner = () => {
    setLeftTab('scanner');
    const el = document.getElementById('scanner-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToStudio = () => {
    const el = document.getElementById('recipe-studio');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToInventory = () => {
    setLeftTab('inventory');
    const el = document.getElementById('fridge-inventory');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    } else {
      scrollToScanner();
    }
  };

  const scrollToCopilot = () => {
    const el = document.getElementById('chef-copilot');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      scrollToStudio();
    }
  };

  const scrollToRatePlate = () => {
    const el = document.getElementById('rate-my-plate');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else {
      scrollToStudio();
    }
  };

  const handleCookWithInventory = (items: string[]) => {
    setInventoryStaples(items.join(', '));
    setLeftTab('scanner');
    setTimeout(() => {
      const el = document.getElementById('scanner-section');
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }, 100);
  };

  const featuredRecipe = communityRecipes[0] || getPredefinedRecipes(lang)[0];
  const t = translations[lang];

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-zinc-950 text-zinc-900 dark:text-zinc-100 flex flex-col font-sans selection:bg-orange-500 selection:text-white transition-colors duration-200">
      {/* Enhanced Desktop & Mobile Navbar */}
      <Navbar
        onOpenGuide={() => setIsGuideOpen(true)}
        onScrollToGallery={scrollToGallery}
        onScrollToScanner={scrollToScanner}
        onScrollToStudio={scrollToStudio}
        onScrollToInventory={scrollToInventory}
        onScrollToCopilot={scrollToCopilot}
        onScrollToRatePlate={scrollToRatePlate}
        favoritesCount={favorites.length}
        onOpenFavorites={scrollToGallery}
        lang={lang}
        onToggleLang={toggleLang}
        theme={theme}
        onToggleTheme={toggleTheme}
        t={t}
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-3.5 sm:px-6 lg:px-8 pt-5 pb-10 sm:py-10 lg:py-12 space-y-8 sm:space-y-12">
        {/* Culinary Hero Section */}
        <div className="text-center space-y-3 sm:space-y-4 max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3 sm:px-3.5 py-1 sm:py-1.5 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 text-[11px] sm:text-xs font-bold border border-orange-200 dark:border-orange-800/80 shadow-xs">
            <ChefHat className="w-3.5 h-3.5 sm:w-4 sm:h-4 text-orange-600" />
            <span>{t.hero.badge}</span>
          </div>

          <h1 className="text-[28px] sm:text-5xl lg:text-6xl font-black tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.12]">
            {t.hero.titleLine1} <br />
            <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 bg-clip-text text-transparent">
              {t.hero.titleGradient}
            </span>
          </h1>

          <p className="text-[13px] sm:text-base text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto leading-relaxed px-1 sm:px-0">
            {t.hero.description}
          </p>
        </div>

        {/* Desktop Dual-Pane Workstation / Mobile Stacked Layout */}
        <div className="w-full lg:grid lg:grid-cols-12 lg:gap-8 lg:items-start space-y-8 lg:space-y-0">
          {/* Left Column: Scanner & Inventory (lg:col-span-5) */}
          <div id="scanner-section" className="lg:col-span-5 space-y-4 scroll-mt-20">
            {/* Workstation Mode Switcher Tabs */}
            <div className="flex items-center p-1.5 rounded-2xl bg-zinc-200/70 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs font-black shadow-inner">
              <button
                type="button"
                onClick={() => setLeftTab('scanner')}
                className={`flex-1 py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  leftTab === 'scanner'
                    ? 'bg-white dark:bg-zinc-800 text-orange-600 dark:text-orange-400 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                <span>{t.workstation.scannerTab}</span>
              </button>

              <button
                type="button"
                onClick={() => setLeftTab('inventory')}
                className={`flex-1 py-2.5 rounded-xl transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  leftTab === 'inventory'
                    ? 'bg-white dark:bg-zinc-800 text-orange-600 dark:text-orange-400 shadow-xs'
                    : 'text-zinc-600 dark:text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-200'
                }`}
              >
                <span>{t.workstation.inventoryTab}</span>
              </button>
            </div>

            {leftTab === 'scanner' ? (
              <UploadSection
                onRecipeGenerated={handleRecipeGenerated}
                isLoading={isLoading}
                setIsLoading={setIsLoading}
                initialStaples={inventoryStaples}
                lang={lang}
                t={t}
              />
            ) : (
              <div id="fridge-inventory" className="scroll-mt-20">
                <FridgeInventory
                  onCookWithItems={handleCookWithInventory}
                  lang={lang}
                  t={t}
                />
              </div>
            )}
          </div>

          {/* Right Column: Active RecipeCard OR Chef's Live Studio & Copilot (lg:col-span-7) */}
          <div id="recipe-studio" className="lg:col-span-7 space-y-6 scroll-mt-20">
            {activeRecipe ? (
              <div className="space-y-6 animate-in fade-in duration-300">
                <RecipeCard
                  recipe={activeRecipe}
                  isMock={isMock}
                  onReset={handleReset}
                  isFavorite={favorites.includes(activeRecipe.id || activeRecipe.recipe_title)}
                  onToggleFavorite={toggleFavorite}
                  lang={lang}
                  t={t}
                />
                {/* Live Copilot Docked under Active Recipe */}
                <div id="chef-copilot" className="scroll-mt-20">
                  <ChefCopilot
                    currentRecipeTitle={activeRecipe.recipe_title}
                    currentIngredients={activeRecipe.detected_ingredients}
                    lang={lang}
                    t={t}
                  />
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                {/* Chef's Gourmet Spotlight Dish of the Day */}
                {featuredRecipe && (
                  <div className="p-6 rounded-3xl bg-white dark:bg-zinc-900 border border-zinc-200/90 dark:border-zinc-800 shadow-sm space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-black uppercase tracking-wider text-orange-600 dark:text-orange-400 flex items-center gap-1.5">
                        <ChefHat className="w-4 h-4" />
                        <span>{t.workstation.spotlightBadge}</span>
                      </span>
                      <span className="text-[11px] font-bold text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-2.5 py-1 rounded-full">
                        🔥 {featuredRecipe.prep_time}
                      </span>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 items-center">
                      {featuredRecipe.image_url && (
                        <div className="w-full sm:w-44 h-36 rounded-2xl overflow-hidden shrink-0 bg-zinc-100 dark:bg-zinc-800">
                          {/* eslint-disable-next-line @next/next/no-img-element */}
                          <img
                            src={featuredRecipe.image_url}
                            alt={featuredRecipe.recipe_title}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      )}
                      <div className="space-y-1.5 flex-1 min-w-0">
                        <h3 className="text-lg font-black text-zinc-900 dark:text-zinc-100 line-clamp-1">
                          {featuredRecipe.recipe_title}
                        </h3>
                        <p className="text-xs text-zinc-500 dark:text-zinc-400 line-clamp-2 leading-relaxed">
                          {featuredRecipe.short_description}
                        </p>
                        <div className="flex items-center gap-2 pt-1 text-xs font-bold text-zinc-600 dark:text-zinc-300 flex-wrap">
                          <span>⏱️ {featuredRecipe.cook_time}</span>
                          <span>•</span>
                          <span>🍽️ {featuredRecipe.servings}</span>
                          <span>•</span>
                          <span className="text-orange-500 font-mono">{featuredRecipe.calories}</span>
                        </div>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveRecipe(featuredRecipe);
                        const studioEl = document.getElementById('recipe-studio');
                        if (studioEl) studioEl.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="w-full py-3 rounded-2xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:to-amber-600 text-white font-black text-xs sm:text-sm shadow-md shadow-orange-500/20 active:scale-95 transition-all cursor-pointer flex items-center justify-center gap-2"
                    >
                      <ChefHat className="w-4 h-4" />
                      <span>{t.workstation.cookSpotlight}</span>
                    </button>
                  </div>
                )}

                {/* Interactive AI Kitchen Copilot ("Ask the Chef") — standalone, no spotlight recipe context */}
                <div id="chef-copilot" className="scroll-mt-20">
                  <ChefCopilot
                    lang={lang}
                    t={t}
                  />
                </div>
              </div>
            )}

            {/* AI MasterChef Plate Judge ("Rate My Plate") */}
            <div id="rate-my-plate" className="scroll-mt-20">
              <RateMyPlate lang={lang} t={t} />
            </div>
          </div>
        </div>

        {/* Real Culinary Value Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-zinc-200 dark:border-zinc-800 text-center">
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

        {/* Culinary Inspiration Feed (100 Recipes with 4-col wide layout) */}
        <CommunityFeed
          recipes={communityRecipes}
          isLoading={loadingCommunity}
          favorites={favorites}
          onToggleFavorite={toggleFavorite}
          onSelectRecipe={(recipe) => {
            setActiveRecipe(recipe);
            const studioEl = document.getElementById('recipe-studio');
            if (studioEl) {
              studioEl.scrollIntoView({ behavior: 'smooth' });
            } else {
              window.scrollTo({ top: 380, behavior: 'smooth' });
            }
          }}
          t={t}
        />
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 pt-8 pb-24 lg:pb-8 bg-white dark:bg-zinc-950 text-center text-xs text-zinc-500 transition-colors">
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
