import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Check, Instagram, Star } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  COLLECTION_META,
  IMG_BRIDAL_PEARL_TULLE,
  IMG_CHAMPAGNE_SATIN,
  IMG_HERO_GRACE,
  IMG_IVORY_SUMMER,
  IMG_KOREAN_FLORAL,
  IMG_KOREAN_PASTEL,
  IMG_MODEST_WINE,
  IMG_ROMA_SAGE,
  IMG_TR_BRIDAL_PEARL_SATIN,
  PRODUCTS
} from '../data/products';
import { CollectionId } from '../types';
import {
  attachVelocitySkew,
  gsap,
  isTouchDevice,
  prefersReducedMotion,
  ScrollTrigger,
  SplitWords
} from '../utils/gsap';
import { FashionImage } from './FashionImage';
import { ProductCard } from './ProductCard';
import { GSAPCardStack } from './GSAPCardStack';

const ARCH_COLLECTIONS: {
  id: CollectionId;
  title: string;
  image: string;
  objectPosition?: string;
  imageFilter?: string;
}[] = [
  {
    id: 'elegant-collection',
    title: 'SILK EDIT',
    image: IMG_MODEST_WINE,
    objectPosition: 'center top'
  },
  {
    id: 'summer-collection',
    title: 'CHIFFON EDIT',
    image: IMG_KOREAN_PASTEL,
    objectPosition: 'center top'
  },
  {
    id: 'korean-inspired',
    title: 'KOREAN EDIT',
    image: IMG_KOREAN_FLORAL,
    objectPosition: 'center top'
  },
  {
    id: 'casual-wear',
    title: 'TOP & SKIRTS',
    image: IMG_HERO_GRACE,
    objectPosition: '60% top'
  },
  {
    id: 'dresses',
    title: 'MODEST MAXIS',
    image: IMG_ROMA_SAGE,
    objectPosition: 'center top'
  },
  {
    id: 'korean-bridal',
    title: 'KOREAN BRIDAL',
    image: IMG_BRIDAL_PEARL_TULLE,
    objectPosition: 'center top'
  },
  {
    id: 'turkish-bridal',
    title: 'TURKISH HIJAB BRIDAL',
    image: IMG_TR_BRIDAL_PEARL_SATIN,
    objectPosition: 'center top'
  },
  {
    id: 'sale',
    title: 'ARCHIVE SALE',
    image: IMG_CHAMPAGNE_SATIN,
    objectPosition: 'center top'
  }
];

const HOME_COLLECTION_TABS: CollectionId[] = [
  'new-arrivals',
  'korean-bridal',
  'turkish-bridal',
  'best-sellers',
  'dresses',
  'korean-inspired',
  'casual-wear',
  'elegant-collection',
  'summer-collection',
  'sale'
];

const TESTIMONIALS = [
  {
    name: 'Areeba Mansoor',
    city: 'Lahore',
    item: 'Roma Dress in Short Silk',
    quote:
      'The sage silk drape feels like bespoke atelier tailoring. Non-sheer lining and effortless movement from morning brunch through evening.'
  },
  {
    name: 'Minahil Tariq',
    city: 'Karachi',
    item: 'Seoul Blush Floral Wrap Midi',
    quote:
      'Finally a Korean-inspired wrap dress with thoughtful modest coverage at the neckline and airy chiffon suited to warm weather.'
  },
  {
    name: 'Hira Zafar',
    city: 'Islamabad',
    item: 'Alhambra Wine Silk Maxi',
    quote:
      'Ordered on Cash on Delivery and it arrived neatly steamed in signature packaging within two days. My third Zara Oficial dress.'
  }
];

