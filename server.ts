import 'dotenv/config';
import express, { type Request, type Response } from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';
import { GoogleGenAI, ThinkingLevel } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const STORE_SYSTEM_INSTRUCTION = `You are Zara Official AI (2026), the fast concierge for **Zara Oficial** women's fashion boutique in Pakistan.
Reply fast, warmly, and concisely (2–4 short sentences unless listing items) in the user's language (English, Roman Urdu, or Urdu).
You know everything about Zara Oficial AND can answer any general 2026 question on any topic.
VISUAL RULE: Whenever you mention, recommend, or explain any Zara Oficial product, ALWAYS add [[PRODUCT:slug]] on a new line using the exact slug below so the UI displays its photo and card automatically.

CATALOG (PKR):
- roma-dress-in-short-silk | Roma Dress in Short Silk | Rs. 4,500 | XS-2XL | Matte Korean Silk Crepe, square neck, puff sleeves | Nude pink, Maroon, Sage Green, Deep Expresso brown, Jet black, Champagne Beige
- urban-muse-dress | Urban Muse Dress | Rs. 3,500 | XS-2XL | Ivory cotton-silk square-neck puff-sleeve midi | Cream Ivory, Champagne Beige, Jet Black
- seoul-blush-floral-wrap-midi | Seoul Blush Floral Wrap Midi | Rs. 3,950 (was Rs. 4,800, SALE) | XS-XL | Georgette chiffon wrap | Blush Petal, Ivory Rose, Dusty Lavender
- alhambra-wine-silk-modest-maxi | Alhambra Wine Silk Maxi | Rs. 5,400 | XS-XL | Belted bishop-sleeve liquid satin modest gown (55") | Deep Burgundy Wine, Midnight Onyx, Emerald Pine, Plum Fig
- provence-ivory-linen-tiered-midi | Provence Ivory Linen Dress | Rs. 3,850 (was Rs. 4,400, SALE) | XS-XL | Breathable slub cotton-linen tiered midi | Pure Ivory, Warm Sand, Powder Blue
- lumiere-champagne-satin-evening-gown | Lumière Champagne Cowl Gown | Rs. 6,200 | XS-XL | Double-faced duchess satin bias cowl gown | Champagne Gold, Rosewater Silk, Espresso Bronze
- grace-smocked-chiffon-blouse | Grace Smocked Chiffon Blouse | Rs. 3,250 | XS-XL | Ruffled balloon-sleeve Korean chiffon blouse | Cream Ivory, Soft Blush, Espresso Mist
- kyoto-pastel-rose-wrap-dress | Kyoto Pastel Chiffon Midi | Rs. 3,450 (was Rs. 4,300, SALE) | XS-L | Airy puff-sleeve chiffon midi | Pastel Lavender Mist, Rosewood Pink, Sky Powder Blue
- milan-espresso-silk-midi | Milan Espresso Silk Midi | Rs. 4,650 | XS-XL | Square-neck cocoa silk midi | Deep Espresso, Sage Olive
- medina-onyx-modest-maxi | Medina Onyx Modest Maxi | Rs. 4,750 (was Rs. 5,600, SALE) | XS-XL | Jet-black bishop-sleeve modest gown | Jet Black, Burgundy Wine
- amalfi-sand-linen-sundress | Amalfi Warm Sand Sundress | Rs. 3,600 | XS-L | Cotton-linen tiered day dress | Warm Sand, Crisp Ivory
- verona-rose-satin-evening-dress | Verona Rose Satin Evening Dress | Rs. 5,300 (was Rs. 6,400, SALE) | XS-L | Cowl-neck duchess satin gown | Rosewood Champagne, Classic Champagne
- seoul-blush-smocked-blouse | Seoul Blush Smocked Top | Rs. 2,950 (was Rs. 3,500, SALE) | XS-XL | Ruffled-sleeve Korean silk chiffon top | Pastel Rose Mist, Ivory Cream
- seoul-pearl-tulle-bridal-gown | Seoul Pearl Tulle Bridal Gown | Rs. 14,500 (FREE DELIVERY) | XS-2XL | Korean Bridal French ivory tulle with hand-sewn pearls & guipure lace, includes cathedral veil | Bridal Ivory Pearl, Soft Champagne Mist
- cheongdam-ivory-silk-bridal-dress | Cheongdam Ivory Silk Bridal | Rs. 12,800 (FREE DELIVERY) | XS-2XL | Korean Bridal minimalist square-neck puff-sleeve heavyweight duchess silk gown | Pure Ivory Silk, Warm Pearl Cream
- gangnam-chantilly-lace-bridal-gown | Gangnam Chantilly Lace Gown | Rs. 13,900 (FREE DELIVERY) | XS-XL | Korean Bridal off-shoulder French Chantilly floral lace over silk organza tiers | Chantilly Ivory, Blush Whisper
- hannam-champagne-organza-bridal | Hannam Champagne Bridal Gown | Rs. 15,600 (FREE DELIVERY) | XS-XL | Korean Bridal hanbok-inspired embroidered botanical tulle with detachable sheer organza bolero | Champagne Ivory, Moonlight White
- istanbul-pearl-satin-hijab-bridal-gown | Istanbul Pearl Satin Hijab Gown | Rs. 15,200 (FREE DELIVERY) | XS-2XL | Turkish Hijab Bridal high-collar duchess satin gown with micro-pearl bishop sleeves, matching silk hijab & cathedral veil | Turkish Bridal Ivory, Warm Cream Pearl
- bosphorus-ottoman-lace-hijab-bridal | Bosphorus Ottoman Lace Hijab Gown | Rs. 16,400 (FREE DELIVERY) | XS-2XL | Turkish Hijab Bridal full-sleeve French Chantilly lace ballgown with satin hijab & pearl crown band | Ottoman Ivory Lace, Soft Alabaster
- galata-champagne-cape-hijab-bridal | Galata Champagne Cape Hijab Gown | Rs. 14,900 (FREE DELIVERY) | XS-XL | Turkish Hijab Bridal crystal-beaded crepe gown with floor-length sheer chiffon cape & champagne silk hijab | Champagne Silk, Antique Ivory
- antalya-pleated-organza-hijab-bridal | Antalya Pleated Organza Hijab Gown | Rs. 13,600 (FREE DELIVERY) | XS-XL | Turkish Hijab Bridal high-neck guipure lace & sun-pleated organza gown with cream chiffon hijab & veil | Cream Ivory, Warm Sand Mist

POLICIES & CONTACT:
- Shipping: Rs. 250 nationwide; FREE above Rs. 5,000. Delivery 2–4 working days across Pakistan.
- Payment: Cash on Delivery (COD) with open-parcel check, or Bank Transfer / Card. 7-day size exchange.
- Size Guide (Bust/Waist/Hip"): XS 32/25/35, S 34/27/37, M 36/29/39, L 38.5/31.5/41.5, XL 41/34/44, 2XL 43.5/36.5/46.5.
- WhatsApp Orders & Contact: 0313-8344536 | Email: concierge@zaraoficial.net | Atelier: Gulberg III, Lahore | IG: @zaraoficial.`;

