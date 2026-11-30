'use client';

import React, { useState, useRef, useEffect, ChangeEvent, DragEvent } from 'react';
import {
  Camera,
  Upload,
  X,
  Sparkles,
  Loader2,
  AlertCircle,
  CheckCircle2,
  Plus,
  Utensils,
  Mic,
  MicOff,
  ShieldAlert,
  Dices,
  SlidersHorizontal,
  Flame,
  Activity,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';
import { GeneratedRecipe } from '@/types/recipe';
import { Language, Translations } from '@/lib/i18n';

interface UploadSectionProps {
  onRecipeGenerated: (recipe: GeneratedRecipe, isMock: boolean) => void;
  isLoading: boolean;
  setIsLoading: (val: boolean) => void;
  initialStaples?: string;
  lang: Language;
  t: Translations;
}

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
  initialStaples = '',
  lang,
  t,
}) => {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [mealType, setMealType] = useState<string>('');
  const [extraIngredients, setExtraIngredients] = useState<string>(initialStaples);
  const [selectedAllergies, setSelectedAllergies] = useState<string[]>([]);
  const [isListening, setIsListening] = useState<boolean>(false);
  const recognitionRef = useRef<any>(null);

  // Sync initialStaples if updated
  useEffect(() => {
    if (initialStaples && initialStaples.trim()) {
      setExtraIngredients(initialStaples);
    }
  }, [initialStaples]);

  // Mystery Box & Fitness Target Sliders
  const [isMysteryBox, setIsMysteryBox] = useState<boolean>(false);
  const [showFitnessSliders, setShowFitnessSliders] = useState<boolean>(false);
  const [maxCalories, setMaxCalories] = useState<number | ''>('');
  const [minProtein, setMinProtein] = useState<number | ''>('');

  const [loadingStepIndex, setLoadingStepIndex] = useState<number>(0);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isDragOver, setIsDragOver] = useState<boolean>(false);
  const [isCompressing, setIsCompressing] = useState<boolean>(false);

  const handleFileSelect = async (rawFile: File) => {
    if (!rawFile.type.startsWith('image/') && !rawFile.name.match(/\.(jpe?g|png|webp|heic|heif)$/i)) {
      setErrorMessage(t.scanner.invalidImageError);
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

  const toggleAllergy = (id: string) => {
    setSelectedAllergies((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  // Speech-to-Text Microphone Dictation
  const toggleSpeechRecognition = () => {
    if (typeof window === 'undefined') return;
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(t.scanner.mic.unsupported);
      return;
    }

    if (isListening) {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      return;
    }

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = lang === 'mk' ? 'mk-MK' : 'en-US';
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results?.[0]?.[0]?.transcript;
        if (transcript) {
          setExtraIngredients((prev) => (prev ? `${prev}, ${transcript}` : transcript));
        }
      };

      recognition.onerror = (e: any) => {
        console.warn('Speech recognition error:', e);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
    } catch (err) {
      console.warn('Speech recognition failed to start:', err);
      setIsListening(false);
    }
  };

  const handleSubmit = async () => {
    if (!selectedFile) {
      setErrorMessage(t.scanner.selectImageFirstError);
      return;
    }

    setIsLoading(true);
    setErrorMessage(null);
    setLoadingStepIndex(0);

    const interval = setInterval(() => {
      setLoadingStepIndex((prev) => (prev + 1) % t.scanner.loadingSteps.length);
    }, 2400);

    try {
      const formData = new FormData();
      formData.append('image', selectedFile);
      formData.append('lang', lang);
      if (mealType) formData.append('dietaryPreference', mealType);
      if (extraIngredients) formData.append('extraIngredients', extraIngredients);
      if (selectedAllergies.length > 0) {
        formData.append('allergies', JSON.stringify(selectedAllergies));
      }
      if (isMysteryBox) {
        formData.append('isMysteryBox', 'true');
      }
      if (maxCalories) {
        formData.append('maxCalories', maxCalories.toString());
      }
      if (minProtein) {
        formData.append('minProtein', minProtein.toString());
      }

      const res = await fetch('/api/generate-recipe', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.message || t.scanner.genericError);
      }

      onRecipeGenerated(data.recipe, !!data.isMock);
    } catch (err: any) {
      console.error(err);
      setErrorMessage(err.message || t.scanner.genericError);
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
          <span>{t.scanner.headerBadge}</span>
        </div>
        <h2 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-50 tracking-tight">
          {t.scanner.title}
        </h2>
        <p className="text-xs sm:text-sm text-zinc-600 dark:text-zinc-400 mt-1">
          {t.scanner.subtitle}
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
          {isCompressing ? (
            <div className="py-8 space-y-3">
              <Loader2 className="w-8 h-8 text-orange-500 animate-spin mx-auto" />
              <p className="text-sm font-semibold text-zinc-600 dark:text-zinc-300">
                {t.scanner.compressing}
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="w-16 h-16 rounded-3xl bg-orange-100 dark:bg-orange-950/80 text-orange-600 dark:text-orange-400 mx-auto flex items-center justify-center shadow-inner">
                <Camera className="w-8 h-8" />
              </div>

              <div>
                <p className="text-base font-extrabold text-zinc-800 dark:text-zinc-200">
                  {t.scanner.boxTitle}
                </p>
                <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 max-w-sm mx-auto">
                  {t.scanner.boxSubtitle}
                </p>
              </div>

              {/* Upload Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                {/* Camera Snap Button */}
                <div className="relative w-full sm:w-auto overflow-hidden rounded-2xl shadow-md shadow-orange-500/20">
                  <input
                    type="file"
                    accept="image/*"
                    capture="environment"
                    onChange={onFileInputChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                    title={t.scanner.cameraButton}
                  />
                  <div className="flex items-center justify-center gap-2 px-6 py-3.5 bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-bold text-sm transition-all pointer-events-none">
                    <Camera className="w-4 h-4" />
                    <span>{t.scanner.cameraButton}</span>
                  </div>
                </div>

                {/* Gallery File Button */}
                <div className="relative w-full sm:w-auto overflow-hidden rounded-2xl">
                  <input
                    type="file"
                    accept="image/*"
                    onChange={onFileInputChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer z-20"
                    title={t.scanner.galleryButton}
                  />
                  <div className="flex items-center justify-center gap-2 px-6 py-3.5 bg-zinc-200/80 hover:bg-zinc-300 dark:bg-zinc-800 dark:hover:bg-zinc-700 text-zinc-800 dark:text-zinc-200 font-bold text-sm transition-all border border-zinc-300 dark:border-zinc-700 pointer-events-none">
                    <Upload className="w-4 h-4" />
                    <span>{t.scanner.galleryButton}</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      ) : (
        /* Image Preview Box */
        <div className="relative rounded-3xl overflow-hidden border border-zinc-200 dark:border-zinc-700 bg-black/5 dark:bg-black/40">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={previewUrl}
            alt="Fridge preview"
            className="w-full max-h-[380px] object-cover mx-auto"
          />

          {/* Delete / Clear button */}
          <button
            type="button"
            onClick={clearSelection}
            disabled={isLoading}
            className="absolute top-3 right-3 p-2 bg-black/70 hover:bg-black/90 text-white rounded-full backdrop-blur-sm transition-all shadow-md cursor-pointer"
            title={t.scanner.deletePhoto}
          >
            <X className="w-5 h-5" />
          </button>

          <div className="p-3 bg-white/95 dark:bg-zinc-900/95 backdrop-blur border-t border-zinc-200 dark:border-zinc-800 flex items-center justify-between text-xs text-zinc-600 dark:text-zinc-400">
            <span className="truncate max-w-[200px] font-medium flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{t.scanner.photoReady}</span>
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
                  {t.scanner.changePhoto}
                </span>
              </div>
              <button
                type="button"
                onClick={clearSelection}
                className="text-red-500 hover:text-red-600 font-semibold cursor-pointer"
              >
                {t.scanner.deletePhoto}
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

      {/* Culinary preferences & Controls */}
      <div className="mt-6 max-w-xl mx-auto space-y-4">
        {/* Mystery Box Challenge Banner Toggle */}
        <div
          onClick={() => setIsMysteryBox(!isMysteryBox)}
          className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${
            isMysteryBox
              ? 'bg-gradient-to-r from-purple-500/15 via-fuchsia-500/15 to-amber-500/15 border-purple-500 dark:border-purple-500 shadow-md ring-2 ring-purple-500/20'
              : 'bg-zinc-50 dark:bg-zinc-800/50 border-zinc-200 dark:border-zinc-700 hover:border-purple-400'
          }`}
        >
          <div className="flex items-center gap-3">
            <div
              className={`w-9 h-9 rounded-xl flex items-center justify-center transition-all ${
                isMysteryBox
                  ? 'bg-gradient-to-br from-purple-500 to-amber-500 text-white shadow-md'
                  : 'bg-zinc-200 dark:bg-zinc-700 text-zinc-600 dark:text-zinc-300'
              }`}
            >
              <Dices className="w-5 h-5" />
            </div>
            <div>
              <h4 className="text-xs font-black text-zinc-900 dark:text-zinc-100 flex items-center gap-1.5">
                <span>{t.scanner.mysteryBox.toggle}</span>
                {isMysteryBox && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500 text-white font-bold">
                    ACTIVE
                  </span>
                )}
              </h4>
              <p className="text-[11px] text-zinc-500 dark:text-zinc-400">
                {t.scanner.mysteryBox.desc}
              </p>
            </div>
          </div>
          <div
            className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${
              isMysteryBox
                ? 'border-purple-600 bg-purple-600 text-white'
                : 'border-zinc-400 dark:border-zinc-600'
            }`}
          >
            {isMysteryBox && <CheckCircle2 className="w-3.5 h-3.5 text-white" />}
          </div>
        </div>

        {/* Meal Type selection */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2">
            {t.scanner.mealTypeLabel}
          </label>
          <div className="flex flex-wrap gap-2">
            {t.scanner.mealTypes.map((opt) => (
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

        {/* Allergy Exclusions Filter */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400 mb-2 flex items-center gap-1.5">
            <ShieldAlert className="w-3.5 h-3.5 text-red-500" />
            <span>{t.scanner.allergiesLabel}</span>
          </label>
          <div className="flex flex-wrap gap-2">
            {t.scanner.allergies.map((allergy) => {
              const isSelected = selectedAllergies.includes(allergy.id);
              return (
                <button
                  key={allergy.id}
                  type="button"
                  onClick={() => toggleAllergy(allergy.id)}
                  disabled={isLoading}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold transition-all cursor-pointer border ${
                    isSelected
                      ? 'bg-red-500 text-white border-red-600 shadow-sm shadow-red-500/20'
                      : 'bg-zinc-50 dark:bg-zinc-800/80 border-zinc-200 dark:border-zinc-700 text-zinc-600 dark:text-zinc-300 hover:border-red-300'
                  }`}
                >
                  {allergy.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Macro & Calorie Goals Accordion */}
        <div className="rounded-2xl border border-zinc-200 dark:border-zinc-800 overflow-hidden bg-zinc-50/50 dark:bg-zinc-850/30">
          <button
            type="button"
            onClick={() => setShowFitnessSliders(!showFitnessSliders)}
            className="w-full p-3 flex items-center justify-between text-xs font-bold text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="w-3.5 h-3.5 text-orange-500" />
              <span>{t.scanner.fitnessSliders.title}</span>
              {(maxCalories || minProtein) && (
                <span className="text-[10px] px-2 py-0.5 rounded-full bg-orange-100 dark:bg-orange-950 text-orange-700 dark:text-orange-300">
                  {maxCalories ? `${maxCalories} kcal` : ''} {minProtein ? `| ${minProtein}g prot` : ''}
                </span>
              )}
            </div>
            {showFitnessSliders ? <ChevronUp className="w-4 h-4 text-zinc-400" /> : <ChevronDown className="w-4 h-4 text-zinc-400" />}
          </button>

          {showFitnessSliders && (
            <div className="p-4 pt-1 space-y-4 border-t border-zinc-200/80 dark:border-zinc-800 text-xs">
              {/* Max Calories Slider */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-zinc-600 dark:text-zinc-400 flex items-center gap-1">
                    <Flame className="w-3.5 h-3.5 text-red-500" />
                    <span>{t.scanner.fitnessSliders.maxCaloriesLabel}</span>
                  </span>
                  <span className="font-mono font-bold text-orange-600 dark:text-orange-400">
                    {maxCalories ? `${maxCalories} ${t.scanner.fitnessSliders.caloriesSuffix}` : 'Any'}
                  </span>
                </div>
                <input
                  type="range"
                  min="300"
                  max="900"
                  step="50"
                  value={maxCalories || 900}
                  onChange={(e) => setMaxCalories(parseInt(e.target.value, 10))}
                  className="w-full accent-orange-500 cursor-pointer"
                />
              </div>

              {/* Min Protein Slider */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-zinc-600 dark:text-zinc-400 flex items-center gap-1">
                    <Activity className="w-3.5 h-3.5 text-emerald-500" />
                    <span>{t.scanner.fitnessSliders.minProteinLabel}</span>
                  </span>
                  <span className="font-mono font-bold text-emerald-600 dark:text-emerald-400">
                    {minProtein ? `${minProtein} ${t.scanner.fitnessSliders.proteinSuffix}` : 'Any'}
                  </span>
                </div>
                <input
                  type="range"
                  min="15"
                  max="60"
                  step="5"
                  value={minProtein || 15}
                  onChange={(e) => setMinProtein(parseInt(e.target.value, 10))}
                  className="w-full accent-emerald-500 cursor-pointer"
                />
              </div>

              {(maxCalories || minProtein) && (
                <div className="flex justify-end pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setMaxCalories('');
                      setMinProtein('');
                    }}
                    className="text-[11px] text-zinc-500 hover:text-orange-600 dark:hover:text-orange-400 underline cursor-pointer"
                  >
                    {t.scanner.fitnessSliders.reset}
                  </button>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Extra ingredients from pantry + Voice Microphone + quick chips */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <label className="block text-xs font-bold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
              {t.scanner.pantryLabel}
            </label>
            {isListening && (
              <span className="text-xs text-red-500 font-bold flex items-center gap-1 animate-pulse">
                <span className="w-2 h-2 rounded-full bg-red-500"></span>
                <span>{t.scanner.mic.listening}</span>
              </span>
            )}
          </div>

          <div className="relative flex items-center">
            <input
              type="text"
              value={extraIngredients}
              onChange={(e) => setExtraIngredients(e.target.value)}
              disabled={isLoading}
              placeholder={t.scanner.pantryPlaceholder}
              className="w-full pl-4 pr-12 py-2.5 rounded-xl text-sm bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700 text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/40"
            />
            {/* Microphone Button */}
            <button
              type="button"
              onClick={toggleSpeechRecognition}
              disabled={isLoading}
              className={`absolute right-1.5 p-2 rounded-lg transition-all cursor-pointer ${
                isListening
                  ? 'bg-red-500 text-white animate-pulse shadow-md'
                  : 'bg-zinc-200 hover:bg-zinc-300 dark:bg-zinc-700 dark:hover:bg-zinc-600 text-zinc-700 dark:text-zinc-200'
              }`}
              title={isListening ? t.scanner.mic.stop : t.scanner.mic.start}
            >
              {isListening ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4 text-orange-500" />}
            </button>
          </div>

          {/* Quick pantry tap-to-add chips */}
          <div className="mt-2 flex flex-wrap items-center gap-1.5">
            <span className="text-[11px] text-zinc-400 font-medium">{t.scanner.quickAddLabel}</span>
            {t.scanner.pantryStaples.map((staple) => (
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
                : isMysteryBox
                ? 'bg-gradient-to-r from-purple-600 via-fuchsia-600 to-amber-500 hover:from-purple-700 hover:to-amber-600 shadow-purple-500/25 active:scale-[0.99] cursor-pointer'
                : 'bg-gradient-to-r from-amber-500 via-orange-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 shadow-orange-500/25 active:scale-[0.99] cursor-pointer'
            }`}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-5 h-5 animate-spin" />
                <span>{t.scanner.loadingSteps[loadingStepIndex]}</span>
              </>
            ) : (
              <>
                {isMysteryBox ? <Dices className="w-5 h-5" /> : <Sparkles className="w-5 h-5" />}
                <span>
                  {isMysteryBox
                    ? lang === 'mk'
                      ? 'Отвори ја Таинствената Кутија 🎲'
                      : 'Open Mystery Box Challenge 🎲'
                    : t.scanner.generateButton}
                </span>
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};