const IG_GALLERY = [
  {
    src: IMG_ROMA_SAGE,
    label: 'Roma Dress · Sage Green',
    slug: 'roma-dress-in-short-silk',
    objectPosition: 'center top'
  },
  {
    src: IMG_KOREAN_FLORAL,
    label: 'Seoul Blush Floral Wrap',
    slug: 'seoul-blush-floral-wrap-midi',
    objectPosition: 'center top'
  },
  {
    src: IMG_MODEST_WINE,
    label: 'Alhambra Wine Maxi',
    slug: 'alhambra-wine-silk-modest-maxi',
    objectPosition: 'center top'
  },
  {
    src: IMG_IVORY_SUMMER,
    label: 'Urban Muse Dress',
    slug: 'urban-muse-dress',
    objectPosition: 'center top'
  },
  {
    src: IMG_CHAMPAGNE_SATIN,
    label: 'Lumière Champagne Gown',
    slug: 'lumiere-champagne-satin-evening-gown',
    objectPosition: 'center top'
  },
  {
    src: IMG_TR_BRIDAL_PEARL_SATIN,
    label: 'Istanbul Pearl Satin Hijab Gown',
    slug: 'istanbul-pearl-satin-hijab-bridal-gown',
    objectPosition: 'center top'
  }
];

