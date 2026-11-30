'use client';

import React, { useState, useEffect, useRef } from 'react';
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
  Volume2,
  VolumeX,
  SkipForward,
  SkipBack,
  ShoppingCart,
  X,
  Copy,
  Wine,
  Coins,
  Calendar,
  TrendingDown,
  Monitor,
  Maximize2,
  Plus,
  Minus,
  Dices,
} from 'lucide-react';
import { GeneratedRecipe } from '@/types/recipe';
import { Language, Translations } from '@/lib/i18n';

interface RecipeCardProps {
  recipe: GeneratedRecipe;
  isMock?: boolean;
  onReset: () => void;
  isFavorite?: boolean;
  onToggleFavorite?: (recipe: GeneratedRecipe) => void;
  lang?: Language;
  t: Translations;
}

/**
 * Dynamically scales quantity numbers inside an ingredient string.
 * e.g. "3 large" * 2 = "6 large", "120g" * 2 = "240g", "15ml" * 2 = "30ml"
 */
function scaleQuantityString(amount: string, multiplier: number): string {
  if (multiplier === 1) return amount;
  return amount.replace(/(?<![\d.])(\d+(?:\.\d+)?)(?![\d.])/g, (match) => {
    const num = parseFloat(match);
    if (isNaN(num)) return match;
    const scaled = Math.round(num * multiplier * 10) / 10;
    return scaled.toString();
  });
}

