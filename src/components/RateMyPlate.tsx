'use client';

import React, { useState, useRef, useEffect, ChangeEvent } from 'react';
import {
  Trophy,
  Camera,
  Upload,
  Sparkles,
  X,
  CheckCircle2,
  Award,
  Flame,
  Palette,
  UtensilsCrossed,
  Copy,
  Check,
  RotateCcw,
  AlertCircle,
} from 'lucide-react';
import { Translations, Language } from '@/lib/i18n';
import { compressImageToJpeg } from '@/lib/imageUtils';
import type { PlateRatingResult } from '@/app/api/rate-plate/route';

interface RateMyPlateProps {
  lang: Language;
  t: Translations;
}

interface SavedPlateEntry {
  id: string;
  dish_detected: string;
  overall_score: number;
  verdict_title: string;
  rating: PlateRatingResult;
  model?: string;
  createdAt: number;
}

const RATINGS_STORAGE_KEY = 'chefbot_plate_ratings_v1';
const MAX_SAVED_RATINGS = 10;

function scoreBadgeColors(score: number): string {
  if (score >= 8.5) return 'from-amber-500 via-orange-500 to-red-500 shadow-orange-500/30';
  if (score >= 6.5) return 'from-emerald-500 to-teal-500 shadow-emerald-500/25';
  if (score > 0) return 'from-zinc-600 to-zinc-800 shadow-zinc-500/20';
  return 'from-red-500 to-rose-600 shadow-red-500/25';
}

