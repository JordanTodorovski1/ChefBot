import { NextRequest, NextResponse } from 'next/server';

const VISION_MODELS = [
  'gemini-3-flash-preview',
  'gemini-2.5-flash',
  'gemini-3.1-flash-lite',
  'gemini-2.5-flash-lite',
  'gemini-flash-latest',
];

function extractJsonText(data: any): string | null {
  const parts: any[] = data?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts) || parts.length === 0) return null;

  const nonThought = parts
    .filter((p) => !p?.thought && typeof p?.text === 'string')
    .map((p) => p.text)
    .join('')
    .trim();

  const raw =
    nonThought ||
    parts
      .filter((p) => typeof p?.text === 'string')
      .map((p) => p.text)
      .join('')
      .trim();

  if (!raw) return null;
  const fenced = raw.match(/```(?:json)?\s*([\s\S]*?)```/i);
  return fenced ? fenced[1].trim() : raw;
}

export interface ScannedReceiptItem {
  name: string;
  category: 'Produce' | 'Dairy' | 'Meat' | 'Bakery' | 'Pantry' | 'Drinks';
  shelf_life_days: number;
  status: 'fresh' | 'expiring';
  quantity?: string;
}

export async function POST(req: NextRequest) {
  try {
    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    const formData = await req.formData();
    const imageFile = formData.get('image') as File | null;
    const lang = ((formData.get('lang') as string) === 'mk' ? 'mk' : 'en') as 'en' | 'mk';

    if (!imageFile) {
      return NextResponse.json(
        {
          success: false,
          error:
            lang === 'mk'
              ? 'Не е испратена фотографија од фискалната сметка.'
              : 'No receipt photo was provided.',
        },
        { status: 400 }
      );
    }

    if (!apiKey) {
      return NextResponse.json(
        {
          success: false,
          error:
            lang === 'mk'
              ? 'AI клучот (GEMINI_API_KEY) не е конфигуриран на серверот.'
              : 'Server AI key (GEMINI_API_KEY) is not configured.',
        },
        { status: 503 }
      );
    }

    const mimeType = imageFile.type || 'image/jpeg';
    const buffer = Buffer.from(await imageFile.arrayBuffer());
    const imageBase64 = buffer.toString('base64');

    const prompt =
      lang === 'mk'
        ? `Ти си врвен AI систем за читање на фискални сметки од маркети (вклучително македонски/балкански маркети како Кам, Веро, Тинекс, Стокомак, Кипер, Рамстор со кратенки на кирилица или латиница, како и странски маркети).
Внимателно прочитај ја приложената слика од фискална сметка и извлечи ги САМО прехранбените намирници и пијалаци за готвење/фрижидер.
СТРОГО ИГНОРИРАЈ: пластични кеси, детергенти, козметика, хартија, ДДВ/данок, вкупен износ, кусур, картички и броеви на сметка.
Ако на сликата нема читлива сметка или нема прехранбени артикли, врати празна листа "items": [].

За секоја препознаена намирница:
- "name": Чисто, читливо име на македонски јазик (дешифрирај ги кратенките од фискалната, на пр. "МЛЕК.БИТ.3.2%" -> "Свежо млеко", "КРАВ.СИР.ЗДР." -> "Кравјо сирење", "ПИЛ.ФИЛ." -> "Пилешко филе").
- "category": Едно од "Produce" | "Dairy" | "Meat" | "Bakery" | "Pantry" | "Drinks".
- "shelf_life_days": Реална проценка на рок на траење во фрижидер/шпајз во денови (цел број, на пр. месо/риба 2-3, пециво 3, свеж зеленчук/овошје 5-7, млечни 7-14, тестенини/ориз/конзерви 180).
- "status": "expiring" ако shelf_life_days <= 3, инаку "fresh".
- "quantity": Опционална количина/грамажа ако пишува на сметката (пр. "500g", "1L", "2 ком"), инаку празен стринг.

Врати ИСКЛУЧИВО валиден JSON:
{
  "store_name": "Име на маркетот или null",
  "items": [
    {
      "name": "...",
      "category": "Dairy",
      "shelf_life_days": 7,
      "status": "fresh",
      "quantity": "..."
    }
  ]
}`
        : `You are an expert AI grocery receipt OCR & pantry intelligence engine capable of reading international and Balkan supermarket receipts (including abbreviated product lines).
Carefully scan the attached receipt image and extract ONLY edible food/cooking grocery items and drinks.
STRICTLY IGNORE: shopping bags, household cleaners, toiletries, tax/VAT lines, subtotals, totals, payment info, and receipt metadata.
If the image is not a readable receipt or has no food items, return "items": [].

For each detected food item:
- "name": Clean, human-readable grocery name in English (expand receipt abbreviations cleanly).
- "category": One of "Produce" | "Dairy" | "Meat" | "Bakery" | "Pantry" | "Drinks".
- "shelf_life_days": Realistic estimated fridge/pantry shelf life in days (integer, e.g. meat/fish 2-3, bakery 3, fresh produce 5-7, dairy/eggs 7-14, dry goods/canned 180).
- "status": "expiring" if shelf_life_days <= 3, otherwise "fresh".
- "quantity": Optional quantity/weight if printed on receipt (e.g. "500g", "1L", "2 pcs"), else empty string.

Respond STRICTLY with valid JSON:
{
  "store_name": "Supermarket name or null",
  "items": [
    {
      "name": "...",
      "category": "Dairy",
      "shelf_life_days": 7,
      "status": "fresh",
      "quantity": "..."
    }
  ]
}`;

    const validCategories = new Set(['Produce', 'Dairy', 'Meat', 'Bakery', 'Pantry', 'Drinks']);

    for (const model of VISION_MODELS) {
      try {
        const restUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
        const restRes = await fetch(restUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: AbortSignal.timeout(25000),
          body: JSON.stringify({
            contents: [
              {
                role: 'user',
                parts: [
                  { text: prompt },
                  {
                    inlineData: {
                      mimeType,
                      data: imageBase64,
                    },
                  },
                ],
              },
            ],
            generationConfig: {
              temperature: 0.2,
              topP: 0.85,
              maxOutputTokens: 8192,
              responseMimeType: 'application/json',
            },
          }),
        });

        if (!restRes.ok) {
          console.warn(`scan-receipt model ${model} HTTP ${restRes.status}`);
          continue;
        }

        const data = await restRes.json();
        const jsonText = extractJsonText(data);
        if (!jsonText) continue;

        const parsed = JSON.parse(jsonText);
        const rawItems: any[] = Array.isArray(parsed?.items) ? parsed.items : [];

        const items: ScannedReceiptItem[] = rawItems
          .filter((item) => item && typeof item.name === 'string' && item.name.trim().length > 0)
          .map((item) => {
            const days = Math.max(
              1,
              Math.min(365, Math.round(Number(item.shelf_life_days) || 7))
            );
            const category = validCategories.has(item.category) ? item.category : 'Pantry';
            const status: 'fresh' | 'expiring' = days <= 3 ? 'expiring' : 'fresh';
            return {
              name: item.name.trim(),
              category,
              shelf_life_days: days,
              status,
              quantity: typeof item.quantity === 'string' ? item.quantity.trim() : '',
            };
          });

        return NextResponse.json({
          success: true,
          storeName: typeof parsed?.store_name === 'string' ? parsed.store_name.trim() : null,
          items,
          model,
          source: 'gemini-live',
        });
      } catch (err: any) {
        console.warn(`scan-receipt model ${model} error:`, err?.message || err);
      }
    }

    return NextResponse.json(
      {
        success: false,
        error:
          lang === 'mk'
            ? '⚠️ AI сервисот за читање сметки е привремено зафатен. Обидете се повторно за неколку секунди.'
            : '⚠️ The AI receipt scanner is temporarily busy. Please try again in a few seconds.',
      },
      { status: 503 }
    );
  } catch (error: any) {
    if (error?.digest?.startsWith?.('NEXT_')) {
      throw error;
    }
    console.error('API /api/scan-receipt error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to scan receipt image.',
      },
      { status: 500 }
    );
  }
}
