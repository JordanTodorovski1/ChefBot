'use client';

import React, { useState } from 'react';
import {
  BookOpen,
  HelpCircle,
  Heart,
  Sun,
  Moon,
  Menu,
  X,
  Camera,
  Snowflake,
  Bot,
} from 'lucide-react';
import { CrazyChefLogo } from './CrazyChefLogo';
import { Language, Translations } from '@/lib/i18n';

interface NavbarProps {
  onOpenGuide: () => void;
  onScrollToGallery: () => void;
  onScrollToScanner?: () => void;
  onScrollToStudio?: () => void;
  onScrollToInventory?: () => void;
  onScrollToCopilot?: () => void;
  onScrollToRatePlate?: () => void;
  favoritesCount?: number;
  onOpenFavorites?: () => void;
  lang: Language;
  onToggleLang: (lang: Language) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  t: Translations;
}

type MobileTab = 'scanner' | 'inventory' | 'copilot' | 'gallery';

export const Navbar: React.FC<NavbarProps> = ({
  onOpenGuide,
  onScrollToGallery,
  onScrollToScanner,
  onScrollToStudio,
  onScrollToInventory,
  onScrollToCopilot,
  onScrollToRatePlate,
  favoritesCount = 0,
  onOpenFavorites,
  lang,
  onToggleLang,
  theme,
  onToggleTheme,
  t,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<MobileTab>('scanner');

  const handleMobileAction = (action?: () => void, tab?: MobileTab) => {
    setMobileMenuOpen(false);
    if (tab) setActiveTab(tab);
    action?.();
  };

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 w-full backdrop-blur-xl bg-white/90 dark:bg-zinc-950/90 border-b border-zinc-200/80 dark:border-zinc-800/80 transition-colors">
        <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2 sm:gap-3">
          {/* Brand Logo */}
          <div
            className="shrink-0 cursor-pointer"
            onClick={() => {
              setMobileMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          >
            <CrazyChefLogo subtitle={t.nav.brandSubtitle} />
          </div>

          {/* Center Desktop Navigation Bar (Visible on lg and larger screens) */}
          <nav className="hidden lg:flex items-center gap-0.5 xl:gap-1 bg-zinc-100/70 dark:bg-zinc-900/80 p-1 rounded-2xl border border-zinc-200/80 dark:border-zinc-800 text-[11px] xl:text-xs font-bold whitespace-nowrap">
            <button
              type="button"
              onClick={onScrollToScanner}
              className="px-2.5 xl:px-3 py-1.5 rounded-xl text-zinc-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-white dark:hover:bg-zinc-800 transition-all cursor-pointer"
            >
              📸 {t.nav.scanner}
            </button>

            <button
              type="button"
              onClick={onScrollToStudio}
              className="px-2.5 xl:px-3 py-1.5 rounded-xl text-zinc-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-white dark:hover:bg-zinc-800 transition-all cursor-pointer"
            >
              👨‍🍳 {t.nav.studio}
            </button>

            <button
              type="button"
              onClick={onScrollToInventory}
              className="px-2.5 xl:px-3 py-1.5 rounded-xl text-zinc-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-white dark:hover:bg-zinc-800 transition-all cursor-pointer"
            >
              🧊 {t.nav.inventory}
            </button>

            <button
              type="button"
              onClick={onScrollToGallery}
              className="px-2.5 xl:px-3 py-1.5 rounded-xl text-zinc-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-white dark:hover:bg-zinc-800 transition-all cursor-pointer"
            >
              📚 {t.nav.cookbook}
            </button>

            <button
              type="button"
              onClick={onScrollToRatePlate}
              className="px-2.5 xl:px-3 py-1.5 rounded-xl text-zinc-700 dark:text-zinc-300 hover:text-amber-600 dark:hover:text-amber-400 hover:bg-white dark:hover:bg-zinc-800 transition-all cursor-pointer"
            >
              🏆 {t.nav.ratePlate}
            </button>

            <button
              type="button"
              onClick={onOpenGuide}
              className="px-2.5 xl:px-3 py-1.5 rounded-xl text-zinc-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-white dark:hover:bg-zinc-800 transition-all cursor-pointer"
            >
              💡 {t.nav.howItWorks}
            </button>
          </nav>

          {/* Right Action Controls: Favorites, Quick CTA, Lang, Theme, Mobile Menu */}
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
                onClick={() => handleMobileAction(onOpenFavorites, 'gallery')}
                className="flex items-center gap-1 px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-bold bg-red-50 hover:bg-red-100 dark:bg-red-950/40 dark:hover:bg-red-900/60 text-red-600 dark:text-red-300 rounded-xl border border-red-200 dark:border-red-900/50 transition-all cursor-pointer"
                title={t.nav.favorites}
              >
                <Heart className="w-3.5 h-3.5 fill-red-500 text-red-500" />
                <span>{favoritesCount}</span>
              </button>
            )}

            {/* Language Switcher (EN / MK) */}
            <div className="flex items-center p-0.5 rounded-xl bg-zinc-100 dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-[11px] sm:text-xs font-black">
              <button
                type="button"
                onClick={() => onToggleLang('en')}
                className={`px-1.5 sm:px-2 py-1 rounded-lg transition-all cursor-pointer ${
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
                className={`px-1.5 sm:px-2 py-1 rounded-lg transition-all cursor-pointer ${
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
              className="p-1.5 sm:p-2 rounded-xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 transition-colors cursor-pointer"
              title={theme === 'dark' ? 'Switch to Light mode' : 'Switch to Dark mode'}
              aria-label="Toggle theme"
            >
              {theme === 'dark' ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-zinc-600" />
              )}
            </button>

            {/* Mobile Hamburger Menu Button */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className={`lg:hidden p-2 rounded-xl border transition-all cursor-pointer ${
                mobileMenuOpen
                  ? 'bg-orange-500 text-white border-orange-500 shadow-sm'
                  : 'bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 border-zinc-200 dark:border-zinc-700'
              }`}
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </header>

      {/* Fixed Header Spacer */}
      <div className="h-14 sm:h-16 shrink-0 no-print" aria-hidden="true" />

      {/* Mobile Slide-Down Frosted Menu Sheet */}
      {mobileMenuOpen && (
        <div className="lg:hidden">
          {/* Backdrop */}
          <div
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 top-14 z-40 bg-black/30 backdrop-blur-xs"
            aria-hidden="true"
          />

          {/* Slide-Down Menu Panel */}
          <div className="fixed inset-x-0 top-14 z-40 bg-white/95 dark:bg-zinc-950/95 backdrop-blur-xl border-b border-zinc-200 dark:border-zinc-800 shadow-xl px-4 py-4 space-y-3 animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => handleMobileAction(onScrollToScanner, 'scanner')}
                className="min-h-[52px] flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900 hover:bg-orange-50 dark:hover:bg-orange-950/40 border border-zinc-200/80 dark:border-zinc-800 text-left text-xs font-bold text-zinc-800 dark:text-zinc-100 transition-colors cursor-pointer active:scale-98"
              >
                <span className="text-base">📸</span>
                <span className="truncate">{t.nav.scanner}</span>
              </button>

              <button
                type="button"
                onClick={() => handleMobileAction(onScrollToInventory, 'inventory')}
                className="min-h-[52px] flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900 hover:bg-orange-50 dark:hover:bg-orange-950/40 border border-zinc-200/80 dark:border-zinc-800 text-left text-xs font-bold text-zinc-800 dark:text-zinc-100 transition-colors cursor-pointer active:scale-98"
              >
                <span className="text-base">🧊</span>
                <span className="truncate">{t.nav.inventory}</span>
              </button>

              <button
                type="button"
                onClick={() => handleMobileAction(onScrollToCopilot || onScrollToStudio, 'copilot')}
                className="min-h-[52px] flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900 hover:bg-orange-50 dark:hover:bg-orange-950/40 border border-zinc-200/80 dark:border-zinc-800 text-left text-xs font-bold text-zinc-800 dark:text-zinc-100 transition-colors cursor-pointer active:scale-98"
              >
                <span className="text-base">💬</span>
                <span className="truncate">{t.copilot.title}</span>
              </button>

              <button
                type="button"
                onClick={() => handleMobileAction(onScrollToGallery, 'gallery')}
                className="min-h-[52px] flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900 hover:bg-orange-50 dark:hover:bg-orange-950/40 border border-zinc-200/80 dark:border-zinc-800 text-left text-xs font-bold text-zinc-800 dark:text-zinc-100 transition-colors cursor-pointer active:scale-98"
              >
                <span className="text-base">📚</span>
                <span className="truncate">{t.nav.cookbook}</span>
              </button>

              <button
                type="button"
                onClick={() => handleMobileAction(onScrollToRatePlate || onScrollToStudio)}
                className="min-h-[52px] flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900 hover:bg-amber-50 dark:hover:bg-amber-950/40 border border-zinc-200/80 dark:border-zinc-800 text-left text-xs font-bold text-zinc-800 dark:text-zinc-100 transition-colors cursor-pointer active:scale-98"
              >
                <span className="text-base">🏆</span>
                <span className="truncate">{t.nav.ratePlate}</span>
              </button>

              <button
                type="button"
                onClick={() => handleMobileAction(onOpenGuide)}
                className="min-h-[52px] flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-900 hover:bg-orange-50 dark:hover:bg-orange-950/40 border border-zinc-200/80 dark:border-zinc-800 text-left text-xs font-bold text-zinc-800 dark:text-zinc-100 transition-colors cursor-pointer active:scale-98"
              >
                <span className="text-base">💡</span>
                <span className="truncate">{t.nav.howItWorks}</span>
              </button>
            </div>

            <button
              type="button"
              onClick={() => handleMobileAction(onScrollToScanner, 'scanner')}
              className="w-full py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-xs shadow-md shadow-orange-500/20 active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <span>{t.nav.cookShortcut}</span>
            </button>
          </div>
        </div>
      )}

      {/* Native App-Style Fixed Bottom Navigation Bar (Mobile & Tablet only) */}
      <nav
        aria-label="Mobile bottom navigation"
        className="lg:hidden fixed bottom-0 inset-x-0 z-40 bg-white/92 dark:bg-zinc-950/92 backdrop-blur-xl border-t border-zinc-200/90 dark:border-zinc-800/90 shadow-[0_-4px_20px_rgba(0,0,0,0.06)] dark:shadow-[0_-4px_24px_rgba(0,0,0,0.4)] pb-[env(safe-area-inset-bottom)] no-print"
      >
        <div className="grid grid-cols-5 h-16 max-w-lg mx-auto px-1">
          {/* 1. Scan */}
          <button
            type="button"
            onClick={() => handleMobileAction(onScrollToScanner, 'scanner')}
            className={`relative flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
              activeTab === 'scanner'
                ? 'text-orange-600 dark:text-orange-400'
                : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
            }`}
          >
            {activeTab === 'scanner' && (
              <span className="absolute top-0 w-5 h-0.5 rounded-full bg-orange-500" />
            )}
            <Camera className="w-5 h-5" />
            <span className="text-[10px] font-bold leading-none">
              {lang === 'mk' ? 'Скенер' : 'Scan'}
            </span>
          </button>

          {/* 2. Fridge */}
          <button
            type="button"
            onClick={() => handleMobileAction(onScrollToInventory, 'inventory')}
            className={`relative flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
              activeTab === 'inventory'
                ? 'text-orange-600 dark:text-orange-400'
                : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
            }`}
          >
            {activeTab === 'inventory' && (
              <span className="absolute top-0 w-5 h-0.5 rounded-full bg-orange-500" />
            )}
            <Snowflake className="w-5 h-5" />
            <span className="text-[10px] font-bold leading-none">
              {lang === 'mk' ? 'Фрижидер' : 'Fridge'}
            </span>
          </button>

          {/* 3. Center AI Chef Copilot Highlighted Tab */}
          <button
            type="button"
            onClick={() => handleMobileAction(onScrollToCopilot || onScrollToStudio, 'copilot')}
            className="relative flex flex-col items-center justify-center gap-0.5 cursor-pointer group"
          >
            <div
              className={`w-10 h-7 rounded-full flex items-center justify-center shadow-sm transition-transform group-active:scale-95 ${
                activeTab === 'copilot'
                  ? 'bg-gradient-to-r from-orange-600 to-amber-500 text-white ring-2 ring-orange-300 dark:ring-orange-700'
                  : 'bg-gradient-to-r from-orange-500 to-amber-500 text-white'
              }`}
            >
              <Bot className="w-4 h-4" />
            </div>
            <span
              className={`text-[10px] font-black leading-none mt-0.5 ${
                activeTab === 'copilot'
                  ? 'text-orange-600 dark:text-orange-400'
                  : 'text-zinc-700 dark:text-zinc-200'
              }`}
            >
              {lang === 'mk' ? 'AI Шеф' : 'AI Chef'}
            </span>
          </button>

          {/* 4. 100 Recipes */}
          <button
            type="button"
            onClick={() => handleMobileAction(onScrollToGallery, 'gallery')}
            className={`relative flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
              activeTab === 'gallery'
                ? 'text-orange-600 dark:text-orange-400'
                : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200'
            }`}
          >
            {activeTab === 'gallery' && (
              <span className="absolute top-0 w-5 h-0.5 rounded-full bg-orange-500" />
            )}
            <BookOpen className="w-5 h-5" />
            <span className="text-[10px] font-bold leading-none">
              {lang === 'mk' ? 'Рецепти' : 'Recipes'}
            </span>
          </button>

          {/* 5. Guide */}
          <button
            type="button"
            onClick={() => handleMobileAction(onOpenGuide)}
            className="relative flex flex-col items-center justify-center gap-1 text-zinc-500 dark:text-zinc-400 hover:text-orange-600 dark:hover:text-orange-400 transition-colors cursor-pointer"
          >
            <HelpCircle className="w-5 h-5" />
            <span className="text-[10px] font-bold leading-none">
              {lang === 'mk' ? 'Водич' : 'Guide'}
            </span>
          </button>
        </div>
      </nav>
    </>
  );
};
