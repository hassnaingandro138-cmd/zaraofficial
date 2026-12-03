import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Menu,
  Search,
  ShoppingBag,
  User,
  X
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COLLECTION_META, IMG_KOREAN_FLORAL, IMG_ROMA_SAGE } from '../data/products';
import { CollectionId } from '../types';
import { attachMacDockEffect, gsap, prefersReducedMotion } from '../utils/gsap';
import { FashionImage } from './FashionImage';

const ANNOUNCEMENTS = [
  'NEW: FIND YOUR PERFECT FIT WITH OUR SIZE GUIDE',
  'TRUSTED BY 100,000+ FASHION LOVERS ACROSS PAKISTAN ♥',
  'FREE NATIONWIDE DELIVERY ON ORDERS ABOVE RS. 5,000'
];

export const ZaraOficialMonogram: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`flex flex-col items-center select-none ${className}`}>
    <svg
      width="32"
      height="30"
      viewBox="0 0 44 40"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M8.5 8.5H34.5V10.6L13.2 30.2H34.5V32.3H8.5V30.2L29.8 10.6H8.5V8.5Z"
        fill="currentColor"
      />
      <path d="M37.5 10.6L16.2 30.2" stroke="currentColor" strokeWidth="1.35" />
      <path d="M8.5 8.5V12.8M34.5 28V32.3" stroke="currentColor" strokeWidth="1.1" />
    </svg>
    <span className="text-[7.5px] tracking-[0.24em] font-semibold uppercase mt-0.5 leading-none whitespace-nowrap">
      ZARA OFICIAL
    </span>
  </div>
);

