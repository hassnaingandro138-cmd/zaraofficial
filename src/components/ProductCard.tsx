import React, { useEffect, useRef, useState } from 'react';
import { Heart, Plus } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPKR } from '../data/products';
import { Product, SizeOption } from '../types';
import { attachMacDockEffect, gsap, isTouchDevice, prefersReducedMotion } from '../utils/gsap';
import { FashionImage } from './FashionImage';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const { addToCart, toggleWishlist, isWishlisted, navigateToProduct } = useStore();
  const [hovered, setHovered] = useState(false);
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [showSizes, setShowSizes] = useState(false);

  const mediaWrapRef = useRef<HTMLDivElement>(null);
  const swatchDockRef = useRef<HTMLDivElement>(null);

  const wishlisted = isWishlisted(product.id);
  const activeColor = product.colors[selectedColorIdx] || product.colors[0];
  const discountPct = product.originalPrice
    ? Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)
    : 0;

  useEffect(() => {
    return attachMacDockEffect(swatchDockRef.current, '.gsap-swatch-item', {
      maxScale: 1.35,
      neighborScale: 1.14
    });
  }, [product.colors.length]);

  const handleQuickAddSize = (e: React.MouseEvent, size: SizeOption) => {
    e.stopPropagation();
    addToCart(product, {
      size,
      color: activeColor?.name,
      openDrawer: true
    });
    setShowSizes(false);
  };

  const handlePointerEnter = () => {
    setHovered(true);
    if (!prefersReducedMotion() && mediaWrapRef.current) {
      gsap.to(mediaWrapRef.current, {
        y: -6,
        duration: 0.32,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }
  };

  const handlePointerLeave = () => {
    setHovered(false);
    setShowSizes(false);
    if (!prefersReducedMotion() && mediaWrapRef.current) {
      gsap.to(mediaWrapRef.current, {
        y: 0,
        duration: 0.35,
        ease: 'power2.out',
        overwrite: 'auto'
      });
    }
  };

  return (
    <article
      onMouseEnter={handlePointerEnter}
      onMouseLeave={handlePointerLeave}
      className="gsap-product-card group flex flex-col"
    >
      <div className="gsap-velocity-card flex flex-col flex-1 will-change-transform">
        {/* 3:4 Portrait Media Container */}
        <div
          ref={mediaWrapRef}
          className="relative aspect-[3/4] w-full overflow-hidden bg-[#EFEAE2] shadow-[0_6px_20px_rgba(26,26,26,0.05)] group-hover:shadow-[0_14px_30px_rgba(26,26,26,0.12)] transition-shadow duration-300 will-change-transform"
        >
          <button
            type="button"
            onClick={() => navigateToProduct(product.slug)}
            aria-label={`View ${product.name}`}
            className="block w-full h-full cursor-pointer text-left"
          >
            <FashionImage
              src={hovered ? product.secondaryImage : product.primaryImage}
              alt={product.name}
              loading="eager"
              objectPosition={
                hovered
                  ? product.secondaryObjectPosition || 'center 25%'
                  : product.primaryObjectPosition || 'center top'
              }
              imageFilter={activeColor?.imageFilter || product.primaryFilter}
              className="transition-transform duration-500 ease-out group-hover:scale-[1.03]"
            />
          </button>

          {/* Single Subtle Editorial Badge */}
          {product.badge && (
            <span
              className={`absolute top-2.5 left-2.5 px-2 py-0.5 text-[9.5px] sm:text-[10px] font-medium uppercase tracking-[0.16em] pointer-events-none ${
                product.badge === 'SALE'
                  ? 'bg-[#54141B] text-white'
                  : 'bg-[#F7F4EF]/95 text-[#1A1A1A] border border-black/10'
              }`}
            >
              {product.badge === 'SALE' && discountPct > 0 ? `SALE -${discountPct}%` : product.badge}
            </span>
          )}

          {/* Touch-friendly Wishlist Heart Button with GSAP Heart Burst */}
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              toggleWishlist(product.id);
              if (!prefersReducedMotion()) {
                gsap.fromTo(
                  e.currentTarget,
                  { scale: 0.8 },
                  { scale: 1.24, duration: 0.16, yoyo: true, repeat: 1, ease: 'back.out(2)' }
                );
              }
            }}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className={`absolute top-2 right-2 w-10 h-10 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-all cursor-pointer ${
              wishlisted
                ? 'bg-[#54141B] text-white shadow-sm'
                : 'bg-[#F7F4EF]/92 text-[#1A1A1A] hover:bg-white shadow-sm'
            }`}
          >
            <Heart className="w-4 h-4" fill={wishlisted ? 'currentColor' : 'none'} strokeWidth={1.6} />
          </button>

          {/* Mobile Circular '+' & Desktop Quick Add Bar */}
          {showSizes ? (
            <div className="absolute inset-x-2 bottom-2 bg-[#FAF8F5]/97 backdrop-blur-sm border border-black/10 p-2 shadow-md z-10">
              <p className="text-[9.5px] uppercase tracking-[0.15em] text-[#6B6560] text-center mb-1.5">
                Tap Size to Add
              </p>
              <div className="grid grid-cols-3 sm:flex sm:flex-wrap items-center justify-center gap-1">
                {product.sizes.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={(e) => handleQuickAddSize(e, size)}
                    className="h-9 sm:min-w-[32px] sm:h-8 px-1.5 text-[11px] font-medium border border-black/15 bg-white text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white transition-colors cursor-pointer"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <>
              {/* Mobile Compact Floating '+' Circle matching Screenshot 2 */}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  setShowSizes(true);
                }}
                aria-label={`Quick add ${product.name}`}
                className="sm:hidden absolute right-2.5 bottom-2.5 w-10 h-10 rounded-full bg-white/95 text-[#1A1A1A] border border-black/10 shadow-md flex items-center justify-center active:scale-95 transition-transform cursor-pointer"
              >
                <Plus className="w-4 h-4" strokeWidth={1.7} />
              </button>

              {/* Desktop Hover Quick Add Bar */}
              <div
                className={`hidden sm:block absolute inset-x-3 bottom-3 transition-all duration-200 ${
                  hovered ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
                }`}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setShowSizes(true);
                  }}
                  className="w-full py-2.5 px-3 bg-[#F7F4EF]/95 hover:bg-[#1A1A1A] text-[#1A1A1A] hover:text-white border border-black/10 text-[10px] font-medium uppercase tracking-[0.18em] transition-colors shadow-sm cursor-pointer whitespace-nowrap"
                >
                  + Quick Add
                </button>
              </div>
            </>
          )}
        </div>

        {/* Clean Product Metadata Below Image */}
        <div className="pt-3 flex flex-col flex-1">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.14em] text-[#6B6560] truncate">
              {product.categoryLabel}
            </span>

            {product.colors.length > 0 && (
              <div ref={swatchDockRef} className="flex items-center gap-1.5 shrink-0">
                {product.colors.slice(0, 4).map((c, i) => (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColorIdx(i)}
                    title={c.name}
                    aria-label={`Preview ${c.name}`}
                    className={`gsap-swatch-item w-3 h-3 rounded-full border cursor-pointer transition-colors ${
                      i === selectedColorIdx
                        ? 'border-[#1A1A1A] ring-1 ring-[#1A1A1A]/40 ring-offset-1'
                        : 'border-black/20'
                    }`}
                    style={{ backgroundColor: c.hex }}
                  />
                ))}
              </div>
            )}
          </div>

        <button
          type="button"
          onClick={() => navigateToProduct(product.slug)}
          className="mt-1 text-left cursor-pointer group-hover:text-[#54141B] transition-colors"
        >
          <h3 className="font-editorial text-[18px] sm:text-[20px] leading-snug text-[#1A1A1A] group-hover:text-[#54141B] transition-colors line-clamp-2">
            {product.name}
          </h3>
        </button>

        <div className="mt-1 flex items-baseline gap-2 tabular-nums">
          <span
            className={`text-[13px] sm:text-sm font-semibold ${
              product.originalPrice ? 'text-[#54141B]' : 'text-[#1A1A1A]'
            }`}
          >
            {formatPKR(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-[11px] sm:text-xs text-[#6B6560] line-through">
              {formatPKR(product.originalPrice)}
            </span>
          )}
        </div>

        <p className="mt-0.5 text-[10.5px] text-[#6B6560] truncate">
          {product.colors.length} {product.colors.length === 1 ? 'colour' : 'colours'} ·{' '}
          {product.sizes[0]}–{product.sizes[product.sizes.length - 1]}
        </p>
        </div>
      </div>
    </article>
  );
};
