import React, { useEffect, useRef, useState } from 'react';
import { ArrowLeft, CheckCircle2, Lock, MessageCircle, ShieldCheck, Truck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { formatPKR } from '../data/products';
import { OrderRecord } from '../types';
import { gsap, prefersReducedMotion, SplitWords } from '../utils/gsap';
import {
  buildCartWhatsAppUrl,
  buildOrderWhatsAppUrl,
  WHATSAPP_DISPLAY_NUMBER
} from '../utils/whatsapp';
import { FashionImage } from './FashionImage';

const PAKISTAN_CITIES = [
  'Lahore',
  'Karachi',
  'Islamabad',
  'Rawalpindi',
  'Faisalabad',
  'Multan',
  'Peshawar',
  'Sialkot',
  'Gujranwala',
  'Hyderabad',
  'Quetta',
  'Bahawalpur'
];

export const CheckoutView: React.FC = () => {
  const {
    cart,
    subtotal,
    shippingFee,
    orderTotal,
    placeOrder,
    navigateHome,
    navigateToCollection
  } = useStore();

  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Lahore');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'COD' | 'CARD'>('COD');
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);
  const [error, setError] = useState<string | null>(null);
  const checkoutRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const root = checkoutRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gsap-checkout-word',
        { y: '105%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 0.68,
          stagger: 0.055,
          ease: 'power3.out',
          clearProps: 'transform'
        }
      );

      gsap.fromTo(
        '.gsap-checkout-panel',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'transform'
        }
      );
    }, root);

    return () => ctx.revert();
  }, [Boolean(confirmedOrder), cart.length]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim() || !postalCode.trim()) {
      setError('Please complete all required delivery fields.');
      return;
    }
    setError(null);
    const created = placeOrder({
      customerName: customerName.trim(),
      phone: phone.trim(),
      email: email.trim(),
      address: address.trim(),
      city,
      postalCode: postalCode.trim(),
      paymentMethod
    });
    setConfirmedOrder(created);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (confirmedOrder) {
    return (
      <section ref={checkoutRef} className="max-w-3xl mx-auto px-6 py-16 sm:py-24">
        <div className="gsap-checkout-panel bg-white border border-black/10 p-8 sm:p-12">
          <div className="flex items-center gap-3 text-[#54141B] mb-4">
            <CheckCircle2 className="w-6 h-6" />
            <span className="text-xs uppercase tracking-[0.2em] font-semibold">
              Order #{confirmedOrder.orderId} Confirmed
            </span>
          </div>

          <h1 className="font-editorial text-4xl text-[#1A1A1A]">
            <SplitWords
              text={`Thank you, ${confirmedOrder.customerName}.`}
              unitClass="gsap-checkout-word"
            />
          </h1>
          <p className="mt-2.5 text-sm text-[#6B6560] leading-relaxed">
            Your Zara Oficial order is being prepared and steam-finished at our atelier.
            Estimated delivery to <strong>{confirmedOrder.city}</strong> is 2–4 working days.
          </p>

          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6 p-5 bg-[#F7F4EF] border border-black/10 text-xs">
            <div>
              <p className="uppercase tracking-[0.16em] text-[#6B6560] mb-1.5">
                Delivery Address
              </p>
              <p className="text-[#1A1A1A] font-medium">{confirmedOrder.customerName}</p>
              <p className="text-[#6B6560]">{confirmedOrder.address}</p>
              <p className="text-[#6B6560]">
                {confirmedOrder.city}, {confirmedOrder.postalCode}
              </p>
              <p className="text-[#1A1A1A] mt-1">{confirmedOrder.phone}</p>
            </div>
            <div>
              <p className="uppercase tracking-[0.16em] text-[#6B6560] mb-1.5">
                Order Status &amp; Payment
              </p>
              <p className="text-[#1A1A1A] font-medium">{confirmedOrder.status}</p>
              <p className="text-[#6B6560] mt-1">
                Payment:{' '}
                {confirmedOrder.paymentMethod === 'COD'
                  ? 'Cash on Delivery (COD)'
                  : 'Card / Online Payment'}
              </p>
              <p className="text-[#1A1A1A] font-semibold mt-2 tabular-nums">
                Total Payable: {formatPKR(confirmedOrder.total)}
              </p>
            </div>
          </div>

          <div className="mt-8 space-y-3 border-t border-black/10 pt-6">
            {confirmedOrder.items.map((item) => (
              <div key={item.key} className="flex items-center justify-between text-sm">
                <span className="text-[#1A1A1A]">
                  {item.name} ({item.color}, {item.size}) × {item.quantity}
                </span>
                <span className="font-medium tabular-nums">
                  {formatPKR(item.price * item.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-8 p-5 bg-[#1E5631]/5 border border-[#1E5631]/30 space-y-3">
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-[#1E5631]">
              Instant WhatsApp Order Alert
            </p>
            <p className="text-xs text-[#6B6560] leading-relaxed">
              Send your confirmed order details directly to Zara Oficial on WhatsApp (
              <span className="font-semibold text-[#1A1A1A]">{WHATSAPP_DISPLAY_NUMBER}</span>) for
              immediate dispatch confirmation.
            </p>
            <a
              href={buildOrderWhatsAppUrl(confirmedOrder)}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 bg-[#1E5631] hover:bg-[#164225] text-white text-[11px] font-medium uppercase tracking-[0.2em] transition-colors cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Send Order on WhatsApp ({WHATSAPP_DISPLAY_NUMBER})</span>
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <button
              type="button"
              onClick={navigateHome}
              className="px-7 py-3.5 bg-[#1A1A1A] text-white text-[11px] uppercase tracking-[0.2em] cursor-pointer"
            >
              Return to Storefront
            </button>
            <button
              type="button"
              onClick={() => navigateToCollection('new-arrivals')}
              className="px-7 py-3.5 border border-[#1A1A1A] text-[#1A1A1A] text-[11px] uppercase tracking-[0.2em] cursor-pointer"
            >
              Continue Shopping
            </button>
          </div>
        </div>
      </section>
    );
  }

  if (cart.length === 0) {
    return (
      <section className="max-w-xl mx-auto px-6 py-24 text-center">
        <h1 className="font-editorial text-4xl text-[#1A1A1A]">Your bag is empty</h1>
        <p className="mt-2 text-sm text-[#6B6560]">
          Add a dress or blouse to your shopping bag before proceeding to checkout.
        </p>
        <button
          type="button"
          onClick={() => navigateToCollection('dresses')}
          className="mt-6 px-7 py-3.5 bg-[#1A1A1A] text-white text-[11px] uppercase tracking-[0.2em] cursor-pointer"
        >
          Explore Dresses
        </button>
      </section>
    );
  }

  return (
    <section ref={checkoutRef} className="max-w-[1280px] mx-auto px-6 sm:px-12 py-10 sm:py-16">
      <button
        type="button"
        onClick={navigateHome}
        className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#6B6560] hover:text-[#1A1A1A] mb-8 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Storefront</span>
      </button>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
        {/* Left: Delivery & Payment Form */}
        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-8">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#54141B] mb-1">
              Express Checkout
            </p>
            <h1 className="font-editorial text-4xl text-[#1A1A1A]">
              <SplitWords text="Delivery & Client Details" unitClass="gsap-checkout-word" />
            </h1>
          </div>

          {error && (
            <div className="p-4 bg-[#54141B]/10 border border-[#54141B] text-xs text-[#54141B]">
              {error}
            </div>
          )}

          <div className="gsap-checkout-panel bg-white/85 border border-black/10 p-6 sm:p-8 space-y-5">
            <h2 className="font-editorial text-2xl text-[#1A1A1A]">Shipping Address</h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#6B6560] mb-1.5">
                  Full Name *
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="Ayesha Siddiqui"
                  className="w-full px-3.5 py-2.5 bg-[#F7F4EF] border border-black/15 text-sm focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#6B6560] mb-1.5">
                  Phone Number *
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0300-1234567"
                  className="w-full px-3.5 py-2.5 bg-[#F7F4EF] border border-black/15 text-sm focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#6B6560] mb-1.5">
                Email (for order updates)
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ayesha@example.com"
                className="w-full px-3.5 py-2.5 bg-[#F7F4EF] border border-black/15 text-sm focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>

            <div>
              <label className="block text-[11px] uppercase tracking-[0.16em] text-[#6B6560] mb-1.5">
                Street Address *
              </label>
              <input
                type="text"
                required
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                placeholder="House 14-B, Street 6, DHA Phase 5"
                className="w-full px-3.5 py-2.5 bg-[#F7F4EF] border border-black/15 text-sm focus:outline-none focus:border-[#1A1A1A]"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#6B6560] mb-1.5">
                  City *
                </label>
                <select
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-[#F7F4EF] border border-black/15 text-sm focus:outline-none focus:border-[#1A1A1A] cursor-pointer"
                >
                  {PAKISTAN_CITIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-[11px] uppercase tracking-[0.16em] text-[#6B6560] mb-1.5">
                  Postal Code *
                </label>
                <input
                  type="text"
                  required
                  value={postalCode}
                  onChange={(e) => setPostalCode(e.target.value)}
                  placeholder="54000"
                  className="w-full px-3.5 py-2.5 bg-[#F7F4EF] border border-black/15 text-sm focus:outline-none focus:border-[#1A1A1A]"
                />
              </div>
            </div>
          </div>

          <div className="bg-white/85 border border-black/10 p-6 sm:p-8 space-y-4">
            <h2 className="font-editorial text-2xl text-[#1A1A1A]">Payment Method</h2>

            <label
              className={`flex items-start gap-3 p-4 border cursor-pointer transition-colors ${
                paymentMethod === 'COD'
                  ? 'border-[#1A1A1A] bg-[#F7F4EF]'
                  : 'border-black/15 bg-white'
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                checked={paymentMethod === 'COD'}
                onChange={() => setPaymentMethod('COD')}
                className="mt-1 accent-[#54141B]"
              />
              <div>
                <p className="text-sm font-semibold text-[#1A1A1A]">
                  Cash on Delivery (COD) — Nationwide
                </p>
                <p className="text-xs text-[#6B6560] mt-0.5">
                  Pay in cash at your doorstep upon receiving your parcel. Open-parcel inspection
                  supported.
                </p>
              </div>
            </label>

            <label
              className={`flex items-start gap-3 p-4 border cursor-pointer transition-colors ${
                paymentMethod === 'CARD'
                  ? 'border-[#1A1A1A] bg-[#F7F4EF]'
                  : 'border-black/15 bg-white'
              }`}
            >
              <input
                type="radio"
                name="paymentMethod"
                checked={paymentMethod === 'CARD'}
                onChange={() => setPaymentMethod('CARD')}
                className="mt-1 accent-[#54141B]"
              />
              <div>
                <p className="text-sm font-semibold text-[#1A1A1A]">
                  Bank Transfer / Debit &amp; Credit Card
                </p>
                <p className="text-xs text-[#6B6560] mt-0.5">
                  Receive instant IBFT &amp; encrypted payment link upon order confirmation.
                </p>
              </div>
            </label>
          </div>

          <div className="space-y-3">
            <button
              type="submit"
              className="w-full py-4 bg-[#54141B] hover:bg-[#6B1A23] text-white text-xs font-medium uppercase tracking-[0.22em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <Lock className="w-3.5 h-3.5" />
              <span>Place Order — {formatPKR(orderTotal)}</span>
            </button>

            <a
              href={buildCartWhatsAppUrl({
                items: cart,
                subtotal,
                shippingFee,
                orderTotal,
                customer: {
                  name: customerName.trim() || undefined,
                  phone: phone.trim() || undefined,
                  city,
                  address: address.trim() || undefined,
                  paymentMethod
                }
              })}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 border border-[#1E5631] bg-[#1E5631]/5 hover:bg-[#1E5631] text-[#1E5631] hover:text-white text-xs font-medium uppercase tracking-[0.2em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Send Purchase Directly on WhatsApp ({WHATSAPP_DISPLAY_NUMBER})</span>
            </a>
          </div>
        </form>

        {/* Right: Order Summary */}
        <aside className="gsap-checkout-panel lg:col-span-5 bg-white border border-black/10 p-6 sm:p-8 lg:sticky lg:top-28">
          <h2 className="font-editorial text-2xl text-[#1A1A1A] pb-4 border-b border-black/10">
            Order Summary ({cart.reduce((s, i) => s + i.quantity, 0)})
          </h2>

          <div className="py-5 space-y-4 max-h-[380px] overflow-y-auto border-b border-black/10">
            {cart.map((item) => (
              <div key={item.key} className="flex gap-3.5">
                <div className="w-16 aspect-[3/4] bg-[#EFEAE2] overflow-hidden shrink-0">
                  <FashionImage
                    src={item.image}
                    alt={item.name}
                    imageFilter={item.imageFilter}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-editorial text-lg text-[#1A1A1A] leading-tight">
                    {item.name}
                  </p>
                  <p className="text-xs text-[#6B6560] mt-0.5">
                    {item.color} · Size {item.size} · Qty {item.quantity}
                  </p>
                  <p className="text-sm font-semibold text-[#1A1A1A] mt-1 tabular-nums">
                    {formatPKR(item.price * item.quantity)}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="py-5 space-y-2.5 text-sm border-b border-black/10">
            <div className="flex justify-between text-[#6B6560]">
              <span>Subtotal</span>
              <span className="tabular-nums text-[#1A1A1A]">{formatPKR(subtotal)}</span>
            </div>
            <div className="flex justify-between text-[#6B6560]">
              <span>Delivery ({city})</span>
              <span className="tabular-nums text-[#1A1A1A]">
                {shippingFee === 0 ? 'Complimentary' : formatPKR(shippingFee)}
              </span>
            </div>
          </div>

          <div className="pt-4 flex justify-between items-baseline text-lg font-semibold text-[#1A1A1A]">
            <span>Total</span>
            <span className="tabular-nums">{formatPKR(orderTotal)}</span>
          </div>

          <div className="mt-6 space-y-2 text-xs text-[#6B6560] bg-[#F7F4EF] p-4 border border-black/5">
            <p className="flex items-center gap-2 text-[#1A1A1A] font-medium">
              <Truck className="w-4 h-4 text-[#54141B]" />
              <span>Estimated Delivery: 2–4 Working Days</span>
            </p>
            <p className="flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#54141B]" />
              <span>7-Day Hassle-Free Exchange Policy</span>
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
};