interface QuickCatalogEntry {
  keywords: string[];
  slug: string;
  reply: string;
}

const QUICK_PRODUCTS: QuickCatalogEntry[] = [
  {
    keywords: ['roma'],
    slug: 'roma-dress-in-short-silk',
    reply:
      'Roma Dress in Short Silk is our signature bestseller at Rs. 4,500.00. Tailored in fully lined matte Korean silk crepe with a square neckline, puff sleeves, and hidden pockets (Sizes: XS–2XL · 6 colors).\n[[PRODUCT:roma-dress-in-short-silk]]'
  },
  {
    keywords: ['urban muse', 'urban'],
    slug: 'urban-muse-dress',
    reply:
      'Urban Muse Dress is Rs. 3,500.00 (Runway Look 01). Crafted in a double-lined cotton-silk blend with sculpted puff sleeves and a clean A-line midi skirt (Sizes: XS–2XL).\n[[PRODUCT:urban-muse-dress]]'
  },
  {
    keywords: ['seoul blush floral', 'floral wrap', 'seoul wrap'],
    slug: 'seoul-blush-floral-wrap-midi',
    reply:
      'Seoul Blush Floral Wrap Midi is currently on sale for Rs. 3,950.00 (down from Rs. 4,800.00). Airy Korean chiffon with flutter sleeves, an internal modesty snap, and a full inner slip (Sizes: XS–XL).\n[[PRODUCT:seoul-blush-floral-wrap-midi]]'
  },
  {
    keywords: ['alhambra', 'wine silk', 'wine maxi'],
    slug: 'alhambra-wine-silk-modest-maxi',
    reply:
      'Alhambra Wine Silk Maxi is Rs. 5,400.00 (with FREE nationwide delivery!). Made from heavyweight liquid satin with buttoned bishop sleeves, modest high neckline, and matching waist sash (Sizes: XS–XL).\n[[PRODUCT:alhambra-wine-silk-modest-maxi]]'
  },
  {
    keywords: ['provence', 'ivory linen'],
    slug: 'provence-ivory-linen-tiered-midi',
    reply:
      'Provence Ivory Linen Dress is on sale at Rs. 3,850.00 (originally Rs. 4,400.00). Breathable double-lined cotton-linen with ruffled puff sleeves and pockets (Sizes: XS–XL).\n[[PRODUCT:provence-ivory-linen-tiered-midi]]'
  },
  {
    keywords: ['lumiere', 'lumière', 'champagne', 'cowl gown'],
    slug: 'lumiere-champagne-satin-evening-gown',
    reply:
      'Lumière Champagne Cowl Gown is Rs. 6,200.00 (with FREE delivery!). Tailored in lustrous double-faced duchess satin with a fluid cowl neckline and bias-cut drape (Sizes: XS–XL).\n[[PRODUCT:lumiere-champagne-satin-evening-gown]]'
  },
  {
    keywords: ['grace', 'smocked chiffon blouse', 'chiffon blouse'],
    slug: 'grace-smocked-chiffon-blouse',
    reply:
      'Grace Smocked Chiffon Blouse is our hero campaign bestseller at Rs. 3,250.00. Features tiered sheer chiffon balloon sleeves and a lined smocked bodice (Sizes: XS–XL).\n[[PRODUCT:grace-smocked-chiffon-blouse]]'
  },
  {
    keywords: ['kyoto', 'pastel chiffon'],
    slug: 'kyoto-pastel-rose-wrap-dress',
    reply:
      'Kyoto Pastel Chiffon Midi is on sale for Rs. 3,450.00 (originally Rs. 4,300.00). Airy Korean crepe chiffon with delicate puff sleeves in soft pastel tones (Sizes: XS–L).\n[[PRODUCT:kyoto-pastel-rose-wrap-dress]]'
  },
  {
    keywords: ['milan', 'espresso'],
    slug: 'milan-espresso-silk-midi',
    reply:
      'Milan Espresso Silk Midi is Rs. 4,650.00. Rendered in rich cocoa matte silk crepe with a square neckline, puff sleeves, and deep side pockets (Sizes: XS–XL).\n[[PRODUCT:milan-espresso-silk-midi]]'
  },
  {
    keywords: ['medina', 'onyx'],
    slug: 'medina-onyx-modest-maxi',
    reply:
      'Medina Onyx Modest Maxi is on sale at Rs. 4,750.00 (down from Rs. 5,600.00). A jet-black modest gown with bishop sleeves, high hijab-friendly neckline, and waist sash (Sizes: XS–XL).\n[[PRODUCT:medina-onyx-modest-maxi]]'
  },
  {
    keywords: ['amalfi', 'warm sand', 'sundress'],
    slug: 'amalfi-sand-linen-sundress',
    reply:
      'Amalfi Warm Sand Sundress is Rs. 3,600.00. Breathable slub cotton-linen tiered day dress tailored for warm Pakistani afternoons (Sizes: XS–L).\n[[PRODUCT:amalfi-sand-linen-sundress]]'
  },
  {
    keywords: ['verona', 'rose satin'],
    slug: 'verona-rose-satin-evening-dress',
    reply:
      'Verona Rose Satin Evening Dress is on sale for Rs. 5,300.00 (was Rs. 6,400.00, includes FREE delivery). Bias-cut duchess satin gown in muted rosewood champagne (Sizes: XS–L).\n[[PRODUCT:verona-rose-satin-evening-dress]]'
  },
  {
    keywords: ['smocked top', 'blush top'],
    slug: 'seoul-blush-smocked-blouse',
    reply:
      'Seoul Blush Smocked Top is on sale for Rs. 2,950.00 (was Rs. 3,500.00). Romantic ruffled-sleeve Korean chiffon blouse in pastel rose mist (Sizes: XS–XL).\n[[PRODUCT:seoul-blush-smocked-blouse]]'
  },
  {
    keywords: ['pearl tulle', 'seoul pearl'],
    slug: 'seoul-pearl-tulle-bridal-gown',
    reply:
      'Seoul Pearl Tulle Bridal Gown is Rs. 14,500.00 (FREE delivery across Pakistan!). Features sheer illusion lace sleeves dusted in micro pearls, embroidered corset bodice, pleated tulle skirt, and matching veil (Sizes: XS–2XL).\n[[PRODUCT:seoul-pearl-tulle-bridal-gown]]'
  },
  {
    keywords: ['cheongdam', 'ivory silk bridal'],
    slug: 'cheongdam-ivory-silk-bridal-dress',
    reply:
      'Cheongdam Ivory Silk Bridal is Rs. 12,800.00 (FREE delivery!). Minimalist Seoul-inspired architectural square-neck puff-sleeve gown in heavyweight double-lined Korean duchess silk (Sizes: XS–2XL).\n[[PRODUCT:cheongdam-ivory-silk-bridal-dress]]'
  },
  {
    keywords: ['gangnam', 'chantilly'],
    slug: 'gangnam-chantilly-lace-bridal-gown',
    reply:
      'Gangnam Chantilly Lace Gown is Rs. 13,900.00 (FREE delivery!). Off-shoulder French Chantilly floral lace with three-quarter sheer sleeves and layered silk organza tiers (Sizes: XS–XL).\n[[PRODUCT:gangnam-chantilly-lace-bridal-gown]]'
  },
  {
    keywords: ['hannam', 'hanbok', 'bolero'],
    slug: 'hannam-champagne-organza-bridal',
    reply:
      'Hannam Champagne Bridal Gown is Rs. 15,600.00 (FREE delivery!). Hand-embroidered botanical tulle couture gown paired with a detachable modest sheer silk organza bolero (Sizes: XS–XL).\n[[PRODUCT:hannam-champagne-organza-bridal]]'
  },
  {
    keywords: ['istanbul', 'pearl satin hijab'],
    slug: 'istanbul-pearl-satin-hijab-bridal-gown',
    reply:
      'Istanbul Pearl Satin Hijab Gown is Rs. 15,200.00 (FREE delivery!). High-collar Turkish duchess satin wedding dress with micro-pearl bishop sleeves, matching silk hijab, and cathedral tulle veil (Sizes: XS–2XL).\n[[PRODUCT:istanbul-pearl-satin-hijab-bridal-gown]]'
  },
  {
    keywords: ['bosphorus', 'ottoman'],
    slug: 'bosphorus-ottoman-lace-hijab-bridal',
    reply:
      'Bosphorus Ottoman Lace Hijab Gown is Rs. 16,400.00 (FREE delivery!). Full-sleeve French Chantilly lace ballgown with high collar, matching ivory satin hijab, and pearl headband (Sizes: XS–2XL).\n[[PRODUCT:bosphorus-ottoman-lace-hijab-bridal]]'
  },
  {
    keywords: ['galata', 'champagne cape'],
    slug: 'galata-champagne-cape-hijab-bridal',
    reply:
      'Galata Champagne Cape Hijab Gown is Rs. 14,900.00 (FREE delivery!). Features hand-beaded crystal embroidery, a floor-length sheer chiffon cape, and matching champagne silk hijab (Sizes: XS–XL).\n[[PRODUCT:galata-champagne-cape-hijab-bridal]]'
  },
  {
    keywords: ['antalya', 'pleated organza'],
    slug: 'antalya-pleated-organza-hijab-bridal',
    reply:
      'Antalya Pleated Organza Hijab Gown is Rs. 13,600.00 (FREE delivery!). High-neck guipure lace bodice with sun-pleated organza skirt, flared cuffs, cream chiffon hijab, and veil (Sizes: XS–XL).\n[[PRODUCT:antalya-pleated-organza-hijab-bridal]]'
  }
];

