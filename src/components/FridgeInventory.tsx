'use client';

import React, { useState, useEffect } from 'react';
import {
  Refrigerator,
  Plus,
  Trash2,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ChefHat,
  RotateCcw,
  Tag,
} from 'lucide-react';
import { Translations, Language } from '@/lib/i18n';

export interface InventoryItem {
  id: string;
  name: string;
  status: 'fresh' | 'expiring' | 'rescued';
  selected: boolean;
  addedAt: string;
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

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const saved = localStorage.getItem('chefbot_fridge_inventory');
      if (saved) {
        setItems(JSON.parse(saved));
      } else {
        // Initialize with default staples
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
  }, [t.inventory.defaultItems]);

  // Save to localStorage whenever items change
  const persistItems = (updated: InventoryItem[]) => {
    setItems(updated);
    try {
      localStorage.setItem('chefbot_fridge_inventory', JSON.stringify(updated));
    } catch (e) {
      console.warn('Could not save fridge inventory:', e);
    }
  };

  const handleAddItem = (nameToAdd?: string) => {
    const raw = (nameToAdd || inputVal).trim();
    if (!raw) return;

    // Check duplicate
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

  return (
    <div className="bg-white dark:bg-zinc-900 rounded-3xl border border-zinc-200/90 dark:border-zinc-800 p-5 sm:p-6 shadow-sm space-y-5">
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
                  className={`w-5 h-5 rounded-lg flex items-center justify-center transition-all ${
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
              </div>

              {/* Status Badge & Actions */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => handleToggleStatus(item.id)}
                  title="Click to change shelf-life status"
                  className={`text-[10px] font-black px-2.5 py-1 rounded-xl cursor-pointer transition-all flex items-center gap-1 ${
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
