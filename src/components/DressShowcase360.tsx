import React, { useEffect, useRef, useState } from 'react';
import { RotateCw, ZoomIn, ZoomOut, MessageCircle, ShoppingBag, Layers } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPKR, PRODUCTS, IMG_ROMA_SAGE, IMG_CHAMPAGNE_SATIN, IMG_TR_BRIDAL_PEARL_SATIN, IMG_TR_BRIDAL_OTTOMAN_LACE, IMG_TR_BRIDAL_CHAMPAGNE_CAPE, IMG_BRIDAL_PEARL_TULLE, IMG_BRIDAL_SILK_SATIN, IMG_BRIDAL_LACE_OFFSHOULDER } from '../data/products';
import { FashionImage } from './FashionImage';
import { gsap, prefersReducedMotion } from '../utils/gsap';
import { buildProductWhatsAppUrl } from '../utils/whatsapp';
import { SizeOption } from '../types';

interface ShowcaseAngle {
  label: string;
  angleDeg: number;
  image: string;
  objectPosition: string;
  scale?: number;
  highlight: string;
  focusArea: string;
}

interface ShowcaseGarment {
  id: string;
  productId: string;
  title: string;
  subtitle: string;
  badge: string;
  price: number;
  fabricName: string;
  fabricDetails: string;
  origin: string;
  angles: ShowcaseAngle[];
}

