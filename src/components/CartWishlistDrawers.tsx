import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Heart, MessageCircle, Minus, Plus, Search, ShoppingBag, Trash2, X } from 'lucide-react';
import {
  FREE_SHIPPING_THRESHOLD,
  useStore
} from '../context/StoreContext';
import { COLLECTION_META, formatPKR, PRODUCTS } from '../data/products';
import { SizeOption } from '../types';
import { buildCartWhatsAppUrl, WHATSAPP_DISPLAY_NUMBER } from '../utils/whatsapp';
import { FashionImage } from './FashionImage';

export const CartDrawer: React.FC = () => {
  const {
    isCartOpen,
    setIsCartOpen,
    cart,
    subtotal,
    shippingFee,
    orderTotal,
    updateCartQuantity,
    removeFromCart,
    navigateToProduct,
    navigateToCheckout,
    navigateToCollection
  } = useStore();

  const remainingForFreeShipping = Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal);
  const progressPct = Math.min(100, (subtotal / FREE_SHIPPING_THRESHOLD) * 100);

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => setIsCartOpen(false)}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Shopping Bag"
            className="relative z-10 w-full max-w-md bg-[#F7F4EF] h-full flex flex-col shadow-2xl"
          >
            {/* Header */}
            <div className="px-5 sm:px-6 py-4 sm:py-5 border-b border-black/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-4 h-4 text-[#1A1A1A]" />
                <h2 className="font-editorial text-2xl text-[#1A1A1A]">Your Shopping Bag</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close shopping bag"
                className="w-10 h-10 flex items-center justify-center text-[#1A1A1A] hover:text-[#54141B] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Shipping Progress */}
            {cart.length > 0 && (
              <div className="px-5 sm:px-6 py-3 bg-[#EFEAE2] border-b border-black/10">
                <p className="text-xs text-[#1A1A1A] text-center mb-2">
                  {remainingForFreeShipping === 0
                    ? 'Complimentary Express Delivery across Pakistan unlocked.'
                    : `Add ${formatPKR(remainingForFreeShipping)} more for complimentary nationwide delivery.`}
                </p>
                <div className="h-1 bg-black/10 overflow-hidden">
                  <div
                    className="h-full bg-[#54141B] transition-all duration-300"
                    style={{ width: `${progressPct}%` }}
                  />
                </div>
              </div>
            )}

            {/* Cart Items */}
            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
              {cart.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <ShoppingBag className="w-10 h-10 text-[#6B6560]/50 mb-4" strokeWidth={1.2} />
                  <p className="font-editorial text-2xl text-[#1A1A1A]">Your bag is empty</p>
                  <p className="mt-1.5 text-sm text-[#6B6560] max-w-xs">
                    Explore our Runway silks, Korean-inspired wraps, and seasonal dresses.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigateToCollection('new-arrivals');
                    }}
                    className="mt-6 px-7 h-11 bg-[#1A1A1A] text-white text-[11px] uppercase tracking-[0.2em] cursor-pointer"
                  >
                    Shop New Arrivals
                  </button>
                </div>
              ) : (
                cart.map((item) => (
                  <div
                    key={item.key}
                    className="flex gap-4 pb-5 border-b border-black/10 last:border-b-0"
                  >
                    <button
                      type="button"
                      onClick={() => {
                        setIsCartOpen(false);
                        navigateToProduct(item.slug);
                      }}
                      className="w-20 aspect-[3/4] bg-[#EFEAE2] overflow-hidden shrink-0 cursor-pointer"
                    >
                      <FashionImage
                        src={item.image}
                        alt={item.name}
                        imageFilter={item.imageFilter}
                      />
                    </button>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <button
                            type="button"
                            onClick={() => {
                              setIsCartOpen(false);
                              navigateToProduct(item.slug);
                            }}
                            className="font-editorial text-lg text-[#1A1A1A] hover:text-[#54141B] text-left leading-tight cursor-pointer"
                          >
                            {item.name}
                          </button>
                          <button
                            type="button"
                            onClick={() => removeFromCart(item.key)}
                            aria-label={`Remove ${item.name}`}
                            className="w-9 h-9 -mr-1.5 flex items-center justify-center text-[#6B6560] hover:text-[#54141B] cursor-pointer shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="mt-1 text-xs text-[#6B6560]">
                          {item.color} · Size {item.size}
                        </p>
                      </div>

                      <div className="mt-3 flex items-center justify-between">
                        <div className="flex items-center border border-black/15 bg-white h-9">
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.key, -1)}
                            aria-label="Decrease quantity"
                            className="w-9 h-full flex items-center justify-center text-[#1A1A1A] hover:bg-[#EFEAE2] cursor-pointer"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-medium tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartQuantity(item.key, 1)}
                            aria-label="Increase quantity"
                            className="w-9 h-full flex items-center justify-center text-[#1A1A1A] hover:bg-[#EFEAE2] cursor-pointer"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-semibold text-[#1A1A1A] tabular-nums">
                          {formatPKR(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Totals */}
            {cart.length > 0 && (
              <div className="p-5 sm:p-6 bg-white border-t border-black/10 space-y-3">
                <div className="flex items-center justify-between text-xs text-[#6B6560]">
                  <span>Subtotal</span>
                  <span className="tabular-nums text-[#1A1A1A] font-medium">
                    {formatPKR(subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs text-[#6B6560]">
                  <span>Nationwide Delivery</span>
                  <span className="tabular-nums text-[#1A1A1A] font-medium">
                    {shippingFee === 0 ? 'Complimentary' : formatPKR(shippingFee)}
                  </span>
                </div>
                <div className="pt-2 border-t border-black/10 flex items-center justify-between text-base font-semibold text-[#1A1A1A]">
                  <span>Estimated Total</span>
                  <span className="tabular-nums">{formatPKR(orderTotal)}</span>
                </div>

                <button
                  type="button"
                  onClick={navigateToCheckout}
                  className="mt-2 w-full h-12 bg-[#1A1A1A] hover:bg-[#54141B] text-white text-[11px] font-medium uppercase tracking-[0.22em] transition-colors cursor-pointer"
                >
                  Proceed to Checkout
                </button>

                <a
                  href={buildCartWhatsAppUrl({
                    items: cart,
                    subtotal,
                    shippingFee,
                    orderTotal
                  })}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full h-11 border border-[#1E5631] bg-[#1E5631]/5 hover:bg-[#1E5631] text-[#1E5631] hover:text-white text-[11px] font-medium uppercase tracking-[0.18em] transition-colors flex items-center justify-center gap-2 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 shrink-0" />
                  <span>Buy via WhatsApp · {WHATSAPP_DISPLAY_NUMBER}</span>
                </a>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

export const WishlistDrawer: React.FC = () => {
  const {
    isWishlistOpen,
    setIsWishlistOpen,
    wishlist,
    toggleWishlist,
    moveWishlistToCart,
    navigateToProduct,
    navigateToCollection
  } = useStore();
  const [sizeByProd, setSizeByProd] = useState<Record<string, SizeOption>>({});

  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  return (
    <AnimatePresence>
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 bg-black/40 backdrop-blur-xs"
            onClick={() => setIsWishlistOpen(false)}
          />
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            aria-label="Wishlist"
            className="relative z-10 w-full max-w-md bg-[#F7F4EF] h-full flex flex-col shadow-2xl"
          >
            <div className="px-5 sm:px-6 py-4 sm:py-5 border-b border-black/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <Heart className="w-4 h-4 text-[#54141B]" />
                <h2 className="font-editorial text-2xl text-[#1A1A1A]">
                  Saved Wishlist ({savedProducts.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setIsWishlistOpen(false)}
                aria-label="Close wishlist"
                className="w-10 h-10 flex items-center justify-center text-[#1A1A1A] hover:text-[#54141B] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 sm:px-6 py-5 space-y-5">
              {savedProducts.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12">
                  <Heart className="w-10 h-10 text-[#6B6560]/50 mb-4" strokeWidth={1.2} />
                  <p className="font-editorial text-2xl text-[#1A1A1A]">Your wishlist is empty</p>
                  <p className="mt-1.5 text-sm text-[#6B6560] max-w-xs">
                    Tap the heart icon on any dress to save your favourites for later.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsWishlistOpen(false);
                      navigateToCollection('dresses');
                    }}
                    className="mt-6 px-7 h-11 bg-[#1A1A1A] text-white text-[11px] uppercase tracking-[0.2em] cursor-pointer"
                  >
                    Explore Dresses
                  </button>
                </div>
              ) : (
                savedProducts.map((product) => {
                  const chosenSize = sizeByProd[product.id] || 'M';
                  return (
                    <div key={product.id} className="flex gap-4 pb-5 border-b border-black/10">
                      <button
                        type="button"
                        onClick={() => {
                          setIsWishlistOpen(false);
                          navigateToProduct(product.slug);
                        }}
                        className="w-20 aspect-[3/4] bg-[#EFEAE2] overflow-hidden shrink-0 cursor-pointer"
                      >
                        <FashionImage
                          src={product.primaryImage}
                          alt={product.name}
                          imageFilter={product.primaryFilter}
                        />
                      </button>

                      <div className="flex-1 min-w-0 flex flex-col justify-between">
                        <div>
                          <div className="flex items-start justify-between gap-2">
                            <button
                              type="button"
                              onClick={() => {
                                setIsWishlistOpen(false);
                                navigateToProduct(product.slug);
                              }}
                              className="font-editorial text-lg text-[#1A1A1A] hover:text-[#54141B] text-left leading-tight cursor-pointer"
                            >
                              {product.name}
                            </button>
                            <button
                              type="button"
                              onClick={() => toggleWishlist(product.id)}
                              aria-label={`Remove ${product.name} from wishlist`}
                              className="w-9 h-9 -mr-1.5 flex items-center justify-center text-[#6B6560] hover:text-[#54141B] cursor-pointer shrink-0"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          <p className="mt-1 text-sm font-semibold text-[#1A1A1A] tabular-nums">
                            {formatPKR(product.price)}
                          </p>
                        </div>

                        <div className="mt-3 flex items-center gap-2">
                          <select
                            aria-label={`Size for ${product.name}`}
                            value={chosenSize}
                            onChange={(e) =>
                              setSizeByProd((prev) => ({
                                ...prev,
                                [product.id]: e.target.value as SizeOption
                              }))
                            }
                            className="h-10 px-2.5 bg-white border border-black/15 text-xs cursor-pointer"
                          >
                            {product.sizes.map((s) => (
                              <option key={s} value={s}>
                                {s}
                              </option>
                            ))}
                          </select>
                          <button
                            type="button"
                            onClick={() => {
                              setIsWishlistOpen(false);
                              moveWishlistToCart(product, chosenSize);
                            }}
                            className="flex-1 h-10 px-3 bg-[#1A1A1A] hover:bg-[#54141B] text-white text-[10px] uppercase tracking-[0.18em] transition-colors cursor-pointer whitespace-nowrap"
                          >
                            Move to Bag
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};

export const SearchOverlay: React.FC = () => {
  const {
    isSearchOpen,
    setIsSearchOpen,
    navigateToProduct,
    navigateToCollection
  } = useStore();
  const [query, setQuery] = useState('');

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    const tokens = q
      .split(/\s+/)
      .filter(Boolean)
      .map((t) => (t.length > 4 && t.endsWith('es') ? t.slice(0, -2) : t.length > 3 && t.endsWith('s') ? t.slice(0, -1) : t));
    return PRODUCTS.filter((p) => {
      const hay = `${p.name} ${p.subtitle} ${p.categoryLabel} ${p.fabric} ${p.description} ${p.collections.join(' ')}`.toLowerCase();
      return tokens.every((token) => hay.includes(token));
    }).slice(0, 6);
  }, [query]);

  if (!isSearchOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchOpen(false);
    navigateToCollection('all', query);
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col">
      <div
        className="fixed inset-0 bg-black/45 backdrop-blur-xs"
        onClick={() => setIsSearchOpen(false)}
      />
      <div className="relative z-10 bg-[#F7F4EF] border-b border-black/10 px-6 sm:px-12 py-8 shadow-xl">
        <div className="max-w-[1100px] mx-auto">
          <div className="flex items-center justify-between gap-4 pb-4 border-b border-black/15">
            <form onSubmit={handleSubmit} className="flex-1 flex items-center gap-3">
              <Search className="w-5 h-5 text-[#6B6560]" />
              <input
                autoFocus
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search Roma silk, Korean floral, modest maxi, ivory linen..."
                className="w-full bg-transparent text-base sm:text-lg text-[#1A1A1A] placeholder:text-[#6B6560] focus:outline-none"
              />
            </form>
            <button
              type="button"
              onClick={() => setIsSearchOpen(false)}
              aria-label="Close search"
              className="p-2 text-[#1A1A1A] hover:text-[#54141B] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-2">
            <span className="text-[11px] uppercase tracking-[0.18em] text-[#6B6560] mr-2">
              Collections:
            </span>
            {COLLECTION_META.filter((c) => c.id !== 'all').map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => {
                  setIsSearchOpen(false);
                  navigateToCollection(c.id);
                }}
                className="px-3 py-1.5 bg-white border border-black/10 text-xs text-[#1A1A1A] hover:border-[#1A1A1A] cursor-pointer"
              >
                {c.label}
              </button>
            ))}
          </div>

          <div className="mt-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {matches.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  setIsSearchOpen(false);
                  navigateToProduct(p.slug);
                }}
                className="group text-left cursor-pointer"
              >
                <div className="aspect-[3/4] overflow-hidden bg-[#EFEAE2] mb-2">
                  <FashionImage
                    src={p.primaryImage}
                    alt={p.name}
                    imageFilter={p.primaryFilter}
                    className="group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <p className="font-editorial text-lg text-[#1A1A1A] leading-tight">
                  {p.name}
                </p>
                <p className="text-xs font-semibold text-[#54141B] tabular-nums mt-0.5">
                  {formatPKR(p.price)}
                </p>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
