'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight } from 'lucide-react';
import { CATEGORIES } from '@/data/categories';

gsap.registerPlugin(ScrollTrigger);

export default function FeaturedCategories() {
  const sectionRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.cat-head-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.85,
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
        '.cat-mask-card',
        {
          clipPath: 'inset(18% 0% 0% 0%)',
          y: 28,
          opacity: 0,
        },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          y: 0,
          opacity: 1,
          duration: 0.95,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'clipPath,transform,opacity',
          scrollTrigger: {
            trigger: '.cat-grid',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.cat-mask-img',
        { scale: 1.12 },
        {
          scale: 1,
          duration: 1.1,
          stagger: 0.12,
          ease: 'power3.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: '.cat-grid',
            start: 'top 82%',
            once: true,
          },
        }
      );
    });

    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        '.cat-parallax-offset',
        { y: 20 },
        {
          y: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: '.cat-grid',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="featured-categories"
      className="mx-auto max-w-[1440px] px-4 py-14 sm:px-8 sm:py-20 lg:px-12 lg:py-28"
    >
      <div className="flex flex-col items-start justify-between gap-4 border-b border-[#D7CFC3] pb-6 sm:flex-row sm:items-end sm:pb-8">
        <div>
          <p className="cat-head-reveal text-[11px] uppercase tracking-[0.22em] text-[#9A7655]">
            Curated Worlds
          </p>
          <h2 className="cat-head-reveal font-serif-editorial mt-2 text-balance text-3xl font-normal leading-[1.04] text-[#171717] sm:text-5xl">
            DISCOVER YOUR
            <br />
            NEXT SIGNATURE.
          </h2>
        </div>

        <Link
          href="/shop"
          className="cat-head-reveal text-xs uppercase tracking-[0.18em] text-[#171717] underline underline-offset-4 transition-colors hover:text-[#9A7655]"
        >
          View All Pieces
        </Link>
      </div>

      <div className="cat-grid mt-8 grid grid-cols-2 gap-3.5 sm:mt-10 sm:gap-6 lg:grid-cols-4 lg:gap-7">
        {CATEGORIES.map((category, index) => (
          <div
            key={category.id}
            className={index % 2 === 1 ? 'cat-parallax-offset' : undefined}
          >
            <Link
              href={`/shop?category=${encodeURIComponent(category.slug)}`}
              className="cat-mask-card group relative block overflow-hidden bg-[#EEEAE2]"
            >
              <div className="aspect-[3/4] w-full overflow-hidden">
                <img
                  src={category.image}
                  alt={category.name}
                  referrerPolicy="no-referrer"
                  style={{ objectPosition: category.objectPosition || '50% 45%' }}
                  className="cat-mask-img h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
                />
              </div>

              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#171717]/80 via-[#171717]/15 to-transparent"
              />

              <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3.5 text-[#F7F5F0] sm:p-6">
                <div className="min-w-0">
                  <h3 className="font-serif-editorial text-lg font-medium tracking-tight sm:text-2xl">
                    {category.name}
                  </h3>
                  <p className="mt-0.5 line-clamp-2 text-[11px] leading-snug text-[#EEEAE2]/85 transition-transform duration-300 group-hover:translate-x-0.5 sm:mt-1 sm:text-xs">
                    {category.subtitle}
                  </p>
                </div>
                <span className="flex h-7 w-7 shrink-0 items-center justify-center border border-[#F7F5F0]/40 transition-colors group-hover:border-[#F7F5F0] group-hover:bg-[#F7F5F0] group-hover:text-[#171717] sm:h-9 sm:w-9">
                  <ArrowUpRight className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                </span>
              </div>
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
