import { NextRequest, NextResponse } from 'next/server';

/**
 * Prioritized Gemini / Gemma model cascade verified against the project's ListModels capability.
 * Ordered for best Macedonian & English culinary quality, low latency, and high Free Tier quota resilience.
 */
const COPILOT_MODELS = [
  'gemini-3-flash-preview',
  'gemini-2.5-flash',
  'gemini-3.1-flash-lite',
  'gemini-2.5-flash-lite',
  'gemini-flash-latest',
  'gemini-flash-lite-latest',
  'gemma-4-31b-it',
  'gemma-4-26b-a4b-it',
];

function extractCandidateText(data: any): string | null {
  const parts: any[] = data?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts) || parts.length === 0) return null;

  const nonThought = parts
    .filter((p) => !p?.thought && typeof p?.text === 'string')
    .map((p) => p.text)
    .join('')
    .trim();

  if (nonThought.length > 0) return nonThought;

  const anyText = parts
    .filter((p) => typeof p?.text === 'string')
    .map((p) => p.text)
    .join('')
    .trim();

  return anyText.length > 0 ? anyText : null;
}

export async function POST(req: NextRequest) {
  try {
    const apiKey = (process.env.GEMINI_API_KEY || '').trim();
    const body = await req.json();
    const { question, recipeTitle, currentIngredients, history = [], lang = 'en', diag = false } = body;

    if (!question || typeof question !== 'string' || !question.trim()) {
      return NextResponse.json({ success: false, error: 'Question is required' }, { status: 400 });
    }

    const currentLang: 'en' | 'mk' = lang === 'mk' ? 'mk' : 'en';

    const recentTurns = Array.isArray(history)
      ? history
          .slice(-4)
          .filter((h: any) => h && typeof h.question === 'string' && typeof h.answer === 'string')
          .map(
            (h: any, idx: number) =>
              `Turn ${idx + 1} - User: ${h.question.slice(0, 300)}\nTurn ${idx + 1} - Chef: ${h.answer.slice(0, 600)}`
          )
          .join('\n\n')
      : '';

    const historyContextMk = recentTurns
      ? `\nПретходен тек на овој разговор со корисникот:\n${recentTurns}\n`
      : '';
    const historyContextEn = recentTurns
      ? `\nPrevious turns in this conversation:\n${recentTurns}\n`
      : '';

    const prompt =
      currentLang === 'mk'
        ? `Ти си врвен шеф-готвач и AI кулинарски асистент (како ChatGPT за готвење и исхрана).
${historyContextMk}
Корисникот сега прашува: "${question.trim()}"
Контекст (само ако е релевантно за прашањето, инаку игнорирај го):
- Тековен рецепт на екран: "${recipeTitle || 'Нема'}"
- Состојки во кујна: "${Array.isArray(currentIngredients) && currentIngredients.length > 0 ? currentIngredients.join(', ') : 'Стандардни домашни состојки'}"

Правила за одговорот:
1. Одговори ДИРЕКТНО, ТОЧНО и СПЕЦИФИЧНО на конкретното прашање на корисникот — исто како врвен одговор на ChatGPT! Никогаш не давај општи/генерички совети што не се поврзани со прашањето.
2. Ако прашува споредба или избор (пр. „јогурт или кисело млеко“, „путер или маслиново масло“): објасни ја точно разликата во вкус, густина, киселост, калории/протеини и кое кога е подобро да се користи (за печење, сосови, маринади, појадок итн.).
3. Ако прашува како се прави јадење/рецепт: дај точни состојки со грамажи, чекор-по-чекор постапка со температура и минути, и краток професионален трик од шефот.
4. Ако прашува за замена на состојка, Air Fryer или калории: дај точни соодноси, минути и степени.
5. Биди јасен, прегледен (користи наслови, точки и задебелен текст со **збор**) и пишувај природно на чист македонски јазик (кирилица).`
        : `You are an Executive Master Chef and AI Culinary Assistant (like ChatGPT for cooking and nutrition).
${historyContextEn}
The user now asks: "${question.trim()}"
Optional context (use ONLY if directly relevant to the user's question, otherwise ignore):
- Active dish on screen: "${recipeTitle || 'None'}"
- Kitchen ingredients: "${Array.isArray(currentIngredients) && currentIngredients.length > 0 ? currentIngredients.join(', ') : 'Standard pantry items'}"

Guidelines:
1. Answer DIRECTLY, ACCURATELY, and SPECIFICALLY to the exact question asked — never give generic filler advice.
2. If comparing ingredients (e.g., yogurt vs sour milk/kefir, butter vs oil): explain texture, acidity, nutrition/protein, heat stability, and when to choose each.
3. If asked how to cook a dish: provide exact metric ingredients, step-by-step instructions with temperatures and timings, plus one pro chef tip.
4. If asked about substitutions or Air Fryer/oven conversions: give exact ratios, temperatures, and minutes.
5. Format cleanly with short headings, bullet points, and **bold** key terms in English.`;

    const attempts: Array<{ model: string; status?: number; reason?: string }> = [];

    if (apiKey) {
      for (const model of COPILOT_MODELS) {
        try {
          const restUrl = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`;
          const restRes = await fetch(restUrl, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            signal: AbortSignal.timeout(18000),
            body: JSON.stringify({
              contents: [{ role: 'user', parts: [{ text: prompt }] }],
              generationConfig: {
                temperature: 0.65,
                topP: 0.9,
                maxOutputTokens: 8192,
              },
            }),
          });

          if (restRes.ok) {
            const data = await restRes.json();
            const candidateText = extractCandidateText(data);
            if (candidateText) {
              return NextResponse.json({
                success: true,
                answer: candidateText,
                source: 'gemini-live',
                model,
                ...(diag ? { attempts } : {}),
              });
            }
            const finishReason = data?.candidates?.[0]?.finishReason || 'EMPTY_TEXT';
            attempts.push({ model, status: 200, reason: `empty:${finishReason}` });
          } else {
            let errReason = restRes.statusText;
            try {
              const errJson = await restRes.json();
              errReason = errJson?.error?.message || errJson?.error?.status || errReason;
            } catch {
              // ignore parse error
            }
            attempts.push({ model, status: restRes.status, reason: String(errReason).slice(0, 180) });
            console.warn(`Copilot model ${model} HTTP ${restRes.status}:`, errReason);
          }
        } catch (err: any) {
          attempts.push({ model, reason: String(err?.message || err).slice(0, 180) });
          console.warn(`Copilot model ${model} exception:`, err?.message);
        }
      }
    } else {
      attempts.push({ model: 'none', reason: 'MISSING_GEMINI_API_KEY' });
    }

    // Honest error message if all AI models are temporarily exhausted/unreachable (no fake generic advice!)
    const quotaMessage =
      currentLang === 'mk'
        ? '⚠️ Во моментов AI серверот за прашања во живо е преоптоварен или дневниот лимит на бесплатниот API клуч е привремено достигнат. Обидете се повторно за неколку секунди!'
        : '⚠️ The live AI chef service is temporarily rate-limited or busy right now. Please try your question again in a few seconds!';

    return NextResponse.json(
      {
        success: true,
        answer: quotaMessage,
        source: 'rate-limited',
        ...(diag ? { attempts } : {}),
      },
      { status: 200 }
    );
  } catch (error: any) {
    if (error?.digest?.startsWith?.('NEXT_')) {
      throw error;
    }
    console.error('Copilot API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to process question',
      },
      { status: 500 }
    );
  }
}
