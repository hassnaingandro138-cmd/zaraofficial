import React, { useEffect, useRef, useState } from 'react';
import { Play, Pause, Volume2, VolumeX } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import {
  IMG_HERO_GRACE,
  IMG_BRIDAL_PEARL_TULLE,
  IMG_TR_BRIDAL_PEARL_SATIN
} from '../data/products';
import { gsap, prefersReducedMotion } from '../utils/gsap';

interface HeroCampaignSlide {
  id: string;
  image: string;
  tagline: string;
  headingPart1: string;
  headingPart2: string;
  targetCollection: 'new-arrivals' | 'korean-bridal' | 'turkish-bridal' | 'best-sellers';
}

const HERO_SLIDES: HeroCampaignSlide[] = [
  {
    id: 'slide-1',
    image: IMG_HERO_GRACE,
    tagline: 'SEOUL ATELIER SILK & SMOCKED CHIFFON',
    headingPart1: 'Grace in every',
    headingPart2: 'drape.',
    targetCollection: 'new-arrivals'
  },
  {
    id: 'slide-2',
    image: IMG_TR_BRIDAL_PEARL_SATIN,
    tagline: 'HIGH-COLLAR DUCHESS SATIN & CATHEDRAL VEILS',
    headingPart1: 'Turkish Hijab',
    headingPart2: 'Bridal.',
    targetCollection: 'turkish-bridal'
  },
  {
    id: 'slide-3',
    image: IMG_BRIDAL_PEARL_TULLE,
    tagline: 'HAND-SEWN MICRO PEARLS ON FRENCH TULLE',
    headingPart1: 'Korean Bridal',
    headingPart2: 'Couture.',
    targetCollection: 'korean-bridal'
  }
];

