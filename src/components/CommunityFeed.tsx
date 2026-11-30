'use client';

import React, { useState, useMemo, useEffect } from 'react';
import {
  BookOpen,
  Clock,
  Flame,
  ChefHat,
  X,
  Share2,
  Check,
  Scale,
  Search,
  Heart,
  Utensils,
  ChevronLeft,
  ChevronRight,
  ChevronsLeft,
  ChevronsRight,
} from 'lucide-react';
import { GeneratedRecipe } from '@/types/recipe';
import { Translations } from '@/lib/i18n';

interface CommunityFeedProps {
  recipes: GeneratedRecipe[];
  isLoading: boolean;
  onSelectRecipe: (recipe: GeneratedRecipe) => void;
  favorites?: string[];
  onToggleFavorite?: (recipe: GeneratedRecipe) => void;
  t: Translations;
}

export const CommunityFeed: React.FC<CommunityFeedProps> = ({
  recipes,
  isLoading,
  onSelectRecipe,
  favorites = [],
  onToggleFavorite,
  t,
}) => {
  const [selectedModalRecipe, setSelectedModalRecipe] = useState<GeneratedRecipe | null>(null);
  const [modalCopied, setModalCopied] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeCategory, setActiveCategory] = useState<string>('all');

  // Filter recipes by category and search query
  const filteredRecipes = useMemo(() => {
    return recipes.filter((r) => {
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        r.recipe_title.toLowerCase().includes(query) ||
        r.short_description?.toLowerCase().includes(query) ||
        r.detected_ingredients?.some((ing) => ing.toLowerCase().includes(query));

      if (!matchesSearch) return false;

      if (activeCategory === 'quick') {
        const timeStr = `${r.prep_time} ${r.cook_time}`.toLowerCase();
        return timeStr.includes('5') || timeStr.includes('10') || timeStr.includes('15');
      }
      if (activeCategory === 'eggs') {
        const ingStr = r.detected_ingredients?.join(' ').toLowerCase() || '';
        return ingStr.includes('egg') || ingStr.includes('јај') || ingStr.includes('chees') || ingStr.includes('сирењ') || ingStr.includes('feta');
      }
      if (activeCategory === 'pasta') {
        const allText = `${r.recipe_title} ${r.detected_ingredients?.join(' ')}`.toLowerCase();
        return allText.includes('pasta') || allText.includes('паста') || allText.includes('макарон') || allText.includes('noodle') || allText.includes('sauce');
      }
      if (activeCategory === 'healthy') {
        const allText = `${r.recipe_title} ${r.short_description}`.toLowerCase();
        return allText.includes('salad') || allText.includes('green') || allText.includes('салат') || allText.includes('здраво') || allText.includes('vegetable');
      }

      return true;
    });
  }, [recipes, searchQuery, activeCategory]);

  // Pagination State (12 recipes per page for maximum speed and instant responsiveness)
  const [currentPage, setCurrentPage] = useState<number>(1);
  const itemsPerPage = 12;

  // Reset to first page when search query or category filter changes
  useEffect(() => {
    setCurrentPage(1);
  }, [searchQuery, activeCategory]);

  const totalPages = Math.max(1, Math.ceil(filteredRecipes.length / itemsPerPage));
  const startIndex = (currentPage - 1) * itemsPerPage;
  const endIndex = Math.min(startIndex + itemsPerPage, filteredRecipes.length);

  const paginatedRecipes = useMemo(() => {
    return filteredRecipes.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredRecipes, startIndex, itemsPerPage]);

  const goToPage = (page: number) => {
    const validPage = Math.max(1, Math.min(page, totalPages));
    setCurrentPage(validPage);
    const galleryEl = document.getElementById('community-gallery');
    if (galleryEl) {
      galleryEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleModalShare = async (recipe: GeneratedRecipe) => {
    const ingredientsFormatted =
      recipe.detailed_ingredients && recipe.detailed_ingredients.length > 0
        ? recipe.detailed_ingredients.map((ing) => `• ${ing.item}: ${ing.amount}`).join('\n')
        : recipe.detected_ingredients.map((item) => `• ${item}`).join('\n');

    const text = `🍽️ ${recipe.recipe_title}
⏱️ ${t.recipe.prepTime}: ${recipe.prep_time} | ${t.recipe.cookTime}: ${recipe.cook_time}

🥬 ${t.recipe.ingredientsTitle}
${ingredientsFormatted}

👨‍🍳 ${t.recipe.stepsTitle}:
${recipe.instructions.map((step, idx) => `${idx + 1}. ${step}`).join('\n')}

💡 ${t.recipe.chefTipTitle} ${recipe.chef_tip}
`;

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: recipe.recipe_title,
          text: text,
          url: typeof window !== 'undefined' ? window.location.href : '',
        });
        setModalCopied(true);
        setTimeout(() => setModalCopied(false), 2000);
        return;
      } catch (err: any) {
        if (err?.name === 'AbortError') return;
      }
    }

    let ok = false;
    if (typeof navigator !== 'undefined' && navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        ok = true;
      } catch {
        ok = false;
      }
    }

    if (!ok && typeof document !== 'undefined') {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand('copy');
        document.body.removeChild(textArea);
        ok = true;
      } catch {
        ok = false;
      }
    }

    setModalCopied(true);
    setTimeout(() => setModalCopied(false), 2500);
  };

  return (
    <section id="community-gallery" className="w-full pt-10 sm:pt-14 pb-12">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-6">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-extrabold uppercase tracking-wider text-orange-600 dark:text-orange-400 mb-1.5">
            <Utensils className="w-4 h-4" />
            <span>{t.gallery.badge}</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-50 tracking-tight">
            {t.gallery.title}
          </h2>
          <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1 max-w-xl">
            {t.gallery.subtitle}
          </p>
        </div>

        <div className="text-xs font-bold text-zinc-500 bg-white dark:bg-zinc-800 px-3.5 py-2 rounded-xl border border-zinc-200 dark:border-zinc-700 w-fit shrink-0 shadow-xs">
          🍳 {filteredRecipes.length !== recipes.length ? `${filteredRecipes.length} / ${recipes.length}` : recipes.length} {t.gallery.countLabel}
        </div>
      </div>

      {/* Search and Category Filter Toolbar */}
      <div className="space-y-3 mb-8">
        {/* Search Bar */}
        <div className="relative max-w-md">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.gallery.searchPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/40 shadow-xs"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-zinc-400 hover:text-zinc-600 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar">
          {t.gallery.categories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                activeCategory === cat.id
                  ? 'bg-orange-600 text-white shadow-xs'
                  : 'bg-white dark:bg-zinc-900 text-zinc-600 dark:text-zinc-300 border border-zinc-200 dark:border-zinc-800 hover:border-orange-300'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of recipes */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {[1, 2, 3, 4].map((n) => (
            <div
              key={n}
              className="h-64 rounded-3xl bg-zinc-100 dark:bg-zinc-800/50 animate-pulse border border-zinc-200 dark:border-zinc-800"
            />
          ))}
        </div>
      ) : filteredRecipes.length === 0 ? (
        <div className="text-center py-14 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-3xl bg-white/50 dark:bg-zinc-900/50">
          <ChefHat className="w-12 h-12 text-zinc-400 mx-auto mb-2" />
          <h3 className="font-bold text-sm text-zinc-700 dark:text-zinc-200">{t.gallery.noResultsTitle}</h3>
          <p className="text-xs text-zinc-500 mt-1">{t.gallery.noResultsDesc}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {paginatedRecipes.map((recipe, idx) => {
            const isFav = favorites.includes(recipe.id || recipe.recipe_title);
            return (
              <div
                key={recipe.id || idx}
                onClick={() => {
                  if (onSelectRecipe) {
                    onSelectRecipe(recipe);
                  } else {
                    setSelectedModalRecipe(recipe);
                  }
                }}
                className="group bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200/90 dark:border-zinc-800 hover:border-orange-400 dark:hover:border-orange-500/50 transition-all shadow-sm hover:shadow-md cursor-pointer overflow-hidden flex flex-col justify-between"
              >
                <div>
                  {/* Image */}
                  {recipe.image_url && (
                    <div className="h-44 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 relative">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={recipe.image_url}
                        alt={recipe.recipe_title}
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      <div className="absolute top-2.5 right-2.5 bg-black/70 backdrop-blur-sm text-white text-[11px] font-bold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                        <Clock className="w-3 h-3 text-orange-400" />
                        <span>{recipe.prep_time}</span>
                      </div>

                      {onToggleFavorite && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            onToggleFavorite(recipe);
                          }}
                          className="absolute top-2.5 left-2.5 p-2 rounded-full bg-black/50 hover:bg-black/70 backdrop-blur-sm transition-all"
                        >
                          <Heart
                            className={`w-3.5 h-3.5 ${
                              isFav ? 'fill-red-500 text-red-500' : 'text-white'
                            }`}
                          />
                        </button>
                      )}
                    </div>
                  )}

                  <div className="p-4 sm:p-5">
                    <h3 className="font-extrabold text-base text-zinc-900 dark:text-zinc-100 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors line-clamp-1">
                      {recipe.recipe_title}
                    </h3>
                    <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                      {recipe.short_description}
                    </p>

                    {/* Detected ingredients badges */}
                    <div className="mt-3 flex flex-wrap gap-1.5">
                      {recipe.detected_ingredients?.slice(0, 3).map((ing, i) => (
                        <span
                          key={i}
                          className="text-[11px] px-2.5 py-0.5 rounded-lg bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-300 font-semibold border border-emerald-100 dark:border-emerald-900/40"
                        >
                          {ing}
                        </span>
                      ))}
                      {recipe.detected_ingredients?.length > 3 && (
                        <span className="text-[11px] px-2 py-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-800 text-zinc-500 font-bold">
                          +{recipe.detected_ingredients.length - 3}
                        </span>
                      )}
                    </div>
                  </div>
                </div>

                {/* Bottom footer */}
                <div className="px-5 py-3 border-t border-zinc-100 dark:border-zinc-800/60 bg-zinc-50/50 dark:bg-zinc-900/50 flex items-center justify-between text-xs text-zinc-500">
                  <span className="flex items-center gap-1 font-semibold">
                    <Flame className="w-3.5 h-3.5 text-orange-500" />
                    <span>{recipe.difficulty}</span>
                  </span>
                  <span className="text-orange-600 dark:text-orange-400 font-bold group-hover:translate-x-0.5 transition-transform flex items-center gap-0.5">
                    {t.gallery.viewRecipe} &rarr;
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Pagination Controls */}
      {totalPages > 1 && (
        <div className="mt-10 pt-6 border-t border-zinc-200/80 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-xs font-medium text-zinc-500">
            {t.gallery.pagination.showing}{' '}
            <span className="font-black text-zinc-800 dark:text-zinc-200">{startIndex + 1}</span>-
            <span className="font-black text-zinc-800 dark:text-zinc-200">{endIndex}</span>{' '}
            {t.gallery.pagination.of}{' '}
            <span className="font-black text-orange-600 dark:text-orange-400">{filteredRecipes.length}</span>{' '}
            {t.gallery.pagination.recipes}
          </div>

          <div className="flex items-center gap-1.5 flex-wrap justify-center">
            {/* First Page */}
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => goToPage(1)}
              title="First Page"
              className={`p-2 rounded-xl border text-xs font-bold transition-all ${
                currentPage === 1
                  ? 'border-zinc-200 dark:border-zinc-800 text-zinc-300 dark:text-zinc-700 opacity-50 cursor-not-allowed'
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-orange-400 dark:hover:border-orange-500/50 cursor-pointer active:scale-95'
              }`}
            >
              <ChevronsLeft className="w-4 h-4" />
            </button>

            {/* Previous Page */}
            <button
              type="button"
              disabled={currentPage === 1}
              onClick={() => goToPage(currentPage - 1)}
              className={`flex items-center gap-1 px-3 py-2 rounded-xl border text-xs font-bold transition-all ${
                currentPage === 1
                  ? 'border-zinc-200 dark:border-zinc-800 text-zinc-300 dark:text-zinc-700 opacity-50 cursor-not-allowed'
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-orange-400 dark:hover:border-orange-500/50 cursor-pointer active:scale-95'
              }`}
            >
              <ChevronLeft className="w-3.5 h-3.5" />
              <span>{t.gallery.pagination.prev}</span>
            </button>

            {/* Page Number Pills */}
            {Array.from({ length: totalPages }, (_, i) => i + 1)
              .filter((p) => p === 1 || p === totalPages || Math.abs(p - currentPage) <= 1)
              .map((p, idx, arr) => {
                const prev = arr[idx - 1];
                const showEllipsis = prev && p - prev > 1;
                return (
                  <React.Fragment key={p}>
                    {showEllipsis && (
                      <span className="px-1.5 text-xs text-zinc-400 font-bold">...</span>
                    )}
                    <button
                      type="button"
                      onClick={() => goToPage(p)}
                      className={`min-w-9 h-9 px-2 rounded-xl text-xs font-black transition-all cursor-pointer ${
                        currentPage === p
                          ? 'bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/20'
                          : 'bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300 hover:border-orange-400 dark:hover:border-orange-500/50'
                      }`}
                    >
                      {p}
                    </button>
                  </React.Fragment>
                );
              })}

            {/* Next Page */}
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => goToPage(currentPage + 1)}
              className={`flex items-center gap-1 px-3 py-2 rounded-xl border text-xs font-bold transition-all ${
                currentPage === totalPages
                  ? 'border-zinc-200 dark:border-zinc-800 text-zinc-300 dark:text-zinc-700 opacity-50 cursor-not-allowed'
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-orange-400 dark:hover:border-orange-500/50 cursor-pointer active:scale-95'
              }`}
            >
              <span>{t.gallery.pagination.next}</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>

            {/* Last Page */}
            <button
              type="button"
              disabled={currentPage === totalPages}
              onClick={() => goToPage(totalPages)}
              title="Last Page"
              className={`p-2 rounded-xl border text-xs font-bold transition-all ${
                currentPage === totalPages
                  ? 'border-zinc-200 dark:border-zinc-800 text-zinc-300 dark:text-zinc-700 opacity-50 cursor-not-allowed'
                  : 'border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 text-zinc-700 dark:text-zinc-300 hover:border-orange-400 dark:hover:border-orange-500/50 cursor-pointer active:scale-95'
              }`}
            >
              <ChevronsRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* Recipe Modal */}
      {selectedModalRecipe && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-md animate-in fade-in"
          onClick={() => setSelectedModalRecipe(null)}
        >
          <div
            className="bg-white dark:bg-zinc-900 rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-zinc-200 dark:border-zinc-800 relative text-zinc-900 dark:text-zinc-100"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedModalRecipe(null)}
              className="absolute top-4 right-4 p-2.5 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-500 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-black uppercase tracking-wider text-orange-600 dark:text-orange-400">
              {t.nav.cookbook}
            </span>
            <h2 className="text-2xl font-black text-zinc-900 dark:text-zinc-50 mt-1">
              {selectedModalRecipe.recipe_title}
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
              {selectedModalRecipe.short_description}
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-4 py-3 my-4 border-y border-zinc-100 dark:border-zinc-800 text-xs font-bold text-zinc-700 dark:text-zinc-300">
              <span>⏱️ {t.recipe.prepTime}: {selectedModalRecipe.prep_time}</span>
              <span>🔥 {t.recipe.cookTime}: {selectedModalRecipe.cook_time}</span>
              <span>🍽️ {t.recipe.servings}: {selectedModalRecipe.servings}</span>
              <span>📊 {t.recipe.difficulty}: {selectedModalRecipe.difficulty}</span>
            </div>

            {/* Ingredients with amounts */}
            <div className="mb-4">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-zinc-500 mb-2 flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5 text-orange-500" />
                <span>{t.recipe.ingredientsTitle}</span>
              </h4>

              {selectedModalRecipe.detailed_ingredients && selectedModalRecipe.detailed_ingredients.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedModalRecipe.detailed_ingredients.map((ing, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 flex items-center justify-between text-xs"
                    >
                      <span className="font-semibold text-zinc-800 dark:text-zinc-200">{ing.item}</span>
                      <span className="font-mono font-bold text-orange-600 dark:text-orange-400">
                        {ing.amount}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="flex flex-wrap gap-1.5">
                  {selectedModalRecipe.detected_ingredients?.map((ing, i) => (
                    <span
                      key={i}
                      className="text-xs px-2.5 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-medium"
                    >
                      ✓ {ing}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {/* Instructions */}
            <div className="space-y-2 mb-6">
              <h4 className="text-xs font-extrabold uppercase tracking-wider text-zinc-500 mb-2">
                {t.recipe.stepsTitle}:
              </h4>
              {selectedModalRecipe.instructions?.map((step, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 text-sm leading-relaxed">
                  {step}
                </div>
              ))}
            </div>

            {/* Chef Tip */}
            {selectedModalRecipe.chef_tip && (
              <div className="p-4 rounded-2xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 text-xs text-amber-900 dark:text-amber-200 mb-6">
                💡 <span className="font-bold">{t.recipe.chefTipTitle}</span> {selectedModalRecipe.chef_tip}
              </div>
            )}

            {/* Modal Footer: Cook & Share buttons */}
            <div className="flex items-center justify-between pt-3 border-t border-zinc-100 dark:border-zinc-800 gap-2">
              {onSelectRecipe && (
                <button
                  type="button"
                  onClick={() => {
                    const r = selectedModalRecipe;
                    setSelectedModalRecipe(null);
                    onSelectRecipe(r);
                  }}
                  className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs sm:text-sm transition-all shadow-md shadow-orange-500/20 active:scale-95 cursor-pointer"
                >
                  <Utensils className="w-4 h-4" />
                  <span>Cook with Voice Chef</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => handleModalShare(selectedModalRecipe)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-zinc-100 hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 font-bold text-xs sm:text-sm transition-all cursor-pointer"
              >
                {modalCopied ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
                <span>{modalCopied ? t.recipe.copiedFeedback : t.recipe.shareRecipe}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
