'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  ShoppingBag,
} from 'lucide-react';
import { STORE_CONFIG } from '@/config/store';
import { useStore } from '@/context/StoreContext';
import { getCartItemKey } from '@/lib/cart';
import { formatNaira } from '@/lib/currency';
import {
  CheckoutFieldErrors,
  validateCheckoutForm,
} from '@/lib/validation';
import {
  buildWhatsAppUrl,
  formatWhatsAppOrderMessage,
  generateOrderReference,
} from '@/lib/whatsapp';
import { CheckoutFormInput, OrderRecord } from '@/types/order';

const NIGERIAN_STATES = [
  'Lagos',
  'FCT Abuja',
  'Rivers',
  'Ogun',
  'Oyo',
  'Enugu',
  'Delta',
  'Edo',
  'Kano',
  'Kaduna',
  'Anambra',
  'Akwa Ibom',
  'Other',
];

export default function CheckoutPage() {
  const {
    cart,
    cartTotals,
    orders,
    isHydrated,
    addOrder,
    clearCart,
    showToast,
  } = useStore();

  const [form, setForm] = useState<CheckoutFormInput>({
    fullName: '',
    email: '',
    phone: '',
    state: 'Lagos',
    city: '',
    address: '',
    instructions: '',
  });
  const [errors, setErrors] = useState<CheckoutFieldErrors>({});
  const [completedOrder, setCompletedOrder] = useState<{
    order: OrderRecord;
    whatsappUrl: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  const handleFieldChange = (
    field: keyof CheckoutFormInput,
    value: string
  ) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handlePlaceWhatsAppOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0) return;

    const validation = validateCheckoutForm(form);
    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    const reference = generateOrderReference(orders.length + 1043);
    const whatsappMessage = formatWhatsAppOrderMessage({
      reference,
      customer: form,
      items: cart,
      subtotal: cartTotals.subtotal,
      deliveryFee: cartTotals.deliveryFee,
      total: cartTotals.total,
    });
    const whatsappUrl = buildWhatsAppUrl(
      whatsappMessage,
      STORE_CONFIG.contact.whatsappNumber
    );

    const newOrder: OrderRecord = {
      id: `ord-${Date.now()}`,
      reference,
      createdAt: new Date().toISOString(),
      customer: { ...form },
      items: [...cart],
      subtotal: cartTotals.subtotal,
      deliveryFee: cartTotals.deliveryFee,
      total: cartTotals.total,
      paymentMethod: 'whatsapp',
      paymentStatus: 'unpaid_whatsapp_pending',
      status: 'Pending WhatsApp Confirmation',
      whatsappMessage,
    };

    addOrder(newOrder);
    clearCart();
    setCompletedOrder({ order: newOrder, whatsappUrl });
  };

  const handleCopyMessage = async () => {
    if (!completedOrder) return;
    try {
      await navigator.clipboard.writeText(completedOrder.order.whatsappMessage);
      setCopied(true);
      showToast('WhatsApp order message copied.');
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      showToast('Copy failed — you can select the message text below.');
    }
  };

  if (completedOrder) {
    const { order, whatsappUrl } = completedOrder;
    return (
      <div className="mx-auto max-w-3xl px-5 py-16 sm:px-8 lg:py-20">
        <div className="border border-[#D7CFC3] bg-white p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#D7CFC3] pb-5">
            <div>
              <p className="text-[11px] uppercase tracking-[0.22em] text-[#9A7655]">
                Order Reference · {order.reference}
              </p>
              <h1 className="font-serif-editorial mt-2 text-3xl text-[#171717] sm:text-4xl">
                Ready for WhatsApp Confirmation.
              </h1>
            </div>
            {STORE_CONFIG.features.isDemoMode && (
              <span className="border border-[#9A7655] px-3 py-1 text-[10px] font-medium uppercase tracking-[0.18em] text-[#9A7655]">
                DEMO MODE
              </span>
            )}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-[#171717]/80">
            Your order summary has been prepared and saved locally as{' '}
            <strong className="font-medium text-[#171717]">
              Pending WhatsApp Confirmation (Unpaid)
            </strong>
            . Opening WhatsApp sends these details to the storefront number so a
            stylist can confirm availability and payment.
          </p>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2.5 bg-[#171717] px-7 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#F7F5F0] transition-colors hover:bg-[#9A7655] sm:w-auto"
            >
              <MessageCircle className="h-4 w-4" />
              Open WhatsApp to Send Order
              <ExternalLink className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={handleCopyMessage}
              className="inline-flex w-full items-center justify-center gap-2 border border-[#D7CFC3] px-5 py-4 text-xs uppercase tracking-[0.16em] text-[#171717] transition-colors hover:border-[#171717] sm:w-auto"
            >
              {copied ? (
                <>
                  <Check className="h-4 w-4 text-[#9A7655]" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-4 w-4" />
                  Copy Message
                </>
              )}
            </button>
          </div>

          {STORE_CONFIG.features.isDemoMode && (
            <p className="mt-3 text-xs text-[#A99D8D]">
              Configured Demo WhatsApp Number: +{STORE_CONFIG.contact.whatsappNumber}{' '}
              (placeholder number for demonstration — replace in config/store.ts).
            </p>
          )}

          {/* Formatted WhatsApp Message Preview */}
          <div className="mt-8 border border-[#D7CFC3] bg-[#F7F5F0] p-5">
            <p className="text-[11px] font-medium uppercase tracking-[0.18em] text-[#A99D8D]">
              Vendor WhatsApp Message Preview
            </p>
            <pre
              data-testid="whatsapp-message-preview"
              className="mt-3 whitespace-pre-wrap font-sans text-xs leading-relaxed text-[#171717]"
            >
              {order.whatsappMessage}
            </pre>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[#D7CFC3] pt-6 text-xs">
            <Link
              href="/shop"
              className="uppercase tracking-[0.18em] text-[#171717] underline underline-offset-4 hover:text-[#9A7655]"
            >
              Continue Shopping
            </Link>
            <Link
              href="/admin"
              className="uppercase tracking-[0.18em] text-[#9A7655] hover:text-[#171717]"
            >
              View Order in Admin Demo →
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-16">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[#D7CFC3] pb-5 sm:mb-8 sm:pb-6">
        <div>
          <Link
            href="/cart"
            className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.16em] text-[#A99D8D] hover:text-[#171717]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Return to Bag
          </Link>
          <h1 className="font-serif-editorial mt-2 text-3xl font-normal text-[#171717] sm:text-5xl">
            CHECKOUT.
          </h1>
        </div>

        {STORE_CONFIG.features.isDemoMode && (
          <div className="border border-[#9A7655] bg-[#EEEAE2] px-3.5 py-2 text-xs text-[#171717] sm:px-4">
            <span className="font-medium uppercase tracking-[0.16em] text-[#9A7655]">
              DEMO MODE
            </span>{' '}
            · Placeholder WhatsApp ({STORE_CONFIG.contact.whatsappDisplay})
          </div>
        )}
      </div>

      {!isHydrated ? (
        <div className="py-16 text-sm text-[#A99D8D]">Preparing checkout...</div>
      ) : cart.length === 0 ? (
        <div className="flex flex-col items-center justify-center border border-[#D7CFC3] bg-[#EEEAE2]/40 px-6 py-20 text-center">
          <ShoppingBag className="h-9 w-9 text-[#A99D8D]" />
          <h2 className="mt-4 font-serif-editorial text-3xl text-[#171717]">
            Your bag is currently empty
          </h2>
          <p className="mt-2 max-w-md text-sm text-[#A99D8D]">
            Select at least one piece from our collection before completing
            checkout.
          </p>
          <Link
            href="/shop"
            className="mt-6 bg-[#171717] px-7 py-3.5 text-xs uppercase tracking-[0.18em] text-[#F7F5F0] hover:bg-[#9A7655]"
          >
            Explore Collection
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Mobile Compact Order Summary */}
          <details className="border border-[#D7CFC3] bg-[#EEEAE2]/55 p-4 lg:hidden">
            <summary className="flex cursor-pointer list-none items-center justify-between text-xs uppercase tracking-[0.16em] text-[#171717]">
              <span>Order Summary ({cart.reduce((s, i) => s + i.quantity, 0)} items)</span>
              <span className="tabular-nums text-base font-medium">
                {formatNaira(cartTotals.total)}
              </span>
            </summary>
            <ul className="mt-4 space-y-3 border-t border-[#D7CFC3] pt-4 text-xs">
              {cart.map((item) => (
                <li
                  key={getCartItemKey(item)}
                  className="flex items-center justify-between gap-3"
                >
                  <span className="text-[#171717]">
                    {item.quantity}× {item.name} ({item.size})
                  </span>
                  <span className="tabular-nums shrink-0 font-medium text-[#171717]">
                    {formatNaira(item.price * item.quantity)}
                  </span>
                </li>
              ))}
              <li className="flex items-center justify-between border-t border-[#D7CFC3] pt-3 text-[#A99D8D]">
                <span>Delivery</span>
                <span className="tabular-nums">
                  {cartTotals.deliveryFee === 0
                    ? 'Complimentary'
                    : formatNaira(cartTotals.deliveryFee)}
                </span>
              </li>
            </ul>
          </details>

          {/* Left: Checkout Form */}
          <form
            onSubmit={handlePlaceWhatsAppOrder}
            noValidate
            className="space-y-8 sm:space-y-10 lg:col-span-7"
          >
            {/* Customer Details */}
            <section>
              <h2 className="font-serif-editorial border-b border-[#D7CFC3] pb-3 text-2xl text-[#171717]">
                1. Customer Details
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-fullName"
                    className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#A99D8D]"
                  >
                    Full Name *
                  </label>
                  <input
                    id="checkout-fullName"
                    type="text"
                    required
                    value={form.fullName}
                    onChange={(e) =>
                      handleFieldChange('fullName', e.target.value)
                    }
                    placeholder="e.g. Adaeze Nwosu"
                    className="mt-2 w-full border border-[#D7CFC3] bg-white px-4 py-3 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-[#9A7655]">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-email"
                    className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#A99D8D]"
                  >
                    Email Address *
                  </label>
                  <input
                    id="checkout-email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder="name@example.com"
                    className="mt-2 w-full border border-[#D7CFC3] bg-white px-4 py-3 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-[#9A7655]">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-phone"
                    className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#A99D8D]"
                  >
                    Phone / WhatsApp Number *
                  </label>
                  <input
                    id="checkout-phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    placeholder="0801 234 5678"
                    className="mt-2 w-full border border-[#D7CFC3] bg-white px-4 py-3 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-[#9A7655]">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Delivery Details */}
            <section>
              <h2 className="font-serif-editorial border-b border-[#D7CFC3] pb-3 text-2xl text-[#171717]">
                2. Delivery Details
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="checkout-state"
                    className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#A99D8D]"
                  >
                    State *
                  </label>
                  <select
                    id="checkout-state"
                    value={form.state}
                    onChange={(e) => handleFieldChange('state', e.target.value)}
                    className="mt-2 w-full border border-[#D7CFC3] bg-white px-4 py-3 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
                  >
                    {NIGERIAN_STATES.map((st) => (
                      <option key={st} value={st}>
                        {st}
                      </option>
                    ))}
                  </select>
                  {errors.state && (
                    <p className="mt-1.5 text-xs text-[#9A7655]">
                      {errors.state}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="checkout-city"
                    className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#A99D8D]"
                  >
                    City / Area *
                  </label>
                  <input
                    id="checkout-city"
                    type="text"
                    required
                    value={form.city}
                    onChange={(e) => handleFieldChange('city', e.target.value)}
                    placeholder="e.g. Victoria Island, Lekki, Ikoyi"
                    className="mt-2 w-full border border-[#D7CFC3] bg-white px-4 py-3 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
                  />
                  {errors.city && (
                    <p className="mt-1.5 text-xs text-[#9A7655]">
                      {errors.city}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-address"
                    className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#A99D8D]"
                  >
                    Full Delivery Address *
                  </label>
                  <input
                    id="checkout-address"
                    type="text"
                    required
                    value={form.address}
                    onChange={(e) =>
                      handleFieldChange('address', e.target.value)
                    }
                    placeholder="Street number, estate or landmark"
                    className="mt-2 w-full border border-[#D7CFC3] bg-white px-4 py-3 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
                  />
                  {errors.address && (
                    <p className="mt-1.5 text-xs text-[#9A7655]">
                      {errors.address}
                    </p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="checkout-instructions"
                    className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#A99D8D]"
                  >
                    Delivery Instructions (Optional)
                  </label>
                  <textarea
                    id="checkout-instructions"
                    rows={3}
                    value={form.instructions || ''}
                    onChange={(e) =>
                      handleFieldChange('instructions', e.target.value)
                    }
                    placeholder="Preferred delivery window or gate instructions..."
                    className="mt-2 w-full border border-[#D7CFC3] bg-white px-4 py-3 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
                  />
                </div>
              </div>
            </section>

            {/* Order Method */}
            <section>
              <h2 className="font-serif-editorial border-b border-[#D7CFC3] pb-3 text-2xl text-[#171717]">
                3. Order Confirmation Method
              </h2>
              <div className="mt-5 space-y-3">
                <div className="border border-[#171717] bg-[#EEEAE2]/60 p-5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#171717]">
                      WhatsApp Order Confirmation (Primary)
                    </span>
                    {STORE_CONFIG.features.isDemoMode && (
                      <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#9A7655]">
                        DEMO MODE
                      </span>
                    )}
                  </div>
                  <p className="mt-2 text-xs leading-relaxed text-[#A99D8D]">
                    Generates a unique order reference and prepares your formatted
                    bag summary for direct confirmation with our Lagos boutique
                    on WhatsApp. Orders remain unpaid until confirmed directly.
                  </p>
                </div>

                {STORE_CONFIG.features.onlinePaymentEnabled && (
                  <div className="border border-[#D7CFC3] bg-white p-5">
                    <span className="text-xs font-medium uppercase tracking-[0.16em] text-[#171717]">
                      Online Card / Transfer Payment
                    </span>
                  </div>
                )}
              </div>

              <button
                type="submit"
                className="mt-7 flex w-full items-center justify-center gap-2.5 bg-[#171717] px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#F7F5F0] transition-colors hover:bg-[#9A7655]"
              >
                <MessageCircle className="h-4 w-4" />
                Place Order on WhatsApp
              </button>
            </section>
          </form>

          {/* Right: Order Summary */}
          <aside className="lg:col-span-5">
            <div className="border border-[#D7CFC3] bg-[#EEEAE2]/55 p-6 sm:p-8 lg:sticky lg:top-24">
              <h2 className="font-serif-editorial text-2xl text-[#171717]">
                Order Summary
              </h2>

              <ul className="mt-6 divide-y divide-[#D7CFC3]">
                {cart.map((item) => (
                  <li
                    key={getCartItemKey(item)}
                    className="flex items-center gap-4 py-4 first:pt-0"
                  >
                    <div className="h-20 w-16 shrink-0 overflow-hidden bg-[#EEEAE2]">
                      <img
                        src={item.image}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        style={{
                          objectPosition: item.imagePosition || '50% 35%',
                        }}
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-serif-editorial text-lg leading-tight text-[#171717]">
                        {item.name}
                      </p>
                      <p className="mt-1 text-xs text-[#A99D8D]">
                        {item.color} · Size {item.size} · Qty {item.quantity}
                      </p>
                    </div>
                    <span className="tabular-nums text-sm font-medium text-[#171717]">
                      {formatNaira(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 space-y-2.5 border-t border-[#D7CFC3] pt-5 text-sm">
                <div className="flex items-center justify-between">
                  <span className="text-[#A99D8D]">Subtotal</span>
                  <span className="tabular-nums">
                    {formatNaira(cartTotals.subtotal)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-[#A99D8D]">Delivery Fee</span>
                  <span className="tabular-nums">
                    {cartTotals.deliveryFee === 0
                      ? 'Complimentary'
                      : formatNaira(cartTotals.deliveryFee)}
                  </span>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[#D7CFC3] pt-5 text-base font-medium text-[#171717]">
                <span>Total</span>
                <span className="tabular-nums text-2xl">
                  {formatNaira(cartTotals.total)}
                </span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
