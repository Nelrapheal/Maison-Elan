'use client';

import React, { useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import {
  CatalogSortOption,
  filterAndSortProducts,
} from '@/lib/catalog';
import { ProductCategory } from '@/types/product';
import ProductCard from '@/components/products/ProductCard';

const CATEGORY_OPTIONS: Array<{ label: string; value: ProductCategory | 'All' }> = [
  { label: 'All Products', value: 'All' },
  { label: 'Clothing', value: 'Clothing' },
  { label: 'Bags', value: 'Bags' },
  { label: 'Shoes', value: 'Shoes' },
  { label: 'Accessories', value: 'Accessories' },
];

const SORT_OPTIONS: Array<{ label: string; value: CatalogSortOption }> = [
  { label: 'Featured Edit', value: 'featured' },
  { label: 'Newest Arrivals', value: 'newest' },
  { label: 'Price: Low to High', value: 'price-asc' },
  { label: 'Price: High to Low', value: 'price-desc' },
];

export default function ShopCatalogue() {
  const searchParams = useSearchParams();
  return <ShopCatalogueInner key={searchParams.toString()} />;
}

function ShopCatalogueInner() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { products, isHydrated } = useStore();

  const initialCategoryParam = searchParams.get('category');
  const initialFilterParam = searchParams.get('filter');
  const initialQueryParam = searchParams.get('q') || '';

  const [category, setCategory] = useState<ProductCategory | 'All'>(() => {
    if (
      initialCategoryParam === 'Clothing' ||
      initialCategoryParam === 'Bags' ||
      initialCategoryParam === 'Shoes' ||
      initialCategoryParam === 'Accessories'
    ) {
      return initialCategoryParam;
    }
    return 'All';
  });
  const [search, setSearch] = useState(initialQueryParam);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [onlyNewArrivals, setOnlyNewArrivals] = useState(
    initialFilterParam === 'new'
  );
  const [sort, setSort] = useState<CatalogSortOption>(
    initialFilterParam === 'new' ? 'newest' : 'featured'
  );
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const filteredProducts = useMemo(
    () =>
      filterAndSortProducts(products, {
        category,
        search,
        onlyInStock,
        onlyNewArrivals,
        sort,
      }),
    [products, category, search, onlyInStock, onlyNewArrivals, sort]
  );

  const hasActiveFilters =
    category !== 'All' ||
    search.trim().length > 0 ||
    onlyInStock ||
    onlyNewArrivals ||
    sort !== 'featured';

  const clearFilters = () => {
    setCategory('All');
    setSearch('');
    setOnlyInStock(false);
    setOnlyNewArrivals(false);
    setSort('featured');
    router.replace('/shop');
  };

  const FilterPanelContent = (
    <div className="space-y-8">
      {/* Search inside catalog */}
      <div>
        <label
          htmlFor="catalog-search"
          className="block text-[11px] font-medium uppercase tracking-[0.2em] text-[#A99D8D]"
        >
          Search
        </label>
        <div className="relative mt-3">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[#A99D8D]" />
          <input
            id="catalog-search"
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter by piece..."
            className="w-full border border-[#D7CFC3] bg-white py-2.5 pl-9 pr-3 text-sm text-[#171717] placeholder:text-[#A99D8D] focus:border-[#171717] focus:outline-none"
          />
        </div>
      </div>

      {/* Category Filter */}
      <div>
        <h2 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#A99D8D]">
          Category
        </h2>
        <div className="mt-3 flex flex-col gap-1.5">
          {CATEGORY_OPTIONS.map((option) => {
            const active = category === option.value;
            return (
              <button
                key={option.value}
                type="button"
                onClick={() => setCategory(option.value)}
                className={`flex items-center justify-between py-2 text-left text-sm transition-colors ${
                  active
                    ? 'font-medium text-[#171717]'
                    : 'text-[#A99D8D] hover:text-[#171717]'
                }`}
              >
                <span>{option.label}</span>
                {active && (
                  <span className="text-[10px] uppercase tracking-[0.16em] text-[#9A7655]">
                    Selected
                  </span>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Availability & Edit Filters */}
      <div className="border-t border-[#D7CFC3] pt-6">
        <h2 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#A99D8D]">
          Availability &amp; Edit
        </h2>
        <div className="mt-4 space-y-3">
          <label className="flex cursor-pointer items-center gap-3 text-sm text-[#171717]">
            <input
              type="checkbox"
              checked={onlyInStock}
              onChange={(e) => setOnlyInStock(e.target.checked)}
              className="h-4 w-4 accent-[#171717]"
            />
            <span>In Stock Only</span>
          </label>

          <label className="flex cursor-pointer items-center gap-3 text-sm text-[#171717]">
            <input
              type="checkbox"
              checked={onlyNewArrivals}
              onChange={(e) => setOnlyNewArrivals(e.target.checked)}
              className="h-4 w-4 accent-[#171717]"
            />
            <span>New Arrivals</span>
          </label>
        </div>
      </div>

      {hasActiveFilters && (
        <div className="border-t border-[#D7CFC3] pt-6">
          <button
            type="button"
            onClick={clearFilters}
            className="w-full border border-[#171717] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.18em] text-[#171717] transition-colors hover:bg-[#171717] hover:text-[#F7F5F0]"
          >
            Clear Filters
          </button>
        </div>
      )}
    </div>
  );

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-8 sm:px-8 sm:py-12 lg:px-12 lg:py-16">
      {/* Page Header */}
      <header className="border-b border-[#D7CFC3] pb-7 sm:pb-10">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7655]">
          Maison Élan · Lagos
        </p>
        <h1 className="font-serif-editorial mt-2 text-3xl font-normal text-[#171717] sm:mt-3 sm:text-5xl lg:text-6xl">
          THE COLLECTION.
        </h1>
        <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#A99D8D] sm:mt-3 sm:text-base">
          Explore thoughtfully curated pieces designed to become part of your
          signature style.
        </p>
      </header>

      {/* Toolbar: Product Count + Mobile Filter Trigger + Sort */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#D7CFC3] py-3.5 sm:gap-4 sm:py-4">
        <div className="flex items-center gap-3 sm:gap-4">
          <button
            type="button"
            onClick={() => setMobileFiltersOpen(true)}
            className="inline-flex items-center gap-2 border border-[#D7CFC3] bg-white px-3.5 py-2 text-xs uppercase tracking-[0.16em] text-[#171717] lg:hidden"
          >
            <SlidersHorizontal className="h-3.5 w-3.5" />
            Filters
          </button>

          <p
            data-testid="catalog-product-count"
            className="tabular-nums text-[11px] uppercase tracking-[0.14em] text-[#A99D8D] sm:text-xs sm:tracking-[0.16em]"
          >
            {filteredProducts.length}{' '}
            {filteredProducts.length === 1 ? 'Piece' : 'Pieces'}
            {category !== 'All' ? ` · ${category}` : ''}
          </p>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <label
            htmlFor="catalog-sort"
            className="hidden text-[11px] uppercase tracking-[0.16em] text-[#A99D8D] sm:inline"
          >
            Sort
          </label>
          <select
            id="catalog-sort"
            aria-label="Sort products"
            value={sort}
            onChange={(e) => setSort(e.target.value as CatalogSortOption)}
            className="border border-[#D7CFC3] bg-white px-3 py-2 text-xs text-[#171717] focus:border-[#171717] focus:outline-none sm:px-3.5"
          >
            {SORT_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Main Content Layout: Desktop Sidebar + Product Grid */}
      <div className="mt-7 flex flex-col gap-8 sm:mt-10 lg:flex-row lg:items-start lg:gap-12">
        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 lg:block">
          {FilterPanelContent}
        </aside>

        {/* Product Grid */}
        <div className="flex-1">
          {!isHydrated ? (
            <div className="grid grid-cols-2 gap-3.5 sm:gap-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
              {Array.from({ length: 8 }).map((_, i) => (
                <div key={i} className="space-y-3">
                  <div className="aspect-[3/4] w-full bg-[#EEEAE2]" />
                  <div className="h-3 w-20 bg-[#EEEAE2]" />
                  <div className="h-5 w-40 bg-[#EEEAE2]" />
                </div>
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="flex flex-col items-center justify-center border border-[#D7CFC3] bg-[#EEEAE2]/45 px-6 py-20 text-center">
              <h2 className="font-serif-editorial text-3xl text-[#171717]">
                No matching pieces found
              </h2>
              <p className="mt-2 max-w-md text-sm text-[#A99D8D]">
                Adjust your category selection, availability toggle, or search
                query to view the complete Maison Élan collection.
              </p>
              <button
                type="button"
                onClick={clearFilters}
                className="mt-6 bg-[#171717] px-6 py-3 text-xs uppercase tracking-[0.18em] text-[#F7F5F0] transition-colors hover:bg-[#9A7655]"
              >
                Clear All Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 gap-3.5 sm:gap-6 md:grid-cols-3 lg:grid-cols-4 lg:gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFiltersOpen && (
          <div
            className="fixed inset-0 z-50 flex lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-label="Filter collection"
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFiltersOpen(false)}
              className="fixed inset-0 bg-[#171717]/40"
            />
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 34 }}
              className="relative z-10 flex h-full w-80 max-w-[85vw] flex-col justify-between overflow-y-auto bg-[#F7F5F0] p-6"
            >
              <div>
                <div className="mb-6 flex items-center justify-between border-b border-[#D7CFC3] pb-4">
                  <h2 className="font-serif-editorial text-2xl text-[#171717]">
                    Filter Collection
                  </h2>
                  <button
                    type="button"
                    onClick={() => setMobileFiltersOpen(false)}
                    aria-label="Close filters"
                    className="flex h-10 w-10 items-center justify-center text-[#171717]"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>
                {FilterPanelContent}
              </div>

              <button
                type="button"
                onClick={() => setMobileFiltersOpen(false)}
                className="mt-8 w-full bg-[#171717] px-5 py-3 text-xs uppercase tracking-[0.18em] text-[#F7F5F0]"
              >
                Show {filteredProducts.length} Pieces
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
