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

function clampScore(value: unknown, fallback = 7.5): number {
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  return Math.round(Math.max(0, Math.min(10, num)) * 10) / 10;
}

export interface PlateRatingResult {
  dish_detected: string;
  overall_score: number;
  verdict_title: string;
  subscores: {
    presentation: number;
    doneness_texture: number;
    color_balance: number;
  };
  chef_comment: string;
  strengths: string[];
  pro_tips: string[];
}

export async function POST(req: NextRequest) {
  try {
    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    const formData = await req.formData();
    const imageFile = formData.get('image') as File | null;
    const dishName = ((formData.get('dishName') as string) || '').trim();
    const lang = ((formData.get('lang') as string) === 'mk' ? 'mk' : 'en') as 'en' | 'mk';

    if (!imageFile) {
      return NextResponse.json(
        {
          success: false,
          error:
            lang === 'mk'
              ? 'Ве молиме прикачете или сликајте фотографија од зготвениот оброк.'
              : 'Please take or upload a photo of your cooked dish.',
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

    const dishHintMk = dishName ? `Корисникот напиша дека јадењето е: "${dishName}".` : '';
    const dishHintEn = dishName ? `The user noted this dish is: "${dishName}".` : '';

    const prompt =
      lang === 'mk'
        ? `Ти си харизматичен, стручен и забавен MasterChef судија (жири) кој оценува фотографија од домашно зготвено јадење на чинија.
${dishHintMk}
Твоја задача е ИСКРЕНО и ДЕТАЛНО да ја анализираш сликата од чинијата (презентација, запеченост/текстура, баланс на бои и сосови).
Ако на фотографијата ВООПШТО НЕМА храна или јадење: постави "overall_score": 0, "dish_detected": "Не е препознаено јадење", сите subscores на 0, и во "chef_comment" љубезно и духовито објасни дека не гледаш храна на сликата и замоли да сликаат зготвен оброк.

Инаку, одговори СТРОГО на македонски јазик (кирилица) и врати ИСКЛУЧИВО валиден JSON:
{
  "dish_detected": "Точно име на јадењето што го гледаш на чинијата",
  "overall_score": 8.6,
  "verdict_title": "Кратко впечатливо MasterChef резиме со емоџи (пр. Скоро за Мишелин ѕвезда! 🌟)",
  "subscores": {
    "presentation": 8.5,
    "doneness_texture": 9.0,
    "color_balance": 8.2
  },
  "chef_comment": "2-3 харизматични, забавни и конкретни реченици во стил на MasterChef жири за она што реално се гледа на чинијата.",
  "strengths": [
    "Конкретна позитивна работа што ја забележуваш на чинијата 1",
    "Конкретна позитивна работа 2"
  ],
  "pro_tips": [
    "Конкретен ресторански трик 1 за следниот пат да изгледа уште попрофесионално",
    "Конкретен ресторански трик 2"
  ]
}`
        : `You are a charismatic, sharp, and entertaining MasterChef Judge evaluating a photo of a freshly plated home-cooked meal.
${dishHintEn}
Analyze the dish honestly based strictly on what is visible (plating/presentation, sear/doneness/texture, and color/sauce contrast).
If the photo does NOT contain food or a plated dish at all: set "overall_score": 0, "dish_detected": "No dish detected", all subscores to 0, and write a witty polite "chef_comment" asking them to upload a photo of an actual plated meal.

Otherwise, respond ENTIRELY in English with STRICTLY valid JSON:
{
  "dish_detected": "Specific dish name observed on the plate",
  "overall_score": 8.6,
  "verdict_title": "Short punchy MasterChef verdict with emoji (e.g. Restaurant-Worthy Plating! 🌟)",
  "subscores": {
    "presentation": 8.5,
    "doneness_texture": 9.0,
    "color_balance": 8.2
  },
  "chef_comment": "2-3 witty, encouraging, concrete MasterChef judge sentences describing what you visibly see on the plate.",
  "strengths": [
    "Specific visual strength observed 1",
    "Specific visual strength observed 2"
  ],
  "pro_tips": [
    "Concrete restaurant-grade plating or cooking upgrade 1",
    "Concrete restaurant-grade upgrade 2"
  ]
}`;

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
              temperature: 0.6,
              topP: 0.9,
              maxOutputTokens: 8192,
              responseMimeType: 'application/json',
            },
          }),
        });

        if (!restRes.ok) {
          console.warn(`rate-plate model ${model} HTTP ${restRes.status}`);
          continue;
        }

        const data = await restRes.json();
        const jsonText = extractJsonText(data);
        if (!jsonText) continue;

        const parsed = JSON.parse(jsonText);
        const overall = clampScore(parsed?.overall_score, 7.8);

        const rating: PlateRatingResult = {
          dish_detected:
            typeof parsed?.dish_detected === 'string' && parsed.dish_detected.trim()
              ? parsed.dish_detected.trim()
              : dishName || (lang === 'mk' ? 'Домашно јадење' : 'Homemade Dish'),
          overall_score: overall,
          verdict_title:
            typeof parsed?.verdict_title === 'string' && parsed.verdict_title.trim()
              ? parsed.verdict_title.trim()
              : lang === 'mk'
                ? 'Одлична домашна изведба! 👨‍🍳'
                : 'Great Home Execution! 👨‍🍳',
          subscores: {
            presentation: clampScore(parsed?.subscores?.presentation, overall),
            doneness_texture: clampScore(parsed?.subscores?.doneness_texture, overall),
            color_balance: clampScore(parsed?.subscores?.color_balance, overall),
          },
          chef_comment:
            typeof parsed?.chef_comment === 'string' && parsed.chef_comment.trim()
              ? parsed.chef_comment.trim()
              : lang === 'mk'
                ? 'Убава домашна чинија со апетитна текстура!'
                : 'A comforting homemade plate with great visual appeal!',
          strengths: Array.isArray(parsed?.strengths)
            ? parsed.strengths.filter((s: any) => typeof s === 'string' && s.trim()).slice(0, 4)
            : [],
          pro_tips: Array.isArray(parsed?.pro_tips)
            ? parsed.pro_tips.filter((s: any) => typeof s === 'string' && s.trim()).slice(0, 4)
            : [],
        };

        return NextResponse.json({
          success: true,
          rating,
          model,
          source: 'gemini-live',
        });
      } catch (err: any) {
        console.warn(`rate-plate model ${model} error:`, err?.message || err);
      }
    }

    return NextResponse.json(
      {
        success: false,
        error:
          lang === 'mk'
            ? '⚠️ AI MasterChef жирито е привремено зафатено. Обидете се повторно за неколку секунди.'
            : '⚠️ The AI MasterChef Judge is temporarily busy. Please try again in a few seconds.',
      },
      { status: 503 }
    );
  } catch (error: any) {
    if (error?.digest?.startsWith?.('NEXT_')) {
      throw error;
    }
    console.error('API /api/rate-plate error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to rate plate image.',
      },
      { status: 500 }
    );
  }
}
