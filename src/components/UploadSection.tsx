'use client';

import React, { useState, ChangeEvent, DragEvent } from 'react';
import { Camera, Upload, X, Sparkles, Loader2, AlertCircle, CheckCircle2, Plus, Utensils, Clock, Flame } from 'lucide-react';
import { GeneratedRecipe } from '@/types/recipe';

interface UploadSectionProps {
  onRecipeGenerated: (recipe: GeneratedRecipe, isMock: boolean) => void;
  isLoading: boolean;
  setIsLoading: (val: boolean) => void;
}

const MEAL_TYPES = [
  { id: '', label: '🍽️ Што било вкусно' },
  { id: 'Брз појадок', label: '🍳 Појадок' },
  { id: 'Вкусен семеен ручек', label: '🍲 Ручек' },
  { id: 'Лесна вечера', label: '🥗 Лесна вечера' },
  { id: 'Брзо под 15 минути', label: '⏱️ Брзо (< 15 мин)' },
  { id: 'Здраво и високопротеинско', label: '💪 Фитнес / Протеин' },
  { id: 'Посно', label: '🌿 Посно' },
];

const COMMON_PANTRY_STAPLES = [
  'Тестенини',
  'Ориз',
  'Кромид',
  'Лук',
  'Доматно пире',
  'Маслинки',
  'Леќа',
  'Овесни снегулки',
];

const LOADING_STEPS = [
  '📸 Шефот го скенира фрижидерот...',
  '🔍 Препознавање на свежите намирници на полиците...',
  '👨‍🍳 Комбинирање на вкусови и кулинарски техники...',
  '📝 Пресметка на точни грамажи и калории...',
  '✨ Твојот персонализиран рецепт е речиси готов!',
];

/**
 * Resizes and compresses image on the client side (handles high-res iPhone photos & HEIC/PNG).
 * Ensures instant upload without hitting server payload limits.
 */
async function compressImage(file: File): Promise<File> {
  return new Promise((resolve) => {
    try {
      const reader = new FileReader();
      reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
          const MAX_DIM = 1600;
          let width = img.width;
          let height = img.height;

          if (width > height) {
            if (width > MAX_DIM) {
              height = Math.round((height * MAX_DIM) / width);
              width = MAX_DIM;
            }
          } else {
            if (height > MAX_DIM) {
              width = Math.round((width * MAX_DIM) / height);
              height = MAX_DIM;
            }
          }

          const canvas = document.createElement('canvas');
          canvas.width = width;
          canvas.height = height;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(file);
            return;
          }

          ctx.drawImage(img, 0, 0, width, height);
          canvas.toBlob(
            (blob) => {
              if (!blob) {
                resolve(file);
                return;
              }
              const compressedFile = new File([blob], file.name.replace(/\.[^/.]+$/, '') + '.jpg', {
                type: 'image/jpeg',
                lastModified: Date.now(),
              });
              resolve(compressedFile);
            },
            'image/jpeg',
            0.85
          );
        };
        img.onerror = () => resolve(file);
        img.src = e.target?.result as string;
      };
      reader.onerror = () => resolve(file);
      reader.readAsDataURL(file);
    } catch {
      resolve(file);
    }
  });
}

