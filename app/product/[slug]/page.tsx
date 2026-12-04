'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { AnimatePresence, motion } from 'motion/react';
import {
  ArrowLeft,
  Check,
  Heart,
  Layers,
  Minus,
  Plus,
  Ruler,
  ShoppingBag,
  X,
  ZoomIn,
} from 'lucide-react';
import { STORE_CONFIG } from '@/config/store';
import { useStore } from '@/context/StoreContext';
import { formatNaira } from '@/lib/currency';
import ProductCard from '@/components/products/ProductCard';
import ProductVisual from '@/components/products/ProductVisual';

export default function ProductDetailPage() {
  const params = useParams<{ slug: string }>();
  const router = useRouter();
  const { products, addToCart, toggleWishlist, isWishlisted, setIsCartOpen } =
    useStore();

  const product = useMemo(
    () => products.find((p) => p.slug === params?.slug),
    [products, params?.slug]
  );

  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<string>('');
  const [selectedColor, setSelectedColor] = useState<string>('');
  const [quantity, setQuantity] = useState(1);
  const [variantError, setVariantError] = useState<string | null>(null);
  const [addedBanner, setAddedBanner] = useState(false);
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [perspectiveMode, setPerspectiveMode] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  if (!product) {
    return (
      <div className="mx-auto max-w-[1440px] px-5 py-24 text-center sm:px-8 lg:px-12">
        <h1 className="font-serif-editorial text-4xl text-[#171717]">
          Piece Not Found
        </h1>
        <p className="mt-3 text-sm text-[#A99D8D]">
          The requested garment or accessory is no longer in this seasonal edit.
        </p>
        <Link
          href="/shop"
          className="mt-6 inline-flex items-center gap-2 bg-[#171717] px-7 py-3 text-xs uppercase tracking-[0.18em] text-[#F7F5F0]"
        >
          Return to Collection
        </Link>
      </div>
    );
  }

  // If single size or colour exists, resolve seamlessly; if multiple, require explicit click
  const effectiveSize =
    product.sizes.length === 1 ? product.sizes[0] : selectedSize;
  const effectiveColor =
    product.colors.length === 1 ? product.colors[0].name : selectedColor;

  const activeImage = product.images[activeImageIdx] || product.images[0];
  const wishlisted = isWishlisted(product.id);

  const relatedProducts = products
    .filter((p) => p.id !== product.id && p.category === product.category)
    .concat(
      products.filter((p) => p.id !== product.id && p.category !== product.category)
    )
    .slice(0, 4);

  const validateAndResolveVariant = (): {
    size: string;
    color: string;
    colorHex: string;
  } | null => {
    if (!product.inStock) {
      setVariantError('This piece is currently out of stock.');
      return null;
    }
    if (!effectiveColor) {
      setVariantError('Please select a colour before adding to your bag.');
      return null;
    }
    if (!effectiveSize) {
      setVariantError('Please select a size before adding to your bag.');
      return null;
    }
    setVariantError(null);
    const colorObj =
      product.colors.find((c) => c.name === effectiveColor) || product.colors[0];
    return {
      size: effectiveSize,
      color: effectiveColor,
      colorHex: colorObj?.hex || '#3B2B23',
    };
  };

  const handleAddToBag = () => {
    const resolved = validateAndResolveVariant();
    if (!resolved) return;
    addToCart(
      product,
      {
        size: resolved.size,
        color: resolved.color,
        colorHex: resolved.colorHex,
        quantity,
      },
      false
    );
    setAddedBanner(true);
  };

  const handleBuyNow = () => {
    const resolved = validateAndResolveVariant();
    if (!resolved) return;
    addToCart(
      product,
      {
        size: resolved.size,
        color: resolved.color,
        colorHex: resolved.colorHex,
        quantity,
      },
      false
    );
    router.push('/checkout');
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!perspectiveMode) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -ny * 10, ry: nx * 12 });
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-6 sm:px-8 sm:py-8 lg:px-12 lg:py-12">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#A99D8D] sm:mb-8 sm:gap-3"
      >
        <Link
          href="/shop"
          className="inline-flex items-center gap-1.5 text-[#171717] transition-colors hover:text-[#9A7655]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Collection
        </Link>
        <span>/</span>
        <Link
          href={`/shop?category=${encodeURIComponent(product.category)}`}
          className="hover:text-[#171717]"
        >
          {product.category}
        </Link>
        <span>/</span>
        <span className="truncate text-[#171717]">{product.name}</span>
      </nav>

      {/* Main PDP Split */}
      <div className="grid grid-cols-1 gap-7 sm:gap-10 lg:grid-cols-12 lg:gap-14">
        {/* Left: Product Gallery */}
        <div className="lg:col-span-7">
          <div className="flex flex-col-reverse gap-3 sm:flex-row sm:gap-4">
            {/* Thumbnails */}
            <div className="flex gap-2.5 overflow-x-auto sm:w-20 sm:flex-col sm:gap-3 sm:overflow-visible">
              {product.images.map((img, idx) => (
                <button
                  key={`${img.src}-${idx}`}
                  type="button"
                  onClick={() => setActiveImageIdx(idx)}
                  aria-label={`View photograph ${idx + 1} of ${product.name}`}
                  className={`aspect-[3/4] w-16 shrink-0 overflow-hidden border bg-[#EEEAE2] transition-colors sm:w-full ${
                    activeImageIdx === idx
                      ? 'border-[#171717]'
                      : 'border-transparent opacity-70 hover:opacity-100'
                  }`}
                >
                  <ProductVisual image={img} fallbackTitle={product.name} />
                </button>
              ))}
            </div>

            {/* Primary Stage */}
            <div
              onPointerMove={handlePointerMove}
              onPointerLeave={() => setTilt({ rx: 0, ry: 0 })}
              style={{ perspective: '1100px' }}
              className="relative flex-1 overflow-hidden bg-[#EEEAE2]"
            >
              <motion.div
                key={`${activeImageIdx}-${perspectiveMode}`}
                initial={{ opacity: 0.5 }}
                animate={{
                  opacity: 1,
                  rotateX: perspectiveMode ? tilt.rx : 0,
                  rotateY: perspectiveMode ? tilt.ry : 0,
                  scale: perspectiveMode ? 1.03 : 1,
                }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="relative aspect-[3/4] w-full overflow-hidden"
              >
                <ProductVisual
                  image={activeImage}
                  fallbackTitle={product.name}
                />
              </motion.div>

              {/* Gallery Controls */}
              <div className="absolute bottom-3 right-3 flex items-center gap-2 sm:bottom-4 sm:right-4">
                <button
                  type="button"
                  onClick={() => setPerspectiveMode((prev) => !prev)}
                  aria-pressed={perspectiveMode}
                  className={`inline-flex items-center gap-1.5 border px-2.5 py-1.5 text-[10px] uppercase tracking-[0.14em] transition-colors sm:px-3 sm:py-2 sm:tracking-[0.16em] ${
                    perspectiveMode
                      ? 'border-[#171717] bg-[#171717] text-[#F7F5F0]'
                      : 'border-[#D7CFC3] bg-[#F7F5F0]/90 text-[#171717] hover:bg-[#171717] hover:text-[#F7F5F0]'
                  }`}
                >
                  <Layers className="h-3.5 w-3.5" />
                  Depth View
                </button>
                <button
                  type="button"
                  onClick={() => setIsZoomOpen(true)}
                  aria-label="Zoom product photograph"
                  className="inline-flex items-center gap-1.5 border border-[#D7CFC3] bg-[#F7F5F0]/90 px-2.5 py-1.5 text-[10px] uppercase tracking-[0.14em] text-[#171717] transition-colors hover:bg-[#171717] hover:text-[#F7F5F0] sm:px-3 sm:py-2 sm:tracking-[0.16em]"
                >
                  <ZoomIn className="h-3.5 w-3.5" />
                  Zoom
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Contiguous Purchase Module */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-24">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-[11px] uppercase tracking-[0.2em] text-[#9A7655]">
                {product.category}
                {product.isNewArrival ? ' · New Arrival' : ''}
                {product.isBestseller ? ' · Bestseller' : ''}
              </span>

              <span className="tabular-nums text-xs text-[#A99D8D]">
                {product.inStock
                  ? `In Stock · ${product.stockCount} available`
                  : 'Currently Out of Stock'}
              </span>
            </div>

            <h1 className="font-serif-editorial mt-2.5 text-3xl font-normal leading-tight text-[#171717] sm:mt-3 sm:text-5xl">
              {product.name}
            </h1>

            <p className="tabular-nums mt-3 text-xl font-medium text-[#171717] sm:mt-4 sm:text-2xl">
              {formatNaira(product.price)}
            </p>

            <p className="mt-5 text-sm leading-relaxed text-[#171717]/80">
              {product.description}
            </p>
            <p className="mt-2 text-xs italic text-[#9A7655]">
              {product.editorialNote}
            </p>

            {/* Colour Selector */}
            <div className="mt-8 border-t border-[#D7CFC3] pt-6">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.18em] text-[#A99D8D]">
                  Colour
                </span>
                <span className="font-medium text-[#171717]">
                  {effectiveColor || 'Select a colour'}
                </span>
              </div>
              <div className="mt-3 flex flex-wrap gap-3">
                {product.colors.map((color) => {
                  const selected = effectiveColor === color.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => {
                        setSelectedColor(color.name);
                        setVariantError(null);
                      }}
                      aria-pressed={selected}
                      className={`inline-flex items-center gap-2 border px-3.5 py-2 text-xs transition-colors ${
                        selected
                          ? 'border-[#171717] bg-[#EEEAE2] font-medium text-[#171717]'
                          : 'border-[#D7CFC3] bg-white text-[#171717] hover:border-[#171717]'
                      }`}
                    >
                      <span
                        className="h-3 w-3 rounded-full border border-[#D7CFC3]"
                        style={{ backgroundColor: color.hex }}
                      />
                      <span>{color.name}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs">
                <span className="uppercase tracking-[0.18em] text-[#A99D8D]">
                  Size
                </span>
                <button
                  type="button"
                  onClick={() => setIsSizeGuideOpen(true)}
                  className="inline-flex items-center gap-1.5 text-xs text-[#171717] underline underline-offset-4 hover:text-[#9A7655]"
                >
                  <Ruler className="h-3.5 w-3.5" />
                  Size Guide
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const selected = effectiveSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      onClick={() => {
                        setSelectedSize(size);
                        setVariantError(null);
                      }}
                      aria-pressed={selected}
                      className={`min-w-[3rem] border px-4 py-2.5 text-xs uppercase tracking-[0.12em] transition-colors ${
                        selected
                          ? 'border-[#171717] bg-[#171717] text-[#F7F5F0]'
                          : 'border-[#D7CFC3] bg-white text-[#171717] hover:border-[#171717]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Validation Warning */}
            {variantError && (
              <p
                role="alert"
                className="mt-4 border border-[#9A7655] bg-[#EEEAE2] px-4 py-2.5 text-xs font-medium text-[#171717]"
              >
                {variantError}
              </p>
            )}

            {/* Quantity & Primary Actions */}
            <div className="mt-7 space-y-3">
              <div className="flex items-stretch gap-2 sm:gap-3">
                <div className="inline-flex shrink-0 items-center border border-[#D7CFC3] bg-white">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="flex h-12 w-9 items-center justify-center text-[#171717] hover:bg-[#EEEAE2] sm:w-10"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span
                    className="tabular-nums flex w-8 items-center justify-center text-sm font-medium sm:w-10"
                    aria-label="Selected quantity"
                  >
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    aria-label="Increase quantity"
                    className="flex h-12 w-9 items-center justify-center text-[#171717] hover:bg-[#EEEAE2] sm:w-10"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleAddToBag}
                  disabled={!product.inStock}
                  className="flex min-w-0 flex-1 items-center justify-center gap-2 whitespace-nowrap bg-[#171717] px-3 py-3.5 text-[11px] font-medium uppercase tracking-[0.14em] text-[#F7F5F0] transition-colors hover:bg-[#9A7655] disabled:cursor-not-allowed disabled:bg-[#A99D8D] sm:px-6 sm:text-xs sm:tracking-[0.2em]"
                >
                  <ShoppingBag className="h-4 w-4 shrink-0" />
                  {product.inStock ? 'Add to Bag' : 'Out of Stock'}
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id, product.name)}
                  aria-label={
                    wishlisted ? 'Remove from wishlist' : 'Save to wishlist'
                  }
                  className="flex w-11 shrink-0 items-center justify-center border border-[#D7CFC3] bg-white text-[#171717] transition-colors hover:border-[#171717] sm:w-12"
                >
                  <Heart
                    className={`h-4 w-4 ${
                      wishlisted ? 'fill-[#9A7655] text-[#9A7655]' : ''
                    }`}
                  />
                </button>
              </div>

              {product.inStock && (
                <button
                  type="button"
                  onClick={handleBuyNow}
                  className="w-full border border-[#171717] bg-transparent px-6 py-3.5 text-xs font-medium uppercase tracking-[0.2em] text-[#171717] transition-colors hover:bg-[#EEEAE2]"
                >
                  Buy Now
                </button>
              )}
            </div>

            {/* Cart Confirmation Banner */}
            {addedBanner && (
              <div
                role="status"
                className="mt-4 flex items-center justify-between gap-3 border border-[#D7CFC3] bg-[#EEEAE2] px-4 py-3 text-xs text-[#171717]"
              >
                <span className="flex items-center gap-2">
                  <Check className="h-4 w-4 text-[#9A7655]" />
                  Added {product.name} ({effectiveSize} · {effectiveColor}) to
                  your bag.
                </span>
                <button
                  type="button"
                  onClick={() => setIsCartOpen(true)}
                  className="whitespace-nowrap font-medium uppercase tracking-[0.14em] text-[#9A7655] underline underline-offset-4"
                >
                  View Bag
                </button>
              </div>
            )}

            {/* Composition, Delivery & Returns */}
            <div className="mt-8 divide-y divide-[#D7CFC3] border-y border-[#D7CFC3] text-xs">
              <div className="py-4">
                <h2 className="font-medium uppercase tracking-[0.18em] text-[#171717]">
                  Composition &amp; Craft
                </h2>
                <p className="mt-1.5 leading-relaxed text-[#A99D8D]">
                  {product.materials}
                </p>
              </div>
              <div className="py-4">
                <h2 className="font-medium uppercase tracking-[0.18em] text-[#171717]">
                  Delivery
                </h2>
                <p className="mt-1.5 leading-relaxed text-[#A99D8D]">
                  {STORE_CONFIG.delivery.estimatedWindow}. Complimentary on
                  orders above {formatNaira(STORE_CONFIG.delivery.freeThreshold)}.
                </p>
              </div>
              <div className="py-4">
                <h2 className="font-medium uppercase tracking-[0.18em] text-[#171717]">
                  Returns &amp; Exchanges
                </h2>
                <p className="mt-1.5 leading-relaxed text-[#A99D8D]">
                  Complimentary 14-day exchanges within Lagos for unworn pieces
                  with original atelier tags attached.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Products */}
      <section className="mt-16 border-t border-[#D7CFC3] pt-12 sm:mt-24 sm:pt-16">
        <p className="text-[11px] uppercase tracking-[0.22em] text-[#9A7655]">
          Curated Pairings
        </p>
        <h2 className="font-serif-editorial mt-2 text-3xl font-normal text-[#171717] sm:text-4xl">
          YOU MAY ALSO LIKE.
        </h2>
        <div className="mt-6 grid grid-cols-2 gap-3.5 sm:mt-8 sm:gap-6 lg:grid-cols-4 lg:gap-7">
          {relatedProducts.map((rel) => (
            <ProductCard key={rel.id} product={rel} />
          ))}
        </div>
      </section>

      {/* Zoom Modal */}
      <AnimatePresence>
        {isZoomOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/85 p-4"
            role="dialog"
            aria-modal="true"
            aria-label={`Zoomed view of ${product.name}`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              className="relative max-h-[90vh] max-w-3xl overflow-hidden bg-[#EEEAE2]"
            >
              <button
                type="button"
                onClick={() => setIsZoomOpen(false)}
                aria-label="Close zoom view"
                className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center bg-[#F7F5F0] text-[#171717] hover:bg-[#171717] hover:text-[#F7F5F0] sm:right-4 sm:top-4"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="h-[72vh] w-[90vw] max-w-2xl sm:h-[80vh] sm:w-[85vw]">
                <ProductVisual
                  image={activeImage}
                  fallbackTitle={product.name}
                />
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Size Guide Modal */}
      <AnimatePresence>
        {isSizeGuideOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/60 p-4"
            role="dialog"
            aria-modal="true"
            aria-label="Maison Élan Size Guide"
          >
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 12 }}
              className="w-full max-w-xl border border-[#D7CFC3] bg-[#F7F5F0] p-6 sm:p-8"
            >
              <div className="flex items-center justify-between border-b border-[#D7CFC3] pb-4">
                <h2 className="font-serif-editorial text-2xl text-[#171717]">
                  Atelier Size Guide
                </h2>
                <button
                  type="button"
                  onClick={() => setIsSizeGuideOpen(false)}
                  aria-label="Close size guide"
                  className="flex h-9 w-9 items-center justify-center text-[#171717]"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
              <div className="mt-5 overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-[#D7CFC3] uppercase tracking-[0.16em] text-[#A99D8D]">
                      <th className="py-2.5 pr-4">Size</th>
                      <th className="py-2.5 pr-4">UK / NG</th>
                      <th className="py-2.5 pr-4">Bust (cm)</th>
                      <th className="py-2.5 pr-4">Waist (cm)</th>
                      <th className="py-2.5">Hip (cm)</th>
                    </tr>
                  </thead>
                  <tbody className="tabular-nums divide-y divide-[#D7CFC3]/60 text-[#171717]">
                    <tr>
                      <td className="py-2.5 pr-4 font-medium">XS</td>
                      <td className="py-2.5 pr-4">6</td>
                      <td className="py-2.5 pr-4">80–83</td>
                      <td className="py-2.5 pr-4">62–65</td>
                      <td className="py-2.5">88–91</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-4 font-medium">S</td>
                      <td className="py-2.5 pr-4">8</td>
                      <td className="py-2.5 pr-4">84–88</td>
                      <td className="py-2.5 pr-4">66–70</td>
                      <td className="py-2.5">92–96</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-4 font-medium">M</td>
                      <td className="py-2.5 pr-4">10–12</td>
                      <td className="py-2.5 pr-4">89–94</td>
                      <td className="py-2.5 pr-4">71–76</td>
                      <td className="py-2.5">97–102</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-4 font-medium">L</td>
                      <td className="py-2.5 pr-4">14</td>
                      <td className="py-2.5 pr-4">95–101</td>
                      <td className="py-2.5 pr-4">77–83</td>
                      <td className="py-2.5">103–109</td>
                    </tr>
                    <tr>
                      <td className="py-2.5 pr-4 font-medium">XL</td>
                      <td className="py-2.5 pr-4">16</td>
                      <td className="py-2.5 pr-4">102–108</td>
                      <td className="py-2.5 pr-4">84–90</td>
                      <td className="py-2.5">110–116</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <p className="mt-4 text-xs leading-relaxed text-[#A99D8D]">
                Footwear sizing follows standard EU 37–42. If you sit between
                sizes, our Lagos atelier recommends sizing up for structured
                tailored pieces.
              </p>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