const SHOWCASE_GARMENTS: ShowcaseGarment[] = [
  {
    id: 'roma-silk',
    productId: 'roma-silk-dress',
    title: 'Roma Dress in Short Silk',
    subtitle: 'Matte Korean Silk Crepe A-Line Midi',
    badge: '360° BESTSELLER SHOWCASE',
    price: 4500,
    fabricName: 'Matte Korean Silk Crepe (Double Lined)',
    fabricDetails: 'Heavyweight matte crepe weave with fluid bias recovery and breathable cotton-voile lining.',
    origin: 'Seoul Atelier Silk Weave',
    angles: [
      {
        label: 'Front View',
        angleDeg: 0,
        image: IMG_ROMA_SAGE,
        objectPosition: 'center top',
        scale: 1,
        highlight: 'Architectural Square Neckline & Gathered Puff Sleeves',
        focusArea: 'Full Silhouette'
      },
      {
        label: 'Bodice Angle',
        angleDeg: 45,
        image: IMG_ROMA_SAGE,
        objectPosition: 'center 22%',
        scale: 1.25,
        highlight: 'Structured Neckline Seams & Elasticated Wrist Gathers',
        focusArea: 'Bodice & Sleeve Volume'
      },
      {
        label: 'Profile Drape',
        angleDeg: 90,
        image: IMG_ROMA_SAGE,
        objectPosition: 'center 50%',
        scale: 1.15,
        highlight: 'Fluid Lateral Movement & Concealed Pockets',
        focusArea: 'Side Flare & Pockets'
      },
      {
        label: 'Alternate Tone',
        angleDeg: 180,
        image: IMG_CHAMPAGNE_SATIN,
        objectPosition: 'center top',
        scale: 1,
        highlight: 'Champagne Beige Colorway Study & Liquid Satin Flare',
        focusArea: 'Colorway Contrast'
      },
      {
        label: 'Fabric Close-up',
        angleDeg: 270,
        image: IMG_ROMA_SAGE,
        objectPosition: 'center 28%',
        scale: 2.1,
        highlight: 'Matte Crepe Texture & Hand-Finished Hemming',
        focusArea: 'Textile Surface'
      }
    ]
  },
  {
    id: 'istanbul-hijab',
    productId: 'istanbul-pearl-satin-hijab-bridal-gown',
    title: 'Istanbul Pearl Satin Hijab Gown',
    subtitle: 'Turkish Modest Royal Duchess Satin Wedding Dress',
    badge: '360° TURKISH BRIDAL SHOWCASE',
    price: 15200,
    fabricName: 'Turkish Royal Duchess Satin & Guipure Lace',
    fabricDetails: 'Lustrous heavyweight satin with hand-sewn micro-pearl embellishment, matching silk hijab, and tulle veil.',
    origin: 'Istanbul Modest Bridal Atelier',
    angles: [
      {
        label: 'Royal Front',
        angleDeg: 0,
        image: IMG_TR_BRIDAL_PEARL_SATIN,
        objectPosition: 'center top',
        scale: 1,
        highlight: 'High-Collar Modest Neckline & Silk Crepe Hijab Drape',
        focusArea: 'Full Bridal Portrait'
      },
      {
        label: 'Pearl Bishop Sleeves',
        angleDeg: 45,
        image: IMG_TR_BRIDAL_PEARL_SATIN,
        objectPosition: 'center 30%',
        scale: 1.35,
        highlight: 'Individual Hand-Embroidered Pearl Encrusted Cuffs',
        focusArea: 'Sleeve Detail'
      },
      {
        label: 'Ottoman Lace Drape',
        angleDeg: 90,
        image: IMG_TR_BRIDAL_OTTOMAN_LACE,
        objectPosition: 'center top',
        scale: 1,
        highlight: 'French Chantilly Bodice with Satin Hijab & Pearl Tiara Band',
        focusArea: 'Lace Ballgown Silhouette'
      },
      {
        label: 'Chiffon Cape Sweep',
        angleDeg: 180,
        image: IMG_TR_BRIDAL_CHAMPAGNE_CAPE,
        objectPosition: 'center top',
        scale: 1,
        highlight: 'Floor-Length Cathedral Chiffon Cape with Crystal Beading',
        focusArea: 'Cape & Cathedral Veil'
      },
      {
        label: 'Satin & Pearl Macro',
        angleDeg: 270,
        image: IMG_TR_BRIDAL_PEARL_SATIN,
        objectPosition: 'center 20%',
        scale: 2.2,
        highlight: 'Liquid Duchess Lustre & Reinforced Hijab Edging',
        focusArea: 'Macro Fabric Inspection'
      }
    ]
  },
  {
    id: 'seoul-bridal',
    productId: 'seoul-pearl-tulle-bridal-gown',
    title: 'Seoul Pearl Tulle Bridal Gown',
    subtitle: 'Korean Haute Couture Hand-Beaded Tulle Gown',
    badge: '360° KOREAN BRIDAL SHOWCASE',
    price: 14500,
    fabricName: 'French Illusion Tulle & Chantilly Lace',
    fabricDetails: 'Tiered translucent ivory tulle with over 1,200 micro-pearls sewn by hand, including cathedral veil.',
    origin: 'Cheongdam-dong Bridal Atelier, Seoul',
    angles: [
      {
        label: 'Front Couture',
        angleDeg: 0,
        image: IMG_BRIDAL_PEARL_TULLE,
        objectPosition: 'center top',
        scale: 1,
        highlight: 'Illusion Sleeves Dusted in Micro Pearls & Cathedral Train',
        focusArea: 'Full Bridal Silhouette'
      },
      {
        label: 'Corset Bodice',
        angleDeg: 45,
        image: IMG_BRIDAL_PEARL_TULLE,
        objectPosition: 'center 25%',
        scale: 1.3,
        highlight: 'Hand-Beaded Guipure Lace Corset with Modesty Back',
        focusArea: 'Bodice & Pearl Work'
      },
      {
        label: 'Chantilly Off-Shoulder',
        angleDeg: 90,
        image: IMG_BRIDAL_LACE_OFFSHOULDER,
        objectPosition: 'center top',
        scale: 1,
        highlight: 'Romantic French Floral Chantilly Lace & Silk Organza',
        focusArea: 'Alternative Lace Cut'
      },
      {
        label: 'Minimalist Silk View',
        angleDeg: 180,
        image: IMG_BRIDAL_SILK_SATIN,
        objectPosition: 'center top',
        scale: 1,
        highlight: 'Cheongdam Minimalist Architectural Square-Neck Back',
        focusArea: 'Silk Train Sweep'
      },
      {
        label: 'Illusion Tulle Macro',
        angleDeg: 270,
        image: IMG_BRIDAL_PEARL_TULLE,
        objectPosition: 'center 35%',
        scale: 2.2,
        highlight: 'Translucent Multi-Tiered Tulle & Pearl Hand-Setting',
        focusArea: 'Fabric Micro Structure'
      }
    ]
  }
];

