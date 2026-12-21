'use client';

import { useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Project } from '@/data/projects';
import ProjectVisual from './ProjectVisual';
import Reveal from './Reveal';
import MagneticButton from './MagneticButton';

interface FlagshipCinemaProps {
  flagships: Project[];
  totalCount: number;
}

export default function FlagshipCinema({ flagships, totalCount }: FlagshipCinemaProps) {
  const imprintRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress: imprintScroll } = useScroll({
    target: imprintRef,
    offset: ['start end', 'end start'],
  });

  const floatingMobileY = useTransform(
    imprintScroll,
    [0, 1],
    prefersReduced ? [0, 0] : [48, -56]
  );

  const [imprint, healthitude, ticketify, vatar, bigola] = flagships;

  return (
    <section id="selected-work" className="relative">
      {/* Section Header */}
      <div className="mx-auto max-w-6xl px-5 pt-24 pb-12 sm:px-8 sm:pt-32">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-[var(--border)] pb-8 md:flex-row md:items-end">
            <div className="space-y-3">
              <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
                01 / Selected Flagship Works
              </p>
              <h2 className="font-serif-display text-4xl leading-[0.98] text-[var(--ink)] sm:text-6xl">
                Products engineered to{' '}
                <span className="italic text-[var(--ink-muted)]">stand apart.</span>
              </h2>
            </div>
            <MagneticButton>
              <Link
                href="/work"
                className="group inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-2.5 font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <span>All {totalCount} Projects</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </Link>
            </MagneticButton>
          </div>
        </Reveal>
      </div>

      {/* =====================================================================
          STAGE 01 — IMPRINT (FULL-BLEED CINEMA + PARALLAX FLOATING RECEIPT)
         ===================================================================== */}
      {imprint && (
        <div
          ref={imprintRef}
          className="relative mx-auto max-w-6xl px-5 pb-24 sm:px-8 sm:pb-32"
        >
          <Reveal>
            <article className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0D0D10] p-6 text-[#F4F3EF] sm:p-10 md:p-14 shadow-2xl">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-28 right-0 h-80 w-80 rounded-full bg-[#E85D2A] opacity-20 blur-[120px]"
              />

              {/* Top Editorial Row */}
              <div className="relative z-10 mb-10 grid gap-6 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7 space-y-3">
                  <div className="flex items-center gap-3 font-mono-tech text-xs text-white/55">
                    <span className="text-[#E85D2A]">{imprint.index}</span>
                    <span>/</span>
                    <span className="uppercase tracking-wider">{imprint.category}</span>
                    <span>·</span>
                    <span>{imprint.year}</span>
                  </div>
                  <h3 className="font-serif-display text-5xl sm:text-6xl text-white">
                    <Link
                      href={`/work/${imprint.slug}`}
                      className="hover:text-[#E85D2A] transition-colors"
                    >
                      {imprint.title}
                    </Link>
                  </h3>
                  <p className="max-w-xl text-base leading-relaxed text-white/70">
                    {imprint.summary}
                  </p>
                </div>

                <div className="lg:col-span-5 flex flex-col gap-4 lg:items-end">
                  <div className="flex flex-wrap gap-1.5 lg:justify-end">
                    {imprint.techStack.slice(0, 5).map((t) => (
                      <span
                        key={t}
                        className="rounded-full border border-white/15 bg-white/[0.05] px-3 py-1 font-mono-tech text-[11px] text-white/75"
                      >
                        {t}
                      </span>
                    ))}
                  </div>
                  <Link
                    href={`/work/${imprint.slug}`}
                    data-cursor="VIEW CASE STUDY ↗"
                    className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0D0D10] transition-transform hover:-translate-y-0.5"
                  >
                    <span>Read Full Case Study</span>
                    <span>→</span>
                  </Link>
                </div>
              </div>

              {/* Layered Desktop + Parallax Floating Mobile Receipt */}
              <div className="relative z-10">
                <Link
                  href={`/work/${imprint.slug}`}
                  data-cursor="VIEW CASE STUDY ↗"
                  className="block overflow-hidden rounded-2xl border border-white/15 bg-black shadow-2xl"
                >
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src="/projects/imprint-desktop.png"
                      alt="IMPRINT Editorial Invoice & Thermal Receipt Studio"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 1100px"
                      className="object-cover object-top transition-transform duration-700 hover:scale-[1.02]"
                    />
                  </div>
                </Link>

                {/* Parallax Floating Public Receipt Preview (Desktop) */}
                <motion.div
                  style={{ y: floatingMobileY }}
                  className="pointer-events-none hidden lg:block absolute -bottom-10 right-8 w-56 overflow-hidden rounded-2xl border border-white/20 bg-[#141418] p-1.5 shadow-[0_30px_80px_rgba(0,0,0,0.75)]"
                >
                  <div className="relative aspect-[9/16] w-full overflow-hidden rounded-xl">
                    <Image
                      src="/projects/imprint-mobile.png"
                      alt="IMPRINT Mobile Thermal Receipt Preview"
                      fill
                      sizes="240px"
                      className="object-cover object-top"
                    />
                  </div>
                </motion.div>
              </div>
            </article>
          </Reveal>
        </div>
      )}

      {/* =====================================================================
          STAGE 02 & 03 — HEALTHITUDE & TICKETIFY (ASYMMETRIC EDITORIAL SPREAD)
         ===================================================================== */}
      <div className="mx-auto max-w-6xl px-5 pb-24 sm:px-8 sm:pb-32 space-y-24">
        {healthitude && (
          <Reveal>
            <article className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <Link href={`/work/${healthitude.slug}`} className="block">
                  <ProjectVisual project={healthitude} />
                </Link>
              </div>
              <div className="lg:col-span-5 space-y-5 relative">
                <span
                  aria-hidden="true"
                  className="pointer-events-none font-serif-display text-8xl leading-none text-[var(--ink)] opacity-[0.06] select-none block -mb-8"
                >
                  02
                </span>
                <div className="flex items-center gap-2.5 font-mono-tech text-xs text-[var(--ink-subtle)]">
                  <span className="text-[var(--accent)]">{healthitude.index}</span>
                  <span>/</span>
                  <span className="uppercase tracking-wider">{healthitude.category}</span>
                </div>
                <h3 className="font-serif-display text-4xl sm:text-5xl text-[var(--ink)]">
                  <Link
                    href={`/work/${healthitude.slug}`}
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    {healthitude.title}
                  </Link>
                </h3>
                <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                  {healthitude.summary}
                </p>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/70 px-4 py-3 text-xs text-[var(--ink-muted)]">
                  <span className="font-mono-tech uppercase tracking-wider text-[var(--ink)]">
                    Collaborative ·{' '}
                  </span>
                  Doctor–Patient clinical API, verified provider discovery &amp; Break-Glass audit logs.
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {healthitude.techStack.slice(0, 5).map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-muted)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/work/${healthitude.slug}`}
                  className="group inline-flex items-center gap-2 pt-1 text-sm font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                >
                  <span>Explore Clinical Architecture</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </article>
          </Reveal>
        )}

        {ticketify && (
          <Reveal>
            <article className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-5 lg:order-1 space-y-5 relative">
                <span
                  aria-hidden="true"
                  className="pointer-events-none font-serif-display text-8xl leading-none text-[var(--ink)] opacity-[0.06] select-none block -mb-8"
                >
                  03
                </span>
                <div className="flex items-center gap-2.5 font-mono-tech text-xs text-[var(--ink-subtle)]">
                  <span className="text-[var(--accent)]">{ticketify.index}</span>
                  <span>/</span>
                  <span className="uppercase tracking-wider">{ticketify.category}</span>
                </div>
                <h3 className="font-serif-display text-4xl sm:text-5xl text-[var(--ink)]">
                  <Link
                    href={`/work/${ticketify.slug}`}
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    {ticketify.title}
                  </Link>
                </h3>
                <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                  {ticketify.summary}
                </p>
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/70 px-4 py-3 text-xs text-[var(--ink-muted)]">
                  <span className="font-mono-tech uppercase tracking-wider text-[var(--ink)]">
                    Collaborative ·{' '}
                  </span>
                  Next.js 16 + Payload CMS 4 campus ticketing, scannable QR tickets &amp; waitlist promotion.
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {ticketify.techStack.slice(0, 5).map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-muted)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/work/${ticketify.slug}`}
                  className="group inline-flex items-center gap-2 pt-1 text-sm font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                >
                  <span>Read Case Study</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>
              <div className="lg:col-span-7 lg:order-2">
                <Link href={`/work/${ticketify.slug}`} className="block">
                  <ProjectVisual project={ticketify} />
                </Link>
              </div>
            </article>
          </Reveal>
        )}
      </div>

      {/* =====================================================================
          STAGE 04 — VATAR LIFESTYLE BY SOFT (THEATRICAL FULL-BLEED DARK STAGE)
         ===================================================================== */}
      {vatar && (
        <div className="relative border-y border-white/10 bg-[#09090B] py-24 text-[#F4F3EF] sm:py-32 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-32 left-1/4 h-96 w-96 rounded-full bg-amber-500 opacity-15 blur-[140px]"
          />
          <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 space-y-10">
            <Reveal>
              <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7 space-y-3">
                  <div className="flex items-center gap-3 font-mono-tech text-xs">
                    <span className="text-amber-400">{vatar.index}</span>
                    <span className="text-white/30">/</span>
                    <span className="uppercase tracking-wider text-white/60">
                      {vatar.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-0.5 text-[10px] text-emerald-300">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
                      LIVE IN PRODUCTION
                    </span>
                  </div>
                  <h3 className="font-serif-display text-4xl sm:text-6xl text-white">
                    {vatar.title}
                  </h3>
                  <p className="max-w-2xl text-sm leading-relaxed text-white/70 sm:text-base">
                    {vatar.summary}
                  </p>
                </div>
                <div className="lg:col-span-5 flex flex-wrap items-center gap-3 lg:justify-end">
                  <Link
                    href={`/work/${vatar.slug}`}
                    className="rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#09090B] transition-transform hover:-translate-y-0.5"
                  >
                    Read Case Study →
                  </Link>
                  {vatar.liveUrl && (
                    <a
                      href={vatar.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="rounded-full border border-white/20 px-5 py-3 font-mono-tech text-xs uppercase tracking-wider text-white/85 hover:border-amber-400 hover:text-amber-300 transition-colors"
                    >
                      Visit Live Site ↗
                    </a>
                  )}
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <Link href={`/work/${vatar.slug}`} className="block">
                <ProjectVisual project={vatar} />
              </Link>
            </Reveal>
          </div>
        </div>
      )}

      {/* =====================================================================
          STAGE 05 — BIG OLA MARKETPLACE (DISTRIBUTED ARCHITECTURE CENTERPIECE)
         ===================================================================== */}
      {bigola && (
        <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
          <Reveal>
            <article className="grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <Link href={`/work/${bigola.slug}`} className="block">
                  <ProjectVisual project={bigola} />
                </Link>
              </div>
              <div className="lg:col-span-5 space-y-5">
                <div className="flex items-center gap-2.5 font-mono-tech text-xs text-[var(--ink-subtle)]">
                  <span className="text-[var(--accent)]">{bigola.index}</span>
                  <span>/</span>
                  <span className="uppercase tracking-wider">{bigola.category}</span>
                </div>
                <h3 className="font-serif-display text-4xl sm:text-5xl text-[var(--ink)]">
                  <Link
                    href={`/work/${bigola.slug}`}
                    className="hover:text-[var(--accent)] transition-colors"
                  >
                    {bigola.title}
                  </Link>
                </h3>
                <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                  {bigola.summary}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {bigola.techStack.slice(0, 6).map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-muted)]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <Link
                  href={`/work/${bigola.slug}`}
                  className="group inline-flex items-center gap-2 pt-1 text-sm font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                >
                  <span>Inspect Monorepo Architecture</span>
                  <span className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </div>
            </article>
          </Reveal>
        </div>
      )}
    </section>
  );
}
