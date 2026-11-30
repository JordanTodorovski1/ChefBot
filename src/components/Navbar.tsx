'use client';

import React from 'react';
import { BookOpen, Sparkles, ChefHat, Heart, UtensilsCrossed, HelpCircle } from 'lucide-react';
import { CrazyChefLogo } from './CrazyChefLogo';

interface NavbarProps {
  onOpenGuide: () => void;
  onScrollToGallery: () => void;
  favoritesCount?: number;
  onOpenFavorites?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenGuide,
  onScrollToGallery,
  favoritesCount = 0,
  onOpenFavorites,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/90 dark:bg-zinc-950/90 border-b border-zinc-200 dark:border-zinc-800 transition-colors">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
        {/* Crazy Brand Logo */}
        <div className="shrink-0 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <CrazyChefLogo />
        </div>

        {/* Right buttons - purely culinary, zero developer distraction */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* Favorites Button */}
          {favoritesCount > 0 && onOpenFavorites && (
            <button
              type="button"
              onClick={onOpenFavorites}
              className="flex items-center gap-1.5 px-3 py-1.5 text-xs sm:text-sm font-semibold bg-red-50 hover:bg-red-100 dark:bg-red-950/40 dark:hover:bg-red-900/60 text-red-600 dark:text-red-300 rounded-xl border border-red-200 dark:border-red-900/50 transition-all cursor-pointer"
              title="Твои омилени рецепти"
            >
              <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500" />
              <span>{favoritesCount}</span>
            </button>
          )}

          {/* Recipes / Community Cookbook Button */}
          <button
            type="button"
            onClick={onScrollToGallery}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-200 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl transition-colors cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-orange-500 shrink-0" />
            <span className="hidden xs:inline sm:inline">Книга со рецепти</span>
            <span className="xs:hidden">Рецепти</span>
          </button>

          {/* How It Works Culinary Guide Button */}
          <button
            type="button"
            onClick={onOpenGuide}
            className="flex items-center gap-1.5 px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm font-semibold bg-orange-50 hover:bg-orange-100 dark:bg-orange-950/40 dark:hover:bg-orange-900/60 text-orange-700 dark:text-orange-300 rounded-xl border border-orange-200/80 dark:border-orange-800/60 transition-colors cursor-pointer"
          >
            <HelpCircle className="w-4 h-4 text-orange-500 shrink-0" />
            <span>Како работи?</span>
          </button>
        </div>
      </div>
    </header>
  );
};
