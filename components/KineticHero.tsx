'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from 'framer-motion';
import HeroCanvas from './HeroCanvas';
import MagneticButton from './MagneticButton';

const roles = [
  'Full-Stack Product Engineer',
  'Systems & SaaS Architect',
  'Creative UI & Motion Builder',
  'Fintech & Commerce Engineer',
];

const heroSlides = [
  {
    index: '01',
    title: 'IMPRINT',
    category: 'SaaS / Fintech Studio',
    slug: 'imprint',
    desktop: '/projects/imprint-desktop.png',
    mobile: '/projects/imprint-mobile.png',
  },
  {
    index: '02',
    title: 'Tamberma',
    category: 'Hospitality Experience',
    slug: 'tamberma',
    desktop: '/projects/tamberma-desktop.png',
    mobile: '/projects/tamberma-mobile.png',
  },
  {
    index: '03',
    title: 'VATAR LIFESTYLE',
    category: 'Live Commerce Platform',
    slug: 'vatar-lifestyle',
    desktop: '/projects/vatar-desktop.png',
    mobile: '/projects/vatar-mobile.png',
  },
  {
    index: '04',
    title: 'Healthitude',
    category: 'Clinical Healthcare',
    slug: 'healthitude',
    desktop: '/projects/healthitude-desktop.png',
    mobile: '/projects/healthitude-mobile.png',
  },
];

export default function KineticHero() {
  const containerRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const bgWordX = useTransform(scrollYProgress, [0, 1], ['0%', '-18%']);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, -32]);

  useEffect(() => {
    const roleTimer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    const slideTimer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % heroSlides.length);
    }, 4200);
    return () => {
      clearInterval(roleTimer);
      clearInterval(slideTimer);
    };
  }, []);

  const slide = heroSlides[activeSlide] ?? heroSlides[0];

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[96vh] flex-col justify-between overflow-hidden bg-[#060608] pt-24 pb-12 text-[#F5F5F2] sm:pt-32 sm:pb-16"
    >
      <HeroCanvas />

      {/* Subtle Kinetic Background Wordmark */}
      <motion.div
        aria-hidden="true"
        style={{ x: bgWordX }}
        className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 whitespace-nowrap font-poster text-[clamp(9rem,24vw,21rem)] leading-none text-outline-dark opacity-30 select-none"
      >
        BUILD · DESIGN · SHIP · SCALE
      </motion.div>

      <div className="relative z-20 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-5 sm:px-8">
        <div className="my-auto space-y-10 py-6">
          {/* Top Full-Width Unobstructed Monumental Headline */}
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3.5 py-1 text-xs font-medium text-white/80">
                <span className="h-2 w-2 rounded-full bg-[#FF4D1C] animate-pulse" />
                <span>Ibadan · Remote Worldwide</span>
              </span>

              <div className="h-5 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roles[roleIndex]}
                    initial={{ y: 18, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -18, opacity: 0 }}
                    transition={{ duration: 0.38, ease: [0.22, 1, 0.36, 1] }}
                    className="block text-sm font-semibold tracking-wide text-[#FF4D1C]"
                  >
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <h1 className="font-display text-[clamp(2.15rem,8.2vw,6.8rem)] leading-[0.94] text-white break-words">
              ADEWALE <span className="text-white/45">PETER</span>
              <span className="text-[#FF4D1C]">.</span>
            </h1>
          </div>

          {/* Lower Asymmetric Split: Concise Pitch + CTAs | Multi-Device Showcase */}
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
            <div className="lg:col-span-5 space-y-7">
              <p className="text-lg leading-relaxed text-white/75 sm:text-xl">
                Designing and engineering digital products, SaaS platforms, and
                interactive web experiences built to stand out.
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <MagneticButton>
                  <Link
                    href="/work"
                    data-cursor="EXPLORE WORK →"
                    className="group inline-flex items-center gap-3 rounded-full bg-[#FF4D1C] px-7 py-4 text-sm font-bold text-white shadow-[0_12px_36px_rgba(255,77,28,0.4)] transition-transform hover:-translate-y-0.5"
                  >
                    <span>Explore Work</span>
                    <span className="transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </MagneticButton>

                <MagneticButton>
                  <Link
                    href="/contact"
                    className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/[0.04] px-7 py-4 text-sm font-semibold text-white backdrop-blur-sm transition-colors hover:border-[#FF4D1C] hover:text-[#FF4D1C]"
                  >
                    Let&apos;s Talk
                  </Link>
                </MagneticButton>
              </div>
            </div>

            {/* Right: Standalone Floating Multi-Device Showcase */}
            <motion.div style={{ y: stageY }} className="lg:col-span-7">
              <div className="relative pb-6">
                <Link
                  href={`/work/${slide.slug}`}
                  data-cursor="OPEN PROJECT ↗"
                  className="group relative block overflow-hidden rounded-2xl border border-white/15 bg-[#111116] shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={slide.slug}
                        initial={{ opacity: 0, scale: 1.04 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.98 }}
                        transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={slide.desktop}
                          alt={slide.title}
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 680px"
                          className="object-cover object-top"
                        />
                        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                      </motion.div>
                    </AnimatePresence>

                    <div className="absolute inset-x-0 bottom-0 z-10 p-5">
                      <div className="text-xs font-semibold text-[#FF4D1C]">
                        {slide.category}
                      </div>
                      <div className="font-display text-2xl sm:text-3xl text-white">
                        {slide.title}
                      </div>
                    </div>
                  </div>
                </Link>

                {/* Floating Overlapping Phone Mockup — stays strictly inside mobile bounds */}
                <div className="pointer-events-none absolute -bottom-1 right-2 sm:-right-4 z-20 w-[96px] sm:w-[138px] rounded-[1.5rem] border-[4px] border-[#262630] bg-black p-1 shadow-[0_24px_60px_rgba(0,0,0,0.85)] ring-1 ring-white/20">
                  <div className="mx-auto mb-1 h-2 w-9 rounded-full bg-black" />
                  <div className="relative aspect-[9/18.5] w-full overflow-hidden rounded-[1.15rem]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`${slide.slug}-mob`}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.45 }}
                        className="absolute inset-0"
                      >
                        <Image
                          src={slide.mobile}
                          alt={`${slide.title} mobile`}
                          fill
                          sizes="150px"
                          className="object-cover object-top"
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Clean Wrapping Slide Pills */}
              <div className="mt-3 flex flex-wrap items-center gap-2">
                {heroSlides.map((s, idx) => {
                  const isCurrent = idx === activeSlide;
                  return (
                    <button
                      key={s.slug}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      className={`rounded-full px-3.5 py-1 text-xs font-semibold transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-[#FF4D1C] text-white'
                          : 'border border-white/15 text-white/55 hover:text-white'
                      }`}
                    >
                      {s.title}
                    </button>
                  );
                })}
              </div>
            </motion.div>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="flex items-center justify-between pt-4 text-xs font-medium text-white/45">
          <span>Scroll to explore</span>
          <a
            href="#selected-work"
            className="inline-flex items-center gap-2 text-[#FF4D1C] hover:text-white transition-colors"
          >
            <span>Selected Work</span>
            <span className="animate-bounce">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