export const RecipeCard: React.FC<RecipeCardProps> = ({
  recipe,
  onReset,
  isFavorite = false,
  onToggleFavorite,
  lang = 'en',
  t,
}) => {
  const [completedSteps, setCompletedSteps] = useState<number[]>([]);
  const [feedbackMessage, setFeedbackMessage] = useState<string | null>(null);

  // Servings Scaler State
  const baseServings = parseInt(recipe.servings) || 2;
  const [servingsCount, setServingsCount] = useState<number>(baseServings);
  const scaleMultiplier = servingsCount / baseServings;

  // Kitchen Timer State
  const [timerSeconds, setTimerSeconds] = useState<number>(0);
  const [timerActive, setTimerActive] = useState<boolean>(false);
  const [timerLabel, setTimerLabel] = useState<string>('');

  // Voice Chef State
  const [isVoiceActive, setIsVoiceActive] = useState<boolean>(false);
  const [isVoicePaused, setIsVoicePaused] = useState<boolean>(false);
  const [currentVoiceStep, setCurrentVoiceStep] = useState<number>(-1);
  const speechRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Modals & Fullscreen Kitchen Display State
  const [isShoppingListOpen, setIsShoppingListOpen] = useState<boolean>(false);
  const [shoppingCopied, setShoppingCopied] = useState<boolean>(false);
  const [isMealPlanOpen, setIsMealPlanOpen] = useState<boolean>(false);
  const [mealPlanCopied, setMealPlanCopied] = useState<boolean>(false);

  const [isKitchenDisplayOpen, setIsKitchenDisplayOpen] = useState<boolean>(false);
  const [displayStepIndex, setDisplayStepIndex] = useState<number>(0);
  const [wakeLockActive, setWakeLockActive] = useState<boolean>(false);
  const wakeLockRef = useRef<any>(null);

  // Computed / Fallback values for Sommelier, Savings & Meal Plan (ensures community recipes always display them)
  const sommelier = recipe.drink_pairing || {
    type: 'wine' as const,
    title: lang === 'mk' ? 'Македонски Траминец или Свежо Шардоне' : 'Crisp Sauvignon Blanc or Greek Assyrtiko',
    description:
      lang === 'mk'
        ? 'Суво бело вино со цветни ароми и балансирана свежина'
        : 'Dry white wine with crisp citrus acidity and mineral undertones',
    pairing_notes:
      lang === 'mk'
        ? 'Природната свежина и киселост совршено ја сечат маснотијата на јадењето и го освежуваат непцето.'
        : 'The lively acidity cuts cleanly through rich fats and cheeses, refreshing the palate after each bite.',
  };

  const savings = recipe.cost_savings || {
    home_cost: lang === 'mk' ? '140 ден.' : '$2.80',
    restaurant_cost: lang === 'mk' ? '520 ден.' : '$15.00',
    food_saved_grams: '450g',
    monthly_estimate: lang === 'mk' ? '5.400 ден.' : '$75',
  };

  const mealPlan =
    recipe.meal_plan && recipe.meal_plan.length > 0
      ? recipe.meal_plan
      : [
          {
            day: lang === 'mk' ? 'Ден 1' : 'Day 1',
            breakfast: lang === 'mk' ? 'Кремаст селски омлет со зеленчук' : 'Rustic Garden Omelet with Feta',
            lunch: lang === 'mk' ? 'Медитеранска брускета со домати и лук' : 'Mediterranean Tomato & Herb Bruschetta',
            dinner: lang === 'mk' ? 'Динстан зеленчук на тава со јајце на око' : 'Pan-seared Vegetable Hash with Soft Eggs',
          },
          {
            day: lang === 'mk' ? 'Ден 2' : 'Day 2',
            breakfast: lang === 'mk' ? 'Кајгана со млад кромид и топол леб' : 'Scrambled Eggs with Spring Onion & Toast',
            lunch: lang === 'mk' ? 'Топла чорба од пиперки и домати' : 'Warm Bell Pepper & Feta Grain Bowl',
            dinner: lang === 'mk' ? 'Брза тестенина со сос од свежи домати' : 'Quick Vegetable Pasta Skillet',
          },
          {
            day: lang === 'mk' ? 'Ден 3' : 'Day 3',
            breakfast: lang === 'mk' ? 'Печени јајца во рерна со сирење и оригано' : 'Herb & Cheese Savory Egg Muffins',
            lunch: lang === 'mk' ? 'Свежа салата со маслинки и кравјо сирење' : 'Crisp Garden Green Salad with Olive Oil',
            dinner: lang === 'mk' ? 'Селска фритата од сите преостанати намирници' : 'Zero-Waste Fridge Frittata Bake',
          },
        ];

  // Screen WakeLock Effect when Kitchen Display is open
  useEffect(() => {
    if (isKitchenDisplayOpen) {
      if (typeof navigator !== 'undefined' && 'wakeLock' in navigator) {
        (navigator as any).wakeLock
          .request('screen')
          .then((lock: any) => {
            wakeLockRef.current = lock;
            setWakeLockActive(true);
            lock.addEventListener('release', () => {
              setWakeLockActive(false);
            });
          })
          .catch((err: any) => {
            console.warn('WakeLock error:', err);
          });
      }
    } else {
      if (wakeLockRef.current) {
        wakeLockRef.current.release().catch(() => {});
        wakeLockRef.current = null;
        setWakeLockActive(false);
      }
    }

    return () => {
      if (wakeLockRef.current) {
        wakeLockRef.current.release().catch(() => {});
        wakeLockRef.current = null;
      }
    };
  }, [isKitchenDisplayOpen]);

  // Kitchen Timer effect
  useEffect(() => {
    let interval: any = null;
    if (timerActive && timerSeconds > 0) {
      interval = setInterval(() => {
        setTimerSeconds((sec) => sec - 1);
      }, 1000);
    } else if (timerSeconds === 0 && timerActive) {
      setTimerActive(false);
      if (typeof window !== 'undefined' && 'Notification' in window && Notification.permission === 'granted') {
        new Notification('ChefBot Timer:', { body: 'Cooking timer completed!' });
      }
    }
    return () => clearInterval(interval);
  }, [timerActive, timerSeconds]);

  // Clean up speech synthesis
  useEffect(() => {
    return () => {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [recipe]);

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

  // --- Voice Chef Controls ---
  const speakStep = (stepIdx: number) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      alert(t.recipe.voiceChef.unsupported);
      return;
    }

    window.speechSynthesis.cancel();

    if (stepIdx < 0 || stepIdx >= recipe.instructions.length) {
      setIsVoiceActive(false);
      setCurrentVoiceStep(-1);
      return;
    }

    setCurrentVoiceStep(stepIdx);
    setDisplayStepIndex(stepIdx);
    setIsVoiceActive(true);
    setIsVoicePaused(false);

    const textToSpeak = `${lang === 'mk' ? 'Чекор ' : 'Step '} ${stepIdx + 1}: ${recipe.instructions[stepIdx]}`;
    const utterance = new SpeechSynthesisUtterance(textToSpeak);
    utterance.rate = 0.95;

    if (lang === 'mk') {
      utterance.lang = 'mk-MK';
    } else {
      utterance.lang = 'en-US';
    }

    utterance.onend = () => {
      setCompletedSteps((prev) => (prev.includes(stepIdx) ? prev : [...prev, stepIdx]));

      if (stepIdx + 1 < recipe.instructions.length) {
        setTimeout(() => {
          speakStep(stepIdx + 1);
        }, 1500);
      } else {
        setIsVoiceActive(false);
        setCurrentVoiceStep(-1);
      }
    };

    utterance.onerror = (e) => {
      console.warn('SpeechSynthesis error:', e);
      setIsVoiceActive(false);
    };

    speechRef.current = utterance;
    window.speechSynthesis.speak(utterance);
  };

  const toggleVoiceChef = () => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
      alert(t.recipe.voiceChef.unsupported);
      return;
    }

    if (!isVoiceActive) {
      speakStep(0);
    } else if (isVoicePaused) {
      window.speechSynthesis.resume();
      setIsVoicePaused(false);
    } else {
      window.speechSynthesis.pause();
      setIsVoicePaused(true);
    }
  };

  const stopVoiceChef = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsVoiceActive(false);
    setIsVoicePaused(false);
    setCurrentVoiceStep(-1);
  };

  const nextVoiceStep = () => {
    const nextIdx = currentVoiceStep + 1;
    if (nextIdx < recipe.instructions.length) {
      speakStep(nextIdx);
    } else {
      stopVoiceChef();
    }
  };

  const prevVoiceStep = () => {
    const prevIdx = Math.max(0, currentVoiceStep - 1);
    speakStep(prevIdx);
  };

  // --- Shopping List Share / Copy ---
  const handleCopyShoppingList = async () => {
    const inFridgeItems = recipe.detailed_ingredients
      ? recipe.detailed_ingredients
          .filter((i) => i.fromFridge)
          .map((i) => `✅ ${i.item} (${scaleQuantityString(i.amount, scaleMultiplier)})`)
      : recipe.detected_ingredients.map((i) => `✅ ${i}`);

    const pantryItems = recipe.detailed_ingredients
      ? recipe.detailed_ingredients
          .filter((i) => !i.fromFridge)
          .map((i) => `🛒 ${i.item} (${scaleQuantityString(i.amount, scaleMultiplier)})`)
      : recipe.additional_ingredients.map((i) => `🛒 ${i}`);

    const text = `🛒 ${t.recipe.shoppingList.title} (${servingsCount} ${t.recipe.servingsScaler.servingsSuffix}) - ${recipe.recipe_title}

${t.recipe.shoppingList.inFridge}:
${inFridgeItems.join('\n')}

${t.recipe.shoppingList.pantryOrBuy}:
${pantryItems.join('\n')}

👨‍🍳 ChefBot AI Recipe: ${typeof window !== 'undefined' ? window.location.href : ''}`;

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(text);
        setShoppingCopied(true);
        setTimeout(() => setShoppingCopied(false), 2500);
        return;
      } catch (e) {
        console.warn(e);
      }
    }

    setShoppingCopied(true);
    setTimeout(() => setShoppingCopied(false), 2500);
  };

  // --- 3-Day Meal Plan Copy ---
  const handleCopyMealPlan = async () => {
    if (!mealPlan) return;
    const planText = mealPlan
      .map(
        (day) =>
          `📅 ${day.day}\n• ${t.recipe.mealPlan.breakfast}: ${day.breakfast}\n• ${t.recipe.mealPlan.lunch}: ${day.lunch}\n• ${t.recipe.mealPlan.dinner}: ${day.dinner}`
      )
      .join('\n\n');

    const fullText = `🗓️ ${t.recipe.mealPlan.title}\n\n${planText}\n\n🥗 ChefBot Zero-Waste AI`;

    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(fullText);
        setMealPlanCopied(true);
        setTimeout(() => setMealPlanCopied(false), 2500);
        return;
      } catch (e) {
        console.warn(e);
      }
    }
    setMealPlanCopied(true);
    setTimeout(() => setMealPlanCopied(false), 2500);
  };

  const handleCopyOrShare = async () => {
    const ingredientsFormatted =
      recipe.detailed_ingredients && recipe.detailed_ingredients.length > 0
        ? recipe.detailed_ingredients
            .map((ing) => `• ${ing.item}: ${scaleQuantityString(ing.amount, scaleMultiplier)}`)
            .join('\n')
        : recipe.detected_ingredients.map((item) => `• ${item}`).join('\n');

    const text = `🍽️ ${recipe.recipe_title} (${servingsCount} ${t.recipe.servingsScaler.servingsSuffix})
⏱️ ${t.recipe.prepTime}: ${recipe.prep_time} | ${t.recipe.cookTime}: ${recipe.cook_time}
🔥 ${t.recipe.difficulty}: ${recipe.difficulty} | ${t.recipe.servings}: ${servingsCount} | ${t.recipe.calories}: ${recipe.calories || '~350 kcal'}

🥬 ${t.recipe.ingredientsTitle}
${ingredientsFormatted}

👨‍🍳 ${t.recipe.stepsTitle}:
${recipe.instructions.map((step, idx) => `${idx + 1}. ${step}`).join('\n')}

💡 ${t.recipe.chefTipTitle}
${recipe.chef_tip}
`;

    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: recipe.recipe_title,
          text: text,
          url: typeof window !== 'undefined' ? window.location.href : '',
        });
        setFeedbackMessage(t.recipe.copiedFeedback);
        setTimeout(() => setFeedbackMessage(null), 2500);
        return;
      } catch (err: any) {
        if (err?.name === 'AbortError') return;
      }
    }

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

    setFeedbackMessage(t.recipe.copiedFeedback);
    setTimeout(() => setFeedbackMessage(null), 3000);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="w-full bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 shadow-xl overflow-hidden transition-all animate-in fade-in slide-in-from-bottom-4 duration-500 print-page">
      {/* Top Culinary Ribbon */}
      <div className="bg-gradient-to-r from-orange-500/10 via-amber-500/10 to-red-500/10 dark:from-orange-950/40 dark:to-amber-950/40 border-b border-orange-500/20 px-4 sm:px-8 py-3 flex flex-wrap items-center justify-between gap-2 no-print">
        <div className="flex items-center gap-2 text-xs sm:text-sm font-bold text-orange-700 dark:text-orange-400">
          <ChefHat className="w-4 h-4 text-orange-600 shrink-0" />
          <span>{t.recipe.chefBadge}</span>
        </div>

        <div className="flex items-center gap-2 flex-wrap">
          {/* Fullscreen Kitchen Display Button */}
          <button
            type="button"
            onClick={() => {
              setDisplayStepIndex(0);
              setIsKitchenDisplayOpen(true);
            }}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-zinc-900 hover:bg-black text-white dark:bg-white dark:hover:bg-zinc-100 dark:text-zinc-900 transition-all shadow-xs cursor-pointer"
          >
            <Monitor className="w-3.5 h-3.5 text-orange-500" />
            <span>{t.recipe.kitchenDisplay.button}</span>
          </button>

          {/* 3-Day Meal Plan Button */}
          <button
            type="button"
            onClick={() => setIsMealPlanOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-indigo-50 hover:bg-indigo-100 dark:bg-indigo-950/50 dark:hover:bg-indigo-900/60 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/80 transition-all cursor-pointer"
          >
            <Calendar className="w-3.5 h-3.5 text-indigo-600 dark:text-indigo-400" />
            <span>{t.recipe.mealPlan.button}</span>
          </button>

          {/* Smart Shopping List Button */}
          <button
            type="button"
            onClick={() => setIsShoppingListOpen(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-amber-100 hover:bg-amber-200 dark:bg-amber-950/50 dark:hover:bg-amber-900/60 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800/80 transition-all cursor-pointer"
          >
            <ShoppingCart className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
            <span>{t.recipe.shoppingList.button}</span>
          </button>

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
              <span>{isFavorite ? t.recipe.savedMeal : t.recipe.saveMeal}</span>
            </button>
          )}

          <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-100/80 dark:bg-emerald-900/40 px-2.5 py-1 rounded-full border border-emerald-300 dark:border-emerald-700">
            <span>{t.recipe.zeroWaste}</span>
          </span>
        </div>
      </div>

      <div className="p-5 sm:p-8 space-y-6">
        {/* Header: Title & Meta */}
        <div>
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1 flex-wrap">
                <span className="inline-flex items-center gap-1 text-xs font-extrabold uppercase tracking-wider text-orange-600 dark:text-orange-400">
                  <Utensils className="w-3.5 h-3.5" /> {t.recipe.homeSpecialty}
                </span>

                {/* MasterChef Mystery Box Badge */}
                {(recipe.is_mystery_box || recipe.mystery_box_badge) && (
                  <span className="inline-flex items-center gap-1 text-[11px] font-black px-2.5 py-0.5 rounded-full bg-gradient-to-r from-purple-600 to-amber-500 text-white shadow-sm">
                    <Dices className="w-3 h-3" />
                    <span>{recipe.mystery_box_badge || t.recipe.mysteryBoxBadge}</span>
                  </span>
                )}
              </div>

              <h1 className="text-2xl sm:text-3xl font-black text-zinc-900 dark:text-zinc-50 tracking-tight">
                {recipe.recipe_title}
              </h1>
            </div>

            {/* Quick Actions */}
            <div className="flex items-center gap-2 shrink-0 no-print">
              <button
                type="button"
                onClick={handleCopyOrShare}
                className="p-2.5 rounded-xl border border-zinc-200 dark:border-zinc-700 hover:bg-zinc-100 dark:hover:bg-zinc-800 text-zinc-700 dark:text-zinc-300 transition-colors cursor-pointer"
                title={t.recipe.shareRecipe}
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
                title={t.recipe.printCard}
              >
                <Printer className="w-4 h-4" />
              </button>
            </div>
          </div>

          <p className="text-zinc-600 dark:text-zinc-400 text-sm sm:text-base mt-2.5 leading-relaxed">
            {recipe.short_description}
          </p>
        </div>

        {/* Stats Row with Interactive Servings Scaler */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 py-3 border-y border-zinc-100 dark:border-zinc-800/80">
          <div className="flex items-center gap-2.5 p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800/50">
            <Clock className="w-4 h-4 text-orange-500 shrink-0" />
            <div>
              <div className="text-[11px] text-zinc-400 uppercase font-bold">{t.recipe.prepTime}</div>
              <div className="text-xs sm:text-sm font-black text-zinc-800 dark:text-zinc-200">
                {recipe.prep_time}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800/50">
            <Flame className="w-4 h-4 text-red-500 shrink-0" />
            <div>
              <div className="text-[11px] text-zinc-400 uppercase font-bold">{t.recipe.cookTime}</div>
              <div className="text-xs sm:text-sm font-black text-zinc-800 dark:text-zinc-200">
                {recipe.cook_time}
              </div>
            </div>
          </div>

          {/* Interactive Servings Scaler Tile */}
          <div className="flex items-center gap-2.5 p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800/50">
            <Users className="w-4 h-4 text-blue-500 shrink-0" />
            <div>
              <div className="text-[11px] text-zinc-400 uppercase font-bold">{t.recipe.servings}</div>
              <div className="flex items-center gap-2 mt-0.5">
                <button
                  type="button"
                  onClick={() => setServingsCount(Math.max(1, servingsCount - 1))}
                  className="w-5 h-5 rounded-md bg-zinc-200 hover:bg-zinc-300 dark:bg-zinc-700 dark:hover:bg-zinc-600 flex items-center justify-center text-xs font-bold text-zinc-700 dark:text-zinc-200 cursor-pointer"
                  title="Decrease servings"
                >
                  <Minus className="w-3 h-3" />
                </button>
                <span className="text-xs sm:text-sm font-black text-zinc-800 dark:text-zinc-200 font-mono">
                  {servingsCount}
                </span>
                <button
                  type="button"
                  onClick={() => setServingsCount(servingsCount + 1)}
                  className="w-5 h-5 rounded-md bg-zinc-200 hover:bg-zinc-300 dark:bg-zinc-700 dark:hover:bg-zinc-600 flex items-center justify-center text-xs font-bold text-zinc-700 dark:text-zinc-200 cursor-pointer"
                  title="Increase servings"
                >
                  <Plus className="w-3 h-3" />
                </button>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2.5 p-2 rounded-xl bg-zinc-50 dark:bg-zinc-800/50">
            <Sparkles className="w-4 h-4 text-amber-500 shrink-0" />
            <div>
              <div className="text-[11px] text-zinc-400 uppercase font-bold">{t.recipe.difficulty}</div>
              <div className="text-xs sm:text-sm font-black text-zinc-800 dark:text-zinc-200">
                {recipe.difficulty}
              </div>
            </div>
          </div>
        </div>

        {/* Nutritional Facts Bar (Dynamically scaled) */}
        {recipe.nutrition && (
          <div className="p-3.5 rounded-2xl bg-zinc-50/80 dark:bg-zinc-800/40 border border-zinc-200/80 dark:border-zinc-700/80">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-600 dark:text-zinc-300">
                <Activity className="w-3.5 h-3.5 text-orange-500" />
                <span>{t.recipe.nutritionTitle}</span>
              </div>
              <span className="text-[11px] text-zinc-400 font-medium">
                {servingsCount > baseServings ? `Scaled x${scaleMultiplier.toFixed(1)}` : t.recipe.nutritionBalanced}
              </span>
            </div>
            <div className="grid grid-cols-4 gap-2 text-center text-xs">
              <div className="p-2 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700">
                <span className="text-[10px] text-zinc-400 block font-medium">{t.recipe.calories}</span>
                <span className="font-black text-zinc-800 dark:text-zinc-100">
                  {Math.round((parseInt(recipe.nutrition.calories) || 340) * scaleMultiplier)} kcal
                </span>
              </div>
              <div className="p-2 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700">
                <span className="text-[10px] text-zinc-400 block font-medium">{t.recipe.protein}</span>
                <span className="font-black text-emerald-600 dark:text-emerald-400">
                  {Math.round((parseInt(recipe.nutrition.protein) || 20) * scaleMultiplier)}g
                </span>
              </div>
              <div className="p-2 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700">
                <span className="text-[10px] text-zinc-400 block font-medium">{t.recipe.carbs}</span>
                <span className="font-black text-amber-600 dark:text-amber-400">
                  {Math.round((parseInt(recipe.nutrition.carbs) || 10) * scaleMultiplier)}g
                </span>
              </div>
              <div className="p-2 rounded-xl bg-white dark:bg-zinc-800 border border-zinc-100 dark:border-zinc-700">
                <span className="text-[10px] text-zinc-400 block font-medium">{t.recipe.fats}</span>
                <span className="font-black text-blue-600 dark:text-blue-400">
                  {Math.round((parseInt(recipe.nutrition.fats) || 15) * scaleMultiplier)}g
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Detailed Ingredients Table / List with Exact Scaled Amounts */}
        <div className="space-y-4">
          <div>
            <div className="flex items-center justify-between mb-2.5">
              <h3 className="text-sm font-extrabold uppercase tracking-wider text-zinc-800 dark:text-zinc-200 flex items-center gap-2">
                <Scale className="w-4 h-4 text-orange-500" />
                <span>{t.recipe.ingredientsTitle}</span>
              </h3>
              <div className="flex items-center gap-2">
                {scaleMultiplier !== 1 && (
                  <button
                    type="button"
                    onClick={() => setServingsCount(baseServings)}
                    className="text-[11px] text-orange-600 dark:text-orange-400 font-bold hover:underline cursor-pointer"
                  >
                    {t.recipe.servingsScaler.reset}
                  </button>
                )}
                <span className="text-xs text-zinc-500">
                  {recipe.detailed_ingredients?.length || recipe.detected_ingredients.length} {t.recipe.itemsCountSuffix}
                </span>
              </div>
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
                      {scaleQuantityString(ing.amount, scaleMultiplier)}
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

        {/* Voice Chef Assistant Bar */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-orange-50 via-amber-50/60 to-red-50/40 dark:from-orange-950/30 dark:via-zinc-900 dark:to-amber-950/20 border border-orange-200 dark:border-orange-800/50 shadow-xs no-print">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shadow-md shadow-orange-500/30 shrink-0">
                {isVoiceActive && !isVoicePaused ? (
                  <Volume2 className="w-5 h-5 animate-pulse" />
                ) : (
                  <Volume2 className="w-5 h-5" />
                )}
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] uppercase font-black px-2 py-0.5 rounded-md bg-orange-100 dark:bg-orange-900/60 text-orange-700 dark:text-orange-300">
                    {t.recipe.voiceChef.badge}
                  </span>
                  {isVoiceActive && (
                    <span className="flex h-2 w-2 relative">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
                    </span>
                  )}
                </div>
                <h4 className="text-sm font-black text-zinc-900 dark:text-zinc-100">
                  {t.recipe.voiceChef.title}
                </h4>
                <p className="text-xs text-zinc-600 dark:text-zinc-400">
                  {isVoiceActive
                    ? `${t.recipe.voiceChef.readingStep} ${currentVoiceStep + 1} / ${recipe.instructions.length}`
                    : t.recipe.voiceChef.start}
                </p>
              </div>
            </div>

            {/* Voice Controls */}
            <div className="flex items-center gap-2">
              {isVoiceActive && (
                <button
                  type="button"
                  onClick={prevVoiceStep}
                  className="p-2 rounded-xl bg-white dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 transition-colors cursor-pointer"
                  title={t.recipe.voiceChef.prev}
                >
                  <SkipBack className="w-4 h-4" />
                </button>
              )}

              <button
                type="button"
                onClick={toggleVoiceChef}
                className="flex items-center gap-2 px-3.5 py-2 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
              >
                {isVoiceActive && !isVoicePaused ? (
                  <>
                    <Pause className="w-4 h-4" />
                    <span>{t.recipe.voiceChef.pause}</span>
                  </>
                ) : isVoicePaused ? (
                  <>
                    <Play className="w-4 h-4" />
                    <span>{t.recipe.voiceChef.resume}</span>
                  </>
                ) : (
                  <>
                    <Play className="w-4 h-4" />
                    <span>{t.recipe.voiceChef.start}</span>
                  </>
                )}
              </button>

              {isVoiceActive && (
                <>
                  <button
                    type="button"
                    onClick={nextVoiceStep}
                    className="p-2 rounded-xl bg-white dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-200 border border-zinc-200 dark:border-zinc-700 transition-colors cursor-pointer"
                    title={t.recipe.voiceChef.next}
                  >
                    <SkipForward className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={stopVoiceChef}
                    className="p-2 rounded-xl bg-zinc-200 hover:bg-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-700 dark:text-zinc-300 transition-colors cursor-pointer"
                    title={t.recipe.voiceChef.stop}
                  >
                    <VolumeX className="w-4 h-4" />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Built-in Kitchen Timer Box */}
        <div className="p-4 rounded-2xl bg-gradient-to-r from-zinc-50 to-orange-50/40 dark:from-zinc-900 dark:to-orange-950/20 border border-zinc-200 dark:border-zinc-800 no-print">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-orange-100 dark:bg-orange-950/80 text-orange-600 dark:text-orange-300 flex items-center justify-center shrink-0">
                <Timer className="w-5 h-5" />
              </div>
              <div>
                <h4 className="text-xs font-extrabold uppercase tracking-wider text-zinc-900 dark:text-zinc-100">
                  {t.recipe.timerTitle}
                </h4>
                <p className="text-[11px] text-zinc-500">
                  {timerLabel ? `${t.recipe.timerFollowingSubtitle} ${timerLabel}` : t.recipe.timerDefaultSubtitle}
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
                  {t.recipe.timerPresets.map((preset) => (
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
              <span>{t.recipe.stepsTitle}</span>
            </h3>
            <span className="text-xs font-semibold text-orange-600 dark:text-orange-400">
              {completedSteps.length} / {recipe.instructions.length} {t.recipe.stepsCompleted}
            </span>
          </div>

          <div className="space-y-2.5">
            {recipe.instructions.map((step, idx) => {
              const isChecked = completedSteps.includes(idx);
              const isBeingRead = isVoiceActive && currentVoiceStep === idx;

              return (
                <div
                  key={idx}
                  onClick={() => toggleStep(idx)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 select-none ${
                    isBeingRead
                      ? 'bg-orange-50/80 dark:bg-orange-950/40 border-orange-500 dark:border-orange-500 shadow-md ring-2 ring-orange-500/20'
                      : isChecked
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
                  <div className="flex-1">
                    <div
                      className={`text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed ${
                        isChecked ? 'line-through text-zinc-400 dark:text-zinc-500' : ''
                      }`}
                    >
                      {step}
                    </div>
                  </div>
                  {isBeingRead && (
                    <Volume2 className="w-4 h-4 text-orange-500 shrink-0 animate-pulse mt-0.5" />
                  )}
                </div>
              );
            })}
          </div>
        </div>

        {/* AI Sommelier Drink & Wine Pairing */}
        {sommelier && (
          <div className="p-4 rounded-2xl bg-gradient-to-r from-purple-50/70 via-fuchsia-50/40 to-pink-50/30 dark:from-purple-950/30 dark:via-zinc-900 dark:to-fuchsia-950/20 border border-purple-200/80 dark:border-purple-800/50 flex items-start gap-3">
            <div className="p-2.5 rounded-xl bg-purple-100 dark:bg-purple-900/60 text-purple-700 dark:text-purple-300 shrink-0">
              <Wine className="w-5 h-5" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded-md bg-purple-200/70 dark:bg-purple-900/60 text-purple-800 dark:text-purple-300">
                  {t.recipe.sommelier.badge}
                </span>
                <span className="text-xs font-black text-purple-900 dark:text-purple-200">
                  {sommelier.title}
                </span>
              </div>
              <p className="text-xs text-zinc-600 dark:text-zinc-300">
                {sommelier.description}
              </p>
              <div className="pt-1 text-[11px] text-purple-950 dark:text-purple-200/90 font-medium leading-relaxed">
                <span className="font-bold">{t.recipe.sommelier.tastingNotes}</span>{' '}
                {sommelier.pairing_notes}
              </div>
            </div>
          </div>
        )}

        {/* Zero-Waste ROI & Financial Savings Card */}
        {savings && (
          <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-50/70 via-teal-50/40 to-cyan-50/30 dark:from-emerald-950/30 dark:via-zinc-900 dark:to-teal-950/20 border border-emerald-200/80 dark:border-emerald-800/50">
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300">
                  <Coins className="w-4 h-4" />
                </div>
                <h4 className="text-xs font-black uppercase tracking-wider text-emerald-800 dark:text-emerald-300">
                  {t.recipe.savings.title}
                </h4>
              </div>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-100/70 dark:bg-emerald-900/40 px-2 py-0.5 rounded-full">
                <TrendingDown className="w-3 h-3" />
                <span>Save ~70%</span>
              </span>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
              <div className="p-2 rounded-xl bg-white dark:bg-zinc-800/70 border border-emerald-100 dark:border-emerald-900/40">
                <span className="text-[10px] text-zinc-400 block font-medium">
                  {t.recipe.savings.homeCost}
                </span>
                <span className="font-black text-emerald-600 dark:text-emerald-400 text-sm">
                  {savings.home_cost}
                </span>
              </div>
              <div className="p-2 rounded-xl bg-white dark:bg-zinc-800/70 border border-emerald-100 dark:border-emerald-900/40">
                <span className="text-[10px] text-zinc-400 block font-medium">
                  {t.recipe.savings.restaurantCost}
                </span>
                <span className="font-bold text-zinc-500 dark:text-zinc-400 line-through text-sm">
                  {savings.restaurant_cost}
                </span>
              </div>
              <div className="p-2 rounded-xl bg-white dark:bg-zinc-800/70 border border-emerald-100 dark:border-emerald-900/40">
                <span className="text-[10px] text-zinc-400 block font-medium">
                  {t.recipe.savings.foodSaved}
                </span>
                <span className="font-black text-teal-600 dark:text-teal-400 text-sm">
                  {savings.food_saved_grams}
                </span>
              </div>
              <div className="p-2 rounded-xl bg-white dark:bg-zinc-800/70 border border-emerald-100 dark:border-emerald-900/40">
                <span className="text-[10px] text-zinc-400 block font-medium">
                  {t.recipe.savings.monthlyEstimate}
                </span>
                <span className="font-black text-emerald-600 dark:text-emerald-400 text-sm">
                  +{savings.monthly_estimate}
                </span>
              </div>
            </div>
          </div>
        )}

        {/* Chef Secret Tip */}
        {recipe.chef_tip && (
          <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-800/60 flex items-start gap-3">
            <div className="p-2 rounded-xl bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300 shrink-0">
              <Lightbulb className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-bold uppercase tracking-wider text-amber-800 dark:text-amber-300 mb-0.5">
                {t.recipe.chefTipTitle}
              </h4>
              <p className="text-xs sm:text-sm text-amber-900 dark:text-amber-200/90 leading-relaxed">
                {recipe.chef_tip}
              </p>
            </div>
          </div>
        )}

        {/* Action Buttons: Reset & Copy/Share */}
        <div className="pt-4 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-zinc-100 dark:border-zinc-800 no-print">
          <button
            type="button"
            onClick={onReset}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 text-sm font-bold transition-colors cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>{t.recipe.snapAnother}</span>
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
                <span>{t.recipe.shareRecipe}</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Fullscreen Kitchen Display Mode (with WakeLock) */}
      {isKitchenDisplayOpen && (
        <div className="fixed inset-0 z-50 bg-zinc-950 text-white flex flex-col p-6 sm:p-10 select-none animate-in fade-in duration-300">
          {/* Top Bar */}
          <div className="flex items-center justify-between border-b border-zinc-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-orange-600 text-white flex items-center justify-center font-bold">
                <ChefHat className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold uppercase tracking-wider text-orange-400 flex items-center gap-2">
                  <span>{t.recipe.kitchenDisplay.title}</span>
                  {wakeLockActive && (
                    <span className="text-[10px] px-2 py-0.5 rounded-md bg-emerald-950 text-emerald-400 border border-emerald-800">
                      ⚡ {t.recipe.kitchenDisplay.wakeLockActive}
                    </span>
                  )}
                </span>
                <h2 className="text-lg sm:text-xl font-black text-white line-clamp-1">
                  {recipe.recipe_title}
                </h2>
              </div>
            </div>

            <button
              type="button"
              onClick={() => setIsKitchenDisplayOpen(false)}
              className="p-3 rounded-2xl bg-zinc-800 hover:bg-zinc-700 text-zinc-300 transition-colors cursor-pointer"
              title={t.recipe.kitchenDisplay.exit}
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Center Stage: Huge readable instruction */}
          <div className="flex-1 flex flex-col justify-center max-w-3xl mx-auto w-full py-8 text-center space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-950/80 text-orange-400 border border-orange-800 font-mono text-sm font-bold mx-auto">
              <span>
                {t.recipe.kitchenDisplay.step} {displayStepIndex + 1} {t.recipe.kitchenDisplay.of} {recipe.instructions.length}
              </span>
            </div>

            <p className="text-2xl sm:text-4xl font-extrabold leading-snug tracking-tight text-zinc-100">
              {recipe.instructions[displayStepIndex]}
            </p>

            {/* In-Display Timer & Voice Action */}
            <div className="flex items-center justify-center gap-3 pt-4 flex-wrap">
              <button
                type="button"
                onClick={() => speakStep(displayStepIndex)}
                className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-bold text-xs transition-all shadow-md cursor-pointer"
              >
                <Volume2 className="w-4 h-4" />
                <span>{t.recipe.voiceChef.start}</span>
              </button>

              {timerSeconds > 0 ? (
                <div className="flex items-center gap-2 bg-zinc-900 border border-zinc-800 px-4 py-1.5 rounded-xl font-mono text-lg font-black text-orange-400">
                  <Timer className="w-4 h-4" />
                  <span>{formatTimerTime(timerSeconds)}</span>
                  <button
                    type="button"
                    onClick={timerActive ? stopTimer : () => setTimerActive(true)}
                    className="p-1 text-white hover:text-orange-400"
                  >
                    {timerActive ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                  </button>
                </div>
              ) : (
                <div className="flex items-center gap-1.5">
                  <span className="text-xs text-zinc-500 font-semibold mr-1">Timer:</span>
                  {[3, 5, 10].map((m) => (
                    <button
                      key={m}
                      type="button"
                      onClick={() => startTimer(m, `${m}m step`)}
                      className="px-2.5 py-1 text-xs rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-300 font-bold"
                    >
                      +{m}m
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Bottom Step Nav Controls */}
          <div className="border-t border-zinc-800 pt-6 flex items-center justify-between gap-4 max-w-3xl mx-auto w-full">
            <button
              type="button"
              disabled={displayStepIndex === 0}
              onClick={() => setDisplayStepIndex(Math.max(0, displayStepIndex - 1))}
              className={`flex items-center gap-2 px-6 py-4 rounded-2xl font-black text-sm transition-all ${
                displayStepIndex === 0
                  ? 'bg-zinc-900 text-zinc-600 cursor-not-allowed opacity-50'
                  : 'bg-zinc-800 hover:bg-zinc-700 text-white cursor-pointer active:scale-95'
              }`}
            >
              <SkipBack className="w-5 h-5" />
              <span>{t.recipe.voiceChef.prev}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                if (displayStepIndex < recipe.instructions.length - 1) {
                  setDisplayStepIndex(displayStepIndex + 1);
                } else {
                  setIsKitchenDisplayOpen(false);
                }
              }}
              className="flex items-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-sm transition-all shadow-lg shadow-orange-500/25 active:scale-95 cursor-pointer"
            >
              <span>{displayStepIndex < recipe.instructions.length - 1 ? t.recipe.voiceChef.next : (lang === 'mk' ? 'Заврши со готвење! 👨‍🍳' : 'Finish Cooking! 👨‍🍳')}</span>
              <SkipForward className="w-5 h-5" />
            </button>
          </div>
        </div>
      )}

      {/* Smart Grocery List Modal */}
      {isShoppingListOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-zinc-900 w-full max-w-lg rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-300 flex items-center justify-center">
                  <ShoppingCart className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100">
                    {t.recipe.shoppingList.title}
                  </h3>
                  <p className="text-xs text-zinc-500">
                    {t.recipe.shoppingList.subtitle}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsShoppingListOpen(false)}
                className="p-2 rounded-xl text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* List breakdown */}
            <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-1">
              {/* From Fridge */}
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2 flex items-center gap-1.5">
                  <Check className="w-4 h-4" />
                  <span>{t.recipe.shoppingList.inFridge}</span>
                </h4>
                <div className="space-y-1.5">
                  {(recipe.detailed_ingredients
                    ? recipe.detailed_ingredients.filter((i) => i.fromFridge)
                    : recipe.detected_ingredients.map((item) => ({ item, amount: '', fromFridge: true }))
                  ).map((item, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/50 flex items-center justify-between text-xs font-semibold text-emerald-900 dark:text-emerald-200"
                    >
                      <span>{item.item}</span>
                      {item.amount && (
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-white dark:bg-zinc-900 text-emerald-700 dark:text-emerald-300">
                          {scaleQuantityString(item.amount, scaleMultiplier)}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>

              {/* Pantry Staples / Need to Buy */}
              <div>
                <h4 className="text-xs font-black uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-2 flex items-center gap-1.5">
                  <ShoppingCart className="w-4 h-4" />
                  <span>{t.recipe.shoppingList.pantryOrBuy}</span>
                </h4>
                <div className="space-y-1.5">
                  {(recipe.detailed_ingredients
                    ? recipe.detailed_ingredients.filter((i) => !i.fromFridge)
                    : recipe.additional_ingredients.map((item) => ({ item, amount: '', fromFridge: false }))
                  ).map((item, idx) => (
                    <div
                      key={idx}
                      className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-800/60 border border-zinc-200 dark:border-zinc-700 flex items-center justify-between text-xs font-semibold text-zinc-800 dark:text-zinc-200"
                    >
                      <span>{item.item}</span>
                      {item.amount && (
                        <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-white dark:bg-zinc-900 text-orange-600 dark:text-orange-400">
                          {scaleQuantityString(item.amount, scaleMultiplier)}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Bottom Modal Actions */}
            <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setIsShoppingListOpen(false)}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                {t.recipe.shoppingList.close}
              </button>

              <button
                type="button"
                onClick={handleCopyShoppingList}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-600 text-white text-xs font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
              >
                {shoppingCopied ? (
                  <>
                    <Check className="w-4 h-4 text-white" />
                    <span>{t.recipe.shoppingList.copied}</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>{t.recipe.shoppingList.copy}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3-Day Zero-Waste Meal Plan Modal */}
      {isMealPlanOpen && mealPlan && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white dark:bg-zinc-900 w-full max-w-xl rounded-3xl border border-zinc-200 dark:border-zinc-800 p-6 shadow-2xl space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                  <Calendar className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-black text-zinc-900 dark:text-zinc-100">
                    {t.recipe.mealPlan.title}
                  </h3>
                  <p className="text-xs text-zinc-500">
                    {t.recipe.mealPlan.subtitle}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setIsMealPlanOpen(false)}
                className="p-2 rounded-xl text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Days list */}
            <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-1">
              {mealPlan.map((day, dIdx) => (
                <div
                  key={dIdx}
                  className="p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700/80 space-y-2.5"
                >
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-black uppercase tracking-wider text-indigo-600 dark:text-indigo-400 flex items-center gap-1.5">
                      <Calendar className="w-3.5 h-3.5" />
                      <span>{day.day}</span>
                    </span>
                    <span className="text-[10px] text-emerald-600 dark:text-emerald-400 font-bold bg-emerald-50 dark:bg-emerald-950/40 px-2 py-0.5 rounded-full border border-emerald-200 dark:border-emerald-800/50">
                      Zero Waste 🥗
                    </span>
                  </div>

                  <div className="space-y-1.5 text-xs text-zinc-700 dark:text-zinc-300">
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-zinc-400 min-w-[65px]">{t.recipe.mealPlan.breakfast}:</span>
                      <span className="font-semibold text-zinc-800 dark:text-zinc-100">{day.breakfast}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-zinc-400 min-w-[65px]">{t.recipe.mealPlan.lunch}:</span>
                      <span className="font-semibold text-zinc-800 dark:text-zinc-100">{day.lunch}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="font-bold text-zinc-400 min-w-[65px]">{t.recipe.mealPlan.dinner}:</span>
                      <span className="font-semibold text-zinc-800 dark:text-zinc-100">{day.dinner}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Modal Bottom Actions */}
            <div className="pt-3 border-t border-zinc-100 dark:border-zinc-800 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => setIsMealPlanOpen(false)}
                className="px-4 py-2.5 rounded-xl text-xs font-bold text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
              >
                {t.recipe.mealPlan.close}
              </button>

              <button
                type="button"
                onClick={handleCopyMealPlan}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white text-xs font-bold transition-all shadow-sm active:scale-95 cursor-pointer"
              >
                {mealPlanCopied ? (
                  <>
                    <Check className="w-4 h-4 text-white" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy 3-Day Plan</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
