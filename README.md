# 🍳 ChefBot — Your Private Chef (Твојот Личен Шеф)

[![Live Production](https://img.shields.io/badge/Live-chef--bot--rust.vercel.app-orange?style=for-the-badge&logo=vercel)](https://chef-bot-rust.vercel.app/)
[![Next.js 16](https://img.shields.io/badge/Next.js-16.4.6-black?style=for-the-badge&logo=next.js)](https://nextjs.org/)
[![React 19](https://img.shields.io/badge/React-19.0.0-blue?style=for-the-badge&logo=react)](https://react.dev/)
[![Tailwind CSS v4](https://img.shields.io/badge/Tailwind-v4.0-38bdf8?style=for-the-badge&logo=tailwindcss)](https://tailwindcss.com/)
[![Google Gemini](https://img.shields.io/badge/Google%20Gemini-Multimodal%20Vision%20AI-4285F4?style=for-the-badge&logo=google)](https://aistudio.google.com/)

**ChefBot** е интелигентна, продукциска веб-апликација која го трансформира начинот на кој луѓето готват и ја елиминира непотребната загуба на храна. Сликајте го вашиот отворен фрижидер, а напредната мултимодална вештачка интелигенција (Google Gemini Vision AI) веднаш ги идентификува состојките и генерира персонализиран, гурмански рецепт со точни грамажи, време на подготовка, нутритивни вредности и чекори за готвење.

> 🌐 **Live продукциски линк:** [https://chef-bot-rust.vercel.app/](https://chef-bot-rust.vercel.app/)

---

## 🌟 Комплетна Листа на Имплементирани Функционалности

### 1. 📸 Мултимодално AI Скенирање на Фрижидер (Vision Scanner)
- **Камера и галерија со висока резолуција:** Поддржува директно фотографирање со мобилна камера или прикачување од галерија.
- **Client-Side Canvas компресија:** Сликите автоматски се компресираат на клиентот пред испраќање, со што се заштедува интернет сообраќај и се обезбедува брз одговор дури и на бавна мобилна мрежа.
- **Native Touch Overlays:** Решен WebKit/iOS Safari проблем за непречено отворање на камерата со еден допир.

### 2. 🌐 Инстантна Двојазичност (EN / MK) & 🌓 Темна и Светла Тема
- **Bilingual Core:** Целата апликација поддржува Англиски јазик (по default) и Македонски јазик (`mk`), со прекинувач во заглавието со еден клик. AI промптовите се генерираат на избраниот јазик.
- **Light & Dark Mode:** Дизајниран секој пиксел со поддршка за дневна (Light) и ноќна (Dark) тема без визуелни дефекти.

### 3. 🎲 MasterChef Mystery Box Challenge Mode
- Интерактивен гамифициран режим: Предизвикајте го AI шефот да ги трансформира чудните или неспоиви остатоци од фрижидерот во гурманско MasterChef јадење.
- Рецептот добива специјална златна значка **"🏆 MasterChef Mystery Box Winner"** со уникатни кулинарски техники.

### 4. 🛡️ Безбедносни Филтри за Алергени & Диети (Allergy Exclusions)
- Брз избор за исклучување на состојки со еден клик:
  - 🌾 **Gluten-Free** (Без глутен)
  - 🥛 **Lactose-Free** (Без лактоза)
  - 🥜 **Nut-Free** (Без јаткасти плодови)
  - 🍬 **Sugar-Free** (Без шеќер)
- Строга безбедносна проверка во Gemini промптот со цел 100% кулинарска сигурност.

### 5. 📊 Макро и Калориски Таргети (Macro & Calorie Goals)
- Интерактивни лизгачи (sliders):
  - **Calorie Limit:** Од 300 kcal до 900+ kcal по порција.
  - **Min Protein:** Од 15g до 60g чист протеин по порција.
- AI прецизно ги балансира протеините, јаглехидратите и здравите масти според фитнес целите.

### 6. 🎙️ Гласовно Диктирање на Состојки (Voice Microphone Input)
- Интегрирано копче со микрофон во полето за дополнителни намирници.
- Ја користи **Web Speech Recognition API** (`webkitSpeechRecognition`) технологијата за диктирање со глас без потреба од куцање.

### 7. ⚖️ Динамички Скалер на Порции (Servings Scaler)
- Интерактивни контроли **`-`** и **`+`** (скалирање од 1 до 12 лица).
- Напреден регуларен израз со `lookbehind` и `lookahead` кој автоматски ги пресметува сите грамажи и мерни единици (на пр. `120g` $\rightarrow$ `240g`, `3 парчиња` $\rightarrow$ `6 парчиња`, `15ml` $\rightarrow$ `30ml`), како и калориите и макронутриентите во реално време!

### 8. 📺 Fullscreen Kitchen Display Mode (со Screen WakeLock)
- Посебен кујнски екран преку цел прозорец, специјално прилагоден за користење на таблет или мобилен додека стои на кујнскиот плот.
- **Screen WakeLock API (`navigator.wakeLock`):** Го спречува заклучувањето/гасењето на екранот додека рацете ви се извалкани со тесто или масло.
- Големи букви, брзи тајмери, контрола на гласовниот шеф и копчиња **Previous / Next Step**.

### 9. 🗣️ Гласовен Шеф Асистент (Hands-Free Voice Chef)
- Читање на чекорите за готвење на глас преку **SpeechSynthesis API**.
- Контроли за Play, Pause, Resume, Stop и автоматско визуелно означување на чекорот што моментално се подготвува.

### 10. ⏱️ Интерактивен Кујнски Тајмер
- Вграден стоперски тајмер со претходно дефинирани кулинарски пресети:
  - `+3 min` (динстање / сотирање)
  - `+5 min` (омлет / јајца)
  - `+10 min` (паста / ал денте)
  - `+15 min` (печење / рерна)
- Звучно и визуелно известување по истекот на времето.

### 11. 🛒 Паметна Шопинг Листа (Smart Grocery Checklist)
- Автоматска категоризација на намирниците:
  - ✅ **Веќе во фрижидер** (откриени од сликата)
  - 🛒 **Потребни од шкаф или за купување**
- Копче за копирање со 1-клик, специјално форматирано со емоџиња за праќање преку **WhatsApp**, **Viber** или **Apple Notes**.

### 12. 🍷 AI Sommelier (Спарување со Пијалак и Вино)
- Препорака за соодветно вино (црвено, бело, розе), занаетчиско пиво или безалкохолен коктел.
- Вклучува **"Sommelier's Tasting Notes"** со објаснување зошто киселоста, телото и нотите на пијалакот совршено се совпаѓаат со аромите на јадењето.

### 13. 💰 Финансиска & Еко Заштеда (Zero-Waste ROI)
- Пресметка на реална заштеда:
  - Цена на домашно зготвен оброк vs. цена во ресторан (заштеда од ~70%).
  - Количина на спасена свежа храна во грамови.
  - Проектирана месечна заштеда во денари (доколку редовно се готви со апликацијата).

### 14. 📅 3-Дневен План за Оброци (3-Day Zero-Waste Meal Plan)
- Генерира целосен 3-дневен распоред (Појадок, Ручек, Вечера) што ги користи сите преостанати состојки од фрижидерот со цел нула отпад на храна.
- Можност за 1-клик копирање на целиот неделен/тридневен план.

### 15. 👥 Заедница & Инспирација ("Што се крчка денес?")
- Јавен фид со вистински рецепти од други корисници.
- Секој рецепт од заедницата може веднаш со еден клик да се отвори во главната кујнска картичка со сите функционалности (Voice Chef, Kitchen Display, Servings Scaler, Sommelier).

### 16. ❤️ Омилени Рецепти (Cookbook / Favorites)
- Зачувување на највкусните оброци со локална синхронизација, достапни за прегледување дури и кога сте офлајн.

### 17. 🖨️ Печатење на Кујнска Картичка (Print-Optimized)
- Специјално оптимизиран CSS `@media print` стил за чисто печатење на физички рецепти за кујнски тетратки без непотребни копчиња и реклами.

---

## 🏗️ Архитектура и Технолошки Стек

```mermaid
flowchart TD
    User([Корисник]) -->|Слика од фрижидер| UI[Next.js 16 + React 19 Frontend]
    UI -->|Canvas компресија| Compress[Компресирана Слика]
    Compress -->|FormData + Филтри| API[/api/generate-recipe]
    
    subgraph AI Engine Cascade
        API -->|Примарен| M1[Gemini 2.5 Flash]
        M1 -.->|Fallback 1| M2[Gemini 2.0 Flash]
        M2 -.->|Fallback 2| M3[Gemini 1.5 Flash Latest]
        M3 -.->|Fallback 3| M4[Gemini 1.5 Pro]
        M4 -.->|Offline Fallback| M5[Seed Recipe Engine]
    end
    
    API -->|JSON со грамажи, сомелиер, заштеда & план| RecipeView[RecipeCard Component]
    
    subgraph Production Utilities
        RecipeView --> Voice[Web SpeechSynthesis]
        RecipeView --> Wake[Screen WakeLock API]
        RecipeView --> Scaler[Dynamic Quantity Scaler]
        RecipeView --> Timer[Kitchen Timer]
        RecipeView --> Share[3-Tier Clipboard / WhatsApp]
    end
    
    RecipeView -->|Синхронизација| DB[(Supabase PostgreSQL / Storage)]
```

- **Frontend:** Next.js 16.4.6 (App Router + Turbopack), React 19, Tailwind CSS v4, Lucide React
- **Вештачка интелигенција:** Google Generative AI SDK (Multi-model cascade: `gemini-2.5-flash`, `gemini-2.0-flash`, `gemini-1.5-flash-latest`, `gemini-1.5-pro`)
- **База на податоци & Storage:** Supabase (PostgreSQL со RLS и Bucket складирање за слики)
- **Browser APIs:** 
  - `navigator.wakeLock` (Чување на екранот буден)
  - `window.speechSynthesis` (Гласовен шеф асистент)
  - `webkitSpeechRecognition` (Гласовно диктирање на намирници)
  - `navigator.share` & `navigator.clipboard` (3-tier паметно копирање)
- **Deployment:** Vercel Production Platform

---

## 🛡️ Отпорност на Грешки и Fallback Системи

1. **AI Model Cascade:** Доколку некој од моделите на Google AI Studio има статус квота или 404, апликацијата не паѓа туку автоматски го повикува следниот најнапреден модел во каскадата.
2. **3-Tier Clipboard Fallback:** 
   `navigator.share` $\rightarrow$ `navigator.clipboard.writeText` $\rightarrow$ `document.execCommand('copy')` (гарантира 100% функционално копирање дури и во безбедносно ограничени iframe или локални мрежи).
3. **Database Graceful Degradation:** Доколку не се поставени Supabase клучеви, апликацијата беспрекорно работи во офлајн/ин-мемори демо режим без блокирање на корисничкиот интерфејс.

---

## 🚀 Како да ја стартувате локално

### 1. Клонирање и Инсталација
```bash
git clone https://github.com/JordanTodorovski1/ChefBot.git
cd ChefBot
npm install
```

### 2. Поставување на `.env.local`
Креирајте `.env.local` датотека во root директориумот:
```env
# Google Gemini API Key (земете го од https://aistudio.google.com/app/apikey)
GEMINI_API_KEY=your_gemini_api_key_here

# Supabase База на податоци & Storage (земете ги од https://supabase.com)
NEXT_PUBLIC_SUPABASE_URL=https://xxxxxxxxxxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJh......
SUPABASE_SERVICE_ROLE_KEY=eyJh......
```

### 3. Стартување на развојниот сервер
```bash
npm run dev
```
Отворете го прелистувачот на [http://localhost:3000](http://localhost:3000).

---

## 👨‍🍳 Автор & Лиценца
Проектот е изработен како целосен, напреден кулинарски AI систем.
Лиценца: **MIT**. Сите права се задржани.
