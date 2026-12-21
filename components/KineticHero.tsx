'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useReducedMotion,
} from 'framer-motion';
import HeroCanvas from './HeroCanvas';
import MagneticButton from './MagneticButton';
import { siteConfig } from '@/data/site';
import { projects } from '@/data/projects';

const roles = [
  'Full-Stack Product Engineer',
  'Distributed Systems Architect',
  'Creative UI & Motion Engineer',
  'SaaS & Fintech Builder',
];

export default function KineticHero() {
  const containerRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();
  const [roleIndex, setRoleIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const headlineY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : 90]);
  const headlineOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);
  const cardY = useTransform(scrollYProgress, [0, 1], [0, prefersReduced ? 0 : -45]);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3200);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative flex min-h-[92vh] flex-col justify-between overflow-hidden border-b border-[var(--border)] pt-24 pb-12 sm:pt-32 sm:pb-16"
    >
      <HeroCanvas />

      {/* Subtle architectural ambient warmth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 right-[-10%] h-[540px] w-[540px] rounded-full opacity-[0.09] blur-[120px]"
        style={{ backgroundColor: 'var(--accent)' }}
      />

      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-between px-5 sm:px-8">
        {/* Top Live Status Rail */}
        <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-5 font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--ink-muted)]">
          <div className="inline-flex items-center gap-2.5">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--emerald)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--emerald)]" />
            </span>
            <span className="text-[var(--ink)]">{siteConfig.availability}</span>
          </div>
          <div className="flex items-center gap-4">
            <span>{siteConfig.remoteStatus}</span>
            <span className="hidden text-[var(--ink-subtle)] sm:inline">·</span>
            <span className="hidden text-[var(--ink-subtle)] sm:inline">
              {projects.length} SHIPPED SYSTEMS
            </span>
          </div>
        </div>

        {/* Center Kinetic Display Composition */}
        <div className="my-auto grid gap-12 py-12 lg:grid-cols-12 lg:items-end lg:py-16">
          <motion.div
            style={{ y: headlineY, opacity: headlineOpacity }}
            className="lg:col-span-8 space-y-6"
          >
            {/* Dynamic Masked Role Switcher */}
            <div className="h-6 overflow-hidden">
              <AnimatePresence mode="wait">
                <motion.p
                  key={roles[roleIndex]}
                  initial={prefersReduced ? false : { y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={prefersReduced ? undefined : { y: -20, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[var(--accent)]"
                >
                  {roles[roleIndex]}
                </motion.p>
              </AnimatePresence>
            </div>

            <h1 className="font-serif-display text-[clamp(3.6rem,9.5vw,7.8rem)] leading-[0.89] tracking-tight text-[var(--ink)]">
              Adewale
              <br />
              <span className="italic text-[var(--ink-muted)]">Peter Tomiwa</span>
            </h1>

            <p className="max-w-2xl text-lg leading-relaxed text-[var(--ink-muted)] sm:text-xl">
              I design, architect, and ship high-craft web products, SaaS tools,
              multi-portal marketplaces, and intelligent backend systems — turning
              complex requirements into unmistakable digital experiences.
            </p>

            {/* Magnetic CTAs */}
            <div className="flex flex-wrap items-center gap-4 pt-3">
              <MagneticButton>
                <Link
                  href="/work"
                  data-cursor="EXPLORE WORK →"
                  className="group inline-flex items-center gap-3 rounded-full bg-[var(--ink)] px-7 py-4 text-sm font-semibold text-[var(--bg)] transition-colors hover:bg-[var(--accent)] hover:text-white"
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
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/75 px-7 py-4 text-sm font-medium text-[var(--ink)] backdrop-blur-sm transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                >
                  Start a Collaboration
                </Link>
              </MagneticButton>

              <Link
                href="/resume"
                className="inline-flex items-center gap-1.5 px-3 py-2 font-mono-tech text-xs uppercase tracking-[0.15em] text-[var(--ink-muted)] transition-colors hover:text-[var(--ink)]"
              >
                Resume ↗
              </Link>
            </div>
          </motion.div>

          {/* Right Parallax Interactive Telemetry Card */}
          <motion.div style={{ y: cardY }} className="lg:col-span-4">
            <div className="rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)]/85 p-6 backdrop-blur-md space-y-5 shadow-xl">
              <div className="flex items-center justify-between border-b border-[var(--border)] pb-3 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
                <span>Live Studio Spec</span>
                <span className="text-[var(--accent)]">● ACTIVE</span>
              </div>

              <div className="space-y-3">
                {[
                  { label: 'Flagship Systems', value: '04 Case Studies' },
                  { label: 'Core Stack', value: 'Next.js · TS · PostgreSQL' },
                  { label: 'Backend & Queues', value: 'Fastify · FastAPI · BullMQ' },
                  { label: 'Security Craft', value: 'RLS · TOTP 2FA · AES-256' },
                ].map((row) => (
                  <div
                    key={row.label}
                    className="flex items-baseline justify-between gap-3 border-b border-[var(--border)]/60 pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-subtle)]">
                      {row.label}
                    </span>
                    <span className="text-xs font-medium text-[var(--ink)] text-right">
                      {row.value}
                    </span>
                  </div>
                ))}
              </div>

              <button
                type="button"
                onClick={() => window.dispatchEvent(new CustomEvent('open-command-palette'))}
                className="flex w-full items-center justify-between rounded-xl border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2.5 font-mono-tech text-[11px] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)] cursor-pointer"
              >
                <span>Quick Jump / Search</span>
                <kbd className="rounded border border-[var(--border-strong)] px-1.5 py-0.5 text-[10px]">
                  ⌘K
                </kbd>
              </button>
            </div>
          </motion.div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="flex items-center justify-between pt-4 font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[var(--ink-subtle)]">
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
