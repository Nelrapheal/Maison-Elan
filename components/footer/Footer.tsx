'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { X } from 'lucide-react';
import { STORE_CONFIG } from '@/config/store';

type PolicyKey = 'privacy' | 'terms' | 'shipping' | 'returns' | null;

const POLICY_CONTENT: Record<
  Exclude<PolicyKey, null>,
  { title: string; body: string[] }
> = {
  privacy: {
    title: 'Privacy Policy',
    body: [
      'MAISON ÉLAN collects only the contact and delivery details required to coordinate bespoke order confirmations and dispatch across Nigeria and international destinations.',
      'In this demonstration storefront, cart items, wishlist selections, and demo orders are stored locally in your browser via localStorage and are never transmitted to third-party marketing brokers.',
    ],
  },
  terms: {
    title: 'Terms & Conditions',
    body: [
      'All garments, leather goods, footwear, and accessories shown on this demonstration storefront represent fictional showcase pieces priced in Nigerian Naira (₦).',
      'Orders submitted through the WhatsApp checkout flow generate an order reference for vendor confirmation. Payment is only finalised after direct confirmation with our Lagos concierge.',
    ],
  },
  shipping: {
    title: 'Shipping Information',
    body: [
      'Complimentary delivery applies automatically to all orders of ₦150,000 and above.',
      'Standard flat-rate courier delivery is ₦5,000 for orders below ₦150,000. Dispatch within Lagos takes 2–4 business days; nationwide Nigerian delivery takes 3–6 business days.',
    ],
  },
  returns: {
    title: 'Returns & Exchanges',
    body: [
      'Unworn garments and accessories in original condition with atelier tags intact may be exchanged or returned within 14 days of delivery.',
      'Please reach out via WhatsApp concierge or our Contact page with your ME order reference to arrange a Victoria Island studio drop-off or courier pickup.',
    ],
  },
};

