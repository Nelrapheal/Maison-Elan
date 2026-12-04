'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function EditorialCampaign() {
  const containerRef = useRef<HTMLElement | null>(null);
  const imageRef = useRef<HTMLImageElement | null>(null);
  const hairlineRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    const image = imageRef.current;
    if (!container || !image) return;

    const mm = gsap.matchMedia();

    // Shared entrance reveal for typography across breakpoints
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      gsap.from('.editorial-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.85,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: container,
          start: 'top 76%',
          once: true,
        },
      });
    });

    // Desktop restrained pinned-scroll campaign sequence
    mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: container,
          start: 'top top',
          end: '+=55%',
          pin: true,
          scrub: 0.75,
          anticipatePin: 1,
        },
      });

      tl.fromTo(
        image,
        { scale: 1.12, yPercent: -3 },
        { scale: 1.0, yPercent: 3, ease: 'none' },
        0
      )
        .fromTo(
          '.editorial-scrub-content',
          { y: 18 },
          { y: -14, ease: 'none' },
          0
        )
        .fromTo(
          '.editorial-scrub-note',
          { y: 28, opacity: 0.45 },
          { y: -10, opacity: 1, ease: 'none' },
          0
        );

      if (hairlineRef.current) {
        tl.fromTo(
          hairlineRef.current,
          { scaleX: 0.18 },
          { scaleX: 1, ease: 'none' },
          0
        );
      }
    });

    // Tablet/Mobile unpinned gentle parallax fallback
    mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
      gsap.fromTo(
        image,
        { scale: 1.08, y: -14 },
        {
          scale: 1.0,
          y: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: container,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        }
      );
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative my-6 flex min-h-[70svh] items-center overflow-hidden bg-[#171717] text-[#F7F5F0] sm:my-8 sm:min-h-[75vh] lg:min-h-[88vh]"
    >
      <div className="absolute inset-0 overflow-hidden">
        <img
          ref={imageRef}
          src="/images/editorial_campaign_1796421698468.jpg"
          alt="MAISON ÉLAN editorial campaign — champagne satin blouse and charcoal tailored trousers"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[56%_32%] sm:object-[50%_35%]"
        />
      </div>

      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[#171717]/30 lg:bg-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-r from-[#171717]/90 via-[#171717]/58 to-[#171717]/20"
      />

      <div className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-8 px-4 py-16 sm:px-8 sm:py-24 lg:flex-row lg:items-end lg:gap-10 lg:px-12">
        <div className="editorial-scrub-content max-w-xl">
          <p className="editorial-reveal text-[11px] uppercase tracking-[0.24em] text-[#D7CFC3]">
            The Monolith Edit
          </p>
          <div
            ref={hairlineRef}
            aria-hidden="true"
            className="mt-4 h-px w-24 origin-left bg-[#9A7655]"
          />
          <h2 className="editorial-reveal font-serif-editorial mt-4 text-balance text-4xl font-normal leading-[1.02] text-[#F7F5F0] sm:mt-5 sm:text-6xl">
            LESS, BUT
            <br />
            NEVER ORDINARY.
          </h2>
          <p className="editorial-reveal mt-4 max-w-md text-sm leading-relaxed text-[#EEEAE2]/90 sm:mt-5 sm:text-base">
            Thoughtfully selected pieces. Distinctive silhouettes. A wardrobe
            that speaks without saying too much.
          </p>
          <div className="editorial-reveal mt-7 sm:mt-8">
            <Link
              href="/shop?category=Clothing"
              className="inline-flex items-center gap-2.5 border border-[#F7F5F0] bg-[#F7F5F0] px-6 py-3.5 text-[11px] font-medium uppercase tracking-[0.2em] text-[#171717] transition-colors hover:bg-transparent hover:text-[#F7F5F0] sm:px-7"
            >
              EXPLORE THE EDIT
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>

        <div className="editorial-scrub-note max-w-xs border-l border-[#9A7655]/60 pl-4 lg:pl-5">
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#D7CFC3]">
            Chapter II · Architectural Tailoring
          </p>
          <p className="mt-1.5 text-xs leading-relaxed text-[#EEEAE2]/85 sm:mt-2">
            Fluid champagne silk meets sculpted charcoal wool in our Victoria
            Island capsule.
          </p>
        </div>
      </div>
    </section>
  );
}
