'use client';

import React from 'react';
import { BookOpen, Database, Sparkles } from 'lucide-react';
import { CrazyChefLogo } from './CrazyChefLogo';

interface NavbarProps {
  onOpenSetup: () => void;
  onScrollToGallery: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenSetup, onScrollToGallery }) => {
  return (
    <header className="sticky top-0 z-40 w-full backdrop-blur-md bg-white/90 dark:bg-zinc-950/90 border-b border-zinc-200 dark:border-zinc-800">
      <div className="max-w-5xl mx-auto px-3 sm:px-6 h-16 flex items-center justify-between gap-2">
        {/* Crazy Brand Logo */}
        <div className="shrink-0">
          <CrazyChefLogo />
        </div>

        {/* Right buttons - compact, responsive, no overflow */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={onScrollToGallery}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-semibold text-zinc-700 dark:text-zinc-200 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-xl transition-colors cursor-pointer"
          >
            <BookOpen className="w-4 h-4 text-orange-500 shrink-0" />
            <span className="hidden xs:inline sm:inline">Рецепти</span>
          </button>

          <button
            type="button"
            onClick={onOpenSetup}
            className="flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 text-xs sm:text-sm font-semibold bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-100 rounded-xl border border-zinc-200 dark:border-zinc-700 transition-colors cursor-pointer"
          >
            <Database className="w-4 h-4 text-emerald-500 shrink-0" />
            <span className="hidden sm:inline">Подесувања</span>
            <span className="sm:hidden text-xs">Инфо</span>
          </button>
        </div>
      </div>
    </header>
  );
};
