import { CollectionId, Product, RunwayLook } from '../types';

export const IMG_HERO_GRACE = '/src/assets/images/hero_grace_drape_1796036311307.jpg';
export const IMG_ROMA_SAGE = '/src/assets/images/pk_model_roma_sage_silk_1796038671589.jpg';
export const IMG_KOREAN_FLORAL = '/src/assets/images/dress_korean_blush_floral_1796036312797.jpg';
export const IMG_MODEST_WINE = '/src/assets/images/pk_model_modest_wine_maxi_1796038672878.jpg';
export const IMG_IVORY_SUMMER = '/src/assets/images/kr_model_urban_muse_ivory_1796038672634.jpg';
export const IMG_CHAMPAGNE_SATIN = '/src/assets/images/pk_model_champagne_satin_gown_1796038675378.jpg';
export const IMG_KOREAN_PASTEL = '/src/assets/images/kr_model_pastel_chiffon_midi_1796038675265.jpg';
export const IMG_BRIDAL_PEARL_TULLE = '/src/assets/images/kr_bridal_pearl_tulle_1796206055373.jpg';
export const IMG_BRIDAL_SILK_SATIN = '/src/assets/images/kr_bridal_silk_satin_1796206058000.jpg';
export const IMG_BRIDAL_LACE_OFFSHOULDER = '/src/assets/images/kr_bridal_lace_offshoulder_1796206058371.jpg';
export const IMG_BRIDAL_CHAMPAGNE_COUTURE = '/src/assets/images/kr_bridal_champagne_hanbok_inspired_1796206058757.jpg';
export const IMG_TR_BRIDAL_PEARL_SATIN = '/src/assets/images/tr_hijab_bridal_pearl_satin_1796207863791.jpg';
export const IMG_TR_BRIDAL_OTTOMAN_LACE = '/src/assets/images/tr_hijab_bridal_ottoman_lace_1796207862275.jpg';
export const IMG_TR_BRIDAL_CHAMPAGNE_CAPE = '/src/assets/images/tr_hijab_bridal_champagne_cape_1796207862441.jpg';
export const IMG_TR_BRIDAL_IVORY_TULLE = '/src/assets/images/tr_hijab_bridal_ivory_tulle_1796207864051.jpg';

export const COLLECTION_META: {
  id: CollectionId;
  label: string;
  kicker: string;
  description: string;
}[] = [
  {
    id: 'all',
    label: 'Shop All',
    kicker: 'Complete Archive',
    description: 'Every signature Zara Oficial dress, silk midi, Korean-inspired wrap, and tailored blouse in one curated boutique.'
  },
  {
    id: 'new-arrivals',
    label: 'New Arrivals',
    kicker: 'Season 2026',
    description: 'Freshly tailored drapes, liquid silk midis, and soft botanical prints newly released from our atelier.'
  },
  {
    id: 'best-sellers',
    label: 'Best Sellers',
    kicker: 'Most Loved',
    description: 'Signature silhouettes trusted by over 100,000 women across Pakistan for effortless daily and festive wear.'
  },
  {
    id: 'dresses',
    label: 'Dresses',
    kicker: 'Signature Silhouettes',
    description: 'Flowing A-line midis, square-neck silks, tiered summer linens, and full-length evening gowns.'
  },
  {
    id: 'korean-inspired',
    label: 'Korean Inspired',
    kicker: 'Seoul Atelier Edit',
    description: 'Soft smocked bodices, flutter chiffon sleeves, and dreamy pastel wrap dresses tailored with romantic ease.'
  },
  {
    id: 'korean-bridal',
    label: 'Korean Bridal',
    kicker: 'Seoul Bridal Couture',
    description: 'Romantic Korean wedding gowns in hand-beaded pearl tulle, Chantilly floral lace, and ivory duchess silk crafted for nikah, receptions, and bridal portraits.'
  },
  {
    id: 'turkish-bridal',
    label: 'Turkish Hijab Bridal',
    kicker: 'Istanbul Modest Couture',
    description: 'Modest Turkish wedding dresses designed for hijab brides—high-collar duchess satin, Ottoman Chantilly lace, flowing bridal capes, and matching silk hijabs with cathedral veils.'
  },
  {
    id: 'casual-wear',
    label: 'Casual Wear',
    kicker: 'Everyday Refinement',
    description: 'Breathable cotton-linen tiers and airy day dresses designed for coffee mornings and sunlit afternoons.'
  },
  {
    id: 'elegant-collection',
    label: 'Elegant Collection',
    kicker: 'Evening & Festive',
    description: 'Lustrous satin cowls, jewel-toned bishop-sleeve maxis, and refined occasion pieces.'
  },
  {
    id: 'summer-collection',
    label: 'Summer Collection',
    kicker: 'Sunlit Edit',
    description: 'Featherlight breathable weaves in ivory, blush, and pistachio crafted for warm-weather grace.'
  },
  {
    id: 'sale',
    label: 'Sale',
    kicker: 'Archive Offers',
    description: 'Limited-time seasonal markdowns on selected Zara Oficial boutique favourites.'
  }
];