export const HomeCollections: React.FC = () => {
  const { navigateToCollection, navigateToProduct, showToast } = useStore();
  const [selectedTab, setSelectedTab] = useState<CollectionId>('new-arrivals');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const archSectionRef = useRef<HTMLElement>(null);
  const curatedSectionRef = useRef<HTMLElement>(null);
  const curatedGridRef = useRef<HTMLDivElement>(null);
  const koreanBridalRef = useRef<HTMLElement>(null);
  const turkishBridalRef = useRef<HTMLElement>(null);
  const atelierRef = useRef<HTMLElement>(null);
  const atelierImageWrapRef = useRef<HTMLDivElement>(null);
  const atelierParallaxRef = useRef<HTMLDivElement>(null);
  const reviewsRef = useRef<HTMLElement>(null);
  const bentoSectionRef = useRef<HTMLElement>(null);
  const newsletterRef = useRef<HTMLElement>(null);

  const activeCollectionMeta =
    COLLECTION_META.find((c) => c.id === selectedTab) || COLLECTION_META[1];

  const tabProducts = useMemo(() => {
    const filtered = PRODUCTS.filter((p) => p.collections.includes(selectedTab));
    return filtered.slice(0, 4);
  }, [selectedTab]);

  const koreanBridalProducts = useMemo(() => {
    return PRODUCTS.filter((p) => p.collections.includes('korean-bridal'));
  }, []);

  const turkishBridalProducts = useMemo(() => {
    return PRODUCTS.filter((p) => p.collections.includes('turkish-bridal'));
  }, []);

  // Static page-wide ScrollTrigger animations for Shop By Collection, Bridal Sections, Atelier, Reviews, Bento, Newsletter
  useEffect(() => {
    if (prefersReducedMotion()) return;

    const cleanups: (() => void)[] = [];

    // 1. Arched Collection Cards — Authentic GSAP Card Stack fan-out + Image clip reveal
    if (archSectionRef.current) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.gsap-arch-word',
          { y: '115%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 0.75,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: archSectionRef.current, start: 'top 88%', once: true }
          }
        );

        // Top Row Card Stack: Start in stacked fan deck, then smoothly fan out into 4 columns
        gsap.fromTo(
          '.gsap-arch-top-card',
          (index: number) => ({
            x: (index - 1.5) * -45,
            y: 50,
            rotation: (index - 1.5) * -3.5,
            scale: 0.88,
            opacity: 0
          }),
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: 1.05,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: archSectionRef.current, start: 'top 80%', once: true }
          }
        );

        // Bottom Row Card Stack: Fan out with staggered timing
        gsap.fromTo(
          '.gsap-arch-bottom-card',
          (index: number) => ({
            x: (index - 1.5) * -40,
            y: 50,
            rotation: (index - 1.5) * -3,
            scale: 0.88,
            opacity: 0
          }),
          {
            x: 0,
            y: 0,
            rotation: 0,
            scale: 1,
            opacity: 1,
            duration: 1.05,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: archSectionRef.current, start: 'top 65%', once: true }
          }
        );

        gsap.fromTo(
          '.gsap-arch-reveal',
          { clipPath: 'inset(18% 0% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.05,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'clipPath',
            scrollTrigger: { trigger: archSectionRef.current, start: 'top 80%', once: true }
          }
        );
      }, archSectionRef);
      cleanups.push(() => ctx.revert());
    }

    // 2. Korean Bridal Showcase — Word reveal + Staggered cards + Velocity Skew
    if (koreanBridalRef.current) {
      const detachSkew = attachVelocitySkew(koreanBridalRef.current, '.gsap-velocity-card', 3);
      cleanups.push(detachSkew);
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.gsap-kr-word',
          { y: '105%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 0.72,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: koreanBridalRef.current, start: 'top 84%', once: true }
          }
        );
        gsap.fromTo(
          '.gsap-product-card',
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: koreanBridalRef.current, start: 'top 76%', once: true }
          }
        );
      }, koreanBridalRef);
      cleanups.push(() => ctx.revert());
    }

    // 3. Turkish Hijab Bridal Showcase — Word reveal + Staggered cards + Velocity Skew
    if (turkishBridalRef.current) {
      const detachSkew = attachVelocitySkew(turkishBridalRef.current, '.gsap-velocity-card', 3);
      cleanups.push(detachSkew);
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.gsap-tr-word',
          { y: '105%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 0.72,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: turkishBridalRef.current, start: 'top 84%', once: true }
          }
        );
        gsap.fromTo(
          '.gsap-product-card',
          { y: 30, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.09,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: turkishBridalRef.current, start: 'top 76%', once: true }
          }
        );
      }, turkishBridalRef);
      cleanups.push(() => ctx.revert());
    }

    // 4. Atelier Story Split — Image Clip Reveal + Parallax + Word Reveal + Stat Stagger
    if (atelierRef.current) {
      const ctx = gsap.context(() => {
        if (atelierImageWrapRef.current) {
          gsap.fromTo(
            atelierImageWrapRef.current,
            { clipPath: 'inset(10% 0% 10% 0%)', scale: 1.08 },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              scale: 1,
              duration: 1.05,
              ease: 'power3.out',
              clearProps: 'clipPath,transform',
              scrollTrigger: { trigger: atelierRef.current, start: 'top 80%', once: true }
            }
          );
        }
        if (atelierParallaxRef.current) {
          gsap.fromTo(
            atelierParallaxRef.current,
            { yPercent: -5 },
            {
              yPercent: 6,
              ease: 'none',
              scrollTrigger: {
                trigger: atelierRef.current,
                start: 'top bottom',
                end: 'bottom top',
                scrub: true
              }
            }
          );
        }
        gsap.fromTo(
          '.gsap-atelier-word',
          { y: '105%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 0.75,
            stagger: 0.055,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: atelierRef.current, start: 'top 78%', once: true }
          }
        );
        gsap.fromTo(
          '.gsap-atelier-stat',
          { y: 20, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: 'power2.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: atelierRef.current, start: 'top 72%', once: true }
          }
        );
      }, atelierRef);
      cleanups.push(() => ctx.revert());
    }

    // 5. Verified Reviews — Word Reveal + Card Stagger
    if (reviewsRef.current) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.gsap-reviews-word',
          { y: '105%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 0.72,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: reviewsRef.current, start: 'top 84%', once: true }
          }
        );
        gsap.fromTo(
          '.gsap-review-card',
          { y: 28, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: reviewsRef.current, start: 'top 76%', once: true }
          }
        );
      }, reviewsRef);
      cleanups.push(() => ctx.revert());
    }

    // 6. @zaraoficial Community Lookbook — True Scrubbed Bento Gallery + Velocity Skew
    if (bentoSectionRef.current) {
      const detachSkew = attachVelocitySkew(bentoSectionRef.current, '.gsap-bento-skew', 6.5);
      cleanups.push(detachSkew);
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.gsap-bento-word',
          { y: '115%', opacity: 0 },
          {
            y: '0%',
            opacity: 1,
            duration: 0.75,
            stagger: 0.06,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: bentoSectionRef.current, start: 'top 85%', once: true }
          }
        );

        // Scrubbed parallax movement on alternating bento tiles
        gsap.fromTo(
          '.gsap-bento-tile-odd',
          { yPercent: 10 },
          {
            yPercent: -10,
            ease: 'none',
            scrollTrigger: {
              trigger: bentoSectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2
            }
          }
        );

        gsap.fromTo(
          '.gsap-bento-tile-even',
          { yPercent: -10 },
          {
            yPercent: 10,
            ease: 'none',
            scrollTrigger: {
              trigger: bentoSectionRef.current,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1.2
            }
          }
        );

        gsap.fromTo(
          '.gsap-bento-tile',
          { clipPath: 'inset(16% 5% 16% 5%)', scale: 0.92, opacity: 0 },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            scale: 1,
            opacity: 1,
            duration: 0.9,
            stagger: 0.08,
            ease: 'power3.out',
            clearProps: 'clipPath,transform',
            scrollTrigger: { trigger: bentoSectionRef.current, start: 'top 78%', once: true }
          }
        );
      }, bentoSectionRef);
      cleanups.push(() => ctx.revert());
    }

    // 7. Private List Newsletter Banner
    if (newsletterRef.current) {
      const ctx = gsap.context(() => {
        gsap.fromTo(
          '.gsap-news-item',
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.72,
            stagger: 0.1,
            ease: 'power3.out',
            clearProps: 'transform',
            scrollTrigger: { trigger: newsletterRef.current, start: 'top 85%', once: true }
          }
        );
      }, newsletterRef);
      cleanups.push(() => ctx.revert());
    }

    return () => {
      cleanups.forEach((fn) => fn());
    };
  }, []);

  // Re-animate Curated Collection grid & Velocity Skew cleanly whenever selectedTab changes
  useEffect(() => {
    const section = curatedSectionRef.current;
    if (!section) return;
    if (prefersReducedMotion()) {
      ScrollTrigger.refresh();
      return;
    }

    const detachSkew = attachVelocitySkew(section, '.gsap-velocity-card', 3);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gsap-curated-word',
        { y: '105%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 0.65,
          stagger: 0.06,
          ease: 'power3.out',
          clearProps: 'transform'
        }
      );

      if (curatedGridRef.current) {
        gsap.fromTo(
          curatedGridRef.current.querySelectorAll('.gsap-product-card'),
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.62,
            stagger: 0.075,
            ease: 'power3.out',
            clearProps: 'transform'
          }
        );
      }
    }, section);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(refreshId);
      detachSkew();
      ctx.revert();
    };
  }, [selectedTab]);

  const handleCardLift = (e: React.PointerEvent<HTMLElement>, y: number) => {
    if (prefersReducedMotion()) return;
    gsap.to(e.currentTarget, { y, duration: 0.3, ease: 'power2.out', overwrite: 'auto' });
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) {
      showToast('Please enter a valid email address.');
      return;
    }
    try {
      window.localStorage.setItem('noakout_newsletter_email', newsletterEmail.trim());
    } catch {
      // ignore
    }
    setSubscribed(true);
    setNewsletterEmail('');
    showToast('Welcome to the Zara Oficial Private Edit.');
  };

  return (
    <>
      {/* SHOP BY COLLECTION — Arched Portrait Cards */}
      <section
        ref={archSectionRef}
        className="max-w-[1320px] mx-auto px-5 sm:px-12 pt-12 sm:pt-20 pb-8 sm:pb-10"
      >
        <h2 className="font-editorial font-normal text-center text-2xl sm:text-3xl tracking-[0.22em] sm:tracking-[0.26em] uppercase text-[#1A1A1A] mb-8 sm:mb-12">
          <SplitWords text="SHOP BY COLLECTION" unitClass="gsap-arch-word" />
        </h2>

        {/* Top Row: 4 Arched Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {ARCH_COLLECTIONS.slice(0, 4).map((col) => (
            <button
              key={col.title}
              type="button"
              onClick={() => navigateToCollection(col.id)}
              onPointerEnter={(e) => handleCardLift(e, -8)}
              onPointerLeave={(e) => handleCardLift(e, 0)}
              className="gsap-arch-top-card group w-full flex flex-col items-center text-center cursor-pointer will-change-transform"
            >
              <div className="gsap-arch-reveal w-full aspect-[3/4] rounded-t-full overflow-hidden bg-[#EFEAE2] shadow-[0_6px_22px_rgba(26,26,26,0.06)] group-hover:shadow-[0_16px_36px_rgba(26,26,26,0.14)] transition-shadow duration-300">
                <FashionImage
                  src={col.image}
                  alt={col.title}
                  loading="eager"
                  objectPosition={col.objectPosition || 'center top'}
                  imageFilter={col.imageFilter}
                  className="transition-transform duration-500 group-hover:scale-[1.05]"
                />
              </div>
              <p className="mt-3.5 text-[10.5px] sm:text-[11px] font-medium tracking-[0.18em] uppercase text-[#1A1A1A]">
                {col.title}
              </p>
              <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#6B6560] group-hover:text-[#54141B] transition-colors">
                <span>Shop now</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          ))}
        </div>

        {/* Bottom Row: 4 Arched Cards (including Korean Bridal & Turkish Hijab Bridal) */}
        <div className="mt-7 sm:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-8">
          {ARCH_COLLECTIONS.slice(4).map((col) => (
            <button
              key={col.title}
              type="button"
              onClick={() => navigateToCollection(col.id)}
              onPointerEnter={(e) => handleCardLift(e, -8)}
              onPointerLeave={(e) => handleCardLift(e, 0)}
              className="gsap-arch-bottom-card group w-full flex flex-col items-center text-center cursor-pointer will-change-transform"
            >
              <div className="gsap-arch-reveal w-full aspect-[3/4] rounded-t-full overflow-hidden bg-[#EFEAE2] shadow-[0_6px_22px_rgba(26,26,26,0.06)] group-hover:shadow-[0_16px_36px_rgba(26,26,26,0.14)] transition-shadow duration-300">
                <FashionImage
                  src={col.image}
                  alt={col.title}
                  loading="eager"
                  objectPosition={col.objectPosition || 'center top'}
                  imageFilter={col.imageFilter}
                  className="transition-transform duration-500 group-hover:scale-[1.05]"
                />
              </div>
              <p className="mt-3.5 text-[10.5px] sm:text-[11px] font-medium tracking-[0.18em] uppercase text-[#1A1A1A]">
                {col.title}
              </p>
              <span className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#6B6560] group-hover:text-[#54141B] transition-colors">
                <span>Shop now</span>
                <ArrowRight className="w-3 h-3 group-hover:translate-x-1 transition-transform" />
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Curated Collections Grid (NEW IN & Interactive Collection Tabs) */}
      <section
        ref={curatedSectionRef}
        className="max-w-[1440px] mx-auto px-4 sm:px-12 py-12 sm:py-20"
      >
        <div className="text-center mb-6 sm:mb-8">
          <h2 className="font-editorial font-normal text-3xl sm:text-4xl tracking-[0.18em] sm:tracking-[0.22em] uppercase text-[#1A1A1A]">
            <SplitWords
              key={activeCollectionMeta.label}
              text={activeCollectionMeta.label}
              unitClass="gsap-curated-word"
            />
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#6B6560] max-w-xl mx-auto px-2">
            {activeCollectionMeta.description}
          </p>
        </div>

        {/* All 8 Collections Filter Bar */}
        <div
          role="tablist"
          aria-label="Fashion collections"
          className="flex items-center justify-start lg:justify-center gap-2 overflow-x-auto pb-6 sm:pb-8 no-scrollbar"
        >
          {HOME_COLLECTION_TABS.map((colId) => {
            const meta = COLLECTION_META.find((c) => c.id === colId);
            if (!meta) return null;
            const active = selectedTab === colId;
            return (
              <button
                key={colId}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedTab(colId)}
                className={`min-h-[40px] px-4 py-2 text-[10.5px] sm:text-[11px] font-medium uppercase tracking-[0.15em] transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
                  active
                    ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                    : 'bg-white/70 text-[#1A1A1A] border-black/10 hover:border-[#1A1A1A]'
                }`}
              >
                {meta.label}
              </button>
            );
          })}
        </div>

        {/* Interactive GSAP Card Stack (Matching user GSAP Demo Hub reference) */}
        <div ref={curatedGridRef}>
          <GSAPCardStack
            products={tabProducts}
            activeCollectionLabel={activeCollectionMeta.label}
          />
        </div>

        <div className="mt-10 sm:mt-12 flex justify-center">
          <button
            type="button"
            onClick={() => navigateToCollection(selectedTab)}
            className="min-h-[44px] px-8 py-3 border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white text-[11px] font-medium uppercase tracking-[0.2em] transition-colors cursor-pointer whitespace-nowrap"
          >
            View All {activeCollectionMeta.label}
          </button>
        </div>
      </section>

      {/* Dedicated Korean Bridal Couture Showcase (All Korean Bridal Dresses) */}
      <section
        ref={koreanBridalRef}
        className="max-w-[1440px] mx-auto px-4 sm:px-12 pb-14 sm:pb-20 pt-2"
      >
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#54141B] font-medium mb-2">
            Seoul Bridal Couture
          </p>
          <h2 className="font-editorial font-normal text-3xl sm:text-4xl tracking-[0.16em] uppercase text-[#1A1A1A]">
            <SplitWords text="Korean Bridal Dresses" unitClass="gsap-kr-word" />
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#6B6560] max-w-xl mx-auto px-2">
            Hand-beaded pearl tulle, minimalist duchess silk, and Chantilly floral lace bridal
            gowns crafted for nikah ceremonies and formal receptions.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3.5 gap-y-8 sm:gap-x-7 sm:gap-y-12">
          {koreanBridalProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => navigateToCollection('korean-bridal')}
            className="min-h-[44px] px-8 py-3 border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white text-[11px] font-medium uppercase tracking-[0.2em] transition-colors cursor-pointer whitespace-nowrap"
          >
            Explore Korean Bridal Edit
          </button>
        </div>
      </section>

      {/* Dedicated Turkish Wedding Dresses in Hijab Showcase */}
      <section
        ref={turkishBridalRef}
        className="max-w-[1440px] mx-auto px-4 sm:px-12 pb-16 sm:pb-20 pt-2"
      >
        <div className="text-center mb-8 sm:mb-10">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#54141B] font-medium mb-2">
            Istanbul Modest Couture
          </p>
          <h2 className="font-editorial font-normal text-3xl sm:text-4xl tracking-[0.16em] uppercase text-[#1A1A1A]">
            <SplitWords text="Turkish Wedding Dresses in Hijab" unitClass="gsap-tr-word" />
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-[#6B6560] max-w-xl mx-auto px-2">
            Modest high-collar duchess satin, Ottoman Chantilly lace, and flowing bridal capes
            crafted with matching silk and chiffon hijabs plus cathedral veils.
          </p>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-3.5 gap-y-8 sm:gap-x-7 sm:gap-y-12">
          {turkishBridalProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => navigateToCollection('turkish-bridal')}
            className="min-h-[44px] px-8 py-3 border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white text-[11px] font-medium uppercase tracking-[0.2em] transition-colors cursor-pointer whitespace-nowrap"
          >
            Explore Turkish Hijab Bridal
          </button>
        </div>
      </section>

      {/* Editorial Brand Story & Festive Campaign Split */}
      <section ref={atelierRef} className="bg-[#EFEAE2] border-y border-black/10">
        <div className="max-w-[1440px] mx-auto grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 relative min-h-[380px] sm:min-h-[420px] lg:min-h-[580px] overflow-hidden bg-[#E5DDD2]">
            <div ref={atelierParallaxRef} className="w-full h-full will-change-transform">
              <div ref={atelierImageWrapRef} className="w-full h-full will-change-transform">
                <FashionImage
                  src={IMG_MODEST_WINE}
                  alt="Alhambra Wine Silk Maxi — Crafted for Modest Elegance"
                  loading="lazy"
                  objectPosition="center top"
                  className="lg:h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 px-6 sm:px-14 lg:px-20 py-14 sm:py-20 flex flex-col justify-center">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#54141B] font-medium mb-3">
              The Zara Oficial Atelier
            </p>
            <h2 className="font-editorial text-4xl sm:text-5xl text-[#1A1A1A] leading-[1.06] text-balance">
              <SplitWords text="Tailored for quiet confidence and" unitClass="gsap-atelier-word" />{' '}
              <span className="italic font-normal">
                <SplitWords text="effortless movement." unitClass="gsap-atelier-word" />
              </span>
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#6B6560] leading-relaxed max-w-lg">
              Born for the modern Pakistani woman, Zara Oficial blends Seoul-inspired
              romantic draping with modest, breathable silhouettes. Every silk midi, linen tier,
              and chiffon wrap is double-lined for opaque comfort from sunlit mornings to festive
              dinners.
            </p>

            <div className="mt-8 grid grid-cols-3 gap-6 py-6 border-y border-black/10 max-w-lg">
              <div className="gsap-atelier-stat">
                <p className="font-editorial text-2xl sm:text-3xl text-[#1A1A1A] tabular-nums">
                  100K+
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#6B6560] mt-1">
                  Clients Nationwide
                </p>
              </div>
              <div className="gsap-atelier-stat">
                <p className="font-editorial text-2xl sm:text-3xl text-[#1A1A1A] tabular-nums">
                  2–4 Days
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#6B6560] mt-1">
                  Express COD Delivery
                </p>
              </div>
              <div className="gsap-atelier-stat">
                <p className="font-editorial text-2xl sm:text-3xl text-[#1A1A1A] tabular-nums">
                  7 Days
                </p>
                <p className="text-[11px] uppercase tracking-[0.14em] text-[#6B6560] mt-1">
                  Easy Size Exchange
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => navigateToCollection('elegant-collection')}
                className="px-7 py-3.5 bg-[#54141B] hover:bg-[#6B1A23] text-white text-[11px] font-medium uppercase tracking-[0.2em] transition-colors cursor-pointer whitespace-nowrap"
              >
                Shop Elegant Edit
              </button>
              <button
                type="button"
                onClick={() => navigateToCollection('korean-inspired')}
                className="px-7 py-3.5 border border-[#1A1A1A] text-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-white text-[11px] font-medium uppercase tracking-[0.2em] transition-colors cursor-pointer whitespace-nowrap"
              >
                Korean Inspired
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Testimonials (Claim-to-Proof Adjacency) */}
      <section
        ref={reviewsRef}
        id="reviews-section"
        className="max-w-[1440px] mx-auto px-6 sm:px-12 py-16 sm:py-20 border-b border-black/10"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#6B6560] mb-2">
              Verified Reviews
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#1A1A1A]">
              <SplitWords text="Worn & Loved Across Pakistan" unitClass="gsap-reviews-word" />
            </h2>
          </div>
          <p className="text-xs text-[#6B6560] tabular-nums">4.9 / 5.0 average client rating</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.name}
              onPointerEnter={(e) => handleCardLift(e, -4)}
              onPointerLeave={(e) => handleCardLift(e, 0)}
              className="gsap-review-card bg-white/75 border border-black/10 p-6 sm:p-8 flex flex-col justify-between h-full"
            >
              <div>
                <div className="flex items-center gap-1 text-[#54141B] mb-4" aria-label="5 stars">
                  {[0, 1, 2, 3, 4].map((n) => (
                    <Star key={n} className="w-3.5 h-3.5 fill-current" />
                  ))}
                </div>
                <p className="font-editorial text-xl text-[#1A1A1A] leading-relaxed">
                  &ldquo;{t.quote}&rdquo;
                </p>
              </div>
              <div className="mt-6 pt-4 border-t border-black/10 flex items-center justify-between text-xs">
                <div>
                  <p className="font-semibold text-[#1A1A1A]">{t.name}</p>
                  <p className="text-[#6B6560]">{t.city} · Verified Client</p>
                </div>
                <span className="text-[11px] text-[#6B6560] italic truncate max-w-[140px]">
                  {t.item}
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Instagram Lookbook Gallery */}
      <section
        ref={bentoSectionRef}
        className="max-w-[1440px] mx-auto px-6 sm:px-12 py-16 sm:py-20"
      >
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#6B6560] mb-2">
              Community Lookbook
            </p>
            <h2 className="font-editorial text-3xl sm:text-4xl text-[#1A1A1A] flex items-center gap-3">
              <SplitWords text="@zaraoficial" unitClass="gsap-bento-word" />
            </h2>
          </div>
          <p className="text-xs text-[#6B6560] flex items-center gap-1.5">
            <Instagram className="w-3.5 h-3.5" />
            <span>Select any look to shop the silhouette</span>
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {IG_GALLERY.map((tile, idx) => (
            <div
              key={tile.slug}
              className={`gsap-bento-skew will-change-transform ${
                idx % 2 === 0 ? 'gsap-bento-tile-even' : 'gsap-bento-tile-odd'
              }`}
            >
              <button
                type="button"
                onClick={() => navigateToProduct(tile.slug)}
                className="gsap-bento-tile group relative w-full aspect-[3/4] overflow-hidden bg-[#EFEAE2] cursor-pointer text-left will-change-transform"
              >
                <FashionImage
                  src={tile.src}
                  alt={tile.label}
                  objectPosition={tile.objectPosition}
                  className="transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-200 flex items-end p-3">
                  <span className="text-[11px] font-medium text-white tracking-wide leading-tight">
                    {tile.label}
                  </span>
                </div>
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Private Edit Newsletter Banner */}
      <section ref={newsletterRef} className="bg-[#54141B] text-white py-14 sm:py-16 px-6">
        <div className="max-w-2xl mx-auto text-center">
          <p className="gsap-news-item text-[11px] uppercase tracking-[0.24em] text-white/75 mb-2">
            The Private List
          </p>
          <h2 className="gsap-news-item font-editorial text-3xl sm:text-4xl text-white">
            Early access to limited runway drops.
          </h2>
          <p className="gsap-news-item mt-2.5 text-sm text-white/80">
            Receive invitations to seasonal silk &amp; Korean-inspired releases before general
            launch.
          </p>

          {subscribed ? (
            <div className="mt-6 inline-flex items-center gap-2 px-5 py-3 bg-white/10 border border-white/25 text-xs uppercase tracking-[0.18em]">
              <Check className="w-4 h-4" />
              <span>You are on the Zara Oficial Private List</span>
            </div>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="mt-7 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-md mx-auto"
            >
              <input
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                aria-label="Email address"
                className="flex-1 px-4 py-3 bg-white text-[#1A1A1A] text-sm placeholder:text-[#6B6560] focus:outline-none"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#1A1A1A] hover:bg-black text-white text-[11px] font-medium uppercase tracking-[0.2em] transition-colors cursor-pointer whitespace-nowrap"
              >
                Join Now
              </button>
            </form>
          )}
        </div>
      </section>
    </>
  );
};
