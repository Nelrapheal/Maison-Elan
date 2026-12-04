'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import ProductCard from '@/components/products/ProductCard';

gsap.registerPlugin(ScrollTrigger);

export default function BestSellersCarousel() {
  const { products } = useStore();
  const sectionRef = useRef<HTMLElement | null>(null);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const bestsellers = products.filter((p) => p.isBestseller).slice(0, 4);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.bestseller-head', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 84%',
          once: true,
        },
      });

      gsap.from('.bestseller-card', {
        y: 28,
        opacity: 0,
        duration: 0.85,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: track,
          start: 'top 84%',
          once: true,
        },
      });
    });

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        track,
        { x: 44 },
        {
          x: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 90%',
            end: 'top 32%',
            scrub: 0.65,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  const scrollTrack = (direction: 'prev' | 'next') => {
    if (!trackRef.current) return;
    const step = 360;
    trackRef.current.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-[1440px] overflow-x-clip px-4 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-24"
    >
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="bestseller-head text-[11px] uppercase tracking-[0.22em] text-[#9A7655]">
            Client Favourites
          </p>
          <h2 className="bestseller-head font-serif-editorial mt-2 text-3xl font-normal text-[#171717] sm:text-5xl">
            THE PIECES EVERYONE LOVES.
          </h2>
        </div>

        <div className="bestseller-head flex shrink-0 items-center gap-2 lg:hidden">
          <button
            type="button"
            onClick={() => scrollTrack('prev')}
            aria-label="Scroll best sellers left"
            className="flex h-9 w-9 items-center justify-center border border-[#D7CFC3] text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#171717] hover:text-[#F7F5F0]"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollTrack('next')}
            aria-label="Scroll best sellers right"
            className="flex h-9 w-9 items-center justify-center border border-[#D7CFC3] text-[#171717] transition-colors hover:border-[#171717] hover:bg-[#171717] hover:text-[#F7F5F0]"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div
        ref={trackRef}
        className="no-scrollbar mt-8 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:mt-10 sm:gap-5 lg:grid lg:grid-cols-4 lg:gap-7 lg:overflow-visible"
      >
        {bestsellers.map((product) => (
          <div
            key={product.id}
            className="bestseller-card w-[68vw] shrink-0 snap-start sm:w-[44vw] lg:w-auto"
          >
            <ProductCard product={product} labelOverride="BESTSELLER" />
          </div>
        ))}
      </div>
    </section>
  );
}
