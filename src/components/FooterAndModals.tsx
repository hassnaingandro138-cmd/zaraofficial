import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  ChevronDown,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Package,
  Phone,
  X
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPKR, PRODUCTS } from '../data/products';
import { gsap, prefersReducedMotion } from '../utils/gsap';
import { buildWhatsAppChatUrl, WHATSAPP_DISPLAY_NUMBER } from '../utils/whatsapp';
import { ZaraOficialMonogram } from './Header';

export const Footer: React.FC = () => {
  const { navigateToCollection, setInfoModal, setIsAccountOpen, showToast } = useStore();
  const [email, setEmail] = useState('');
  const [openMobileGroup, setOpenMobileGroup] = useState<'shop' | 'care' | null>('care');
  const footerRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = footerRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gsap-footer-col',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.72,
          stagger: 0.09,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: root,
            start: 'top 86%',
            once: true
          }
        }
      );
    }, root);

    return () => ctx.revert();
  }, []);

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) return;
    try {
      window.localStorage.setItem('noakout_newsletter_email', email.trim());
    } catch {
      // ignore
    }
    setEmail('');
    showToast('Subscribed to Zara Oficial private drops.');
  };

  return (
    <footer ref={footerRef} className="bg-[#EFEAE2] border-t border-black/10 text-[#1A1A1A]">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-12 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10">
        {/* Brand Column */}
        <div className="gsap-footer-col md:col-span-4 space-y-4">
          <div className="inline-block">
            <ZaraOficialMonogram />
          </div>
          <p className="text-sm text-[#6B6560] leading-relaxed max-w-sm">
            Feminine luxury dresses, Korean-inspired silhouettes, and modest silk drapes designed
            with thoughtful opacity and effortless elegance for women across Pakistan.
          </p>
          <div className="flex flex-wrap items-center gap-5 pt-1 text-xs text-[#1A1A1A]">
            <button
              type="button"
              onClick={() => setInfoModal('contact')}
              className="inline-flex items-center gap-1.5 hover:text-[#54141B] cursor-pointer py-1"
            >
              <Instagram className="w-4 h-4" />
              <span>@zaraoficial</span>
            </button>
            <a
              href={buildWhatsAppChatUrl('Assalam-o-Alaikum Zara Oficial! I have a question about a dress.')}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#1E5631] hover:underline underline-offset-4 cursor-pointer py-1 font-medium"
            >
              <MessageCircle className="w-4 h-4" />
              <span>WhatsApp: {WHATSAPP_DISPLAY_NUMBER}</span>
            </a>
          </div>
        </div>

        {/* Mobile Collapsible Accordion: Collections */}
        <div className="gsap-footer-col md:col-span-2 border-t md:border-t-0 border-black/10 pt-3 md:pt-0">
          <button
            type="button"
            onClick={() =>
              setOpenMobileGroup(openMobileGroup === 'shop' ? null : 'shop')
            }
            className="w-full md:hidden flex items-center justify-between py-2.5 text-[11px] uppercase tracking-[0.2em] text-[#1A1A1A] font-semibold cursor-pointer"
          >
            <span>Collections</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                openMobileGroup === 'shop' ? 'rotate-180' : ''
              }`}
            />
          </button>

          <p className="hidden md:block text-[11px] uppercase tracking-[0.2em] text-[#6B6560] font-semibold mb-3">
            Collections
          </p>

          <ul
            className={`space-y-2.5 text-sm pb-3 md:pb-0 ${
              openMobileGroup === 'shop' ? 'block' : 'hidden md:block'
            }`}
          >
            <li>
              <button
                type="button"
                onClick={() => navigateToCollection('new-arrivals')}
                className="hover:text-[#54141B] cursor-pointer py-0.5"
              >
                New Arrivals
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigateToCollection('best-sellers')}
                className="hover:text-[#54141B] cursor-pointer py-0.5"
              >
                Best Sellers
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigateToCollection('dresses')}
                className="hover:text-[#54141B] cursor-pointer py-0.5"
              >
                Dresses
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigateToCollection('korean-bridal')}
                className="hover:text-[#54141B] cursor-pointer py-0.5"
              >
                Korean Bridal
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigateToCollection('turkish-bridal')}
                className="hover:text-[#54141B] cursor-pointer py-0.5"
              >
                Turkish Hijab Bridal
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigateToCollection('korean-inspired')}
                className="hover:text-[#54141B] cursor-pointer py-0.5"
              >
                Korean Inspired
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigateToCollection('sale')}
                className="hover:text-[#54141B] cursor-pointer py-0.5"
              >
                Seasonal Sale
              </button>
            </li>
          </ul>
        </div>

        {/* Mobile Collapsible Accordion: Client Care (About, Contact, FAQs, Shipping, Returns, Policies) */}
        <div className="gsap-footer-col md:col-span-3 border-t md:border-t-0 border-black/10 pt-3 md:pt-0">
          <button
            type="button"
            onClick={() =>
              setOpenMobileGroup(openMobileGroup === 'care' ? null : 'care')
            }
            className="w-full md:hidden flex items-center justify-between py-2.5 text-[11px] uppercase tracking-[0.2em] text-[#1A1A1A] font-semibold cursor-pointer"
          >
            <span>Client Care &amp; Policies</span>
            <ChevronDown
              className={`w-4 h-4 transition-transform ${
                openMobileGroup === 'care' ? 'rotate-180' : ''
              }`}
            />
          </button>

          <p className="hidden md:block text-[11px] uppercase tracking-[0.2em] text-[#6B6560] font-semibold mb-3">
            Client Care
          </p>

          <ul
            className={`space-y-2.5 text-sm pb-3 md:pb-0 ${
              openMobileGroup === 'care' ? 'block' : 'hidden md:block'
            }`}
          >
            <li>
              <button
                type="button"
                onClick={() => setInfoModal('about')}
                className="hover:text-[#54141B] cursor-pointer py-0.5"
              >
                About the Brand
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setIsAccountOpen(true)}
                className="hover:text-[#54141B] cursor-pointer py-0.5"
              >
                Order Tracking
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setInfoModal('shipping')}
                className="hover:text-[#54141B] cursor-pointer py-0.5"
              >
                Shipping Information
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setInfoModal('returns')}
                className="hover:text-[#54141B] cursor-pointer py-0.5"
              >
                Returns &amp; Exchanges
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setInfoModal('faqs')}
                className="hover:text-[#54141B] cursor-pointer py-0.5"
              >
                FAQs
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setInfoModal('privacy')}
                className="hover:text-[#54141B] cursor-pointer py-0.5"
              >
                Privacy Policy
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => setInfoModal('contact')}
                className="hover:text-[#54141B] cursor-pointer py-0.5"
              >
                Contact Atelier
              </button>
            </li>
          </ul>
        </div>

        {/* Footer Newsletter */}
        <div className="gsap-footer-col md:col-span-3 space-y-3 border-t md:border-t-0 border-black/10 pt-5 md:pt-0">
          <p className="text-[11px] uppercase tracking-[0.2em] text-[#6B6560] font-semibold">
            Newsletter
          </p>
          <p className="text-xs text-[#6B6560] leading-relaxed">
            Subscribe for restock alerts on the Roma Silk Dress &amp; private collection previews.
          </p>
          <form onSubmit={handleNewsletter} className="flex flex-col gap-2.5 pt-1">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Your email address"
              className="h-11 px-3.5 bg-white border border-black/15 text-sm sm:text-xs focus:outline-none focus:border-[#1A1A1A]"
            />
            <button
              type="submit"
              className="h-11 bg-[#1A1A1A] hover:bg-[#54141B] text-white text-[11px] uppercase tracking-[0.2em] transition-colors cursor-pointer"
            >
              Subscribe
            </button>
          </form>
        </div>
      </div>

      {/* Bottom WhatsApp Direct Order Strip */}
      <div className="border-t border-black/10 bg-[#FAF8F5]/75 px-5 sm:px-12 py-5">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-center sm:text-left">
          <div>
            <p className="text-[10.5px] uppercase tracking-[0.22em] text-[#54141B] font-semibold">
              Direct WhatsApp Boutique Orders
            </p>
            <p className="text-xs sm:text-sm text-[#1A1A1A] mt-0.5">
              Prefer ordering directly? Message our styling team on WhatsApp at{' '}
              <span className="font-semibold tabular-nums">{WHATSAPP_DISPLAY_NUMBER}</span>.
            </p>
          </div>
          <a
            href={buildWhatsAppChatUrl(
              'Assalam-o-Alaikum Zara Oficial! I would like to place an order / inquire about a product.'
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="h-11 px-6 bg-[#1E5631] hover:bg-[#164225] text-white text-[11px] font-medium uppercase tracking-[0.18em] transition-colors inline-flex items-center justify-center gap-2 shrink-0 cursor-pointer"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>Order on WhatsApp · {WHATSAPP_DISPLAY_NUMBER}</span>
          </a>
        </div>
      </div>

      <div className="border-t border-black/10 px-5 sm:px-12 py-5">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#6B6560] text-center sm:text-left">
          <p>© {new Date().getFullYear()} ZARA OFICIAL. All rights reserved.</p>
          <p>Lahore · Islamabad · Karachi — Cash on Delivery Nationwide</p>
        </div>
      </div>
    </footer>
  );
};

export const AccountOrdersModal: React.FC = () => {
  const { isAccountOpen, setIsAccountOpen, orders, navigateToCollection } = useStore();
  const [lookupId, setLookupId] = useState('');

  if (!isAccountOpen) return null;

  const filteredOrders = lookupId.trim()
    ? orders.filter((o) =>
        o.orderId.toLowerCase().includes(lookupId.trim().toLowerCase().replace('#', ''))
      )
    : orders;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-xs"
        onClick={() => setIsAccountOpen(false)}
      />
      <div className="relative z-10 w-full max-w-xl bg-[#F7F4EF] border border-black/10 p-6 sm:p-8 max-h-[85vh] overflow-y-auto shadow-2xl">
        <div className="flex items-center justify-between pb-4 border-b border-black/10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#54141B]">
              Client Portal
            </p>
            <h2 className="font-editorial text-3xl text-[#1A1A1A]">
              Order Tracking &amp; History
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setIsAccountOpen(false)}
            aria-label="Close order tracking"
            className="w-10 h-10 flex items-center justify-center text-[#1A1A1A] hover:text-[#54141B] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-5">
          <input
            type="text"
            value={lookupId}
            onChange={(e) => setLookupId(e.target.value)}
            placeholder="Filter by Order ID (e.g. ZO-4821)"
            className="w-full h-11 px-3.5 bg-white border border-black/15 text-sm focus:outline-none focus:border-[#1A1A1A]"
          />
        </div>

        <div className="mt-6 space-y-4">
          {filteredOrders.length === 0 ? (
            <div className="p-8 text-center bg-white/80 border border-black/10">
              <Package className="w-8 h-8 text-[#6B6560] mx-auto mb-3" strokeWidth={1.3} />
              <p className="font-editorial text-2xl text-[#1A1A1A]">No orders found yet</p>
              <p className="mt-1 text-xs text-[#6B6560]">
                Orders placed in this boutique appear here automatically with live tracking status.
              </p>
              <button
                type="button"
                onClick={() => {
                  setIsAccountOpen(false);
                  navigateToCollection('new-arrivals');
                }}
                className="mt-5 px-6 h-11 bg-[#1A1A1A] text-white text-[11px] uppercase tracking-[0.18em] cursor-pointer"
              >
                Start Shopping
              </button>
            </div>
          ) : (
            filteredOrders.map((order) => (
              <div key={order.orderId} className="p-5 bg-white border border-black/10 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[#1A1A1A]">Order #{order.orderId}</span>
                  <span className="text-[#6B6560]">{order.createdAt}</span>
                </div>
                <p className="text-xs text-[#54141B] font-medium">{order.status}</p>
                <p className="text-xs text-[#6B6560]">
                  Delivering to {order.customerName} · {order.city}
                </p>
                <div className="pt-2 border-t border-black/10 flex items-center justify-between text-sm font-semibold">
                  <span>{order.items.length} item(s)</span>
                  <span className="tabular-nums">{formatPKR(order.total)}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export const InfoConciergeModal: React.FC = () => {
  const { infoModal, setInfoModal, navigateToProduct } = useStore();
  const [quizVibe, setQuizVibe] = useState<'korean' | 'evening' | 'summer' | 'modest'>('korean');

  if (!infoModal) return null;

  const quizRecommendation =
    quizVibe === 'korean'
      ? PRODUCTS.find((p) => p.id === 'seoul-blush-floral-wrap')
      : quizVibe === 'evening'
      ? PRODUCTS.find((p) => p.id === 'lumiere-champagne-cowl-gown')
      : quizVibe === 'modest'
      ? PRODUCTS.find((p) => p.id === 'alhambra-wine-modest-maxi')
      : PRODUCTS.find((p) => p.id === 'provence-ivory-tiered-midi');

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-xs"
        onClick={() => setInfoModal(null)}
      />
      <div className="relative z-10 w-full max-w-2xl bg-[#F7F4EF] border border-black/10 p-6 sm:p-9 max-h-[85vh] overflow-y-auto shadow-2xl">
        <div className="flex items-start justify-between pb-4 border-b border-black/10">
          <div>
            <p className="text-[11px] uppercase tracking-[0.2em] text-[#54141B]">
              ZARA OFICIAL
            </p>
            <h2 className="font-editorial text-3xl text-[#1A1A1A] capitalize">
              {infoModal === 'size-guide'
                ? 'Boutique Size Guide'
                : infoModal === 'style-quiz'
                ? 'Style Concierge Quiz'
                : infoModal === 'faqs'
                ? 'Frequently Asked Questions'
                : infoModal}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setInfoModal(null)}
            aria-label="Close dialog"
            className="w-10 h-10 flex items-center justify-center text-[#1A1A1A] hover:text-[#54141B] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="mt-6 text-sm text-[#6B6560] space-y-4 leading-relaxed">
          {infoModal === 'size-guide' && (
            <div>
              <p className="mb-4">
                All measurements below are in inches (body measurements). If you fall between sizes
                for square-neck silk silhouettes, we recommend sizing up for relaxed bust comfort.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left border border-black/10 bg-white text-xs tabular-nums">
                  <thead className="bg-[#EFEAE2] text-[#1A1A1A] uppercase tracking-wider">
                    <tr>
                      <th className="p-3 border-b border-black/10">Size</th>
                      <th className="p-3 border-b border-black/10">Bust</th>
                      <th className="p-3 border-b border-black/10">Waist</th>
                      <th className="p-3 border-b border-black/10">Hip</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-black/10">
                    <tr>
                      <td className="p-3 font-semibold text-[#1A1A1A]">XS</td>
                      <td className="p-3">32&quot;</td>
                      <td className="p-3">25&quot;</td>
                      <td className="p-3">35&quot;</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-[#1A1A1A]">S</td>
                      <td className="p-3">34&quot;</td>
                      <td className="p-3">27&quot;</td>
                      <td className="p-3">37&quot;</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-[#1A1A1A]">M</td>
                      <td className="p-3">36&quot;</td>
                      <td className="p-3">29&quot;</td>
                      <td className="p-3">39&quot;</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-[#1A1A1A]">L</td>
                      <td className="p-3">38.5&quot;</td>
                      <td className="p-3">31.5&quot;</td>
                      <td className="p-3">41.5&quot;</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-[#1A1A1A]">XL</td>
                      <td className="p-3">41&quot;</td>
                      <td className="p-3">34&quot;</td>
                      <td className="p-3">44&quot;</td>
                    </tr>
                    <tr>
                      <td className="p-3 font-semibold text-[#1A1A1A]">2XL</td>
                      <td className="p-3">43.5&quot;</td>
                      <td className="p-3">36.5&quot;</td>
                      <td className="p-3">46.5&quot;</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {infoModal === 'style-quiz' && (
            <div className="space-y-5">
              <p>Select the aesthetic closest to your upcoming occasion:</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {[
                  { id: 'korean', label: 'Korean Floral & Soft Brunch' },
                  { id: 'modest', label: 'Modest Flowing Elegance' },
                  { id: 'evening', label: 'Festive & Evening Satin' },
                  { id: 'summer', label: 'Airy Linen & Daytime' }
                ].map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      setQuizVibe(opt.id as 'korean' | 'evening' | 'summer' | 'modest')
                    }
                    className={`min-h-[44px] p-3.5 text-left text-xs border transition-colors cursor-pointer ${
                      quizVibe === opt.id
                        ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                        : 'bg-white text-[#1A1A1A] border-black/15'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              {quizRecommendation && (
                <div className="p-5 bg-white border border-black/10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <p className="text-[11px] uppercase tracking-[0.18em] text-[#54141B]">
                      Recommended Silhouette
                    </p>
                    <p className="font-editorial text-2xl text-[#1A1A1A]">
                      {quizRecommendation.name}
                    </p>
                    <p className="text-xs text-[#6B6560]">
                      {formatPKR(quizRecommendation.price)} · {quizRecommendation.subtitle}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setInfoModal(null);
                      navigateToProduct(quizRecommendation.slug);
                    }}
                    className="h-11 px-5 bg-[#54141B] text-white text-[11px] uppercase tracking-[0.18em] cursor-pointer whitespace-nowrap"
                  >
                    View Dress
                  </button>
                </div>
              )}
            </div>
          )}

          {infoModal === 'about' && (
            <>
              <p>
                ZARA OFICIAL is a contemporary women&apos;s fashion house crafting romantic,
                modest-friendly dresses, Korean-inspired blouses, and lustrous silk midis.
              </p>
              <p>
                Every garment is thoughtfully lined, steam-pressed, and dispatched directly from
                our atelier to over 100,000 clients nationwide.
              </p>
            </>
          )}

          {infoModal === 'shipping' && (
            <>
              <p>
                <strong>Standard Nationwide Delivery:</strong> Rs. 250 across Pakistan (Complimentary
                on orders above Rs. 5,000).
              </p>
              <p>
                <strong>Transit Time:</strong> 2–3 business days for Lahore, Islamabad, Rawalpindi
                &amp; Karachi; 3–4 business days for all other cities via tracked courier.
              </p>
            </>
          )}

          {infoModal === 'returns' && (
            <>
              <p>
                We offer a 7-day hassle-free size exchange or store credit on unworn garments with
                original tags intact.
              </p>
              <p>
                Simply message our concierge with your Order ID and preferred replacement size.
              </p>
            </>
          )}

          {infoModal === 'faqs' && (
            <div className="space-y-3">
              <div>
                <p className="font-semibold text-[#1A1A1A]">Are white and chiffon dresses lined?</p>
                <p>Yes — every chiffon, ivory linen, and silk piece includes opaque lining.</p>
              </div>
              <div>
                <p className="font-semibold text-[#1A1A1A]">Is Cash on Delivery available?</p>
                <p>Yes, COD is available in every major city and town across Pakistan.</p>
              </div>
            </div>
          )}

          {infoModal === 'privacy' && (
            <p>
              Client contact details and delivery addresses are used strictly for order fulfillment,
              courier dispatch notifications, and client support. We never sell or share customer
              data with third parties.
            </p>
          )}

          {infoModal === 'contact' && (
            <div className="space-y-3 text-sm">
              <p className="flex items-center gap-2 text-[#1A1A1A]">
                <Mail className="w-4 h-4 text-[#54141B]" />
                <span>concierge@zaraoficial.net</span>
              </p>
              <p className="flex items-center gap-2 text-[#1A1A1A]">
                <Phone className="w-4 h-4 text-[#54141B]" />
                <span>+92 313 8344536 ({WHATSAPP_DISPLAY_NUMBER} · Mon–Sat, 10am – 7pm PKT)</span>
              </p>
              <p className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-[#1E5631]" />
                <a
                  href={buildWhatsAppChatUrl('Assalam-o-Alaikum Zara Oficial! I would like to inquire about an order.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#1E5631] font-medium hover:underline underline-offset-4"
                >
                  Chat &amp; Order on WhatsApp ({WHATSAPP_DISPLAY_NUMBER})
                </a>
              </p>
              <p className="flex items-center gap-2 text-[#1A1A1A]">
                <MapPin className="w-4 h-4 text-[#54141B]" />
                <span>Gulberg III Atelier, Lahore, Pakistan</span>
              </p>
            </div>
          )}
        </div>

        <div className="mt-8 pt-4 border-t border-black/10 flex justify-end">
          <button
            type="button"
            onClick={() => setInfoModal(null)}
            className="inline-flex items-center gap-1.5 px-6 h-11 bg-[#1A1A1A] text-white text-[11px] uppercase tracking-[0.18em] cursor-pointer"
          >
            <Check className="w-3.5 h-3.5" />
            <span>Close</span>
          </button>
        </div>
      </div>
    </div>
  );
};
