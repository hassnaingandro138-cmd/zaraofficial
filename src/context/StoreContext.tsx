import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  CartItem,
  CollectionId,
  InfoModalSlug,
  OrderRecord,
  PageView,
  Product,
  ProductReview,
  SizeOption
} from '../types';
import { PRODUCTS } from '../data/products';

const CART_STORAGE_KEY = 'noakout_cart_v1';
const WISHLIST_STORAGE_KEY = 'noakout_wishlist_v1';
const ORDERS_STORAGE_KEY = 'noakout_orders_v1';
const REVIEWS_STORAGE_KEY = 'noakout_reviews_v1';

export const FREE_SHIPPING_THRESHOLD = 5000;
export const STANDARD_SHIPPING_FEE = 250;

interface StoreContextValue {
  page: PageView;
  activeCollection: CollectionId;
  activeProductSlug: string | null;
  searchQuery: string;
  isCartOpen: boolean;
  isWishlistOpen: boolean;
  isSearchOpen: boolean;
  isAccountOpen: boolean;
  infoModal: InfoModalSlug;
  toastMessage: string | null;

  cart: CartItem[];
  wishlist: string[];
  orders: OrderRecord[];
  customReviews: Record<string, ProductReview[]>;

  cartCount: number;
  subtotal: number;
  shippingFee: number;
  orderTotal: number;

  navigateHome: () => void;
  navigateToCollection: (collection: CollectionId, query?: string) => void;
  navigateToProduct: (slug: string) => void;
  navigateToCheckout: () => void;
  setSearchQuery: (q: string) => void;
  setIsCartOpen: (open: boolean) => void;
  setIsWishlistOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  setIsAccountOpen: (open: boolean) => void;
  setInfoModal: (slug: InfoModalSlug) => void;

  addToCart: (
    product: Product,
    options?: { size?: SizeOption; color?: string; quantity?: number; openDrawer?: boolean }
  ) => void;
  updateCartQuantity: (key: string, delta: number) => void;
  removeFromCart: (key: string) => void;
  clearCart: () => void;

  toggleWishlist: (productId: string) => void;
  isWishlisted: (productId: string) => boolean;
  moveWishlistToCart: (product: Product, size?: SizeOption) => void;

  placeOrder: (details: {
    customerName: string;
    phone: string;
    email: string;
    address: string;
    city: string;
    postalCode: string;
    paymentMethod: 'COD' | 'CARD';
  }) => OrderRecord;