export const DressShowcase360: React.FC = () => {
  const { addToCart } = useStore();
  const [selectedGarmentIndex, setSelectedGarmentIndex] = useState(0);
  const [currentAngleIndex, setCurrentAngleIndex] = useState(0);
  const [isAutoSpinning, setIsAutoSpinning] = useState(false);
  const [isZoomed, setIsZoomed] = useState(false);
  const [zoomCoords, setZoomCoords] = useState({ x: 50, y: 50 });
  const [selectedSize, setSelectedSize] = useState<SizeOption>('M');

  const containerRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<HTMLDivElement>(null);
  const isDraggingRef = useRef(false);
  const dragStartXRef = useRef(0);
  const startAngleRef = useRef(0);

  const activeGarment = SHOWCASE_GARMENTS[selectedGarmentIndex];
  const activeAngle = activeGarment.angles[currentAngleIndex];
  const matchingProduct =
    PRODUCTS.find((p) => p.id === activeGarment.productId) || PRODUCTS[0];

  // Auto-spin logic
  useEffect(() => {
    if (!isAutoSpinning || isZoomed) return;
    const interval = window.setInterval(() => {
      setCurrentAngleIndex((prev) => (prev + 1) % activeGarment.angles.length);
    }, 2800);
    return () => window.clearInterval(interval);
  }, [isAutoSpinning, isZoomed, activeGarment.angles.length]);

  // Handle Drag to Rotate
  const handlePointerDown = (e: React.PointerEvent) => {
    if (isZoomed) return;
    isDraggingRef.current = true;
    dragStartXRef.current = e.clientX;
    startAngleRef.current = currentAngleIndex;
  };

  const handlePointerMove = (e: React.PointerEvent) => {
    if (isZoomed) {
      if (!viewerRef.current) return;
      const rect = viewerRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      setZoomCoords({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
      return;
    }

    if (!isDraggingRef.current) return;
    const deltaX = e.clientX - dragStartXRef.current;
    const stepThreshold = 55; // Pixels to trigger next angle
    const steps = Math.floor(deltaX / stepThreshold);
    const total = activeGarment.angles.length;
    const nextIdx = (startAngleRef.current - steps + total * 10) % total;
    if (nextIdx !== currentAngleIndex) {
      setCurrentAngleIndex(nextIdx);
    }
  };

  const handlePointerUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <section
      ref={containerRef}
      aria-label="360-Degree Interactive Dress Showcase"
      className="relative bg-[#F4EFEA] border-b border-black/10 py-16 sm:py-24 overflow-hidden"
    >
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-12">
        {/* Editorial Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 sm:mb-12 gap-4">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 rounded-full bg-[#54141B] animate-pulse" />
              <p className="text-[10px] sm:text-[10.5px] uppercase tracking-[0.25em] text-[#54141B] font-medium">
                INTERACTIVE ATELIER
              </p>
            </div>
            <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[46px] font-normal text-[#1A1A1A] leading-[1.05]">
              360° Dress & Fabric Showcase
            </h2>
            <p className="mt-1.5 text-xs sm:text-[13px] text-[#6B6560]">
              Drag to rotate angles, zoom into hand-sewn micro-pearls, or inspect fabric weave in real time.
            </p>
          </div>

          {/* Garment Selector Tabs */}
          <div className="flex flex-wrap gap-2">
            {SHOWCASE_GARMENTS.map((garment, idx) => {
              const isSelected = idx === selectedGarmentIndex;
              return (
                <button
                  key={garment.id}
                  type="button"
                  onClick={() => {
                    setSelectedGarmentIndex(idx);
                    setCurrentAngleIndex(0);
                    setIsZoomed(false);
                  }}
                  className={`px-4 py-2 text-[10.5px] uppercase tracking-[0.16em] border transition-all cursor-pointer ${
                    isSelected
                      ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white font-medium shadow-sm'
                      : 'border-black/15 bg-white/70 text-[#1A1A1A] hover:border-black/40'
                  }`}
                >
                  {garment.title}
                </button>
              );
            })}
          </div>
        </div>

        {/* Showcase Interactive Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-[#FAF8F5] border border-black/12 p-5 sm:p-8 lg:p-10 shadow-[0_18px_45px_rgba(26,26,26,0.08)]">
          {/* Left Column: 360 Turntable Viewer */}
          <div className="lg:col-span-7 flex flex-col items-center">
            {/* Viewer Canvas */}
            <div
              ref={viewerRef}
              data-cursor="drag"
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className={`turntable-drag relative w-full max-w-[480px] aspect-[3/4] overflow-hidden bg-[#E8E1D7] select-none touch-none shadow-md ${
                isZoomed ? 'cursor-zoom-out' : 'cursor-grab active:cursor-grabbing'
              }`}
            >
              {/* Image Frame with Angle Zoom */}
              <div
                className="w-full h-full transition-transform duration-500 ease-out will-change-transform"
                style={{
                  transform: isZoomed
                    ? `scale(2.4) translate(${(50 - zoomCoords.x) * 0.75}%, ${(50 - zoomCoords.y) * 0.75}%)`
                    : `scale(${activeAngle.scale || 1})`
                }}
              >
                <FashionImage
                  src={activeAngle.image}
                  alt={`${activeGarment.title} — ${activeAngle.label}`}
                  objectPosition={activeAngle.objectPosition}
                  className="w-full h-full object-cover pointer-events-none"
                />
              </div>

              {/* Floating Turntable HUD Badge */}
              <div className="absolute top-4 left-4 z-20 flex items-center gap-2 bg-[#FAF8F5]/90 backdrop-blur-sm px-3 py-1.5 border border-black/10 text-[10px] font-mono tracking-wider text-[#1A1A1A]">
                <RotateCw className="w-3 h-3 text-[#54141B]" />
                <span>{activeAngle.angleDeg}° — {activeAngle.label.toUpperCase()}</span>
              </div>

              {/* Angle Highlight Toast */}
              <div className="absolute bottom-4 inset-x-4 z-20 bg-black/75 backdrop-blur-md px-3.5 py-2 text-white text-xs flex items-center justify-between">
                <span className="truncate pr-2">{activeAngle.highlight}</span>
                <span className="text-[10px] uppercase font-mono text-[#D8B4A6] shrink-0">
                  {activeAngle.focusArea}
                </span>
              </div>
            </div>

            {/* Turntable Control Bar */}
            <div className="mt-4 w-full max-w-[480px] flex items-center justify-between gap-3 text-xs">
              {/* Scrub Buttons */}
              <div className="flex items-center gap-1.5 overflow-x-auto py-1">
                {activeGarment.angles.map((ang, idx) => (
                  <button
                    key={ang.label}
                    type="button"
                    onClick={() => {
                      setCurrentAngleIndex(idx);
                      setIsZoomed(false);
                    }}
                    className={`px-2.5 py-1 text-[10px] uppercase tracking-wider font-mono border transition-colors cursor-pointer ${
                      idx === currentAngleIndex
                        ? 'border-[#54141B] bg-[#54141B] text-white'
                        : 'border-black/15 bg-white text-[#1A1A1A] hover:bg-black/5'
                    }`}
                  >
                    {ang.angleDeg}°
                  </button>
                ))}
              </div>

              {/* Action Toggles */}
              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => setIsAutoSpinning(!isAutoSpinning)}
                  title="Auto-rotate angles"
                  className={`p-2 border transition-colors cursor-pointer ${
                    isAutoSpinning
                      ? 'border-[#54141B] bg-[#54141B]/10 text-[#54141B]'
                      : 'border-black/15 bg-white text-[#1A1A1A] hover:bg-black/5'
                  }`}
                >
                  <RotateCw className={`w-3.5 h-3.5 ${isAutoSpinning ? 'animate-spin' : ''}`} />
                </button>
                <button
                  type="button"
                  onClick={() => setIsZoomed(!isZoomed)}
                  title="Zoom inspection lens"
                  className={`p-2 border transition-colors cursor-pointer ${
                    isZoomed
                      ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                      : 'border-black/15 bg-white text-[#1A1A1A] hover:bg-black/5'
                  }`}
                >
                  {isZoomed ? <ZoomOut className="w-3.5 h-3.5" /> : <ZoomIn className="w-3.5 h-3.5" />}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Garment Specs, Fabric Anatomy, and Quick Order */}
          <div className="lg:col-span-5 flex flex-col justify-center">
            <span className="text-[10px] font-semibold tracking-[0.25em] uppercase text-[#54141B] mb-1">
              {activeGarment.badge}
            </span>

            <h3 className="font-editorial text-3xl sm:text-4xl text-[#1A1A1A] leading-tight uppercase tracking-tight">
              {activeGarment.title}
            </h3>

            <p className="mt-1 text-xs text-[#6B6560]">
              {activeGarment.subtitle}
            </p>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="text-xl sm:text-2xl font-semibold text-[#1A1A1A] tabular-nums">
                {formatPKR(activeGarment.price)}
              </span>
              <span className="text-xs uppercase tracking-widest text-[#1E5631] font-medium">
                {activeGarment.price >= 5000 ? 'FREE DELIVERY NATIONWIDE' : 'Rs. 250 STANDARD SHIPPING'}
              </span>
            </div>

            {/* Fabric Anatomy Card */}
            <div className="mt-5 p-4 bg-white border border-black/10 shadow-xs">
              <div className="flex items-center gap-2 mb-2 text-[#54141B]">
                <Layers className="w-4 h-4" />
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em]">
                  Fabric Anatomy & Drape
                </span>
              </div>
              <p className="text-xs font-medium text-[#1A1A1A]">
                {activeGarment.fabricName}
              </p>
              <p className="mt-1 text-[11.5px] leading-relaxed text-[#6B6560]">
                {activeGarment.fabricDetails}
              </p>
              <div className="mt-3 pt-2.5 border-t border-black/8 flex items-center justify-between text-[10px] font-mono uppercase text-[#6B6560]">
                <span>Origin: {activeGarment.origin}</span>
                <span>COD Open-Parcel Check: Yes</span>
              </div>
            </div>

            {/* Size Selector */}
            <div className="mt-5">
              <div className="flex items-center justify-between text-[11px] text-[#1A1A1A] mb-2 font-medium">
                <span>Select Size:</span>
                <span className="text-[#6B6560] font-normal">7-Day Size Exchange</span>
              </div>
              <div className="grid grid-cols-6 gap-1.5">
                {(['XS', 'S', 'M', 'L', 'XL', '2XL'] as SizeOption[]).map((size) => (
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

            {/* Action Buttons */}
            <div className="mt-6 flex flex-col gap-2.5">
              <button
                type="button"
                onClick={() =>
                  addToCart(matchingProduct, {
                    size: selectedSize,
                    openDrawer: true
                  })
                }
                className="w-full h-12 bg-[#1A1A1A] text-white text-xs font-medium uppercase tracking-[0.2em] hover:bg-[#54141B] transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-sm"
              >
                <ShoppingBag className="w-3.5 h-3.5" />
                <span>ADD TO BAG · {formatPKR(activeGarment.price)}</span>
              </button>

              <a
                href={buildProductWhatsAppUrl({
                  product: matchingProduct,
                  size: selectedSize
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="h-11 w-full border border-[#1E5631] bg-[#1E5631]/5 text-[#1E5631] hover:bg-[#1E5631] hover:text-white text-[10.5px] font-medium uppercase tracking-[0.16em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Order on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
