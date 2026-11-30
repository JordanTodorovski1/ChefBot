# 🍳 Your Private Chef (Твојот Личен Шеф)

Веб апликација која овозможува да го сликате вашиот фрижидер, вештачката интелигенција (Google Gemini Vision AI) ги детектира состојките и ви предлага персонализиран, вкусен рецепт на македонски јазик. Сите генерирани рецепти автоматски се запишуваат во **Supabase (PostgreSQL)** база на податоци.

---

## 🚀 Како да ја стартувате апликацијата

### 1. Инсталација на пакети
```bash
npm install
```

### 2. Стартување на развојниот сервер
```bash
npm run dev
```
Отворете го прелистувачот на: [http://localhost:3000](http://localhost:3000)

---

## 🔑 Конфигурација на Environment Variables (`.env.local`)

Креирајте датотека `.env.local` во главниот директориум со следниве вредности:

```env
# 1. Google Gemini API Key (Бесплатен клуч)
# Земете го од: https://aistudio.google.com/app/apikey
GEMINI_API_KEY=your_gemini_api_key_here

# 2. Supabase База на податоци & Storage
# Земете ги од вашиот Supabase проект: https://supabase.com
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJh......
SUPABASE_SERVICE_ROLE_KEY=eyJh......
```

> **Забелешка:** Доколку сѐ уште ги немате поставено клучевите, апликацијата има вграден **демо-режим (fallback)** што овозможува веднаш да го тестирате интерфејсот, сликањето и чекорите за готвење.

---

## 🗄️ Поставување на Базата во Supabase

1. Најавете се на [Supabase](https://supabase.com) и отворете го вашиот проект.
2. Во левото мени кликнете на **SQL Editor**.
3. Отворете ја датотеката [`supabase/schema.sql`](./supabase/schema.sql) од овој проект, копирајте ја содржината и залепете ја во SQL Editor-от.
4. Кликнете **RUN**.

Скриптата автоматски:
* Ја креира табелата `fridge_recipes` за чување на сите генерирани рецепти, состојки и чекори.
* Го креира Storage bucket-от `fridge-images` за складирање на сликите од фрижидерите.
* Поставува соодветни јавни пермисии (Row Level Security).

---

## 🛠️ Користени технологии

* **Next.js 16 (App Router)** & **React 19**
* **Tailwind CSS v4** за модерен, респонзивен дизајн
* **Google Gemini AI SDK** (`gemini-1.5-flash` Multimodal Vision)
* **Supabase** (PostgreSQL + S3 Storage)
* **Lucide React** за модерни икони
