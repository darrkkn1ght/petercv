'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  projects,
  projectCategories,
  ProjectCategory,
  Project,
} from '@/data/projects';
import ProjectVisual from '@/components/ProjectVisual';
import Reveal from '@/components/Reveal';

type ViewMode = 'editorial' | 'index';

export default function WorkPage() {
  const [selectedCategory, setSelectedCategory] = useState<'All' | ProjectCategory>('All');
  const [query, setQuery] = useState('');
  const [viewMode, setViewMode] = useState<ViewMode>('editorial');

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((project) => {
      const matchesCategory =
        selectedCategory === 'All' || project.category === selectedCategory;
      const matchesQuery =
        !q ||
        project.title.toLowerCase().includes(q) ||
        project.subtitle.toLowerCase().includes(q) ||
        project.summary.toLowerCase().includes(q) ||
        project.category.toLowerCase().includes(q) ||
        project.techStack.some((t) => t.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [selectedCategory, query]);

  const flagships = filtered.filter((p) => p.tier === 'flagship');
  const featured = filtered.filter((p) => p.tier === 'featured');
  const archive = filtered.filter((p) => p.tier === 'archive');

  const renderTierBadge = (tier: Project['tier']) => {
    if (tier === 'flagship') {
      return (
        <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--accent)]">
          Flagship
        </span>
      );
    }
    if (tier === 'featured') {
      return (
        <span className="rounded-full border border-[var(--border-strong)] px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
          Systems &amp; Product
        </span>
      );
    }
    return (
      <span className="rounded-full border border-[var(--border)] px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-subtle)]">
        Earlier Work
      </span>
    );
  };

  return (
    <main className="mx-auto max-w-6xl px-5 pt-28 pb-24 sm:px-8 sm:pt-36 sm:pb-32">
      {/* Editorial Header */}
      <header className="border-b border-[var(--border)] pb-10">
        <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
          Selected Archive · {projects.length} Projects
        </p>
        <div className="mt-3 grid gap-6 lg:grid-cols-12 lg:items-end">
          <h1 className="lg:col-span-7 font-serif-display text-5xl leading-[0.98] text-[var(--ink)] sm:text-6xl md:text-7xl">
            Work &amp;{' '}
            <span className="italic text-[var(--ink-muted)]">Case Studies.</span>
          </h1>
          <p className="lg:col-span-5 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            A curated catalog spanning SaaS studios, healthcare clinical systems,
            distributed commerce architectures, automation suites, and earlier web
            &amp; mobile products.
          </p>
        </div>
      </header>

      {/* Filter, Search & View Controls */}
      <section
        aria-label="Project filters"
        className="sticky top-16 z-30 -mx-5 border-b border-[var(--border)] bg-[var(--bg)]/90 px-5 py-4 backdrop-blur-md sm:-mx-8 sm:px-8"
      >
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          {/* Category Pills */}
          <div className="flex flex-wrap gap-1.5">
            {projectCategories.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setSelectedCategory(category)}
                  className={`rounded-full px-3.5 py-1.5 font-mono-tech text-[11px] transition-colors cursor-pointer ${
                    active
                      ? 'bg-[var(--ink)] text-[var(--bg)] font-medium'
                      : 'border border-[var(--border)] bg-[var(--surface)]/60 text-[var(--ink-muted)] hover:border-[var(--border-strong)] hover:text-[var(--ink)]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Search & View Switch */}
          <div className="flex items-center gap-2.5">
            <div className="relative flex-1 lg:w-56">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[var(--ink-subtle)]"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search stack or project..."
                aria-label="Search projects"
                className="w-full rounded-full border border-[var(--border)] bg-[var(--surface)] py-1.5 pl-9 pr-3 text-xs text-[var(--ink)] placeholder:text-[var(--ink-subtle)] focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            <div
              className="inline-flex rounded-full border border-[var(--border)] bg-[var(--surface)] p-0.5 font-mono-tech text-[11px]"
              role="group"
              aria-label="View mode"
            >
              <button
                type="button"
                onClick={() => setViewMode('editorial')}
                className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                  viewMode === 'editorial'
                    ? 'bg-[var(--ink)] text-[var(--bg)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                Editorial
              </button>
              <button
                type="button"
                onClick={() => setViewMode('index')}
                className={`rounded-full px-3 py-1 transition-colors cursor-pointer ${
                  viewMode === 'index'
                    ? 'bg-[var(--ink)] text-[var(--bg)]'
                    : 'text-[var(--ink-muted)] hover:text-[var(--ink)]'
                }`}
              >
                Index
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Results */}
      {filtered.length === 0 ? (
        <div className="py-24 text-center space-y-4">
          <p className="font-serif-display text-3xl text-[var(--ink)]">
            No matching projects found.
          </p>
          <p className="text-sm text-[var(--ink-muted)]">
            Try clearing your search or switching back to all categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('All');
              setQuery('');
            }}
            className="rounded-full border border-[var(--border-strong)] px-5 py-2 font-mono-tech text-xs text-[var(--ink)] hover:border-[var(--accent)] cursor-pointer"
          >
            Reset Filters
          </button>
        </div>
      ) : viewMode === 'index' ? (
        /* ===============================================================
           COMPACT INDEX TABLE MODE
           =============================================================== */
        <section className="pt-10">
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b border-[var(--border)] font-mono-tech text-[11px] uppercase tracking-wider text-[var(--ink-subtle)]">
                  <th className="py-3 pr-4">No.</th>
                  <th className="py-3 pr-4">Project</th>
                  <th className="hidden py-3 pr-4 md:table-cell">Category</th>
                  <th className="hidden py-3 pr-4 lg:table-cell">Stack</th>
                  <th className="py-3 pr-4">Tier</th>
                  <th className="py-3 text-right">Open</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[var(--border)]">
                {filtered.map((project) => (
                  <tr
                    key={project.slug}
                    className="group transition-colors hover:bg-[var(--surface)]/60"
                  >
                    <td className="py-4 pr-4 font-mono-tech text-xs text-[var(--accent)]">
                      {project.index}
                    </td>
                    <td className="py-4 pr-4">
                      <Link
                        href={`/work/${project.slug}`}
                        className="block font-medium text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors"
                      >
                        {project.title}
                      </Link>
                      <span className="block text-xs text-[var(--ink-muted)] line-clamp-1">
                        {project.subtitle}
                      </span>
                    </td>
                    <td className="hidden py-4 pr-4 font-mono-tech text-xs text-[var(--ink-muted)] md:table-cell">
                      {project.category}
                    </td>
                    <td className="hidden py-4 pr-4 lg:table-cell">
                      <div className="flex flex-wrap gap-1">
                        {project.techStack.slice(0, 3).map((t) => (
                          <span
                            key={t}
                            className="rounded border border-[var(--border)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--ink-muted)]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </td>
                    <td className="py-4 pr-4">{renderTierBadge(project.tier)}</td>
                    <td className="py-4 text-right font-mono-tech text-xs">
                      <Link
                        href={`/work/${project.slug}`}
                        className="text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                      >
                        Case Study →
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ) : (
        /* ===============================================================
           EDITORIAL SHOWCASE MODE (HIERARCHICAL BY TIER)
           =============================================================== */
        <div className="space-y-24 pt-14">
          {/* TIER 1: FLAGSHIP CASE STUDIES */}
          {flagships.length > 0 && (
            <section className="space-y-12">
              <div className="flex items-baseline justify-between border-b border-[var(--border)] pb-4">
                <h2 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                  Flagship Case Studies ({flagships.length})
                </h2>
                <span className="font-mono-tech text-[11px] text-[var(--ink-subtle)]">
                  Full Architecture &amp; Engineering Breakdown
                </span>
              </div>

              <div className="space-y-16">
                {flagships.map((project, idx) => (
                  <Reveal key={project.slug} delay={idx * 0.04}>
                    <article className="grid gap-8 lg:grid-cols-12 lg:items-center">
                      <div className="lg:col-span-7">
                        <Link href={`/work/${project.slug}`} className="block">
                          <ProjectVisual project={project} priority={idx === 0} />
                        </Link>
                      </div>
                      <div className="lg:col-span-5 space-y-4">
                        <div className="flex items-center gap-2.5 font-mono-tech text-xs text-[var(--ink-subtle)]">
                          <span className="text-[var(--accent)]">{project.index}</span>
                          <span>·</span>
                          <span>{project.category}</span>
                          <span>·</span>
                          <span>{project.year}</span>
                        </div>
                        <h3 className="font-serif-display text-3xl text-[var(--ink)] sm:text-4xl">
                          <Link
                            href={`/work/${project.slug}`}
                            className="hover:text-[var(--accent)] transition-colors"
                          >
                            {project.title}
                          </Link>
                        </h3>
                        <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                          {project.summary}
                        </p>
                        <div className="flex flex-wrap gap-1.5">
                          {project.techStack.slice(0, 5).map((t) => (
                            <span
                              key={t}
                              className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono-tech text-[11px] text-[var(--ink-muted)]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <div className="flex items-center gap-5 pt-2">
                          <Link
                            href={`/work/${project.slug}`}
                            className="text-sm font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                          >
                            Read Case Study →
                          </Link>
                          {project.liveUrl && (
                            <a
                              href={project.liveUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="font-mono-tech text-xs text-[var(--ink-muted)] hover:text-[var(--ink)]"
                            >
                              Live ↗
                            </a>
                          )}
                        </div>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {/* TIER 2: SYSTEMS, PLATFORMS & SPECIALIZED PRODUCTS */}
          {featured.length > 0 && (
            <section className="space-y-10">
              <div className="flex items-baseline justify-between border-b border-[var(--border)] pb-4">
                <h2 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--ink)]">
                  Systems, Automation &amp; Specialized Products ({featured.length})
                </h2>
                <span className="font-mono-tech text-[11px] text-[var(--ink-subtle)]">
                  Production Engineering
                </span>
              </div>

              <div className="grid gap-10 md:grid-cols-2">
                {featured.map((project, idx) => (
                  <Reveal key={project.slug} delay={idx * 0.04}>
                    <article className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)]/45 p-5 sm:p-6 space-y-5">
                      <div className="space-y-5">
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
                          <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                            {project.summary}
                          </p>
                        </div>
                      </div>

                      <div className="space-y-4 pt-2">
                        <div className="flex flex-wrap gap-1.5">
                          {project.techStack.slice(0, 4).map((t) => (
                            <span
                              key={t}
                              className="rounded border border-[var(--border)] bg-[var(--bg)] px-2 py-0.5 font-mono-tech text-[10px] text-[var(--ink-muted)]"
                            >
                              {t}
                            </span>
                          ))}
                        </div>
                        <Link
                          href={`/work/${project.slug}`}
                          className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                        >
                          <span>Inspect System</span>
                          <span>→</span>
                        </Link>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </section>
          )}

          {/* TIER 3: SELECTED EARLIER WORK */}
          {archive.length > 0 && (
            <section className="space-y-8">
              <div className="flex items-baseline justify-between border-b border-[var(--border)] pb-4">
                <h2 className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                  Selected Earlier Web &amp; Mobile Work ({archive.length})
                </h2>
                <span className="font-mono-tech text-[11px] text-[var(--ink-subtle)]">
                  Foundational Shipped Apps
                </span>
              </div>

              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {archive.map((project, idx) => (
                  <Reveal key={project.slug} delay={idx * 0.03}>
                    <article className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)]/30 p-4 space-y-4">
                      <div className="space-y-4">
                        <Link href={`/work/${project.slug}`} className="block">
                          <ProjectVisual project={project} aspect="card" />
                        </Link>
                        <div className="space-y-1.5">
                          <div className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-subtle)]">
                            {project.index} · {project.category}
                          </div>
                          <h3 className="font-serif-display text-2xl text-[var(--ink)]">
                            <Link
                              href={`/work/${project.slug}`}
                              className="hover:text-[var(--accent)] transition-colors"
                            >
                              {project.title}
                            </Link>
                          </h3>
                          <p className="text-xs leading-relaxed text-[var(--ink-muted)]">
                            {project.summary}
                          </p>
                        </div>
                      </div>
                      <div className="flex items-center justify-between border-t border-[var(--border)] pt-3 font-mono-tech text-[11px]">
                        <Link
                          href={`/work/${project.slug}`}
                          className="text-[var(--ink)] hover:text-[var(--accent)]"
                        >
                          Details →
                        </Link>
                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-[var(--ink-muted)] hover:text-[var(--ink)]"
                          >
                            Live ↗
                          </a>
                        )}
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            </section>
          )}
        </div>
      )}
    </main>
  );
}