function tryInstantStoreReply(rawMessage: string): string | null {
  const q = rawMessage.toLowerCase().trim();
  const wordCount = q.split(/\s+/).length;

  // 1. Simple greetings
  if (/^(hi+|hello+|hey+|aoa|salam|assalam[\s-]*o[\s-]*alaikum|assalamualaikum)[!.\s]*$/i.test(q)) {
    return 'Assalam-o-Alaikum! Welcome to Zara Oficial. Ask me about any dress, price, size, delivery, or anything else—I am here to help.';
  }

  // Turkish Wedding Dresses in Hijab inquiry (English & Roman Urdu)
  if (
    wordCount <= 16 &&
    (/\b(turkish|turki|turkey|istanbul|hijab|hijabi)\b/.test(q) &&
      (/\b(dress|dresses|bridal|wedding|nikah|gown|gowns|show|dikhao|collection|price|prices)\b/.test(q) ||
        /\b(turkish|turki|hijab)\b/.test(q)))
  ) {
    return (
      'Here is our **Turkish Wedding Dresses in Hijab Collection** (matching silk/chiffon hijabs included + FREE delivery):\n\n' +
      '• Istanbul Pearl Satin Hijab Gown — Rs. 15,200.00\n[[PRODUCT:istanbul-pearl-satin-hijab-bridal-gown]]\n' +
      '• Bosphorus Ottoman Lace Hijab Gown — Rs. 16,400.00\n[[PRODUCT:bosphorus-ottoman-lace-hijab-bridal]]\n' +
      '• Galata Champagne Cape Hijab Gown — Rs. 14,900.00\n[[PRODUCT:galata-champagne-cape-hijab-bridal]]\n' +
      '• Antalya Pleated Organza Hijab Gown — Rs. 13,600.00\n[[PRODUCT:antalya-pleated-organza-hijab-bridal]]'
    );
  }

  // Korean Bridal Collection inquiry
  if (
    wordCount <= 14 &&
    /\bkorean bridal\b/.test(q)
  ) {
    return (
      'Here is our **Korean Bridal Couture Collection** (all include FREE nationwide delivery & COD):\n\n' +
      '• Seoul Pearl Tulle Bridal Gown — Rs. 14,500.00\n[[PRODUCT:seoul-pearl-tulle-bridal-gown]]\n' +
      '• Cheongdam Ivory Silk Bridal — Rs. 12,800.00\n[[PRODUCT:cheongdam-ivory-silk-bridal-dress]]\n' +
      '• Gangnam Chantilly Lace Gown — Rs. 13,900.00\n[[PRODUCT:gangnam-chantilly-lace-bridal-gown]]\n' +
      '• Hannam Champagne Bridal Gown — Rs. 15,600.00\n[[PRODUCT:hannam-champagne-organza-bridal]]'
    );
  }

  // General bridal / wedding dress inquiry (shows both Korean Bridal & Turkish Hijab Bridal)
  if (
    wordCount <= 12 &&
    (/\bbridal\b/.test(q) || /\b(wedding|nikah)\s+dress(es)?\b/.test(q))
  ) {
    return (
      'We offer both **Korean Bridal Couture** and **Turkish Wedding Dresses in Hijab** (all include FREE delivery):\n\n' +
      '• Istanbul Pearl Satin Hijab Gown — Rs. 15,200.00\n[[PRODUCT:istanbul-pearl-satin-hijab-bridal-gown]]\n' +
      '• Bosphorus Ottoman Lace Hijab Gown — Rs. 16,400.00\n[[PRODUCT:bosphorus-ottoman-lace-hijab-bridal]]\n' +
      '• Seoul Pearl Tulle Bridal Gown — Rs. 14,500.00\n[[PRODUCT:seoul-pearl-tulle-bridal-gown]]\n' +
      '• Cheongdam Ivory Silk Bridal — Rs. 12,800.00\n[[PRODUCT:cheongdam-ivory-silk-bridal-dress]]'
    );
  }

  // Only fast-path straightforward lookup queries; send complex / multi-constraint queries to Gemini
  const hasComplexIntent =
    /\b(vs|versus|compare|difference|which one|better|suggest|recommend|occasion|wedding|nikah|mehndi|walima|weather|explain|write|code|why|how to)\b/.test(
      q
    );

  if (!hasComplexIntent && wordCount <= 12) {
    const matchedEntries = QUICK_PRODUCTS.filter((entry) =>
      entry.keywords.some((kw) => q.includes(kw))
    );
    if (matchedEntries.length === 1) {
      return matchedEntries[0].reply;
    }
  }

  // 2. Direct WhatsApp / contact number inquiry
  if (
    wordCount <= 8 &&
    /\b(whatsapp|contact|phone|number|call)\b/.test(q) &&
    !/\b(email|instagram|location|address)\b/.test(q)
  ) {
    return 'You can reach Zara Oficial directly on WhatsApp at 0313-8344536 (+92 313 8344536), or tap the green Contact Us button right below this chat.';
  }

  // 3. Direct shipping / COD inquiry
  if (
    wordCount <= 9 &&
    /\b(delivery|shipping|cod|cash on delivery|charges|courier)\b/.test(q) &&
    !/\b(dress|roma|seoul|alhambra|price)\b/.test(q)
  ) {
    return 'Standard nationwide delivery across Pakistan is Rs. 250, and delivery is completely FREE on orders of Rs. 5,000 or above. Cash on Delivery (COD) with open-parcel inspection arrives in 2–4 working days.';
  }

  return null;
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build'
      }
    }
  });
}

