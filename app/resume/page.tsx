'use client';

import Link from 'next/link';
import { siteConfig, techMatrix, timeline } from '@/data/site';
import { flagshipProjects, featuredProjects } from '@/data/projects';

export default function ResumePage() {
  const handlePrint = () => {
    window.print();
  };

  const selectedResumeProjects = [
    ...flagshipProjects,
    ...featuredProjects.slice(0, 2),
  ];

  return (
    <main className="mx-auto max-w-4xl px-5 pt-28 pb-24 sm:px-8 sm:pt-36">
      {/* Top Action Bar (Hidden in Print) */}
      <div className="no-print mb-8 flex flex-wrap items-center justify-between gap-4">
        <Link
          href="/"
          className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors"
        >
          ← Back to Headquarters
        </Link>
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handlePrint}
            className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[var(--bg)] transition-transform hover:-translate-y-0.5 cursor-pointer"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <polyline points="6 9 6 2 18 2 18 9" />
              <path d="M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2" />
              <rect x="6" y="14" width="12" height="8" />
            </svg>
            <span>Print / Save as PDF</span>
          </button>
        </div>
      </div>

      {/* Printable Resume Sheet */}
      <article className="print-reset rounded-3xl border border-[var(--border-strong)] bg-[var(--surface-elevated)] p-7 sm:p-12 space-y-10 shadow-sm">
        {/* Header */}
        <header className="border-b border-[var(--border)] pb-7">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h1 className="font-serif-display text-4xl sm:text-5xl text-[var(--ink)]">
                {siteConfig.name}
              </h1>
              <p className="mt-1 font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                {siteConfig.title}
              </p>
            </div>
            <div className="space-y-1 font-mono-tech text-xs text-[var(--ink-muted)] sm:text-right">
              <div>{siteConfig.email}</div>
              <div>{siteConfig.phone}</div>
              <div>{siteConfig.remoteStatus}</div>
              <div>github.com/darrkkn1ght</div>
            </div>
          </div>
        </header>

        {/* Professional Summary */}
        <section className="space-y-2.5">
          <h2 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            Professional Summary
          </h2>
          <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
            Full-Stack Product Engineer specializing in designing, architecting, and shipping
            production web applications, SaaS tools, multi-portal commerce platforms, and
            secure backend APIs. Experienced across Next.js, React, TypeScript, Node.js
            (Fastify/Express), Python (FastAPI/Django), PostgreSQL (Neon/Supabase/Prisma),
            Upstash Redis, and automated testing (Playwright/Vitest). Focused on clean system
            architecture, security by default, and refined user experience.
          </p>
        </section>

        {/* Technical Skills */}
        <section className="space-y-4">
          <h2 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            Technical Skills
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {techMatrix.map((col) => (
              <div key={col.group} className="space-y-1">
                <h3 className="text-xs font-semibold uppercase tracking-wider text-[var(--ink)]">
                  {col.group}
                </h3>
                <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                  {col.items.join(' · ')}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Experience & Leadership */}
        <section className="space-y-5">
          <h2 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            Experience &amp; Leadership
          </h2>
          <div className="space-y-6">
            {timeline
              .filter((t) => t.type !== 'education')
              .map((item) => (
                <div key={`${item.organization}-${item.period}`} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <h3 className="text-base font-semibold text-[var(--ink)]">
                      {item.role} —{' '}
                      <span className="font-normal text-[var(--ink-muted)]">
                        {item.organization}
                      </span>
                    </h3>
                    <span className="font-mono-tech text-xs text-[var(--ink-subtle)]">
                      {item.period}
                    </span>
                  </div>
                  <ul className="space-y-1 text-xs leading-relaxed text-[var(--ink-muted)]">
                    {item.highlights.map((h) => (
                      <li key={h} className="flex gap-2">
                        <span className="text-[var(--accent)]">•</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
          </div>
        </section>

        {/* Selected Projects */}
        <section className="space-y-4">
          <h2 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            Selected Projects
          </h2>
          <div className="space-y-4">
            {selectedResumeProjects.map((project) => (
              <div key={project.slug} className="space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div className="text-sm font-semibold text-[var(--ink)]">
                    <Link
                      href={`/work/${project.slug}`}
                      className="hover:text-[var(--accent)] transition-colors"
                    >
                      {project.title}
                    </Link>
                    <span className="ml-2 font-normal text-xs text-[var(--ink-muted)]">
                      ({project.role})
                    </span>
                  </div>
                  <span className="font-mono-tech text-[11px] text-[var(--ink-subtle)]">
                    {project.techStack.slice(0, 4).join(' · ')}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                  {project.summary}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Education */}
        <section className="space-y-3 border-t border-[var(--border)] pt-6">
          <h2 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
            Education
          </h2>
          {timeline
            .filter((t) => t.type === 'education')
            .map((edu) => (
              <div key={edu.organization} className="space-y-1">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-[var(--ink)]">
                    {edu.role} — {edu.organization}
                  </h3>
                  <span className="font-mono-tech text-xs text-[var(--ink-subtle)]">
                    {edu.period}
                  </span>
                </div>
                <p className="text-xs text-[var(--ink-muted)]">{edu.highlights[0]}</p>
              </div>
            ))}
        </section>
      </article>
    </main>
  );
}
