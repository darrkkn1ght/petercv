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
  'FULL-STACK PRODUCT ENGINEER',
  'SYSTEMS & SAAS ARCHITECT',
  'CREATIVE UI & MOTION BUILDER',
  'FINTECH & COMMERCE ENGINEER',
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
  const headlineY = useTransform(scrollYProgress, [0, 1], [0, 70]);
  const stageY = useTransform(scrollYProgress, [0, 1], [0, -40]);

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
      className="relative z-10 flex min-h-[96vh] flex-col justify-between overflow-hidden bg-[#060608] pt-24 pb-12 text-[#F5F5F2] sm:pt-32 sm:pb-16"
    >
      <HeroCanvas />

      {/* Monumental Kinetic Background Wordmark (Moves horizontally on scroll) */}
      <motion.div
        aria-hidden="true"
        style={{ x: bgWordX }}
        className="pointer-events-none absolute top-1/2 left-0 -translate-y-1/2 whitespace-nowrap font-poster text-[clamp(10rem,28vw,24rem)] leading-none text-outline-dark opacity-45 select-none"
      >
        BUILD · ARCHITECT · SHIP · SCALE
      </motion.div>

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-5 sm:px-8">
        <div className="my-auto grid gap-12 py-6 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left: Monumental Syne Display Identity */}
          <motion.div style={{ y: headlineY }} className="lg:col-span-7 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-white/80">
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
                    className="block font-mono-tech text-[11px] font-semibold tracking-[0.2em] text-[#FF4D1C]"
                  >
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <h1 className="font-display text-[clamp(3.1rem,8.4vw,6.8rem)] leading-[0.9] text-white">
              ADEWALE
              <br />
              <span className="text-white/45">PETER</span>{' '}
              <span className="text-[#FF4D1C]">.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              I engineer high-voltage web products, SaaS platforms, commerce systems,
              and interactive digital experiences — built to look unforgettable and
              perform effortlessly on every screen.
            </p>

            {/* High-Contrast Magnetic CTAs */}
            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <MagneticButton>
                <Link
                  href="/work"
                  data-cursor="EXPLORE WORK →"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#FF4D1C] px-7 py-4 text-sm font-bold uppercase tracking-wider text-white shadow-[0_12px_36px_rgba(255,77,28,0.4)] transition-transform hover:-translate-y-0.5"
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
                  Start a Project
                </Link>
              </MagneticButton>

              <Link
                href="/resume"
                className="px-3 py-2 font-mono-tech text-xs uppercase tracking-[0.16em] text-white/60 hover:text-white transition-colors"
              >
                Resume ↗
              </Link>
            </div>
          </motion.div>

          {/* Right: Standalone Floating Multi-Device Showcase (Desktop + Phone) */}
          <motion.div style={{ y: stageY }} className="lg:col-span-5">
            <div className="relative pt-2 pb-6">
              <Link
                href={`/work/${slide.slug}`}
                data-cursor="OPEN PROJECT ↗"
                className="group relative block overflow-hidden rounded-2xl border border-white/15 bg-[#111116] shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
              >
                <div className="relative aspect-[16/11] w-full overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={slide.slug}
                      initial={{ opacity: 0, scale: 1.05 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.97 }}
                      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0"
                    >
                      <Image
                        src={slide.desktop}
                        alt={slide.title}
                        fill
                        priority
                        sizes="(max-width: 1024px) 100vw, 520px"
                        className="object-cover object-top"
                      />
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                    </motion.div>
                  </AnimatePresence>

                  <div className="absolute inset-x-0 bottom-0 z-10 p-4 sm:p-5">
                    <div className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#FF4D1C]">
                      {slide.index} · {slide.category}
                    </div>
                    <div className="font-display text-2xl sm:text-3xl text-white">
                      {slide.title}
                    </div>
                  </div>
                </div>
              </Link>

              {/* Floating Overlapping Phone Mockup */}
              <div className="pointer-events-none absolute -bottom-1 -right-2 sm:-right-5 z-20 w-[108px] sm:w-[132px] rounded-[1.6rem] border-[4px] border-[#262630] bg-black p-1 shadow-[0_24px_60px_rgba(0,0,0,0.85)] ring-1 ring-white/20">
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
                        sizes="140px"
                        className="object-cover object-top"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </div>

            {/* Interactive Vermilion Slide Pills */}
            <div className="mt-4 flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                {heroSlides.map((s, idx) => {
                  const isCurrent = idx === activeSlide;
                  return (
                    <button
                      key={s.slug}
                      type="button"
                      onClick={() => setActiveSlide(idx)}
                      className={`rounded-full px-3 py-1 font-mono-tech text-[10px] transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-[#FF4D1C] text-white font-bold'
                          : 'border border-white/15 text-white/55 hover:text-white'
                      }`}
                    >
                      {s.index}
                    </button>
                  );
                })}
              </div>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-white/40">
                Live Multi-Device Reel
              </span>
            </div>
          </motion.div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="flex items-center justify-between pt-4 font-mono-tech text-[10px] uppercase tracking-[0.22em] text-white/45">
          <span>Scroll to ignite the flow</span>
          <a
            href="#selected-work"
            className="inline-flex items-center gap-2 text-[#FF4D1C] hover:text-white transition-colors"
          >
            <span>01 / Flagships</span>
            <span className="animate-bounce">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