export const PRODUCTS: Product[] = [
  {
    id: 'roma-silk-dress',
    slug: 'roma-dress-in-short-silk',
    name: 'Roma Dress in Short Silk',
    subtitle: 'Square-neck puff-sleeve A-line midi',
    categoryLabel: 'Dresses',
    collections: ['new-arrivals', 'best-sellers', 'dresses', 'elegant-collection'],
    price: 4500,
    badge: 'BEST SELLER',
    popularityScore: 99,
    isNewArrival: true,
    primaryImage: IMG_ROMA_SAGE,
    secondaryImage: IMG_ROMA_SAGE,
    primaryObjectPosition: 'center top',
    secondaryObjectPosition: 'center 55%',
    gallery: [
      {
        id: 'roma-1',
        src: IMG_ROMA_SAGE,
        alt: 'Roma Dress in Short Silk — full look in Sage Green',
        objectPosition: 'center top',
        caption: 'Full Runway Silhouette'
      },
      {
        id: 'roma-2',
        src: IMG_ROMA_SAGE,
        alt: 'Roma Dress in Short Silk — bodice and sleeve tailoring detail',
        objectPosition: 'center 22%',
        caption: 'Square Neckline & Puff Sleeve'
      },
      {
        id: 'roma-3',
        src: IMG_CHAMPAGNE_SATIN,
        alt: 'Roma Dress in Short Silk — Champagne Beige colorway styling',
        objectPosition: 'center top',
        caption: 'Champagne Drape Study'
      }
    ],
    colors: [
      { name: 'Nude pink', hex: '#D8B4A6', imageFilter: 'sepia(0.28) hue-rotate(-35deg) saturate(0.95) brightness(1.05)' },
      { name: 'Maroon', hex: '#54141B', imageFilter: 'sepia(0.45) hue-rotate(-65deg) saturate(1.25) brightness(0.9)' },
      { name: 'Sage Green', hex: '#4F5A42', imageFilter: 'none' },
      { name: 'Deep Expresso brown', hex: '#3D2B24', imageFilter: 'sepia(0.45) saturate(0.85) brightness(0.86)' },
      { name: 'Jet black', hex: '#1B1B1B', imageFilter: 'grayscale(0.92) contrast(1.08) brightness(0.88)' },
      { name: 'Champagne Beige', hex: '#D9C8B2', imageFilter: 'sepia(0.25) saturate(0.7) brightness(1.07)' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
    fabric: 'Matte Korean Silk Crepe (fully lined)',
    lengthNote: 'Midi length — 48 inches from shoulder',
    fitNote: 'Tailored bodice with fluid A-line flare; true to size',
    description:
      'Our signature Zara Oficial Runway piece. Tailored in luminous matte short silk with an architectural square neckline, softly gathered puff sleeves, and a flared midi skirt that moves effortlessly with every step.',
    details: [
      'Architectural square neckline with reinforced bodice seams',
      'Elasticated puff sleeves with refined wrist gathers',
      'Concealed back zip closure with breathable cotton-voile lining',
      'Deep side-seam pockets concealed within the A-line drape'
    ],
    careInstructions: [
      'Gentle hand wash cold or dry clean recommended',
      'Steam lightly on reverse side; avoid direct high heat',
      'Store hung on a padded hanger to preserve sleeve volume'
    ],
    reviews: [
      {
        id: 'rev-1',
        author: 'Areeba Mansoor',
        city: 'Lahore',
        rating: 5,
        date: '14 Nov 2026',
        title: 'The sage tone is breathtaking in person',
        comment:
          'Wore the Roma Dress to an intimate nikah brunch and received endless compliments. The lining makes it completely non-sheer and the square neckline sits perfectly.',
        sizePurchased: 'S',
        verified: true
      },
      {
        id: 'rev-2',
        author: 'Hira Zafar',
        city: 'Islamabad',
        rating: 5,
        date: '02 Nov 2026',
        title: 'Flattering waist & zero creasing',
        comment:
          'Ordered in Sage Green and immediately came back for Champagne Beige. Tailoring feels genuinely boutique.',
        sizePurchased: 'M',
        verified: true
      }
    ]
  },
  {
    id: 'urban-muse-dress',
    slug: 'urban-muse-dress',
    name: 'Urban Muse Dress',
    subtitle: 'Ivory square-neck puff-sleeve tailored midi',
    categoryLabel: 'Dresses',
    collections: ['new-arrivals', 'best-sellers', 'dresses', 'summer-collection'],
    price: 3500,
    badge: 'NEW',
    popularityScore: 98,
    isNewArrival: true,
    primaryImage: IMG_IVORY_SUMMER,
    secondaryImage: IMG_IVORY_SUMMER,
    primaryObjectPosition: 'center top',
    secondaryObjectPosition: 'center 25%',
    gallery: [
      {
        id: 'urban-1',
        src: IMG_IVORY_SUMMER,
        alt: 'Urban Muse Dress in cream ivory',
        objectPosition: 'center top',
        caption: 'Look 01 — Runway Edition'
      },
      {
        id: 'urban-2',
        src: IMG_IVORY_SUMMER,
        alt: 'Urban Muse Dress square neckline detail',
        objectPosition: 'center 22%',
        caption: 'Puff Sleeve & Bodice Detail'
      }
    ],
    colors: [
      { name: 'Cream Ivory', hex: '#F3EFE6', imageFilter: 'none' },
      { name: 'Champagne Beige', hex: '#DFC9AE', imageFilter: 'sepia(0.18) brightness(0.97)' },
      { name: 'Jet Black', hex: '#1B1B1B', imageFilter: 'grayscale(0.92) contrast(1.08) brightness(0.84)' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
    fabric: 'Structured Cotton-Silk Blend (double lined)',
    lengthNote: 'Midi length — 47 inches from shoulder',
    fitNote: 'Tailored waist with softly flared midi skirt',
    description:
      'Look 01 of The Runway. Our bestselling Urban Muse Dress pairs a flattering square neckline and sculpted puff sleeves with a crisp A-line drape in luminous cream ivory.',
    details: [
      'Double-lined opaque ivory bodice and skirt',
      'Sculpted puff sleeves with delicate cuff gathers',
      'Concealed back zip for a clean silhouette'
    ],
    careInstructions: [
      'Gentle hand wash cold or dry clean',
      'Steam lightly on reverse side'
    ],
    reviews: [
      {
        id: 'rev-urban-1',
        author: 'Mehwish Kamran',
        city: 'Karachi',
        rating: 5,
        date: '22 Nov 2026',
        title: 'Look 01 perfection',
        comment: 'Saw it on the runway slider and ordered immediately in S. Fits like a dream.',
        sizePurchased: 'S',
        verified: true
      }
    ]
  },
  {
    id: 'seoul-blush-floral-wrap',
    slug: 'seoul-blush-floral-wrap-midi',
    name: 'Seoul Blush Floral Wrap Midi',
    subtitle: 'Korean-inspired chiffon flutter-sleeve dress',
    categoryLabel: 'Korean Inspired',
    collections: ['new-arrivals', 'best-sellers', 'dresses', 'korean-inspired', 'summer-collection'],
    price: 3950,
    originalPrice: 4800,
    badge: 'SALE',
    popularityScore: 96,
    isNewArrival: true,
    primaryImage: IMG_KOREAN_FLORAL,
    secondaryImage: IMG_KOREAN_FLORAL,
    primaryObjectPosition: 'center top',
    secondaryObjectPosition: 'center 25%',
    gallery: [
      {
        id: 'seoul-1',
        src: IMG_KOREAN_FLORAL,
        alt: 'Seoul Blush Floral Wrap Midi full front portrait',
        objectPosition: 'center top',
        caption: 'Full Midi Silhouette'
      },
      {
        id: 'seoul-2',
        src: IMG_KOREAN_FLORAL,
        alt: 'Seoul Blush Floral Wrap Midi neckline and wrap tie detail',
        objectPosition: 'center 22%',
        caption: 'Flutter Sleeve & Wrap Sash'
      },
      {
        id: 'seoul-3',
        src: IMG_IVORY_SUMMER,
        alt: 'Ivory summer cotton tier pairing inspiration',
        objectPosition: 'center top',
        caption: 'Summer Daylight Edit'
      }
    ],
    colors: [
      { name: 'Blush Petal', hex: '#E6C2BA', imageFilter: 'none' },
      { name: 'Ivory Rose', hex: '#EFE2DA', imageFilter: 'saturate(0.75) brightness(1.06)' },
      { name: 'Dusty Lavender', hex: '#C6B7C9', imageFilter: 'hue-rotate(-35deg) saturate(0.85)' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Featherlight Georgette Chiffon with soft knit slip',
    lengthNote: 'Midi length — 46 inches from shoulder',
    fitNote: 'Adjustable wrap waist tie fits naturally across bust & waist',
    description:
      'Inspired by quiet Seoul street style, this romantic blush floral wrap dress pairs delicate ruffled cap sleeves with an asymmetrical tiered hem that catches summer light.',
    details: [
      'True adjustable wrap construction with internal modesty snap',
      'Delicate botanical watercolor print on airy chiffon',
      'Attached full-length breathable inner slip',
      'Tiered flounce hem for graceful movement'
    ],
    careInstructions: [
      'Cold gentle cycle in mesh laundry bag',
      'Hang dry away from direct afternoon sun',
      'Light steam only'
    ],
    reviews: [
      {
        id: 'rev-3',
        author: 'Minahil Tariq',
        city: 'Karachi',
        rating: 5,
        date: '19 Nov 2026',
        title: 'So feminine and breezy for Karachi weather',
        comment:
          'Love the inner modesty button at the V-neck. Does not gap at all and the floral print looks very delicate, not loud.',
        sizePurchased: 'S',
        verified: true
      }
    ]
  },
  {
    id: 'alhambra-wine-modest-maxi',
    slug: 'alhambra-wine-silk-modest-maxi',
    name: 'Alhambra Wine Silk Maxi',
    subtitle: 'Full-length bishop-sleeve modest belted gown',
    categoryLabel: 'Elegant Collection',
    collections: ['new-arrivals', 'best-sellers', 'dresses', 'elegant-collection'],
    price: 5400,
    badge: 'NEW',
    popularityScore: 95,
    isNewArrival: true,
    primaryImage: IMG_MODEST_WINE,
    secondaryImage: IMG_MODEST_WINE,
    primaryObjectPosition: 'center top',
    secondaryObjectPosition: 'center 42%',
    gallery: [
      {
        id: 'alhambra-1',
        src: IMG_MODEST_WINE,
        alt: 'Alhambra Wine Silk Maxi full length portrait',
        objectPosition: 'center top',
        caption: 'Full Floor-Grazing Drape'
      },
      {
        id: 'alhambra-2',
        src: IMG_MODEST_WINE,
        alt: 'Alhambra Wine Silk Maxi bishop sleeve and belted sash detail',
        objectPosition: 'center 30%',
        caption: 'Bishop Cuffs & Waist Tie'
      },
      {
        id: 'alhambra-3',
        src: IMG_ROMA_SAGE,
        alt: 'Tailored silk sleeve silhouette study',
        objectPosition: 'center 25%',
        caption: 'Atelier Draping Study'
      }
    ],
    colors: [
      { name: 'Deep Burgundy Wine', hex: '#54141B', imageFilter: 'none' },
      { name: 'Midnight Onyx', hex: '#1E1E20', imageFilter: 'grayscale(0.92) contrast(1.08) brightness(0.84)' },
      { name: 'Emerald Pine', hex: '#264337', imageFilter: 'hue-rotate(155deg) saturate(0.85) brightness(0.95)' },
      { name: 'Plum Fig', hex: '#4B283E', imageFilter: 'hue-rotate(-25deg) saturate(0.95)' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Heavyweight Liquid Mulberry-Blend Satin',
    lengthNote: 'Full maxi length — 55 inches from shoulder',
    fitNote: 'Modest relaxed cut with removable matching waist sash',
    description:
      'Designed for refined modest elegance, the Alhambra Maxi drapes in rich burgundy liquid satin with buttoned bishop cuffs, a clean jewel neckline, and a sweeping full-length skirt.',
    details: [
      'Full coverage modest high neckline and full-length sleeves',
      'Two-button tailored cuffs with crisp pleat detailing',
      'Detachable wide satin belt for cinched or flowy styling',
      'Fully lined bodice and skirt for opaque comfort'
    ],
    careInstructions: [
      'Dry clean or delicate cold hand wash',
      'Iron on silk setting using a pressing cloth'
    ],
    reviews: [
      {
        id: 'rev-4',
        author: 'Sanaullah Khan (for wife)',
        city: 'Islamabad',
        rating: 5,
        date: '21 Nov 2026',
        title: 'Luxurious fall and modest coverage',
        comment:
          'Bought this as an anniversary gift. The burgundy color matches the deep wine Zara Oficial palette and the fabric has gorgeous weight.',
        sizePurchased: 'M',
        verified: true
      }
    ]
  },
  {
    id: 'provence-ivory-tiered-midi',
    slug: 'provence-ivory-linen-tiered-midi',
    name: 'Provence Ivory Linen Dress',
    subtitle: 'Square-neck puff-sleeve tiered summer midi',
    categoryLabel: 'Summer Collection',
    collections: ['dresses', 'casual-wear', 'summer-collection', 'best-sellers'],
    price: 3850,
    originalPrice: 4400,
    badge: 'SALE',
    popularityScore: 91,
    isNewArrival: false,
    primaryImage: IMG_IVORY_SUMMER,
    secondaryImage: IMG_IVORY_SUMMER,
    primaryObjectPosition: 'center top',
    secondaryObjectPosition: 'center 35%',
    gallery: [
      {
        id: 'prov-1',
        src: IMG_IVORY_SUMMER,
        alt: 'Provence Ivory Linen Dress sunlit courtyard portrait',
        objectPosition: 'center top',
        caption: 'Sunlit Summer Cut'
      },
      {
        id: 'prov-2',
        src: IMG_IVORY_SUMMER,
        alt: 'Provence Ivory Linen Dress square bodice and ruffled sleeve detail',
        objectPosition: 'center 22%',
        caption: 'Crisp Cotton-Linen Texture'
      }
    ],
    colors: [
      { name: 'Pure Ivory', hex: '#F3EFE6', imageFilter: 'none' },
      { name: 'Warm Sand', hex: '#DFD2BE', imageFilter: 'sepia(0.18) brightness(0.97)' },
      { name: 'Powder Blue', hex: '#B9CAD6', imageFilter: 'sepia(0.15) hue-rotate(170deg) saturate(1.15)' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: '100% Breathable Slub Cotton-Linen with cotton lawn lining',
    lengthNote: 'Midi length — 47 inches from shoulder',
    fitNote: 'Structured bodice with airy relaxed tiered skirt',
    description:
      'Sunlit afternoons call for breathable natural weaves. Crafted from pure cotton-linen in warm ivory, featuring delicate ruffled puff sleeves and three-tier gathers.',
    details: [
      'Double-lined bodice so ivory stays completely opaque',
      'Ruffled elasticated sleeve hems wear comfortably on or off shoulder',
      'Side-seam pockets for everyday ease',
      'Back smocked panel for a forgiving, custom fit'
    ],
    careInstructions: [
      'Machine wash cold on gentle cycle',
      'Line dry and steam while slightly damp'
    ],
    reviews: [
      {
        id: 'rev-5',
        author: 'Zoya Ahmed',
        city: 'Lahore',
        rating: 5,
        date: '09 Nov 2026',
        title: 'Best white dress in my wardrobe',
        comment:
          'White dresses are usually see-through, but this one has proper cotton lining and feels cool even in humid afternoons.',
        sizePurchased: 'M',
        verified: true
      }
    ]
  },
  {
    id: 'lumiere-champagne-cowl-gown',
    slug: 'lumiere-champagne-satin-evening-gown',
    name: 'Lumière Champagne Cowl Gown',
    subtitle: 'Draped bias-cut satin formal evening dress',
    categoryLabel: 'Elegant Collection',
    collections: ['new-arrivals', 'dresses', 'elegant-collection', 'best-sellers'],
    price: 6200,
    badge: 'NEW',
    popularityScore: 93,
    isNewArrival: true,
    primaryImage: IMG_CHAMPAGNE_SATIN,
    secondaryImage: IMG_CHAMPAGNE_SATIN,
    primaryObjectPosition: 'center top',
    secondaryObjectPosition: 'center 25%',
    gallery: [
      {
        id: 'lum-1',
        src: IMG_CHAMPAGNE_SATIN,
        alt: 'Lumière Champagne Cowl Gown full evening look',
        objectPosition: 'center top',
        caption: 'Bias-Cut Evening Drape'
      },
      {
        id: 'lum-2',
        src: IMG_CHAMPAGNE_SATIN,
        alt: 'Lumière Champagne Cowl Gown draped neckline close-up',
        objectPosition: 'center 20%',
        caption: 'Soft Cowl Neckline'
      }
    ],
    colors: [
      { name: 'Champagne Gold', hex: '#DFC9AE', imageFilter: 'none' },
      { name: 'Rosewater Silk', hex: '#DFB9B5', imageFilter: 'sepia(0.15) hue-rotate(-25deg) saturate(1.15)' },
      { name: 'Espresso Bronze', hex: '#634A3C', imageFilter: 'sepia(0.35) brightness(0.76)' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Lustrous Double-Faced Duchess Satin',
    lengthNote: 'Full evening length — 56 inches',
    fitNote: 'Bias-skimming silhouette with subtle waist pleating',
    description:
      'Crafted for candlelit dinners and formal receptions, the Lumière Gown showcases a fluid cowl neckline, sculpted waist pleats, and a softly draped slit hem in luminous champagne satin.',
    details: [
      'Natural bias-cut drape that skims curves without clinging',
      'Double-layered bust for smooth, structured support',
      'Subtle side slit for effortless stride',
      'Hidden side zipper for a seamless back silhouette'
    ],
    careInstructions: [
      'Professional dry clean only',
      'Cool steam from inside'
    ],
    reviews: [
      {
        id: 'rev-6',
        author: 'Maham Raza',
        city: 'Karachi',
        rating: 5,
        date: '25 Nov 2026',
        title: 'Looks like an international designer gown',
        comment:
          'Wore this to my sister’s engagement dinner with a silk shawl. The champagne sheen photographs like a dream.',
        sizePurchased: 'S',
        verified: true
      }
    ]
  },
  {
    id: 'seoul-smocked-chiffon-blouse',
    slug: 'grace-smocked-chiffon-blouse',
    name: 'Grace Smocked Chiffon Blouse',
    subtitle: 'Hero look — ruffled balloon-sleeve Korean blouse',
    categoryLabel: 'Korean Inspired',
    collections: ['new-arrivals', 'best-sellers', 'korean-inspired', 'casual-wear', 'summer-collection'],
    price: 3250,
    badge: 'BEST SELLER',
    popularityScore: 98,
    isNewArrival: true,
    primaryImage: IMG_HERO_GRACE,
    secondaryImage: IMG_HERO_GRACE,
    primaryObjectPosition: '60% top',
    secondaryObjectPosition: '60% 25%',
    gallery: [
      {
        id: 'grace-1',
        src: IMG_HERO_GRACE,
        alt: 'Grace Smocked Chiffon Blouse editorial hero styling',
        objectPosition: '60% top',
        caption: 'Grace in Every Drape'
      },
      {
        id: 'grace-2',
        src: IMG_HERO_GRACE,
        alt: 'Grace Smocked Chiffon Blouse smocked bodice and ruffled sleeves',
        objectPosition: '61% 22%',
        caption: 'Smocked Bodice & Balloon Sleeves'
      }
    ],
    colors: [
      { name: 'Cream Ivory', hex: '#F6F2EA', imageFilter: 'none' },
      { name: 'Soft Blush', hex: '#EAD2CD', imageFilter: 'sepia(0.14) hue-rotate(-22deg) brightness(0.98)' },
      { name: 'Espresso Mist', hex: '#C7B8AA', imageFilter: 'sepia(0.22) brightness(0.90)' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Sheer Korean Silk Chiffon with lined smocked core',
    lengthNote: 'Cropped-classic waist — 21 inches',
    fitNote: 'Stretchy smocked bodice adapts seamlessly across sizes',
    description:
      'Featured in our hero campaign "Grace in every drape." Delicate tiered balloon sleeves frame a finely smocked bodice that pairs effortlessly with tailored high-waisted trousers or silk midi skirts.',
    details: [
      'All-around hand-guided elastic smocking at bodice and cuffs',
      'Double-tiered ruffle balloon sleeves',
      'Lined front and back core for modest wearability',
      'Peplum-frill waist edge'
    ],
    careInstructions: [
      'Hand wash cold; lay flat to dry',
      'Low steam on chiffon sleeves'
    ],
    reviews: [
      {
        id: 'rev-7',
        author: 'Fatima Javed',
        city: 'Lahore',
        rating: 5,
        date: '27 Nov 2026',
        title: 'Straight out of a Korean boutique',
        comment:
          'The smocking is super soft and comfortable, not tight at all, and the sleeves look so dramatic and feminine.',
        sizePurchased: 'M',
        verified: true
      }
    ]
  },
  {
    id: 'kyoto-pastel-rose-midi',
    slug: 'kyoto-pastel-rose-wrap-dress',
    name: 'Kyoto Pastel Chiffon Midi',
    subtitle: 'Airy Korean puff-sleeve chiffon midi in pastel mist',
    categoryLabel: 'Korean Inspired',
    collections: ['korean-inspired', 'dresses', 'summer-collection', 'sale'],
    price: 3450,
    originalPrice: 4300,
    badge: 'SALE',
    popularityScore: 86,
    isNewArrival: false,
    primaryImage: IMG_KOREAN_PASTEL,
    secondaryImage: IMG_KOREAN_PASTEL,
    primaryObjectPosition: 'center top',
    secondaryObjectPosition: 'center 35%',
    gallery: [
      {
        id: 'kyoto-1',
        src: IMG_KOREAN_PASTEL,
        alt: 'Kyoto Pastel Chiffon Midi front editorial portrait',
        objectPosition: 'center top',
        caption: 'Pastel Chiffon Drape'
      },
      {
        id: 'kyoto-2',
        src: IMG_KOREAN_PASTEL,
        alt: 'Kyoto Pastel Chiffon Midi sleeve and neckline detail',
        objectPosition: 'center 22%',
        caption: 'Puff Sleeve & Bodice Detail'
      }
    ],
    colors: [
      { name: 'Pastel Lavender Mist', hex: '#D4CCE3', imageFilter: 'none' },
      { name: 'Rosewood Pink', hex: '#E3B0AC', imageFilter: 'hue-rotate(36deg) saturate(1.08)' },
      { name: 'Sky Powder Blue', hex: '#C2D5E6', imageFilter: 'hue-rotate(-24deg) saturate(1.05)' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    fabric: 'Soft Korean Crepe Chiffon',
    lengthNote: 'Midi — 45 inches',
    fitNote: 'Tailored waist with fluid A-line skirt',
    description:
      'An airy sister to our bestselling Seoul edit, tailored in dreamlike pastel chiffon with delicate puff sleeves and a fluid midi skirt ideal for daytime lunches and garden teas.',
    details: [
      'Breathable crepe chiffon with soft jersey lining',
      'Delicate gathered waist flatters every silhouette',
      'Soft pastel hue tailored in limited runs'
    ],
    careInstructions: ['Gentle hand wash cold', 'Hang dry'],
    reviews: []
  },
  {
    id: 'milan-espresso-silk-midi',
    slug: 'milan-espresso-silk-midi',
    name: 'Milan Espresso Silk Midi',
    subtitle: 'Square-neck tailored midi in rich cocoa silk',
    categoryLabel: 'Elegant Collection',
    collections: ['dresses', 'elegant-collection', 'best-sellers'],
    price: 4650,
    popularityScore: 88,
    isNewArrival: false,
    primaryImage: IMG_ROMA_SAGE,
    secondaryImage: IMG_ROMA_SAGE,
    primaryObjectPosition: 'center 12%',
    secondaryObjectPosition: 'center 45%',
    primaryFilter: 'sepia(0.42) saturate(0.85) brightness(0.88)',
    secondaryFilter: 'sepia(0.42) saturate(0.85) brightness(0.88)',
    gallery: [
      {
        id: 'milan-1',
        src: IMG_ROMA_SAGE,
        alt: 'Milan Espresso Silk Midi portrait',
        objectPosition: 'center 12%',
        imageFilter: 'sepia(0.42) saturate(0.85) brightness(0.88)',
        caption: 'Deep Espresso Edit'
      }
    ],
    colors: [
      { name: 'Deep Espresso', hex: '#4A362C', imageFilter: 'sepia(0.42) saturate(0.85) brightness(0.88)' },
      { name: 'Sage Olive', hex: '#4F5A42', imageFilter: 'none' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Matte Silk Crepe',
    lengthNote: 'Midi — 48 inches',
    fitNote: 'Structured bodice, flared skirt',
    description:
      'Autumnal warmth meets sculptural tailoring. Rendered in rich espresso silk with signature puff sleeves and a softly flared skirt.',
    details: [
      'Square neckline framing collarbones delicately',
      'Concealed back zip & lined interior',
      'Two deep side pockets'
    ],
    careInstructions: ['Dry clean or cold hand wash'],
    reviews: []
  },
  {
    id: 'medina-onyx-modest-maxi',
    slug: 'medina-onyx-modest-maxi',
    name: 'Medina Onyx Modest Maxi',
    subtitle: 'Jet-black belted modest gown with bishop sleeves',
    categoryLabel: 'Dresses',
    collections: ['dresses', 'elegant-collection', 'best-sellers', 'sale'],
    price: 4750,
    originalPrice: 5600,
    badge: 'SALE',
    popularityScore: 92,
    isNewArrival: false,
    primaryImage: IMG_MODEST_WINE,
    secondaryImage: IMG_MODEST_WINE,
    primaryObjectPosition: 'center 10%',
    secondaryObjectPosition: 'center 45%',
    primaryFilter: 'grayscale(0.94) contrast(1.08) brightness(0.86)',
    secondaryFilter: 'grayscale(0.94) contrast(1.08) brightness(0.86)',
    gallery: [
      {
        id: 'medina-1',
        src: IMG_MODEST_WINE,
        alt: 'Medina Onyx Modest Maxi in Jet Black',
        objectPosition: 'center 10%',
        imageFilter: 'grayscale(0.94) contrast(1.08) brightness(0.86)',
        caption: 'Jet Black Modest Edition'
      }
    ],
    colors: [
      { name: 'Jet Black', hex: '#1B1B1B', imageFilter: 'grayscale(0.94) contrast(1.08) brightness(0.86)' },
      { name: 'Burgundy Wine', hex: '#54141B', imageFilter: 'none' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Fluid Matte Silk Satin',
    lengthNote: 'Full maxi — 55 inches',
    fitNote: 'Relaxed modest drape with matching waist sash',
    description:
      'Timeless modest minimalism in deep onyx black. Features full bishop sleeves with buttoned cuffs, generous A-line flare, and an optional waist tie.',
    details: [
      'Hijab-friendly high neckline',
      'Opaque matte sheen suitable for both evening and formal wear',
      'Includes matching sash belt'
    ],
    careInstructions: ['Gentle hand wash cold', 'Steam lightly'],
    reviews: []
  },
  {
    id: 'amalfi-sand-linen-sundress',
    slug: 'amalfi-sand-linen-sundress',
    name: 'Amalfi Warm Sand Sundress',
    subtitle: 'Breezy summer cotton-linen tiered day dress',
    categoryLabel: 'Casual Wear',
    collections: ['casual-wear', 'summer-collection', 'dresses'],
    price: 3600,
    popularityScore: 84,
    isNewArrival: false,
    primaryImage: IMG_IVORY_SUMMER,
    secondaryImage: IMG_IVORY_SUMMER,
    primaryObjectPosition: 'center 12%',
    secondaryObjectPosition: 'center 48%',
    primaryFilter: 'sepia(0.20) brightness(0.96)',
    secondaryFilter: 'sepia(0.20) brightness(0.96)',
    gallery: [
      {
        id: 'amalfi-1',
        src: IMG_IVORY_SUMMER,
        alt: 'Amalfi Warm Sand Sundress in sunlit courtyard',
        objectPosition: 'center 12%',
        imageFilter: 'sepia(0.20) brightness(0.96)',
        caption: 'Warm Sand Cotton-Linen'
      }
    ],
    colors: [
      { name: 'Warm Sand', hex: '#DFD2BE', imageFilter: 'sepia(0.20) brightness(0.96)' },
      { name: 'Crisp Ivory', hex: '#F3EFE6', imageFilter: 'none' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    fabric: 'Natural Slub Cotton-Linen',
    lengthNote: 'Midi — 47 inches',
    fitNote: 'Relaxed summer fit',
    description:
      'Designed for golden-hour strolls and weekend brunches, blending airy tiered pleats with crisp square-neck tailoring in warm oat sand.',
    details: [
      'Breathable natural fibers ideal for warm Pakistani summers',
      'Elasticated ruffle sleeves and side pockets',
      'Soft cotton inner lining'
    ],
    careInstructions: ['Cold machine wash gentle', 'Air dry'],
    reviews: []
  },
  {
    id: 'verona-rose-satin-evening',
    slug: 'verona-rose-satin-evening-dress',
    name: 'Verona Rose Satin Evening Dress',
    subtitle: 'Draped cowl-neck satin gown in muted rose',
    categoryLabel: 'Elegant Collection',
    collections: ['new-arrivals', 'elegant-collection', 'dresses', 'sale'],
    price: 5300,
    originalPrice: 6400,
    badge: 'SALE',
    popularityScore: 89,
    isNewArrival: true,
    primaryImage: IMG_CHAMPAGNE_SATIN,
    secondaryImage: IMG_CHAMPAGNE_SATIN,
    primaryObjectPosition: 'center 12%',
    secondaryObjectPosition: 'center 45%',
    primaryFilter: 'sepia(0.16) hue-rotate(-24deg) saturate(1.18)',
    secondaryFilter: 'sepia(0.16) hue-rotate(-24deg) saturate(1.18)',
    gallery: [
      {
        id: 'verona-1',
        src: IMG_CHAMPAGNE_SATIN,
        alt: 'Verona Rose Satin Evening Dress',
        objectPosition: 'center 12%',
        imageFilter: 'sepia(0.16) hue-rotate(-24deg) saturate(1.18)',
        caption: 'Dusty Rose Satin'
      }
    ],
    colors: [
      { name: 'Rosewood Champagne', hex: '#DFB6B0', imageFilter: 'sepia(0.16) hue-rotate(-24deg) saturate(1.18)' },
      { name: 'Classic Champagne', hex: '#DFC9AE', imageFilter: 'none' }
    ],
    sizes: ['XS', 'S', 'M', 'L'],
    fabric: 'Double-Faced Duchess Satin',
    lengthNote: 'Full evening — 56 inches',
    fitNote: 'Bias-cut fluid drape',
    description:
      'A romantic rose-gold twist on our classic cowl evening silhouette, tailored to catch soft candlelight at weddings and formal dinners.',
    details: [
      'Draped cowl neckline with sculpted waist pleats',
      'Subtle side-front walking slit',
      'Silky interior finish'
    ],
    careInstructions: ['Dry clean recommended'],
    reviews: []
  },
  {
    id: 'seoul-blush-peasant-top',
    slug: 'seoul-blush-smocked-blouse',
    name: 'Seoul Blush Smocked Top',
    subtitle: 'Romantic ruffled-sleeve blouse in pastel rose mist',
    categoryLabel: 'Casual Wear',
    collections: ['casual-wear', 'korean-inspired', 'summer-collection'],
    price: 2950,
    originalPrice: 3500,
    badge: 'SALE',
    popularityScore: 85,
    isNewArrival: false,
    primaryImage: IMG_HERO_GRACE,
    secondaryImage: IMG_HERO_GRACE,
    primaryObjectPosition: '60% top',
    secondaryObjectPosition: '60% 25%',
    primaryFilter: 'sepia(0.15) hue-rotate(-20deg) brightness(0.99)',
    secondaryFilter: 'sepia(0.15) hue-rotate(-20deg) brightness(0.99)',
    gallery: [
      {
        id: 'top-1',
        src: IMG_HERO_GRACE,
        alt: 'Seoul Blush Smocked Top editorial view',
        objectPosition: '60% top',
        imageFilter: 'sepia(0.15) hue-rotate(-20deg) brightness(0.99)',
        caption: 'Soft Blush Edition'
      }
    ],
    colors: [
      { name: 'Pastel Rose Mist', hex: '#EAD2CD', imageFilter: 'sepia(0.15) hue-rotate(-20deg) brightness(0.99)' },
      { name: 'Ivory Cream', hex: '#F6F2EA', imageFilter: 'none' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Korean Silk Chiffon',
    lengthNote: 'Waist length — 21 inches',
    fitNote: 'Flexible smocked fit',
    description:
      'Pairs effortlessly with tailored black trousers, high-rise denim, or satin skirts for a soft Korean-inspired everyday look.',
    details: [
      'Tiered sheer chiffon balloon sleeves',
      'Elasticated smocked bodice with peplum ruffle',
      'Lined front and back'
    ],
    careInstructions: ['Cold hand wash', 'Air dry'],
    reviews: []
  },
  {
    id: 'seoul-pearl-tulle-bridal',
    slug: 'seoul-pearl-tulle-bridal-gown',
    name: 'Seoul Pearl Tulle Bridal Gown',
    subtitle: 'Hand-beaded pearl tulle & sheer floral lace bridal dress',
    categoryLabel: 'Korean Bridal',
    collections: ['korean-bridal', 'korean-inspired', 'dresses', 'elegant-collection', 'new-arrivals'],
    price: 14500,
    badge: 'NEW',
    popularityScore: 99,
    isNewArrival: true,
    primaryImage: IMG_BRIDAL_PEARL_TULLE,
    secondaryImage: IMG_BRIDAL_PEARL_TULLE,
    primaryObjectPosition: 'center top',
    secondaryObjectPosition: 'center 26%',
    gallery: [
      {
        id: 'kr-bridal-pearl-1',
        src: IMG_BRIDAL_PEARL_TULLE,
        alt: 'Seoul Pearl Tulle Bridal Gown full length portrait',
        objectPosition: 'center top',
        caption: 'Cathedral Pearl Tulle Skirt'
      },
      {
        id: 'kr-bridal-pearl-2',
        src: IMG_BRIDAL_PEARL_TULLE,
        alt: 'Seoul Pearl Tulle Bridal Gown floral lace bodice and pearl sleeves',
        objectPosition: 'center 22%',
        caption: 'Hand-Beaded Lace Bodice'
      }
    ],
    colors: [
      { name: 'Bridal Ivory Pearl', hex: '#F7F3EA', imageFilter: 'none' },
      { name: 'Soft Champagne Mist', hex: '#EADCC9', imageFilter: 'sepia(0.16) brightness(0.98)' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
    fabric: 'French Ivory Tulle with Hand-Sewn Pearls & Guipure Lace',
    lengthNote: 'Full bridal train — 58 inches from shoulder',
    fitNote: 'Structured corset inner bodice with fluid pleated A-line skirt',
    description:
      'A signature Seoul bridal couture gown crafted with sheer illusion lace sleeves dusted in freshwater-finish micro pearls, an embroidered floral corset bodice, and an airy pleated tulle skirt.',
    details: [
      'Hand-scattered micro pearls along sheer illusion neckline and sleeves',
      'Built-in boned satin lining for complete opaque comfort',
      'Delicate covered-button back closure with flowing train',
      'Includes matching sheer cathedral tulle veil'
    ],
    careInstructions: [
      'Specialist bridal dry clean only',
      'Store flat or on wide padded bridal hanger in breathable garment bag'
    ],
    reviews: [
      {
        id: 'rev-kr-bridal-1',
        author: 'Eman Bukhari',
        city: 'Islamabad',
        rating: 5,
        date: '29 Nov 2026',
        title: 'Pure Korean drama nikah elegance',
        comment:
          'Wore this for my daytime nikah ceremony—the pearl tulle detailing sparkles gently in sunlight without feeling heavy at all.',
        sizePurchased: 'S',
        verified: true
      }
    ]
  },
  {
    id: 'cheongdam-silk-bridal',
    slug: 'cheongdam-ivory-silk-bridal-dress',
    name: 'Cheongdam Ivory Silk Bridal',
    subtitle: 'Minimalist square-neck puff-sleeve Seoul satin wedding gown',
    categoryLabel: 'Korean Bridal',
    collections: ['korean-bridal', 'korean-inspired', 'dresses', 'elegant-collection', 'best-sellers'],
    price: 12800,
    badge: 'BEST SELLER',
    popularityScore: 98,
    isNewArrival: true,
    primaryImage: IMG_BRIDAL_SILK_SATIN,
    secondaryImage: IMG_BRIDAL_SILK_SATIN,
    primaryObjectPosition: 'center top',
    secondaryObjectPosition: 'center 25%',
    gallery: [
      {
        id: 'kr-bridal-silk-1',
        src: IMG_BRIDAL_SILK_SATIN,
        alt: 'Cheongdam Ivory Silk Bridal full length portrait',
        objectPosition: 'center top',
        caption: 'Sculpted Seoul Silk Train'
      },
      {
        id: 'kr-bridal-silk-2',
        src: IMG_BRIDAL_SILK_SATIN,
        alt: 'Cheongdam Ivory Silk Bridal square neckline and puff sleeves',
        objectPosition: 'center 20%',
        caption: 'Square Neckline & Silk Drape'
      }
    ],
    colors: [
      { name: 'Pure Ivory Silk', hex: '#F6F2E9', imageFilter: 'none' },
      { name: 'Warm Pearl Cream', hex: '#ECE2D0', imageFilter: 'sepia(0.14) brightness(0.98)' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
    fabric: 'Heavyweight Korean Duchess Silk Satin (double lined)',
    lengthNote: 'Full bridal silhouette — 57 inches with sweep train',
    fitNote: 'Tailored bodice with softly fluted A-line-mermaid skirt',
    description:
      'Inspired by minimalist Cheongdam-dong bridal salons, this luminous ivory duchess silk gown features an architectural square neckline, sculpted puff sleeves, and a graceful sweep train.',
    details: [
      'Architectural square neckline with cross-draped waist pleats',
      'Voluminous silk puff sleeves tailored for timeless portraits',
      'Double-lined matte satin finish with concealed back zip'
    ],
    careInstructions: [
      'Professional dry clean only',
      'Low steam from inside before wear'
    ],
    reviews: [
      {
        id: 'rev-kr-bridal-2',
        author: 'Sana Tariq',
        city: 'Lahore',
        rating: 5,
        date: '27 Nov 2026',
        title: 'Cleanest luxury silhouette',
        comment:
          'No heavy stones, just pure luxury silk structure. Looked straight out of a Seoul bridal studio.',
        sizePurchased: 'M',
        verified: true
      }
    ]
  },
  {
    id: 'gangnam-chantilly-lace-bridal',
    slug: 'gangnam-chantilly-lace-bridal-gown',
    name: 'Gangnam Chantilly Lace Gown',
    subtitle: 'Off-shoulder floral Chantilly lace & organza Korean wedding dress',
    categoryLabel: 'Korean Bridal',
    collections: ['korean-bridal', 'korean-inspired', 'dresses', 'elegant-collection', 'new-arrivals'],
    price: 13900,
    badge: 'NEW',
    popularityScore: 96,
    isNewArrival: true,
    primaryImage: IMG_BRIDAL_LACE_OFFSHOULDER,
    secondaryImage: IMG_BRIDAL_LACE_OFFSHOULDER,
    primaryObjectPosition: 'center top',
    secondaryObjectPosition: 'center 24%',
    gallery: [
      {
        id: 'kr-bridal-lace-1',
        src: IMG_BRIDAL_LACE_OFFSHOULDER,
        alt: 'Gangnam Chantilly Lace Gown full editorial view',
        objectPosition: 'center top',
        caption: 'Chantilly Lace & Layered Organza'
      },
      {
        id: 'kr-bridal-lace-2',
        src: IMG_BRIDAL_LACE_OFFSHOULDER,
        alt: 'Gangnam Chantilly Lace Gown off-shoulder sweetheart bodice detail',
        objectPosition: 'center 22%',
        caption: 'Off-Shoulder Lace Bodice'
      }
    ],
    colors: [
      { name: 'Chantilly Ivory', hex: '#F5EFE4', imageFilter: 'none' },
      { name: 'Blush Whisper', hex: '#F0DFD8', imageFilter: 'sepia(0.12) hue-rotate(-14deg) brightness(0.99)' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'French Chantilly Floral Lace over Silk Organza Tiers',
    lengthNote: 'Full gown — 57 inches from shoulder',
    fitNote: 'Structured sweetheart bodice with cascading asymmetrical skirt',
    description:
      'Soft romantic lace meets fluid organza layers. Designed with an off-shoulder Chantilly lace neckline, three-quarter sheer sleeves, and delicate botanical appliqués drifting down an airy A-line skirt.',
    details: [
      'Scalloped off-shoulder Chantilly floral lace collar',
      'Three-quarter sheer lace sleeves for effortless grace',
      'Asymmetrical handkerchief silk-organza skirt overlay'
    ],
    careInstructions: [
      'Specialist bridal dry clean only',
      'Handle delicate lace with care'
    ],
    reviews: []
  },
  {
    id: 'hannam-champagne-bridal',
    slug: 'hannam-champagne-organza-bridal',
    name: 'Hannam Champagne Bridal Gown',
    subtitle: 'Botanical embroidered Korean couture dress with sheer organza bolero',
    categoryLabel: 'Korean Bridal',
    collections: ['korean-bridal', 'korean-inspired', 'dresses', 'elegant-collection', 'new-arrivals'],
    price: 15600,
    badge: 'NEW',
    popularityScore: 97,
    isNewArrival: true,
    primaryImage: IMG_BRIDAL_CHAMPAGNE_COUTURE,
    secondaryImage: IMG_BRIDAL_CHAMPAGNE_COUTURE,
    primaryObjectPosition: 'center top',
    secondaryObjectPosition: 'center 25%',
    gallery: [
      {
        id: 'kr-bridal-hannam-1',
        src: IMG_BRIDAL_CHAMPAGNE_COUTURE,
        alt: 'Hannam Champagne Bridal Gown with organza bolero jacket',
        objectPosition: 'center top',
        caption: 'Champagne Couture & Bolero'
      },
      {
        id: 'kr-bridal-hannam-2',
        src: IMG_BRIDAL_CHAMPAGNE_COUTURE,
        alt: 'Hannam Champagne Bridal Gown embroidered lace sleeves',
        objectPosition: 'center 22%',
        caption: 'Botanical Embroidery Detail'
      }
    ],
    colors: [
      { name: 'Champagne Ivory', hex: '#EDE2CF', imageFilter: 'none' },
      { name: 'Moonlight White', hex: '#F6F4EF', imageFilter: 'saturate(0.4) brightness(1.04)' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Hand-Embroidered Botanical Tulle & Sheer Silk Organza Bolero',
    lengthNote: 'Full couture gown — 58 inches',
    fitNote: 'Two-piece removable organza bolero over scalloped bridal gown',
    description:
      'Blending hanbok-inspired high-collar grace with tiered champagne bridal tulle, the Hannam Couture Gown includes a detachable sheer organza bolero with embroidered cuffs and cascading layered tiers.',
    details: [
      'Detachable sheer silk-organza modest bridal bolero jacket',
      'Hand-embroidered botanical lace across bodice and layered tiers',
      'Full champagne satin lining with subtle volume crinoline'
    ],
    careInstructions: [
      'Specialist bridal dry clean only',
      'Steam organza bolero separately on low heat'
    ],
    reviews: []
  },
  {
    id: 'istanbul-pearl-satin-hijab-bridal',
    slug: 'istanbul-pearl-satin-hijab-bridal-gown',
    name: 'Istanbul Pearl Satin Hijab Gown',
    subtitle: 'High-collar duchess satin Turkish wedding dress with matching hijab & veil',
    categoryLabel: 'Turkish Hijab Bridal',
    collections: ['turkish-bridal', 'dresses', 'elegant-collection', 'new-arrivals', 'best-sellers'],
    price: 15200,
    badge: 'NEW',
    popularityScore: 98,
    isNewArrival: true,
    primaryImage: IMG_TR_BRIDAL_PEARL_SATIN,
    secondaryImage: IMG_TR_BRIDAL_PEARL_SATIN,
    primaryObjectPosition: 'center top',
    secondaryObjectPosition: 'center 22%',
    gallery: [
      {
        id: 'tr-pearl-1',
        src: IMG_TR_BRIDAL_PEARL_SATIN,
        alt: 'Istanbul Pearl Satin Hijab Gown full length modest bridal portrait',
        objectPosition: 'center top',
        caption: 'Duchess Satin & Cathedral Veil'
      },
      {
        id: 'tr-pearl-2',
        src: IMG_TR_BRIDAL_PEARL_SATIN,
        alt: 'Istanbul Pearl Satin Hijab Gown pearl sleeve and silk hijab styling',
        objectPosition: 'center 18%',
        caption: 'Pearl Bishop Sleeves & Silk Hijab'
      }
    ],
    colors: [
      { name: 'Turkish Bridal Ivory', hex: '#F6F2E8', imageFilter: 'none' },
      { name: 'Warm Cream Pearl', hex: '#EDE2CE', imageFilter: 'sepia(0.14) brightness(0.98)' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
    fabric: 'Heavyweight Turkish Duchess Satin with Pearl-Dusted Sleeves & Matching Silk Hijab',
    lengthNote: 'Full modest bridal train — 59 inches with cathedral veil',
    fitNote: 'Structured opaque modest bodice with flowing pleated A-line skirt',
    description:
      'Tailored after iconic Istanbul modest bridal ateliers, this luminous ivory duchess satin wedding gown pairs a regal high collar and micro-pearl bishop sleeves with a seamlessly matched silk hijab and pearl-edged cathedral tulle veil.',
    details: [
      'Includes matching ivory silk under-cap, draped bridal hijab, and cathedral tulle veil',
      'Hand-beaded freshwater-finish micro pearls across bishop sleeves and cuffs',
      '100% opaque double-layered satin bodice with concealed back zipper',
      'Full modest coverage at collar, wrists, and sweeping floor hem'
    ],
    careInstructions: [
      'Specialist bridal dry clean only',
      'Steam tulle veil gently on low temperature'
    ],
    reviews: [
      {
        id: 'rev-tr-bridal-1',
        author: 'Zainab Farooq',
        city: 'Lahore',
        rating: 5,
        date: '01 Dec 2026',
        title: 'Dream Turkish nikah dress with hijab included',
        comment:
          'Finding a truly modest bridal gown where the hijab fabric matches the exact ivory satin tone is impossible until now. Looks regal and zero need for extra inner slips.',
        sizePurchased: 'M',
        verified: true
      }
    ]
  },
  {
    id: 'bosphorus-ottoman-lace-hijab-bridal',
    slug: 'bosphorus-ottoman-lace-hijab-bridal',
    name: 'Bosphorus Ottoman Lace Hijab Gown',
    subtitle: 'Full-sleeve French Chantilly lace Turkish bridal gown with pearl hijab band',
    categoryLabel: 'Turkish Hijab Bridal',
    collections: ['turkish-bridal', 'dresses', 'elegant-collection', 'best-sellers'],
    price: 16400,
    badge: 'BEST SELLER',
    popularityScore: 99,
    isNewArrival: true,
    primaryImage: IMG_TR_BRIDAL_OTTOMAN_LACE,
    secondaryImage: IMG_TR_BRIDAL_OTTOMAN_LACE,
    primaryObjectPosition: 'center top',
    secondaryObjectPosition: 'center 22%',
    gallery: [
      {
        id: 'tr-lace-1',
        src: IMG_TR_BRIDAL_OTTOMAN_LACE,
        alt: 'Bosphorus Ottoman Lace Hijab Gown full lace ballgown train',
        objectPosition: 'center top',
        caption: 'Ottoman Chantilly Lace Ballgown'
      },
      {
        id: 'tr-lace-2',
        src: IMG_TR_BRIDAL_OTTOMAN_LACE,
        alt: 'Bosphorus Ottoman Lace Hijab Gown high collar and pearl tiara hijab',
        objectPosition: 'center 18%',
        caption: 'High Collar & Pearl Crown Hijab'
      }
    ],
    colors: [
      { name: 'Ottoman Ivory Lace', hex: '#F5EFE3', imageFilter: 'none' },
      { name: 'Soft Alabaster', hex: '#F7F5F0', imageFilter: 'saturate(0.65) brightness(1.03)' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL', '2XL'],
    fabric: 'Ottoman Motif French Chantilly Lace over Full Opaque Satin Lining',
    lengthNote: 'Cathedral bridal ballgown — 60 inches with scalloped lace train',
    fitNote: 'Tailored waist with full A-line ballgown volume',
    description:
      'Inspired by grand Bosphorus wedding halls, this ornate full-sleeve Turkish hijab wedding gown features a modest Mandarin collar, intricate Ottoman botanical guipure lace throughout the skirt, and a matching satin hijab paired with a delicate pearl crown band.',
    details: [
      'Includes matching ivory satin hijab and handcrafted pearl bridal headband',
      'Scalloped Chantilly lace hemline with built-in lightweight crinoline',
      'Full-length lined lace sleeves with covered bridal buttons at wrists'
    ],
    careInstructions: [
      'Specialist bridal dry clean only',
      'Hang on padded bridal hanger away from moisture'
    ],
    reviews: [
      {
        id: 'rev-tr-bridal-2',
        author: 'Mahnoor Siddiqui',
        city: 'Islamabad',
        rating: 5,
        date: '30 Nov 2026',
        title: 'Authentic Turkish modest bridal couture',
        comment:
          'The lace embroidery looks museum-grade and the Mandarin collar sits so gracefully with the hijab.',
        sizePurchased: 'S',
        verified: true
      }
    ]
  },
  {
    id: 'galata-champagne-cape-hijab-bridal',
    slug: 'galata-champagne-cape-hijab-bridal',
    name: 'Galata Champagne Cape Hijab Gown',
    subtitle: 'Crystal-embroidered Turkish crepe gown with floor-length bridal cape & hijab',
    categoryLabel: 'Turkish Hijab Bridal',
    collections: ['turkish-bridal', 'dresses', 'elegant-collection', 'new-arrivals'],
    price: 14900,
    badge: 'NEW',
    popularityScore: 96,
    isNewArrival: true,
    primaryImage: IMG_TR_BRIDAL_CHAMPAGNE_CAPE,
    secondaryImage: IMG_TR_BRIDAL_CHAMPAGNE_CAPE,
    primaryObjectPosition: 'center top',
    secondaryObjectPosition: 'center 22%',
    gallery: [
      {
        id: 'tr-cape-1',
        src: IMG_TR_BRIDAL_CHAMPAGNE_CAPE,
        alt: 'Galata Champagne Cape Hijab Gown flowing chiffon bridal cape',
        objectPosition: 'center top',
        caption: 'Floor-Length Bridal Cape Drape'
      },
      {
        id: 'tr-cape-2',
        src: IMG_TR_BRIDAL_CHAMPAGNE_CAPE,
        alt: 'Galata Champagne Cape Hijab Gown bodice embroidery and hijab',
        objectPosition: 'center 18%',
        caption: 'Hand-Beaded Bodice & Champagne Hijab'
      }
    ],
    colors: [
      { name: 'Champagne Silk', hex: '#EDE0C8', imageFilter: 'none' },
      { name: 'Antique Ivory', hex: '#F4EFE4', imageFilter: 'saturate(0.55) brightness(1.04)' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Heavy Korean-Turkish Crepe with Hand-Beaded Bodice & Sheer Chiffon Cape',
    lengthNote: 'Full gown — 58 inches; trailing chiffon shoulder cape',
    fitNote: 'Graceful column-A silhouette with flowing shoulder cape',
    description:
      'Designed for modern modest brides in Pakistan and Turkey alike, the Galata Gown pairs tonal champagne pearl-and-crystal bodice embroidery with a sweeping shoulder chiffon cape, beaded cuffs, and a luminous satin hijab.',
    details: [
      'Includes matching champagne silk crepe hijab and jeweled headband trim',
      'Detachable floor-length sheer chiffon shoulder cape',
      'Tonal botanical beadwork across upper bodice and bishop cuffs'
    ],
    careInstructions: [
      'Specialist bridal dry clean only',
      'Steam cape lightly from reverse side'
    ],
    reviews: []
  },
  {
    id: 'antalya-pleated-organza-hijab-bridal',
    slug: 'antalya-pleated-organza-hijab-bridal',
    name: 'Antalya Pleated Organza Hijab Gown',
    subtitle: 'Guipure lace high-neck Turkish wedding dress with flared cuffs & chiffon hijab',
    categoryLabel: 'Turkish Hijab Bridal',
    collections: ['turkish-bridal', 'dresses', 'elegant-collection', 'new-arrivals'],
    price: 13600,
    badge: 'NEW',
    popularityScore: 95,
    isNewArrival: true,
    primaryImage: IMG_TR_BRIDAL_IVORY_TULLE,
    secondaryImage: IMG_TR_BRIDAL_IVORY_TULLE,
    primaryObjectPosition: 'center top',
    secondaryObjectPosition: 'center 22%',
    gallery: [
      {
        id: 'tr-pleated-1',
        src: IMG_TR_BRIDAL_IVORY_TULLE,
        alt: 'Antalya Pleated Organza Hijab Gown full sun-pleated skirt',
        objectPosition: 'center top',
        caption: 'Sun-Pleated Organza & Flared Cuffs'
      },
      {
        id: 'tr-pleated-2',
        src: IMG_TR_BRIDAL_IVORY_TULLE,
        alt: 'Antalya Pleated Organza Hijab Gown high-neck guipure lace and chiffon hijab',
        objectPosition: 'center 18%',
        caption: 'Guipure Lace Neckline & Chiffon Hijab'
      }
    ],
    colors: [
      { name: 'Cream Ivory', hex: '#F7F3EA', imageFilter: 'none' },
      { name: 'Warm Sand Mist', hex: '#E9DCC8', imageFilter: 'sepia(0.16) brightness(0.97)' }
    ],
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    fabric: 'Guipure Botanical Lace Bodice & Fine Sun-Pleated Silk Organza Skirt',
    lengthNote: 'Full gown — 57 inches with soft tulle veil',
    fitNote: 'Lightweight flowing pleats ideal for daytime nikah & garden weddings',
    description:
      'Airy Turkish romanticism for sunlit nikah ceremonies. Features an intricate scalloped high-neck guipure lace bodice, bell-flared chiffon cuffs, and a knife-pleated silk organza skirt paired with a breathable ivory chiffon hijab and trailing veil.',
    details: [
      'Includes matching cream-ivory chiffon bridal hijab and soft tulle veil',
      'Fine sun-pleated organza skirt with double opaque silk-voile lining',
      'Romantic bell-flared chiffon sleeve cuffs over full modest lining'
    ],
    careInstructions: [
      'Specialist dry clean only; preserve knife pleats on hanger'
    ],
    reviews: []
  }
];

export const RUNWAY_LOOKS: RunwayLook[] = [
  {
    lookNumber: '01',
    productId: 'urban-muse-dress',
    image: IMG_IVORY_SUMMER,
    objectPosition: 'center top'
  },
  {
    lookNumber: '02',
    productId: 'alhambra-wine-modest-maxi',
    image: IMG_MODEST_WINE,
    objectPosition: 'center top'
  },
  {
    lookNumber: '03',
    productId: 'roma-silk-dress',
    image: IMG_ROMA_SAGE,
    objectPosition: 'center top'
  },
  {
    lookNumber: '04',
    productId: 'medina-onyx-modest-maxi',
    image: IMG_MODEST_WINE,
    imageFilter: 'grayscale(0.94) contrast(1.08) brightness(0.86)',
    objectPosition: 'center top'
  },
  {
    lookNumber: '05',
    productId: 'seoul-blush-floral-wrap',
    image: IMG_KOREAN_FLORAL,
    objectPosition: 'center top'
  },
  {
    lookNumber: '06',
    productId: 'lumiere-champagne-cowl-gown',
    image: IMG_CHAMPAGNE_SATIN,
    objectPosition: 'center top'
  },
  {
    lookNumber: '07',
    productId: 'kyoto-pastel-rose-midi',
    image: IMG_KOREAN_PASTEL,
    objectPosition: 'center top'
  },
  {
    lookNumber: '08',
    productId: 'verona-rose-satin-evening',
    image: IMG_CHAMPAGNE_SATIN,
    imageFilter: 'sepia(0.16) hue-rotate(-24deg) saturate(1.18)',
    objectPosition: 'center top'
  }
];

export function formatPKR(amount: number): string {
  return `Rs.${amount.toLocaleString('en-PK', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2
  })}`;
}
