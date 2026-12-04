'use client';

import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';
import { STORE_CONFIG } from '@/config/store';

gsap.registerPlugin(ScrollTrigger);

export default function NewsletterSection() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'error' | 'submitted'>('idle');
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.newsletter-reveal', {
        y: 22,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 85%',
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setStatus('error');
      return;
    }
    setStatus('submitted');
    setEmail('');
  };

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-28"
    >
      <div className="mx-auto max-w-2xl text-center">
        <p className="newsletter-reveal text-[11px] uppercase tracking-[0.24em] text-[#9A7655]">
          The Maison Dispatch
        </p>
        <h2 className="newsletter-reveal font-serif-editorial mt-3 text-3xl font-normal text-[#171717] sm:text-5xl">
          A LITTLE MORE ÉLAN.
        </h2>
        <p className="newsletter-reveal mt-3 text-sm leading-relaxed text-[#A99D8D] sm:mt-4 sm:text-base">
          Be the first to discover new arrivals, exclusive edits and the latest
          from the Maison.
        </p>

        <form
          onSubmit={handleSubmit}
          className="newsletter-reveal mt-8 flex flex-col gap-3 sm:flex-row sm:items-stretch"
          noValidate
        >
          <input
            type="email"
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (status !== 'idle') setStatus('idle');
            }}
            placeholder="Enter your email address"
            aria-label="Newsletter email address"
            className="flex-1 border border-[#D7CFC3] bg-white px-5 py-3.5 text-sm text-[#171717] placeholder:text-[#A99D8D] focus:border-[#171717] focus:outline-none"
          />
          <button
            type="submit"
            className="whitespace-nowrap shrink-0 bg-[#171717] px-8 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F7F5F0] transition-colors hover:bg-[#9A7655]"
          >
            Subscribe
          </button>
        </form>

        {status === 'error' && (
          <p role="alert" className="mt-3 text-xs text-[#9A7655]">
            Please enter a valid email address to continue.
          </p>
        )}

        {status === 'submitted' && (
          <div
            role="status"
            className="mt-4 inline-flex items-center gap-2 border border-[#D7CFC3] bg-[#EEEAE2] px-4 py-2.5 text-xs text-[#171717]"
          >
            <Check className="h-3.5 w-3.5 text-[#9A7655]" />
            <span>
              {STORE_CONFIG.features.emailServiceConfigured
                ? 'Welcome to MAISON ÉLAN. You are subscribed.'
                : 'Demo mode: Subscription recorded locally. Connect an email provider in production to send live dispatches.'}
            </span>
          </div>
        )}
      </div>
    </section>
  );
}
