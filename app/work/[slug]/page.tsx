import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { projects, getProjectBySlug } from '@/data/projects';
import ProjectVisual from '@/components/ProjectVisual';
import Reveal from '@/components/Reveal';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return { title: 'Project Not Found' };

  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
    openGraph: {
      title: `${project.title} · Adewale Peter Tomiwa`,
      description: project.summary,
      type: 'article',
    },
  };
}

export default async function ProjectCaseStudyPage({ params }: PageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = projects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? projects[currentIndex - 1] : projects[projects.length - 1];
  const nextProject = currentIndex < projects.length - 1 ? projects[currentIndex + 1] : projects[0];

  const related = projects
    .filter((p) => p.slug !== project.slug && p.category === project.category)
    .slice(0, 2);

  return (
    <main className="mx-auto max-w-5xl px-5 pt-28 pb-24 sm:px-8 sm:pt-36 sm:pb-32">
      {/* Back breadcrumb */}
      <div className="mb-10 flex items-center justify-between font-mono-tech text-xs text-[var(--ink-muted)]">
        <Link
          href="/work"
          className="inline-flex items-center gap-2 hover:text-[var(--ink)] transition-colors"
        >
          <span>←</span>
          <span>Back to Work Directory</span>
        </Link>
        <span>
          Case Study {project.index} / {String(projects.length).padStart(2, '0')}
        </span>
      </div>

      {/* 01. Editorial Introduction */}
      <header className="space-y-6 border-b border-[var(--border)] pb-10">
        <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs uppercase tracking-[0.16em]">
          <span className="text-[var(--accent)]">{project.category}</span>
          <span className="text-[var(--ink-subtle)]">·</span>
          <span className="text-[var(--ink-muted)]">{project.year}</span>
          <span className="text-[var(--ink-subtle)]">·</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-2.5 py-0.5 text-[10px] text-[var(--ink)]">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: project.accent }}
            />
            {project.status}
          </span>
        </div>

        <h1 className="font-serif-display text-5xl leading-[0.96] text-[var(--ink)] sm:text-6xl md:text-7xl">
          {project.title}
        </h1>

        <p className="max-w-3xl text-lg leading-relaxed text-[var(--ink-muted)] sm:text-xl">
          {project.subtitle} — {project.summary}
        </p>

        {/* Action Links */}
        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-semibold text-[var(--bg)] transition-transform hover:-translate-y-0.5"
            >
              <span>Visit Live Project</span>
              <span>↗</span>
            </a>
          )}
          {project.githubUrl && (
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-6 py-3 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <span>View Repository</span>
              <span>↗</span>
            </a>
          )}
        </div>
      </header>

      {/* Metadata Strip */}
      <section className="grid gap-6 border-b border-[var(--border)] py-7 sm:grid-cols-3">
        <div>
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
            Role
          </div>
          <div className="mt-1 text-sm font-medium text-[var(--ink)]">{project.role}</div>
        </div>
        <div>
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
            Key Highlights
          </div>
          <div className="mt-1 text-sm text-[var(--ink-muted)]">
            {project.highlights.join(' · ')}
          </div>
        </div>
        <div>
          <div className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
            Primary Stack
          </div>
          <div className="mt-1 font-mono-tech text-xs text-[var(--ink-muted)]">
            {project.techStack.slice(0, 4).join(', ')}
          </div>
        </div>
      </section>

      {/* Collaborative Attribution Callout */}
      {project.collaborationNote && (
        <div className="mt-8 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-5 text-sm leading-relaxed text-[var(--ink-muted)]">
          <div className="font-mono-tech text-[11px] uppercase tracking-[0.16em] text-[var(--accent)] mb-1.5">
            Collaboration &amp; Attribution Note
          </div>
          {project.collaborationNote}
        </div>
      )}

      {/* Hero Visual */}
      <section className="my-12">
        <ProjectVisual project={project} priority />
      </section>

      {/* 02. Problem & Purpose */}
      <Reveal>
        <section className="grid gap-10 border-t border-[var(--border)] py-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              01 / Context
            </p>
            <h2 className="mt-2 font-serif-display text-3xl text-[var(--ink)]">
              Problem &amp; Purpose
            </h2>
          </div>
          <div className="md:col-span-8 space-y-6 text-base leading-relaxed text-[var(--ink-muted)]">
            <div>
              <h3 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink)] mb-2">
                The Problem
              </h3>
              <p>{project.problem}</p>
            </div>
            <div>
              <h3 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink)] mb-2">
                Product Purpose
              </h3>
              <p>{project.purpose}</p>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 03. Role & Contributions */}
      <Reveal>
        <section className="grid gap-10 border-t border-[var(--border)] py-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              02 / Contributions
            </p>
            <h2 className="mt-2 font-serif-display text-3xl text-[var(--ink)]">
              What I Engineered
            </h2>
          </div>
          <div className="md:col-span-8">
            <ul className="space-y-4">
              {project.contributions.map((item, idx) => (
                <li
                  key={item}
                  className="flex gap-4 rounded-xl border border-[var(--border)] bg-[var(--surface)]/50 p-4 text-sm leading-relaxed text-[var(--ink-muted)]"
                >
                  <span className="font-mono-tech text-xs text-[var(--accent)] pt-0.5">
                    0{idx + 1}
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </Reveal>

      {/* 04. System Architecture */}
      <Reveal>
        <section className="grid gap-10 border-t border-[var(--border)] py-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              03 / Architecture
            </p>
            <h2 className="mt-2 font-serif-display text-3xl text-[var(--ink)]">
              System Topology
            </h2>
          </div>
          <div className="md:col-span-8 space-y-3">
            {project.architecture.map((layer, idx) => (
              <div
                key={layer.layer}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-semibold text-[var(--ink)]">
                    {idx + 1}. {layer.layer}
                  </span>
                  <span className="font-mono-tech text-[11px] text-[var(--accent)]">
                    {layer.tech}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {layer.detail}
                </p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* 05. Design Decisions & Core Features */}
      <Reveal>
        <section className="grid gap-10 border-t border-[var(--border)] py-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              04 / Craft &amp; Scope
            </p>
            <h2 className="mt-2 font-serif-display text-3xl text-[var(--ink)]">
              Decisions &amp; Features
            </h2>
          </div>
          <div className="md:col-span-8 space-y-8">
            <div>
              <h3 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink)] mb-3">
                Key Design &amp; Engineering Decisions
              </h3>
              <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                {project.designDecisions.map((d) => (
                  <li key={d} className="flex gap-2.5">
                    <span className="text-[var(--accent)]">▸</span>
                    <span>{d}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink)] mb-3">
                Core Features Implemented
              </h3>
              <ul className="grid gap-2.5 sm:grid-cols-2">
                {project.features.map((feat) => (
                  <li
                    key={feat}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/40 p-3.5 text-xs leading-relaxed text-[var(--ink-muted)]"
                  >
                    {feat}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>
      </Reveal>

      {/* 06. Visual Gallery (when available, e.g., IMPRINT) */}
      {project.gallery && project.gallery.length > 0 && (
        <Reveal>
          <section className="border-t border-[var(--border)] py-14 space-y-8">
            <div>
              <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                Visual Documentation
              </p>
              <h2 className="mt-2 font-serif-display text-3xl text-[var(--ink)]">
                Interface &amp; Artifact Captures
              </h2>
            </div>
            <div className="grid gap-6 md:grid-cols-2">
              {project.gallery.map((item) => (
                <figure
                  key={item.src}
                  className="overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]"
                >
                  <div className="relative aspect-[16/10] w-full">
                    <Image
                      src={item.src}
                      alt={item.caption}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top"
                    />
                  </div>
                  <figcaption className="border-t border-[var(--border)] px-4 py-3 font-mono-tech text-[11px] text-[var(--ink-muted)]">
                    {item.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        </Reveal>
      )}

      {/* 07. Challenges & Solutions */}
      <Reveal>
        <section className="grid gap-10 border-t border-[var(--border)] py-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              05 / Problem Solving
            </p>
            <h2 className="mt-2 font-serif-display text-3xl text-[var(--ink)]">
              Challenges &amp; Solutions
            </h2>
          </div>
          <div className="md:col-span-8 space-y-5">
            {project.challenges.map((item) => (
              <div
                key={item.challenge}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/50 p-6 space-y-3"
              >
                <div>
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-subtle)]">
                    Challenge
                  </span>
                  <p className="mt-1 text-sm font-medium text-[var(--ink)]">
                    {item.challenge}
                  </p>
                </div>
                <div className="border-t border-[var(--border)] pt-3">
                  <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[var(--emerald)]">
                    Engineering Solution
                  </span>
                  <p className="mt-1 text-sm leading-relaxed text-[var(--ink-muted)]">
                    {item.solution}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* 08. Technology Stack */}
      <Reveal>
        <section className="grid gap-10 border-t border-[var(--border)] py-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              06 / Stack
            </p>
            <h2 className="mt-2 font-serif-display text-3xl text-[var(--ink)]">
              Technologies Used
            </h2>
          </div>
          <div className="md:col-span-8 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2 font-mono-tech text-xs text-[var(--ink)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Related Projects */}
      {related.length > 0 && (
        <section className="border-t border-[var(--border)] py-14 space-y-6">
          <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
            Related in {project.category}
          </p>
          <div className="grid gap-5 sm:grid-cols-2">
            {related.map((rel) => (
              <Link
                key={rel.slug}
                href={`/work/${rel.slug}`}
                className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)]/45 p-5 transition-colors hover:border-[var(--accent)]"
              >
                <div className="font-mono-tech text-[11px] text-[var(--accent)]">
                  {rel.index} · {rel.year}
                </div>
                <div className="mt-1 font-serif-display text-2xl text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                  {rel.title}
                </div>
                <p className="mt-1.5 text-xs text-[var(--ink-muted)] line-clamp-2">
                  {rel.subtitle}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Next / Previous Navigation */}
      <nav
        aria-label="Case study navigation"
        className="grid gap-4 border-t border-[var(--border)] pt-10 sm:grid-cols-2"
      >
        <Link
          href={`/work/${prevProject.slug}`}
          className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)]/40 p-6 transition-colors hover:border-[var(--border-strong)]"
        >
          <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--ink-subtle)]">
            ← Previous Project
          </span>
          <div className="mt-2 font-serif-display text-2xl text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
            {prevProject.title}
          </div>
        </Link>

        <Link
          href={`/work/${nextProject.slug}`}
          className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)]/40 p-6 text-right transition-colors hover:border-[var(--border-strong)]"
        >
          <span className="font-mono-tech text-[11px] uppercase tracking-wider text-[var(--ink-subtle)]">
            Next Project →
          </span>
          <div className="mt-2 font-serif-display text-2xl text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
            {nextProject.title}
          </div>
        </Link>
      </nav>
    </main>
  );
}
