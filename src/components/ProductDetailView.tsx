import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Heart,
  MessageCircle,
  Minus,
  Plus,
  Ruler,
  ShieldCheck,
  Star,
  Truck,
  ZoomIn
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPKR, PRODUCTS } from '../data/products';
import { SizeOption } from '../types';
import { buildProductWhatsAppUrl, WHATSAPP_DISPLAY_NUMBER } from '../utils/whatsapp';
import {
  attachMacDockEffect,
  attachVelocitySkew,
  gsap,
  prefersReducedMotion,
  SplitWords
} from '../utils/gsap';
import { FashionImage } from './FashionImage';
import { ProductCard } from './ProductCard';

export const ProductDetailView: React.FC = () => {
  const {
    activeProductSlug,
    navigateHome,
    navigateToCollection,
    addToCart,
    navigateToCheckout,
    toggleWishlist,
    isWishlisted,
    setInfoModal,
    getReviewsForProduct,
    addProductReview
  } = useStore();

  const product =
    PRODUCTS.find((p) => p.slug === activeProductSlug) || PRODUCTS[0];

  const defaultColorName =
    product.colors.find((c) => !c.imageFilter || c.imageFilter === 'none')?.name ||
    product.colors[0]?.name ||
    '';

  const [activeGalleryIdx, setActiveGalleryIdx] = useState(0);
  const [selectedColor, setSelectedColor] = useState(defaultColorName);
  const [selectedSize, setSelectedSize] = useState<SizeOption>(
    product.sizes.includes('M') ? 'M' : product.sizes[0]
  );
  const [quantity, setQuantity] = useState(1);
  const [zoomActive, setZoomActive] = useState(false);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 35 });
  const [openSection, setOpenSection] = useState<'details' | 'delivery' | 'care'>('details');

  const touchStartX = useRef<number | null>(null);
  const pdpSectionRef = useRef<HTMLElement>(null);
  const thumbDockRef = useRef<HTMLDivElement>(null);
  const stageRevealRef = useRef<HTMLDivElement>(null);
  const relatedSectionRef = useRef<HTMLDivElement>(null);
  const reviewsSectionRef = useRef<HTMLDivElement>(null);

  // Review form state
  const [reviewAuthor, setReviewAuthor] = useState('');
  const [reviewCity, setReviewCity] = useState('Lahore');
  const [reviewTitle, setReviewTitle] = useState('');
  const [reviewComment, setReviewComment] = useState('');
  const [reviewRating, setReviewRating] = useState(5);

  useEffect(() => {
    setActiveGalleryIdx(0);
    setSelectedColor(defaultColorName);
    setSelectedSize(product.sizes.includes('M') ? 'M' : product.sizes[0]);
    setQuantity(1);
    setZoomActive(false);
  }, [product.id, defaultColorName]);

  useEffect(() => {
    const detachThumbDock = attachMacDockEffect(thumbDockRef.current, '.gsap-pdp-thumb', {
      maxScale: 1.12,
      neighborScale: 1.05
    });

    if (prefersReducedMotion()) {
      return () => detachThumbDock();
    }

    const detachRelatedSkew = attachVelocitySkew(
      relatedSectionRef.current,
      '.gsap-velocity-card',
      3
    );

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gsap-pdp-word',
        { y: '105%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 0.72,
          stagger: 0.055,
          ease: 'power3.out',
          clearProps: 'transform'
        }
      );

      gsap.fromTo(
        '.gsap-pdp-meta-stagger',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.075,
          ease: 'power3.out',
          clearProps: 'transform'
        }
      );

      if (reviewsSectionRef.current) {
        gsap.fromTo(
          '.gsap-pdp-review-block',
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: reviewsSectionRef.current, start: 'top 82%', once: true }
          }
        );
      }

      if (relatedSectionRef.current) {
        gsap.fromTo(
          relatedSectionRef.current.querySelectorAll('.gsap-product-card'),
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: relatedSectionRef.current, start: 'top 80%', once: true }
          }
        );
      }
    }, pdpSectionRef);

    return () => {
      detachThumbDock();
      detachRelatedSkew();
      ctx.revert();
    };
  }, [product.id]);

  useEffect(() => {
    if (!stageRevealRef.current || prefersReducedMotion()) return;
    gsap.fromTo(
      stageRevealRef.current,
      { clipPath: 'inset(4% 0% 4% 0%)', opacity: 0.75, scale: 1.04 },
      {
        clipPath: 'inset(0% 0% 0% 0%)',
        opacity: 1,
        scale: 1,
        duration: 0.65,
        ease: 'power3.out',
        clearProps: 'clipPath,transform'
      }
    );
  }, [product.id, activeGalleryIdx]);

  const gallery =
    product.gallery.length > 0
      ? product.gallery
      : [
          {
            id: 'default',
            src: product.primaryImage,
            alt: product.name,
            objectPosition: product.primaryObjectPosition,
            imageFilter: product.primaryFilter
          }
        ];

  const activePhoto = gallery[activeGalleryIdx] || gallery[0];
  const activeColorObj =
    product.colors.find((c) => c.name === selectedColor) || product.colors[0];
  const wishlisted = isWishlisted(product.id);
  const reviews = getReviewsForProduct(product);

  const relatedProducts = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleImageMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!zoomActive) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) });
  };

  const handleGalleryTouchStart = (e: React.TouchEvent) => {
    if (zoomActive) return;
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleGalleryTouchEnd = (e: React.TouchEvent) => {
    if (zoomActive || touchStartX.current === null || gallery.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = touchStartX.current - endX;
    if (Math.abs(delta) > 36) {
      if (delta > 0) {
        setActiveGalleryIdx((prev) => (prev + 1) % gallery.length);
      } else {
        setActiveGalleryIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
      }
    }
    touchStartX.current = null;
  };

  const handleBuyNow = () => {
    addToCart(product, {
      color: activeColorObj?.name,
      size: selectedSize,
      quantity,
      openDrawer: false
    });
    navigateToCheckout();
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewAuthor.trim() || !reviewComment.trim()) return;
    addProductReview(product.id, {
      author: reviewAuthor.trim(),
      city: reviewCity.trim() || 'Pakistan',
      rating: reviewRating,
      title: reviewTitle.trim() || 'Verified Purchase Review',
      comment: reviewComment.trim(),
      sizePurchased: selectedSize
    });
    setReviewAuthor('');
    setReviewTitle('');
    setReviewComment('');
  };

  return (
    <section
      ref={pdpSectionRef}
      className="max-w-[1440px] mx-auto px-4 sm:px-8 lg:px-12 py-6 sm:py-12 pb-28 lg:pb-14"
    >
      {/* Breadcrumb */}
      <div className="flex flex-wrap items-center gap-2 text-[10.5px] uppercase tracking-[0.16em] text-[#6B6560] mb-5 sm:mb-8">
        <button
          type="button"
          onClick={navigateHome}
          className="inline-flex items-center gap-1.5 hover:text-[#1A1A1A] cursor-pointer py-1"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Home</span>
        </button>
        <span>/</span>
        <button
          type="button"
          onClick={() => navigateToCollection(product.collections[0] || 'dresses')}
          className="hover:text-[#1A1A1A] cursor-pointer py-1"
        >
          {product.categoryLabel}
        </button>
        <span>/</span>
        <span className="text-[#1A1A1A] truncate max-w-[180px] sm:max-w-none">{product.name}</span>
      </div>

      {/* Main Split: Swipeable Left Gallery + Right Contiguous Purchase Module */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
        {/* Left: Swipeable & Zoomable Gallery */}
        <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-3 sm:gap-4">
          {gallery.length > 1 && (
            <div
              ref={thumbDockRef}
              className="flex sm:flex-col gap-2.5 overflow-x-auto sm:w-20 shrink-0 pb-1 no-scrollbar"
            >
              {gallery.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveGalleryIdx(idx)}
                  className={`gsap-pdp-thumb w-16 sm:w-20 aspect-[3/4] overflow-hidden border transition-all cursor-pointer shrink-0 ${
                    idx === activeGalleryIdx
                      ? 'border-[#1A1A1A] ring-1 ring-[#1A1A1A]'
                      : 'border-black/10 opacity-75 hover:opacity-100'
                  }`}
                >
                  <FashionImage
                    src={item.src}
                    alt={item.alt}
                    objectPosition={item.objectPosition || 'center top'}
                    imageFilter={activeColorObj?.imageFilter || item.imageFilter}
                  />
                </button>
              ))}
            </div>
          )}

          {/* Primary Swipeable & Zoomable Stage */}
          <div className="flex-1">
            <div
              onClick={() => setZoomActive((z) => !z)}
              onMouseMove={handleImageMouseMove}
              onMouseLeave={() => setZoomActive(false)}
              onTouchStart={handleGalleryTouchStart}
              onTouchEnd={handleGalleryTouchEnd}
              className={`relative aspect-[3/4] w-full overflow-hidden bg-[#EFEAE2] border border-black/5 shadow-[0_14px_38px_rgba(26,26,26,0.08)] ${
                zoomActive ? 'cursor-zoom-out' : 'cursor-zoom-in'
              }`}
            >
              <div ref={stageRevealRef} className="w-full h-full will-change-transform">
                <div
                  style={{
                    transform: zoomActive ? 'scale(1.85)' : 'scale(1)',
                    transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`
                  }}
                  className="w-full h-full transition-transform duration-200 ease-out"
                >
                  <FashionImage
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    objectPosition={activePhoto.objectPosition || 'center top'}
                    imageFilter={activeColorObj?.imageFilter || activePhoto.imageFilter}
                  />
                </div>
              </div>

              {/* Mobile Gallery Prev/Next Arrows */}
              {gallery.length > 1 && !zoomActive && (
                <>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveGalleryIdx((prev) => (prev - 1 + gallery.length) % gallery.length);
                    }}
                    aria-label="Previous photo"
                    className="sm:hidden absolute left-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 text-[#1A1A1A] flex items-center justify-center shadow-sm cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveGalleryIdx((prev) => (prev + 1) % gallery.length);
                    }}
                    aria-label="Next photo"
                    className="sm:hidden absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-white/85 text-[#1A1A1A] flex items-center justify-center shadow-sm cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </>
              )}

              <div className="absolute bottom-3 right-3 px-3 py-1.5 bg-[#F7F4EF]/90 backdrop-blur-sm border border-black/10 text-[10px] uppercase tracking-[0.16em] text-[#1A1A1A] flex items-center gap-1.5 pointer-events-none">
                <ZoomIn className="w-3.5 h-3.5" />
                <span>{zoomActive ? 'Tap to Reset' : 'Tap to Zoom'}</span>
              </div>

              {gallery.length > 1 && (
                <div className="sm:hidden absolute bottom-3 left-3 px-2.5 py-1 bg-[#1A1A1A]/75 text-white text-[10px] tracking-[0.14em] tabular-nums pointer-events-none">
                  {activeGalleryIdx + 1} / {gallery.length}
                </div>
              )}
            </div>

            {activePhoto.caption && (
              <p className="mt-2.5 text-xs text-[#6B6560] tracking-wide">
                {activePhoto.caption} — {activeColorObj?.name}
              </p>
            )}
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 space-y-6">
          <div className="gsap-pdp-meta-stagger border-b border-black/10 pb-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#54141B] mb-2">
              {product.categoryLabel} · {product.fabric}
            </p>
            <h1 className="font-editorial text-3xl sm:text-4xl text-[#1A1A1A] leading-tight">
              <SplitWords key={product.slug} text={product.name} unitClass="gsap-pdp-word" />
            </h1>
            <p className="mt-1.5 text-sm text-[#6B6560]">{product.subtitle}</p>

            <div className="mt-4 flex items-baseline gap-3 tabular-nums">
              <span className="text-xl font-semibold text-[#1A1A1A]">
                {formatPKR(product.price)}
              </span>
              {product.originalPrice && (
                <>
                  <span className="text-sm text-[#6B6560] line-through">
                    {formatPKR(product.originalPrice)}
                  </span>
                  <span className="text-[11px] uppercase tracking-[0.16em] text-[#54141B] font-semibold">
                    Save {formatPKR(product.originalPrice - product.price)}
                  </span>
                </>
              )}
            </div>
          </div>

          {/* Color Selector */}
          <div>
            <div className="flex items-center justify-between text-xs mb-2.5">
              <span className="uppercase tracking-[0.16em] text-[#6B6560]">
                Color: <strong className="text-[#1A1A1A] font-medium">{activeColorObj?.name}</strong>
              </span>
            </div>
            <div className="flex flex-wrap gap-2">
              {product.colors.map((c) => {
                const active = c.name === activeColorObj?.name;
                return (
                  <button
                    key={c.name}
                    type="button"
                    onClick={() => setSelectedColor(c.name)}
                    className={`min-h-[40px] px-3 py-2 text-xs border transition-colors flex items-center gap-2 cursor-pointer ${
                      active
                        ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                        : 'border-black/15 bg-white text-[#1A1A1A] hover:border-[#1A1A1A]'
                    }`}
                  >
                    <span
                      className="w-3 h-3 rounded-full border border-black/20"
                      style={{ backgroundColor: c.hex }}
                      aria-hidden="true"
                    />
                    <span>{c.name}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Size Selector */}
          <div>
            <div className="flex items-center justify-between text-xs mb-2.5">
              <span className="uppercase tracking-[0.16em] text-[#6B6560]">
                Size: <strong className="text-[#1A1A1A] font-medium">{selectedSize}</strong>
              </span>
              <button
                type="button"
                onClick={() => setInfoModal('size-guide')}
                className="inline-flex items-center gap-1 text-xs text-[#54141B] underline underline-offset-4 hover:opacity-80 cursor-pointer py-1"
              >
                <Ruler className="w-3.5 h-3.5" />
                <span>Size Guide</span>
              </button>
            </div>
            <div className="grid grid-cols-6 gap-1.5 sm:gap-2">
              {product.sizes.map((size) => {
                const active = size === selectedSize;
                return (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`h-11 text-xs font-medium border transition-colors cursor-pointer ${
                      active
                        ? 'border-[#1A1A1A] bg-[#1A1A1A] text-white'
                        : 'border-black/15 bg-white text-[#1A1A1A] hover:border-[#1A1A1A]'
                    }`}
                  >
                    {size}
                  </button>
                );
              })}
            </div>
            <p className="mt-2 text-xs text-[#6B6560]">
              {product.fitNote} · {product.lengthNote}
            </p>
          </div>

          {/* Quantity + Action Buttons */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-2.5 sm:gap-3">
              <div className="flex items-center border border-black/20 bg-white h-12">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="w-11 h-full flex items-center justify-center text-[#1A1A1A] hover:bg-[#EFEAE2] cursor-pointer"
                >
                  <Minus className="w-3.5 h-3.5" />
                </button>
                <span className="w-9 text-center text-sm font-medium tabular-nums">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="w-11 h-full flex items-center justify-center text-[#1A1A1A] hover:bg-[#EFEAE2] cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() =>
                  addToCart(product, {
                    color: activeColorObj?.name,
                    size: selectedSize,
                    quantity,
                    openDrawer: true
                  })
                }
                className="flex-1 h-12 bg-[#1A1A1A] hover:bg-[#54141B] text-white text-[11px] font-medium uppercase tracking-[0.16em] sm:tracking-[0.2em] transition-colors cursor-pointer whitespace-nowrap px-3"
              >
                ADD TO BAG — {formatPKR(product.price * quantity)}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className={`w-12 h-12 border flex items-center justify-center transition-colors cursor-pointer shrink-0 ${
                  wishlisted
                    ? 'border-[#54141B] bg-[#54141B] text-white'
                    : 'border-black/20 bg-white text-[#1A1A1A] hover:border-[#1A1A1A]'
                }`}
              >
                <Heart className="w-4 h-4" fill={wishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              className="w-full h-12 bg-[#54141B] hover:bg-[#6B1A23] text-white text-[11px] font-medium uppercase tracking-[0.22em] transition-colors cursor-pointer"
            >
              BUY NOW — EXPRESS COD CHECKOUT
            </button>

            <a
              href={buildProductWhatsAppUrl({
                product,
                size: selectedSize,
                color: activeColorObj?.name,
                quantity
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-12 border border-[#1E5631] bg-[#1E5631]/5 hover:bg-[#1E5631] text-[#1E5631] hover:text-white text-[11px] font-medium uppercase tracking-[0.18em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>ORDER ON WHATSAPP · {WHATSAPP_DISPLAY_NUMBER}</span>
            </a>
          </div>

          {/* Trust Micro-Row */}
          <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-[#6B6560]">
            <div className="flex items-center gap-2 p-3 bg-white/70 border border-black/10">
              <Truck className="w-4 h-4 text-[#54141B] shrink-0" />
              <span>2–4 Days Pakistan Delivery</span>
            </div>
            <div className="flex items-center gap-2 p-3 bg-white/70 border border-black/10">
              <ShieldCheck className="w-4 h-4 text-[#54141B] shrink-0" />
              <span>7-Day Easy Size Exchange</span>
            </div>
          </div>

          {/* Product Details Accordions */}
          <div className="border-t border-black/10 divide-y divide-black/10">
            <div>
              <button
                type="button"
                onClick={() =>
                  setOpenSection(openSection === 'details' ? 'delivery' : 'details')
                }
                className="w-full min-h-[48px] py-3.5 flex items-center justify-between text-xs font-medium uppercase tracking-[0.18em] text-[#1A1A1A] cursor-pointer"
              >
                <span>Description &amp; Tailoring Details</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openSection === 'details' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openSection === 'details' && (
                <div className="pb-5 text-sm text-[#6B6560] space-y-3 leading-relaxed">
                  <p>{product.description}</p>
                  <ul className="list-disc pl-5 space-y-1 text-xs">
                    {product.details.map((d) => (
                      <li key={d}>{d}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() =>
                  setOpenSection(openSection === 'delivery' ? 'details' : 'delivery')
                }
                className="w-full min-h-[48px] py-3.5 flex items-center justify-between text-xs font-medium uppercase tracking-[0.18em] text-[#1A1A1A] cursor-pointer"
              >
                <span>Delivery &amp; Cash on Delivery</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openSection === 'delivery' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openSection === 'delivery' && (
                <div className="pb-5 text-sm text-[#6B6560] space-y-2 leading-relaxed">
                  <p>
                    Complimentary shipping across Pakistan on orders above Rs. 5,000 (standard Rs.
                    250 below threshold).
                  </p>
                  <p>
                    Lahore, Islamabad &amp; Karachi deliveries arrive in 2–3 business days; other
                    cities in 3–4 business days. Cash on Delivery (COD) available nationwide.
                  </p>
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                onClick={() => setOpenSection(openSection === 'care' ? 'details' : 'care')}
                className="w-full min-h-[48px] py-3.5 flex items-center justify-between text-xs font-medium uppercase tracking-[0.18em] text-[#1A1A1A] cursor-pointer"
              >
                <span>Fabric &amp; Care Instructions</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    openSection === 'care' ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openSection === 'care' && (
                <div className="pb-5 text-sm text-[#6B6560] space-y-2">
                  <p className="text-xs font-medium text-[#1A1A1A]">{product.fabric}</p>
                  <ul className="list-disc pl-5 space-y-1 text-xs">
                    {product.careInstructions.map((c) => (
                      <li key={c}>{c}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section */}
      <div
        ref={reviewsSectionRef}
        className="mt-16 sm:mt-20 pt-12 sm:pt-14 border-t border-black/10 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12"
      >
        <div className="gsap-pdp-review-block lg:col-span-7 space-y-5">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#6B6560] mb-1">
              Client Notes
            </p>
            <h2 className="font-editorial text-3xl text-[#1A1A1A]">
              Customer Reviews ({reviews.length})
            </h2>
          </div>

          {reviews.length === 0 ? (
            <div className="p-6 bg-white/70 border border-black/10 text-sm text-[#6B6560]">
              Be the first to share your fit &amp; fabric notes on the {product.name}.
            </div>
          ) : (
            <div className="space-y-4">
              {reviews.map((rev) => (
                <div key={rev.id} className="p-5 sm:p-6 bg-white/80 border border-black/10">
                  <div className="flex items-center justify-between gap-4 mb-2">
                    <div className="flex items-center gap-1 text-[#54141B]">
                      {Array.from({ length: rev.rating }).map((_, idx) => (
                        <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                      ))}
                    </div>
                    <span className="text-xs text-[#6B6560]">{rev.date}</span>
                  </div>
                  <h3 className="font-editorial text-xl text-[#1A1A1A]">{rev.title}</h3>
                  <p className="mt-1.5 text-sm text-[#6B6560] leading-relaxed">{rev.comment}</p>
                  <p className="mt-3 text-xs text-[#1A1A1A]">
                    <strong>{rev.author}</strong> · {rev.city} · Size {rev.sizePurchased}
                  </p>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Add Review Form */}
        <form
          onSubmit={handleReviewSubmit}
          className="gsap-pdp-review-block lg:col-span-5 bg-white/85 border border-black/10 p-6 sm:p-8 space-y-4 h-fit"
        >
          <h3 className="font-editorial text-2xl text-[#1A1A1A]">Write a Review</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <input
              type="text"
              required
              value={reviewAuthor}
              onChange={(e) => setReviewAuthor(e.target.value)}
              placeholder="Your Name"
              className="px-3.5 py-3 bg-[#F7F4EF] border border-black/15 text-sm focus:outline-none focus:border-[#1A1A1A]"
            />
            <input
              type="text"
              value={reviewCity}
              onChange={(e) => setReviewCity(e.target.value)}
              placeholder="City (e.g., Lahore)"
              className="px-3.5 py-3 bg-[#F7F4EF] border border-black/15 text-sm focus:outline-none focus:border-[#1A1A1A]"
            />
          </div>

          <div className="flex items-center gap-2 text-xs text-[#6B6560]">
            <span>Rating:</span>
            {[1, 2, 3, 4, 5].map((num) => (
              <button
                key={num}
                type="button"
                onClick={() => setReviewRating(num)}
                aria-label={`Rate ${num} stars`}
                className="p-1.5 text-[#54141B] cursor-pointer"
              >
                <Star className={`w-4 h-4 ${num <= reviewRating ? 'fill-current' : ''}`} />
              </button>
            ))}
          </div>

          <input
            type="text"
            value={reviewTitle}
            onChange={(e) => setReviewTitle(e.target.value)}
            placeholder="Review headline"
            className="w-full px-3.5 py-3 bg-[#F7F4EF] border border-black/15 text-sm focus:outline-none focus:border-[#1A1A1A]"
          />

          <textarea
            required
            rows={3}
            value={reviewComment}
            onChange={(e) => setReviewComment(e.target.value)}
            placeholder="Share notes on fit, drape, and fabric..."
            className="w-full px-3.5 py-3 bg-[#F7F4EF] border border-black/15 text-sm focus:outline-none focus:border-[#1A1A1A]"
          />

          <button
            type="submit"
            className="w-full h-12 bg-[#1A1A1A] hover:bg-[#54141B] text-white text-[11px] font-medium uppercase tracking-[0.2em] transition-colors cursor-pointer"
          >
            Submit Review
          </button>
        </form>
      </div>

      {/* Related Products */}
      <div
        ref={relatedSectionRef}
        className="mt-16 sm:mt-20 pt-12 sm:pt-14 border-t border-black/10"
      >
        <div className="flex items-end justify-between mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#6B6560] mb-1">
              Complete Your Wardrobe
            </p>
            <h2 className="font-editorial text-3xl text-[#1A1A1A]">You May Also Love</h2>
          </div>
          <button
            type="button"
            onClick={() => navigateToCollection('dresses')}
            className="text-[11px] uppercase tracking-[0.18em] text-[#1A1A1A] border-b border-[#1A1A1A] pb-0.5 cursor-pointer"
          >
            View All Dresses
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3.5 gap-y-8 sm:gap-x-7">
          {relatedProducts.map((rel) => (
            <ProductCard key={rel.id} product={rel} />
          ))}
        </div>
      </div>

      {/* Sticky Bottom Mobile Add-To-Bag Bar (< lg) */}
      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 bg-[#FAF8F5]/95 backdrop-blur-md border-t border-black/10 px-4 py-2.5 flex items-center justify-between gap-3 shadow-[0_-4px_18px_rgba(26,26,26,0.06)]">
        <div className="min-w-0">
          <p className="font-editorial text-lg text-[#1A1A1A] truncate leading-tight">
            {product.name}
          </p>
          <p className="text-xs font-semibold text-[#54141B] tabular-nums">
            {formatPKR(product.price)} · Size {selectedSize}
          </p>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          <a
            href={buildProductWhatsAppUrl({
              product,
              size: selectedSize,
              color: activeColorObj?.name,
              quantity
            })}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Order via WhatsApp"
            className="w-11 h-11 border border-[#1E5631] text-[#1E5631] flex items-center justify-center cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={() =>
              addToCart(product, {
                color: activeColorObj?.name,
                size: selectedSize,
                quantity,
                openDrawer: true
              })
            }
            className="h-11 px-5 bg-[#1A1A1A] active:bg-[#54141B] text-white text-[10.5px] font-medium uppercase tracking-[0.18em] shrink-0 cursor-pointer"
          >
            Add to Bag
          </button>
        </div>
      </div>
    </section>
  );
};
