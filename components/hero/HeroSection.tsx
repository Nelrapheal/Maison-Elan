'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowDown, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const HeroSculptureCanvas = dynamic(
  () => import('@/components/3d/HeroSculptureCanvas'),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-56 w-56 rounded-full border border-[#9A7655]/35" />
      </div>
    ),
  }
);

export default function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgParallaxRef = useRef<HTMLDivElement | null>(null);
  const bgScrollRef = useRef<HTMLImageElement | null>(null);
  const [enableDesktop3D, setEnableDesktop3D] = useState(false);

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 768px)');
    const mqReduced = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => {
      setEnableDesktop3D(mqDesktop.matches && !mqReduced.matches);
    };
    update();
    mqDesktop.addEventListener('change', update);
    mqReduced.addEventListener('change', update);
    return () => {
      mqDesktop.removeEventListener('change', update);
      mqReduced.removeEventListener('change', update);
    };
  }, []);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 26,
        opacity: 0,
        duration: 0.9,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
      });

      if (bgScrollRef.current) {
        gsap.fromTo(
          bgScrollRef.current,
          { yPercent: 0, scale: 1.0 },
          {
            yPercent: 10,
            scale: 1.07,
            ease: 'none',
            scrollTrigger: {
              trigger: section,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.5,
            },
          }
        );
      }

      gsap.to('.hero-scroll-layer', {
        y: -28,
        opacity: 0.72,
        ease: 'none',
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: 'bottom top',
          scrub: 0.5,
        },
      });
    }, section);

    const handlePointer = (e: PointerEvent) => {
      if (!bgParallaxRef.current) return;
      const nx = (e.clientX / window.innerWidth - 0.5) * 14;
      const ny = (e.clientY / window.innerHeight - 0.5) * 10;
      bgParallaxRef.current.style.transform = `translate3d(${nx}px, ${ny}px, 0) scale(1.04)`;
    };

    window.addEventListener('pointermove', handlePointer, { passive: true });
    return () => {
      ctx.revert();
      window.removeEventListener('pointermove', handlePointer);
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[82svh] items-end overflow-hidden bg-[#171717] text-[#F7F5F0] sm:min-h-[84vh] lg:h-[90vh] lg:min-h-[680px]"
    >
      {/* Background Campaign Photography Layer */}
      <div
        ref={bgParallaxRef}
        className="absolute inset-0 transition-transform duration-700 ease-out"
        style={{ transform: 'scale(1.04)' }}
      >
        <img
          ref={bgScrollRef}
          src="/images/hero_campaign_1796421698243.jpg"
          alt="MAISON ÉLAN Lagos architectural campaign featuring draped warm ivory gown"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[58%_18%] sm:object-[54%_22%]"
        />
      </div>

      {/* Measured Contrast Scrim for WCAG AA Readability */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#171717]/85 via-[#171717]/48 to-[#171717]/15"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#171717]/92 via-[#171717]/30 to-[#171717]/20 sm:via-transparent"
      />

      {/* Foreground 3D Sculptural Accent (Desktop Only, Non-Blocking) */}
      <div className="hero-scroll-layer pointer-events-none absolute right-[4%] top-[14%] z-10 hidden h-[340px] w-[340px] md:block lg:right-[6%] lg:top-[14%] lg:h-[420px] lg:w-[420px]">
        {enableDesktop3D ? (
          <HeroSculptureCanvas />
        ) : (
          <div className="flex h-full w-full items-center justify-center">
            <div className="h-56 w-56 rounded-full border border-[#9A7655]/45" />
          </div>
        )}
      </div>

      {/* Hero Editorial Typography & CTAs */}
      <div className="hero-scroll-layer relative z-20 mx-auto w-full max-w-[1440px] px-4 pb-10 pt-20 sm:px-8 sm:pb-14 sm:pt-24 lg:px-12 lg:pb-20">
        <div className="max-w-2xl">
          <p className="hero-stagger text-[10px] font-medium uppercase tracking-[0.24em] text-[#D7CFC3] sm:text-[11px] sm:tracking-[0.26em]">
            Lagos · Autumn / Winter Edit
          </p>

          <h1 className="hero-stagger font-serif-editorial mt-3 text-balance text-[2.5rem] font-normal leading-[0.98] tracking-[-0.015em] text-[#F7F5F0] sm:mt-4 sm:text-6xl lg:text-7xl xl:text-[5.25rem]">
            THE ART OF
            <br />
            GETTING DRESSED.
          </h1>

          <p className="hero-stagger mt-4 max-w-md text-sm leading-relaxed text-[#EEEAE2]/90 sm:mt-6 sm:text-base">
            Discover pieces that transform everyday dressing into a personal
            expression of style.
          </p>

          <div className="hero-stagger mt-6 flex flex-col gap-3 sm:mt-8 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
            <Link
              href="/shop"
              className="inline-flex w-full items-center justify-center gap-2.5 bg-[#F7F5F0] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#171717] transition-colors hover:bg-[#9A7655] hover:text-[#F7F5F0] sm:w-auto sm:px-7"
            >
              EXPLORE COLLECTION
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <Link
              href="/about"
              className="inline-flex w-full items-center justify-center border border-[#F7F5F0]/55 px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#F7F5F0] transition-colors hover:border-[#F7F5F0] hover:bg-[#F7F5F0]/10 sm:w-auto sm:px-7"
            >
              DISCOVER THE BRAND
            </Link>
          </div>
        </div>

        {/* Scroll Indicator */}
        <a
          href="#featured-categories"
          aria-label="Scroll to featured categories"
          className="mt-10 hidden items-center gap-2 text-[10px] uppercase tracking-[0.24em] text-[#D7CFC3] transition-colors hover:text-[#F7F5F0] lg:inline-flex"
        >
          <span>Scroll to Explore</span>
          <ArrowDown className="h-3 w-3" />
        </a>
      </div>
    </section>
  );
}
