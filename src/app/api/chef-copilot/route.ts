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

    const qTrimmed = question.trim();
    const asksAboutActiveRecipe =
      Boolean(recipeTitle) &&
      /(овој рецепт|ова јадење|овој оброк|со ова|this recipe|this dish|this meal)/i.test(qTrimmed);

    const recipeContextMk = asksAboutActiveRecipe
      ? `\nАктивен отворен рецепт за кој прашува корисникот:\n- Рецепт: "${recipeTitle}"\n- Состојки во рецептот: "${Array.isArray(currentIngredients) && currentIngredients.length > 0 ? currentIngredients.join(', ') : ''}"\n`
      : '';

    const recipeContextEn = asksAboutActiveRecipe
      ? `\nActive recipe the user is referring to:\n- Dish: "${recipeTitle}"\n- Recipe ingredients: "${Array.isArray(currentIngredients) && currentIngredients.length > 0 ? currentIngredients.join(', ') : ''}"\n`
      : '';

    const prompt =
      currentLang === 'mk'
        ? `Ти си врвен шеф-готвач и AI кулинарски асистент (како ChatGPT за готвење и исхрана).
${historyContextMk}${recipeContextMk}
Корисникот прашува: "${qTrimmed}"

Правила за одговорот:
1. СТРОГО БЕЗ ХАЛУЦИНАЦИИ: Одговарај ИСКЛУЧИВО за она што корисникот го прашал! НИКОГАШ не претпоставувај и не спомнувај дека корисникот подготвува некое друго јадење (како тавче гравче или што било друго) и НИКОГАШ не вели „од твоите залихи“ ако корисникот самиот не ги навел тие состојки во прашањето.
2. Одговори ДИРЕКТНО, ТОЧНО и СПЕЦИФИЧНО на прашањето — исто како чист одговор на ChatGPT.
3. Ако прашува со што оди некое јадење, споредба или идеја (пр. „што да ставам со пржени јајца“, „јогурт или кисело млеко“): дај одлични практични предлози, комбинации на вкусови и кратки совети директно за тоа јадење.
4. Ако прашува како се прави јадење/рецепт: дај точни состојки со грамажи, чекор-по-чекор постапка со температура и минути, и краток професионален трик од шефот.
5. Биди јасен, прегледен (користи наслови, точки и задебелен текст со **збор**) и пишувај природно на чист македонски јазик (кирилица).`
        : `You are an Executive Master Chef and AI Culinary Assistant (like ChatGPT for cooking and nutrition).
${historyContextEn}${recipeContextEn}
The user asks: "${qTrimmed}"

Guidelines:
1. STRICT ANTI-HALLUCINATION RULE: Answer ONLY what the user asked! NEVER assume or claim the user is cooking another dish or has specific items in their pantry unless the user explicitly mentioned them in their question.
2. Answer DIRECTLY, ACCURATELY, and SPECIFICALLY to the exact question asked — just like ChatGPT.
3. If asked for pairings, toppings, or comparisons (e.g., what to put with fried eggs, yogurt vs sour milk): give practical, delicious combinations and flavor tips strictly focused on that item.
4. If asked how to cook a dish: provide exact metric ingredients, step-by-step instructions with temperatures and timings, plus one pro chef tip.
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
