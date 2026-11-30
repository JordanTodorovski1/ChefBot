'use client';

import React, { useState } from 'react';
import { X, Key, Database, Copy, Check, ExternalLink, Terminal } from 'lucide-react';

interface SetupGuideModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SetupGuideModal: React.FC<SetupGuideModalProps> = ({ isOpen, onClose }) => {
  const [copiedSql, setCopiedSql] = useState<boolean>(false);
  const [copiedEnv, setCopiedEnv] = useState<boolean>(false);

  if (!isOpen) return null;

  const sqlCode = `-- Креирање на табела за рецепти
CREATE TABLE IF NOT EXISTS public.fridge_recipes (
  id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()) NOT NULL,
  image_url TEXT,
  recipe_title TEXT NOT NULL,
  short_description TEXT,
  detected_ingredients JSONB DEFAULT '[]'::jsonb NOT NULL,
  additional_ingredients JSONB DEFAULT '[]'::jsonb,
  prep_time TEXT,
  cook_time TEXT,
  difficulty TEXT,
  servings TEXT,
  calories TEXT,
  instructions JSONB DEFAULT '[]'::jsonb NOT NULL,
  chef_tip TEXT
);

-- Јавни пермисии (Row Level Security)
ALTER TABLE public.fridge_recipes ENABLE ROW LEVEL SECURITY;
CREATE POLICY "Public read" ON public.fridge_recipes FOR SELECT USING (true);
CREATE POLICY "Public insert" ON public.fridge_recipes FOR INSERT WITH CHECK (true);

-- Storage bucket за слики
INSERT INTO storage.buckets (id, name, public) VALUES ('fridge-images', 'fridge-images', true)
ON CONFLICT (id) DO UPDATE SET public = true;
CREATE POLICY "Public Image Read" ON storage.objects FOR SELECT USING (bucket_id = 'fridge-images');
CREATE POLICY "Public Image Insert" ON storage.objects FOR INSERT WITH CHECK (bucket_id = 'fridge-images');`;

  const envCode = `GEMINI_API_KEY=tvojot_gemini_api_kluc
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJh......
SUPABASE_SERVICE_ROLE_KEY=eyJh......`;

  const copySql = () => {
    navigator.clipboard.writeText(sqlCode);
    setCopiedSql(true);
    setTimeout(() => setCopiedSql(false), 2000);
  };

  const copyEnv = () => {
    navigator.clipboard.writeText(envCode);
    setCopiedEnv(true);
    setTimeout(() => setCopiedEnv(false), 2000);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="bg-white dark:bg-zinc-900 rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl border border-zinc-200 dark:border-zinc-800 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-zinc-100 dark:bg-zinc-800 hover:bg-zinc-200 text-zinc-500 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-orange-600 dark:text-orange-400 mb-1">
          <Terminal className="w-4 h-4" />
          <span>Упатство за поставување</span>
        </div>
        <h2 className="text-2xl font-bold text-zinc-900 dark:text-zinc-50">
          Како да ги поврзеш Gemini и Supabase?
        </h2>
        <p className="text-sm text-zinc-600 dark:text-zinc-400 mt-1">
          Апликацијата моментално работи со вграден демо-модел. За да анализира живи слики и да запишува во твоја сопствена база, следи ги овие 2 чекори:
        </p>

        {/* Step 1: Gemini */}
        <div className="mt-6 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Key className="w-4 h-4 text-amber-500" />
              <span>1. Бесплатен Gemini API Key</span>
            </h3>
            <a
              href="https://aistudio.google.com/app/apikey"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-orange-600 hover:underline flex items-center gap-1 font-semibold"
            >
              <span>Земи клуч</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed">
            Оди на Google AI Studio, кликни <strong>&quot;Create API Key&quot;</strong> и копирај го клучот во датотеката <code>.env.local</code> како <code>GEMINI_API_KEY</code>.
          </p>
        </div>

        {/* Step 2: Supabase */}
        <div className="mt-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700">
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-bold text-sm text-zinc-900 dark:text-zinc-100 flex items-center gap-2">
              <Database className="w-4 h-4 text-emerald-500" />
              <span>2. Supabase База на податоци & Storage</span>
            </h3>
            <a
              href="https://supabase.com/dashboard"
              target="_blank"
              rel="noreferrer"
              className="text-xs text-emerald-600 hover:underline flex items-center gap-1 font-semibold"
            >
              <span>Отвори Supabase</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </div>
          <p className="text-xs text-zinc-600 dark:text-zinc-400 leading-relaxed mb-3">
            Отвори го твојот Supabase проект, оди во <strong>SQL Editor</strong> и изврши го овој код со 1 клик:
          </p>

          <div className="relative">
            <pre className="p-3 bg-zinc-900 text-zinc-100 rounded-xl text-xs overflow-x-auto max-h-40 font-mono">
              {sqlCode}
            </pre>
            <button
              onClick={copySql}
              className="absolute top-2 right-2 px-2.5 py-1 rounded-lg bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-medium flex items-center gap-1 transition-colors"
            >
              {copiedSql ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSql ? 'Копирано' : 'Копирај SQL'}</span>
            </button>
          </div>
        </div>

        {/* .env.local preview */}
        <div className="mt-4 p-4 rounded-2xl bg-zinc-50 dark:bg-zinc-800/50 border border-zinc-200 dark:border-zinc-700">
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-bold text-zinc-700 dark:text-zinc-300">
              Како изгледа .env.local датотеката:
            </span>
            <button
              onClick={copyEnv}
              className="text-xs text-orange-600 hover:underline flex items-center gap-1 font-semibold"
            >
              {copiedEnv ? <Check className="w-3.5 h-3.5 text-emerald-500" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedEnv ? 'Копирано' : 'Копирај пример'}</span>
            </button>
          </div>
          <pre className="p-3 bg-zinc-900 text-zinc-100 rounded-xl text-xs font-mono overflow-x-auto">
            {envCode}
          </pre>
        </div>

        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2.5 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-semibold text-sm transition-colors cursor-pointer"
          >
            Во ред, сфатив!
          </button>
        </div>
      </div>
    </div>
  );
};
