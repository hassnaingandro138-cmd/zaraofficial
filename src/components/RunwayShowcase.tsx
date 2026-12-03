import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUp, MessageCircle } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPKR, PRODUCTS, RUNWAY_LOOKS } from '../data/products';
import { SizeOption } from '../types';
import { attachMacDockEffect, gsap, isTouchDevice, prefersReducedMotion, SplitWords } from '../utils/gsap';
import { buildProductWhatsAppUrl } from '../utils/whatsapp';
import { FashionImage } from './FashionImage';

const RUNWAY_SIZES: SizeOption[] = ['XS', 'S', 'M', 'L', 'XL', '2XL'];
const AUTO_INTERVAL_MS = 3500;

export const RunwayShowcase: React.FC = () => {
  const { addToCart, navigateToProduct } = useStore();
  const [activeIndex, setActiveIndex] = useState(0);
  const [selectedSize, setSelectedSize] = useState<SizeOption>('M');
  const [cycleTick, setCycleTick] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [isHoveringStage, setIsHoveringStage] = useState(false);

  const sectionRef = useRef<HTMLElement>(null);
  const planeRef = useRef<HTMLDivElement>(null);
  const desktopStageRef = useRef<HTMLDivElement>(null);
  const desktopDetailsRef = useRef<HTMLDivElement>(null);
  const mobileThumbDockRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const touchStartX = useRef<number | null>(null);
  const prevIndexRef = useRef(0);

  const totalLooks = RUNWAY_LOOKS.length;
  const activeLook = RUNWAY_LOOKS[activeIndex];
  const activeProduct =
    PRODUCTS.find((p) => p.id === activeLook.productId) || PRODUCTS[0];

  // Pause auto-advance cleanly when browser tab is backgrounded (mobile battery & memory safety)
  useEffect(() => {
    const handleVisibility = () => {
      setIsVisible(document.visibilityState === 'visible');
    };
    document.addEventListener('visibilitychange', handleVisibility);
    return () => document.removeEventListener('visibilitychange', handleVisibility);
  }, []);

  // Continuous infinite automatic runway movement starting on load (pauses gracefully on desktop hover)
  useEffect(() => {
    if (!isVisible || isHoveringStage) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalLooks);
    }, AUTO_INTERVAL_MS);

    return () => window.clearInterval(timer);
  }, [totalLooks, cycleTick, isVisible, isHoveringStage]);

  // Keep selected size valid per look
  useEffect(() => {
    if (!activeProduct.sizes.includes(selectedSize)) {
      setSelectedSize(activeProduct.sizes.includes('M') ? 'M' : activeProduct.sizes[0]);
    }
  }, [activeProduct, selectedSize]);

  // ScrollTrigger entrance + Parallax diagonal plane + MacOS Dock thumb strip
  useEffect(() => {
    const root = sectionRef.current;
    if (!root || prefersReducedMotion()) return;

    const detachDock = attachMacDockEffect(mobileThumbDockRef.current, '.gsap-runway-thumb', {
      maxScale: 1.15,
      neighborScale: 1.07
    });

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gsap-runway-word',
        { y: '105%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 0.78,
          stagger: 0.08,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: root,
            start: 'top 84%',
            once: true
          }
        }
      );

      gsap.fromTo(
        '.gsap-runway-stage-reveal',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.85,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: root,
            start: 'top 78%',
            once: true
          }
        }
      );

      if (planeRef.current) {
        gsap.fromTo(
          planeRef.current,
          { yPercent: -5 },
          {
            yPercent: 6,
            ease: 'none',
            scrollTrigger: {
              trigger: root,
              start: 'top bottom',
              end: 'bottom top',
              scrub: true
            }
          }
        );
      }
    }, sectionRef);

    return () => {
      detachDock();
      ctx.revert();
    };
  }, []);

  // GSAP synchronized transitions whenever active runway look advances
  useEffect(() => {
    const dir = activeIndex >= prevIndexRef.current ? 1 : -1;
    prevIndexRef.current = activeIndex;

    if (prefersReducedMotion()) return;

    if (desktopDetailsRef.current) {
      gsap.fromTo(
        desktopDetailsRef.current,
        { opacity: 0, x: dir * 18 },
        { opacity: 1, x: 0, duration: 0.45, ease: 'power3.out', clearProps: 'transform' }
      );
    }

    if (progressFillRef.current) {
      gsap.to(progressFillRef.current, {
        width: `${((activeIndex + 1) / totalLooks) * 100}%`,
        duration: 0.5,
        ease: 'power2.out'
      });
    }
  }, [activeIndex, totalLooks]);

  const handleStageButtonHover = (e: React.PointerEvent<HTMLElement>, scale: number) => {
    if (isTouchDevice() || prefersReducedMotion()) return;
    gsap.to(e.currentTarget, { scale, duration: 0.25, ease: 'power2.out', overwrite: 'auto' });
  };

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + totalLooks) % totalLooks);
    setCycleTick((t) => t + 1);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % totalLooks);
    setCycleTick((t) => t + 1);
  };

  const handleSelectCard = (idx: number) => {
    if (idx === activeIndex) {
      navigateToProduct(activeProduct.slug);
      return;
    }
    setActiveIndex(idx);
    setCycleTick((t) => t + 1);
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 38) {
      if (delta > 0) handleNext();
      else handlePrev();
    }
    touchStartX.current = null;
  };

  const progressPercent = ((activeIndex + 1) / totalLooks) * 100;

  return (
    <section
      ref={sectionRef}
      aria-label="The Runway Automatic Fashion Carousel"
      className="relative overflow-hidden bg-[#FAF8F5] border-b border-black/8 py-12 sm:py-16 lg:py-20"
    >
      {/* Subtle diagonal off-white tonal plane */}
      <div
        ref={planeRef}
        aria-hidden="true"
        className="pointer-events-none absolute -inset-y-12 inset-x-0 will-change-transform"
        style={{
          background:
            'linear-gradient(158deg, #FAF8F5 0%, #FAF8F5 62%, #EFECE6 62.2%, #EFECE6 100%)'
        }}
      />

      <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-12">
        {/* Heading Block */}
        <div className="mb-7 sm:mb-10 lg:mb-12">
          <p className="text-[10.5px] uppercase tracking-[0.26em] text-[#6B6560] mb-1">
            ZARA OFICIAL
          </p>
          <h2 className="font-editorial font-normal text-4xl sm:text-[48px] lg:text-[52px] text-[#1A1A1A] leading-[1.02]">
            <SplitWords text="The Runway" unitClass="gsap-runway-word" />
          </h2>
          <p className="mt-1.5 sm:mt-2 text-xs text-[#6B6560]">
            Scroll to walk the collection
          </p>
        </div>

        {/* =======================================================
            MOBILE & TABLET DEDICATED RUNWAY LAYOUT (< lg)
           ======================================================= */}
        <div className="lg:hidden">
          {/* Full-width Editorial Stage with zero-flicker pre-mounted crossfade */}
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="relative w-full max-w-[420px] mx-auto aspect-[3/4] overflow-hidden bg-[#E5DDD2] shadow-[0_20px_48px_rgba(26,26,26,0.16)]"
          >
            {RUNWAY_LOOKS.map((look, idx) => {
              const prod = PRODUCTS.find((p) => p.id === look.productId) || PRODUCTS[0];
              const isActive = idx === activeIndex;
              const isPrev = idx === (activeIndex - 1 + totalLooks) % totalLooks;

              return (
                <button
                  key={look.lookNumber}
                  type="button"
                  onClick={() => navigateToProduct(prod.slug)}
                  aria-hidden={!isActive}
                  tabIndex={isActive ? 0 : -1}
                  style={{
                    opacity: isActive ? 1 : 0,
                    transform: isActive
                      ? 'translateX(0) scale(1)'
                      : isPrev
                      ? 'translateX(-5%) scale(0.97)'
                      : 'translateX(5%) scale(1.02)',
                    zIndex: isActive ? 20 : isPrev ? 10 : 1,
                    pointerEvents: isActive ? 'auto' : 'none',
                    transition:
                      'opacity 650ms cubic-bezier(0.22, 1, 0.36, 1), transform 750ms cubic-bezier(0.22, 1, 0.36, 1)'
                  }}
                  className="absolute inset-0 w-full h-full cursor-pointer text-left will-change-transform"
                >
                  <FashionImage
                    src={look.image}
                    alt={`${prod.name} — Look ${look.lookNumber}`}
                    objectPosition={look.objectPosition || 'center top'}
                    imageFilter={look.imageFilter}
                  />
                </button>
              );
            })}

            {/* Subtle Look Index Pill inside stage */}
            <div className="absolute top-3.5 left-3.5 z-30 px-3 py-1 bg-[#FAF8F5]/92 backdrop-blur-sm text-[10px] font-medium uppercase tracking-[0.2em] text-[#1A1A1A]">
              LOOK {activeLook.lookNumber} / 0{totalLooks}
            </div>
          </div>

          {/* Mini Runway Look Strip (quick visual context + tap to jump) */}
          <div
            ref={mobileThumbDockRef}
            className="mt-4 max-w-[420px] mx-auto flex items-center gap-2 overflow-x-auto pb-1 no-scrollbar"
          >
            {RUNWAY_LOOKS.map((look, idx) => {
              const prod = PRODUCTS.find((p) => p.id === look.productId) || PRODUCTS[0];
              const active = idx === activeIndex;
              return (
                <button
                  key={`thumb-${look.lookNumber}`}
                  type="button"
                  onClick={() => handleSelectCard(idx)}
                  aria-label={`Jump to Look ${look.lookNumber}: ${prod.name}`}
                  className={`gsap-runway-thumb relative w-12 aspect-[3/4] shrink-0 overflow-hidden bg-[#E5DDD2] transition-all cursor-pointer ${
                    active
                      ? 'ring-2 ring-[#1A1A1A] opacity-100 scale-[1.03]'
                      : 'opacity-55 hover:opacity-90'
                  }`}
                >
                  <FashionImage
                    src={look.image}
                    alt={prod.name}
                    objectPosition={look.objectPosition || 'center top'}
                    imageFilter={look.imageFilter}
                  />
                </button>
              );
            })}
          </div>

          {/* Mobile Product Info Card Below Featured Image */}
          <div className="mt-6 max-w-[420px] mx-auto">
            <div className="flex items-baseline justify-between gap-3">
              <h3 className="font-editorial font-normal text-[28px] uppercase tracking-[0.03em] text-[#1A1A1A] leading-tight">
                {activeProduct.name}
              </h3>
              <span className="text-sm font-semibold text-[#1A1A1A] tabular-nums shrink-0">
                {formatPKR(activeProduct.price)}
              </span>
            </div>

            {/* Touch-friendly Size Buttons XS - 2XL */}
            <div className="mt-4 grid grid-cols-6 gap-1.5">
              {RUNWAY_SIZES.map((size) => {
                const isSelected = selectedSize === size;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`h-11 text-[11px] font-medium border transition-colors cursor-pointer ${
                      isSelected
                        ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                        : 'border-black/15 bg-white text-[#1A1A1A]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>

            {/* Full-Width Comfortable Tap Actions */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() =>
                  addToCart(activeProduct, {
                    size: selectedSize,
                    openDrawer: true
                  })
                }
                className="h-12 bg-[#23201E] text-white text-[11px] font-medium uppercase tracking-[0.18em] hover:bg-[#54141B] transition-colors cursor-pointer"
              >
                ADD TO BAG
              </button>
              <button
                type="button"
                onClick={() => navigateToProduct(activeProduct.slug)}
                className="h-12 border border-[#1A1A1A] bg-white/75 text-[#1A1A1A] text-[11px] font-medium uppercase tracking-[0.18em] hover:bg-[#1A1A1A] hover:text-white transition-colors cursor-pointer"
              >
                VIEW DETAILS
              </button>
            </div>
            <a
              href={buildProductWhatsAppUrl({
                product: activeProduct,
                size: selectedSize
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2.5 h-11 w-full border border-[#1E5631] bg-[#1E5631]/5 text-[#1E5631] hover:bg-[#1E5631] hover:text-white text-[10.5px] font-medium uppercase tracking-[0.18em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>ORDER VIA WHATSAPP</span>
            </a>
          </div>
        </div>

        {/* =======================================================
            DESKTOP LAYERED STAIRCASE RUNWAY (>= lg)
           ======================================================= */}
        <div
          onMouseEnter={() => setIsHoveringStage(true)}
          onMouseLeave={() => setIsHoveringStage(false)}
          className="gsap-runway-stage-reveal hidden lg:grid lg:grid-cols-12 gap-8 items-center"
        >
          <div ref={desktopStageRef} className="lg:col-span-8 relative h-[560px] w-full overflow-visible">
            {RUNWAY_LOOKS.map((look, idx) => {
              const prod = PRODUCTS.find((p) => p.id === look.productId) || PRODUCTS[0];
              const behind = (activeIndex - idx + totalLooks) % totalLooks;

              let leftStyle = '82%';
              let scale = 0.84;
              let zIndex = 1;
              let opacity = 0;
              let pointerEvents: 'auto' | 'none' = 'none';
              let disableTransition = false;

              if (behind === 0) {
                leftStyle = '65%';
                scale = 1;
                zIndex = 30;
                opacity = 1;
                pointerEvents = 'auto';
              } else if (behind === 1) {
                leftStyle = '38%';
                scale = 0.74;
                zIndex = 25;
                opacity = 0.96;
                pointerEvents = 'auto';
              } else if (behind === 2) {
                leftStyle = '22%';
                scale = 0.58;
                zIndex = 20;
                opacity = 0.90;
                pointerEvents = 'auto';
              } else if (behind === 3) {
                leftStyle = '11%';
                scale = 0.45;
                zIndex = 15;
                opacity = 0.78;
                pointerEvents = 'auto';
              } else if (behind === 4) {
                leftStyle = '3%';
                scale = 0.35;
                zIndex = 10;
                opacity = 0.52;
                pointerEvents = 'auto';
              } else if (behind === 5) {
                leftStyle = '-5%';
                scale = 0.28;
                zIndex = 5;
                opacity = 0;
                pointerEvents = 'none';
              } else if (behind === totalLooks - 1) {
                leftStyle = '82%';
                scale = 0.86;
                zIndex = 28;
                opacity = 0;
                pointerEvents = 'none';
              } else {
                leftStyle = '82%';
                scale = 0.86;
                zIndex = 1;
                opacity = 0;
                pointerEvents = 'none';
                disableTransition = true;
              }

              const isFront = behind === 0;

              return (
                <button
                  key={look.lookNumber}
                  type="button"
                  onClick={() => handleSelectCard(idx)}
                  aria-label={`Look ${look.lookNumber}: ${prod.name}`}
                  style={{
                    left: leftStyle,
                    transform: `translate(-50%, -50%) scale(${scale})`,
                    zIndex,
                    opacity,
                    pointerEvents,
                    transition: disableTransition
                      ? 'none'
                      : 'left 850ms cubic-bezier(0.22, 1, 0.36, 1), transform 850ms cubic-bezier(0.22, 1, 0.36, 1), opacity 650ms ease'
                  }}
                  className={`group absolute top-1/2 w-[360px] aspect-[3/4] overflow-hidden bg-[#E5DDD2] origin-center cursor-pointer will-change-transform ${
                    isFront
                      ? 'shadow-[0_28px_60px_rgba(26,26,26,0.20)]'
                      : 'shadow-[0_14px_30px_rgba(26,26,26,0.12)] hover:brightness-105'
                  }`}
                >
                  <FashionImage
                    src={look.image}
                    alt={`${prod.name} — Look ${look.lookNumber}`}
                    objectPosition={look.objectPosition || 'center top'}
                    imageFilter={look.imageFilter}
                    className="transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                </button>
              );
            })}
          </div>

          <div className="lg:col-span-4 lg:pl-6 max-w-sm">
            <div ref={desktopDetailsRef} key={activeLook.lookNumber}>
              <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#6B6560] mb-2 tabular-nums">
                LOOK {activeLook.lookNumber}
              </p>

              <h3 className="font-editorial font-normal text-[34px] uppercase tracking-[0.04em] text-[#1A1A1A] leading-[1.12]">
                {activeProduct.name}
              </h3>

              <div className="mt-2.5 flex items-baseline gap-3">
                <span className="text-sm font-semibold text-[#1A1A1A] tabular-nums">
                  {formatPKR(activeProduct.price)}
                </span>
                {activeProduct.originalPrice && (
                  <span className="text-xs text-[#6B6560] line-through tabular-nums">
                    {formatPKR(activeProduct.originalPrice)}
                  </span>
                )}
              </div>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {RUNWAY_SIZES.map((size) => {
                  const isSelected = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => setSelectedSize(size)}
                      className={`min-w-[40px] h-9 px-2.5 text-[11px] font-medium border transition-colors cursor-pointer ${
                        isSelected
                          ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                          : 'border-black/15 bg-white/75 text-[#1A1A1A] hover:border-[#1A1A1A]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() =>
                    addToCart(activeProduct, {
                      size: selectedSize,
                      openDrawer: true
                    })
                  }
                  className="px-7 py-3.5 bg-[#23201E] text-white text-[10.5px] font-medium uppercase tracking-[0.2em] hover:bg-[#54141B] transition-colors cursor-pointer whitespace-nowrap"
                >
                  ADD TO BAG
                </button>
                <button
                  type="button"
                  onClick={() => navigateToProduct(activeProduct.slug)}
                  className="py-3 text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#1A1A1A] hover:text-[#54141B] transition-colors cursor-pointer whitespace-nowrap"
                >
                  VIEW DETAILS
                </button>
              </div>
              <a
                href={buildProductWhatsAppUrl({
                  product: activeProduct,
                  size: selectedSize
                })}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-2 text-[10.5px] font-medium uppercase tracking-[0.18em] text-[#1E5631] hover:underline underline-offset-4 cursor-pointer"
              >
                <MessageCircle className="w-3.5 h-3.5" />
                <span>Order this look on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Runway Navigation Controls (Mobile + Desktop) */}
        <div className="mt-8 sm:mt-10 flex items-center justify-between max-w-[420px] mx-auto lg:max-w-none">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={handlePrev}
              onPointerEnter={(e) => handleStageButtonHover(e, 1.08)}
              onPointerLeave={(e) => handleStageButtonHover(e, 1)}
              aria-label="Previous runway look"
              className="w-10 h-10 lg:w-8 lg:h-8 rounded-full border border-black/20 flex items-center justify-center text-[#1A1A1A] hover:border-[#1A1A1A] hover:bg-white/60 transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" strokeWidth={1.5} />
            </button>

            <div className="flex items-center gap-3 text-[11px] tracking-[0.12em] tabular-nums text-[#1A1A1A]">
              <span className="font-semibold">{activeLook.lookNumber}</span>
              <span className="text-[#6B6560]">/</span>
              <span className="text-[#6B6560]">0{totalLooks}</span>
              <div className="w-20 sm:w-28 h-[1.5px] bg-black/15 relative overflow-hidden">
                <div
                  ref={progressFillRef}
                  className="absolute left-0 top-0 bottom-0 bg-[#1A1A1A]"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
            </div>

            <button
              type="button"
              onClick={handleNext}
              onPointerEnter={(e) => handleStageButtonHover(e, 1.08)}
              onPointerLeave={(e) => handleStageButtonHover(e, 1)}
              aria-label="Next runway look"
              className="w-10 h-10 lg:w-8 lg:h-8 rounded-full border border-black/20 flex items-center justify-center text-[#1A1A1A] hover:border-[#1A1A1A] hover:bg-white/60 transition-colors cursor-pointer"
            >
              <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.5} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            onPointerEnter={(e) => handleStageButtonHover(e, 1.08)}
            onPointerLeave={(e) => handleStageButtonHover(e, 1)}
            aria-label="Scroll back to top"
            className="w-10 h-10 rounded-full border border-black/20 flex items-center justify-center text-[#1A1A1A] hover:border-[#1A1A1A] hover:bg-white/70 transition-colors cursor-pointer"
          >
            <ArrowUp className="w-4 h-4" strokeWidth={1.5} />
          </button>
        </div>
      </div>
    </section>
  );
};
