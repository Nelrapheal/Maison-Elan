'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function BrandStatement() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const imageWrapRef = useRef<HTMLDivElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const imageWrap = imageWrapRef.current;
    const image = imageRef.current;
    if (!section || !imageWrap || !image) return;

    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        imageWrap,
        { clipPath: 'inset(14% 0% 0% 0%)' },
        {
          clipPath: 'inset(0% 0% 0% 0%)',
          duration: 1.05,
          ease: 'power3.out',
          clearProps: 'clipPath',
          scrollTrigger: {
            trigger: section,
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        image,
        { scale: 1.12, yPercent: -5 },
        {
          scale: 1.04,
          yPercent: 5,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.7,
          },
        }
      );

      gsap.from('.brand-copy-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: section,
          start: 'top 76%',
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="border-y border-[#D7CFC3] bg-[#EEEAE2]/65"
    >
      <div className="mx-auto grid max-w-[1440px] grid-cols-1 items-stretch lg:grid-cols-12">
        {/* Editorial Photography */}
        <div
          ref={imageWrapRef}
          className="relative min-h-[340px] overflow-hidden bg-[#D7CFC3] sm:min-h-[440px] lg:col-span-6 lg:min-h-[600px]"
        >
          <img
            ref={imageRef}
            src="/images/clothing_sculpted_dress_1796421698832.jpg"
            alt="MAISON ÉLAN Lagos atelier — sculpted espresso dress"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-[50%_20%]"
          />
        </div>

        {/* Brand Philosophy Copy */}
        <div className="flex flex-col justify-center px-4 py-12 sm:px-10 sm:py-16 lg:col-span-6 lg:px-16 lg:py-24">
          <p className="brand-copy-reveal text-[11px] uppercase tracking-[0.24em] text-[#9A7655]">
            Lagos Atelier · Since 2022
          </p>
          <h2 className="brand-copy-reveal font-serif-editorial mt-3 text-balance text-3xl font-normal leading-[1.06] text-[#171717] sm:mt-4 sm:text-5xl">
            STYLE IS PERSONAL.
            <br />
            MAKE IT YOURS.
          </h2>
          <p className="brand-copy-reveal mt-4 max-w-lg text-sm leading-relaxed text-[#171717]/80 sm:mt-6 sm:text-base">
            At MAISON ÉLAN, we believe getting dressed is more than a daily
            ritual. It is a reflection of individuality, confidence and the
            moments that shape us.
          </p>
          <div className="brand-copy-reveal mt-7 sm:mt-8">
            <Link
              href="/about"
              className="inline-flex w-full items-center justify-center gap-2.5 bg-[#171717] px-7 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F7F5F0] transition-colors hover:bg-[#9A7655] sm:w-auto"
            >
              OUR STORY
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
