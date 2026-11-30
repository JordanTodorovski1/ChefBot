'use client';

import React, { useState } from 'react';
import {
  MessageSquare,
  Send,
  Sparkles,
  Bot,
  Copy,
  Check,
  RotateCcw,
  Lightbulb,
} from 'lucide-react';
import { Translations, Language } from '@/lib/i18n';

interface ChefCopilotProps {
  currentRecipeTitle?: string;
  currentIngredients?: string[];
  lang: Language;
  t: Translations;
}

export const ChefCopilot: React.FC<ChefCopilotProps> = ({
  currentRecipeTitle,
  currentIngredients,
  lang,
  t,
}) => {
  const [question, setQuestion] = useState<string>('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const handleAsk = async (queryText?: string) => {
    const q = (queryText || question).trim();
    if (!q || isLoading) return;

    try {
      setIsLoading(true);
      setAnswer(null);

      const res = await fetch('/api/chef-copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: q,
          recipeTitle: currentRecipeTitle,
          currentIngredients: currentIngredients,
          lang,
        }),
      });

      const data = await res.json();
      if (data.success && data.answer) {
        setAnswer(data.answer);
      } else {
        setAnswer(
          lang === 'mk'
            ? '👨‍🍳 Секогаш гответе со љубов, прилагодувајте ја јачината на огнот според потребата и пробајте го јадењето пред послужување!'
            : "👨‍🍳 Always cook with passion, moderate your heat levels, and taste your creation as you cook!"
        );
      }
    } catch (e) {
      console.error('Failed to ask copilot:', e);
      setAnswer(
        lang === 'mk'
          ? '👨‍🍳 Во кујната слободно експериментирајте: заменете го путерот со маслиново масло за полесна варијанта и додајте свеж лимон за свежина!'
          : "👨‍🍳 Cooking tip: Feel free to swap heavy butter with extra virgin olive oil, and finish with fresh lemon zest for extra vibrancy!"
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleCopy = async () => {
    if (!answer) return;
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(answer);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
      }
    } catch {
      // ignore
    }
  };

  return (
    <div className="bg-gradient-to-br from-white via-orange-50/20 to-amber-50/30 dark:from-zinc-900 dark:via-zinc-900 dark:to-orange-950/20 rounded-3xl border border-orange-200/80 dark:border-orange-900/50 p-5 sm:p-6 shadow-sm space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-orange-600 dark:text-orange-400 mb-1">
            <Sparkles className="w-4 h-4 text-orange-500 animate-pulse" />
            <span>{t.copilot.badge}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-50 tracking-tight">
            {t.copilot.title}
          </h3>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 max-w-xl">
            {t.copilot.subtitle}
          </p>
        </div>

        <div className="w-10 h-10 rounded-2xl bg-orange-100 dark:bg-orange-950/80 text-orange-600 dark:text-orange-300 flex items-center justify-center shrink-0">
          <Bot className="w-5 h-5" />
        </div>
      </div>

      {/* Suggested Quick Prompt Chips */}
      <div>
        <div className="text-[11px] font-bold text-zinc-400 mb-2 flex items-center gap-1">
          <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
          <span>{t.copilot.suggestionsTitle}</span>
        </div>
        <div className="flex items-center gap-1.5 flex-wrap">
          {t.copilot.chips.map((chip, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => {
                setQuestion(chip);
                handleAsk(chip);
              }}
              className="text-[11px] font-bold px-3 py-1.5 rounded-xl bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-950/40 border border-zinc-200 dark:border-zinc-700/80 transition-all cursor-pointer shadow-2xs active:scale-95"
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Input Form */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleAsk();
        }}
        className="flex items-center gap-2 pt-1"
      >
        <div className="relative flex-1">
          <MessageSquare className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={t.copilot.placeholder}
            className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/40 shadow-xs"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !question.trim()}
          className={`flex items-center gap-1.5 px-5 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all shadow-md shrink-0 cursor-pointer ${
            isLoading || !question.trim()
              ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400 cursor-not-allowed opacity-60'
              : 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-orange-500/20 active:scale-95'
          }`}
        >
          {isLoading ? (
            <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
          <span className="hidden sm:inline">{t.copilot.askButton}</span>
        </button>
      </form>

      {/* Live AI Answer Box */}
      {answer && (
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-zinc-800/90 border border-orange-200/80 dark:border-orange-900/60 shadow-md space-y-2 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-orange-600 dark:text-orange-400 flex items-center gap-1.5">
              <Bot className="w-4 h-4" />
              <span>{t.copilot.chefBadge}</span>
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleCopy}
                className="text-[11px] font-bold text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 flex items-center gap-1 p-1 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-700/60 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Copied' : 'Copy'}</span>
              </button>
              <button
                type="button"
                onClick={() => setAnswer(null)}
                className="text-[11px] font-bold text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 p-1 rounded-lg cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed whitespace-pre-line font-medium">
            {answer}
          </div>
        </div>
      )}
    </div>
  );
};
