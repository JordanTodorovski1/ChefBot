'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  MessageSquare,
  Send,
  Sparkles,
  Bot,
  Copy,
  Check,
  Lightbulb,
  Plus,
  History,
  Trash2,
  User,
  Clock,
  ChevronUp,
} from 'lucide-react';
import { Translations, Language } from '@/lib/i18n';

interface ChefCopilotProps {
  currentRecipeTitle?: string;
  currentIngredients?: string[];
  lang: Language;
  t: Translations;
}

interface CopilotTurn {
  id: string;
  question: string;
  answer: string;
  model?: string;
  createdAt: number;
}

interface CopilotSession {
  id: string;
  title: string;
  updatedAt: number;
  turns: CopilotTurn[];
}

const STORAGE_KEY = 'chefbot_copilot_sessions_v1';
const MAX_SAVED_SESSIONS = 30;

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

function formatTimeShort(ts: number, lang: Language): string {
  try {
    return new Intl.DateTimeFormat(lang === 'mk' ? 'mk-MK' : 'en-US', {
      hour: '2-digit',
      minute: '2-digit',
      day: '2-digit',
      month: 'short',
    }).format(new Date(ts));
  } catch {
    return '';
  }
}

export const ChefCopilot: React.FC<ChefCopilotProps> = ({
  currentRecipeTitle,
  currentIngredients,
  lang,
  t,
}) => {
  const [question, setQuestion] = useState<string>('');
  const [sessions, setSessions] = useState<CopilotSession[]>([]);
  const [activeSessionId, setActiveSessionId] = useState<string | null>(null);
  const [showHistory, setShowHistory] = useState<boolean>(false);
  const [hasHydrated, setHasHydrated] = useState<boolean>(false);

  // Live waiting / ChatGPT-style thinking state
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [pendingQuestion, setPendingQuestion] = useState<string | null>(null);
  const [thinkingStepIdx, setThinkingStepIdx] = useState<number>(0);
  const [elapsedSec, setElapsedSec] = useState<number>(0);

  const [copiedTurnId, setCopiedTurnId] = useState<string | null>(null);
  const pendingViewRef = useRef<HTMLDivElement | null>(null);

  // Hydrate saved sessions from localStorage on mount
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setSessions(parsed);
          setActiveSessionId(parsed[0].id);
        }
      }
    } catch (err) {
      console.warn('Could not load saved copilot sessions:', err);
    } finally {
      setHasHydrated(true);
    }
  }, []);

  // Persist sessions to localStorage whenever they change (after initial hydration)
  useEffect(() => {
    if (!hasHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(sessions));
    } catch (err) {
      console.warn('Could not persist copilot sessions:', err);
    }
  }, [sessions, hasHydrated]);

  // Cycle ChatGPT-style thinking messages & elapsed timer while waiting for AI response
  useEffect(() => {
    if (!isLoading) {
      setThinkingStepIdx(0);
      setElapsedSec(0);
      return;
    }

    const stepTimer = window.setInterval(() => {
      setThinkingStepIdx((prev) =>
        prev < t.copilot.thinkingSteps.length - 1 ? prev + 1 : prev
      );
    }, 2200);

    const secTimer = window.setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);

    return () => {
      window.clearInterval(stepTimer);
      window.clearInterval(secTimer);
    };
  }, [isLoading, t.copilot.thinkingSteps.length]);

  const activeSession = sessions.find((s) => s.id === activeSessionId) || null;
  const activeTurns = activeSession?.turns || [];

  const handleStartNewChat = () => {
    setActiveSessionId(null);
    setQuestion('');
    setShowHistory(false);
  };

  const handleDeleteSession = (id: string, e: React.MouseEvent) => {
    e.stopPropagation();
    setSessions((prev) => {
      const next = prev.filter((s) => s.id !== id);
      if (activeSessionId === id) {
        setActiveSessionId(next[0]?.id || null);
      }
      return next;
    });
  };

  const handleClearAllHistory = () => {
    setSessions([]);
    setActiveSessionId(null);
    setShowHistory(false);
    try {
      window.localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleAsk = async (queryText?: string) => {
    const q = (queryText ?? question).trim();
    if (!q || isLoading) return;

    const targetSessionId = activeSessionId || `chat-${Date.now()}`;
    const priorHistory = activeTurns.map((turn) => ({
      question: turn.question,
      answer: turn.answer,
    }));

    setQuestion('');
    setPendingQuestion(q);
    setIsLoading(true);
    setShowHistory(false);

    // Smoothly bring the live thinking bubble into view
    setTimeout(() => {
      pendingViewRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }, 60);

    try {
      const res = await fetch('/api/chef-copilot', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: q,
          recipeTitle: currentRecipeTitle,
          currentIngredients: currentIngredients,
          history: priorHistory,
          lang,
        }),
      });

      const data = await res.json();
      const finalAnswer =
        data.success && data.answer
          ? data.answer
          : lang === 'mk'
            ? '⚠️ Не успеавме да добиеме одговор во моментов. Обидете се повторно за неколку секунди.'
            : '⚠️ Could not fetch a live response right now. Please try again in a few seconds.';

      const newTurn: CopilotTurn = {
        id: `turn-${Date.now()}`,
        question: q,
        answer: finalAnswer,
        model: data.model || undefined,
        createdAt: Date.now(),
      };

      setSessions((prev) => {
        const existingIdx = prev.findIndex((s) => s.id === targetSessionId);
        if (existingIdx !== -1) {
          const updated: CopilotSession = {
            ...prev[existingIdx],
            updatedAt: Date.now(),
            turns: [...prev[existingIdx].turns, newTurn],
          };
          const others = prev.filter((_, idx) => idx !== existingIdx);
          return [updated, ...others].slice(0, MAX_SAVED_SESSIONS);
        }

        const created: CopilotSession = {
          id: targetSessionId,
          title: q.length > 56 ? `${q.slice(0, 56)}…` : q,
          updatedAt: Date.now(),
          turns: [newTurn],
        };
        return [created, ...prev].slice(0, MAX_SAVED_SESSIONS);
      });

      setActiveSessionId(targetSessionId);
    } catch (e) {
      console.error('Failed to ask copilot:', e);
      const errText =
        lang === 'mk'
          ? '⚠️ Проблем со мрежната врска до AI серверот. Проверете ја конекцијата и обидете се повторно.'
          : '⚠️ Network error reaching the AI chef service. Please try again.';

      const errorTurn: CopilotTurn = {
        id: `turn-${Date.now()}`,
        question: q,
        answer: errText,
        createdAt: Date.now(),
      };

      setSessions((prev) => {
        const existingIdx = prev.findIndex((s) => s.id === targetSessionId);
        if (existingIdx !== -1) {
          const updated: CopilotSession = {
            ...prev[existingIdx],
            updatedAt: Date.now(),
            turns: [...prev[existingIdx].turns, errorTurn],
          };
          const others = prev.filter((_, idx) => idx !== existingIdx);
          return [updated, ...others];
        }
        return [
          {
            id: targetSessionId,
            title: q.length > 56 ? `${q.slice(0, 56)}…` : q,
            updatedAt: Date.now(),
            turns: [errorTurn],
          },
          ...prev,
        ];
      });
      setActiveSessionId(targetSessionId);
    } finally {
      setIsLoading(false);
      setPendingQuestion(null);
    }
  };

  const handleCopy = async (turnId: string, text: string) => {
    try {
      if (navigator.clipboard) {
        await navigator.clipboard.writeText(text);
        setCopiedTurnId(turnId);
        setTimeout(() => setCopiedTurnId(null), 2000);
      }
    } catch {
      // ignore
    }
  };

  return (
    <div className="bg-gradient-to-br from-white via-orange-50/20 to-amber-50/30 dark:from-zinc-900 dark:via-zinc-900 dark:to-orange-950/20 rounded-2xl sm:rounded-3xl border border-orange-200/80 dark:border-orange-900/50 p-4 sm:p-6 shadow-sm space-y-4">
      {/* Header + Action Controls (New Chat & Saved History) */}
      <div className="flex items-start justify-between gap-3 flex-wrap">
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

        <div className="flex items-center gap-2 shrink-0">
          {/* Saved Chats History Toggle */}
          <button
            type="button"
            onClick={() => setShowHistory((prev) => !prev)}
            className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
              showHistory
                ? 'bg-orange-500 text-white border-orange-500 shadow-sm'
                : 'bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-200 border-zinc-200 dark:border-zinc-700 hover:border-orange-300 dark:hover:border-orange-700'
            }`}
          >
            <History className="w-3.5 h-3.5" />
            <span>{t.copilot.historyButton}</span>
            {sessions.length > 0 && (
              <span
                className={`px-1.5 py-0.2 rounded-full text-[10px] font-black ${
                  showHistory
                    ? 'bg-white/25 text-white'
                    : 'bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300'
                }`}
              >
                {sessions.length}
              </span>
            )}
          </button>

          {/* Start New Chat Button */}
          {(activeTurns.length > 0 || activeSessionId) && (
            <button
              type="button"
              onClick={handleStartNewChat}
              disabled={isLoading}
              className="inline-flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold bg-orange-100/80 dark:bg-orange-950/70 text-orange-700 dark:text-orange-300 hover:bg-orange-200/80 dark:hover:bg-orange-900/60 border border-orange-200/80 dark:border-orange-800/60 transition-all cursor-pointer disabled:opacity-50"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{t.copilot.newChat}</span>
            </button>
          )}
        </div>
      </div>

      {/* Collapsible Saved Conversations Drawer (Browser LocalStorage) */}
      {showHistory && (
        <div className="rounded-2xl bg-white/95 dark:bg-zinc-800/95 border border-orange-200/90 dark:border-orange-900/60 p-3.5 space-y-2.5 shadow-sm animate-in fade-in slide-in-from-top-1 duration-150">
          <div className="flex items-center justify-between gap-2 pb-1 border-b border-zinc-100 dark:border-zinc-700/70">
            <span className="text-[11px] font-black uppercase tracking-wider text-zinc-600 dark:text-zinc-300 flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-orange-500" />
              <span>{t.copilot.historyTitle}</span>
            </span>

            <div className="flex items-center gap-2">
              {sessions.length > 0 && (
                <button
                  type="button"
                  onClick={handleClearAllHistory}
                  className="text-[11px] font-bold text-red-500 hover:text-red-600 flex items-center gap-1 px-2 py-0.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40 cursor-pointer"
                >
                  <Trash2 className="w-3 h-3" />
                  <span>{t.copilot.clearHistory}</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => setShowHistory(false)}
                className="text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 p-1 rounded-lg cursor-pointer"
              >
                <ChevronUp className="w-4 h-4" />
              </button>
            </div>
          </div>

          {sessions.length === 0 ? (
            <p className="text-xs text-zinc-500 dark:text-zinc-400 py-3 text-center">
              {t.copilot.historyEmpty}
            </p>
          ) : (
            <div className="max-h-56 overflow-y-auto space-y-1.5 pr-1">
              {sessions.map((session) => {
                const isSelected = session.id === activeSessionId;
                return (
                  <div
                    key={session.id}
                    onClick={() => {
                      setActiveSessionId(session.id);
                      setShowHistory(false);
                    }}
                    className={`group flex items-center justify-between gap-2 px-3 py-2.5 rounded-xl border text-left transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-orange-50 dark:bg-orange-950/50 border-orange-300 dark:border-orange-700'
                        : 'bg-zinc-50/70 dark:bg-zinc-900/50 border-zinc-200/70 dark:border-zinc-700/60 hover:border-orange-200 dark:hover:border-orange-800'
                    }`}
                  >
                    <div className="min-w-0 flex-1">
                      <div className="text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate">
                        💬 {session.title}
                      </div>
                      <div className="text-[10px] text-zinc-500 dark:text-zinc-400 flex items-center gap-2 mt-0.5">
                        <span>
                          {session.turns.length} {t.copilot.messagesCount}
                        </span>
                        <span>•</span>
                        <span>{formatTimeShort(session.updatedAt, lang)}</span>
                      </div>
                    </div>

                    <button
                      type="button"
                      title={t.copilot.deleteChat}
                      onClick={(e) => handleDeleteSession(session.id, e)}
                      className="text-zinc-400 hover:text-red-500 p-1.5 rounded-lg hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer shrink-0"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}

      {/* Quick Recent Saved Chats Strip (when drawer is closed and user has saved chats) */}
      {!showHistory && sessions.length > 1 && (
        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
          {sessions.slice(0, 5).map((s) => {
            const active = s.id === activeSessionId;
            return (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveSessionId(s.id)}
                className={`text-[11px] font-bold px-2.5 py-1 rounded-full border shrink-0 max-w-[190px] truncate transition-all cursor-pointer ${
                  active
                    ? 'bg-orange-500 text-white border-orange-500 shadow-2xs'
                    : 'bg-white/80 dark:bg-zinc-800/80 text-zinc-600 dark:text-zinc-300 border-zinc-200 dark:border-zinc-700 hover:border-orange-300'
                }`}
              >
                💬 {s.title}
              </button>
            );
          })}
        </div>
      )}

      {/* Suggested Quick Prompt Chips */}
      <div>
        <div className="text-[11px] font-bold text-zinc-400 mb-2 flex items-center gap-1">
          <Lightbulb className="w-3.5 h-3.5 text-amber-500" />
          <span>{t.copilot.suggestionsTitle}</span>
        </div>
        <div className="flex items-center gap-1.5 overflow-x-auto sm:flex-wrap pb-1 no-scrollbar">
          {t.copilot.chips.map((chip, idx) => (
            <button
              key={idx}
              type="button"
              disabled={isLoading}
              onClick={() => handleAsk(chip)}
              className="shrink-0 text-[11px] font-bold px-3 py-1.5 rounded-xl bg-white dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 hover:bg-orange-50 dark:hover:bg-orange-950/40 border border-zinc-200 dark:border-zinc-700/80 transition-all cursor-pointer shadow-2xs active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {chip}
            </button>
          ))}
        </div>
      </div>

      {/* Conversation Thread (Saved Past Turns + Optimistic Pending Turn + ChatGPT Waiting Indicator) */}
      {(activeTurns.length > 0 || isLoading) && (
        <div className="space-y-3 max-h-[540px] overflow-y-auto pr-1">
          {activeTurns.map((turn) => (
            <div key={turn.id} className="space-y-2">
              {/* User Question Bubble */}
              <div className="flex justify-end">
                <div className="max-w-[88%] px-3.5 py-2.5 rounded-2xl rounded-tr-sm bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-xs">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-orange-100 flex items-center gap-1 mb-0.5">
                    <User className="w-3 h-3" />
                    <span>{t.copilot.youBadge}</span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold leading-snug">{turn.question}</p>
                </div>
              </div>

              {/* Chef AI Answer Card */}
              <div className="p-4 sm:p-5 rounded-2xl rounded-tl-sm bg-white dark:bg-zinc-800/90 border border-orange-200/80 dark:border-orange-900/60 shadow-sm space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[11px] font-black uppercase tracking-wider text-orange-600 dark:text-orange-400 flex items-center gap-1.5 flex-wrap">
                    <Bot className="w-4 h-4 shrink-0" />
                    <span>{t.copilot.chefBadge}</span>
                    {turn.model && (
                      <span className="text-[10px] font-semibold lowercase px-2 py-0.5 rounded-full bg-orange-100/80 dark:bg-orange-950/70 text-orange-700 dark:text-orange-300">
                        {turn.model}
                      </span>
                    )}
                  </span>

                  <button
                    type="button"
                    onClick={() => handleCopy(turn.id, turn.answer)}
                    className="text-[11px] font-bold text-zinc-400 hover:text-zinc-700 dark:hover:text-zinc-200 flex items-center gap-1 p-1 rounded-lg hover:bg-zinc-100 dark:hover:bg-zinc-700/60 transition-colors cursor-pointer shrink-0"
                  >
                    {copiedTurnId === turn.id ? (
                      <Check className="w-3.5 h-3.5 text-emerald-500" />
                    ) : (
                      <Copy className="w-3.5 h-3.5" />
                    )}
                    <span>{copiedTurnId === turn.id ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>

                <div className="text-xs sm:text-sm text-zinc-800 dark:text-zinc-200 leading-relaxed font-medium">
                  {renderFormattedAnswer(turn.answer)}
                </div>
              </div>
            </div>
          ))}

          {/* Optimistic Question + ChatGPT-style Live Thinking Indicator */}
          {isLoading && pendingQuestion && (
            <div ref={pendingViewRef} className="space-y-2 animate-in fade-in duration-200">
              {/* User's Just-Sent Question */}
              <div className="flex justify-end">
                <div className="max-w-[88%] px-3.5 py-2.5 rounded-2xl rounded-tr-sm bg-gradient-to-r from-orange-500 to-amber-500 text-white shadow-xs">
                  <div className="text-[10px] font-bold uppercase tracking-wider text-orange-100 flex items-center gap-1 mb-0.5">
                    <User className="w-3 h-3" />
                    <span>{t.copilot.youBadge}</span>
                  </div>
                  <p className="text-xs sm:text-sm font-semibold leading-snug">
                    {pendingQuestion}
                  </p>
                </div>
              </div>

              {/* ChatGPT-Style Waiting / Thinking Bubble */}
              <div
                data-testid="copilot-thinking-indicator"
                className="p-4 sm:p-5 rounded-2xl rounded-tl-sm bg-white dark:bg-zinc-800/95 border border-orange-300/90 dark:border-orange-800/80 shadow-md space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="relative w-8 h-8 rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white flex items-center justify-center shadow-sm">
                      <Bot className="w-4 h-4 animate-pulse" />
                      <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-white dark:ring-zinc-800 animate-ping" />
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-black text-orange-600 dark:text-orange-400">
                          {t.copilot.thinking}
                        </span>
                        {/* ChatGPT 3-dot bouncing indicator */}
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-orange-100/80 dark:bg-orange-950/80">
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-bounce"
                            style={{ animationDelay: '0ms' }}
                          />
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-bounce"
                            style={{ animationDelay: '150ms' }}
                          />
                          <span
                            className="w-1.5 h-1.5 rounded-full bg-orange-500 animate-bounce"
                            style={{ animationDelay: '300ms' }}
                          />
                        </span>
                      </div>
                      <p className="text-[11px] sm:text-xs font-semibold text-zinc-600 dark:text-zinc-300 mt-0.5 transition-all">
                        {t.copilot.thinkingSteps[thinkingStepIdx]}
                      </p>
                    </div>
                  </div>

                  <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-700/70 text-zinc-500 dark:text-zinc-300 shrink-0">
                    {elapsedSec}s
                  </span>
                </div>

                {/* Shimmering skeleton lines showing active text composition */}
                <div className="space-y-2 pt-1">
                  <div className="h-2.5 w-11/12 rounded-full bg-gradient-to-r from-orange-100 via-amber-200/70 to-orange-100 dark:from-zinc-700 dark:via-orange-900/40 dark:to-zinc-700 animate-pulse" />
                  <div className="h-2.5 w-4/5 rounded-full bg-gradient-to-r from-orange-100 via-amber-200/70 to-orange-100 dark:from-zinc-700 dark:via-orange-900/40 dark:to-zinc-700 animate-pulse" />
                  <div className="h-2.5 w-3/5 rounded-full bg-gradient-to-r from-orange-100 via-amber-200/70 to-orange-100 dark:from-zinc-700 dark:via-orange-900/40 dark:to-zinc-700 animate-pulse" />
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Input Form (Placed cleanly at the bottom of the chat like ChatGPT) */}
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
            disabled={isLoading}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder={isLoading ? t.copilot.thinking : t.copilot.placeholder}
            className="w-full pl-10 pr-4 py-3 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/40 shadow-xs disabled:opacity-60"
          />
        </div>

        <button
          type="submit"
          disabled={isLoading || !question.trim()}
          className={`flex items-center gap-1.5 px-4 sm:px-5 py-3 rounded-2xl font-black text-xs sm:text-sm transition-all shadow-md shrink-0 cursor-pointer ${
            isLoading || !question.trim()
              ? 'bg-zinc-200 dark:bg-zinc-800 text-zinc-400 cursor-not-allowed opacity-60'
              : 'bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white shadow-orange-500/20 active:scale-95'
          }`}
        >
          {isLoading ? (
            <div className="w-4 h-4 border-2 border-orange-500/30 border-t-orange-500 rounded-full animate-spin" />
          ) : (
            <Send className="w-4 h-4" />
          )}
          <span className="hidden sm:inline">{t.copilot.askButton}</span>
        </button>
      </form>
    </div>
  );
};
