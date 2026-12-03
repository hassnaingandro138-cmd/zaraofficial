import React, { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Layers, LayoutGrid, Heart, ShoppingBag, Eye } from 'lucide-react';
import { Product, SizeOption } from '../types';
import { formatPKR } from '../data/products';
import { FashionImage } from './FashionImage';
import { gsap, isTouchDevice, prefersReducedMotion } from '../utils/gsap';
import { useStore } from '../context/StoreContext';
import { ProductCard } from './ProductCard';

interface GSAPCardStackProps {
  products: Product[];
  activeCollectionLabel: string;
}

// Accent border outlines matching Zara Oficial brand palette & GSAP demo aesthetic
const STACK_BORDER_COLORS = [
  '#1A1A1A', // Jet Black / Charcoal
  '#54141B', // Signature Burgundy
  '#D8B4A6', // Champagne Rose
  '#4F5A42', // Sage Olive
  '#3D2B24', // Deep Espresso
  '#8C7A6B'  // Warm Taupe
];

export const GSAPCardStack: React.FC<GSAPCardStackProps> = ({
  products,
  activeCollectionLabel
}) => {
  const { addToCart, toggleWishlist, wishlist, navigateToProduct } = useStore();
  const [activeIdx, setActiveIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'stack' | 'grid'>('stack');
  const [selectedSize, setSelectedSize] = useState<SizeOption>('M');

  const containerRef = useRef<HTMLDivElement>(null);
  const stackDeckRef = useRef<HTMLDivElement>(null);
  const touchStartXRef = useRef<number | null>(null);

  const total = products.length;
  const activeProduct = products[activeIdx] || products[0];
  const isWishlisted = wishlist.includes(activeProduct?.id);

  // Sync valid size per product
  useEffect(() => {
    if (!activeProduct) return;
    if (!activeProduct.sizes.includes(selectedSize)) {
      setSelectedSize(activeProduct.sizes.includes('M') ? 'M' : activeProduct.sizes[0]);
    }
  }, [activeProduct, selectedSize]);

  // Auto-rotate deck every 2.2 seconds for immediate fast animation as requested
  useEffect(() => {
    if (viewMode !== 'stack' || total <= 1) return;
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % total);
    }, 2200);
    return () => window.clearInterval(timer);
  }, [viewMode, total]);

  // GSAP animation whenever active card in stack changes
  useEffect(() => {
    if (viewMode !== 'stack' || prefersReducedMotion()) return;
    const deck = stackDeckRef.current;
    if (!deck) return;

    const cards = deck.querySelectorAll<HTMLElement>('.gsap-stack-card');
    cards.forEach((card, idx) => {
      const behind = (idx - activeIdx + total) % total;
      
      // Calculate depth, offset, scale and rotation matching the GSAP demo screenshot
      let xOffset = 0;
      let yOffset = 0;
      let scale = 1;
      let rotation = 0;
      let zIndex = total - behind;
      let opacity = 1;

      if (behind === 0) {
        // Front card
        xOffset = 0;
        yOffset = 0;
        scale = 1;
        rotation = 0;
        zIndex = 30;
        opacity = 1;
      } else if (behind === 1) {
        // 2nd card directly behind, shifted top-right
        xOffset = 18;
        yOffset = -16;
        scale = 0.96;
        rotation = 1.2;
        zIndex = 24;
        opacity = 0.98;
      } else if (behind === 2) {
        // 3rd card
        xOffset = 36;
        yOffset = -32;
        scale = 0.92;
        rotation = 2.4;
        zIndex = 18;
        opacity = 0.94;
      } else if (behind === 3) {
        // 4th card
        xOffset = 54;
        yOffset = -48;
        scale = 0.88;
        rotation = 3.6;
        zIndex = 12;
        opacity = 0.90;
      } else {
        // Remaining cards
        xOffset = 68;
        yOffset = -60;
        scale = 0.84;
        rotation = 4.5;
        zIndex = 5;
        opacity = 0.75;
      }

      gsap.to(card, {
        x: xOffset,
        y: yOffset,
        scale,
        rotation,
        zIndex,
        opacity,
        duration: 0.65,
        ease: 'power3.out',
        overwrite: 'auto'
      });
    });
  }, [activeIdx, total, viewMode]);

  const handleNext = () => {
    if (total <= 1) return;
    const deck = stackDeckRef.current;
    if (deck && !prefersReducedMotion()) {
      const activeCard = deck.querySelector<HTMLElement>(`[data-card-index="${activeIdx}"]`);
      if (activeCard) {
        // Smooth card peel throw-off animation before cycling
        gsap.to(activeCard, {
          x: -120,
          rotation: -12,
          opacity: 0.2,
          duration: 0.25,
          ease: 'power2.in',
          onComplete: () => {
            setActiveIdx((prev) => (prev + 1) % total);
          }
        });
        return;
      }
    }
    setActiveIdx((prev) => (prev + 1) % total);
  };

  const handlePrev = () => {
    if (total <= 1) return;
    setActiveIdx((prev) => (prev - 1 + total) % total);
  };

  const handleCardClick = (idx: number) => {
    if (idx === activeIdx) {
      navigateToProduct(activeProduct.slug);
    } else {
      setActiveIdx(idx);
    }
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartXRef.current;
    const delta = touchStartXRef.current - endX;
    if (Math.abs(delta) > 40) {
      if (delta > 0) handleNext();
      else handlePrev();
    }
    touchStartXRef.current = null;
  };

  if (!products || products.length === 0) return null;

  return (
    <div ref={containerRef} className="w-full">
      {/* Mode Switcher Bar */}
      <div className="flex items-center justify-between mb-8 sm:mb-10 pb-3 border-b border-black/10">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#54141B] animate-pulse" />
          <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#54141B] font-semibold">
            {viewMode === 'stack' ? 'GSAP Card Stack Mode' : 'Standard Grid Mode'}
          </span>
        </div>

        {/* View Mode Toggle Buttons */}
        <div className="flex items-center gap-1.5 p-1 bg-white/80 border border-black/12 rounded-sm shadow-xs">
          <button
            type="button"
            onClick={() => setViewMode('stack')}
            aria-label="Switch to GSAP Card Stack view"
            className={`flex items-center gap-1.5 px-3 py-1.5 text-[10px] sm:text-[10.5px] uppercase tracking-[0.16em] font-medium transition-all cursor-pointer ${
              viewMode === 'stack'
                ? 'bg-[#1A1A1A] text-white shadow-xs'
                : 'text-[#6B6560] hover:text-[#1A1A1A]'
            }`}
          >
            <Layers className="w-3.5 h-3.5" />
            <span>Card Stack</span>
          </button>
          <button
            type="button"
            onClick={() => setViewMode('grid')}
            aria-label="Switch to Standard Grid view"
            className={`flex items-center gap-1.5 px-3 py-1.5 text-[10px] sm:text-[10.5px] uppercase tracking-[0.16em] font-medium transition-all cursor-pointer ${
              viewMode === 'grid'
                ? 'bg-[#1A1A1A] text-white shadow-xs'
                : 'text-[#6B6560] hover:text-[#1A1A1A]'
            }`}
          >
            <LayoutGrid className="w-3.5 h-3.5" />
            <span>Grid View</span>
          </button>
        </div>
      </div>

      {/* =================================================================
          VIEW MODE 1: GSAP CARD STACK (Matching Demo Reference Screenshot)
         ================================================================= */}
      {viewMode === 'stack' ? (
        <div className="relative py-6 sm:py-10 max-w-[1080px] mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* The Stacked Card Deck Stage */}
            <div
              onTouchStart={handleTouchStart}
              onTouchEnd={handleTouchEnd}
              className="lg:col-span-7 flex items-center justify-center min-h-[500px] sm:min-h-[560px] py-4"
            >
              <div
                ref={stackDeckRef}
                className="relative w-[280px] sm:w-[340px] aspect-[3/4.4] select-none"
              >
                {products.map((product, idx) => {
                  const isFront = idx === activeIdx;
                  const behind = (idx - activeIdx + total) % total;
                  const borderColor = STACK_BORDER_COLORS[idx % STACK_BORDER_COLORS.length];

                  return (
                    <div
                      key={product.id}
                      data-card-index={idx}
                      onClick={() => handleCardClick(idx)}
                      style={{
                        zIndex: total - behind,
                        borderColor: isFront ? '#1A1A1A' : borderColor
                      }}
                      className={`gsap-stack-card absolute inset-0 w-full h-full bg-[#FAF8F5] border-2 shadow-[0_16px_40px_rgba(26,26,26,0.14)] overflow-hidden cursor-pointer will-change-transform rounded-sm transition-shadow duration-300 ${
                        isFront ? 'ring-1 ring-black/15 shadow-[0_24px_55px_rgba(26,26,26,0.22)]' : 'hover:brightness-105'
                      }`}
                    >
                      {/* Top Stack Number Header (Matching "1", "2" in GSAP Demo) */}
                      <div
                        className="px-4 py-2 flex items-center justify-between text-white text-[10px] font-mono tracking-widest font-semibold"
                        style={{ backgroundColor: borderColor }}
                      >
                        <span className="uppercase tracking-[0.2em]">LOOK 0{idx + 1}</span>
                        <span className="opacity-80">ZARA OFICIAL</span>
                      </div>

                      {/* Fashion Model Photo */}
                      <div className="relative w-full h-[66%] overflow-hidden bg-[#E5DDD2]">
                        <FashionImage
                          src={product.primaryImage}
                          alt={product.name}
                          objectPosition={product.primaryObjectPosition || 'center top'}
                          className="w-full h-full object-cover"
                        />

                        {/* Badge */}
                        {product.badge && (
                          <span className="absolute top-2.5 left-2.5 px-2 py-0.5 text-[9px] uppercase tracking-[0.16em] bg-[#54141B] text-white font-semibold">
                            {product.badge}
                          </span>
                        )}

                        {/* Front Card Wishlist Heart */}
                        {isFront && (
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleWishlist(product.id);
                            }}
                            aria-label={isWishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                            className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-white/90 text-[#1A1A1A] flex items-center justify-center shadow-sm hover:scale-110 transition-transform cursor-pointer"
                          >
                            <Heart
                              className="w-4 h-4"
                              fill={isWishlisted ? '#54141B' : 'none'}
                              stroke={isWishlisted ? '#54141B' : 'currentColor'}
                              strokeWidth={1.8}
                            />
                          </button>
                        )}
                      </div>

                      {/* Bottom Product Info Preview */}
                      <div className="p-3.5 sm:p-4 bg-[#FAF8F5] flex flex-col justify-between h-[34%]">
                        <div>
                          <p className="text-[9.5px] uppercase tracking-[0.2em] text-[#6B6560]">
                            {product.categoryLabel}
                          </p>
                          <h4 className="font-editorial text-lg sm:text-xl font-normal text-[#1A1A1A] uppercase tracking-wide truncate mt-0.5">
                            {product.name}
                          </h4>
                        </div>

                        <div className="flex items-baseline justify-between mt-2 pt-2 border-t border-black/8">
                          <span className="text-sm font-semibold text-[#1A1A1A] tabular-nums">
                            {formatPKR(product.price)}
                          </span>
                          <span className="text-[10px] uppercase font-mono tracking-wider text-[#54141B]">
                            {isFront ? 'Active Deck Card' : 'Click to Bring Front'}
                          </span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Column: Front Card Interactive Specs & Actions */}
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-2 text-[#54141B]">
                <span className="text-xs uppercase font-mono tracking-widest font-semibold">
                  LOOK 0{activeIdx + 1} / 0{total}
                </span>
                <span className="text-black/30">·</span>
                <span className="text-xs uppercase font-mono tracking-widest text-[#6B6560]">
                  {activeCollectionLabel}
                </span>
              </div>

              <h3 className="font-editorial text-3xl sm:text-4xl text-[#1A1A1A] leading-tight uppercase">
                {activeProduct.name}
              </h3>

              <p className="mt-1 text-xs text-[#6B6560]">
                {activeProduct.subtitle || activeProduct.description.slice(0, 80) + '...'}
              </p>

              <div className="mt-4 flex items-baseline gap-3">
                <span className="text-2xl font-semibold text-[#1A1A1A] tabular-nums">
                  {formatPKR(activeProduct.price)}
                </span>
                {activeProduct.originalPrice && (
                  <span className="text-sm text-[#6B6560] line-through tabular-nums">
                    {formatPKR(activeProduct.originalPrice)}
                  </span>
                )}
                <span className="text-[10.5px] uppercase tracking-wider text-[#1E5631] font-medium">
                  {activeProduct.price >= 5000 ? 'FREE DELIVERY NATIONWIDE' : 'COD AVAILABLE'}
                </span>
              </div>

              {/* Size Selector */}
              <div className="mt-5">
                <div className="flex items-center justify-between text-xs text-[#1A1A1A] mb-2 font-medium">
                  <span>Select Size:</span>
                  <span className="text-[#6B6560]">7-Day Easy Exchange</span>
                </div>
                <div className="grid grid-cols-6 gap-1.5">
                  {activeProduct.sizes.map((size) => (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`h-10 text-xs font-medium border transition-colors cursor-pointer ${
                        selectedSize === size
                          ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                          : 'border-black/15 bg-white text-[#1A1A1A] hover:border-black/40'
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="mt-6 flex flex-col gap-2.5">
                <button
                  type="button"
                  onClick={() =>
                    addToCart(activeProduct, {
                      size: selectedSize,
                      openDrawer: true
                    })
                  }
                  className="w-full h-12 bg-[#1A1A1A] text-white text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#54141B] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>ADD TO BAG · {formatPKR(activeProduct.price)}</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigateToProduct(activeProduct.slug)}
                  className="w-full h-11 border border-black/20 text-[#1A1A1A] hover:bg-[#FAF8F5] text-[10.5px] font-medium uppercase tracking-[0.18em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>View Dress Full Details</span>
                </button>
              </div>

              {/* Stack Navigation Controls */}
              <div className="mt-8 pt-6 border-t border-black/10 flex items-center justify-between">
                <span className="text-[11px] text-[#6B6560] font-mono uppercase tracking-wider">
                  Flip Through Stack
                </span>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous card in stack"
                    className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs font-mono font-semibold tabular-nums">
                    0{activeIdx + 1} / 0{total}
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next card in stack"
                    className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* =================================================================
            VIEW MODE 2: STANDARD 4-COLUMN GRID (Matching Screenshot 1)
           ================================================================= */
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3.5 gap-y-8 sm:gap-x-7 sm:gap-y-12">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
};
