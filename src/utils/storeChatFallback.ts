import { formatPKR, PRODUCTS } from '../data/products';

interface QuickEntry {
  keywords: string[];
  slug: string;
  summary: string;
}

const QUICK_PRODUCT_MATCHES: QuickEntry[] = [
  {
    keywords: ['roma'],
    slug: 'roma-dress-in-short-silk',
    summary:
      'Roma Dress in Short Silk — Rs. 4,500.00 (Best Seller · Sizes XS–2XL). Tailored in fully lined matte Korean silk crepe with a square neckline, puff sleeves, and hidden pockets.'
  },
  {
    keywords: ['urban muse', 'urban'],
    slug: 'urban-muse-dress',
    summary:
      'Urban Muse Dress — Rs. 3,500.00 (Runway Look 01 · Sizes XS–2XL). Double-lined cotton-silk blend in cream ivory with sculpted puff sleeves and a flared midi silhouette.'
  },
  {
    keywords: ['seoul blush floral', 'floral wrap', 'seoul wrap', 'floral'],
    slug: 'seoul-blush-floral-wrap-midi',
    summary:
      'Seoul Blush Floral Wrap Midi — Rs. 3,950.00 (Sale, was Rs. 4,800.00 · Sizes XS–XL). Airy Korean chiffon wrap dress with flutter sleeves, modesty snap, and full inner slip.'
  },
  {
    keywords: ['alhambra', 'wine silk', 'wine maxi', 'burgundy'],
    slug: 'alhambra-wine-silk-modest-maxi',
    summary:
      'Alhambra Wine Silk Maxi — Rs. 5,400.00 (Free Delivery · Sizes XS–XL). Heavyweight liquid satin modest gown with buttoned bishop sleeves and matching waist sash.'
  },
  {
    keywords: ['provence', 'ivory linen'],
    slug: 'provence-ivory-linen-tiered-midi',
    summary:
      'Provence Ivory Linen Dress — Rs. 3,850.00 (Sale, was Rs. 4,400.00 · Sizes XS–XL). Breathable double-lined cotton-linen summer midi with ruffled puff sleeves and pockets.'
  },
  {
    keywords: ['lumiere', 'lumière', 'champagne', 'cowl gown'],
    slug: 'lumiere-champagne-satin-evening-gown',
    summary:
      'Lumière Champagne Cowl Gown — Rs. 6,200.00 (Free Delivery · Sizes XS–XL). Bias-cut double-faced duchess satin evening dress with draped cowl neckline.'
  },
  {
    keywords: ['grace', 'smocked chiffon blouse', 'chiffon blouse'],
    slug: 'grace-smocked-chiffon-blouse',
    summary:
      'Grace Smocked Chiffon Blouse — Rs. 3,250.00 (Best Seller · Sizes XS–XL). Hero look featuring tiered chiffon balloon sleeves and a lined smocked bodice.'
  },
  {
    keywords: ['kyoto', 'pastel chiffon', 'pastel'],
    slug: 'kyoto-pastel-rose-wrap-dress',
    summary:
      'Kyoto Pastel Chiffon Midi — Rs. 3,450.00 (Sale, was Rs. 4,300.00 · Sizes XS–L). Airy Korean crepe chiffon midi with delicate puff sleeves.'
  },
  {
    keywords: ['milan', 'espresso'],
    slug: 'milan-espresso-silk-midi',
    summary:
      'Milan Espresso Silk Midi — Rs. 4,650.00 (Sizes XS–XL). Rich cocoa matte silk crepe midi with square neckline, puff sleeves, and deep side pockets.'
  },
  {
    keywords: ['medina', 'onyx', 'black maxi'],
    slug: 'medina-onyx-modest-maxi',
    summary:
      'Medina Onyx Modest Maxi — Rs. 4,750.00 (Sale, was Rs. 5,600.00 · Sizes XS–XL). Jet-black modest bishop-sleeve gown with hijab-friendly neckline and waist tie.'
  },
  {
    keywords: ['amalfi', 'warm sand', 'sundress'],
    slug: 'amalfi-sand-linen-sundress',
    summary:
      'Amalfi Warm Sand Sundress — Rs. 3,600.00 (Sizes XS–L). Breezy natural cotton-linen tiered day dress crafted for warm summers.'
  },
  {
    keywords: ['verona', 'rose satin'],
    slug: 'verona-rose-satin-evening-dress',
    summary:
      'Verona Rose Satin Evening Dress — Rs. 5,300.00 (Sale, was Rs. 6,400.00 · Free Delivery · Sizes XS–L). Draped cowl-neck duchess satin gown in rosewood champagne.'
  },
  {
    keywords: ['smocked top', 'blush top'],
    slug: 'seoul-blush-smocked-blouse',
    summary:
      'Seoul Blush Smocked Top — Rs. 2,950.00 (Sale, was Rs. 3,500.00 · Sizes XS–XL). Romantic ruffled-sleeve Korean chiffon top in pastel rose mist.'
  },
  {
    keywords: ['pearl tulle', 'seoul pearl'],
    slug: 'seoul-pearl-tulle-bridal-gown',
    summary:
      'Seoul Pearl Tulle Bridal Gown — Rs. 14,500.00 (Free Delivery · Sizes XS–2XL). Korean bridal ivory tulle with hand-sewn micro pearls, lace corset bodice, and cathedral veil.'
  },
  {
    keywords: ['cheongdam', 'ivory silk bridal'],
    slug: 'cheongdam-ivory-silk-bridal-dress',
    summary:
      'Cheongdam Ivory Silk Bridal — Rs. 12,800.00 (Free Delivery · Sizes XS–2XL). Minimalist square-neck puff-sleeve Seoul bridal gown in double-lined duchess silk.'
  },
  {
    keywords: ['gangnam', 'chantilly'],
    slug: 'gangnam-chantilly-lace-bridal-gown',
    summary:
      'Gangnam Chantilly Lace Gown — Rs. 13,900.00 (Free Delivery · Sizes XS–XL). Off-shoulder French Chantilly lace bridal gown with layered silk organza tiers.'
  },
  {
    keywords: ['hannam', 'hanbok', 'bolero'],
    slug: 'hannam-champagne-organza-bridal',
    summary:
      'Hannam Champagne Bridal Gown — Rs. 15,600.00 (Free Delivery · Sizes XS–XL). Botanical embroidered Korean couture bridal dress with detachable sheer organza bolero.'
  },
  {
    keywords: ['istanbul', 'pearl satin hijab'],
    slug: 'istanbul-pearl-satin-hijab-bridal-gown',
    summary:
      'Istanbul Pearl Satin Hijab Gown — Rs. 15,200.00 (Free Delivery · Sizes XS–2XL). High-collar Turkish duchess satin wedding dress with pearl bishop sleeves, matching silk hijab & cathedral veil.'
  },
  {
    keywords: ['bosphorus', 'ottoman'],
    slug: 'bosphorus-ottoman-lace-hijab-bridal',
    summary:
      'Bosphorus Ottoman Lace Hijab Gown — Rs. 16,400.00 (Free Delivery · Sizes XS–2XL). Full-sleeve French Chantilly lace Turkish bridal gown with satin hijab & pearl headband.'
  },
  {
    keywords: ['galata', 'champagne cape'],
    slug: 'galata-champagne-cape-hijab-bridal',
    summary:
      'Galata Champagne Cape Hijab Gown — Rs. 14,900.00 (Free Delivery · Sizes XS–XL). Crystal-beaded Turkish crepe gown with floor-length chiffon cape & matching champagne hijab.'
  },
  {
    keywords: ['antalya', 'pleated organza'],
    slug: 'antalya-pleated-organza-hijab-bridal',
    summary:
      'Antalya Pleated Organza Hijab Gown — Rs. 13,600.00 (Free Delivery · Sizes XS–XL). High-neck guipure lace & sun-pleated organza Turkish bridal gown with cream chiffon hijab & veil.'
  }
];

