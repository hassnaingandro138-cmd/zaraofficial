import React, { useEffect, useRef, useState } from 'react';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut, ShoppingBag, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  PRODUCTS,
  formatPKR,
  IMG_HERO_GRACE,
  IMG_ROMA_SAGE,
  IMG_BRIDAL_PEARL_TULLE,
  IMG_BRIDAL_SILK_SATIN,
  IMG_BRIDAL_LACE_OFFSHOULDER,
  IMG_BRIDAL_CHAMPAGNE_COUTURE,
  IMG_TR_BRIDAL_PEARL_SATIN,
  IMG_TR_BRIDAL_OTTOMAN_LACE,
  IMG_TR_BRIDAL_CHAMPAGNE_CAPE,
  IMG_TR_BRIDAL_IVORY_TULLE,
  IMG_CHAMPAGNE_SATIN,
  IMG_MODEST_WINE,
  IMG_IVORY_SUMMER,
  IMG_KOREAN_FLORAL,
  IMG_KOREAN_PASTEL
} from '../data/products';
import { FashionImage } from './FashionImage';
import { gsap, prefersReducedMotion } from '../utils/gsap';
import { buildProductWhatsAppUrl } from '../utils/whatsapp';

interface LookbookItem {
  id: string;
  productId: string;
  title: string;
  category: 'korean-bridal' | 'turkish-bridal' | 'runway-silk' | 'linen-casual';
  categoryLabel: string;
  image: string;
  objectPosition: string;
  description: string;
  fabric: string;
  price: number;
}

const LOOKBOOK_ITEMS: LookbookItem[] = [
  {
    id: 'look-1',
    productId: 'seoul-pearl-tulle-bridal-gown',
    title: 'Seoul Pearl Tulle Bridal Gown',
    category: 'korean-bridal',
    categoryLabel: 'Korean Bridal Couture',
    image: IMG_BRIDAL_PEARL_TULLE,
    objectPosition: 'center top',
    description: 'French illusion tulle with hand-sewn micro-pearls and matching cathedral veil.',
    fabric: 'French Ivory Tulle & Micro-Pearls',
    price: 14500
  },
  {
    id: 'look-2',
    productId: 'istanbul-pearl-satin-hijab-bridal-gown',
    title: 'Istanbul Pearl Satin Hijab Gown',
    category: 'turkish-bridal',
    categoryLabel: 'Turkish Hijab Bridal',
    image: IMG_TR_BRIDAL_PEARL_SATIN,
    objectPosition: 'center top',
    description: 'High-collar royal duchess satin gown with micro-pearl bishop sleeves and silk hijab.',
    fabric: 'Turkish Duchess Satin & Guipure Lace',
    price: 15200
  },
  {
    id: 'look-3',
    productId: 'roma-silk-dress',
    title: 'Roma Dress in Short Silk',
    category: 'runway-silk',
    categoryLabel: 'Runway Silk',
    image: IMG_ROMA_SAGE,
    objectPosition: 'center top',
    description: 'Architectural square neckline with gathered puff sleeves in matte Korean silk crepe.',
    fabric: 'Matte Korean Silk Crepe',
    price: 4500
  },
  {
    id: 'look-4',
    productId: 'bosphorus-ottoman-lace-hijab-bridal',
    title: 'Bosphorus Ottoman Lace Hijab Gown',
    category: 'turkish-bridal',
    categoryLabel: 'Turkish Hijab Bridal',
    image: IMG_TR_BRIDAL_OTTOMAN_LACE,
    objectPosition: 'center top',
    description: 'Full-sleeve French Chantilly lace ballgown with high collar and pearl tiara band.',
    fabric: 'Ottoman Ivory Chantilly Lace',
    price: 16400
  },
  {
    id: 'look-5',
    productId: 'cheongdam-ivory-silk-bridal-dress',
    title: 'Cheongdam Ivory Silk Bridal',
    category: 'korean-bridal',
    categoryLabel: 'Korean Bridal Couture',
    image: IMG_BRIDAL_SILK_SATIN,
    objectPosition: 'center top',
    description: 'Minimalist Seoul architectural square-neck gown in heavyweight duchess silk.',
    fabric: 'Heavyweight Korean Duchess Silk',
    price: 12800
  },
  {
    id: 'look-6',
    productId: 'galata-champagne-cape-hijab-bridal',
    title: 'Galata Champagne Cape Hijab Gown',
    category: 'turkish-bridal',
    categoryLabel: 'Turkish Hijab Bridal',
    image: IMG_TR_BRIDAL_CHAMPAGNE_CAPE,
    objectPosition: 'center top',
    description: 'Floor-length sheer chiffon bridal cape with crystal embroidery and champagne hijab.',
    fabric: 'Crystal-Beaded Crepe & Chiffon Cape',
    price: 14900
  },
  {
    id: 'look-7',
    productId: 'gangnam-chantilly-lace-bridal-gown',
    title: 'Gangnam Chantilly Lace Gown',
    category: 'korean-bridal',
    categoryLabel: 'Korean Bridal Couture',
    image: IMG_BRIDAL_LACE_OFFSHOULDER,
    objectPosition: 'center top',
    description: 'Off-shoulder French Chantilly floral lace over tiered silk organza.',
    fabric: 'French Floral Lace & Organza',
    price: 13900
  },
  {
    id: 'look-8',
    productId: 'lumiere-champagne-satin-evening-gown',
    title: 'Lumière Champagne Cowl Gown',
    category: 'runway-silk',
    categoryLabel: 'Runway Silk',
    image: IMG_CHAMPAGNE_SATIN,
    objectPosition: 'center top',
    description: 'Double-faced duchess satin bias gown with liquid cowl drape.',
    fabric: 'Double-Faced Duchess Satin',
    price: 6200
  },
  {
    id: 'look-9',
    productId: 'alhambra-wine-silk-modest-maxi',
    title: 'Alhambra Wine Silk Maxi',
    category: 'runway-silk',
    categoryLabel: 'Runway Silk',
    image: IMG_MODEST_WINE,
    objectPosition: 'center top',
    description: 'Heavyweight liquid satin modest gown with buttoned bishop sleeves.',
    fabric: 'Heavyweight Liquid Silk Satin',
    price: 5400
  },
  {
    id: 'look-10',
    productId: 'urban-muse-dress',
    title: 'Urban Muse Dress',
    category: 'linen-casual',
    categoryLabel: 'Summer Linen & Casual',
    image: IMG_IVORY_SUMMER,
    objectPosition: 'center top',
    description: 'Double-lined cotton-silk blend with sculpted puff sleeves and A-line midi skirt.',
    fabric: 'Cotton-Silk Voile Blend',
    price: 3500
  }
];

