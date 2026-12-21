import Link from 'next/link';
import ScrollRibbon from '@/components/ScrollRibbon';
import KineticHero from '@/components/KineticHero';
import KineticMarquee from '@/components/KineticMarquee';
import FlagshipCinema from '@/components/FlagshipCinema';
import HorizontalShowcase from '@/components/HorizontalShowcase';
import LiveAppsShowcase from '@/components/LiveAppsShowcase';
import ArchitectureExplorer from '@/components/ArchitectureExplorer';
import Reveal from '@/components/Reveal';
import MagneticButton from '@/components/MagneticButton';
import CopyEmailButton from '@/components/CopyEmailButton';
import { capabilities, timeline } from '@/data/site';
import { flagshipProjects, featuredProjects, archiveProjects, projects } from '@/data/projects';

export default function HomePage() {
  return (
    <main className="relative">
      {/* Organic Thick Scroll-Drawn Electric Signal Vermilion Ribbon */}
      <ScrollRibbon />

      {/* 01. Kinetic Scroll-Reactive Hero */}
      <KineticHero />

      {/* Discipline Kinetic Marquee */}
      <KineticMarquee />

      {/* 02. Varied Art-Directed Flagship Stages (Real Screenshots + Parallax) */}
      <FlagshipCinema flagships={flagshipProjects} totalCount={projects.length} />

      {/* 03. Sticky Scroll-Driven Horizontal Gallery (MoneySender & HyperFlow, El Jaf's) */}
      <HorizontalShowcase projects={featuredProjects} />

      {/* 04. Live Deployed Web & Mobile Apps (Tamberma, Taskly, Salesly, ShopNow, Habitify, Haven Word) */}
      <LiveAppsShowcase projects={archiveProjects} />

      {/* 05. Signature Interactive Systems & Product Topology Explorer */}
      <ArchitectureExplorer />

      {/* 05. Engineering Capabilities — Grounded in Shipped Work */}
      <section className="relative z-20 mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <div className="mb-14 max-w-2xl space-y-3">
            <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
              03 / Capabilities
            </p>
            <h2 className="font-serif-display text-4xl leading-tight text-[var(--ink)] sm:text-5xl">
              End-to-end engineering,{' '}
              <span className="italic text-[var(--ink-muted)]">proven in production.</span>
            </h2>
            <p className="text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              Every capability below links directly to systems I have architected, built, and shipped.
            </p>
          </div>
        </Reveal>

        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {capabilities.map((cap, idx) => (
            <Reveal key={cap.id} delay={idx * 0.03}>
              <div className="group grid gap-6 py-8 transition-colors hover:bg-[var(--surface)]/30 md:grid-cols-12 md:items-start md:px-4">
                <div className="md:col-span-1 font-mono-tech text-xs text-[var(--accent)] pt-1">
                  {cap.index}
                </div>
                <div className="md:col-span-4">
                  <h3 className="text-lg font-semibold text-[var(--ink)] group-hover:text-[var(--accent)] transition-colors">
                    {cap.title}
                  </h3>
                  <ul className="mt-2.5 space-y-1 font-mono-tech text-[11px] text-[var(--ink-subtle)]">
                    {cap.deliverables.map((item) => (
                      <li key={item}>— {item}</li>
                    ))}
                  </ul>
                </div>
                <div className="md:col-span-4 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {cap.description}
                </div>
                <div className="md:col-span-3 flex flex-wrap gap-2 md:justify-end">
                  {cap.proofProjects.map((proof) => (
                    <Link
                      key={proof.slug}
                      href={`/work/${proof.slug}`}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono-tech text-[11px] text-[var(--ink-muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--ink)]"
                    >
                      {proof.title} ↗
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 06. Experience & Journey Timeline */}
      <section className="border-t border-[var(--border)] bg-[var(--surface)]/35">
        <div className="relative z-20 mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
          <Reveal>
            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div className="space-y-3">
                <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
                  04 / Experience &amp; Journey
                </p>
                <h2 className="font-serif-display text-4xl leading-tight text-[var(--ink)] sm:text-5xl">
                  Background &amp;{' '}
                  <span className="italic text-[var(--ink-muted)]">milestones.</span>
                </h2>
              </div>
              <Link
                href="/resume"
                className="font-mono-tech text-xs uppercase tracking-[0.16em] text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
              >
                Open Printable Resume →
              </Link>
            </div>
          </Reveal>

          <div className="space-y-6">
            {timeline.map((entry, idx) => (
              <Reveal key={`${entry.organization}-${entry.period}`} delay={idx * 0.04}>
                <div className="grid gap-4 rounded-2xl border border-[var(--border)] bg-[var(--bg)] p-6 sm:p-8 md:grid-cols-12">
                  <div className="md:col-span-3 space-y-1">
                    <div className="font-mono-tech text-xs text-[var(--accent)]">
                      {entry.period}
                    </div>
                    <div className="font-mono-tech text-[11px] text-[var(--ink-subtle)]">
                      {entry.location}
                    </div>
                  </div>
                  <div className="md:col-span-9 space-y-3">
                    <div>
                      <h3 className="text-xl font-semibold text-[var(--ink)]">
                        {entry.role}
                      </h3>
                      <p className="text-sm text-[var(--ink-muted)]">
                        {entry.organization}
                      </p>
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                      {entry.summary}
                    </p>
                    <ul className="space-y-1.5 pt-1 text-sm text-[var(--ink-muted)]">
                      {entry.highlights.map((item) => (
                        <li key={item} className="flex gap-2.5">
                          <span className="text-[var(--accent)] mt-0.5">▸</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 07. High-Contrast Closing Collaboration Stage */}
      <section className="relative z-20 mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-[#0B0B0E] p-8 text-[#F4F3EF] sm:p-14 md:p-16 shadow-2xl">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#E85D2A] opacity-25 blur-[120px]"
            />
            <div className="relative z-10 grid gap-10 lg:grid-cols-12 lg:items-end">
              <div className="lg:col-span-8 space-y-5">
                <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#E85D2A]">
                  05 / Collaboration
                </p>
                <h2 className="font-serif-display text-4xl leading-[0.98] text-white sm:text-6xl">
                  Have a product, platform, or system worth building?
                </h2>
                <p className="max-w-xl text-base leading-relaxed text-white/65">
                  I partner with founders, product teams, and organizations to turn
                  complex requirements into clean, reliable, unforgettable software.
                </p>
              </div>
              <div className="lg:col-span-4 flex flex-col gap-3 lg:items-end">
                <MagneticButton className="w-full lg:w-auto">
                  <Link
                    href="/contact"
                    data-cursor="LET'S TALK →"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-white px-7 py-4 text-sm font-semibold text-[#0B0B0E] transition-colors hover:bg-[#E85D2A] hover:text-white lg:w-auto"
                  >
                    <span>Start a Conversation</span>
                    <span>→</span>
                  </Link>
                </MagneticButton>
                <CopyEmailButton className="justify-center rounded-full border border-white/20 bg-white/[0.05] px-5 py-2.5 font-mono-tech text-xs text-white/80 hover:border-white/40 hover:text-white" />
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
