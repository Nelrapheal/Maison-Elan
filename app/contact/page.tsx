'use client';

import React, { useState } from 'react';
import {
  Check,
  ChevronDown,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
} from 'lucide-react';
import { STORE_CONFIG } from '@/config/store';
import { buildWhatsAppUrl } from '@/lib/whatsapp';

const FAQS = [
  {
    q: 'How does WhatsApp order confirmation work?',
    a: 'Once you complete the checkout form, MAISON ÉLAN generates a unique ME reference and opens a pre-formatted WhatsApp message with your items, sizes, colours, and delivery address. Our Lagos concierge confirms availability and arranges payment.',
  },
  {
    q: 'When does complimentary delivery apply?',
    a: 'Orders totalling ₦150,000 or more qualify automatically for complimentary delivery. Orders below ₦150,000 carry a flat ₦5,000 courier fee.',
  },
  {
    q: 'How long does delivery take within Lagos and across Nigeria?',
    a: 'Lagos deliveries typically arrive within 2–4 business days after order confirmation. Interstate deliveries across Nigeria arrive within 3–6 business days.',
  },
  {
    q: 'Can I exchange a size after delivery?',
    a: 'Yes. Unworn items with original atelier tags may be exchanged within 14 days of delivery, subject to size availability.',
  },
];

export default function ContactPage() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [formError, setFormError] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const conciergeWaUrl = buildWhatsAppUrl(
    `Hello ${STORE_CONFIG.name}, I would like assistance with sizing or an order inquiry.`,
    STORE_CONFIG.contact.whatsappNumber
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      name.trim().length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      message.trim().length < 10
    ) {
      setFormError(
        'Please provide your name, a valid email address, and a brief message (at least 10 characters).'
      );
      return;
    }
    setFormError(null);
    setSubmitted(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 py-10 sm:px-8 sm:py-12 lg:px-12 lg:py-20">
      <header className="border-b border-[#D7CFC3] pb-8 sm:pb-10">
        <p className="text-[11px] uppercase tracking-[0.24em] text-[#9A7655]">
          Client Concierge
        </p>
        <h1 className="font-serif-editorial mt-2 text-3xl font-normal text-[#171717] sm:mt-3 sm:text-5xl lg:text-6xl">
          GET IN TOUCH.
        </h1>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#A99D8D] sm:text-base">
          Private styling appointments, sizing guidance, and order enquiries
          from our Lagos studio.
        </p>
      </header>

      <div className="mt-10 grid grid-cols-1 gap-10 sm:mt-12 sm:gap-14 lg:grid-cols-12">
        {/* Left: Direct Channels & Studio Info */}
        <div className="space-y-8 lg:col-span-5">
          <div className="border border-[#D7CFC3] bg-[#EEEAE2]/55 p-5 sm:p-7">
            <div className="flex items-center justify-between">
              <h2 className="font-serif-editorial text-2xl text-[#171717]">
                Lagos Boutique &amp; Concierge
              </h2>
              {STORE_CONFIG.features.isDemoMode && (
                <span className="text-[10px] font-medium uppercase tracking-[0.16em] text-[#9A7655]">
                  DEMO CONFIG
                </span>
              )}
            </div>

            <div className="mt-6 space-y-5 text-sm">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7655]" />
                <div>
                  <p className="font-medium text-[#171717]">
                    {STORE_CONFIG.location}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A99D8D]">
                    {STORE_CONFIG.contact.studioAddress}
                  </p>
                  <p className="mt-0.5 text-xs text-[#A99D8D]">
                    {STORE_CONFIG.contact.studioHours}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7655]" />
                <div>
                  <p className="font-medium text-[#171717]">Email</p>
                  <p className="mt-0.5 text-xs text-[#A99D8D]">
                    {STORE_CONFIG.contact.email}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Instagram className="mt-0.5 h-4 w-4 shrink-0 text-[#9A7655]" />
                <div>
                  <p className="font-medium text-[#171717]">Instagram</p>
                  <a
                    href={STORE_CONFIG.contact.instagramUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="mt-0.5 inline-flex items-center gap-1 text-xs text-[#9A7655] underline underline-offset-4 hover:text-[#171717]"
                  >
                    {STORE_CONFIG.contact.instagramHandle}
                    <ExternalLink className="h-3 w-3" />
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-7 border-t border-[#D7CFC3] pt-6">
              <a
                href={conciergeWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex w-full items-center justify-center gap-2 bg-[#171717] px-6 py-3.5 text-xs font-medium uppercase tracking-[0.18em] text-[#F7F5F0] transition-colors hover:bg-[#9A7655]"
              >
                <MessageCircle className="h-4 w-4" />
                Chat on WhatsApp (Demo)
              </a>
            </div>
          </div>

          {/* FAQs */}
          <div>
            <h2 className="font-serif-editorial text-2xl text-[#171717]">
              Frequently Asked Questions
            </h2>
            <div className="mt-4 divide-y divide-[#D7CFC3] border-y border-[#D7CFC3]">
              {FAQS.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div key={item.q} className="py-4">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? null : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 text-left text-sm font-medium text-[#171717]"
                    >
                      <span>{item.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-[#9A7655] transition-transform ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                      />
                    </button>
                    {isOpen && (
                      <p className="mt-3 text-xs leading-relaxed text-[#A99D8D]">
                        {item.a}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right: Contact Form */}
        <div className="lg:col-span-7">
          <div className="border border-[#D7CFC3] bg-white p-5 sm:p-10">
            <h2 className="font-serif-editorial text-2xl text-[#171717] sm:text-3xl">
              Send a Note
            </h2>
            <p className="mt-2 text-sm text-[#A99D8D]">
              Enquire about bespoke sizing, upcoming releases, or private
              fittings.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#A99D8D]"
                  >
                    Name *
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your name"
                    className="mt-2 w-full border border-[#D7CFC3] bg-[#F7F5F0]/40 px-4 py-3 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#A99D8D]"
                  >
                    Email *
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="mt-2 w-full border border-[#D7CFC3] bg-[#F7F5F0]/40 px-4 py-3 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#A99D8D]"
                >
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Sizing, Order Ref, or Private Fitting"
                  className="mt-2 w-full border border-[#D7CFC3] bg-[#F7F5F0]/40 px-4 py-3 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
                />
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-medium uppercase tracking-[0.18em] text-[#A99D8D]"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="How may our Lagos concierge assist you?"
                  className="mt-2 w-full border border-[#D7CFC3] bg-[#F7F5F0]/40 px-4 py-3 text-sm text-[#171717] focus:border-[#171717] focus:outline-none"
                />
              </div>

              {formError && (
                <p role="alert" className="text-xs text-[#9A7655]">
                  {formError}
                </p>
              )}

              {submitted && (
                <div
                  role="status"
                  className="flex items-center gap-2 border border-[#D7CFC3] bg-[#EEEAE2] px-4 py-3 text-xs text-[#171717]"
                >
                  <Check className="h-4 w-4 text-[#9A7655]" />
                  <span>
                    Demo mode: Inquiry validated and recorded locally (no live
                    email server connected).
                  </span>
                </div>
              )}

              <button
                type="submit"
                className="w-full bg-[#171717] px-8 py-4 text-xs font-medium uppercase tracking-[0.2em] text-[#F7F5F0] transition-colors hover:bg-[#9A7655] sm:w-auto"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
