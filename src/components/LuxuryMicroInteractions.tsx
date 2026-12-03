import React, { useEffect, useRef, useState } from 'react';
import { gsap, isTouchDevice, prefersReducedMotion } from '../utils/gsap';

export const LuxuryBoutiquePreloader: React.FC<{ onComplete?: () => void }> = ({ onComplete }) => {
  const [shouldShow, setShouldShow] = useState(false);
  const preloaderRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const monogramRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Only show once per session to avoid annoying user on page refreshes
    const hasSeen = sessionStorage.getItem('zo_preloader_seen');
    if (hasSeen) {
      onComplete?.();
      return;
    }
    setShouldShow(true);

    if (prefersReducedMotion()) {
      sessionStorage.setItem('zo_preloader_seen', 'true');
      const timer = setTimeout(() => {
        setShouldShow(false);
        onComplete?.();
      }, 350);
      return () => clearTimeout(timer);
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          sessionStorage.setItem('zo_preloader_seen', 'true');
          setShouldShow(false);
          onComplete?.();
        }
      });

      tl.fromTo(
        monogramRef.current,
        { opacity: 0, scale: 0.92, y: 15 },
        { opacity: 1, scale: 1, y: 0, duration: 0.7, ease: 'power3.out' }
      );

      tl.fromTo(
        progressBarRef.current,
        { scaleX: 0 },
        { scaleX: 1, duration: 0.95, ease: 'power2.inOut', transformOrigin: 'left center' },
        '-=0.3'
      );

      tl.to(monogramRef.current, {
        opacity: 0,
        y: -15,
        duration: 0.45,
        ease: 'power3.in'
      });

      tl.to(
        preloaderRef.current,
        {
          yPercent: -100,
          duration: 0.75,
          ease: 'power4.inOut'
        },
        '-=0.15'
      );
    }, preloaderRef);

    return () => ctx.revert();
  }, [onComplete]);

  if (!shouldShow) return null;

  return (
    <div
      ref={preloaderRef}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#1A1A1A] text-[#F7F4EF] select-none"
      style={{ willChange: 'transform' }}
    >
      <div ref={monogramRef} className="flex flex-col items-center text-center px-6">
        <span className="font-editorial text-4xl sm:text-5xl tracking-[0.22em] uppercase font-normal text-[#F7F4EF]">
          ZARA OFICIAL
        </span>
        <span className="mt-2 text-[10px] sm:text-[11px] uppercase tracking-[0.35em] text-[#D8B4A6]">
          Haute Couture & Modest Bridal
        </span>
      </div>

      <div className="absolute bottom-16 w-48 sm:w-64 h-[1.5px] bg-white/15 overflow-hidden">
        <div
          ref={progressBarRef}
          className="w-full h-full bg-[#D8B4A6] origin-left"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>
    </div>
  );
};

export const LuxuryDesktopCursor: React.FC = () => {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLSpanElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    if (isTouchDevice() || prefersReducedMotion()) return;

    const dot = dotRef.current;
    const ring = ringRef.current;
    const label = labelRef.current;
    if (!dot || !ring || !label) return;

    let mouseX = window.innerWidth / 2;
    let mouseY = window.innerHeight / 2;
    let ringX = mouseX;
    let ringY = mouseY;
    let rafId: number;

    const onMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      if (!isVisible) setIsVisible(true);

      gsap.to(dot, {
        x: mouseX,
        y: mouseY,
        duration: 0.1,
        ease: 'power1.out',
        overwrite: 'auto'
      });
    };

    const onMouseEnter = () => setIsVisible(true);
    const onMouseLeave = () => setIsVisible(false);

    const checkHover = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (!target) return;

      const interactive = target.closest('button, a, input, select, [role="button"], .cursor-pointer, .gsap-interactive');
      const isDragTarget = target.closest('[data-cursor="drag"], .turntable-drag');
      const isViewTarget = target.closest('[data-cursor="view"], .fashion-image-hover');

      if (isDragTarget) {
        gsap.to(ring, {
          scale: 2.2,
          backgroundColor: 'rgba(84, 20, 27, 0.15)',
          borderColor: '#54141B',
          duration: 0.25,
          ease: 'power2.out'
        });
        label.textContent = 'DRAG';
        gsap.to(label, { opacity: 1, duration: 0.2 });
      } else if (isViewTarget) {
        gsap.to(ring, {
          scale: 2.4,
          backgroundColor: 'rgba(216, 180, 166, 0.25)',
          borderColor: '#1A1A1A',
          duration: 0.25,
          ease: 'power2.out'
        });
        label.textContent = 'VIEW';
        gsap.to(label, { opacity: 1, duration: 0.2 });
      } else if (interactive) {
        gsap.to(ring, {
          scale: 1.6,
          backgroundColor: 'rgba(26, 26, 26, 0.08)',
          borderColor: '#1A1A1A',
          duration: 0.25,
          ease: 'power2.out'
        });
        label.textContent = '';
        gsap.to(label, { opacity: 0, duration: 0.15 });
      } else {
        gsap.to(ring, {
          scale: 1,
          backgroundColor: 'transparent',
          borderColor: 'rgba(26, 26, 26, 0.35)',
          duration: 0.25,
          ease: 'power2.out'
        });
        label.textContent = '';
        gsap.to(label, { opacity: 0, duration: 0.15 });
      }
    };

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.18;
      ringY += (mouseY - ringY) * 0.18;
      gsap.set(ring, { x: ringX, y: ringY });
      rafId = requestAnimationFrame(animateRing);
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mouseover', checkHover, { passive: true });
    document.addEventListener('mouseenter', onMouseEnter);
    document.addEventListener('mouseleave', onMouseLeave);
    rafId = requestAnimationFrame(animateRing);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mouseover', checkHover);
      document.removeEventListener('mouseenter', onMouseEnter);
      document.removeEventListener('mouseleave', onMouseLeave);
      cancelAnimationFrame(rafId);
    };
  }, [isVisible]);

  if (isTouchDevice()) return null;

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9998] w-2 h-2 -ml-1 -mt-1 rounded-full bg-[#1A1A1A] transition-opacity duration-300"
        style={{ opacity: isVisible ? 1 : 0 }}
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-[9997] w-8 h-8 -ml-4 -mt-4 rounded-full border border-[#1A1A1A]/40 flex items-center justify-center transition-opacity duration-300"
        style={{ opacity: isVisible ? 1 : 0 }}
      >
        <span
          ref={labelRef}
          className="text-[7.5px] font-bold tracking-[0.16em] uppercase text-[#1A1A1A] opacity-0"
        />
      </div>
    </>
  );
};
