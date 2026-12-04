'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import ProductCard from '@/components/products/ProductCard';

gsap.registerPlugin(ScrollTrigger);

export default function NewArrivalsSection() {
  const { products } = useStore();
  const newArrivals = products.filter((p) => p.isNewArrival).slice(0, 4);
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.new-arrivals-head', {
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

      gsap.fromTo(
        '.new-arrival-card',
        {
          y: 34,
          opacity: 0,
          clipPath: 'inset(10% 0% 0% 0%)',
        },
        {
          y: 0,
          opacity: 1,
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 0.9,
          stagger: 0.1,
          ease: 'power3.out',
          clearProps: 'clipPath,transform,opacity',
          scrollTrigger: {
            trigger: '.new-arrivals-grid',
            start: 'top 84%',
            once: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-24"
    >
      <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="new-arrivals-head text-[11px] uppercase tracking-[0.22em] text-[#9A7655]">
            Seasonal Drop
          </p>
          <h2 className="new-arrivals-head font-serif-editorial mt-2 text-3xl font-normal text-[#171717] sm:text-5xl">
            JUST ARRIVED.
          </h2>
          <p className="new-arrivals-head mt-2 text-sm text-[#A99D8D]">
            The latest additions to your wardrobe.
          </p>
        </div>

        <Link
          href="/shop?filter=new"
          className="new-arrivals-head inline-flex items-center gap-2 text-xs font-medium uppercase tracking-[0.18em] text-[#171717] transition-colors hover:text-[#9A7655]"
        >
          VIEW ALL NEW ARRIVALS
          <ArrowRight className="h-3.5 w-3.5" />
        </Link>
      </div>

      <div className="new-arrivals-grid mt-8 grid grid-cols-2 gap-3.5 sm:mt-10 sm:gap-6 lg:grid-cols-4 lg:gap-7">
        {newArrivals.map((product) => (
          <div key={product.id} className="new-arrival-card">
            <ProductCard product={product} />
          </div>
        ))}
      </div>
    </section>
  );
}
