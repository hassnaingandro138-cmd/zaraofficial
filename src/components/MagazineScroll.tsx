import React, { useEffect, useRef } from 'react';
import { ArrowRight, BookOpen, Sparkles } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  IMG_HERO_GRACE,
  IMG_ROMA_SAGE,
  IMG_TR_BRIDAL_PEARL_SATIN,
  IMG_TR_BRIDAL_CHAMPAGNE_CAPE,
  IMG_BRIDAL_PEARL_TULLE,
  IMG_BRIDAL_SILK_SATIN,
  IMG_CHAMPAGNE_SATIN,
  IMG_MODEST_WINE,
  formatPKR
} from '../data/products';
import { FashionImage } from './FashionImage';
import { gsap, prefersReducedMotion } from '../utils/gsap';

interface MagazineSpread {
  id: string;
  issue: string;
  title: string;
  subtitle: string;
  quote: string;
  collectionSlug: string;
  heroImage: string;
  secondaryImage: string;
  heroPosition: string;
  secondaryPosition: string;
  featuredProductName: string;
  featuredPrice: number;
}

const MAGAZINE_SPREADS: MagazineSpread[] = [
  {
    id: 'spread-1',
    issue: 'ISSUE 01 / EDITORIAL',
    title: 'Grace In Every Drape',
    subtitle: 'The Seoul & Milan Silk Edit',
    quote: '"A study in fluid proportion, ballooning sheer sleeves, and matte crepe precision."',
    collectionSlug: 'new-arrivals',
    heroImage: IMG_HERO_GRACE,
    secondaryImage: IMG_ROMA_SAGE,
    heroPosition: 'center 16%',
    secondaryPosition: 'center top',
    featuredProductName: 'Roma Dress in Short Silk',
    featuredPrice: 4500
  },
  {
    id: 'spread-2',
    issue: 'ISSUE 02 / TURKISH MODEST',
    title: 'Istanbul Royal Bridal',
    subtitle: 'Duchess Satin & Guipure Lace',
    quote: '"Regal high-collar silhouettes paired with cascading cathedral veils and hand-sewn micro-pearls."',
    collectionSlug: 'turkish-bridal',
    heroImage: IMG_TR_BRIDAL_PEARL_SATIN,
    secondaryImage: IMG_TR_BRIDAL_CHAMPAGNE_CAPE,
    heroPosition: 'center top',
    secondaryPosition: 'center 20%',
    featuredProductName: 'Istanbul Pearl Satin Hijab Gown',
    featuredPrice: 15200
  },
  {
    id: 'spread-3',
    issue: 'ISSUE 03 / KOREAN COUTURE',
    title: 'Cheongdam Atelier',
    subtitle: 'Pearl Tulle & Chantilly Organza',
    quote: '"Translucent multi-layered French tulle dusted in light-catching pearls, tailored for unforgettable vows."',
    collectionSlug: 'korean-bridal',
    heroImage: IMG_BRIDAL_PEARL_TULLE,
    secondaryImage: IMG_BRIDAL_SILK_SATIN,
    heroPosition: 'center top',
    secondaryPosition: 'center 18%',
    featuredProductName: 'Seoul Pearl Tulle Bridal Gown',
    featuredPrice: 14500
  },
  {
    id: 'spread-4',
    issue: 'ISSUE 04 / EVENING ATELIER',
    title: 'Liquid Satin Nights',
    subtitle: 'Bias Cowls & Bishop Sleeves',
    quote: '"Heavyweight duchess satin catching nocturnal light with mesmerizing warmth."',
    collectionSlug: 'elegant-collection',
    heroImage: IMG_CHAMPAGNE_SATIN,
    secondaryImage: IMG_MODEST_WINE,
    heroPosition: 'center top',
    secondaryPosition: 'center 15%',
    featuredProductName: 'Lumière Champagne Cowl Gown',
    featuredPrice: 6200
  }
];

