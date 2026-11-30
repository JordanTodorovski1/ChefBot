import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

/**
 * Intelligent Query-Specific Culinary Knowledge Base
 * Guarantees rich, step-by-step masterclass answers tailored to specific dishes
 * even if network or quota limitations occur.
 */
function getQuerySpecificAnswer(query: string, lang: 'en' | 'mk'): string | null {
  const q = query.toLowerCase();

  // 1. Malidzano / Малиџано
  if (q.includes('malidzan') || q.includes('малиџан') || q.includes('малиджан')) {
    if (lang === 'mk') {
      return `🍆 **Традиционално Македонско Малиџано (Мајсторски Рецепт)**

Малиџаното е еден од најпрепознатливите македонски намази, карактеристичен по својата кремаста текстура и неодолив вкус на печен зелен пепер и модар патлиџан!

🛒 **Потребни состојки (за класична доза):**
- **1 kg** модри патлиџани
- **1 kg** зелени ајварски пиперки (или зелена капија)
- **150 ml** квалитетно сончогледово или маслиново масло
- **1.5 супена лажица** сенф (мустарда) – *клучната тајна за вкусот!*
- **3-4 чешниња** лук (ситно столчени)
- **1 супена лажица** бел алкохолен или јаболков оцет
- **1 полна кафена лажичка** морска сол (или по вкус)

👨‍🍳 **Чекори за подготовка:**
1. **Печење:** Испечете ги модриот патлиџан и зелените пиперки на скара, плотна или во рерна загреана на 220°C додека лушпата не потемни и омекне.
2. **Парење и лупење:** Ставете ги во затворен сад или кеса 15 минути за полесно лупење. Излупете ги темелно и извадете ги дршките и семките.
3. **Цедење:** Зеленчукот ставете го во цедалка најмалку 2-3 часа (или преку ноќ) за да се отстрани вишокот горчлива вода од патлиџанот.
4. **Мелење:** Сомелете го исцедениот зеленчук на машина за месо со средна решетка или ситно исечкајте го рачно со дрвен нож/сатара.
5. **Пржење (упржување):** Во длабоко тенџере загрејте го маслото, додајте ја смесата и пржете на умерен оган околу 25-35 минути со постојано мешање, додека не почне да остава трага на дното на тенџерето.
6. **Финализирање:** Тргнете го од оган, додајте го сенфот, столчениот лук, оцетот и солта. Убаво промешајте додека не се хомогенизира.

💡 **Совет од Шефот:** Сервирајте го добро изладено со парче топол домашен леб и ситно кравјо или овчо сирење!`;
    } else {
      return `🍆 **Traditional Macedonian Malidzano (Masterclass Recipe)**

Malidzano is an iconic Balkan green vegetable spread made from roasted eggplants and green bell peppers, distinguished by a hint of pungent mustard and garlic!

🛒 **Ingredients:**
- **1 kg** Eggplants (aubergines)
- **1 kg** Long green bell peppers (mild)
- **150 ml** Neutral sunflower oil or light olive oil
- **1.5 tbsp** Dijon or yellow mustard (the secret flavor signature!)
- **3-4 cloves** Fresh garlic (finely minced)
- **1 tbsp** White wine vinegar or lemon juice
- **1 tsp** Fine sea salt (to taste)

👨‍🍳 **Step-by-Step Instructions:**
1. **Roasting:** Roast the eggplants and green peppers over an open flame, grill, or in an oven at 220°C (430°F) until the skin is blistered and charred.
2. **Steam & Peel:** Transfer to a covered bowl for 15 minutes to steam. Peel off the skins and discard seeds and stems.
3. **Strain:** Drain the flesh in a colander for at least 2 hours to remove excess bitter vegetable water.
4. **Mince:** Finely chop or grind through a meat grinder for a textured relish consistency.
5. **Simmer:** Heat oil in a heavy pot, add the mixture, and gently cook over medium-low heat for 25-30 minutes, stirring continuously until thick and glossy.
6. **Season:** Remove from heat and stir in the mustard, minced garlic, vinegar, and salt.

💡 **Chef's Tip:** Serve thoroughly chilled alongside warm rustic crusty bread and aged crumbly white feta cheese!`;
    }
  }

  // 2. Steak / Стек / Бифтек
  if (q.includes('steak') || q.includes('стек') || q.includes('бифтек') || q.includes('medium rare')) {
    if (lang === 'mk') {
      return `🥩 **Како да испечете совршен Medium-Rare Стек (MasterChef Техника)**

🛒 **Основи:** Квалитетно парче месо (Ribeye, Striploin или Филе мињон) со дебелина од барем 2.5 до 3 cm.

⏱️ **Прецизни параметри:**
- **Внатрешна температура:** 54°C - 57°C (Medium-Rare)
- **Време на тава:** 2.5 до 3 минути по страна на максимален оган

👨‍🍳 **Чекори за подготовка:**
1. **Темперирање:** Извадете го стекот од фрижидер точно 30-45 минути пред печење за да достигне собна температура (ладен стек ќе остане суров внатре, а изгорен однадвор).
2. **Сушење и солење:** Темелно исушете го со кујнска хартиена салфетка. Обилно посолете со крупна морска сол и свежо мелен црн бибер непосредно пред ставање на тава.
3. **Екстремно загреана тава:** Користете тешка тава од леано железо (гус). Загрејте ја додека капка масло не почне благо да чади.
4. **Пржење (Sear):** Ставете го стекот. Печете без поместување 2.5 минути додека не фати темно-златна крцкава кора (Maillard реакција). Свртете го на другата страна.
5. **Бастирање (Butter Basting):** Во последната минута намалете го огнот, додајте 30g путер, 2 скршени чешниња лук и гранче свеж рузмарин/мајчина душица. Со лажица постојано полевајте го стекот со растопениот ароматичен путер.
6. **Одмор (Resting):** Извадете го стекот на топла даска и оставете го да одмори точно 5 минути пред сечење за соковите да се редистрибуираат низ месото.

💡 **Совет од Шефот:** Сечете секогаш попречно на мускулните влакна за секое парче да се топи во уста!`;
    } else {
      return `🥩 **How to Cook the Perfect Medium-Rare Steak (Restaurant Technique)**

🛒 **Essentials:** A thick-cut steak (Ribeye, Striploin, or Filet Mignon), at least 1 to 1.5 inches thick.

⏱️ **Core Metrics:**
- **Internal Target Temp:** 54°C - 57°C (130°F - 135°F)
- **Pan Time:** 2.5 to 3 minutes per side over screaming high heat

👨‍🍳 **Step-by-Step Execution:**
1. **Temper:** Take the steak out of the fridge 30-40 minutes before cooking to bring it to room temperature.
2. **Dry & Season:** Pat completely bone-dry with paper towels. Season aggressively with coarse kosher salt and freshly cracked black pepper right before searing.
3. **Screaming Hot Cast Iron:** Heat a heavy cast-iron skillet until high smoke point oil just starts to shimmer.
4. **Sear:** Lay the steak away from you. Sear undisturbed for 2.5 minutes to build a deep mahogany Maillard crust. Flip.
5. **Butter Basting (Arrosé):** In the final 90 seconds, drop in 2 tbsp unsalted butter, 2 smashed garlic cloves, and fresh rosemary/thyme. Tilt the pan and continuously spoon the frothing butter over the steak.
6. **Rest:** Rest on a warm board for 5 to 7 minutes before slicing. Never skip resting!

💡 **Chef's Tip:** Always slice against the grain for melt-in-your-mouth tenderness.`;
    }
  }

  // 3. Air Fryer
  if (q.includes('air fryer') || q.includes('airfryer') || q.includes('фраер') || q.includes('ер фраер')) {
    if (lang === 'mk') {
      return `⏱️ **Златно Кулинарско Правило за Air Fryer (Конверзија од обична рерна)**

Air Fryer-от всушност е компактна конвекциска рерна со исклучително брза циркулација на врел воздух, па затоа готви 25-35% побрзо од стандардна рерна.

📐 **Универзална формула за конверзија:**
1. **Намалете ја температурата за 15°C до 20°C** во однос на рецептот за класична рерна (пр. ако пишува 200°C во рерна, поставете 180°C во Air Fryer).
2. **Скратете го времето за 20% до 25%** (пр. ако се пече 40 мин во рерна, во Air Fryer ќе биде готово за 28-30 мин).

🍗 **Брз водич за најчести намирници:**
- **Крцкав помфрит/компирчиња:** 195°C, 16-18 мин (протресете ја кошницата на секои 6 мин).
- **Пилешки крилца / копани:** 200°C, 20-22 мин (свртете ги на 10-та минута).
- **Свеж лосос:** 190°C, 9-11 мин (сочна средина со крцкава кожичка).
- **Зеленчук (брокула, тиквички, пиперки):** 185°C, 10-12 мин со 1 кафена лажичка масло.

💡 **Совет од Шефот:** Никогаш не ја преполнувајте кошницата! Зеленчукот и месото бараат простор за воздухот да циркулира – ако ги натрупате, ќе се сварат на пареа наместо да станат крцкави.`;
    } else {
      return `⏱️ **Golden Rules for Air Fryer Conversion (From Standard Oven)**

An Air Fryer is essentially an ultra-concentrated convection oven with rapid high-speed heat vortexes, cooking food 25% to 35% faster.

📐 **Universal Conversion Formula:**
1. **Reduce Temperature by 15°C - 20°C (25°F - 30°F)** compared to conventional oven recipes.
2. **Cut Cooking Time by 20% to 25%** (e.g. 40 minutes in an oven becomes ~30 minutes in an air fryer).

🍗 **Quick Reference Guide:**
- **Crispy French Fries / Wedges:** 195°C (385°F), 16-18 min (shake every 6 min).
- **Chicken Wings / Drumsticks:** 200°C (400°F), 20-22 min (flip at 11 min).
- **Fresh Salmon Fillet:** 190°C (375°F), 9-11 min (crispy skin, tender flake).
- **Roast Vegetables:** 185°C (365°F), 10-12 min with a light mist of olive oil.

💡 **Chef's Tip:** Do not overcrowd the basket. Food needs breathing room for the hot air to envelop every surface for true restaurant crunch.`;
    }
  }

  // 4. Tavce Gravce / Тавче гравче
  if (q.includes('gravce') || q.includes('гравче') || q.includes('тавче')) {
    if (lang === 'mk') {
      return `🫘 **Тајната на Совршено Македонско Тавче Гравче**

🛒 **Потребни состојки:**
- **500g** тетовски бел грав (крупен)
- **3 големи главици** кромид (сечкан на резанки)
- **2 суви црвени пиперки** (везени)
- **3 чешниња** лук
- **1 супена лажица** црвен пипер (алева)
- **1 гранче** свежо или суво нане (нане е задолжително за грав!)
- **80 ml** масло, сол, бибер и 1 ловоров лист

👨‍🍳 **Постапка:**
1. **Киснење и прва вода:** Гравот се кисне преку ноќ. Првата вода се фрла по 15 мин вриење, па се налива свежа топла вода со ловоров лист и се вари на тивко додека зрното не омекне, но да не се распаѓа.
2. **Запршка:** Во многу масло бавно се карамелизира кромидот 15 минути додека не стане сладок и стаклест. Се додава лукот и црвениот пипер.
3. **Печење во земјена тава:** Гравот се префрла во глинена или керамичка тава, се соединува со кромидот, нането и сувите пиперки, и се долева дел од течноста во која се вареше гравот (за да остане сочно).
4. **Рерна:** Се пече на 200°C околу 40 минути додека не се фати фина темна коричка одозгора.

💡 **Совет од Шефот:** Сервирајте го топло со тазе печен леб и свежа туршија или печена пиперка!`;
    }
  }

  // 5. Pastrmajlija / Пастрмајлија
  if (q.includes('pastrmajli') || q.includes('пастрмајли')) {
    if (lang === 'mk') {
      return `🥧 **Штипска Пастрмајлија (Оригинален Рецепт)**

🛒 **Тесто:** 500g брашно тип 400, 250ml топла вода, 1 лажичка шеќер, 1 лажичка сол, 20g свеж квасец, 2 лажици масло.
🥩 **Надев:** 400g свинско месо (врат или плешка) или пилешко, сечкано на ситни коцки и маринирано со сол, црн и црвен пипер преку ноќ.
🧈 **Маснотија:** Свинска маст (клучот за меко тесто со крцкав раб!).

👨‍🍳 **Постапка:**
1. Се замесува меко тесто и се остава да нарасне 40 минути.
2. Се дели на 4 топчиња. Секое се формира во долгнавеста чунеста форма со подигнати рабови.
3. Се реди обилно од маринираното месо, се ставаат неколку парченца свинска маст по површината и сува блага или лута пиперка.
4. Се пече во најсилната рерна (250°C) точно 15-18 минути.
5. По желба, 3 минути пред крај се додава изматено јајце врз месото.

💡 **Совет од Шефот:** Штом ја извадите од рерна, премачкајте ги краевите на тестото со растопена маст и покријте ја со кујнска крпа 2 минути да омекне!`;
    }
  }

  // 6. Pizza / Dough / Тесто за пица
  if (q.includes('pizza') || q.includes('пица') || q.includes('тесто за пица')) {
    if (lang === 'mk') {
      return `🍕 **Тајната на Совршено Крцкаво Наполитанско Пица Тесто**

За совршена пица дома потребни се само 4 состојки и висок процент на хидратација (65%-70% вода).

🛒 **Состојки за 3 големи пици:**
- **500g** брашно (најдобро Тип 00 или Тип 400)
- **330ml** ладна вода (66% хидратација)
- **12g** фина морска сол
- **2g** сув квасец (или 6g свеж)
- **1 супена лажица** маслиново масло

👨‍🍳 **Постапка:**
1. **Замесување:** Растворете го квасецот во водата. Додајте 80% од брашното и мешајте со лажица. Додајте ја солта и остатокот од брашното, па месете 10 минути додека не добиете свиленкасто тесто.
2. **Ферментација (Тајната на вкусот):** Ставете го во сад со капак во фрижидер на ладна ферментација од 24 до 48 часа. Ова создава неверојатни воздушни балони и лесно сварливо тесто!
3. **Печење:** Извадете го 2 часа пред печење. Загрејте ја рерната на максимум (250°C-275°C) со тавата внатре. Отворете го тестото рачно (никогаш со сукало за да не ги уништите меурчињата), ставете пелат и моцарела и печете 6-8 минути на најдолното ниво.

💡 **Совет од Шефот:** Моцарелата исцедете ја од течноста пред печење за пицата да не биде влажна во средината!`;
    }
  }

  // 7. Pasta Carbonara / Карбонара
  if (q.includes('carbonara') || q.includes('карбонара')) {
    if (lang === 'mk') {
      return `🍝 **Автентична Римска Карбонара (БЕЗ Павлака за готвење!)**

Италијанските шефови никогаш не ставаат павлака за готвење во Карбонара – кремастоста доаѓа исклучиво од емулзија на жолчки, пекорино сирење и врела скробна вода од тестенините!

🛒 **Состојки (за 2 лица):**
- **200g** шпагети или ригатони
- **100g** Guanciale (сушени свински образи) или Pancetta (квалитетна сланина)
- **3 жолчки** + **1 цело јајце**
- **50g** свежо рендано Pecorino Romano (или пармезан)
- Обилно свежо мелен црн бибер

👨‍🍳 **Постапка:**
1. Исечкајте го guanciale-то на ленти и пржете го во сува тава на умерен оган додека не стане крцкаво однадвор, а маснотијата се растопи. Тргнете го од оган.
2. Во сад изматете ги жолчките, јајцето, ренданото сирење и црниот бибер додека не добиете густа паста.
3. Сварете ги шпагетите *al dente* во добро посолена вода.
4. Префрлете ги врелите шпагети директно во тавата со маснотијата од месото.
5. **Клучен чекор:** Почекајте 30 секунди тавата да не врие (околу 65°C-70°C за јајцата да не се зготват во кајгана!), истурете ја смесата од жолчки и сирење со 2-3 лажици од врелата вода од тестенините и брзо протресувајте додека не добиете совршен сјаен свилен сос.

💡 **Совет од Шефот:** Послужете веднаш во топли чинии со дополнително Pecorino и крупно кршен црн бибер!`;
    }
  }

  return null;
}

