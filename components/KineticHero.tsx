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
import { flagshipProjects } from '@/data/projects';

const roles = [
  'Full-Stack Product Engineer',
  'Distributed Systems Architect',
  'Creative UI & Motion Engineer',
  'SaaS & Fintech Builder',
];

export default function KineticHero() {
  const containerRef = useRef<HTMLElement>(null);
  const [roleIndex, setRoleIndex] = useState(0);
  const [activeSlide, setActiveSlide] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], [0, 75]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.78], [1, 0.25]);
  const deckY = useTransform(scrollYProgress, [0, 1], [0, -36]);

  useEffect(() => {
    const roleTimer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    const slideTimer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % flagshipProjects.length);
    }, 4500);
    return () => {
      clearInterval(roleTimer);
      clearInterval(slideTimer);
    };
  }, []);

  const currentProject = flagshipProjects[activeSlide] ?? flagshipProjects[0];

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden border-b border-[var(--border)] pt-28 pb-12 sm:pt-36 sm:pb-16"
    >
      <HeroCanvas />

      {/* Subtle architectural ambient warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[520px] w-[520px] rounded-full opacity-[0.08] blur-[130px]"
        style={{ backgroundColor: 'var(--accent)' }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-5 sm:px-8">
        {/* Center Editorial Composition */}
        <div className="my-auto grid gap-12 py-6 lg:grid-cols-12 lg:items-center lg:gap-10">
          {/* Left Column: Kinetic Identity */}
          <motion.div
            style={{ y: headlineY, opacity: headlineOpacity }}
            className="lg:col-span-7 space-y-6"
          >
            {/* Clean Inline Eyebrow + Quiet Availability Dot */}
            <div className="flex flex-wrap items-center gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/75 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--emerald)]" />
                <span>Ibadan · Remote Worldwide</span>
              </span>

              <div className="h-5 overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roles[roleIndex]}
                    initial={{ y: 18, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -18, opacity: 0 }}
                    transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                    className="block font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[var(--accent)]"
                  >
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </div>

            <h1 className="font-serif-display text-[clamp(3.6rem,8.8vw,7.4rem)] leading-[0.89] tracking-tight text-[var(--ink)]">
              Adewale
              <br />
              <span className="italic text-[var(--ink-muted)]">Peter Tomiwa</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
              I design, architect, and ship high-craft web products, SaaS tools,
              multi-portal marketplaces, and intelligent backend systems — turning
              complex requirements into unmistakable digital experiences.
            </p>

            {/* Magnetic CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <MagneticButton>
                <Link
                  href="/work"
                  data-cursor="EXPLORE WORK →"
                  className="group inline-flex items-center gap-3 rounded-full bg-[var(--ink)] px-7 py-3.5 text-sm font-semibold text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-white"
                >
                  <span>Explore Selected Work</span>
                  <span className="transition-transform duration-200 group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </MagneticButton>

              <MagneticButton>
                <Link
                  href="/contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/75 px-7 py-3.5 text-sm font-medium text-[var(--ink)] backdrop-blur-sm transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Start a Collaboration
                </Link>
              </MagneticButton>

              <Link
                href="/resume"
                className="inline-flex items-center gap-1.5 px-2.5 py-2 font-mono-tech text-xs uppercase tracking-[0.15em] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
              >
                Resume ↗
              </Link>
            </div>
          </motion.div>

          {/* Right Column: Art-Directed Interactive Flagship Preview Deck */}
          <motion.div style={{ y: deckY }} className="lg:col-span-5">
            <div className="relative">
              {/* Subtle layered back card for physical depth */}
              <div
                aria-hidden="true"
                className="absolute -inset-x-3 -bottom-3 top-4 rounded-3xl border border-[var(--border)] bg-[var(--surface)]/50 -rotate-1"
              />

              {/* Main Visual Stage */}
              <div className="relative overflow-hidden rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-3 shadow-2xl">
                <Link
                  href={`/work/${currentProject.slug}`}
                  data-cursor="OPEN PROJECT ↗"
                  className="group relative block aspect-[16/11] w-full overflow-hidden rounded-2xl bg-[#0C0C0E]"
                >
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentProject.slug}
                      initial={{ opacity: 0, scale: 1.04 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.98 }}
                      transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                      className="absolute inset-0"
                    >
                      {currentProject.image && (
                        <Image
                          src={currentProject.image}
                          alt={`${currentProject.title} — ${currentProject.subtitle}`}
                          fill
                          priority
                          sizes="(max-width: 1024px) 100vw, 480px"
                          className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03]"
                        />
                      )}
                      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/65 via-black/10 to-transparent" />
                    </motion.div>
                  </AnimatePresence>

                  {/* Overlaid Editorial Caption */}
                  <div className="absolute inset-x-0 bottom-0 z-10 flex items-end justify-between p-4 text-white">
                    <div>
                      <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-white/70">
                        {currentProject.index} · {currentProject.category}
                      </div>
                      <div className="font-serif-display text-2xl leading-tight">
                        {currentProject.title}
                      </div>
                    </div>
                    <span className="rounded-full border border-white/25 bg-black/45 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-wider backdrop-blur-md">
                      View ↗
                    </span>
                  </div>
                </Link>

                {/* Interactive Slide Selector Bar */}
                <div className="mt-3 flex items-center justify-between gap-2 px-1">
                  <div className="flex items-center gap-1.5">
                    {flagshipProjects.map((proj, idx) => {
                      const isCurrent = idx === activeSlide;
                      return (
                        <button
                          key={proj.slug}
                          type="button"
                          onClick={() => setActiveSlide(idx)}
                          aria-label={`Preview ${proj.title}`}
                          className={`rounded-full px-2.5 py-1 font-mono-tech text-[10px] transition-all cursor-pointer ${
                            isCurrent
                              ? 'bg-[var(--ink)] text-[var(--bg)] font-semibold'
                              : 'text-[var(--ink-muted)] hover:bg-[var(--surface)] hover:text-[var(--ink)]'
                          }`}
                        >
                          {proj.index}
                        </button>
                      );
                    })}
                  </div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-subtle)]">
                    Featured Reel
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="flex items-center justify-between pt-6 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
          <span>Scroll to explore selected works</span>
          <a
            href="#selected-work"
            className="inline-flex items-center gap-2 text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors"
          >
            <span>01 / Flagships</span>
            <span className="animate-bounce">↓</span>
          </a>
        </div>
      </div>
    </section>
  );
}
