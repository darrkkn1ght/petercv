'use client';

import { useRef } from 'react';
import Link from 'next/link';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { Project } from '@/data/projects';
import ProjectVisual from './ProjectVisual';

interface HorizontalShowcaseProps {
  projects: Project[];
}

export default function HorizontalShowcase({ projects }: HorizontalShowcaseProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReduced = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end'],
  });

  // Translate smoothly across cards on desktop
  const x = useTransform(
    scrollYProgress,
    [0, 1],
    ['0%', prefersReduced ? '0%' : `-${Math.max(0, (projects.length - 1.45) * 28)}%`]
  );

  return (
    <section
      ref={sectionRef}
      className="relative border-b border-[var(--border)] bg-[var(--surface)]/45"
    >
      {/* Desktop: Sticky Scroll-Driven Horizontal Track */}
      <div className="relative z-20 hidden lg:block" style={{ height: `${projects.length * 62}vh` }}>
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div className="mx-auto w-full max-w-6xl px-8 mb-8 flex items-end justify-between">
            <div className="space-y-2">
              <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                02 / Systems, Commerce &amp; Automation Suite
              </p>
              <h2 className="font-serif-display text-5xl text-[var(--ink)]">
                Scroll across the{' '}
                <span className="italic text-[var(--ink-muted)]">engineering catalog.</span>
              </h2>
            </div>
            <Link
              href="/work"
              className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
            >
              Open Full Directory →
            </Link>
          </div>

          <motion.div
            style={{ x }}
            className="flex gap-8 pl-[max(2rem,calc((100vw-72rem)/2+2rem))] pr-16"
          >
            {projects.map((project) => (
              <article
                key={project.slug}
                className="w-[540px] shrink-0 rounded-3xl border border-[var(--border-strong)] bg-[var(--bg)] p-6 space-y-5 shadow-lg"
              >
                <Link href={`/work/${project.slug}`} className="block">
                  <ProjectVisual project={project} aspect="card" />
                </Link>
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between font-mono-tech text-[11px] text-[var(--ink-subtle)]">
                    <span>
                      <span className="text-[var(--accent)]">{project.index}</span> ·{' '}
                      {project.category}
                    </span>
                    <span>{project.year}</span>
                  </div>
                  <h3 className="font-serif-display text-3xl text-[var(--ink)]">
                    <Link
                      href={`/work/${project.slug}`}
                      className="hover:text-[var(--accent)] transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--ink-muted)] line-clamp-2">
                    {project.summary}
                  </p>
                  <div className="flex items-center justify-between pt-2">
                    <div className="flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 3).map((t) => (
                        <span
                          key={t}
                          className="rounded border border-[var(--border)] bg-[var(--surface)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--ink-muted)]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <Link
                      href={`/work/${project.slug}`}
                      className="font-mono-tech text-xs font-medium text-[var(--ink)] hover:text-[var(--accent)]"
                    >
                      Inspect →
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </motion.div>
        </div>
      </div>

      {/* Mobile / Tablet: Clean Horizontal Snap Carousel */}
      <div className="relative z-20 px-5 py-20 lg:hidden">
        <div className="mb-8 space-y-2">
          <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
            02 / Systems &amp; Automation Suite
          </p>
          <h2 className="font-serif-display text-4xl text-[var(--ink)]">
            Engineering{' '}
            <span className="italic text-[var(--ink-muted)]">catalog.</span>
          </h2>
        </div>

        <div className="flex gap-5 overflow-x-auto pb-4 snap-x snap-mandatory">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="w-[86vw] max-w-md shrink-0 snap-start rounded-2xl border border-[var(--border-strong)] bg-[var(--bg)] p-5 space-y-4"
            >
              <Link href={`/work/${project.slug}`} className="block">
                <ProjectVisual project={project} aspect="card" />
              </Link>
              <div className="space-y-2">
                <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent)]">
                  {project.index} · {project.category}
                </div>
                <h3 className="font-serif-display text-2xl text-[var(--ink)]">
                  {project.title}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--ink-muted)] line-clamp-2">
                  {project.summary}
                </p>
                <Link
                  href={`/work/${project.slug}`}
                  className="inline-block pt-1 font-mono-tech text-xs text-[var(--ink)]"
                >
                  Inspect System →
                </Link>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
