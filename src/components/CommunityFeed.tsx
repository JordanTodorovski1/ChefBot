'use client';

import React, { useState } from 'react';
import { BookOpen, Clock, Flame, Users, Sparkles, ChefHat, ExternalLink, X, Share2, Check, Scale } from 'lucide-react';
import { GeneratedRecipe } from '@/types/recipe';

interface CommunityFeedProps {
  recipes: GeneratedRecipe[];
  isLoading: boolean;
  onSelectRecipe: (recipe: GeneratedRecipe) => void;
}

export const CommunityFeed: React.FC<CommunityFeedProps> = ({
  recipes,
  isLoading,
  onSelectRecipe,
}) => {
  const [selectedModalRecipe, setSelectedModalRecipe] = useState<GeneratedRecipe | null>(null);
  const [modalCopied, setModalCopied] = useState<boolean>(false);

  const handleModalShare = async (recipe: GeneratedRecipe) => {
    const ingredientsFormatted =
      recipe.detailed_ingredients && recipe.detailed_ingredients.length > 0
        ? recipe.detailed_ingredients.map((ing) => `• ${ing.item}: ${ing.amount}`).join('\n')
        : recipe.detected_ingredients.map((item) => `• ${item}`).join('\n');

    const text = `🍽️ ${recipe.recipe_title}
⏱️ Подготовка: ${recipe.prep_time} | Готвење: ${recipe.cook_time}

🥬 Состојки:
${ingredientsFormatted}

👨‍🍳 Чекори:
${recipe.instructions.map((step, idx) => `${idx + 1}. ${step}`).join('\n')}

💡 Совет: ${recipe.chef_tip}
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
    <section id="community-gallery" className="w-full pt-10 sm:pt-16 pb-12">
      {/* Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400 mb-1">
            <BookOpen className="w-4 h-4" />
            <span>Јавна База на податоци</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold text-zinc-900 dark:text-zinc-50 tracking-tight">
            Што зготвија другите од својот фрижидер?
          </h2>
          <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
            Сите рецепти генерирани од корисници се зачувуваат во базата во реално време.
          </p>
        </div>

        <div className="text-xs font-semibold text-zinc-500 bg-zinc-100 dark:bg-zinc-800 px-3 py-1.5 rounded-lg border border-zinc-200 dark:border-zinc-700 w-fit">
          Вкупно зачувани: {recipes.length}
        </div>
      </div>

      {/* Grid of recipes */}
      {isLoading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="h-64 rounded-2xl bg-zinc-100 dark:bg-zinc-800/50 animate-pulse border border-zinc-200 dark:border-zinc-800"
            />
          ))}
        </div>
      ) : recipes.length === 0 ? (
        <div className="text-center py-12 border-2 border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl">
          <ChefHat className="w-10 h-10 text-zinc-400 mx-auto mb-2" />
          <p className="text-sm text-zinc-500">Сѐ уште нема зачувано рецепти. Биди првиот што ќе слика!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {recipes.map((recipe, idx) => (
            <div
              key={recipe.id || idx}
              onClick={() => setSelectedModalRecipe(recipe)}
              className="group bg-white dark:bg-zinc-900 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:border-orange-400 dark:hover:border-orange-500/50 transition-all shadow-sm hover:shadow-md cursor-pointer overflow-hidden flex flex-col justify-between"
            >
              <div>
                {/* Image if available */}
                {recipe.image_url && (
                  <div className="h-44 w-full overflow-hidden bg-zinc-100 dark:bg-zinc-800 relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={recipe.image_url}
                      alt={recipe.recipe_title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2.5 right-2.5 bg-black/70 backdrop-blur-sm text-white text-[11px] font-semibold px-2.5 py-0.5 rounded-full flex items-center gap-1">
                      <Clock className="w-3 h-3 text-orange-400" />
                      <span>{recipe.prep_time}</span>
                    </div>
                  </div>
                )}

                <div className="p-4 sm:p-5">
                  <h3 className="font-bold text-base text-zinc-900 dark:text-zinc-100 group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors line-clamp-1">
                    {recipe.recipe_title}
                  </h3>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                    {recipe.short_description}
                  </p>

                  {/* Detected ingredients badges */}
                  <div className="mt-3 flex flex-wrap gap-1.5">
                    {recipe.detected_ingredients?.slice(0, 4).map((ing, i) => (
                      <span
                        key={i}
                        className="text-[11px] px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 font-medium"
                      >
                        {ing}
                      </span>
                    ))}
                    {recipe.detected_ingredients?.length > 4 && (
                      <span className="text-[11px] px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-500">
                        +{recipe.detected_ingredients.length - 4}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Bottom footer */}
              <div className="px-5 py-3 border-t border-zinc-100 dark:border-zinc-800/60 bg-zinc-50/50 dark:bg-zinc-900/50 flex items-center justify-between text-xs text-zinc-500">
                <span className="flex items-center gap-1">
                  <Flame className="w-3.5 h-3.5 text-orange-500" />
                  <span>{recipe.difficulty}</span>
                </span>
                <span className="text-orange-600 dark:text-orange-400 font-medium group-hover:underline flex items-center gap-0.5">
                  Отвори рецепт &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Recipe Modal */}
      {selectedModalRecipe && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in"
          onClick={() => setSelectedModalRecipe(null)}
        >
          <div
            className="bg-white dark:bg-zinc-900 rounded-3xl max-w-2xl w-full max-h-[85vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-zinc-200 dark:border-zinc-800 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedModalRecipe(null)}
              className="absolute top-4 right-4 p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 text-zinc-500 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <span className="text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400">
              Рецепт од заедницата
            </span>
            <h2 className="text-2xl font-extrabold text-zinc-900 dark:text-zinc-50 mt-1">
              {selectedModalRecipe.recipe_title}
            </h2>
            <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2">
              {selectedModalRecipe.short_description}
            </p>

            {/* Stats */}
            <div className="flex flex-wrap gap-4 py-3 my-4 border-y border-zinc-100 dark:border-zinc-800 text-xs text-zinc-700 dark:text-zinc-300 font-medium">
              <span>⏱️ Подготовка: {selectedModalRecipe.prep_time}</span>
              <span>🔥 Готвење: {selectedModalRecipe.cook_time}</span>
              <span>🍽️ Порции: {selectedModalRecipe.servings}</span>
              <span>📊 Тежина: {selectedModalRecipe.difficulty}</span>
            </div>

            {/* Ingredients with amounts if available */}
            <div className="mb-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2 flex items-center gap-1.5">
                <Scale className="w-3.5 h-3.5 text-orange-500" />
                <span>Потребни состојки и количини:</span>
              </h4>

              {selectedModalRecipe.detailed_ingredients && selectedModalRecipe.detailed_ingredients.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedModalRecipe.detailed_ingredients.map((ing, i) => (
                    <div
                      key={i}
                      className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-800/50 flex items-center justify-between text-xs"
                    >
                      <span className="font-medium text-zinc-800 dark:text-zinc-200">{ing.item}</span>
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
              <h4 className="text-xs font-bold uppercase tracking-wider text-zinc-500 mb-2">
                Чекори за подготовка:
              </h4>
              {selectedModalRecipe.instructions?.map((step, idx) => (
                <div key={idx} className="p-3 rounded-xl bg-zinc-50 dark:bg-zinc-800/40 text-sm leading-relaxed">
                  {step}
                </div>
              ))}
            </div>

            {/* Chef Tip */}
            {selectedModalRecipe.chef_tip && (
              <div className="p-4 rounded-xl bg-amber-50 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/50 text-xs text-amber-900 dark:text-amber-200 mb-6">
                💡 <span className="font-semibold">Совет од Шефот:</span> {selectedModalRecipe.chef_tip}
              </div>
            )}

            {/* Modal Footer: Copy / Share button */}
            <div className="flex justify-end pt-3 border-t border-zinc-100 dark:border-zinc-800">
              <button
                type="button"
                onClick={() => handleModalShare(selectedModalRecipe)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold text-sm transition-all shadow-md shadow-orange-600/20 active:scale-95 cursor-pointer"
              >
                {modalCopied ? <Check className="w-4 h-4" /> : <Share2 className="w-4 h-4" />}
                <span>{modalCopied ? 'Ископирано / Споделено!' : 'Копирај / Сподели рецепт'}</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
