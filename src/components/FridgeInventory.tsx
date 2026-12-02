'use client';

import React, { useState, useEffect, useRef, ChangeEvent } from 'react';
import {
  Refrigerator,
  Plus,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ChefHat,
  Tag,
  Receipt,
  Camera,
  Upload,
  Clock,
  Store,
  X,
  AlertCircle,
} from 'lucide-react';
import { Translations, Language, translations } from '@/lib/i18n';
import { compressImageToJpeg } from '@/lib/imageUtils';

export interface InventoryItem {
  id: string;
  name: string;
  status: 'fresh' | 'expiring' | 'rescued';
  selected: boolean;
  addedAt: string;
  shelfLifeDays?: number;
  category?: string;
}

interface DetectedReceiptItem {
  tempId: string;
  name: string;
  category: string;
  shelf_life_days: number;
  status: 'fresh' | 'expiring';
  quantity?: string;
  checked: boolean;
}

interface FridgeInventoryProps {
  onCookWithItems: (items: string[]) => void;
  lang: Language;
  t: Translations;
}

export const FridgeInventory: React.FC<FridgeInventoryProps> = ({
  onCookWithItems,
  lang,
  t,
}) => {
  const [items, setItems] = useState<InventoryItem[]>([]);
  const [inputVal, setInputVal] = useState<string>('');

  // Receipt-to-Fridge AI Vision Scanner state
  const [isScanningReceipt, setIsScanningReceipt] = useState<boolean>(false);
  const [scanStepIdx, setScanStepIdx] = useState<number>(0);
  const [scanElapsed, setScanElapsed] = useState<number>(0);
  const [scanError, setScanError] = useState<string | null>(null);
  const [detectedStore, setDetectedStore] = useState<string | null>(null);
  const [detectedItems, setDetectedItems] = useState<DetectedReceiptItem[]>([]);
  const [addedToastCount, setAddedToastCount] = useState<number | null>(null);

  const cameraReceiptRef = useRef<HTMLInputElement | null>(null);
  const galleryReceiptRef = useRef<HTMLInputElement | null>(null);

  // Load from localStorage on mount (and sync untouched default staples when switching languages)
  useEffect(() => {
    try {
      const saved = localStorage.getItem('chefbot_fridge_inventory');
      if (saved) {
        const parsed: InventoryItem[] = JSON.parse(saved);
        const otherLang: Language = lang === 'mk' ? 'en' : 'mk';
        const otherDefaults = new Set(
          translations[otherLang].inventory.defaultItems.map((s) => s.toLowerCase())
        );
        const isOnlyOtherDefaults =
          parsed.length > 0 &&
          parsed.length <= otherDefaults.size &&
          parsed.every((item) => otherDefaults.has(item.name.toLowerCase()));

        if (isOnlyOtherDefaults) {
          const swapped: InventoryItem[] = t.inventory.defaultItems.map((name, i) => ({
            id: `item-${Date.now()}-${i}`,
            name,
            status: i % 3 === 1 ? 'expiring' : 'fresh',
            selected: true,
            addedAt: new Date().toISOString(),
          }));
          setItems(swapped);
          localStorage.setItem('chefbot_fridge_inventory', JSON.stringify(swapped));
        } else {
          setItems(parsed);
        }
      } else {
        const initial: InventoryItem[] = t.inventory.defaultItems.map((name, i) => ({
          id: `item-${Date.now()}-${i}`,
          name,
          status: i % 3 === 1 ? 'expiring' : 'fresh',
          selected: true,
          addedAt: new Date().toISOString(),
        }));
        setItems(initial);
      }
    } catch (e) {
      console.warn('Could not read fridge inventory:', e);
    }
  }, [lang, t.inventory.defaultItems]);

  // Animate receipt scanning progress
  useEffect(() => {
    if (!isScanningReceipt) {
      setScanStepIdx(0);
      setScanElapsed(0);
      return;
    }

    const stepTimer = window.setInterval(() => {
      setScanStepIdx((prev) =>
        prev < t.inventory.receipt.scanningSteps.length - 1 ? prev + 1 : prev
      );
    }, 2200);

    const secTimer = window.setInterval(() => {
      setScanElapsed((prev) => prev + 1);
    }, 1000);

    return () => {
      window.clearInterval(stepTimer);
      window.clearInterval(secTimer);
    };
  }, [isScanningReceipt, t.inventory.receipt.scanningSteps.length]);

  const persistItems = (updated: InventoryItem[]) => {
    setItems(updated);
    try {
      localStorage.setItem('chefbot_fridge_inventory', JSON.stringify(updated));
    } catch (e) {
      console.warn('Could not save fridge inventory:', e);
    }
  };

  const handleReceiptSelected = async (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    e.target.value = '';
    if (!file || isScanningReceipt) return;

    setScanError(null);
    setDetectedItems([]);
    setDetectedStore(null);
    setAddedToastCount(null);
    setIsScanningReceipt(true);

    try {
      const compressed = await compressImageToJpeg(file, 1500, 0.85);
      const formData = new FormData();
      formData.append('image', compressed);
      formData.append('lang', lang);

      const res = await fetch('/api/scan-receipt', {
        method: 'POST',
        body: formData,
      });

      const data = await res.json();
      if (!data.success) {
        setScanError(data.error || t.inventory.receipt.noItemsError);
        return;
      }

      const rawItems: any[] = Array.isArray(data.items) ? data.items : [];
      if (rawItems.length === 0) {
        setScanError(t.inventory.receipt.noItemsError);
        return;
      }

      setDetectedStore(data.storeName || null);
      setDetectedItems(
        rawItems.map((item, idx) => ({
          tempId: `rec-${Date.now()}-${idx}`,
          name: item.name,
          category: item.category || 'Pantry',
          shelf_life_days: Number(item.shelf_life_days) || 7,
          status: item.status === 'expiring' ? 'expiring' : 'fresh',
          quantity: item.quantity || '',
          checked: true,
        }))
      );
    } catch (err) {
      console.error('Receipt scan failed:', err);
      setScanError(t.inventory.receipt.noItemsError);
    } finally {
      setIsScanningReceipt(false);
    }
  };

  const handleToggleDetected = (tempId: string) => {
    setDetectedItems((prev) =>
      prev.map((d) => (d.tempId === tempId ? { ...d, checked: !d.checked } : d))
    );
  };

  const handleConfirmAddDetected = () => {
    const selectedToAdd = detectedItems.filter((d) => d.checked);
    if (selectedToAdd.length === 0) return;

    const existingLower = new Set(items.map((i) => i.name.toLowerCase()));
    const newEntries: InventoryItem[] = [];

    selectedToAdd.forEach((d, idx) => {
      const label = d.quantity ? `${d.name} (${d.quantity})` : d.name;
      if (!existingLower.has(label.toLowerCase()) && !existingLower.has(d.name.toLowerCase())) {
        existingLower.add(label.toLowerCase());
        newEntries.push({
          id: `item-${Date.now()}-${idx}-${Math.random().toString(36).slice(2, 6)}`,
          name: label,
          status: d.status,
          selected: true,
          addedAt: new Date().toISOString(),
          shelfLifeDays: d.shelf_life_days,
          category: d.category,
        });
      }
    });

    if (newEntries.length > 0) {
      persistItems([...newEntries, ...items]);
    }

    setAddedToastCount(newEntries.length || selectedToAdd.length);
    setDetectedItems([]);
    setDetectedStore(null);
    setTimeout(() => setAddedToastCount(null), 4000);
  };

  const handleAddItem = (nameToAdd?: string) => {
    const raw = (nameToAdd || inputVal).trim();
    if (!raw) return;

    if (items.some((item) => item.name.toLowerCase() === raw.toLowerCase())) {
      setInputVal('');
      return;
    }

    const newItem: InventoryItem = {
      id: `item-${Date.now()}-${Math.random().toString(36).substr(2, 5)}`,
      name: raw,
      status: 'fresh',
      selected: true,
      addedAt: new Date().toISOString(),
    };

    persistItems([newItem, ...items]);
    setInputVal('');
  };

  const handleToggleSelect = (id: string) => {
    const updated = items.map((item) =>
      item.id === id ? { ...item, selected: !item.selected } : item
    );
    persistItems(updated);
  };

  const handleToggleStatus = (id: string) => {
    const updated = items.map((item) => {
      if (item.id !== id) return item;
      const nextStatus: InventoryItem['status'] =
        item.status === 'fresh' ? 'expiring' : item.status === 'expiring' ? 'rescued' : 'fresh';
      return { ...item, status: nextStatus };
    });
    persistItems(updated);
  };

  const handleDeleteItem = (id: string) => {
    persistItems(items.filter((item) => item.id !== id));
  };

  const handleClearAll = () => {
    persistItems([]);
  };

  const selectedNames = items.filter((i) => i.selected).map((i) => i.name);
  const checkedDetectedCount = detectedItems.filter((d) => d.checked).length;

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-2xl sm:rounded-3xl border border-zinc-200/90 dark:border-zinc-800 p-4 sm:p-6 shadow-sm space-y-5">
      {/* Header */}
      <div className="flex items-start justify-between gap-3">
        <div>
          <div className="inline-flex items-center gap-1.5 text-xs font-black uppercase tracking-wider text-orange-600 dark:text-orange-400 mb-1">
            <Refrigerator className="w-4 h-4 text-orange-500" />
            <span>{t.inventory.badge}</span>
          </div>
          <h3 className="text-xl sm:text-2xl font-black text-zinc-900 dark:text-zinc-50 tracking-tight">
            {t.inventory.title}
          </h3>
          <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-1 max-w-lg">
            {t.inventory.subtitle}
          </p>
        </div>

        {items.length > 0 && (
          <button
            type="button"
            onClick={handleClearAll}
            className="text-xs font-bold text-zinc-400 hover:text-red-500 transition-colors flex items-center gap-1 cursor-pointer shrink-0"
          >
            <Trash2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">{t.inventory.clearAll}</span>
          </button>
        )}
      </div>

      {/* NEW: AI Receipt-to-Fridge Scanner Card */}
      <div className="rounded-2xl bg-gradient-to-br from-emerald-50/80 via-teal-50/40 to-orange-50/40 dark:from-emerald-950/30 dark:via-zinc-900 dark:to-orange-950/20 border border-emerald-200/80 dark:border-emerald-800/50 p-3.5 sm:p-4 space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-500 text-white flex items-center justify-center shrink-0 shadow-xs">
              <Receipt className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs sm:text-sm font-black text-zinc-900 dark:text-zinc-50">
                {t.inventory.receipt.title}
              </h4>
              <p className="text-[11px] text-zinc-600 dark:text-zinc-400 leading-snug mt-0.5">
                {t.inventory.receipt.subtitle}
              </p>
            </div>
          </div>
        </div>

        {/* Hidden file inputs */}
        <input
          ref={cameraReceiptRef}
          type="file"
          accept="image/*"
          capture="environment"
          onChange={handleReceiptSelected}
          className="hidden"
        />
        <input
          ref={galleryReceiptRef}
          type="file"
          accept="image/*"
          onChange={handleReceiptSelected}
          className="hidden"
        />

        {/* Upload buttons */}
        {!isScanningReceipt && detectedItems.length === 0 && (
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => cameraReceiptRef.current?.click()}
              className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-black text-xs shadow-xs active:scale-95 transition-all cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>{t.inventory.receipt.cameraBtn}</span>
            </button>
            <button
              type="button"
              onClick={() => galleryReceiptRef.current?.click()}
              className="flex items-center justify-center gap-1.5 px-3 py-2.5 rounded-xl bg-white dark:bg-zinc-800 hover:bg-emerald-50 dark:hover:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800 font-black text-xs shadow-2xs active:scale-95 transition-all cursor-pointer"
            >
              <Upload className="w-3.5 h-3.5" />
              <span>{t.inventory.receipt.galleryBtn}</span>
            </button>
          </div>
        )}

        {/* Live Animated Scanning Progress */}
        {isScanningReceipt && (
          <div className="p-3.5 rounded-xl bg-white/90 dark:bg-zinc-800/90 border border-emerald-300/80 dark:border-emerald-700/60 space-y-2.5 animate-in fade-in duration-150">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <div className="w-7 h-7 rounded-lg bg-emerald-500 text-white flex items-center justify-center animate-pulse">
                  <Receipt className="w-4 h-4" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-black text-emerald-700 dark:text-emerald-300">
                      {t.inventory.receipt.scanning}
                    </span>
                    <span className="inline-flex gap-0.5">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '0ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '150ms' }} />
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-bounce" style={{ animationDelay: '300ms' }} />
                    </span>
                  </div>
                  <p className="text-[11px] font-semibold text-zinc-600 dark:text-zinc-300">
                    {t.inventory.receipt.scanningSteps[scanStepIdx]}
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-mono font-bold px-2 py-0.5 rounded bg-zinc-100 dark:bg-zinc-700 text-zinc-500 dark:text-zinc-300">
                {scanElapsed}s
              </span>
            </div>
            <div className="space-y-1.5">
              <div className="h-2 w-11/12 rounded-full bg-emerald-100 dark:bg-emerald-950 animate-pulse" />
              <div className="h-2 w-3/4 rounded-full bg-emerald-100 dark:bg-emerald-950 animate-pulse" />
            </div>
          </div>
        )}

        {/* Scan Error Alert */}
        {scanError && (
          <div className="p-2.5 rounded-xl bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 text-xs font-semibold text-red-700 dark:text-red-300 flex items-start gap-2">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span className="flex-1">{scanError}</span>
            <button
              type="button"
              onClick={() => setScanError(null)}
              className="text-red-400 hover:text-red-600 cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Added Toast */}
        {addedToastCount !== null && (
          <div className="p-2.5 rounded-xl bg-emerald-100 dark:bg-emerald-950/70 border border-emerald-300 dark:border-emerald-700 text-xs font-black text-emerald-800 dark:text-emerald-200 flex items-center gap-2 animate-in fade-in duration-150">
            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <span>
              {addedToastCount} {t.inventory.receipt.addedSuccess}
            </span>
          </div>
        )}

        {/* Detected Receipt Items Preview */}
        {detectedItems.length > 0 && (
          <div className="rounded-xl bg-white dark:bg-zinc-800/90 border border-emerald-200 dark:border-emerald-800 p-3 space-y-2.5 animate-in fade-in duration-150">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="text-[11px] font-black uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                  {t.inventory.receipt.detectedTitle} ({detectedItems.length})
                </span>
                {detectedStore && (
                  <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-zinc-100 dark:bg-zinc-700 text-zinc-700 dark:text-zinc-200">
                    <Store className="w-3 h-3 text-orange-500" />
                    {detectedStore}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => {
                  setDetectedItems([]);
                  setDetectedStore(null);
                }}
                className="text-[11px] font-bold text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-200 cursor-pointer"
              >
                {t.inventory.receipt.cancelBtn}
              </button>
            </div>

            <div className="max-h-48 overflow-y-auto space-y-1.5 pr-1">
              {detectedItems.map((d) => (
                <div
                  key={d.tempId}
                  onClick={() => handleToggleDetected(d.tempId)}
                  className={`flex items-center justify-between gap-2 p-2 rounded-xl border cursor-pointer transition-all ${
                    d.checked
                      ? 'bg-emerald-50/60 dark:bg-emerald-950/30 border-emerald-200 dark:border-emerald-800'
                      : 'bg-zinc-50 dark:bg-zinc-900/40 border-zinc-200/70 dark:border-zinc-700 opacity-55'
                  }`}
                >
                  <div className="flex items-center gap-2 min-w-0 flex-1">
                    <div
                      className={`w-4 h-4 rounded flex items-center justify-center shrink-0 ${
                        d.checked
                          ? 'bg-emerald-600 text-white'
                          : 'border border-zinc-300 dark:border-zinc-600'
                      }`}
                    >
                      {d.checked && <CheckCircle2 className="w-3 h-3" />}
                    </div>
                    <span className="text-xs font-bold text-zinc-900 dark:text-zinc-100 truncate">
                      {d.name}
                      {d.quantity ? (
                        <span className="text-zinc-500 dark:text-zinc-400 font-semibold ml-1">
                          ({d.quantity})
                        </span>
                      ) : null}
                    </span>
                  </div>

                  <span
                    className={`text-[10px] font-black px-2 py-0.5 rounded-lg shrink-0 flex items-center gap-1 ${
                      d.status === 'expiring'
                        ? 'bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300'
                        : 'bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300'
                    }`}
                  >
                    <Clock className="w-2.5 h-2.5" />
                    {d.shelf_life_days} {t.inventory.receipt.daysSuffix}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              disabled={checkedDetectedCount === 0}
              onClick={handleConfirmAddDetected}
              className="w-full py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-black text-xs shadow-sm active:scale-98 transition-all cursor-pointer disabled:opacity-50"
            >
              ✅ {t.inventory.receipt.addAllBtn} ({checkedDetectedCount})
            </button>
          </div>
        )}
      </div>

      {/* Add New Item Input */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleAddItem();
        }}
        className="flex items-center gap-2"
      >
        <div className="relative flex-1">
          <Tag className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder={t.inventory.addItemPlaceholder}
            className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-zinc-50 dark:bg-zinc-800/80 border border-zinc-200 dark:border-zinc-700/80 text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 focus:outline-none focus:ring-2 focus:ring-orange-500/40"
          />
        </div>
        <button
          type="submit"
          className="flex items-center gap-1.5 px-4 py-2.5 rounded-2xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white font-black text-xs sm:text-sm shadow-md shadow-orange-500/20 active:scale-95 transition-all cursor-pointer shrink-0"
        >
          <Plus className="w-4 h-4" />
          <span>{t.inventory.addButton}</span>
        </button>
      </form>

      {/* Quick Add Suggestion Chips */}
      <div className="flex items-center gap-1.5 flex-wrap">
        <span className="text-[11px] font-bold text-zinc-400 mr-1">{t.inventory.quickAdd}</span>
        {t.inventory.defaultItems.slice(0, 5).map((staple) => (
          <button
            key={staple}
            type="button"
            onClick={() => handleAddItem(staple)}
            className="text-[11px] font-bold px-2.5 py-1 rounded-xl bg-zinc-100 dark:bg-zinc-800 hover:bg-orange-100 dark:hover:bg-orange-950/40 text-zinc-700 dark:text-zinc-300 hover:text-orange-600 dark:hover:text-orange-400 transition-colors cursor-pointer border border-zinc-200/60 dark:border-zinc-700/60"
          >
            + {staple}
          </button>
        ))}
      </div>

      {/* Items List */}
      <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
        {items.length === 0 ? (
          <div className="text-center py-8 border border-dashed border-zinc-200 dark:border-zinc-800 rounded-2xl">
            <Refrigerator className="w-8 h-8 text-zinc-300 dark:text-zinc-700 mx-auto mb-2" />
            <p className="text-xs text-zinc-500 max-w-xs mx-auto">
              {t.inventory.emptyState}
            </p>
          </div>
        ) : (
          items.map((item) => (
            <div
              key={item.id}
              className={`flex items-center justify-between p-3 rounded-2xl border transition-all ${
                item.selected
                  ? 'bg-orange-50/40 dark:bg-orange-950/15 border-orange-200/80 dark:border-orange-800/40'
                  : 'bg-zinc-50/60 dark:bg-zinc-800/30 border-zinc-200/60 dark:border-zinc-800 opacity-60'
              }`}
            >
              {/* Checkbox and Name */}
              <div
                onClick={() => handleToggleSelect(item.id)}
                className="flex items-center gap-2.5 cursor-pointer flex-1 min-w-0"
              >
                <div
                  className={`w-5 h-5 rounded-lg flex items-center justify-center shrink-0 transition-all ${
                    item.selected
                      ? 'bg-orange-500 text-white'
                      : 'border-2 border-zinc-300 dark:border-zinc-600 bg-white dark:bg-zinc-800'
                  }`}
                >
                  {item.selected && <CheckCircle2 className="w-3.5 h-3.5" />}
                </div>
                <span className="font-bold text-xs sm:text-sm text-zinc-900 dark:text-zinc-100 truncate">
                  {item.name}
                </span>
                {item.shelfLifeDays ? (
                  <span className="text-[10px] font-bold text-zinc-500 dark:text-zinc-400 bg-zinc-100 dark:bg-zinc-800 px-1.5 py-0.5 rounded-md shrink-0">
                    {item.shelfLifeDays} {t.inventory.daysSuffix}
                  </span>
                ) : null}
              </div>

              {/* Status Badge & Actions */}
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleToggleStatus(item.id)}
                  title="Click to change shelf-life status"
                  className={`text-[10px] font-black px-2 sm:px-2.5 py-1 rounded-xl cursor-pointer transition-all flex items-center gap-1 ${
                    item.status === 'expiring'
                      ? 'bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800'
                      : item.status === 'rescued'
                      ? 'bg-purple-100 dark:bg-purple-950/80 text-purple-800 dark:text-purple-300 border border-purple-200 dark:border-purple-800'
                      : 'bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800'
                  }`}
                >
                  {item.status === 'expiring' ? (
                    <>
                      <AlertTriangle className="w-3 h-3 text-amber-600" />
                      <span>{t.inventory.expiringTag}</span>
                    </>
                  ) : item.status === 'rescued' ? (
                    <>
                      <Sparkles className="w-3 h-3 text-purple-600" />
                      <span>{t.inventory.rescuedTag}</span>
                    </>
                  ) : (
                    <span>{t.inventory.freshTag}</span>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => handleDeleteItem(item.id)}
                  className="p-1.5 rounded-lg text-zinc-400 hover:text-red-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Action Footer: Cook with selected */}
      {selectedNames.length > 0 && (
        <div className="pt-2 border-t border-zinc-100 dark:border-zinc-800 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="text-xs text-zinc-500">
            {t.inventory.selectedToCook}{' '}
            <span className="font-black text-orange-600 dark:text-orange-400">
              {selectedNames.length} {lang === 'mk' ? 'намирници' : 'items'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onCookWithItems(selectedNames)}
            className="w-full sm:w-auto flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gradient-to-r from-orange-500 via-amber-500 to-orange-600 hover:from-orange-600 hover:to-amber-600 text-white font-black text-xs sm:text-sm shadow-lg shadow-orange-500/25 active:scale-95 transition-all cursor-pointer"
          >
            <ChefHat className="w-4 h-4" />
            <span>{t.inventory.cookWithSelected}</span>
          </button>
        </div>
      )}
    </div>
  );
};