export const UploadSection: React.FC<UploadSectionProps> = ({
  onRecipeGenerated,
  isLoading,
  setIsLoading,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [mealType, setMealType] = useState<string>('');
  const [extraIngredients, setExtraIngredients] = useState<string>('');
  const [loadingStepIndex, setLoadingStepIndex] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState<boolean>(false);
  const [isCompressing, setIsCompressing] = useState<boolean>(false);

  const handleFileSelect = async (rawFile: File) => {
    if (!rawFile.type.startsWith('image/') && !rawFile.name.match(/\.(jpe?g|png|webp|heic|heif)$/i)) {
      setErrorMessage('Ве молиме изберете слика од фрижидер (JPG, PNG или слика од камера).');
      return;
    }

    setErrorMessage(null);
    setIsCompressing(true);

    try {
      const optimized = await compressImage(rawFile);
      setSelectedFile(optimized);
      const url = URL.createObjectURL(optimized);
      setPreviewUrl(url);
    } catch (err) {
      console.warn('Compression failed, using raw file:', err);
      setSelectedFile(rawFile);
      const url = URL.createObjectURL(rawFile);
      setPreviewUrl(url);
    } finally {
      setIsCompressing(false);
    }
  };

  const onFileInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      handleFileSelect(e.target.files[0]);
    }
    e.target.value = '';
  };

  const handleDrop = (e: DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDragOver(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFileSelect(e.dataTransfer.files[0]);
    }
  };

  const clearSelection = () => {
    setSelectedFile(null);
    if (previewUrl) {
      URL.revokeObjectURL(previewUrl);
    }
    setPreviewUrl(null);
    setErrorMessage(null);
  };

  const addPantryStaple = (staple: string) => {
    if (extraIngredients.includes(staple)) return;
    setExtraIngredients((prev) => (prev ? `${prev}, ${staple}` : staple));
  };

  const handleSubmit = async () => {
    if (!selectedFile) {
      setErrorMessage('Ве молиме прво сликајте го фрижидерот или изберете фотографија.');
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    setLoadingStepIndex(0);

    const interval = setInterval(() => {
      setLoadingStepIndex((prev) => (prev + 1) % LOADING_STEPS.length);
    }, 2400);

    try {
      const formData = new FormData();
      formData.append('image', selectedFile);
      if (mealType) formData.append('dietaryPreference', mealType);
      if (extraIngredients) formData.append('extraIngredients', extraIngredients);

      const res = await fetch('/api/generate-recipe', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || 'Не успеа создавањето на рецепт. Обидете се повторно.');
      }

      onRecipeGenerated(data.recipe, !!data.isMock);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || 'Се појави проблем при подготовката на рецептот. Обидете се повторно.');
    } finally {
      clearInterval(interval);
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200 dark:border-zinc-800 p-5 sm:p-8 shadow-sm">
      {/* Title */}
      <div className="text-center max-w-xl mx-auto mb-6">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-700 dark:text-orange-300 text-xs font-bold mb-2">
          <Utensils className="w-3.5 h-3.5" />
          <span>Што имаш во фрижидер денес?</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-50 tracking-tight">
          Направи фотографија од фрижидерот
        </h2>
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1">
          Шефот ќе ги препознае намирниците и ќе ти предложи совршен оброк без фрлање храна.
        </p>
      </div>

      {/* Upload Box / Preview */}
      {!previewUrl ? (
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragOver(true);
          }}
          onDragLeave={() => setIsDragOver(false)}
          onDrop={handleDrop}
          className={`relative border-2 border-dashed rounded-3xl p-6 sm:p-10 text-center transition-all ${
            isDragOver
              ? 'border-orange-500 bg-orange-50/50 dark:bg-orange-950/20 scale-[0.99]'
              : 'border-zinc-300 dark:border-zinc-700 hover:border-orange-400 dark:hover:border-orange-500 bg-zinc-50/60 dark:bg-zinc-900/60'
          }`}
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-tr from-amber-500/20 to-orange-500/20 text-orange-600 dark:text-orange-400 mx-auto flex items-center justify-center mb-4 shadow-xs">
            {isCompressing ? (
              <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
            ) : (
              <Camera className="w-8 h-8" />
            )}
          </div>

          <p className="font-bold text-zinc-800 dark:text-zinc-200 text-base mb-1">
            {isCompressing ? 'Се оптимизира сликата...' : 'Отвори го фрижидерот и сликај'}
          </p>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mb-6 max-w-sm mx-auto">
            Опфати ги полиците, преградите и фиоките со зеленчук за најточен предлог
          </p>

          {/* Action buttons with 100% native invisible input overlays */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-md mx-auto">
            {/* 1. Camera Button */}
            <div className="relative w-full sm:w-auto overflow-hidden rounded-2xl shadow-md shadow-orange-500/25 active:scale-95 transition-transform">
              <input
                type="file"
                accept="image/*"
                capture="environment"
                onChange={onFileInputChange}
                disabled={isCompressing || isLoading}
                aria-label="Сликај со камера"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
              />
              <div className="flex items-center justify-center gap-2.5 px-6 py-3.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold select-none pointer-events-none">
                <Camera className="w-5 h-5 shrink-0" />
                <span>Сликај со камера</span>
              </div>
            </div>

            {/* 2. Gallery Button */}
            <div className="relative w-full sm:w-auto overflow-hidden rounded-2xl shadow-xs border border-zinc-200 dark:border-zinc-700 active:scale-95 transition-transform">
              <input
                type="file"
                accept="image/*"
                onChange={onFileInputChange}
                disabled={isCompressing || isLoading}
                aria-label="Прикачи од галерија"
                className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
              />
              <div className="flex items-center justify-center gap-2.5 px-6 py-3.5 bg-white dark:bg-zinc-800 hover:bg-zinc-100 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-100 font-bold select-none pointer-events-none">
                <Upload className="w-5 h-5 text-orange-500 shrink-0" />
                <span>Прикачи од галерија</span>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Image Preview Card */
        <div className="relative rounded-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-zinc-950 max-w-xl mx-auto shadow-md">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={previewUrl}
            alt="Слика од фрижидер"
            className="w-full max-h-[380px] object-cover mx-auto"
          />

          {/* Delete / Clear button */}
          <button
            type="button"
            onClick={clearSelection}
            disabled={isLoading}
            className="absolute top-3 right-3 p-2 bg-black/70 hover:bg-black/90 text-white rounded-full backdrop-blur-sm transition-all shadow-md cursor-pointer"
            title="Отстрани слика"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="p-3 bg-white/95 dark:bg-zinc-900/95 backdrop-blur border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
            <span className="truncate max-w-[200px] font-medium flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>Фрижидерот е спремен за анализа</span>
            </span>

            <div className="flex items-center gap-3">
              <div className="relative overflow-hidden cursor-pointer">
                <input
                  type="file"
                  accept="image/*"
                  onChange={onFileInputChange}
                  className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-10"
                />
                <span className="text-orange-600 hover:text-orange-700 dark:text-orange-400 font-bold pointer-events-none">
                  Смени слика
                </span>
              </div>
              <button
                type="button"
                onClick={clearSelection}
                className="text-red-500 hover:text-red-600 font-semibold cursor-pointer"
              >
                Бриши
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Error Message */}
      {errorMessage && (
        <div className="mt-4 max-w-xl mx-auto flex items-center gap-2 p-3.5 text-sm rounded-xl bg-red-50 dark:bg-red-950/30 text-red-700 dark:text-red-300 border border-red-200 dark:border-red-900/50">
          <AlertCircle className="w-5 h-5 shrink-0 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* Culinary preferences */}
      <div className="mt-6 max-w-xl mx-auto space-y-4">
        {/* Meal Type selection */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
            Каков оброк ти се јаде?
          </label>
          <div className="flex flex-wrap gap-2">
            {MEAL_TYPES.map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setMealType(opt.id)}
                disabled={isLoading}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer ${
                  mealType === opt.id
                    ? 'bg-orange-500 text-white shadow-sm shadow-orange-500/30 scale-102'
                    : 'bg-zinc-100 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 hover:bg-zinc-200 dark:hover:bg-zinc-700'
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* Extra ingredients from pantry + quick chips */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-1.5">
            Имаш ли нешто во шкаф/кујна што сакаш да го вклучиме?
          </label>
          <div className="relative">
            <input
              type="text"
              value={extraIngredients}
              onChange={(e) => setExtraIngredients(e.target.value)}
              disabled={isLoading}
              placeholder="пр. тестенини, ориз, кромид, лук, туна, леќа..."
              className="w-full px-4 py-2.5 rounded-xl text-sm bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/40"
            />
          </div>

          {/* Quick pantry tap-to-add chips */}
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-zinc-400 font-medium">Брзо додади:</span>
            {COMMON_PANTRY_STAPLES.map((staple) => (
              <button
                key={staple}
                type="button"
                onClick={() => addPantryStaple(staple)}
                disabled={isLoading}
                className="text-[11px] px-2 py-0.5 rounded-md bg-zinc-100 dark:bg-zinc-800 text-zinc-600 dark:text-zinc-300 hover:bg-orange-100 dark:hover:bg-orange-950/60 hover:text-orange-600 transition-colors flex items-center gap-0.5 cursor-pointer"
              >
                <Plus className="w-2.5 h-2.5 text-zinc-400" />
                <span>{staple}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Main Action Button */}
        <div className="pt-2">
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isLoading || !selectedFile}
            className={`w-full py-4 px-6 rounded-2xl font-black text-white flex items-center justify-center gap-2.5 text-base transition-all shadow-lg ${
              !selectedFile || isLoading
                ? 'bg-zinc-300 dark:bg-zinc-800 text-zinc-500 cursor-not-allowed opacity-80'
                : 'bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 shadow-orange-500/25 active:scale-[0.99] cursor-pointer'
            }`}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>{LOADING_STEPS[loadingStepIndex]}</span>
              </>
            ) : (
              <>
                <Sparkles className="w-5 h-5" />
                <span>Генерирај Рецепт од Фрижидерот</span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