export const RateMyPlate: React.FC<RateMyPlateProps> = ({ lang, t }) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [dishName, setDishName] = useState<string>('');

  const [isJudging, setIsJudging] = useState<boolean>(false);
  const [judgeStepIdx, setJudgeStepIdx] = useState<number>(0);
  const [judgeElapsed, setJudgeElapsed] = useState<number>(0);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [ratingResult, setRatingResult] = useState<PlateRatingResult | null>(null);
  const [activeModel, setActiveModel] = useState<string | null>(null);
  const [history, setHistory] = useState<SavedPlateEntry[]>([]);
  const [hasHydrated, setHasHydrated] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const cameraRef = useRef<HTMLInputElement | null>(null);
  const galleryRef = useRef<HTMLInputElement | null>(null);

  // Hydrate past ratings from localStorage
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(RATINGS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setHistory(parsed);
      }
    } catch {
      // ignore
    } finally {
      setHasHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hasHydrated) return;
    try {
      window.localStorage.setItem(RATINGS_STORAGE_KEY, JSON.stringify(history));
    } catch {
      // ignore
    }
  }, [history, hasHydrated]);

  useEffect(() => {
    if (!isJudging) {
      setJudgeStepIdx(0);
      setJudgeElapsed(0);
      return;
    }

    const stepTimer = window.setInterval(() => {
      setJudgeStepIdx((prev) =>
        prev < t.ratePlate.judgingSteps.length - 1 ? prev + 1 : prev
      );
    }, 2200);

    const secTimer = window.setInterval(() => {
      setJudgeElapsed((prev) => prev + 1);
    }, 1000);

    return () => {
      window.clearInterval(stepTimer);
      window.clearInterval(secTimer);
    };
  }, [isJudging, t.ratePlate.judgingSteps.length]);

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file) return;

    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(file);
    setPreviewUrl(URL.createObjectURL(file));
    setRatingResult(null);
    setErrorMsg(null);
  };

  const handleReset = () => {
    if (previewUrl) URL.revokeObjectURL(previewUrl);
    setSelectedFile(null);
    setPreviewUrl(null);
    setRatingResult(null);
    setActiveModel(null);
    setErrorMsg(null);
  };

  const handleRatePlate = async () => {
    if (!selectedFile || isJudging) return;

    setIsJudging(true);
    setErrorMsg(null);
    setRatingResult(null);

    try {
      const compressed = await compressImageToJpeg(selectedFile, 1400, 0.85);
      const formData = new FormData();
      formData.append('image', compressed);
      if (dishName.trim()) formData.append('dishName', dishName.trim());
      formData.append('lang', lang);

      const res = await fetch('/api/rate-plate', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!data.success || !data.rating) {
        setErrorMsg(data.error || t.ratePlate.errorMsg);
        return;
      }

      const result: PlateRatingResult = data.rating;
      setRatingResult(result);
      setActiveModel(data.model || null);

      if (result.overall_score > 0) {
        const entry: SavedPlateEntry = {
          id: `plate-${Date.now()}`,
          dish_detected: result.dish_detected,
          overall_score: result.overall_score,
          verdict_title: result.verdict_title,
          rating: result,
          model: data.model,
          createdAt: Date.now(),
        };
        setHistory((prev) => [entry, ...prev].slice(0, MAX_SAVED_RATINGS));
      }
    } catch (err) {
      console.error('Rate plate error:', err);
      setErrorMsg(t.ratePlate.errorMsg);
    } finally {
      setIsJudging(false);
    }
  };

  const handleCopyScorecard = async () => {
    if (!ratingResult) return;
    const summary = `🏆 ${ratingResult.dish_detected} — ${ratingResult.overall_score}/10 (${ratingResult.verdict_title})\n${ratingResult.chef_comment}\n\n${t.ratePlate.proTipsTitle}:\n- ${ratingResult.pro_tips.join('\n- ')}`;
    try {
      await navigator.clipboard?.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore
    }
  };

  const subScoreRows = ratingResult
    ? [
        {
          label: t.ratePlate.presentation,
          score: ratingResult.subscores.presentation,
          icon: UtensilsCrossed,
          barColor: 'bg-orange-500',
        },
        {
          label: t.ratePlate.doneness,
          score: ratingResult.subscores.doneness_texture,
          icon: Flame,
          barColor: 'bg-amber-500',
        },
        {
          label: t.ratePlate.colorBalance,
          score: ratingResult.subscores.color_balance,
          icon: Palette,
          barColor: 'bg-emerald-500',
        },
      ]
    : [];

  return (
    <div className="bg-gradient-to-br from-white via-amber-50/25 to-orange-50/35 dark:from-zinc-900 dark:via-zinc-900 dark:to-amber-950/20 rounded-2xl sm:rounded-3xl border border-amber-200/80 dark:border-amber-900/50 p-4 sm:p-6 shadow-sm space-y-4">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-amber-600 dark:text-amber-400 mb-1">
            <Trophy className="w-4 h-4 text-amber-500" />
            <span>{t.ratePlate.badge}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-50 tracking-tight">
            {t.ratePlate.title}
          </h3>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 mt-1 max-w-xl">
            {t.ratePlate.subtitle}
          </p>
        </div>

        <div className="w-10 h-10 rounded-2xl bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-300 flex items-center justify-center shrink-0">
          <Award className="w-5 h-5" />
        </div>
      </div>

      {/* Recent Rated Plates History Strip */}
      {history.length > 0 && (
        <div className="space-y-1.5">
          <div className="text-[11px] font-bold text-zinc-400">{t.ratePlate.historyTitle}</div>
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
            {history.map((entry) => (
              <button
                key={entry.id}
                type="button"
                onClick={() => {
                  setRatingResult(entry.rating);
                  setActiveModel(entry.model || null);
                  setErrorMsg(null);
                }}
                className="shrink-0 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white dark:bg-zinc-800 border border-amber-200/80 dark:border-amber-800/60 text-[11px] font-bold text-zinc-700 dark:text-zinc-200 hover:border-amber-400 cursor-pointer transition-all"
              >
                <span className="px-1.5 py-0.2 rounded-full bg-amber-500 text-white text-[10px] font-black">
                  {entry.overall_score.toFixed(1)}
                </span>
                <span className="max-w-[140px] truncate">{entry.dish_detected}</span>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Hidden inputs */}
      <input
        ref={cameraRef}
        type="file"
        accept="image/*"
        capture="environment"
        onChange={handleFileChange}
        className="hidden"
      />
      <input
        ref={galleryRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      {/* Photo Picker / Preview */}
      {!ratingResult && (
        <div className="space-y-3">
          <input
            type="text"
            value={dishName}
            disabled={isJudging}
            onChange={(e) => setDishName(e.target.value)}
            placeholder={t.ratePlate.dishNamePlaceholder}
            className="w-full px-4 py-2.5 rounded-2xl bg-white dark:bg-zinc-800 border border-zinc-200 dark:border-zinc-700 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-amber-500/40"
          />

          {previewUrl ? (
            <div className="relative rounded-2xl overflow-hidden border border-amber-200 dark:border-amber-800/60 bg-zinc-100 dark:bg-zinc-800">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={previewUrl}
                alt="Plated dish preview"
                className="w-full h-52 sm:h-60 object-cover"
              />
              {!isJudging && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="absolute top-2.5 right-2.5 p-1.5 rounded-full bg-black/65 hover:bg-black/85 text-white transition-colors cursor-pointer"
                  aria-label="Remove plate photo"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={() => cameraRef.current?.click()}
                className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-black text-xs sm:text-sm shadow-md shadow-amber-500/20 active:scale-95 transition-all cursor-pointer"
              >
                <Camera className="w-4 h-4" />
                <span>{t.ratePlate.cameraBtn}</span>
              </button>

              <button
                type="button"
                onClick={() => galleryRef.current?.click()}
                className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-white dark:bg-zinc-800 hover:bg-amber-50 dark:hover:bg-amber-950/40 text-zinc-800 dark:text-zinc-100 border border-zinc-200 dark:border-zinc-700 font-black text-xs sm:text-sm shadow-xs active:scale-95 transition-all cursor-pointer"
              >
                <Upload className="w-4 h-4 text-amber-500" />
                <span>{t.ratePlate.galleryBtn}</span>
              </button>
            </div>
          )}

          {/* Submit CTA */}
          {previewUrl && !isJudging && (
            <button
              type="button"
              onClick={handleRatePlate}
              className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 hover:from-amber-600 hover:via-orange-600 hover:to-red-600 text-white font-black text-xs sm:text-sm shadow-lg shadow-orange-500/25 active:scale-98 transition-all cursor-pointer flex items-center justify-center gap-2"
            >
              <Trophy className="w-4 h-4" />
              <span>{t.ratePlate.judgeBtn}</span>
            </button>
          )}
        </div>
      )}

      {/* Animated MasterChef Judging Box */}
      {isJudging && (
        <div className="p-4 rounded-2xl bg-white dark:bg-zinc-800/95 border border-amber-300 dark:border-amber-800 shadow-md space-y-3 animate-in fade-in duration-150">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <div className="relative w-8 h-8 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 text-white flex items-center justify-center shadow-sm">
                <Trophy className="w-4 h-4 animate-pulse" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xs font-black text-amber-600 dark:text-amber-400">
                    {t.ratePlate.judging}
                  </span>
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100/80 dark:bg-amber-950">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                  </span>
                </div>
                <p className="text-[11px] sm:text-xs font-semibold text-zinc-600 dark:text-zinc-300 mt-0.5">
                  {t.ratePlate.judgingSteps[judgeStepIdx]}
                </p>
              </div>
            </div>
            <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded-lg bg-zinc-100 dark:bg-zinc-700 text-zinc-500 dark:text-zinc-300">
              {judgeElapsed}s
            </span>
          </div>
          <div className="space-y-2">
            <div className="h-2.5 w-11/12 rounded-full bg-amber-100 dark:bg-zinc-700 animate-pulse" />
            <div className="h-2.5 w-4/5 rounded-full bg-amber-100 dark:bg-zinc-700 animate-pulse" />
          </div>
        </div>
      )}

      {/* Error Message */}
      {errorMsg && (
        <div className="p-3 rounded-2xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs font-semibold text-red-700 dark:text-red-300 flex items-center gap-2">
          <AlertCircle className="w-4 h-4 shrink-0" />
          <span className="flex-1">{errorMsg}</span>
        </div>
      )}

      {/* MasterChef Scorecard Result */}
      {ratingResult && (
        <div className="rounded-2xl bg-white dark:bg-zinc-800/95 border border-amber-200/90 dark:border-amber-800/70 p-4 sm:p-5 shadow-md space-y-4 animate-in fade-in slide-in-from-top-2 duration-200">
          {/* Top Score Header */}
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-3.5 min-w-0">
              <div
                className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${scoreBadgeColors(
                  ratingResult.overall_score
                )} text-white flex flex-col items-center justify-center shadow-lg shrink-0`}
              >
                <span className="text-xl font-black leading-none">
                  {ratingResult.overall_score.toFixed(1)}
                </span>
                <span className="text-[10px] font-bold opacity-85">/ 10</span>
              </div>

              <div className="min-w-0">
                <div className="flex items-center gap-1.5 flex-wrap">
                  <span className="text-[10px] font-black uppercase tracking-wider text-amber-600 dark:text-amber-400">
                    {t.ratePlate.overallScore}
                  </span>
                  {activeModel && (
                    <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-amber-100/80 dark:bg-amber-950 text-amber-700 dark:text-amber-300">
                      {activeModel}
                    </span>
                  )}
                </div>
                <h4 className="text-base sm:text-lg font-black text-zinc-900 dark:text-zinc-50 leading-tight mt-0.5">
                  {ratingResult.verdict_title}
                </h4>
                <p className="text-xs font-bold text-zinc-500 dark:text-zinc-400 truncate">
                  🍽️ {ratingResult.dish_detected}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handleCopyScorecard}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-zinc-100 dark:bg-zinc-700/70 text-zinc-700 dark:text-zinc-200 hover:bg-zinc-200 dark:hover:bg-zinc-700 transition-colors cursor-pointer"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? t.ratePlate.copied : t.ratePlate.copyResult}</span>
              </button>
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300 hover:bg-amber-200 dark:hover:bg-amber-900/60 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{t.ratePlate.rateAnother}</span>
              </button>
            </div>
          </div>

          {/* Chef Judge Quote */}
          <div className="p-3.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/70 dark:border-amber-900/50 text-xs sm:text-sm font-medium text-zinc-800 dark:text-zinc-200 leading-relaxed italic">
            “{ratingResult.chef_comment}”
          </div>

          {/* 3 Subscore Bars (only if food was detected) */}
          {ratingResult.overall_score > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {subScoreRows.map((row) => {
                  const IconComp = row.icon;
                  const pct = Math.max(0, Math.min(100, row.score * 10));
                  return (
                    <div
                      key={row.label}
                      className="p-2.5 rounded-xl bg-zinc-50 dark:bg-zinc-900/60 border border-zinc-200/70 dark:border-zinc-700/60 space-y-1.5"
                    >
                      <div className="flex items-center justify-between text-[11px] font-bold">
                        <span className="flex items-center gap-1 text-zinc-600 dark:text-zinc-300">
                          <IconComp className="w-3.5 h-3.5 text-amber-500" />
                          <span>{row.label}</span>
                        </span>
                        <span className="font-black text-zinc-900 dark:text-zinc-100">
                          {row.score.toFixed(1)}
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-zinc-200 dark:bg-zinc-700 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${row.barColor} transition-all duration-500`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Strengths & 2 Restaurant Pro Tips */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {ratingResult.strengths.length > 0 && (
                  <div className="p-3 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/20 border border-emerald-200/70 dark:border-emerald-900/50 space-y-1.5">
                    <div className="text-[11px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>{t.ratePlate.strengthsTitle}</span>
                    </div>
                    <ul className="space-y-1">
                      {ratingResult.strengths.map((str, i) => (
                        <li key={i} className="text-xs text-zinc-700 dark:text-zinc-300 leading-snug flex items-start gap-1.5">
                          <span className="text-emerald-500 font-black">•</span>
                          <span>{str}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {ratingResult.pro_tips.length > 0 && (
                  <div className="p-3 rounded-xl bg-orange-50/70 dark:bg-orange-950/20 border border-orange-200/70 dark:border-orange-900/50 space-y-1.5">
                    <div className="text-[11px] font-black uppercase tracking-wider text-orange-700 dark:text-orange-300 flex items-center gap-1">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{t.ratePlate.proTipsTitle}</span>
                    </div>
                    <ul className="space-y-1">
                      {ratingResult.pro_tips.map((tip, i) => (
                        <li key={i} className="text-xs text-zinc-700 dark:text-zinc-300 leading-snug flex items-start gap-1.5">
                          <span className="text-orange-500 font-black">{i + 1}.</span>
                          <span>{tip}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="text-xs font-semibold text-amber-700 dark:text-amber-300">
              {t.ratePlate.noFoodWarning}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
