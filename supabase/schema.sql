-- ==============================================================================
-- Скрипта за креирање на табелата и складиштето во Supabase
-- Копирајте го овој код и извршете го во вашиот Supabase SQL Editor (https://supabase.com/dashboard)
-- ==============================================================================

-- 1. Креирање на табелата за зачувување на рецептите од фрижидер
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
  chef_tip TEXT,
  dietary_preference TEXT,
  extra_ingredients_notes TEXT
);

-- 2. Индекс за брзо читање на најновите рецепти
CREATE INDEX IF NOT EXISTS idx_fridge_recipes_created_at ON public.fridge_recipes (created_at DESC);

-- 3. Овозможи Row Level Security (RLS)
ALTER TABLE public.fridge_recipes ENABLE ROW LEVEL SECURITY;

-- Политика: Секој може да ги чита рецептите (јавна галерија)
CREATE POLICY "Public recipes are readable by everyone" 
  ON public.fridge_recipes 
  FOR SELECT 
  USING (true);

-- Политика: Секој може да додава нов генериран рецепт (anon/public insert)
CREATE POLICY "Anyone can insert a generated recipe" 
  ON public.fridge_recipes 
  FOR INSERT 
  WITH CHECK (true);

-- 4. Storage Bucket за сликите од фрижидерот
-- Ова ќе го креира storage bucket-от 'fridge-images' ако не постои
INSERT INTO storage.buckets (id, name, public)
VALUES ('fridge-images', 'fridge-images', true)
ON CONFLICT (id) DO UPDATE SET public = true;

-- Политики за storage bucket-от 'fridge-images'
CREATE POLICY "Public Access to Fridge Images"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'fridge-images');

CREATE POLICY "Anyone can upload a fridge image"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'fridge-images');
