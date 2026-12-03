import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { MessageCircle, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { attachMacDockEffect } from '../utils/gsap';
import { buildWhatsAppChatUrl, WHATSAPP_DISPLAY_NUMBER } from '../utils/whatsapp';
import { ZaraOfficialChatEmbed } from './ZaraOfficialChatEmbed';

const WhatsAppGlyph: React.FC<{ className?: string }> = ({ className = 'w-4 h-4' }) => (
  <svg
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
    className={className}
  >
    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.46 1.34 4.97L2 22l5.26-1.38a9.86 9.86 0 0 0 4.78 1.22h.01c5.46 0 9.91-4.45 9.91-9.91 0-2.65-1.03-5.14-2.9-7.01A9.82 9.82 0 0 0 12.04 2Zm5.77 14.08c-.24.68-1.4 1.3-1.94 1.38-.5.08-1.14.11-1.84-.12-.42-.14-.97-.32-1.67-.62-2.94-1.27-4.86-4.24-5.01-4.44-.15-.2-1.2-1.6-1.2-3.05 0-1.45.76-2.16 1.03-2.46.27-.3.59-.37.79-.37h.57c.18 0 .43-.07.67.51.24.59.84 2.04.91 2.19.07.15.12.32.02.52-.1.2-.15.32-.3.5-.15.17-.31.39-.44.52-.15.15-.3.31-.13.61.17.3.76 1.25 1.63 2.02 1.12 1 2.07 1.31 2.37 1.46.3.15.47.12.64-.07.17-.2.74-.86.94-1.16.2-.3.4-.25.67-.15.27.1 1.72.81 2.02.96.3.15.5.22.57.34.07.12.07.7-.17 1.38Z" />
  </svg>
);

export const FloatingChatbot: React.FC = () => {
  const { page, navigateToProduct } = useStore();
  const [isOpen, setIsOpen] = useState(false);
  const dockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    return attachMacDockEffect(dockRef.current, '.gsap-floating-dock-item', {
      maxScale: 1.22,
      neighborScale: 1.12
    });
  }, []);

  const dockBottomClass =
    page === 'product' ? 'bottom-[74px] lg:bottom-6' : 'bottom-4 sm:bottom-6';
  const popupBottomClass =
    page === 'product' ? 'bottom-[192px] lg:bottom-[142px]' : 'bottom-[132px] sm:bottom-[142px]';

  const handleSelectProduct = (slug: string) => {
    navigateToProduct(slug);
    if (window.innerWidth < 1024) {
      setIsOpen(false);
    }
  };

  return (
    <>
      <AnimatePresence>
        {isOpen && (
          <motion.section
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 14, scale: 0.96 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Zara Official AI"
            className={`fixed ${popupBottomClass} right-3 sm:right-6 z-50 w-[calc(100vw-24px)] sm:w-[385px] h-[460px] sm:h-[510px] max-h-[calc(100dvh-168px)] bg-[#FDF9F0] border border-[#E5D3A7] rounded-2xl shadow-[0_24px_60px_rgba(43,34,20,0.2)] flex flex-col overflow-hidden`}
          >
            {/* Light-Gold Header — Only Name: Zara Official AI */}
            <div className="bg-[#F4E6C3] border-b border-[#E5D3A7] text-[#2B2214] px-4 py-3 flex items-center justify-between shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <span className="w-7 h-7 rounded-full bg-[#c49a45] text-white flex items-center justify-center shrink-0">
                  <MessageCircle className="w-3.5 h-3.5" />
                </span>
                <span className="text-xs font-semibold tracking-[0.1em] uppercase truncate">
                  Zara Official AI
                </span>
              </div>

              <button
                type="button"
                onClick={() => setIsOpen(false)}
                aria-label="Close Zara Official AI"
                className="w-8 h-8 rounded-full flex items-center justify-center text-[#5C4924] hover:text-[#2B2214] hover:bg-[#c49a45]/15 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Direct Light-Gold Chat Body */}
            <div className="flex-1 min-h-0 bg-[#FDF9F0]">
              <ZaraOfficialChatEmbed onSelectProduct={handleSelectProduct} />
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      {/* Bottom-Right Floating Stack: Golden AI Chatbot + WhatsApp Contact Us Below */}
      <div
        ref={dockRef}
        className={`fixed ${dockBottomClass} right-4 sm:right-6 z-50 flex flex-col items-end gap-2.5`}
      >
        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label={isOpen ? 'Close Zara Official AI' : 'Open Zara Official AI'}
          aria-expanded={isOpen}
          className="gsap-floating-dock-item w-14 h-14 rounded-full bg-[#c49a45] hover:bg-[#b28938] text-white shadow-[0_10px_28px_rgba(196,154,69,0.45)] flex items-center justify-center transition-colors duration-200 active:scale-95 cursor-pointer"
        >
          {isOpen ? (
            <X className="w-6 h-6" strokeWidth={2} />
          ) : (
            <MessageCircle className="w-6 h-6" strokeWidth={2} />
          )}
        </button>

        <a
          href={buildWhatsAppChatUrl(
            'Assalam-o-Alaikum Zara Oficial! I would like to contact you.'
          )}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Contact Us on WhatsApp ${WHATSAPP_DISPLAY_NUMBER}`}
          className="gsap-floating-dock-item h-10 px-3.5 rounded-full bg-[#1E5631] hover:bg-[#164225] text-white shadow-[0_8px_22px_rgba(30,86,49,0.35)] inline-flex items-center gap-2 text-[11px] font-medium uppercase tracking-[0.12em] transition-colors duration-200 active:scale-95 cursor-pointer whitespace-nowrap"
        >
          <WhatsAppGlyph className="w-4 h-4 shrink-0" />
          <span>Contact Us</span>
        </a>
      </div>
    </>
  );
};
