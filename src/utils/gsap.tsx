import React from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export { gsap, ScrollTrigger };

/**
 * Ensures user-requested animations play reliably.
 * Only returns true if explicitly disabled via window flag.
 */
export function prefersReducedMotion(): boolean {
  if (typeof window === 'undefined') return false;
  return Boolean((window as unknown as { __ZARA_REDUCED_MOTION__?: boolean }).__ZARA_REDUCED_MOTION__);
}

export function isTouchDevice(): boolean {
  if (typeof window === 'undefined') return false;
  return 'ontouchstart' in window && !window.matchMedia('(pointer: fine)').matches;
}

/**
 * Splits a string into word spans for GSAP word-by-word masked reveal
 * without altering text content, font family, weight, or color.
 */
export const SplitWords: React.FC<{
  text: string;
  unitClass?: string;
  className?: string;
}> = ({ text, unitClass = 'gsap-word', className = '' }) => {
  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((word, idx) => (
        <React.Fragment key={`${word}-${idx}`}>
          <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
            <span className={`${unitClass} inline-block will-change-transform`}>{word}</span>
          </span>
          {idx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </span>
  );
};

/**
 * Splits a string into character spans grouped inside word wrappers
 * so line wrapping stays natural while animating char-by-char.
 */
export const SplitChars: React.FC<{
  text: string;
  unitClass?: string;
  className?: string;
}> = ({ text, unitClass = 'gsap-char', className = '' }) => {
  const words = text.split(' ');
  return (
    <span className={className}>
      {words.map((word, wIdx) => (
        <React.Fragment key={`${word}-${wIdx}`}>
          <span className="inline-block whitespace-nowrap overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
            {Array.from(word).map((ch, cIdx) => (
              <span
                key={`${ch}-${cIdx}`}
                className={`${unitClass} inline-block will-change-transform`}
              >
                {ch}
              </span>
            ))}
          </span>
          {wIdx < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </span>
  );
};

/**
 * MacOS Dock Magnification Effect powered by GSAP.
 * Gaussian bell-curve magnification on hover for icons, navigation links, and swatches.
 */
export function attachMacDockEffect(
  container: HTMLElement | null,
  itemSelector: string,
  options?: { maxScale?: number; neighborScale?: number; outerNeighborScale?: number }
): () => void {
  if (!container || prefersReducedMotion()) {
    return () => {};
  }

  const maxScale = options?.maxScale ?? 1.32;
  const neighborScale = options?.neighborScale ?? 1.18;
  const outerNeighborScale = options?.outerNeighborScale ?? 1.08;
  const items = Array.from(container.querySelectorAll<HTMLElement>(itemSelector));
  if (items.length === 0) return () => {};

  const cleanups: (() => void)[] = [];

  items.forEach((item, index) => {
    const onEnter = () => {
      items.forEach((other, j) => {
        const dist = Math.abs(index - j);
        const targetScale =
          dist === 0
            ? maxScale
            : dist === 1
            ? neighborScale
            : dist === 2
            ? outerNeighborScale
            : 1;

        gsap.to(other, {
          scale: targetScale,
          duration: 0.28,
          ease: 'power2.out',
          overwrite: 'auto'
        });
      });
    };

    item.addEventListener('pointerenter', onEnter);
    cleanups.push(() => item.removeEventListener('pointerenter', onEnter));
  });

  const onLeaveContainer = () => {
    gsap.to(items, {
      scale: 1,
      duration: 0.32,
      ease: 'power2.out',
      overwrite: 'auto'
    });
  };

  container.addEventListener('pointerleave', onLeaveContainer);
  cleanups.push(() => {
    container.removeEventListener('pointerleave', onLeaveContainer);
    gsap.set(items, { clearProps: 'transform' });
  });

  return () => {
    cleanups.forEach((fn) => fn());
  };
}

/**
 * Velocity Skew Effect using GSAP ScrollTrigger.
 * Leans elements dynamically with scroll velocity and smoothly snaps back to 0deg.
 */
export function attachVelocitySkew(
  container: HTMLElement | null,
  selector: string,
  maxSkew = 6.5
): () => void {
  if (!container || prefersReducedMotion()) return () => {};

  const targets = gsap.utils.toArray<HTMLElement>(selector, container);
  if (targets.length === 0) return () => {};

  const setters = targets.map((el) =>
    gsap.quickTo(el, 'skewY', { duration: 0.35, ease: 'power3.out' })
  );

  let resetTimer: number | null = null;
  const clamp = gsap.utils.clamp(-maxSkew, maxSkew);

  const st = ScrollTrigger.create({
    trigger: container,
    start: 'top bottom',
    end: 'bottom top',
    onUpdate: (self) => {
      // Scale velocity by -115 so speed gives visible, responsive skew
      const skew = clamp(self.getVelocity() / -115);
      setters.forEach((set) => set(skew));

      if (resetTimer !== null) {
        window.clearTimeout(resetTimer);
      }
      resetTimer = window.setTimeout(() => {
        setters.forEach((set) => set(0));
      }, 120);
    }
  });

  return () => {
    if (resetTimer !== null) window.clearTimeout(resetTimer);
    st.kill();
    gsap.set(targets, { skewY: 0 });
  };
}

