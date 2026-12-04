'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { STORE_CONFIG } from '@/config/store';
import { useStore } from '@/context/StoreContext';
import { getCartItemKey } from '@/lib/cart';
import { formatNaira } from '@/lib/currency';

export default function CartPage() {
  const {
    cart,
    cartCount,
    cartTotals,
    isHydrated,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-16">
      <header className="border-b border-[#D7CFC3] pb-6 sm:pb-8">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7655]">
          Your Selection
        </p>
        <div className="mt-2 flex flex-wrap items-baseline justify-between gap-4">
          <h1 className="font-serif-editorial text-3xl font-normal text-[#171717] sm:text-5xl">
            SHOPPING BAG.
          </h1>
          <span className="tabular-nums text-xs uppercase tracking-[0.18em] text-[#A99D8D]">
            {cartCount} {cartCount === 1 ? 'Item' : 'Items'}
          </span>
        </div>
      </header>

      {!isHydrated ? (
        <div className="py-16 text-sm text-[#A99D8D]">Loading your bag...</div>
      ) : cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-20 text-center sm:py-24">
          <ShoppingBag className="h-10 w-10 text-[#A99D8D]" />
          <h2 className="mt-5 font-serif-editorial text-3xl text-[#171717]">
            Your shopping bag is empty
          </h2>
          <p className="mt-2 max-w-md text-sm leading-relaxed text-[#A99D8D]">
            Discover thoughtfully crafted clothing, leather bags, and footwear
            from the MAISON ÉLAN collection.
          </p>
          <Link
            href="/shop"
            className="mt-8 inline-flex items-center gap-2 bg-[#171717] px-8 py-3.5 text-xs uppercase tracking-[0.18em] text-[#F7F5F0] transition-colors hover:bg-[#9A7655]"
          >
            Continue Shopping
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-10 sm:mt-10 lg:grid-cols-12 lg:gap-12">
          {/* Bag Line Items */}
          <div className="lg:col-span-8">
            <ul className="divide-y divide-[#D7CFC3] border-b border-[#D7CFC3]">
              {cart.map((item) => {
                const key = getCartItemKey(item);
                return (
                  <li
                    key={key}
                    className="flex gap-4 py-5 sm:items-center sm:gap-5 sm:py-6"
                  >
                    <Link
                      href={`/product/${item.slug}`}
                      className="aspect-[3/4] w-22 shrink-0 overflow-hidden bg-[#EEEAE2] sm:w-28"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        style={{
                          objectPosition: item.imagePosition || '50% 35%',
                        }}
                        className="h-full w-full object-cover"
                      />
                    </Link>

                    <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center sm:gap-4">
                      <div>
                        <span className="text-[10px] uppercase tracking-[0.18em] text-[#A99D8D]">
                          {item.category}
                        </span>
                        <Link
                          href={`/product/${item.slug}`}
                          className="font-serif-editorial mt-1 block text-xl leading-snug text-[#171717] hover:text-[#9A7655] sm:text-2xl"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-1 text-xs text-[#A99D8D]">
                          Colour: {item.color} · Size: {item.size}
                        </p>
                        <p className="tabular-nums mt-1.5 text-xs text-[#171717]">
                          Unit Price: {formatNaira(item.price)}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end sm:gap-6">
                        <div className="inline-flex items-center border border-[#D7CFC3] bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(key, item.quantity - 1)
                            }
                            aria-label={`Decrease quantity of ${item.name}`}
                            className="flex h-9 w-9 items-center justify-center text-[#171717] hover:bg-[#EEEAE2] sm:h-10 sm:w-10"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="tabular-nums flex w-8 items-center justify-center text-sm font-medium sm:w-10">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(key, item.quantity + 1)
                            }
                            aria-label={`Increase quantity of ${item.name}`}
                            className="flex h-9 w-9 items-center justify-center text-[#171717] hover:bg-[#EEEAE2] sm:h-10 sm:w-10"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <div className="text-right">
                          <p className="tabular-nums text-sm font-medium text-[#171717] sm:text-base">
                            {formatNaira(item.price * item.quantity)}
                          </p>
                          <button
                            type="button"
                            onClick={() => removeFromCart(key)}
                            className="mt-1 inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-[#A99D8D] hover:text-[#171717]"
                          >
                            <Trash2 className="h-3 w-3" />
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6">
              <Link
                href="/shop"
                className="text-xs uppercase tracking-[0.18em] text-[#171717] underline underline-offset-4 hover:text-[#9A7655]"
              >
                ← Continue Shopping
              </Link>
            </div>
          </div>

          {/* Summary Panel */}
          <aside className="lg:col-span-4">
            <div className="border border-[#D7CFC3] bg-[#EEEAE2]/55 p-6 sm:p-8">
              <h2 className="font-serif-editorial text-2xl text-[#171717]">
                Order Summary
              </h2>

              <div className="mt-6 space-y-3 border-b border-[#D7CFC3] pb-5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[#A99D8D]">Subtotal</span>
                  <span className="tabular-nums font-medium">
                    {formatNaira(cartTotals.subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#A99D8D]">Delivery Estimate</span>
                  <span className="tabular-nums">
                    {cartTotals.deliveryFee === 0
                      ? 'Complimentary'
                      : formatNaira(cartTotals.deliveryFee)}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between text-base font-medium text-[#171717]">
                <span>Estimated Total</span>
                <span className="tabular-nums text-xl">
                  {formatNaira(cartTotals.total)}
                </span>
              </div>

              {!cartTotals.qualifiesForFreeDelivery && (
                <p className="mt-3 text-xs text-[#9A7655]">
                  Add {formatNaira(cartTotals.amountToFreeDelivery)} more to
                  unlock complimentary delivery (orders over{' '}
                  {formatNaira(STORE_CONFIG.delivery.freeThreshold)}).
                </p>
              )}

              <Link
                href="/checkout"
                className="mt-7 flex w-full items-center justify-center gap-2 bg-[#171717] px-6 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#F7F5F0] transition-colors hover:bg-[#9A7655]"
              >
                Proceed to Checkout
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