const CATEGORIES = [
  { id: 'all', label: 'All Collections' },
  { id: 'korean-bridal', label: 'Korean Bridal' },
  { id: 'turkish-bridal', label: 'Turkish Hijab Bridal' },
  { id: 'runway-silk', label: 'Runway Silk' },
  { id: 'linen-casual', label: 'Linen & Casual' }
];

interface InteractiveLookbookModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const InteractiveLookbookModal: React.FC<InteractiveLookbookModalProps> = ({
  isOpen,
  onClose
}) => {
  const { navigateToProduct, addToCart } = useStore();
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isZoomed, setIsZoomed] = useState(false);

  const activeLooks =
    selectedCategory === 'all'
      ? LOOKBOOK_ITEMS
      : LOOKBOOK_ITEMS.filter((item) => item.category === selectedCategory);

  const currentLook = activeLooks[currentIndex] || activeLooks[0];
  const matchingProduct =
    PRODUCTS.find((p) => p.id === currentLook?.productId) || PRODUCTS[0];

  // Keyboard navigation (Escape, Left, Right)
  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') handleNext();
      if (e.key === 'ArrowLeft') handlePrev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, activeLooks.length]);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % activeLooks.length);
    setIsZoomed(false);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + activeLooks.length) % activeLooks.length);
    setIsZoomed(false);
  };

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Interactive Fashion Lookbook"
      className="fixed inset-0 z-[9985] flex flex-col bg-[#1A1A1A] text-white overflow-hidden select-none"
    >
      {/* Top Bar */}
      <header className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#1A1A1A]/90 backdrop-blur-md">
        <div className="flex items-center gap-4">
          <span className="font-editorial text-2xl uppercase tracking-[0.12em] text-[#F7F4EF]">
            ZARA OFICIAL LOOKBOOK
          </span>
          <span className="hidden sm:inline-block px-2.5 py-1 text-[10px] uppercase tracking-widest bg-white/10 text-[#D8B4A6]">
            EDITORIAL ARCHIVE
          </span>
        </div>

        {/* Collection Filter Tabs */}
        <div className="hidden md:flex items-center gap-1.5">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => {
                setSelectedCategory(cat.id);
                setCurrentIndex(0);
              }}
              className={`px-3 py-1.5 text-[10.5px] uppercase tracking-[0.16em] border transition-colors cursor-pointer ${
                selectedCategory === cat.id
                  ? 'border-[#D8B4A6] bg-[#D8B4A6] text-[#1A1A1A] font-medium'
                  : 'border-white/15 text-white/70 hover:text-white'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close lookbook"
          className="w-9 h-9 rounded-full border border-white/20 flex items-center justify-center hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4 text-white" />
        </button>
      </header>

      {/* Main Stage */}
      <div className="relative flex-1 flex flex-col lg:flex-row items-center justify-center overflow-hidden p-4 sm:p-8">
        {/* Prev Button */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous look"
          className="absolute left-4 z-30 w-11 h-11 rounded-full bg-black/60 hover:bg-black/90 border border-white/20 flex items-center justify-center text-white transition-all cursor-pointer"
        >
          <ChevronLeft className="w-5 h-5" />
        </button>

        {/* Main Fashion Photo */}
        <div className="relative h-full max-h-[72vh] aspect-[3/4] overflow-hidden bg-[#262422] shadow-2xl group">
          <div
            className={`w-full h-full transition-transform duration-500 ease-out ${
              isZoomed ? 'scale-150 cursor-zoom-out' : 'cursor-zoom-in'
            }`}
            onClick={() => setIsZoomed(!isZoomed)}
          >
            <FashionImage
              src={currentLook.image}
              alt={currentLook.title}
              objectPosition={currentLook.objectPosition}
              className="w-full h-full object-cover"
            />
          </div>

          {/* Floating Zoom & Look Index */}
          <div className="absolute top-4 left-4 z-20 flex items-center gap-2">
            <span className="px-3 py-1 bg-black/75 backdrop-blur-md text-[10px] font-mono tracking-widest text-white">
              LOOK {currentIndex + 1} / {activeLooks.length}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setIsZoomed(!isZoomed)}
            className="absolute top-4 right-4 z-20 p-2 bg-black/75 backdrop-blur-md rounded-full text-white hover:text-[#D8B4A6] transition-colors"
          >
            {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
          </button>
        </div>

        {/* Next Button */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next look"
          className="absolute right-4 z-30 w-11 h-11 rounded-full bg-black/60 hover:bg-black/90 border border-white/20 flex items-center justify-center text-white transition-all cursor-pointer"
        >
          <ChevronRight className="w-5 h-5" />
        </button>

        {/* Editorial Sidebar Details */}
        <div className="w-full lg:w-96 lg:pl-10 mt-6 lg:mt-0 flex flex-col justify-center text-left">
          <span className="text-[10px] uppercase tracking-[0.25em] text-[#D8B4A6] font-semibold mb-1">
            {currentLook.categoryLabel}
          </span>
          <h3 className="font-editorial text-3xl sm:text-4xl text-white uppercase tracking-wide leading-tight">
            {currentLook.title}
          </h3>
          <p className="mt-2 text-xl font-semibold tabular-nums text-[#D8B4A6]">
            {formatPKR(currentLook.price)}
          </p>
          <p className="mt-3 text-xs text-white/70 leading-relaxed">
            {currentLook.description}
          </p>
          <div className="mt-3 text-[11px] text-white/50 font-mono">
            Fabric: {currentLook.fabric}
          </div>

          {/* Actions */}
          <div className="mt-6 flex flex-col gap-2.5">
            <button
              type="button"
              onClick={() => {
                onClose();
                navigateToProduct(matchingProduct.slug);
              }}
              className="h-12 bg-white text-[#1A1A1A] text-xs font-semibold uppercase tracking-[0.2em] hover:bg-[#D8B4A6] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Shop This Silhouette</span>
            </button>

            <a
              href={buildProductWhatsAppUrl({ product: matchingProduct, size: 'M' })}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 border border-[#1E5631] bg-[#1E5631]/20 text-[#4ADE80] hover:bg-[#1E5631] hover:text-white text-[10px] font-medium uppercase tracking-[0.16em] flex items-center justify-center gap-1.5 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>Order via WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Thumbnail Strip */}
      <footer className="px-6 py-3 border-t border-white/10 bg-[#1A1A1A] flex items-center gap-2 overflow-x-auto no-scrollbar">
        {activeLooks.map((item, idx) => {
          const isSelected = idx === currentIndex;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => {
                setCurrentIndex(idx);
                setIsZoomed(false);
              }}
              className={`relative w-12 aspect-[3/4] shrink-0 overflow-hidden border-2 transition-all cursor-pointer ${
                isSelected
                  ? 'border-[#D8B4A6] scale-105 opacity-100'
                  : 'border-transparent opacity-45 hover:opacity-80'
              }`}
            >
              <FashionImage
                src={item.image}
                alt={item.title}
                objectPosition={item.objectPosition}
                className="w-full h-full object-cover"
              />
            </button>
          );
        })}
      </footer>
    </div>
  );
};
