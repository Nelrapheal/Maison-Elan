'use client';

import React, { useEffect, useRef } from 'react';
import Link from 'next/link';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

export default function AboutPage() {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.from('.about-reveal', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.14,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: container,
          start: 'top 80%',
          once: true,
        },
      });
    }, container);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      {/* Editorial Hero */}
      <section className="mx-auto max-w-[1440px] px-4 py-12 sm:px-8 sm:py-16 lg:px-12 lg:py-24">
        <div className="max-w-3xl">
          <p className="about-reveal text-[11px] uppercase tracking-[0.24em] text-[#9A7655]">
            Lagos, Nigeria · Established 2022
          </p>
          <h1 className="about-reveal font-serif-editorial mt-3 text-balance text-4xl font-normal leading-[1.0] text-[#171717] sm:mt-4 sm:text-6xl lg:text-7xl">
            AN EXPRESSION
            <br />
            OF INDIVIDUALITY.
          </h1>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 sm:mt-14 sm:gap-12 lg:grid-cols-12 lg:items-center">
          <div className="aspect-[4/3] overflow-hidden bg-[#EEEAE2] lg:col-span-7">
            <img
              src="/images/hero_campaign_1796421698243.jpg"
              alt="MAISON ÉLAN editorial lookbook in Lagos limestone gallery"
              referrerPolicy="no-referrer"
              className="h-full w-full object-cover object-[50%_25%]"
            />
          </div>

          <div className="space-y-6 lg:col-span-5">
            <p className="font-serif-editorial text-2xl leading-snug text-[#171717] sm:text-3xl">
              MAISON ÉLAN was founded on a simple belief: style should feel
              personal.
            </p>
            <p className="text-sm leading-relaxed text-[#171717]/80 sm:text-base">
              We curate contemporary pieces that bring together thoughtful
              design, distinctive silhouettes and effortless expression.
            </p>
            <p className="text-sm leading-relaxed text-[#171717]/80 sm:text-base">
              From everyday essentials to statement pieces, every collection is
              an invitation to define your own presence.
            </p>
            <div className="border-t border-[#D7CFC3] pt-6">
              <p className="text-xs uppercase tracking-[0.2em] text-[#9A7655]">
                Wear the moment. Own the presence.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Atelier Pillars */}
      <section className="border-y border-[#D7CFC3] bg-[#EEEAE2]/55">
        <div className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#9A7655]">
                01. Architectural Silhouette
              </span>
              <h2 className="font-serif-editorial mt-3 text-2xl text-[#171717]">
                Form &amp; Proportion
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#171717]/75">
                Every seam, pleat, and leather curve is balanced to hold its
                shape with quiet authority while moving naturally with the body.
              </p>
            </div>

            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#9A7655]">
                02. Tactile Materiality
              </span>
              <h2 className="font-serif-editorial mt-3 text-2xl text-[#171717]">
                Honest Craft
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#171717]/75">
                We work with breathable silk crepes, heavy European flax,
                supple calfskin, and solid brushed bronze hardware selected for
                tropical longevity.
              </p>
            </div>

            <div>
              <span className="text-xs uppercase tracking-[0.2em] text-[#9A7655]">
                03. Lagos Perspective
              </span>
              <h2 className="font-serif-editorial mt-3 text-2xl text-[#171717]">
                Modern Boutique Ritual
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[#171717]/75">
                Rooted in Victoria Island, Lagos, our collections bridge Parisian
                editorial restraint with confident West African warmth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Secondary Editorial Pair */}
      <section className="mx-auto max-w-[1440px] px-5 py-20 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-6 lg:col-span-5">
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#9A7655]">
              Seasonal Editions
            </p>
            <h2 className="font-serif-editorial text-4xl font-normal text-[#171717]">
              Pieces built to stay in rotation.
            </h2>
            <p className="text-sm leading-relaxed text-[#A99D8D] sm:text-base">
              Rather than chasing fleeting noise, each release concentrates on
              versatile tonal palettes—ivory, warm stone, espresso, and deep
              charcoal—designed to layer seamlessly year after year.
            </p>
            <div className="pt-2">
              <Link
                href="/shop"
                className="inline-flex items-center gap-2.5 bg-[#171717] px-7 py-3.5 text-xs uppercase tracking-[0.2em] text-[#F7F5F0] transition-colors hover:bg-[#9A7655]"
              >
                Explore the Collection
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 lg:col-span-7">
            <div className="aspect-[3/4] overflow-hidden bg-[#EEEAE2]">
              <img
                src="/images/bags_sculpted_arc_1796421699052.jpg"
                alt="Sculpted leather handbag on travertine plinth"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
            <div className="aspect-[3/4] overflow-hidden bg-[#EEEAE2] lg:mt-10">
              <img
                src="/images/accessories_bronze_cuff_1796421699762.jpg"
                alt="Brushed bronze cuff and silk twill scarf"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