export const MagazineScroll: React.FC<{ onOpenLookbook?: () => void }> = ({ onOpenLookbook }) => {
  const { navigateToCollection } = useStore();
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const root = sectionRef.current;
    const track = trackRef.current;
    if (!root || !track || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      // Horizontal scrub timeline across spreads on desktop
      const mm = gsap.matchMedia();

      mm.add('(min-width: 1024px)', () => {
        const totalScroll = track.scrollWidth - track.clientWidth;

        gsap.to(track, {
          x: () => -totalScroll,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: () => `+=${totalScroll * 1.1}`,
            pin: true,
            scrub: 1,
            anticipatePin: 1,
            onUpdate: (self) => {
              if (progressBarRef.current) {
                gsap.set(progressBarRef.current, { scaleX: self.progress });
              }
            }
          }
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      aria-label="Editorial Fashion Magazine Spreads"
      className="relative bg-[#EDE8E1] border-b border-black/10 py-16 lg:py-0 overflow-hidden"
    >
      {/* Editorial Header */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-10 lg:px-12 pt-0 lg:pt-12 pb-6 flex items-end justify-between border-b border-black/8">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <BookOpen className="w-3.5 h-3.5 text-[#54141B]" />
            <span className="text-[10px] sm:text-[10.5px] uppercase tracking-[0.25em] text-[#54141B] font-medium">
              ZARA OFICIAL GAZETTE
            </span>
          </div>
          <h2 className="font-editorial text-3xl sm:text-4xl lg:text-[46px] text-[#1A1A1A] font-normal leading-tight">
            The Fashion Magazine
          </h2>
          <p className="mt-1 text-xs text-[#6B6560]">
            Vol. 26 — An editorial walk through our seasonal ateliers, modest couture, and bridal archives.
          </p>
        </div>

        <button
          type="button"
          onClick={onOpenLookbook}
          className="hidden sm:flex items-center gap-2 px-4 py-2 border border-black/20 text-xs font-medium uppercase tracking-[0.16em] hover:bg-[#1A1A1A] hover:text-white transition-colors cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5" />
          <span>Open Full Lookbook</span>
        </button>
      </div>

      {/* Progress Bar indicator */}
      <div className="hidden lg:block w-full h-[2px] bg-black/10 overflow-hidden">
        <div
          ref={progressBarRef}
          className="w-full h-full bg-[#54141B] origin-left"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Spreads Track */}
      <div
        ref={trackRef}
        className="flex flex-col lg:flex-row lg:h-[78vh] lg:min-h-[620px] lg:max-h-[760px] lg:w-max no-scrollbar"
      >
        {MAGAZINE_SPREADS.map((spread, idx) => (
          <article
            key={spread.id}
            className="w-full lg:w-[92vw] lg:max-w-[1240px] h-full flex-shrink-0 border-b lg:border-b-0 lg:border-r border-black/10 p-6 sm:p-10 lg:p-12 flex flex-col justify-between"
          >
            <div className="flex items-center justify-between text-[11px] font-mono uppercase tracking-widest text-[#6B6560] mb-6">
              <span>{spread.issue}</span>
              <span>PAGE 0{idx + 1} / 0{MAGAZINE_SPREADS.length}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center flex-1">
              {/* Left Column: Big Editorial Photo */}
              <div className="lg:col-span-5 relative aspect-[3/4] max-h-[500px] overflow-hidden bg-[#E2DAD0] shadow-lg group">
                <FashionImage
                  src={spread.heroImage}
                  alt={spread.title}
                  objectPosition={spread.heroPosition}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex flex-col justify-end p-5 text-white">
                  <span className="text-[10px] uppercase tracking-[0.2em] font-semibold text-[#D8B4A6]">
                    Featured Silhouette
                  </span>
                  <span className="font-editorial text-2xl uppercase tracking-wide">
                    {spread.featuredProductName}
                  </span>
                  <span className="text-xs font-semibold tabular-nums mt-0.5">
                    {formatPKR(spread.featuredPrice)}
                  </span>
                </div>
              </div>

              {/* Middle Column: Editorial Copy */}
              <div className="lg:col-span-4 flex flex-col justify-center px-0 lg:px-4">
                <span className="text-[10.5px] uppercase tracking-[0.25em] text-[#54141B] font-semibold mb-2">
                  {spread.subtitle}
                </span>
                <h3 className="font-editorial text-4xl sm:text-5xl text-[#1A1A1A] leading-[1.04] mb-4">
                  {spread.title}
                </h3>
                <blockquote className="font-editorial italic text-lg sm:text-xl text-[#3D2B24] leading-relaxed mb-6 border-l-2 border-[#54141B] pl-4">
                  {spread.quote}
                </blockquote>
                <button
                  type="button"
                  onClick={() => navigateToCollection(spread.collectionSlug as any)}
                  className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-[#1A1A1A] hover:text-[#54141B] transition-colors cursor-pointer group w-fit"
                >
                  <span>Explore Collection</span>
                  <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
                </button>
              </div>

              {/* Right Column: Secondary Accent Photography */}
              <div className="hidden lg:block lg:col-span-3 relative aspect-[4/5] max-h-[420px] overflow-hidden bg-[#E2DAD0] shadow-md group">
                <FashionImage
                  src={spread.secondaryImage}
                  alt={`${spread.title} detail`}
                  objectPosition={spread.secondaryPosition}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute top-3 right-3 px-2 py-1 bg-white/90 text-[9px] uppercase tracking-wider font-mono">
                  Atelier Detail
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-black/8 flex items-center justify-between text-[10px] uppercase font-mono text-[#6B6560]">
              <span>Haute Couture · Pakistan Delivery</span>
              <span>Zara Oficial Studio Archive</span>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};
