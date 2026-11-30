'use client';

import React from 'react';
import { X, Sparkles, ChefHat, Camera, Flame, HeartHandshake, Leaf, Lightbulb, Clock } from 'lucide-react';

interface CookingGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CookingGuideModal: React.FC<CookingGuideModalProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-zinc-900 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-zinc-200 dark:border-zinc-800 relative text-zinc-900 dark:text-zinc-100"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2.5 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 dark:hover:bg-zinc-700 text-zinc-500 hover:text-zinc-900 dark:hover:text-zinc-100 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400 mb-1">
          <ChefHat className="w-4 h-4" />
          <span>Кулинарски Водич</span>
        </div>
        <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
          Како ChefBot прави магија во твојата кујна?
        </h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-2 leading-relaxed">
          Твојот дигитален главен шеф-готвач е создаден да ти заштеди време, пари и да стави крај на фрлањето храна.
        </p>

        {/* 3 Step Visual Progression */}
        <div className="mt-6 space-y-3.5">
          {/* Step 1 */}
          <div className="p-4 rounded-2xl bg-orange-50/80 dark:bg-orange-950/20 border border-orange-200/80 dark:border-orange-900/40 flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shrink-0 font-bold shadow-md shadow-orange-500/20">
              <Camera className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">
                1. Сликај го отворениот фрижидер
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5 leading-relaxed">
                Отвори го фрижидерот широко. Сликата опфаќа зеленчук, сирења, сосови и остатоци од претходни јадења. Не мора сѐ да биде наредено совршено – AI го гледа секој агол!
              </p>
            </div>
          </div>

          {/* Step 2 */}
          <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-900/40 flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-amber-500 text-white flex items-center justify-center shrink-0 font-bold shadow-md shadow-amber-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">
                2. AI кулинарска анализа во секунда
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5 leading-relaxed">
                Нашиот готвачки алгоритам ги мапира состојките, пресметува компатибилност на вкусови и смислува оброк што максимално ќе ги искористи намирниците пред да им помине рокот.
              </p>
            </div>
          </div>

          {/* Step 3 */}
          <div className="p-4 rounded-2xl bg-emerald-50/80 dark:bg-emerald-950/20 border border-emerald-200/80 dark:border-emerald-900/40 flex items-start gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 font-bold shadow-md shadow-emerald-500/20">
              <Flame className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-100">
                3. Готви со точни мерки и таен совет
              </h3>
              <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-0.5 leading-relaxed">
                Добиваш точни грамажи, време на термичка обработка, калории и макронутриенти, интерактивни чекори за штиклирање додека готвиш и професионален кулинарски трик!
              </p>
            </div>
          </div>
        </div>

        {/* Zero Waste Tips Box */}
        <div className="mt-6 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700/80">
          <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 mb-2">
            <Leaf className="w-4 h-4" />
            <span>Златни правила за нула отпад во кујната:</span>
          </div>
          <ul className="text-xs text-zinc-600 dark:text-zinc-400 space-y-1.5 leading-relaxed list-disc list-inside">
            <li><strong>Имаш малку сирење и јајца?</strong> Совршена основа за омлет, фритата или солени мафини.</li>
            <li><strong>Омекнати домати или пиперки?</strong> Идеални за сос за паста, манџа или селско сатараш јадење.</li>
            <li><strong>Остатоци од варен ориз или пилешко?</strong> За 5 минути се претвораат во пржен ориз на тава со малку соја сос.</li>
          </ul>
        </div>

        {/* Footer Button */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-3 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-sm transition-all shadow-md shadow-orange-500/25 active:scale-95 cursor-pointer"
          >
            Сфатив, да готвам! 👨‍🍳✨
          </button>
        </div>
      </div>
    </div>
  );
};
