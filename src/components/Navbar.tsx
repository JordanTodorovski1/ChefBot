'use client';

import React from 'react';
import { BookOpen, HelpCircle, Heart, Sun, Moon, Globe } from 'lucide-react';
import { CrazyChefLogo } from './CrazyChefLogo';
import { Language, Translations } from '@/lib/i18n';

interface NavbarProps {
  onOpenGuide: () => void;
  onScrollToGallery: () => void;
  onScrollToScanner?: () => void;
  onScrollToStudio?: () => void;
  onScrollToInventory?: () => void;
  favoritesCount?: number;
  onOpenFavorites?: () => void;
  lang: Language;
  onToggleLang: (lang: Language) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  t: Translations;
}

export const Navbar: React.FC<NavbarProps> = ({
  onOpenGuide,
  onScrollToGallery,
  onScrollToScanner,
  onScrollToStudio,
  onScrollToInventory,
  favoritesCount = 0,
  onOpenFavorites,
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  t,
}) => {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/90 dark:bg-zinc-950/90 border-b border-zinc-200 dark:border-zinc-800 transition-colors">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        {/* Brand Logo */}
        <div
          className="shrink-0 cursor-pointer"
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        >
          <CrazyChefLogo subtitle={t.nav.brandSubtitle} />
        </div>

        {/* Center Desktop Navigation Bar (Visible on lg and larger screens) */}
        <nav className="hidden lg:flex items-center gap-1 bg-zinc-100/70 dark:bg-zinc-900/80 p-1 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 text-xs font-bold">
          <button
            type="button"
            onClick={onScrollToScanner}
            className="px-3 py-1.5 rounded-xl text-zinc-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-white dark:hover:bg-zinc-800 transition-all cursor-pointer"
          >
            📸 {t.nav.scanner}
          </button>

          <button
            type="button"
            onClick={onScrollToStudio}
            className="px-3 py-1.5 rounded-xl text-zinc-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-white dark:hover:bg-zinc-800 transition-all cursor-pointer"
          >
            👨‍🍳 {t.nav.studio}
          </button>

          <button
            type="button"
            onClick={onScrollToInventory}
            className="px-3 py-1.5 rounded-xl text-zinc-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-white dark:hover:bg-zinc-800 transition-all cursor-pointer"
          >
            🧊 {t.nav.inventory}
          </button>

          <button
            type="button"
            onClick={onScrollToGallery}
            className="px-3 py-1.5 rounded-xl text-zinc-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-white dark:hover:bg-zinc-800 transition-all cursor-pointer"
          >
            📚 {t.nav.cookbook}
          </button>

          <button
            type="button"
            onClick={onOpenGuide}
            className="px-3 py-1.5 rounded-xl text-zinc-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-white dark:hover:bg-zinc-800 transition-all cursor-pointer"
          >
            💡 {t.nav.howItWorks}
          </button>
        </nav>

        {/* Right Action Controls: Favorites, Quick CTA, Lang, Theme */}
        <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
          {/* Desktop Quick Cook CTA */}
          <button
            type="button"
            onClick={onScrollToScanner}
            className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 text-xs font-black bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white rounded-xl shadow-xs active:scale-95 transition-all cursor-pointer"
          >
            <span>{t.nav.cookShortcut}</span>
          </button>

          {/* Favorites Button */}
          {favoritesCount > 0 && onOpenFavorites && (
            <button
              type="button"
              onClick={onOpenFavorites}
              className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-bold bg-red-50 hover:bg-red-100 dark:bg-red-950/40 dark:hover:bg-red-900/60 text-red-600 dark:text-red-300 rounded-xl border border-red-200 dark:border-red-900/50 transition-all cursor-pointer"
              title={t.nav.favorites}
            >
              <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500" />
              <span>{favoritesCount}</span>
            </button>
          )}

          {/* Mobile Cookbook Link */}
          <button
            type="button"
            onClick={onScrollToGallery}
            className="lg:hidden flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-bold text-zinc-700 dark:text-zinc-200 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl transition-colors cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-orange-500 shrink-0" />
            <span className="hidden xs:inline">{t.nav.cookbook}</span>
          </button>

          {/* Mobile How it works Button */}
          <button
            type="button"
            onClick={onOpenGuide}
            className="lg:hidden flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-bold bg-orange-50 hover:bg-orange-100 dark:bg-orange-950/40 dark:hover:bg-orange-900/60 text-orange-700 dark:text-orange-300 rounded-xl border border-orange-200/80 dark:border-orange-800/60 transition-colors cursor-pointer"
          >
            <HelpCircle className="w-4 h-4 text-orange-500 shrink-0" />
          </button>

          {/* Language Switcher (EN / MK) */}
          <div className="flex items-center p-0.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs font-black">
            <button
              type="button"
              onClick={() => onToggleLang('en')}
              className={`px-2 py-1 rounded-lg transition-all cursor-pointer ${
                lang === 'en'
                  ? 'bg-white dark:bg-zinc-900 text-orange-600 shadow-xs'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
            >
              EN
            </button>
            <button
              type="button"
              onClick={() => onToggleLang('mk')}
              className={`px-2 py-1 rounded-lg transition-all cursor-pointer ${
                lang === 'mk'
                  ? 'bg-white dark:bg-zinc-900 text-orange-600 shadow-xs'
                  : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
              }`}
            >
              MK
            </button>
          </div>

          {/* Light / Dark Theme Switcher Button */}
          <button
            type="button"
            onClick={onToggleTheme}
            className="p-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 transition-colors cursor-pointer"
            title={theme === 'dark' ? 'Switch to Light mode' : 'Switch to Dark mode'}
            aria-label="Toggle theme"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-amber-400" />
            ) : (
              <Moon className="w-4 h-4 text-zinc-600" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
};
