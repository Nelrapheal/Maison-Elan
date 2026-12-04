'use client';

import React from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatNaira } from '@/lib/currency';
import { Product } from '@/types/product';
import ProductVisual from './ProductVisual';

interface ProductCardProps {
  product: Product;
  labelOverride?: string;
}

export default function ProductCard({ product, labelOverride }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const wishlisted = isWishlisted(product.id);

  const primaryImage = product.images[0];
  const secondaryImage = product.images[1] || product.images[0];
  const defaultColor = product.colors[0] || { name: 'Signature', hex: '#3B2B23' };
  const defaultSize = product.sizes[0] || 'One Size';

  const statusLabel = labelOverride
    ? labelOverride
    : !product.inStock
    ? 'Sold Out'
    : product.isNewArrival
    ? 'New Arrival'
    : product.isBestseller
    ? 'Bestseller'
    : null;

  const handleQuickAdd = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, {
      size: defaultSize,
      color: defaultColor.name,
      colorHex: defaultColor.hex,
      quantity: 1,
    });
  };

  const handleWishlist = (e: React.MouseEvent<HTMLButtonElement>) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id, product.name);
  };

  return (
    <article className="group flex flex-col">
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#EEEAE2] transition-transform duration-500 ease-out group-hover:-translate-y-0.5">
        <Link
          href={`/product/${product.slug}`}
          className="block h-full w-full focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7655]"
          aria-label={`View ${product.name}`}
        >
          <div className="relative h-full w-full">
            <div className="absolute inset-0 transition-opacity duration-500 group-hover:opacity-0">
              <ProductVisual
                image={primaryImage}
                fallbackTitle={product.name}
                hoverZoom
              />
            </div>
            <div className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100">
              <ProductVisual
                image={secondaryImage}
                fallbackTitle={product.name}
                hoverZoom
              />
            </div>
          </div>
        </Link>

        {/* Wishlist Icon Button */}
        <button
          type="button"
          onClick={handleWishlist}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Save ${product.name} to wishlist`
          }
          className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center bg-[#F7F5F0]/90 text-[#171717] transition-colors hover:bg-[#171717] hover:text-[#F7F5F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A7655] sm:right-3 sm:top-3 sm:h-10 sm:w-10"
        >
          <Heart
            className={`h-3.5 w-3.5 sm:h-4 sm:w-4 ${wishlisted ? 'fill-[#9A7655] text-[#9A7655]' : ''}`}
          />
        </button>

        {/* Quick Add Overlay Bar (Desktop Hover) */}
        {product.inStock ? (
          <div className="absolute inset-x-3 bottom-3 z-10 hidden translate-y-2 opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 focus-within:translate-y-0 focus-within:opacity-100 md:block">
            <button
              type="button"
              onClick={handleQuickAdd}
              className="flex w-full items-center justify-center gap-2 bg-[#171717] px-4 py-2.5 text-[11px] font-medium uppercase tracking-[0.16em] text-[#F7F5F0] transition-colors hover:bg-[#9A7655] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F7F5F0]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Quick Add · {defaultSize}
            </button>
          </div>
        ) : (
          <div className="absolute inset-x-2 bottom-2 z-10 sm:inset-x-3 sm:bottom-3">
            <span className="block w-full bg-[#171717]/80 px-2 py-1.5 text-center text-[10px] uppercase tracking-[0.14em] text-[#F7F5F0] sm:px-4 sm:py-2 sm:text-[11px] sm:tracking-[0.16em]">
              Unavailable
            </span>
          </div>
        )}
      </div>

      {/* Product Metadata */}
      <div className="mt-2.5 flex flex-1 flex-col justify-between gap-1 sm:mt-3.5">
        <div>
          <div className="flex flex-wrap items-center justify-between gap-1.5">
            <span className="text-[10px] uppercase tracking-[0.12em] text-[#A99D8D] sm:text-[11px] sm:tracking-[0.15em]">
              {product.category}
              {statusLabel ? ` · ${statusLabel}` : ''}
            </span>
            {product.colors.length > 0 && (
              <div className="flex items-center gap-1" aria-label="Available colours">
                {product.colors.slice(0, 3).map((color) => (
                  <span
                    key={color.name}
                    title={color.name}
                    className="h-2.5 w-2.5 rounded-full border border-[#D7CFC3]"
                    style={{ backgroundColor: color.hex }}
                  />
                ))}
              </div>
            )}
          </div>

          <Link
            href={`/product/${product.slug}`}
            className="font-serif-editorial mt-1 block text-base font-medium leading-snug text-[#171717] transition-colors hover:text-[#9A7655] sm:text-lg"
          >
            {product.name}
          </Link>
        </div>

        <div className="mt-1 space-y-2">
          <p className="tabular-nums text-xs font-medium text-[#171717] sm:text-sm">
            {formatNaira(product.price)}
          </p>
          {product.inStock && (
            <button
              type="button"
              onClick={handleQuickAdd}
              className="flex w-full items-center justify-center gap-1.5 border border-[#D7CFC3] bg-white px-2.5 py-2 text-[10px] font-medium uppercase tracking-[0.14em] text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#171717] hover:text-[#F7F5F0] md:hidden"
            >
              <ShoppingBag className="h-3 w-3" />
              Add · {defaultSize}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
