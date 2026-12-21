'use client';

import Link from 'next/link';
import { Project } from '@/data/projects';
import ProjectVisual from './ProjectVisual';
import Reveal from './Reveal';

interface LiveAppsShowcaseProps {
  projects: Project[];
}

export default function LiveAppsShowcase({ projects }: LiveAppsShowcaseProps) {
  if (projects.length === 0) return null;

  return (
    <section className="mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
      <Reveal>
        <div className="mb-14 flex flex-col justify-between gap-6 border-b border-[var(--border)] pb-8 md:flex-row md:items-end">
          <div className="space-y-3">
            <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[var(--accent)]">
              03 / Live Deployed Web &amp; Mobile Apps
            </p>
            <h2 className="font-serif-display text-4xl leading-[0.98] text-[var(--ink)] sm:text-5xl">
              Shipped &amp; live{' '}
              <span className="italic text-[var(--ink-muted)]">in the wild.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--ink-muted)]">
            Hospitality, SaaS landing pages, analytics dashboards, e-commerce, and
            community websites — all deployed live and ready to explore.
          </p>
        </div>
      </Reveal>

      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {projects.map((project, idx) => (
          <Reveal key={project.slug} delay={idx * 0.04}>
            <article className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)]/45 p-4 sm:p-5 transition-all duration-300 hover:border-[var(--border-strong)] hover:bg-[var(--surface)]/75">
              <div className="space-y-4">
                <Link href={`/work/${project.slug}`} className="block">
                  <ProjectVisual project={project} aspect="card" />
                </Link>

                <div className="space-y-2">
                  <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-subtle)]">
                    <span>
                      <span className="text-[var(--accent)]">{project.index}</span> ·{' '}
                      {project.category}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[var(--emerald)]">
                      <span className="h-1.5 w-1.5 rounded-full bg-[var(--emerald)]" />
                      Live
                    </span>
                  </div>

                  <h3 className="font-serif-display text-2xl sm:text-3xl text-[var(--ink)]">
                    <Link
                      href={`/work/${project.slug}`}
                      className="hover:text-[var(--accent)] transition-colors"
                    >
                      {project.title}
                    </Link>
                  </h3>

                  <p className="text-xs leading-relaxed text-[var(--ink-muted)] line-clamp-2">
                    {project.summary}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4 font-mono-tech text-[11px]">
                <Link
                  href={`/work/${project.slug}`}
                  className="text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                >
                  Case Study →
                </Link>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] px-3 py-1 text-[10px] uppercase tracking-wider text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <span>Visit Live</span>
                    <span>↗</span>
                  </a>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}
