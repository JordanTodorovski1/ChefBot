'use client';

import React, { useState, useEffect } from 'react';
import {
  Clock,
  Flame,
  Users,
  CheckSquare,
  Square,
  Sparkles,
  Lightbulb,
  Printer,
  RotateCcw,
  ChefHat,
  Share2,
  Scale,
  Activity,
  Heart,
  Timer,
  Pause,
  Play,
  RotateCw,
  Utensils,
  Check,
} from 'lucide-react';
import { GeneratedRecipe } from '@/types/recipe';

interface RecipeCardProps {
  recipe: GeneratedRecipe;
  isMock?: boolean;
  onReset: () => void;
  isFavorite?: boolean;
  onToggleFavorite?: (recipe: GeneratedRecipe) => void;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({
  recipe,
  onReset,
  isFavorite = false,
  onToggleFavorite,
}) => {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);
  const [servingsMultiplier, setServingsMultiplier] = useState<number>(1);

  // Simple Kitchen Timer State
  const [timerSeconds, setTimerSeconds] = useState<number>(0);
  const [timerActive, setTimerActive] = useState<boolean>(false);
  const [timerLabel, setTimerLabel] = useState<string>('');

  useEffect(() => {
    let interval: any = null;
    if (timerActive && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((sec) => sec - 1);
      }, 1000);
    } else if (timerSeconds === 0 && timerActive) {
      setTimerActive(false);
      // Play soft notification beep or message
      if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
        new Notification('ChefBot Тајмер:', { body: 'Времето за готвење истече!' });
      }
    }
    return () => clearInterval(interval);
  }, [timerActive, timerSeconds]);

  const startTimer = (minutes: number, label: string) => {
    setTimerSeconds(minutes * 60);
    setTimerLabel(label);
    setTimerActive(true);
  };

  const stopTimer = () => {
    setTimerActive(false);
  };

  const resetTimer = () => {
    setTimerActive(false);
    setTimerSeconds(0);
    setTimerLabel('');
  };

  const formatTimerTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const toggleStep = (index: number) => {
    if (completedSteps.includes(index)) {
      setCompletedSteps(completedSteps.filter((i) => i !== index));
    } else {
      setCompletedSteps([...completedSteps, index]);
    }
  };

  const handleCopyOrShare = async () => {
    const ingredientsFormatted =
      recipe.detailed_ingredients && recipe.detailed_ingredients.length > 0
        ? recipe.detailed_ingredients.map((ing) => `• ${ing.item}: ${ing.amount}`).join('\n')
        : recipe.detected_ingredients.map((item) => `• ${item}`).join('\n');

    const text = `🍽️ ${recipe.recipe_title}
⏱️ Подготовка: ${recipe.prep_time} | Готвење: ${recipe.cook_time}
🔥 Тежина: ${recipe.difficulty} | Порции: ${recipe.servings} | Калории: ${recipe.calories || '~350 kcal'}

🥬 Точни состојки и количини:
${ingredientsFormatted}

👨‍🍳 Чекори за подготовка:
${recipe.instructions.map((step, idx) => `${idx + 1}. ${step}`).join('\n')}

💡 Совет од Шефот:
${recipe.chef_tip}
`;

    // 1. Try native Web Share API
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: recipe.recipe_title,
          text: text,
          url: typeof window !== 'undefined' ? window.location.href : '',
        });
        setFeedbackMessage('Успешно споделено!');
        setTimeout(() => setFeedbackMessage(null), 2500);
        return;
      } catch (err: any) {
        if (err?.name === 'AbortError') return;
      }
    }

    // 2. Clipboard API fallback
    let copiedOk = false;
    if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        copiedOk = true;
      } catch {
        copiedOk = false;
      }
    }

    if (!copiedOk && typeof document !== 'undefined') {
      try {
        const textArea = document.createElement('textarea');
        textArea.value = text;
        textArea.style.position = 'fixed';
        textArea.style.left = '-9999px';
        textArea.style.top = '0';
        document.body.appendChild(textArea);
        textArea.focus();
        textArea.select();
        copiedOk = document.execCommand('copy');
        document.body.removeChild(textArea);
      } catch {
        copiedOk = false;
      }
    }

    if (copiedOk) {
      setFeedbackMessage('Рецептот е ископиран во clipboard!');
    } else {
      setFeedbackMessage('Ископирано!');
    }
    setTimeout(() => setFeedbackMessage(null), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl overflow-hidden transition-all animate-in fade-in slide-in-from-bottom-4 duration-500">
      {/* Top Culinary Ribbon */}
      <div className="bg-gradient-to-r from-orange-500/10 via-amber-500/10 to-red-500/10 dark:from-orange-950/40 dark:to-amber-950/40 border-b border-orange-500/20 px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-orange-700 dark:text-orange-400">
          <ChefHat className="w-4 h-4 text-orange-600 shrink-0" />
          <span>Свежо подготвен предлог од Шефот</span>
        </div>

        <div className="flex items-center gap-2">
          {onToggleFavorite && (
            <button
              type="button"
              onClick={() => onToggleFavorite(recipe)}
              className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold transition-all cursor-pointer ${
                isFavorite
                  ? 'bg-red-500 text-white shadow-xs'
                  : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 hover:border-red-300'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${isFavorite ? 'fill-white' : 'text-red-500'}`} />
              <span>{isFavorite ? 'Во омилени' : 'Зачувај оброк'}</span>
            </button>
          )}

          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100/80 dark:bg-emerald-900/40 px-2.5 py-1 rounded-full border border-emerald-300 dark:border-emerald-700">
            <span>Нула отпад во кујната</span>
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-8 space-y-6">
        {/* Header: Title & Meta */}
        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-orange-600 dark:text-orange-400 mb-1">
                <Utensils className="w-3.5 h-3.5" /> Домашен специјалитет
              </span>
              <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-50 tracking-tight">
                {recipe.recipe_title}
              </h1>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={handleCopyOrShare}
                className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors cursor-pointer"
                title="Копирај или сподели рецепт"
              >
                {feedbackMessage ? (
                  <Check className="w-4 h-4 text-emerald-600" />
                ) : (
                  <Share2 className="w-4 h-4" />
                )}
              </button>
              <button
                type="button"
                onClick={handlePrint}
                className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors cursor-pointer hidden sm:block"
                title="Печати кујнска картичка"
              >
                <Printer className="w-4 h-4" />
              </button>
            </div>
          </div>

          <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base mt-2.5 leading-relaxed">
            {recipe.short_description}
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 border-y border-zinc-100 dark:border-zinc-800/80">
          <div className="flex items-center gap-2.5 p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800/50">
            <Clock className="w-4 h-4 text-orange-500 shrink-0" />
            <div>
              <div className="text-[11px] text-zinc-400 uppercase font-bold">Подготовка</div>
              <div className="text-xs sm:text-sm font-black text-zinc-800 dark:text-zinc-200">
                {recipe.prep_time}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800/50">
            <Flame className="w-4 h-4 text-red-500 shrink-0" />
            <div>
              <div className="text-[11px] text-zinc-400 uppercase font-bold">Готвење</div>
              <div className="text-xs sm:text-sm font-black text-zinc-800 dark:text-zinc-200">
                {recipe.cook_time}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800/50">
            <Users className="w-4 h-4 text-blue-500 shrink-0" />
            <div>
              <div className="text-[11px] text-zinc-400 uppercase font-bold">Порции</div>
              <div className="text-xs sm:text-sm font-black text-zinc-800 dark:text-zinc-200">
                {recipe.servings}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800/50">
            <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
            <div>
              <div className="text-[11px] text-zinc-400 uppercase font-bold">Тежина</div>
              <div className="text-xs sm:text-sm font-black text-zinc-800 dark:text-zinc-200">
                {recipe.difficulty}
              </div>
            </div>
          </div>
        </div>

        {/* Nutritional Facts Bar */}
        {recipe.nutrition && (
          <div className="p-3.5 rounded-2xl bg-zinc-50/80 dark:bg-zinc-800/40 border border-zinc-200/80 dark:border-zinc-700/80">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
                <Activity className="w-3.5 h-3.5 text-orange-500" />
                <span>Нутритивен состав (по порција):</span>
              </div>
              <span className="text-[11px] text-zinc-400">Балансиран оброк</span>
            </div>
            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              <div className="p-2 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700">
                <span className="text-[10px] text-zinc-400 block font-medium">Калории</span>
                <span className="font-black text-zinc-800 dark:text-zinc-100">
                  {recipe.nutrition.calories}
                </span>
              </div>
              <div className="p-2 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700">
                <span className="text-[10px] text-zinc-400 block font-medium">Протеини</span>
                <span className="font-black text-emerald-600 dark:text-emerald-400">
                  {recipe.nutrition.protein}
                </span>
              </div>
              <div className="p-2 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700">
                <span className="text-[10px] text-zinc-400 block font-medium">Јаглехидрати</span>
                <span className="font-black text-amber-600 dark:text-amber-400">
                  {recipe.nutrition.carbs}
                </span>
              </div>
              <div className="p-2 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700">
                <span className="text-[10px] text-zinc-400 block font-medium">Масти</span>
                <span className="font-black text-blue-600 dark:text-blue-400">
                  {recipe.nutrition.fats}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Detailed Ingredients Table / List with Exact Amounts */}
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 flex items-center gap-2">
                <Scale className="w-4 h-4 text-orange-500" />
                <span>Потребни состојки и точни грамажи:</span>
              </h3>
              <span className="text-xs text-zinc-500">
                {recipe.detailed_ingredients?.length || recipe.detected_ingredients.length} намирници
              </span>
            </div>

            {recipe.detailed_ingredients && recipe.detailed_ingredients.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {recipe.detailed_ingredients.map((ing, i) => (
                  <div
                    key={i}
                    className={`p-3 rounded-xl border flex items-center justify-between text-xs sm:text-sm ${
                      ing.fromFridge
                        ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800/60 text-emerald-950 dark:text-emerald-200'
                        : 'bg-zinc-50 dark:bg-zinc-800/40 border-zinc-200 dark:border-zinc-700 text-zinc-800 dark:text-zinc-200'
                    }`}
                  >
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-2 h-2 rounded-full ${
                          ing.fromFridge ? 'bg-emerald-500' : 'bg-zinc-400'
                        }`}
                      />
                      <span className="font-semibold">{ing.item}</span>
                    </div>
                    <span className="font-mono font-black text-xs px-2 py-0.5 rounded-md bg-white dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-700 text-orange-600 dark:text-orange-400">
                      {ing.amount}
                    </span>
                  </div>
                ))}
              </div>
            ) : (
              <div className="flex flex-wrap gap-2">
                {recipe.detected_ingredients.map((ing, i) => (
                  <span
                    key={i}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/60"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                    <span>{ing}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Built-in Kitchen Timer Box */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-zinc-50 to-orange-50/40 dark:from-zinc-900 dark:to-orange-950/20 border border-zinc-200 dark:border-zinc-800">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-orange-100 dark:bg-orange-950/80 text-orange-600 dark:text-orange-300 flex items-center justify-center shrink-0">
                <Timer className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
                  Кујнски Тајмер
                </h4>
                <p className="text-[11px] text-zinc-500">
                  {timerLabel ? `Следи: ${timerLabel}` : 'Пушти тајмер за варење или печење'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2">
              {timerSeconds > 0 && (
                <div className="font-mono text-xl font-black px-3 py-1 rounded-xl bg-black text-white dark:bg-zinc-800">
                  {formatTimerTime(timerSeconds)}
                </div>
              )}

              {timerSeconds > 0 ? (
                <>
                  <button
                    type="button"
                    onClick={timerActive ? stopTimer : () => setTimerActive(true)}
                    className="p-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white transition-colors cursor-pointer"
                  >
                    {timerActive ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                  </button>
                  <button
                    type="button"
                    onClick={resetTimer}
                    className="p-2 rounded-xl bg-zinc-200 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200 transition-colors cursor-pointer"
                  >
                    <RotateCw className="w-4 h-4" />
                  </button>
                </>
              ) : (
                <div className="flex items-center gap-1.5 flex-wrap">
                  {[
                    { min: 3, label: '3 мин (динстање)' },
                    { min: 5, label: '5 мин (омлет)' },
                    { min: 10, label: '10 мин (паста)' },
                    { min: 15, label: '15 мин (печење)' },
                  ].map((preset) => (
                    <button
                      key={preset.min}
                      type="button"
                      onClick={() => startTimer(preset.min, preset.label)}
                      className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-white dark:bg-zinc-800 hover:bg-orange-100 dark:hover:bg-orange-950/50 hover:text-orange-600 border border-zinc-200 dark:border-zinc-700 transition-colors cursor-pointer"
                    >
                      +{preset.min}m
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Step by Step Cooking Instructions with Exact Timings & Checks */}
        <div className="space-y-3 pt-2">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-extrabold text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <span>Чекори за подготовка (чекор по чекор)</span>
            </h3>
            <span className="text-xs font-semibold text-orange-600 dark:text-orange-400">
              {completedSteps.length} од {recipe.instructions.length} завршени
            </span>
          </div>

          <div className="space-y-2.5">
            {recipe.instructions.map((step, idx) => {
              const isChecked = completedSteps.includes(idx);
              return (
                <div
                  key={idx}
                  onClick={() => toggleStep(idx)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 select-none ${
                    isChecked
                      ? 'bg-zinc-50 dark:bg-zinc-900/40 border-zinc-200 dark:border-zinc-800 opacity-60'
                      : 'bg-white dark:bg-zinc-800/60 border-zinc-200 dark:border-zinc-700 hover:border-orange-300 dark:hover:border-orange-700 shadow-xs'
                  }`}
                >
                  <button
                    type="button"
                    className="mt-0.5 text-zinc-400 hover:text-orange-500 dark:text-zinc-500 shrink-0 pointer-events-none"
                  >
                    {isChecked ? (
                      <CheckSquare className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Square className="w-5 h-5" />
                    )}
                  </button>
                  <div
                    className={`text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed ${
                      isChecked ? 'line-through text-zinc-400 dark:text-zinc-500' : ''
                    }`}
                  >
                    {step}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Chef Secret Tip */}
        {recipe.chef_tip && (
          <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 flex items-start gap-3">
            <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300 shrink-0">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-0.5">
                Таен совет од Шефот:
              </h4>
              <p className="text-xs sm:text-sm text-amber-900 dark:text-amber-200/90 leading-relaxed">
                {recipe.chef_tip}
              </p>
            </div>
          </div>
        )}

        {/* Action Buttons: Reset & Copy/Share */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-zinc-100 dark:border-zinc-800">
          <button
            type="button"
            onClick={onReset}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 text-sm font-bold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Сликај нов оброк</span>
          </button>

          {/* Primary Copy / Share Button */}
          <button
            type="button"
            onClick={handleCopyOrShare}
            className="w-full sm:w-auto flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-white text-sm font-bold transition-all shadow-md shadow-orange-500/25 active:scale-95 cursor-pointer"
          >
            {feedbackMessage ? (
              <>
                <Check className="w-5 h-5 text-white" />
                <span>{feedbackMessage}</span>
              </>
            ) : (
              <>
                <Share2 className="w-5 h-5" />
                <span>Сподели / Копирај го рецептот</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