export function tryLocalInstantReply(rawMessage: string): string | null {
  const q = rawMessage.toLowerCase().trim();
  const words = q.split(/\s+/);

  if (/^(hi+|hello+|hey+|aoa|salam|assalam[\s-]*o[\s-]*alaikum|assalamualaikum|hy)[!.\s]*$/i.test(q)) {
    return 'Assalam-o-Alaikum! Welcome to Zara Oficial. Ask me about any dress, price, size, delivery, or anything else—I am ready to help.';
  }

  // Catalog / all prices request
  if (
    /\b(all|every|full|list)\b/.test(q) &&
    /\b(dress|dresses|product|products|price|prices|catalog|collection)\b/.test(q)
  ) {
    const lines = PRODUCTS.slice(0, 6).map(
      (p) => `• ${p.name} — ${formatPKR(p.price)}\n[[PRODUCT:${p.slug}]]`
    );
    return `Here are our featured Zara Oficial pieces (${PRODUCTS.length} total styles from Rs. 2,950 to Rs. 16,400):\n\n${lines.join('\n')}`;
  }

  // Turkish Wedding Dresses in Hijab inquiry (English & Roman Urdu)
  if (
    words.length <= 16 &&
    (/\b(turkish|turki|turkey|istanbul|hijab|hijabi)\b/.test(q) &&
      (/\b(dress|dresses|bridal|wedding|nikah|gown|gowns|show|dikhao|collection|price|prices)\b/.test(q) ||
        /\b(turkish|turki|hijab)\b/.test(q)))
  ) {
    const turkishItems = PRODUCTS.filter((p) => p.collections.includes('turkish-bridal'));
    const lines = turkishItems.map(
      (p) => `• ${p.name} — ${formatPKR(p.price)}\n[[PRODUCT:${p.slug}]]`
    );
    return `Our **Turkish Wedding Dresses in Hijab Collection** (hijabs included + FREE delivery):\n\n${lines.join('\n')}`;
  }

  // Korean Bridal Collection inquiry
  if (words.length <= 14 && /\bkorean bridal\b/.test(q)) {
    const bridalItems = PRODUCTS.filter((p) => p.collections.includes('korean-bridal'));
    const lines = bridalItems.map(
      (p) => `• ${p.name} — ${formatPKR(p.price)}\n[[PRODUCT:${p.slug}]]`
    );
    return `Our **Korean Bridal Couture Collection** (all include FREE nationwide delivery):\n\n${lines.join('\n')}`;
  }

  // General bridal / wedding dress inquiry
  if (
    words.length <= 12 &&
    (/\bbridal\b/.test(q) || /\b(wedding|nikah)\s+dress(es)?\b/.test(q))
  ) {
    const combined = [
      ...PRODUCTS.filter((p) => p.collections.includes('turkish-bridal')).slice(0, 2),
      ...PRODUCTS.filter((p) => p.collections.includes('korean-bridal')).slice(0, 2)
    ];
    const lines = combined.map(
      (p) => `• ${p.name} — ${formatPKR(p.price)}\n[[PRODUCT:${p.slug}]]`
    );
    return `We offer **Turkish Wedding Dresses in Hijab** and **Korean Bridal Couture** (FREE nationwide delivery):\n\n${lines.join('\n')}`;
  }

  // Sale items
  if (words.length <= 6 && /\b(sale|discount|offer|offers)\b/.test(q)) {
    const saleItems = PRODUCTS.filter((p) => p.collections.includes('sale')).slice(0, 4);
    const lines = saleItems.map(
      (p) => `• ${p.name} — ${formatPKR(p.price)} (was ${formatPKR(p.originalPrice || p.price)})\n[[PRODUCT:${p.slug}]]`
    );
    return `Current Zara Oficial Sale offers:\n\n${lines.join('\n')}`;
  }

  const hasComplexIntent =
    /\b(vs|versus|compare|difference|which one|better|occasion|wedding|nikah|mehndi|walima|weather|explain|write|code|why|how to)\b/.test(
      q
    );

  if (!hasComplexIntent && words.length <= 12) {
    const matched = QUICK_PRODUCT_MATCHES.filter((entry) =>
      entry.keywords.some((kw) => q.includes(kw))
    );
    if (matched.length === 1) {
      return `${matched[0].summary}\n[[PRODUCT:${matched[0].slug}]]`;
    }
  }

  if (
    words.length <= 8 &&
    /\b(whatsapp|contact|phone|number|call)\b/.test(q) &&
    !/\b(email|instagram|location|address)\b/.test(q)
  ) {
    return 'You can contact Zara Oficial directly on WhatsApp at 0313-8344536 (+92 313 8344536), or tap the green Contact Us button right below this chat.';
  }

  if (
    words.length <= 9 &&
    /\b(delivery|shipping|cod|cash on delivery|charges|courier)\b/.test(q) &&
    !/\b(dress|roma|seoul|alhambra|price)\b/.test(q)
  ) {
    return 'Standard nationwide delivery across Pakistan is Rs. 250, and delivery is completely FREE on orders of Rs. 5,000 or above. Cash on Delivery (COD) with open-parcel inspection arrives in 2–4 working days.';
  }

  if (words.length <= 8 && /\b(size|sizes|size guide|chart|measurement)\b/.test(q)) {
    return 'Zara Oficial offers sizes XS to 2XL (Bust 32"–43.5", Waist 25"–36.5"). We also provide a 7-day hassle-free size exchange across Pakistan.';
  }

  return null;
}

export function buildEmergencyStoreFallback(rawMessage: string): string {
  const instant = tryLocalInstantReply(rawMessage);
  if (instant) return instant;

  const q = rawMessage.toLowerCase();
  const matched = PRODUCTS.filter(
    (p) =>
      q.includes(p.name.toLowerCase()) ||
      p.categoryLabel.toLowerCase().split(' ').some((w) => w.length > 3 && q.includes(w))
  ).slice(0, 3);

  if (matched.length > 0) {
    return matched
      .map((p) => `${p.name} — ${formatPKR(p.price)} (${p.subtitle})\n[[PRODUCT:${p.slug}]]`)
      .join('\n\n');
  }

  return 'Zara Oficial offers silk midis, Korean-inspired chiffon wraps, modest maxis, and blouses from Rs. 2,950 to Rs. 6,200 with nationwide Cash on Delivery (free above Rs. 5,000). For quick help, message us on WhatsApp at 0313-8344536.';
}
