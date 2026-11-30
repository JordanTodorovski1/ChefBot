'use client';

import React, { useState, useEffect } from 'react';
import { Navbar } from '@/components/Navbar';
import { UploadSection } from '@/components/UploadSection';
import { RecipeCard } from '@/components/RecipeCard';
import { CommunityFeed } from '@/components/CommunityFeed';
import { SetupGuideModal } from '@/components/SetupGuideModal';
import { GeneratedRecipe } from '@/types/recipe';
import { Sparkles, Utensils, ShieldCheck, Heart } from 'lucide-react';

export default function Home() {
  const [activeRecipe, setActiveRecipe] = useState<GeneratedRecipe | null>(null);
  const [isMock, setIsMock] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [communityRecipes, setCommunityRecipes] = useState<GeneratedRecipe[]>([]);
  const [loadingCommunity, setLoadingCommunity] = useState<boolean>(true);
  const [isSetupOpen, setIsSetupOpen] = useState<boolean>(false);

  // Fetch recent recipes from API on load
  const loadRecentRecipes = async () => {
    try {
      setLoadingCommunity(true);
      const res = await fetch('/api/recipes?limit=12');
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
        onOpenSetup={() => setIsSetupOpen(true)}
        onScrollToGallery={scrollToGallery}
      />

      <main className="flex-1 max-w-5xl w-full mx-auto px-4 sm:px-6 py-8 sm:py-12 space-y-12">
        {/* Hero Section */}
        <div className="text-center space-y-4 max-w-2xl mx-auto">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 text-xs font-semibold border border-orange-200 dark:border-orange-800/80 shadow-sm">
            <Sparkles className="w-3.5 h-3.5" />
            <span>AI Готвач во твојот џеб</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black tracking-tight text-zinc-900 dark:text-zinc-50 leading-[1.15]">
            Сликај го фрижидерот. <br />
            <span className="bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 bg-clip-text text-transparent">
              Готви како врвен шеф.
            </span>
          </h1>

          <p className="text-sm sm:text-base text-zinc-600 dark:text-zinc-400 max-w-lg mx-auto">
            Не фрлај храна и не се мисли што да зготвиш. Направи фотографија, AI ќе ги препознае намирниците и ќе ти предложи вкусен рецепт на македонски јазик.
          </p>
        </div>

        {/* Upload or Active Recipe */}
        <div className="max-w-2xl mx-auto">
          {activeRecipe ? (
            <RecipeCard
              recipe={activeRecipe}
              isMock={isMock}
              onReset={handleReset}
            />
          ) : (
            <UploadSection
              onRecipeGenerated={handleRecipeGenerated}
              isLoading={isLoading}
              setIsLoading={setIsLoading}
            />
          )}
        </div>

        {/* Trust Badges */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto pt-6 border-t border-zinc-200 dark:border-zinc-800 text-center">
          <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800/80">
            <div className="w-8 h-8 rounded-xl bg-orange-100 dark:bg-orange-950/60 text-orange-600 mx-auto flex items-center justify-center mb-2">
              <Utensils className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-1">
              Нула отпад од храна
            </h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Искористи ги сите намирници што веќе ти стојат во фрижидер.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800/80">
            <div className="w-8 h-8 rounded-xl bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 mx-auto flex items-center justify-center mb-2">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-1">
              Зачувување во база
            </h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Секој предложен рецепт се зачувува автоматски во PostgreSQL база.
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200/80 dark:border-zinc-800/80">
            <div className="w-8 h-8 rounded-xl bg-amber-100 dark:bg-amber-950/60 text-amber-600 mx-auto flex items-center justify-center mb-2">
              <Sparkles className="w-4 h-4" />
            </div>
            <h4 className="font-bold text-xs uppercase tracking-wider text-zinc-800 dark:text-zinc-200 mb-1">
              Gemini Vision AI
            </h4>
            <p className="text-xs text-zinc-500 dark:text-zinc-400">
              Напредно визуелно препознавање на секоја полица и пакување.
            </p>
          </div>
        </div>

        {/* Community Saved Recipes Gallery */}
        <CommunityFeed
          recipes={communityRecipes}
          isLoading={loadingCommunity}
          onSelectRecipe={(recipe) => {
            setActiveRecipe(recipe);
            window.scrollTo({ top: 380, behavior: 'smooth' });
          }}
        />
      </main>

      {/* Footer */}
      <footer className="border-t border-zinc-200 dark:border-zinc-800 py-8 bg-white dark:bg-zinc-950 text-center text-xs text-zinc-500">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-1.5">
            <span>Направено со</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" />
            <span>за сите љубители на доброто готвење</span>
          </div>
          <div className="text-zinc-400">
            Next.js • Tailwind CSS • Google Gemini AI • Supabase
          </div>
        </div>
      </footer>

      {/* Setup Guide Modal */}
      <SetupGuideModal
        isOpen={isSetupOpen}
        onClose={() => setIsSetupOpen(false)}
      />
    </div>
  );
}
