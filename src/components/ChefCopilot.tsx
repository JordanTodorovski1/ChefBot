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

/**
 * Safe, lightweight inline formatter for **bold** and `code` spans without dangerouslySetInnerHTML.
 */
function renderInlineMarkdown(text: string): React.ReactNode[] {
  const tokens = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return tokens.map((token, idx) => {
    if (token.startsWith('**') && token.endsWith('**') && token.length > 4) {
      return (
        <strong key={idx} className="font-extrabold text-zinc-950 dark:text-white">
          {token.slice(2, -2)}
        </strong>
      );
    }
    if (token.startsWith('`') && token.endsWith('`') && token.length > 2) {
      return (
        <code
          key={idx}
          className="px-1.5 py-0.5 rounded bg-orange-100/70 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 text-[0.92em] font-mono"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    return <React.Fragment key={idx}>{token}</React.Fragment>;
  });
}

/**
 * Renders ChatGPT-style structured markdown blocks (headings, lists, dividers, paragraphs).
 */
function renderFormattedAnswer(markdown: string): React.ReactNode {
  const lines = markdown.split('\n');
  const elements: React.ReactNode[] = [];

  lines.forEach((rawLine, i) => {
    const line = rawLine.trim();

    if (!line) {
      elements.push(<div key={`sp-${i}`} className="h-1.5" />);
      return;
    }

    if (/^---+$/.test(line)) {
      elements.push(
        <hr key={`hr-${i}`} className="my-2 border-orange-200/60 dark:border-zinc-700/70" />
      );
      return;
    }

    const headingMatch = line.match(/^(#{1,4})\s+(.*)$/);
    if (headingMatch) {
      const level = headingMatch[1].length;
      const content = headingMatch[2];
      const sizeClass =
        level <= 2
          ? 'text-sm sm:text-base font-black text-zinc-900 dark:text-zinc-50 pt-2'
          : 'text-xs sm:text-sm font-extrabold text-orange-700 dark:text-orange-300 pt-1.5';
      elements.push(
        <div key={`h-${i}`} className={sizeClass}>
          {renderInlineMarkdown(content)}
        </div>
      );
      return;
    }

    const bulletMatch = line.match(/^[-*•]\s+(.*)$/);
    if (bulletMatch) {
      elements.push(
        <div key={`ul-${i}`} className="flex items-start gap-2 pl-1">
          <span className="text-orange-500 font-black mt-0.5 select-none">•</span>
          <span className="flex-1">{renderInlineMarkdown(bulletMatch[1])}</span>
        </div>
      );
      return;
    }

    const numberedMatch = line.match(/^(\d+)\.\s+(.*)$/);
    if (numberedMatch) {
      elements.push(
        <div key={`ol-${i}`} className="flex items-start gap-2 pl-1">
          <span className="text-orange-600 dark:text-orange-400 font-black min-w-[1.25rem] select-none">
            {numberedMatch[1]}.
          </span>
          <span className="flex-1">{renderInlineMarkdown(numberedMatch[2])}</span>
        </div>
      );
      return;
    }

    elements.push(
      <p key={`p-${i}`} className="leading-relaxed">
        {renderInlineMarkdown(line)}
      </p>
    );
  });

  return <div className="space-y-1">{elements}</div>;
}

export const ChefCopilot: React.FC<ChefCopilotProps> = ({
  currentRecipeTitle,
  currentIngredients,
  lang,
  t,
}) => {
  const [question, setQuestion] = useState<string>('');
  const [answer, setAnswer] = useState<string | null>(null);
  const [activeModel, setActiveModel] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const handleAsk = async (queryText?: string) => {
    const q = (queryText || question).trim();
    if (!q || isLoading) return;

    try {
      setIsLoading(true);
      setAnswer(null);
      setActiveModel(null);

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
        if (data.model) setActiveModel(data.model);
      } else {
        setAnswer(
          lang === 'mk'
            ? '⚠️ Не успеавме да добиеме одговор во моментов. Обидете се повторно за неколку секунди.'
            : '⚠️ Could not fetch a live response right now. Please try again in a few seconds.'
        );
      }
    } catch (e) {
      console.error('Failed to ask copilot:', e);
      setAnswer(
        lang === 'mk'
          ? '⚠️ Проблем со мрежната врска до AI серверот. Проверете ја конекцијата и обидете се повторно.'
          : '⚠️ Network error reaching the AI chef service. Please try again.'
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
        <div className="p-4 sm:p-5 rounded-2xl bg-white dark:bg-zinc-800/90 border border-orange-200/80 dark:border-orange-900/60 shadow-md space-y-2.5 animate-in fade-in slide-in-from-top-2 duration-200">
          <div className="flex items-center justify-between">
            <span className="text-[11px] font-black uppercase tracking-wider text-orange-600 dark:text-orange-400 flex items-center gap-1.5">
              <Bot className="w-4 h-4" />
              <span>{t.copilot.chefBadge}</span>
              {activeModel && (
                <span className="text-[10px] font-semibold lowercase px-2 py-0.5 rounded-full bg-orange-100/80 dark:bg-orange-950/70 text-orange-700 dark:text-orange-300">
                  {activeModel}
                </span>
              )}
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
                onClick={() => {
                  setAnswer(null);
                  setActiveModel(null);
                }}
                className="text-[11px] font-bold text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300 p-1 rounded-lg cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed font-medium">
            {renderFormattedAnswer(answer)}
          </div>
        </div>
      )}
    </div>
  );
};