export default function Footer() {
  const [email, setEmail] = useState('');
  const [newsletterStatus, setNewsletterStatus] = useState<
    'idle' | 'error' | 'success'
  >('idle');
  const [activePolicy, setActivePolicy] = useState<PolicyKey>(null);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setNewsletterStatus('error');
      return;
    }
    setNewsletterStatus('success');
    setEmail('');
  };

  return (
    <footer className="border-t border-[#D7CFC3] bg-[#171717] text-[#F7F5F0]">
      <div className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="lg:col-span-4">
            <Link
              href="/"
              className="font-serif-editorial text-2xl font-semibold tracking-[0.16em] text-[#F7F5F0]"
            >
              MAISON ÉLAN
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#D7CFC3]">
              Contemporary luxury clothing, leather handbags, footwear, and
              sculptural accessories crafted for refined silhouettes and quiet
              confidence.
            </p>
            <p className="mt-5 text-xs uppercase tracking-[0.18em] text-[#A99D8D] sm:mt-6">
              {STORE_CONFIG.shortLocation} · Est. {STORE_CONFIG.established}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 lg:contents">
            {/* Shop Links */}
            <div className="lg:col-span-2">
              <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#A99D8D]">
                Shop
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#EEEAE2]">
                <li>
                  <Link href="/shop?filter=new" className="hover:text-[#9A7655]">
                    New Arrivals
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop?category=Clothing"
                    className="hover:text-[#9A7655]"
                  >
                    Clothing
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=Bags" className="hover:text-[#9A7655]">
                    Handbags
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=Shoes" className="hover:text-[#9A7655]">
                    Footwear
                  </Link>
                </li>
                <li>
                  <Link
                    href="/shop?category=Accessories"
                    className="hover:text-[#9A7655]"
                  >
                    Accessories
                  </Link>
                </li>
              </ul>
            </div>

            {/* Customer Care & Contact */}
            <div className="lg:col-span-3">
              <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#A99D8D]">
                Customer Care
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-[#EEEAE2]">
                <li>
                  <Link href="/about" className="hover:text-[#9A7655]">
                    Our Story
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="hover:text-[#9A7655]">
                    Contact &amp; Concierge
                  </Link>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('shipping')}
                    className="text-left hover:text-[#9A7655]"
                  >
                    Shipping Information
                  </button>
                </li>
                <li>
                  <button
                    type="button"
                    onClick={() => setActivePolicy('returns')}
                    className="text-left hover:text-[#9A7655]"
                  >
                    Returns &amp; Exchanges
                  </button>
                </li>
                <li>
                  <a
                    href={STORE_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-[#9A7655]"
                  >
                    Instagram ({STORE_CONFIG.contact.instagramHandle})
                  </a>
                </li>
                <li>
                  <Link href="/admin" className="text-[#A99D8D] hover:text-[#9A7655]">
                    Store Management (Demo)
                  </Link>
                </li>
              </ul>
            </div>
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="text-[11px] font-medium uppercase tracking-[0.2em] text-[#A99D8D]">
              Private Dispatch
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-[#D7CFC3]">
              Receive editorial lookbooks and early access to seasonal drops.
            </p>
            <form onSubmit={handleSubscribe} className="mt-4 flex flex-col gap-2.5">
              <div className="flex border-b border-[#A99D8D]/50 pb-1">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (newsletterStatus !== 'idle') setNewsletterStatus('idle');
                  }}
                  placeholder="Email address"
                  aria-label="Footer newsletter email"
                  className="w-full bg-transparent py-2 text-sm text-[#F7F5F0] placeholder:text-[#A99D8D] focus:outline-none"
                />
                <button
                  type="submit"
                  className="whitespace-nowrap shrink-0 pl-3 text-[11px] font-medium uppercase tracking-[0.18em] text-[#F7F5F0] transition-colors hover:text-[#9A7655]"
                >
                  Join
                </button>
              </div>
              {newsletterStatus === 'error' && (
                <p className="text-xs text-[#D7CFC3]">
                  Please enter a valid email address.
                </p>
              )}
              {newsletterStatus === 'success' && (
                <p className="text-xs text-[#D7CFC3]">
                  Demo mode: subscription recorded locally (no live email dispatched).
                </p>
              )}
            </form>
            <p className="mt-4 text-xs text-[#A99D8D]">
              {STORE_CONFIG.contact.email}
            </p>
          </div>
        </div>

        {/* Bottom Legal Row */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#A99D8D] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} MAISON ÉLAN · Lagos, Nigeria. Demonstration
            storefront.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button
              type="button"
              onClick={() => setActivePolicy('privacy')}
              className="hover:text-[#F7F5F0]"
            >
              Privacy Policy
            </button>
            <button
              type="button"
              onClick={() => setActivePolicy('terms')}
              className="hover:text-[#F7F5F0]"
            >
              Terms &amp; Conditions
            </button>
            <button
              type="button"
              onClick={() => setActivePolicy('shipping')}
              className="hover:text-[#F7F5F0]"
            >
              Shipping
            </button>
            <button
              type="button"
              onClick={() => setActivePolicy('returns')}
              className="hover:text-[#F7F5F0]"
            >
              Returns
            </button>
          </div>
        </div>
      </div>

      {/* Policy Modal */}
      {activePolicy && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#171717]/60 p-4"
          role="dialog"
          aria-modal="true"
          aria-label={POLICY_CONTENT[activePolicy].title}
        >
          <div className="w-full max-w-lg border border-[#D7CFC3] bg-[#F7F5F0] p-8 text-[#171717]">
            <div className="flex items-center justify-between border-b border-[#D7CFC3] pb-4">
              <h2 className="font-serif-editorial text-2xl">
                {POLICY_CONTENT[activePolicy].title}
              </h2>
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                aria-label="Close policy dialog"
                className="flex h-9 w-9 items-center justify-center hover:text-[#9A7655]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-[#171717]/85">
              {POLICY_CONTENT[activePolicy].body.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>
            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setActivePolicy(null)}
                className="bg-[#171717] px-6 py-2.5 text-xs uppercase tracking-[0.16em] text-[#F7F5F0] hover:bg-[#9A7655]"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