export const Header: React.FC = () => {
  const {
    page,
    activeCollection,
    cartCount,
    wishlist,
    navigateHome,
    navigateToCollection,
    navigateToProduct,
    setIsCartOpen,
    setIsWishlistOpen,
    setIsSearchOpen,
    setIsAccountOpen,
    setInfoModal
  } = useStore();

  const [announcementIdx, setAnnouncementIdx] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'new-in' | 'tops' | null>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navDockRef = useRef<HTMLElement>(null);
  const iconsDockRef = useRef<HTMLDivElement>(null);
  const megaDropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (document.visibilityState === 'visible') {
        setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length);
      }
    }, 5000);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    const detachNav = attachMacDockEffect(navDockRef.current, '.gsap-nav-dock-item', {
      maxScale: 1.25,
      neighborScale: 1.12,
      outerNeighborScale: 1.05
    });
    const detachIcons = attachMacDockEffect(iconsDockRef.current, '.gsap-header-dock-item', {
      maxScale: 1.36,
      neighborScale: 1.18,
      outerNeighborScale: 1.08
    });
    return () => {
      detachNav();
      detachIcons();
    };
  }, []);

  useEffect(() => {
    if (!openDropdown || !megaDropdownRef.current || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        megaDropdownRef.current,
        { opacity: 0, y: -10 },
        { opacity: 1, y: 0, duration: 0.3, ease: 'power3.out', clearProps: 'transform' }
      );
      gsap.fromTo(
        '.gsap-mega-item',
        { opacity: 0, y: 8 },
        { opacity: 1, y: 0, duration: 0.32, stagger: 0.025, ease: 'power2.out', clearProps: 'transform' }
      );
    }, megaDropdownRef);
    return () => ctx.revert();
  }, [openDropdown]);

  const isTransparentHeroHeader = page === 'home' && !scrolled && !openDropdown;

  const handleNavCollection = (id: CollectionId) => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    navigateToCollection(id);
  };

  const scrollToReviews = () => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
    if (page !== 'home') {
      navigateHome();
      window.setTimeout(() => {
        document.getElementById('reviews-section')?.scrollIntoView({ behavior: 'smooth' });
      }, 150);
    } else {
      document.getElementById('reviews-section')?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="w-full z-40">
      {/* Slim Burgundy Announcement Bar */}
      <div className="h-8 bg-[#54141B] text-white px-3 sm:px-4 flex items-center justify-center relative z-50 text-[10px] sm:text-[10.5px] tracking-[0.14em] sm:tracking-[0.16em] font-medium">
        <div className="max-w-3xl w-full flex items-center justify-between gap-2 sm:gap-4">
          <button
            type="button"
            onClick={() =>
              setAnnouncementIdx((prev) => (prev - 1 + ANNOUNCEMENTS.length) % ANNOUNCEMENTS.length)
            }
            aria-label="Previous announcement"
            className="p-1.5 text-white/80 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => {
              if (announcementIdx === 0) setInfoModal('size-guide');
              else if (announcementIdx === 2) setInfoModal('shipping');
              else handleNavCollection('best-sellers');
            }}
            className="truncate text-center uppercase hover:opacity-85 transition-opacity cursor-pointer flex-1"
          >
            {ANNOUNCEMENTS[announcementIdx]}
          </button>
          <button
            type="button"
            onClick={() => setAnnouncementIdx((prev) => (prev + 1) % ANNOUNCEMENTS.length)}
            aria-label="Next announcement"
            className="p-1.5 text-white/80 hover:text-white transition-colors cursor-pointer shrink-0"
          >
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div
        onMouseLeave={() => setOpenDropdown(null)}
        className={`${
          page === 'home' ? 'fixed top-8 left-0 right-0' : 'sticky top-0'
        } z-40 transition-all duration-200 ${
          isTransparentHeroHeader
            ? 'bg-transparent border-b border-transparent pt-1'
            : 'bg-[#FAF8F5]/97 backdrop-blur-md border-b border-black/8 shadow-[0_1px_12px_rgba(26,26,26,0.04)]'
        } ${scrolled && page === 'home' ? '!top-0 !pt-0' : ''}`}
      >
        <div className="max-w-[1440px] mx-auto px-3 sm:px-8 h-14 sm:h-[70px] flex items-center justify-between relative">
          {/* Mobile Left: Hamburger + Wishlist shortcut */}
          <div className="flex items-center gap-0.5 xl:hidden shrink-0">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-label="Open navigation menu"
              className="w-11 h-11 flex items-center justify-center text-[#1A1A1A] hover:text-[#54141B] cursor-pointer"
            >
              <Menu className="w-5 h-5" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              aria-label={`Wishlist (${wishlist.length} saved)`}
              className="relative w-10 h-11 flex items-center justify-center text-[#1A1A1A] hover:text-[#54141B] cursor-pointer"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
              {wishlist.length > 0 && (
                <span className="absolute top-2 right-1 min-w-[14px] h-[14px] px-0.5 rounded-full bg-[#54141B] text-white text-[8px] font-semibold flex items-center justify-center tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </button>
          </div>

          {/* Centered Logo on Mobile (< xl), Left-Aligned Logo on Desktop (>= xl) */}
          <button
            type="button"
            onClick={() => {
              setOpenDropdown(null);
              navigateHome();
            }}
            aria-label="ZARA OFICIAL Home"
            className="text-[#1A1A1A] hover:opacity-75 transition-opacity cursor-pointer shrink-0 absolute left-1/2 -translate-x-1/2 xl:static xl:translate-x-0"
          >
            <ZaraOficialMonogram />
          </button>

          {/* Desktop Editorial Nav Links */}
          <nav
            ref={navDockRef}
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-5 2xl:gap-7 text-[10.5px] font-medium tracking-[0.16em] uppercase text-[#1A1A1A]"
          >
            <div className="py-5" onMouseEnter={() => setOpenDropdown('new-in')}>
              <button
                type="button"
                onClick={() => handleNavCollection('new-arrivals')}
                className={`gsap-nav-dock-item inline-block whitespace-nowrap shrink-0 hover:text-[#54141B] transition-colors cursor-pointer ${
                  page === 'shop' && activeCollection === 'new-arrivals'
                    ? 'text-[#54141B] underline underline-offset-4'
                    : ''
                }`}
              >
                NEW IN
              </button>
            </div>

            <div className="py-5" onMouseEnter={() => setOpenDropdown('tops')}>
              <button
                type="button"
                onClick={() => handleNavCollection('casual-wear')}
                className={`gsap-nav-dock-item inline-block whitespace-nowrap shrink-0 hover:text-[#54141B] transition-colors cursor-pointer ${
                  page === 'shop' && activeCollection === 'casual-wear'
                    ? 'text-[#54141B] underline underline-offset-4'
                    : ''
                }`}
              >
                TOP &amp; SKIRTS EDIT
              </button>
            </div>

            <button
              type="button"
              onMouseEnter={() => setOpenDropdown(null)}
              onClick={() => handleNavCollection('elegant-collection')}
              className={`gsap-nav-dock-item inline-block whitespace-nowrap shrink-0 hover:text-[#54141B] transition-colors cursor-pointer ${
                page === 'shop' && activeCollection === 'elegant-collection'
                  ? 'text-[#54141B] underline underline-offset-4'
                  : ''
              }`}
            >
              WINTER WEAR
            </button>

            <button
              type="button"
              onMouseEnter={() => setOpenDropdown(null)}
              onClick={() => handleNavCollection('sale')}
              className={`gsap-nav-dock-item inline-block whitespace-nowrap shrink-0 hover:text-[#54141B] transition-colors cursor-pointer ${
                page === 'shop' && activeCollection === 'sale'
                  ? 'text-[#54141B] underline underline-offset-4'
                  : ''
              }`}
            >
              SALE
            </button>

            <button
              type="button"
              onMouseEnter={() => setOpenDropdown(null)}
              onClick={scrollToReviews}
              className="gsap-nav-dock-item inline-block whitespace-nowrap shrink-0 hover:text-[#54141B] transition-colors cursor-pointer"
            >
              REVIEWS
            </button>

            <button
              type="button"
              onMouseEnter={() => setOpenDropdown(null)}
              onClick={() => setIsAccountOpen(true)}
              className="gsap-nav-dock-item inline-block whitespace-nowrap shrink-0 hover:text-[#54141B] transition-colors cursor-pointer"
            >
              ORDER TRACKING
            </button>

            <button
              type="button"
              onMouseEnter={() => setOpenDropdown(null)}
              onClick={() => setInfoModal('contact')}
              className="gsap-nav-dock-item inline-block whitespace-nowrap shrink-0 hover:text-[#54141B] transition-colors cursor-pointer"
            >
              CONTACT
            </button>

            <button
              type="button"
              onMouseEnter={() => setOpenDropdown(null)}
              onClick={() => setInfoModal('style-quiz')}
              className="gsap-nav-dock-item inline-block whitespace-nowrap shrink-0 hover:text-[#54141B] transition-colors cursor-pointer"
            >
              STYLE QUIZ
            </button>

            <button
              type="button"
              onMouseEnter={() => setOpenDropdown(null)}
              onClick={() => setInfoModal('shipping')}
              className="gsap-nav-dock-item inline-block whitespace-nowrap shrink-0 hover:text-[#54141B] transition-colors cursor-pointer"
            >
              DELIVERY
            </button>
          </nav>

          {/* Right Functional Action Icons */}
          <div ref={iconsDockRef} className="flex items-center gap-0.5 sm:gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search boutique"
              className="gsap-header-dock-item w-10 h-11 flex items-center justify-center text-[#1A1A1A] hover:text-[#54141B] transition-colors cursor-pointer"
            >
              <Search className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={() => setIsAccountOpen(true)}
              aria-label="Account and Order Tracking"
              className="gsap-header-dock-item hidden sm:flex w-10 h-11 items-center justify-center text-[#1A1A1A] hover:text-[#54141B] transition-colors cursor-pointer"
            >
              <User className="w-[18px] h-[18px]" strokeWidth={1.6} />
            </button>

            <button
              type="button"
              onClick={() => setIsWishlistOpen(true)}
              aria-label={`Wishlist (${wishlist.length} saved)`}
              className="gsap-header-dock-item hidden xl:flex relative w-10 h-11 items-center justify-center text-[#1A1A1A] hover:text-[#54141B] transition-colors cursor-pointer"
            >
              <Heart className="w-[18px] h-[18px]" strokeWidth={1.6} />
              {wishlist.length > 0 && (
                <span className="absolute top-2 right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-[#54141B] text-white text-[9px] font-semibold flex items-center justify-center tabular-nums">
                  {wishlist.length}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setIsCartOpen(true)}
              aria-label={`Shopping bag (${cartCount} items)`}
              className="gsap-header-dock-item relative w-10 h-11 flex items-center justify-center text-[#1A1A1A] hover:text-[#54141B] transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-[18px] h-[18px]" strokeWidth={1.6} />
              <span className="absolute top-2 right-1 min-w-[15px] h-[15px] px-1 rounded-full bg-[#1A1A1A] text-white text-[9px] font-semibold flex items-center justify-center tabular-nums">
                {cartCount}
              </span>
            </button>
          </div>
        </div>

        {/* Desktop Mega-Dropdown */}
        {openDropdown && (
          <div
            ref={megaDropdownRef}
            className="hidden xl:block absolute left-0 right-0 top-full bg-[#FAF8F5] border-b border-black/10 shadow-[0_18px_40px_rgba(26,26,26,0.08)]"
          >
            <div className="max-w-[1200px] mx-auto px-8 py-8 grid grid-cols-12 gap-8">
              <div className="col-span-4 space-y-2.5">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B6560]">
                  Curated Collections
                </p>
                <div className="grid grid-cols-1 gap-1.5">
                  {COLLECTION_META.map((col) => (
                    <button
                      key={col.id}
                      type="button"
                      onClick={() => handleNavCollection(col.id)}
                      className="gsap-mega-item text-left py-1 text-sm text-[#1A1A1A] hover:text-[#54141B] hover:translate-x-1 transition-all cursor-pointer flex items-center justify-between"
                    >
                      <span>{col.label}</span>
                      <span className="text-[10px] uppercase tracking-[0.14em] text-[#6B6560]">
                        {col.kicker}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="col-span-3 space-y-2.5 border-l border-black/10 pl-8">
                <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B6560]">
                  Popular Edits
                </p>
                <div className="flex flex-col gap-1.5 text-sm text-[#1A1A1A]">
                  <button
                    type="button"
                    onClick={() => handleNavCollection('korean-bridal')}
                    className="text-left py-1 hover:text-[#54141B] cursor-pointer"
                  >
                    Korean Bridal Couture
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavCollection('turkish-bridal')}
                    className="text-left py-1 hover:text-[#54141B] cursor-pointer"
                  >
                    Turkish Hijab Bridal
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavCollection('korean-inspired')}
                    className="text-left py-1 hover:text-[#54141B] cursor-pointer"
                  >
                    Korean Inspired Dresses
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavCollection('dresses')}
                    className="text-left py-1 hover:text-[#54141B] cursor-pointer"
                  >
                    The Runway Silk Midis
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavCollection('summer-collection')}
                    className="text-left py-1 hover:text-[#54141B] cursor-pointer"
                  >
                    The Chiffon &amp; Summer Edit
                  </button>
                  <button
                    type="button"
                    onClick={() => handleNavCollection('best-sellers')}
                    className="text-left py-1 hover:text-[#54141B] cursor-pointer"
                  >
                    Best Sellers
                  </button>
                </div>
              </div>

              <div className="col-span-5 grid grid-cols-2 gap-4">
                <button
                  type="button"
                  onClick={() => {
                    setOpenDropdown(null);
                    navigateToProduct('roma-dress-in-short-silk');
                  }}
                  className="group text-left cursor-pointer"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-[#EFEAE2] mb-2">
                    <FashionImage
                      src={IMG_ROMA_SAGE}
                      alt="Roma Dress in Short Silk"
                      className="group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <p className="font-editorial text-lg text-[#1A1A1A] leading-tight">
                    Roma Dress in Short Silk
                  </p>
                  <p className="text-xs text-[#6B6560]">Runway Edit · Rs.4,500.00</p>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setOpenDropdown(null);
                    navigateToProduct('seoul-blush-floral-wrap-midi');
                  }}
                  className="group text-left cursor-pointer"
                >
                  <div className="aspect-[3/4] overflow-hidden bg-[#EFEAE2] mb-2">
                    <FashionImage
                      src={IMG_KOREAN_FLORAL}
                      alt="Seoul Blush Floral Wrap Midi"
                      className="group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <p className="font-editorial text-lg text-[#1A1A1A] leading-tight">
                    Seoul Blush Floral Wrap
                  </p>
                  <p className="text-xs text-[#6B6560]">Korean Edit · Rs.3,950.00</p>
                </button>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Animated Luxury Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-50 xl:hidden flex">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="fixed inset-0 bg-black/45 backdrop-blur-xs"
              onClick={() => setMobileMenuOpen(false)}
            />
            <motion.aside
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              aria-label="Mobile Navigation"
              className="relative z-10 w-[86%] max-w-sm bg-[#FAF8F5] h-full flex flex-col justify-between overflow-y-auto shadow-2xl"
            >
              <div>
                <div className="px-6 py-5 flex items-center justify-between border-b border-black/10">
                  <ZaraOficialMonogram />
                  <button
                    type="button"
                    onClick={() => setMobileMenuOpen(false)}
                    aria-label="Close navigation menu"
                    className="w-11 h-11 flex items-center justify-center text-[#1A1A1A] hover:text-[#54141B] cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                {/* Primary Mobile Collections */}
                <div className="px-6 py-5 space-y-1">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#6B6560] mb-3">
                    Shop Collections
                  </p>
                  {[
                    { id: 'new-arrivals' as CollectionId, label: 'New In' },
                    { id: 'korean-bridal' as CollectionId, label: 'Korean Bridal' },
                    { id: 'turkish-bridal' as CollectionId, label: 'Turkish Hijab Bridal' },
                    { id: 'dresses' as CollectionId, label: 'Dresses' },
                    { id: 'casual-wear' as CollectionId, label: 'Top & Skirts' },
                    { id: 'korean-inspired' as CollectionId, label: 'Korean Inspired' },
                    { id: 'elegant-collection' as CollectionId, label: 'Winter Wear & Festive' },
                    { id: 'best-sellers' as CollectionId, label: 'Best Sellers' },
                    { id: 'sale' as CollectionId, label: 'Sale', accent: true }
                  ].map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleNavCollection(item.id)}
                      className={`w-full min-h-[46px] px-2 flex items-center justify-between border-b border-black/5 text-sm font-medium tracking-[0.06em] cursor-pointer transition-colors hover:bg-[#EFEAE2]/60 ${
                        item.accent ? 'text-[#54141B]' : 'text-[#1A1A1A]'
                      }`}
                    >
                      <span className="font-editorial text-xl">{item.label}</span>
                      <ChevronRight className="w-4 h-4 text-[#6B6560]" />
                    </button>
                  ))}
                </div>

                {/* Client Services */}
                <div className="px-6 py-4 space-y-1 bg-[#EFEAE2]/55 border-y border-black/10">
                  <p className="text-[10px] uppercase tracking-[0.22em] text-[#6B6560] mb-2">
                    Client Services
                  </p>
                  <button
                    type="button"
                    onClick={scrollToReviews}
                    className="w-full min-h-[44px] px-2 text-left text-xs uppercase tracking-[0.16em] text-[#1A1A1A] hover:text-[#54141B] cursor-pointer flex items-center justify-between"
                  >
                    <span>Reviews</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#6B6560]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setIsAccountOpen(true);
                    }}
                    className="w-full min-h-[44px] px-2 text-left text-xs uppercase tracking-[0.16em] text-[#1A1A1A] hover:text-[#54141B] cursor-pointer flex items-center justify-between"
                  >
                    <span>Order Tracking</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#6B6560]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setIsWishlistOpen(true);
                    }}
                    className="w-full min-h-[44px] px-2 text-left text-xs uppercase tracking-[0.16em] text-[#1A1A1A] hover:text-[#54141B] cursor-pointer flex items-center justify-between"
                  >
                    <span>Saved Wishlist ({wishlist.length})</span>
                    <Heart className="w-3.5 h-3.5 text-[#54141B]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setInfoModal('style-quiz');
                    }}
                    className="w-full min-h-[44px] px-2 text-left text-xs uppercase tracking-[0.16em] text-[#1A1A1A] hover:text-[#54141B] cursor-pointer flex items-center justify-between"
                  >
                    <span>Style Concierge Quiz</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#6B6560]" />
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setMobileMenuOpen(false);
                      setInfoModal('contact');
                    }}
                    className="w-full min-h-[44px] px-2 text-left text-xs uppercase tracking-[0.16em] text-[#1A1A1A] hover:text-[#54141B] cursor-pointer flex items-center justify-between"
                  >
                    <span>Contact Atelier</span>
                    <ChevronRight className="w-3.5 h-3.5 text-[#6B6560]" />
                  </button>
                </div>
              </div>

              <div className="p-6 text-xs text-[#6B6560] leading-relaxed">
                <p className="font-medium text-[#1A1A1A]">ZARA OFICIAL</p>
                <p className="mt-0.5">Free nationwide delivery above Rs. 5,000.</p>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </header>
  );
};