export async function POST(req: NextRequest) {
  try {
    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    const body = await req.json();
    const { question, recipeTitle, currentIngredients, lang = 'en' } = body;

    if (!question || typeof question !== 'string') {
      return NextResponse.json({ success: false, error: 'Question is required' }, { status: 400 });
    }

    const currentLang: 'en' | 'mk' = lang === 'mk' ? 'mk' : 'en';

    // 1. Check if the question matches a known masterclass culinary guide
    const querySpecificAnswer = getQuerySpecificAnswer(question, currentLang);

    // If an API key is available, execute a live call to Gemini
    if (apiKey) {
      const prompt = `
You are ChefBot's Master Executive Chef & AI Culinary Copilot.
The user is asking an authentic culinary question: "${question}"
Context:
- Current dish: "${recipeTitle || 'General Cooking'}"
- Ingredients: "${Array.isArray(currentIngredients) ? currentIngredients.join(', ') : 'Fresh kitchen ingredients'}"
- Target Language: ${currentLang === 'mk' ? 'Macedonian (Македонски)' : 'English'}

Instructions:
1. Act just like ChatGPT / Master Chef: answer the question directly, thoroughly, with warmth, practical wisdom, and culinary expertise.
2. If asking for a recipe (e.g. how to make Malidzano, Steak, Pasta, Air Fryer meals, Soups, Desserts):
   - Provide exact ingredients with metric quantities.
   - Give step-by-step cooking instructions with temperatures, pan heat levels, and exact minutes.
   - Include a pro chef secret tip.
3. If asking for substitutions, conversions (Air Fryer vs Oven), or dietary tweaks:
   - Provide exact replacement ratios and texture adjustments.
4. Output cleanly formatted markdown with bold highlights, bullet points, and emoji headers.
5. Respond ENTIRELY in ${currentLang === 'mk' ? 'Macedonian' : 'English'}.
`;

      const modelCandidates = [
        'gemini-2.5-flash',
        'gemini-flash-latest',
        'gemini-2.5-flash-lite',
        'gemini-2.5-pro',
        'gemini-pro-latest'
      ];

      // Direct Google Generative Language REST API (Fastest and zero latency)
      for (const model of modelCandidates) {
        try {
          const restUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;
          const restRes = await fetch(restUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: AbortSignal.timeout(10000),
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: {
                temperature: 0.7,
                topP: 0.9,
                maxOutputTokens: 4000,
                thinkingConfig: {
                  thinkingBudget: 0
                }
              }
            })
          });

          if (restRes.ok) {
            const data = await restRes.json();
            const candidate = data?.candidates?.[0];
            const candidateText = candidate?.content?.parts?.[0]?.text;
            if (candidateText && candidateText.trim().length > 0) {
              return NextResponse.json({
                success: true,
                answer: candidateText.trim(),
                source: 'gemini-live',
                model: model
              });
            }
          }
        } catch (err: any) {
          console.warn(`Direct REST call for ${model} failed:`, err?.message);
        }
      }

      // SDK Fallback
      try {
        const genAI = new GoogleGenerativeAI(apiKey);
        for (const modelName of modelCandidates) {
          try {
            const model = genAI.getGenerativeModel({
              model: modelName,
              generationConfig: {
                temperature: 0.7,
                topP: 0.9,
                maxOutputTokens: 4000,
              }
            });
            const result = await model.generateContent(prompt);
            const responseText = result.response.text();
            if (responseText && responseText.trim().length > 0) {
              return NextResponse.json({
                success: true,
                answer: responseText.trim(),
                source: 'gemini-sdk',
                model: modelName
              });
            }
          } catch (e: any) {
            console.warn(`SDK model ${modelName} error:`, e?.message);
          }
        }
      } catch (sdkErr: any) {
        console.warn('SDK init error:', sdkErr?.message);
      }
    }

    // 2. If Gemini was unavailable or offline, return query-specific answer
    if (querySpecificAnswer) {
      return NextResponse.json({
        success: true,
        answer: querySpecificAnswer,
        source: 'chef-intelligence'
      });
    }

    // 3. Fallback dynamic culinary advice if generic
    const fallback = currentLang === 'mk'
      ? `👨‍🍳 **Совет од Шефот за "${question}"**:

За најдобар резултат со ова кулинарско прашање:
1. **Баланс на вкусови:** Секогаш следете го златното кулинарско правило: солено, масно, кисело (лимон/оцет) и слатко во правилен сооднос.
2. **Контрола на температура:** Ако динстате или печете, започнете на средно-силен оган за да се запечатат соковите, а потоа намалете на тивко за сочна внатрешност.
3. **Замена на состојки:** Ако заменувате состојка, изберете таква со слично ниво на маснотија и влажност (на пр. грчки јогурт наместо павлака, или маслиново масло наместо путер).`
      : `👨‍🍳 **Chef's Advice for "${question}"**:

To achieve peak culinary results for this technique:
1. **Flavor Triangle:** Always balance salt, fat, and acidity (lemon juice or vinegar) to make flavors sing.
2. **Heat Control:** Sear on high heat first to lock in moisture via the Maillard reaction, then reduce heat to gently finish cooking without dryness.
3. **Smart Substitutions:** Match texture and moisture levels closely (e.g. Greek yogurt for heavy cream, or olive oil for butter).`;

    return NextResponse.json({
      success: true,
      answer: fallback,
      source: 'chef-intelligence'
    });
  } catch (error: any) {
    if (error?.digest?.startsWith?.('NEXT_')) {
      throw error;
    }
    console.error('Copilot API error:', error);
    return NextResponse.json(
      {
        success: true,
        answer: '👨‍🍳 Секогаш гответе со љубов, прилагодувајте ја јачината на огнот според потребата и пробајте го јадењето пред послужување!',
        source: 'fallback'
      },
      { status: 200 }
    );
  }
}
