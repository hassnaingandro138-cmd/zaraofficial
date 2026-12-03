/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { StoreProvider, useStore } from './context/StoreContext';
import { gsap, ScrollTrigger, prefersReducedMotion } from './utils/gsap';
import { Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { RunwayShowcase } from './components/RunwayShowcase';
import { DressShowcase360 } from './components/DressShowcase360';
import { MagazineScroll } from './components/MagazineScroll';
import { HomeCollections } from './components/HomeCollections';
import { ShopCatalog } from './components/ShopCatalog';
import { ProductDetailView } from './components/ProductDetailView';
import { CheckoutView } from './components/CheckoutView';
import {
  CartDrawer,
  SearchOverlay,
  WishlistDrawer
} from './components/CartWishlistDrawers';
import {
  AccountOrdersModal,
  Footer,
  InfoConciergeModal
} from './components/FooterAndModals';
import { FloatingChatbot } from './components/FloatingChatbot';
import {
  LuxuryBoutiquePreloader,
  LuxuryDesktopCursor
} from './components/LuxuryMicroInteractions';
import { InteractiveLookbookModal } from './components/InteractiveLookbookModal';

const BoutiqueShell: React.FC = () => {
  const { page, activeProductSlug, activeCollection, toastMessage } = useStore();
  const pageTransitionRef = useRef<HTMLDivElement>(null);

  const [isLookbookOpen, setIsLookbookOpen] = useState(false);

  const viewKey = `${page}-${activeCollection}-${activeProductSlug || ''}`;

  useEffect(() => {
    const el = pageTransitionRef.current;
    if (!el || prefersReducedMotion()) {
      ScrollTrigger.refresh();
      return;
    }

    window.scrollTo({ top: 0, behavior: 'instant' });

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { opacity: 0, y: 22 },
        {
          opacity: 1,
          y: 0,
          duration: 0.48,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          onComplete: () => ScrollTrigger.refresh()
        }
      );
    }, pageTransitionRef);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 180);

    return () => {
      window.clearTimeout(refreshId);
      ctx.revert();
    };
  }, [viewKey]);

  return (
    <div className="min-h-screen flex flex-col bg-[#F7F4EF] text-[#1A1A1A] overflow-x-clip">
      {/* Luxury Monogram Preloader and Desktop Follow Cursor */}
      <LuxuryBoutiquePreloader />
      <LuxuryDesktopCursor />

      <Header />

      <main className="flex-1">
        <div ref={pageTransitionRef} key={viewKey}>
          {page === 'home' && (
            <>
              {/* Feature 1: Cinematic Fashion Hero Advertisement with Video Reel */}
              <HeroSection />

              {/* The Runway Showcase */}
              <RunwayShowcase />

              {/* Feature 2: 360-Degree Interactive Dress & Fabric Showcase */}
              <DressShowcase360 />

              {/* Feature 3: Editorial Fashion Magazine Scroll */}
              <MagazineScroll onOpenLookbook={() => setIsLookbookOpen(true)} />

              {/* Feature 5: Cinematic Collection Reveals (Korean Bridal, Turkish Hijab, Runway) */}
              <HomeCollections />
            </>
          )}
          {page === 'shop' && <ShopCatalog />}
          {page === 'product' && <ProductDetailView />}
          {page === 'checkout' && <CheckoutView />}
        </div>
      </main>

      <Footer />

      {/* Feature 4: Interactive Fashion Lookbook Modal */}
      <InteractiveLookbookModal
        isOpen={isLookbookOpen}
        onClose={() => setIsLookbookOpen(false)}
      />

      {/* Functional Overlays & Drawers */}
      <CartDrawer />
      <WishlistDrawer />
      <SearchOverlay />
      <AccountOrdersModal />
      <InfoConciergeModal />
      <FloatingChatbot />

      {/* Toast Feedback */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 8 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 bg-[#1A1A1A] text-white text-xs tracking-[0.12em] shadow-xl border border-white/10 whitespace-nowrap max-w-[90vw] truncate"
          >
            {toastMessage}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default function App() {
  return (
    <MotionConfig reducedMotion="never">
      <StoreProvider>
        <BoutiqueShell />
      </StoreProvider>
    </MotionConfig>
  );
}