export const HeroSection: React.FC = () => {
  const { navigateToCollection } = useStore();
  const heroRef = useRef<HTMLElement>(null);
  const parallaxWrapRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [isPlayingCommercial, setIsPlayingCommercial] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [activeVideoUrl, setActiveVideoUrl] = useState<string | null>(null);

  // Typewriter state per slide
  const slide = HERO_SLIDES[activeSlideIdx];
  const [typedTagline, setTypedTagline] = useState('');
  const [typedHeading1, setTypedHeading1] = useState('');
  const [typedHeading2, setTypedHeading2] = useState('');
  const [typedLink1, setTypedLink1] = useState('');
  const [typedLink2, setTypedLink2] = useState('');
  const [typedLink3, setTypedLink3] = useState('');
  const [activeCursorField, setActiveCursorField] = useState<string>('tagline');

  // Check generated video on mount
  useEffect(() => {
    fetch('/api/video/status')
      .then((res) => res.json())
      .then((data) => {
        if (data.generatedVideos && data.generatedVideos.length > 0) {
          setActiveVideoUrl(data.generatedVideos[0]);
        }
      })
      .catch(() => {});
  }, []);

  // Automatic Typewriter Sequence synchronized with slide changes
  useEffect(() => {
    if (prefersReducedMotion()) {
      setTypedTagline(slide.tagline);
      setTypedHeading1(slide.headingPart1);
      setTypedHeading2(slide.headingPart2);
      setTypedLink1('SHOP NEW IN');
      setTypedLink2('SHOP KOREAN BRIDAL');
      setTypedLink3('SHOP TURKISH HIJAB BRIDAL');
      setActiveCursorField('');
      return;
    }

    // Reset strings
    setTypedTagline('');
    setTypedHeading1('');
    setTypedHeading2('');
    setTypedLink1('');
    setTypedLink2('');
    setTypedLink3('');
    setActiveCursorField('tagline');

    let isCancelled = false;

    const typeString = (
      fullText: string,
      setter: (val: string) => void,
      speedMs: number,
      fieldKey: string,
      onComplete?: () => void
    ) => {
      let charIdx = 0;
      setActiveCursorField(fieldKey);
      const interval = window.setInterval(() => {
        if (isCancelled) {
          clearInterval(interval);
          return;
        }
        charIdx++;
        setter(fullText.slice(0, charIdx));
        if (charIdx >= fullText.length) {
          clearInterval(interval);
          onComplete?.();
        }
      }, speedMs);
    };

    // 1. Tagline (45ms per char)
    typeString(slide.tagline, setTypedTagline, 45, 'tagline', () => {
      window.setTimeout(() => {
        if (isCancelled) return;
        // 2. Heading Part 1 (75ms per char)
        typeString(slide.headingPart1, setTypedHeading1, 75, 'heading1', () => {
          window.setTimeout(() => {
            if (isCancelled) return;
            // 3. Heading Part 2 (75ms per char)
            typeString(slide.headingPart2, setTypedHeading2, 75, 'heading2', () => {
              window.setTimeout(() => {
                if (isCancelled) return;
                // 4. Link 1 (35ms per char)
                typeString('SHOP NEW IN', setTypedLink1, 35, 'link1', () => {
                  window.setTimeout(() => {
                    if (isCancelled) return;
                    // 5. Link 2 (35ms per char)
                    typeString('SHOP KOREAN BRIDAL', setTypedLink2, 35, 'link2', () => {
                      window.setTimeout(() => {
                        if (isCancelled) return;
                        // 6. Link 3 (35ms per char)
                        typeString('SHOP TURKISH HIJAB BRIDAL', setTypedLink3, 35, 'link3', () => {
                          setActiveCursorField('');
                        });
                      }, 200);
                    });
                  }, 200);
                });
              }, 350);
            });
          }, 200);
        });
      }, 350);
    });

    return () => {
      isCancelled = true;
    };
  }, [activeSlideIdx, slide]);

  // Auto-cycle campaign slides every 11 seconds (allowing typing sequence to finish)
  useEffect(() => {
    if (isPlayingCommercial) return;
    const timer = window.setInterval(() => {
      setActiveSlideIdx((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 11000);
    return () => window.clearInterval(timer);
  }, [isPlayingCommercial]);

  // GSAP Parallax
  useEffect(() => {
    const root = heroRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      if (parallaxWrapRef.current) {
        gsap.to(parallaxWrapRef.current, {
          yPercent: 16,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom top',
            scrub: true
          }
        });
      }
    }, heroRef);

    return () => ctx.revert();
  }, []);

  const handleCtaEnter = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion()) return;
    gsap.to(e.currentTarget, { x: 8, duration: 0.28, ease: 'power2.out', overwrite: 'auto' });
  };

  const handleCtaLeave = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (prefersReducedMotion()) return;
    gsap.to(e.currentTarget, { x: 0, duration: 0.28, ease: 'power2.out', overwrite: 'auto' });
  };

  const toggleCommercialPlayback = () => {
    if (!videoRef.current) return;
    if (videoRef.current.paused) {
      videoRef.current.play();
      setIsPlayingCommercial(true);
    } else {
      videoRef.current.pause();
      setIsPlayingCommercial(false);
    }
  };

  return (
    <section
      ref={heroRef}
      aria-label="Hero Campaign"
      className="relative w-full h-[84vh] sm:h-[calc(100vh-32px)] min-h-[560px] sm:min-h-[620px] max-h-[920px] overflow-hidden bg-[#EAE0D2]"
    >
      {/* Background Visual: Video or Slides */}
      <div ref={parallaxWrapRef} className="w-full h-full will-change-transform">
        {activeVideoUrl ? (
          <div className="relative w-full h-full">
            <video
              ref={videoRef}
              src={activeVideoUrl}
              autoPlay
              loop
              muted={isMuted}
              playsInline
              className="w-full h-full object-cover select-none"
              onPlay={() => setIsPlayingCommercial(true)}
              onPause={() => setIsPlayingCommercial(false)}
            />
            <div className="absolute top-20 right-6 z-30 flex items-center gap-2 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-full text-white text-xs">
              <button
                type="button"
                onClick={toggleCommercialPlayback}
                aria-label={isPlayingCommercial ? 'Pause video' : 'Play video'}
                className="hover:text-[#D8B4A6] transition-colors"
              >
                {isPlayingCommercial ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              </button>
              <button
                type="button"
                onClick={() => setIsMuted(!isMuted)}
                aria-label={isMuted ? 'Unmute' : 'Mute'}
                className="hover:text-[#D8B4A6] transition-colors"
              >
                {isMuted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
              </button>
              <span className="text-[10px] uppercase font-mono tracking-wider pl-1">
                AI Commercial Reel
              </span>
            </div>
          </div>
        ) : (
          <div className="relative w-full h-full">
            {HERO_SLIDES.map((s, idx) => {
              const isActive = idx === activeSlideIdx;
              return (
                <div
                  key={s.id}
                  className="absolute inset-0 w-full h-full transition-opacity duration-1000 ease-in-out"
                  style={{
                    opacity: isActive ? 1 : 0,
                    pointerEvents: isActive ? 'auto' : 'none'
                  }}
                >
                  <img
                    src={s.image}
                    alt={s.headingPart1}
                    referrerPolicy="no-referrer"
                    className={`w-full h-full object-cover object-[60%_18%] select-none transition-transform duration-[7000ms] ease-out ${
                      isActive ? 'scale-105' : 'scale-100'
                    }`}
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Feather-light warm readability glow */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(to top, rgba(234, 224, 210, 0.92) 0%, rgba(234, 224, 210, 0.35) 42%, transparent 72%)'
        }}
      />

      {/* Slide Indicators */}
      <div className="absolute bottom-6 right-6 sm:right-16 z-20 flex items-center gap-2">
        {HERO_SLIDES.map((s, idx) => (
          <button
            key={s.id}
            type="button"
            onClick={() => setActiveSlideIdx(idx)}
            aria-label={`Switch to slide ${idx + 1}`}
            className={`h-1.5 transition-all cursor-pointer ${
              idx === activeSlideIdx
                ? 'w-8 bg-[#54141B]'
                : 'w-2 bg-black/25 hover:bg-black/50'
            }`}
          />
        ))}
      </div>

      {/* Bottom-Left Editorial Typography with Automatic Typewriter Animation */}
      <div className="absolute inset-0 max-w-[1440px] mx-auto px-6 sm:px-16 lg:px-28 pb-10 sm:pb-20 flex flex-col justify-end pointer-events-none">
        <div className="max-w-md pointer-events-auto">
          {/* Small Upper Text */}
          <p className="text-[10.5px] uppercase tracking-[0.28em] text-[#54141B] font-semibold mb-2 min-h-[1.5em]">
            <span>{typedTagline}</span>
            {activeCursorField === 'tagline' && (
              <span className="inline-block w-1.5 h-3 bg-[#54141B] ml-1 animate-pulse" />
            )}
          </p>

          {/* Main Heading */}
          <h1 className="font-editorial font-normal text-[clamp(2.5rem,8.5vw,3.95rem)] leading-[0.98] tracking-[-0.01em] text-[#23201E]">
            <span className="inline-block">
              {typedHeading1}
              {activeCursorField === 'heading1' && (
                <span className="inline-block w-2.5 h-8 sm:h-12 bg-[#23201E] ml-1 animate-pulse align-middle" />
              )}
            </span>{' '}
            <span className="block italic font-normal">
              <span className="inline-block">
                {typedHeading2}
                {activeCursorField === 'heading2' && (
                  <span className="inline-block w-2.5 h-8 sm:h-12 bg-[#23201E] ml-1 animate-pulse align-middle" />
                )}
              </span>
            </span>
          </h1>

          {/* Bottom Links */}
          <div className="mt-6 sm:mt-7 flex flex-col items-start gap-2.5 sm:gap-3">
            <button
              type="button"
              onClick={() => navigateToCollection('new-arrivals')}
              onPointerEnter={handleCtaEnter}
              onPointerLeave={handleCtaLeave}
              className="min-h-[40px] flex items-center text-[11px] font-medium tracking-[0.22em] uppercase text-[#23201E] border-b border-[#23201E]/85 hover:border-[#54141B] hover:text-[#54141B] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{typedLink1 || (typedHeading1 ? '...' : '')}</span>
              {activeCursorField === 'link1' && (
                <span className="inline-block w-1.5 h-3.5 bg-[#23201E] ml-1 animate-pulse" />
              )}
            </button>

            <button
              type="button"
              onClick={() => navigateToCollection('korean-bridal')}
              onPointerEnter={handleCtaEnter}
              onPointerLeave={handleCtaLeave}
              className="min-h-[40px] flex items-center text-[11px] font-medium tracking-[0.22em] uppercase text-[#23201E] border-b border-[#23201E]/85 hover:border-[#54141B] hover:text-[#54141B] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{typedLink2 || (typedLink1 && typedLink1.length === 12 ? '...' : '')}</span>
              {activeCursorField === 'link2' && (
                <span className="inline-block w-1.5 h-3.5 bg-[#23201E] ml-1 animate-pulse" />
              )}
            </button>

            <button
              type="button"
              onClick={() => navigateToCollection('turkish-bridal')}
              onPointerEnter={handleCtaEnter}
              onPointerLeave={handleCtaLeave}
              className="min-h-[40px] flex items-center text-[11px] font-medium tracking-[0.22em] uppercase text-[#23201E] border-b border-[#23201E]/85 hover:border-[#54141B] hover:text-[#54141B] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{typedLink3 || (typedLink2 && typedLink2.length === 18 ? '...' : '')}</span>
              {activeCursorField === 'link3' && (
                <span className="inline-block w-1.5 h-3.5 bg-[#23201E] ml-1 animate-pulse" />
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
