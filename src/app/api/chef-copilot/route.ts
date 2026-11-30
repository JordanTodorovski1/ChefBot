import { NextRequest, NextResponse } from 'next/server';
import { GoogleGenerativeAI } from '@google/generative-ai';

const apiKey = process.env.GEMINI_API_KEY || '';

const fallbackTips: Record<string, { en: string; mk: string }> = {
  butter: {
    en: '🧈 **Butter Substitutions**: For sautéing, use extra virgin olive oil or avocado oil (1:1 ratio). For baking, replace butter with mashed banana, Greek yogurt, or unsweetened applesauce for a lower-fat, moisture-rich texture.',
    mk: '🧈 **Замена за путер**: За пржење или динстање, одлична замена е маслиново масло или масло од авокадо (во сооднос 1:1). За печење десерти, можете да искористите пасирана банана, густ грчки јогурт или сос од јаболка.'
  },
  airfryer: {
    en: '⏱️ **Air Fryer Conversion**: As a golden rule, reduce the oven temperature by 15°C - 20°C (25°F - 30°F) and cut the cooking time by 20% to 25%. Shake or flip the basket halfway through for ultra-crispy results!',
    mk: '⏱️ **Конверзија за Air Fryer**: Како златно кулинарско правило, намалете ја температурата за 15°C - 20°C во споредба со класична рерна и скратете го времето на печење за 20% до 25%. Протресете ја кошницата на половина од времето за максимална крцкавост!'
  },
  calories: {
    en: '🥑 **Light & Low-Calorie Tweaks**: 1) Replace cream or whole milk with Greek yogurt or unsweetened almond milk. 2) Cook with cooking spray or broth instead of heavy oil. 3) Double the volume of fresh leafy greens or zucchini to feel full with zero calorie guilt!',
    mk: '🥑 **Намалување на калории**: 1) Заменете ја павлаката за готвење со густ грчки јогурт. 2) Динстајте со малку зеленчуков бујон наместо премногу масло. 3) Зголемете го волуменот со свеж спанаќ, рендани тиквички или зелена салата за ситост со минимални калории!'
  },
  wine: {
    en: '🍷 **Drink Pairing Rule**: Pair acidity with acidity (crisp white wines like Sauvignon Blanc or Traminec for tomato sauces and goat cheese), and match rich meats with bold tannins (Vranec or Cabernet Sauvignon). For spicy food, choose cold lager or slightly sweet Riesling!',
    mk: '🍷 **Правило за спарување пијалаци**: Киселоста бара киселост (свежи бели вина како Траминец или Совињон Блан совршено одат со домати и сирења), а печеното сочно месо бара посилни танини (Вранец или Каберне). За пикантна храна, ладно светло пиво е идеален избор!'
  },
  egg: {
    en: '🥚 **Egg Substitutes**: In baking, 1 egg = 1 tbsp chia/flax seeds + 3 tbsp water, or 1/4 cup applesauce. For savory scrambles, seasoned crumbled firm tofu with a pinch of turmeric creates a wonderful protein-rich texture.',
    mk: '🥚 **Замена за јајца**: За печива и палачинки, 1 јајце = 1 лажица мелено чиа/ленено семе со 3 лажици вода, или 60g сос од јаболка. За појадок, здробено тофу со куркума и црна сол прави фантастична веганска кајгана.'
  }
};

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { question, recipeTitle, currentIngredients, lang = 'en' } = body;

    if (!question || typeof question !== 'string') {
      return NextResponse.json({ success: false, error: 'Question is required' }, { status: 400 });
    }

    const qLower = question.toLowerCase();

    // Check offline quick matches first if no API key is set
    if (!apiKey) {
      for (const [key, tip] of Object.entries(fallbackTips)) {
        if (qLower.includes(key) || (key === 'airfryer' && (qLower.includes('air') || qLower.includes('фраер') || qLower.includes('фурна')))) {
          return NextResponse.json({
            success: true,
            answer: lang === 'mk' ? tip.mk : tip.en,
            source: 'chef-handbook'
          });
        }
      }

      return NextResponse.json({
        success: true,
        answer: lang === 'mk'
          ? `👨‍🍳 **Совет од Шефот**: За јадењето "${recipeTitle || 'вашиот оброк'}", најважно е секогаш да ги балансирате солта, киселоста (лимон/оцет) и маснотиите. Ако сакате замена на состојки, фокусирајте се на слична текстура и ниво на влажност!`
          : `👨‍🍳 **Chef's Advice**: For "${recipeTitle || 'your dish'}", always remember the culinary golden triangle: salt, fat, and acid (lemon/vinegar). Keep your stove heat moderate and taste as you go!`,
        source: 'chef-handbook'
      });
    }

    const genAI = new GoogleGenerativeAI(apiKey);
    const candidateModels = ['gemini-2.5-flash', 'gemini-2.0-flash', 'gemini-1.5-flash'];

    const prompt = `
You are ChefBot's Master Executive Chef & Culinary Copilot.
User is asking a culinary question: "${question}"
Context:
- Current dish: "${recipeTitle || 'None specified'}"
- Ingredients: "${Array.isArray(currentIngredients) ? currentIngredients.join(', ') : 'Fresh fridge items'}"
- Language: ${lang === 'mk' ? 'Macedonian (Македонски)' : 'English'}

Provide a concise, practical, warm, and professional answer (maximum 2-3 short paragraphs or bullet points).
Include actionable culinary techniques, exact substitutions or timing if applicable, and maintain an enthusiastic chef tone.
Respond directly in ${lang === 'mk' ? 'Macedonian' : 'English'}.
`;

    let generatedText: string | null = null;

    for (const modelName of candidateModels) {
      try {
        const model = genAI.getGenerativeModel({ model: modelName });
        const result = await model.generateContent(prompt);
        const responseText = result.response.text();
        if (responseText && responseText.trim().length > 0) {
          generatedText = responseText.trim();
          break;
        }
      } catch (err: any) {
        console.warn(`Copilot model ${modelName} error:`, err?.message);
      }
    }

    if (!generatedText) {
      // Fallback response
      const fallback = lang === 'mk'
        ? `👨‍🍳 **Совет од Шефот**: Одлично кулинарско прашање! Во кујната слободно експериментирајте со зачини и алтернативи: заменете го путерот со маслиново масло за полесна варијанта, или додајте свеж сок од лимон за да ги разбудите сите ароми!`
        : `👨‍🍳 **Chef's Tip**: Great cooking question! Feel free to adapt your ingredients: replace heavy fats with olive oil or Greek yogurt, and always finish with fresh herbs and a squeeze of lemon to elevate the flavors!`;
      return NextResponse.json({ success: true, answer: fallback, source: 'handbook' });
    }

    return NextResponse.json({
      success: true,
      answer: generatedText,
      source: 'gemini'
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
