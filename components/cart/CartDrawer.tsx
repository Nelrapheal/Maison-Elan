'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import { AnimatePresence, motion } from 'motion/react';
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight } from 'lucide-react';
import { STORE_CONFIG } from '@/config/store';
import { useStore } from '@/context/StoreContext';
import { getCartItemKey } from '@/lib/cart';
import { formatNaira } from '@/lib/currency';

export default function CartDrawer() {
  const {
    cart,
    cartCount,
    cartTotals,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  useEffect(() => {
    if (!isCartOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsCartOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [isCartOpen, setIsCartOpen]);

  const progressPct = Math.min(
    100,
    Math.round((cartTotals.subtotal / STORE_CONFIG.delivery.freeThreshold) * 100)
  );

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Bag"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-[#171717]/45"
          />

          {/* Sliding Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#F7F5F0] text-[#171717] shadow-2xl"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#D7CFC3] px-4 py-4 sm:px-6 sm:py-5">
              <div className="flex items-center gap-3">
                <ShoppingBag className="h-4 w-4 text-[#9A7655]" />
                <h2 className="font-serif-editorial text-2xl font-medium tracking-tight">
                  Shopping Bag
                </h2>
                <span className="tabular-nums text-xs uppercase tracking-[0.14em] text-[#A99D8D]">
                  ({cartCount})
                </span>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close shopping bag"
                className="flex h-10 w-10 items-center justify-center text-[#171717] transition-colors hover:text-[#9A7655]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Complimentary delivery progress */}
            <div className="border-b border-[#D7CFC3] bg-[#EEEAE2]/60 px-4 py-3.5 sm:px-6">
              <p className="text-xs text-[#171717]">
                {cartTotals.qualifiesForFreeDelivery ? (
                  <span>
                    You qualify for{' '}
                    <strong className="font-medium text-[#9A7655]">
                      complimentary Lagos &amp; nationwide delivery
                    </strong>
                    .
                  </span>
                ) : (
                  <span>
                    Add{' '}
                    <strong className="tabular-nums font-medium">
                      {formatNaira(cartTotals.amountToFreeDelivery)}
                    </strong>{' '}
                    more for complimentary delivery.
                  </span>
                )}
              </p>
              <div className="mt-2 h-1 w-full overflow-hidden bg-[#D7CFC3]">
                <div
                  className="h-full bg-[#9A7655] transition-all duration-500"
                  style={{ width: `${progressPct}%` }}
                />
              </div>
            </div>

            {/* Items */}
            <div className="flex-1 overflow-y-auto px-4 py-5 sm:px-6 sm:py-6">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <ShoppingBag className="h-8 w-8 text-[#A99D8D]" />
                  <h3 className="mt-4 font-serif-editorial text-2xl text-[#171717]">
                    Your bag is empty
                  </h3>
                  <p className="mt-2 max-w-xs text-sm leading-relaxed text-[#A99D8D]">
                    Explore our curated clothing, leather handbags, footwear, and
                    sculptural accessories.
                  </p>
                  <Link
                    href="/shop"
                    onClick={() => setIsCartOpen(false)}
                    className="mt-6 inline-flex items-center gap-2 bg-[#171717] px-6 py-3 text-xs uppercase tracking-[0.18em] text-[#F7F5F0] transition-colors hover:bg-[#9A7655]"
                  >
                    Explore Collection
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[#D7CFC3]">
                  {cart.map((item) => {
                    const key = getCartItemKey(item);
                    return (
                      <li key={key} className="flex gap-3.5 py-4 first:pt-0 sm:gap-4 sm:py-5">
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="h-26 w-20 shrink-0 overflow-hidden bg-[#EEEAE2] sm:h-28 sm:w-22"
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
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-2">
                              <Link
                                href={`/product/${item.slug}`}
                                onClick={() => setIsCartOpen(false)}
                                className="font-serif-editorial text-lg leading-snug text-[#171717] hover:text-[#9A7655]"
                              >
                                {item.name}
                              </Link>
                              <button
                                type="button"
                                onClick={() => removeFromCart(key)}
                                aria-label={`Remove ${item.name} from bag`}
                                className="p-1 text-[#A99D8D] transition-colors hover:text-[#171717]"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>
                            <p className="mt-1 text-xs text-[#A99D8D]">
                              {item.color} · Size {item.size}
                            </p>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center border border-[#D7CFC3]">
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQuantity(key, item.quantity - 1)
                                }
                                aria-label={`Decrease quantity of ${item.name}`}
                                className="flex h-8 w-8 items-center justify-center text-[#171717] transition-colors hover:bg-[#EEEAE2]"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span
                                className="tabular-nums flex h-8 min-w-[2rem] items-center justify-center px-1 text-xs font-medium"
                                aria-label="Quantity"
                              >
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQuantity(key, item.quantity + 1)
                                }
                                aria-label={`Increase quantity of ${item.name}`}
                                className="flex h-8 w-8 items-center justify-center text-[#171717] transition-colors hover:bg-[#EEEAE2]"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>

                            <span className="tabular-nums text-sm font-medium text-[#171717]">
                              {formatNaira(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {/* Footer Actions */}
            {cart.length > 0 && (
              <div className="border-t border-[#D7CFC3] bg-[#F7F5F0] px-4 py-4 sm:px-6 sm:py-5">
                <div className="space-y-2 text-sm">
                  <div className="flex items-center justify-between text-[#171717]">
                    <span className="text-[#A99D8D]">Subtotal</span>
                    <span className="tabular-nums font-medium">
                      {formatNaira(cartTotals.subtotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[#171717]">
                    <span className="text-[#A99D8D]">Delivery Estimate</span>
                    <span className="tabular-nums">
                      {cartTotals.deliveryFee === 0
                        ? 'Complimentary'
                        : formatNaira(cartTotals.deliveryFee)}
                    </span>
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <Link
                    href="/cart"
                    onClick={() => setIsCartOpen(false)}
                    className="flex items-center justify-center border border-[#171717] px-4 py-3 text-xs uppercase tracking-[0.16em] text-[#171717] transition-colors hover:bg-[#EEEAE2]"
                  >
                    View Bag
                  </Link>
                  <Link
                    href="/checkout"
                    onClick={() => setIsCartOpen(false)}
                    className="flex items-center justify-center gap-2 bg-[#171717] px-4 py-3 text-xs uppercase tracking-[0.16em] text-[#F7F5F0] transition-colors hover:bg-[#9A7655]"
                  >
                    Checkout
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
}
