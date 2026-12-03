export type CollectionId =
  | 'all'
  | 'new-arrivals'
  | 'best-sellers'
  | 'dresses'
  | 'korean-inspired'
  | 'korean-bridal'
  | 'turkish-bridal'
  | 'casual-wear'
  | 'elegant-collection'
  | 'summer-collection'
  | 'sale';

export type SizeOption = 'XS' | 'S' | 'M' | 'L' | 'XL' | '2XL';

export interface ColorVariant {
  name: string;
  hex: string;
  imageFilter?: string;
}

export interface ProductGalleryItem {
  id: string;
  src: string;
  alt: string;
  objectPosition?: string;
  imageFilter?: string;
  caption?: string;
}

export interface ProductReview {
  id: string;
  author: string;
  city: string;
  rating: number;
  date: string;
  title: string;
  comment: string;
  sizePurchased: SizeOption;
  verified: boolean;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  subtitle: string;
  categoryLabel: string;
  collections: CollectionId[];
  price: number;
  originalPrice?: number;
  badge?: 'SALE' | 'NEW' | 'BEST SELLER';
  popularityScore: number;
  isNewArrival: boolean;
  primaryImage: string;
  secondaryImage: string;
  primaryObjectPosition?: string;
  secondaryObjectPosition?: string;
  primaryFilter?: string;
  secondaryFilter?: string;
  gallery: ProductGalleryItem[];
  colors: ColorVariant[];
  sizes: SizeOption[];
  fabric: string;
  lengthNote: string;
  fitNote: string;
  description: string;
  details: string[];
  careInstructions: string[];
  reviews: ProductReview[];
}

export interface RunwayLook {
  lookNumber: string;
  productId: string;
  image: string;
  imageFilter?: string;
  objectPosition?: string;
}

export interface CartItem {
  key: string;
  productId: string;
  name: string;
  slug: string;
  image: string;
  imageFilter?: string;
  color: string;
  colorHex: string;
  size: SizeOption;
  price: number;
  originalPrice?: number;
  quantity: number;
}

export interface OrderRecord {
  orderId: string;
  createdAt: string;
  customerName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  paymentMethod: 'COD' | 'CARD';
  items: CartItem[];
  subtotal: number;
  shipping: number;
  total: number;
  status: 'Confirmed — Preparing Shipment' | 'Dispatched via Courier' | 'Delivered';
}

export type PageView = 'home' | 'shop' | 'product' | 'checkout';

export type InfoModalSlug =
  | 'about'
  | 'contact'
  | 'shipping'
  | 'returns'
  | 'faqs'
  | 'privacy'
  | 'size-guide'
  | 'style-quiz'
  | null;