  addProductReview: (productId: string, review: Omit<ProductReview, 'id' | 'date' | 'verified'>) => void;
  getReviewsForProduct: (product: Product) => ProductReview[];
  showToast: (msg: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [page, setPage] = useState<PageView>('home');
  const [activeCollection, setActiveCollection] = useState<CollectionId>('all');
  const [activeProductSlug, setActiveProductSlug] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);
  const [infoModal, setInfoModal] = useState<InfoModalSlug>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => readStorage<CartItem[]>(CART_STORAGE_KEY, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage<string[]>(WISHLIST_STORAGE_KEY, ['roma-silk-dress', 'seoul-blush-floral-wrap'])
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() => readStorage<OrderRecord[]>(ORDERS_STORAGE_KEY, []));
  const [customReviews, setCustomReviews] = useState<Record<string, ProductReview[]>>(() =>
    readStorage<Record<string, ProductReview[]>>(REVIEWS_STORAGE_KEY, {})
  );

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(REVIEWS_STORAGE_KEY, JSON.stringify(customReviews));
    } catch {
      // Ignore storage quota errors
    }
  }, [customReviews]);

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 2800);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
  };

  const scrollTopSmooth = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navigateHome = () => {
    setPage('home');
    setActiveProductSlug(null);
    scrollTopSmooth();
  };

  const navigateToCollection = (collection: CollectionId, query = '') => {
    setActiveCollection(collection);
    setSearchQuery(query);
    setPage('shop');
    setActiveProductSlug(null);
    scrollTopSmooth();
  };

  const navigateToProduct = (slug: string) => {
    setActiveProductSlug(slug);
    setPage('product');
    scrollTopSmooth();
  };

  const navigateToCheckout = () => {
    setIsCartOpen(false);
    setPage('checkout');
    scrollTopSmooth();
  };

  const addToCart: StoreContextValue['addToCart'] = (product, options) => {
    const selectedSize: SizeOption = options?.size || product.sizes[1] || product.sizes[0] || 'M';
    const selectedColorObj =
      product.colors.find((c) => c.name === options?.color) || product.colors[0];
    const qty = Math.max(1, options?.quantity ?? 1);
    const key = `${product.id}__${selectedColorObj.name}__${selectedSize}`;

    setCart((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + qty } : item
        );
      }
      const nextItem: CartItem = {
        key,
        productId: product.id,
        name: product.name,
        slug: product.slug,
        image: product.primaryImage,
        imageFilter: selectedColorObj.imageFilter || product.primaryFilter,
        color: selectedColorObj.name,
        colorHex: selectedColorObj.hex,
        size: selectedSize,
        price: product.price,
        originalPrice: product.originalPrice,
        quantity: qty
      };
      return [...prev, nextItem];
    });

    if (options?.openDrawer !== false) {
      setIsCartOpen(true);
    } else {
      showToast(`${product.name} (${selectedSize}) added to bag`);
    }
  };

  const updateCartQuantity = (key: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => (item.key === key ? { ...item, quantity: item.quantity + delta } : item))
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (key: string) => {
    setCart((prev) => prev.filter((item) => item.key !== key));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    const prod = PRODUCTS.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (prod) showToast(`Removed ${prod.name} from wishlist`);
        return prev.filter((id) => id !== productId);
      } else {
        if (prod) showToast(`Saved ${prod.name} to wishlist`);
        return [...prev, productId];
      }
    });
  };

  const isWishlisted = (productId: string) => wishlist.includes(productId);

  const moveWishlistToCart = (product: Product, size: SizeOption = 'M') => {
    addToCart(product, { size, openDrawer: true });
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shippingFee = subtotal === 0 ? 0 : subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : STANDARD_SHIPPING_FEE;
  const orderTotal = subtotal + shippingFee;

  const placeOrder: StoreContextValue['placeOrder'] = (details) => {
    const orderNumber = `ZO-${Math.floor(1000 + Math.random() * 9000)}`;
    const newOrder: OrderRecord = {
      orderId: orderNumber,
      createdAt: new Date().toLocaleDateString('en-PK', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }),
      customerName: details.customerName,
      phone: details.phone,
      email: details.email,
      address: details.address,
      city: details.city,
      postalCode: details.postalCode,
      paymentMethod: details.paymentMethod,
      items: [...cart],
      subtotal,
      shipping: shippingFee,
      total: orderTotal,
      status: 'Confirmed — Preparing Shipment'
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    return newOrder;
  };

  const addProductReview: StoreContextValue['addProductReview'] = (productId, review) => {
    const entry: ProductReview = {
      ...review,
      id: `rev-${Date.now()}`,
      date: new Date().toLocaleDateString('en-PK', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
      }),
      verified: true
    };
    setCustomReviews((prev) => ({
      ...prev,
      [productId]: [entry, ...(prev[productId] || [])]
    }));
    showToast('Thank you — your review has been published.');
  };

  const getReviewsForProduct = (product: Product): ProductReview[] => {
    const added = customReviews[product.id] || [];
    return [...added, ...product.reviews];
  };

  return (
    <StoreContext.Provider
      value={{
        page,
        activeCollection,
        activeProductSlug,
        searchQuery,
        isCartOpen,
        isWishlistOpen,
        isSearchOpen,
        isAccountOpen,
        infoModal,
        toastMessage,
        cart,
        wishlist,
        orders,
        customReviews,
        cartCount,
        subtotal,
        shippingFee,
        orderTotal,
        navigateHome,
        navigateToCollection,
        navigateToProduct,
        navigateToCheckout,
        setSearchQuery,
        setIsCartOpen,
        setIsWishlistOpen,
        setIsSearchOpen,
        setIsAccountOpen,
        setInfoModal,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        isWishlisted,
        moveWishlistToCart,
        placeOrder,
        addProductReview,
        getReviewsForProduct,
        showToast
      }}
    >
      {children}
    </StoreContext.Provider>
  );
};

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