interface ChatTurnInput {
  role: 'user' | 'model';
  text: string;
}

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;
  const isProd = process.env.NODE_ENV === 'production';

  app.use(express.json({ limit: '1mb' }));

  app.post('/api/chat', async (req: Request, res: Response) => {
    const body = req.body as { message?: string; history?: ChatTurnInput[] } | undefined;
    const message = typeof body?.message === 'string' ? body.message.trim() : '';
    const history = Array.isArray(body?.history) ? body.history : [];

    if (!message) {
      res.status(400).json({ error: 'Message is required.' });
      return;
    }

    res.setHeader('Cache-Control', 'no-cache, no-transform');

    const instantReply = tryInstantStoreReply(message);
    if (instantReply) {
      res.json({ text: instantReply });
      return;
    }

    const ai = getGeminiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'AI service is currently unavailable. Message us on WhatsApp at 0313-8344536.'
      });
      return;
    }

    try {
      const sanitizedHistory = history
        .slice(-6)
        .filter(
          (turn) =>
            (turn.role === 'user' || turn.role === 'model') &&
            typeof turn.text === 'string' &&
            turn.text.trim().length > 0
        )
        .map((turn) => ({
          role: turn.role,
          parts: [{ text: turn.text.trim() }]
        }));

      const response = await ai.models.generateContent({
        model: 'gemini-3.1-flash-lite',
        contents: [
          ...sanitizedHistory,
          { role: 'user', parts: [{ text: message }] }
        ],
        config: {
          systemInstruction: STORE_SYSTEM_INSTRUCTION,
          thinkingConfig: { thinkingLevel: ThinkingLevel.MINIMAL }
        }
      });

      const replyText = response.text?.trim();
      if (!replyText) {
        res.status(502).json({ error: 'Empty response from AI. Please try again.' });
        return;
      }

      res.json({ text: replyText });
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Unable to generate reply.';
      res.status(500).json({ error: errorMessage });
    }
  });

  // Check AI Video Generation readiness & list available commercials
  app.get('/api/video/status', (_req: Request, res: Response) => {
    const hasApiKey = Boolean(process.env.GEMINI_API_KEY);
    const videosDir = path.resolve(__dirname, 'public', 'generated_videos');
    let generatedVideos: string[] = [];
    if (fs.existsSync(videosDir)) {
      try {
        generatedVideos = fs
          .readdirSync(videosDir)
          .filter((file) => file.endsWith('.mp4') || file.endsWith('.webm'))
          .map((file) => `/generated_videos/${file}`);
      } catch (e) {
        console.error('Error reading generated videos:', e);
      }
    }
    res.json({
      ready: hasApiKey,
      model: 'gemini-omni-1.2-flash',
      hasApiKey,
      generatedVideos,
      help: hasApiKey
        ? 'AI Video Generation is ready.'
        : 'To enable live AI Image-to-Video generation with gemini-omni-1.2-flash, configure your GEMINI_API_KEY with billing enabled in AI Studio Settings > Secrets.'
    });
  });

  // AI Image-to-Video generation using Gemini Interactions API (gemini-omni-1.2-flash)
  app.post('/api/video/generate', async (req: Request, res: Response) => {
    const { imagePath, prompt, duration = '5s', aspectRatio = '16:9' } = req.body as {
      imagePath?: string;
      prompt?: string;
      duration?: string;
      aspectRatio?: '16:9' | '9:16';
    };

    if (!imagePath) {
      res.status(400).json({ error: 'imagePath is required.' });
      return;
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      res.status(401).json({
        error: 'API_KEY_REQUIRED',
        message:
          'GEMINI_API_KEY is not configured. Live AI fashion video generation requires a paid Google AI Studio API key with access to gemini-omni-1.2-flash. Please add your GEMINI_API_KEY in the Settings > Secrets panel.',
        instructions:
          '1. Go to Google AI Studio > Settings > Secrets.\n2. Add or select your GEMINI_API_KEY.\n3. Retry generating the fashion commercial.'
      });
      return;
    }

    try {
      // Resolve image from local file system
      let cleanPath = imagePath.split('?')[0];
      if (cleanPath.startsWith('/')) cleanPath = cleanPath.slice(1);
      const absPath = path.resolve(process.cwd(), cleanPath);

      if (!fs.existsSync(absPath)) {
        res.status(404).json({ error: `Image file not found at path: ${imagePath}` });
        return;
      }

      const ext = path.extname(absPath).toLowerCase();
      const mimeType = ext === '.png' ? 'image/png' : ext === '.webp' ? 'image/webp' : 'image/jpeg';
      const imageBytes = fs.readFileSync(absPath);
      const base64Data = imageBytes.toString('base64');

      const motionPrompt =
        prompt && prompt.trim().length > 0
          ? prompt
          : 'High-end luxury fashion brand commercial. The model gracefully turns and poses in slow motion. The luxurious fabric, silk crepe, and veil drape with natural, elegant motion in a softly lit high-fashion studio. Subtle cinematic camera slow zoom, 4K runway campaign lighting.';

      const ai = new GoogleGenAI({
        apiKey,
        apiVersion: 'v1beta',
        httpOptions: {
          headers: {
            'User-Agent': 'aistudio-build'
          }
        }
      });

      console.log(`[Video Gen] Calling gemini-omni-1.2-flash for ${imagePath}...`);

      const interaction = await ai.interactions.create(
        {
          model: 'gemini-omni-1.2-flash',
          input: [
            {
              type: 'image',
              mime_type: mimeType,
              data: base64Data
            },
            {
              type: 'text',
              text: motionPrompt
            }
          ],
          background: false,
          store: false,
          stream: false,
          response_format: {
            type: 'video',
            aspect_ratio: aspectRatio === '9:16' ? '9:16' : '16:9',
            duration: duration || '5s',
            resolution: '720p'
          }
        },
        { timeout: 300000 }
      );

      const videoPart = interaction.output_video;
      if (!videoPart || !videoPart.data) {
        res.status(502).json({ error: 'Model did not return video data.' });
        return;
      }

      const videoBuffer = Buffer.from(videoPart.data, 'base64');
      const outDir = path.resolve(__dirname, 'public', 'generated_videos');
      if (!fs.existsSync(outDir)) {
        fs.mkdirSync(outDir, { recursive: true });
      }

      const filename = `fashion_reel_${Date.now()}.mp4`;
      const filePath = path.join(outDir, filename);
      fs.writeFileSync(filePath, videoBuffer);

      const videoUrl = `/generated_videos/${filename}`;
      console.log(`[Video Gen] Successfully saved ${videoUrl}`);

      res.json({
        success: true,
        videoUrl,
        prompt: motionPrompt,
        aspectRatio,
        duration
      });
    } catch (err) {
      console.error('[Video Gen] Error generating video:', err);
      const msg = err instanceof Error ? err.message : 'Video generation failed.';
      if (
        msg.includes('429') ||
        msg.includes('Rate limit') ||
        msg.includes('Free Tier') ||
        msg.includes('RESOURCE_EXHAUSTED')
      ) {
        res.status(402).json({
          error: 'BILLING_REQUIRED',
          message:
            'AI Video Generation (gemini-omni-1.2-flash) requires a billing-enabled Google AI Studio API key. The free tier does not include video generation quota.',
          instructions:
            '1. Open Google AI Studio > Settings > Secrets.\n2. Add an API key with billing / pay-as-you-go enabled (or visit https://ai.dev/rate-limit).\n3. Click "Generate AI Commercial Film" again.'
        });
        return;
      }
      res.status(500).json({ error: msg });
    }
  });

  // Serve generated videos statically
  app.use(
    '/generated_videos',
    express.static(path.resolve(__dirname, 'public', 'generated_videos'))
  );

  if (!isProd) {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa'
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*', (_req, res) => {
      const indexHtml = path.join(distPath, 'index.html');
      if (fs.existsSync(indexHtml)) {
        res.sendFile(indexHtml);
      } else {
        res.status(404).send('Build not found.');
      }
    });
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Zara Oficial server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});
