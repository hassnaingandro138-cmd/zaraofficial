import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowLeft, Search, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { COLLECTION_META, PRODUCTS } from '../data/products';
import { CollectionId, SizeOption } from '../types';
import {
  attachVelocitySkew,
  gsap,
  prefersReducedMotion,
  ScrollTrigger,
  SplitWords
} from '../utils/gsap';
import { ProductCard } from './ProductCard';

type SortOption = 'popular' | 'newest' | 'price-asc' | 'price-desc';
type PriceFilter = 'all' | 'under-4000' | '4000-5000' | 'above-5000';

const SIZES: SizeOption[] = ['XS', 'S', 'M', 'L', 'XL', '2XL'];

export const ShopCatalog: React.FC = () => {
  const {
    activeCollection,
    searchQuery,
    setSearchQuery,
    navigateHome,
    navigateToCollection
  } = useStore();

  const [sizeFilter, setSizeFilter] = useState<SizeOption | 'all'>('all');
  const [priceFilter, setPriceFilter] = useState<PriceFilter>('all');
  const [sortBy, setSortBy] = useState<SortOption>('popular');

  const sectionRef = useRef<HTMLElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);

  const meta =
    COLLECTION_META.find((c) => c.id === activeCollection) || COLLECTION_META[0];

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      if (activeCollection !== 'all' && !p.collections.includes(activeCollection)) {
        return false;
      }
      if (q) {
        const hay = `${p.name} ${p.subtitle} ${p.categoryLabel} ${p.fabric} ${p.description} ${p.collections.join(' ')}`.toLowerCase();
        const tokens = q
          .split(/\s+/)
          .filter(Boolean)
          .map((t) => (t.length > 4 && t.endsWith('es') ? t.slice(0, -2) : t.length > 3 && t.endsWith('s') ? t.slice(0, -1) : t));
        if (!tokens.every((token) => hay.includes(token))) return false;
      }
      if (sizeFilter !== 'all' && !p.sizes.includes(sizeFilter)) {
        return false;
      }
      if (priceFilter === 'under-4000' && p.price >= 4000) return false;
      if (priceFilter === '4000-5000' && (p.price < 4000 || p.price > 5000)) return false;
      if (priceFilter === 'above-5000' && p.price <= 5000) return false;
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.price - b.price);
    else if (sortBy === 'price-desc') sorted.sort((a, b) => b.price - a.price);
    else if (sortBy === 'newest')
      sorted.sort((a, b) => Number(b.isNewArrival) - Number(a.isNewArrival));
    else sorted.sort((a, b) => b.popularityScore - a.popularityScore);

    return sorted;
  }, [activeCollection, searchQuery, sizeFilter, priceFilter, sortBy]);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root || prefersReducedMotion()) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.gsap-shop-word',
        { y: '105%', opacity: 0 },
        {
          y: '0%',
          opacity: 1,
          duration: 0.7,
          stagger: 0.055,
          ease: 'power3.out',
          clearProps: 'transform'
        }
      );
    }, root);

    return () => ctx.revert();
  }, [activeCollection, meta.label]);

  useEffect(() => {
    const root = sectionRef.current;
    if (!root) return;
    if (prefersReducedMotion()) {
      ScrollTrigger.refresh();
      return;
    }

    const detachSkew = attachVelocitySkew(root, '.gsap-velocity-card', 3);
    const ctx = gsap.context(() => {
      if (gridRef.current) {
        gsap.fromTo(
          gridRef.current.querySelectorAll('.gsap-product-card'),
          { y: 26, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.62,
            stagger: 0.055,
            ease: 'power3.out',
            clearProps: 'transform'
          }
        );
      }
    }, root);

    const refreshId = window.setTimeout(() => ScrollTrigger.refresh(), 120);

    return () => {
      window.clearTimeout(refreshId);
      detachSkew();
      ctx.revert();
    };
  }, [activeCollection, filteredProducts.length, sortBy, sizeFilter, priceFilter]);

  const hasActiveFilters =
    activeCollection !== 'all' ||
    searchQuery.trim() !== '' ||
    sizeFilter !== 'all' ||
    priceFilter !== 'all';

  const clearAll = () => {
    navigateToCollection('all', '');
    setSizeFilter('all');
    setPriceFilter('all');
    setSortBy('popular');
  };

  return (
    <section
      ref={sectionRef}
      className="max-w-[1440px] mx-auto px-6 sm:px-12 py-10 sm:py-16 min-h-[70vh]"
    >
      {/* Breadcrumb & Header */}
      <button
        type="button"
        onClick={navigateHome}
        className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#6B6560] hover:text-[#1A1A1A] mb-6 cursor-pointer"
      >
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Boutique Home</span>
      </button>

      <div className="pb-8 border-b border-black/10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <p className="text-[11px] uppercase tracking-[0.22em] text-[#54141B] mb-1.5">
            {meta.kicker}
          </p>
          <h1 className="font-editorial text-4xl sm:text-5xl text-[#1A1A1A]">
            <SplitWords key={meta.label} text={meta.label} unitClass="gsap-shop-word" />
          </h1>
          <p className="mt-2 text-sm text-[#6B6560] max-w-2xl">{meta.description}</p>
        </div>

        {/* Search Input */}
        <div className="relative w-full lg:w-80">
          <Search className="w-4 h-4 text-[#6B6560] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search dresses, silk, floral..."
            aria-label="Search products"
            className="w-full pl-10 pr-9 py-2.5 bg-white border border-black/15 text-sm text-[#1A1A1A] placeholder:text-[#6B6560] focus:outline-none focus:border-[#1A1A1A]"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 text-[#6B6560] hover:text-[#1A1A1A] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Category Filter Strip */}
      <div className="flex items-center gap-2 overflow-x-auto py-5 border-b border-black/10">
        {COLLECTION_META.map((col) => {
          const active = activeCollection === col.id;
          return (
            <button
              key={col.id}
              type="button"
              onClick={() => navigateToCollection(col.id as CollectionId, searchQuery)}
              className={`px-3.5 py-2 text-[11px] font-medium uppercase tracking-[0.15em] transition-colors whitespace-nowrap shrink-0 border cursor-pointer ${
                active
                  ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                  : 'bg-white/70 text-[#1A1A1A] border-black/10 hover:border-[#1A1A1A]'
              }`}
            >
              {col.label}
            </button>
          );
        })}
      </div>

      {/* Size, Price & Sort Controls */}
      <div className="py-5 flex flex-wrap items-center justify-between gap-4 border-b border-black/10 mb-8">
        <div className="flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 text-xs text-[#6B6560]">
            <SlidersHorizontal className="w-3.5 h-3.5" />
            <span className="uppercase tracking-[0.15em] text-[11px]">Size:</span>
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => setSizeFilter('all')}
                className={`px-2.5 py-1 text-xs border cursor-pointer ${
                  sizeFilter === 'all'
                    ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                    : 'bg-white border-black/15 text-[#1A1A1A]'
                }`}
              >
                All
              </button>
              {SIZES.map((s) => (
                <button
                  key={s}
                  type="button"
                  onClick={() => setSizeFilter(s)}
                  className={`px-2.5 py-1 text-xs border cursor-pointer ${
                    sizeFilter === s
                      ? 'bg-[#1A1A1A] text-white border-[#1A1A1A]'
                      : 'bg-white border-black/15 text-[#1A1A1A]'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2">
            <label
              htmlFor="price-filter"
              className="uppercase tracking-[0.15em] text-[11px] text-[#6B6560]"
            >
              Price:
            </label>
            <select
              id="price-filter"
              value={priceFilter}
              onChange={(e) => setPriceFilter(e.target.value as PriceFilter)}
              className="px-3 py-1.5 bg-white border border-black/15 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] cursor-pointer"
            >
              <option value="all">All Prices</option>
              <option value="under-4000">Under Rs. 4,000</option>
              <option value="4000-5000">Rs. 4,000 – Rs. 5,000</option>
              <option value="above-5000">Above Rs. 5,000</option>
            </select>
          </div>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={clearAll}
              className="text-xs text-[#54141B] underline underline-offset-4 hover:opacity-80 cursor-pointer"
            >
              Reset Filters
            </button>
          )}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs text-[#6B6560] tabular-nums">
            {filteredProducts.length} {filteredProducts.length === 1 ? 'piece' : 'pieces'}
          </span>
          <select
            aria-label="Sort products"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="px-3 py-1.5 bg-white border border-black/15 text-xs text-[#1A1A1A] focus:outline-none focus:border-[#1A1A1A] cursor-pointer"
          >
            <option value="popular">Sort: Popularity</option>
            <option value="newest">Sort: Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>

      {/* Results Grid */}
      {filteredProducts.length === 0 ? (
        <div className="py-20 text-center bg-white/60 border border-black/10 px-6">
          <p className="font-editorial text-3xl text-[#1A1A1A]">No pieces match your filters.</p>
          <p className="mt-2 text-sm text-[#6B6560]">
            Try clearing your size or search keywords to explore the full boutique archive.
          </p>
          <button
            type="button"
            onClick={clearAll}
            className="mt-6 px-7 py-3 bg-[#1A1A1A] text-white text-[11px] uppercase tracking-[0.2em] cursor-pointer"
          >
            View All Pieces
          </button>
        </div>
      ) : (
        <div
          ref={gridRef}
          className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-10 sm:gap-x-7 sm:gap-y-12"
        >
          {filteredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </section>
  );
};
