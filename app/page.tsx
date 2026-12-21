import Link from 'next/link';
import KineticHero from '@/components/KineticHero';
import KineticMarquee from '@/components/KineticMarquee';
import FlagshipCinema from '@/components/FlagshipCinema';
import HorizontalShowcase from '@/components/HorizontalShowcase';
import LiveAppsShowcase from '@/components/LiveAppsShowcase';
import ArchitectureExplorer from '@/components/ArchitectureExplorer';
import ChapterBridge from '@/components/ChapterBridge';
import ChapterRail from '@/components/ChapterRail';
import Reveal from '@/components/Reveal';
import MagneticButton from '@/components/MagneticButton';
import CopyEmailButton from '@/components/CopyEmailButton';
import { siteConfig, timeline } from '@/data/site';
import { flagshipProjects, featuredProjects, archiveProjects, projects } from '@/data/projects';

export default function HomePage() {
  return (
    <main className="relative">
      {/* Desktop Interactive Right-Edge Chapter Spine */}
      <ChapterRail />

      {/* 01. Kinetic Scroll-Reactive Hero */}
      <div id="hero">
        <KineticHero />
      </div>

      {/* Discipline Kinetic Marquee */}
      <KineticMarquee />

      {/* 02. Varied Art-Directed Flagship Stages (Real Screenshots + Chapter Bridges) */}
      <FlagshipCinema flagships={flagshipProjects} totalCount={projects.length} />

      {/* 03. Sticky Scroll-Driven Horizontal Gallery */}
      <div id="systems">
        <HorizontalShowcase projects={featuredProjects} />
      </div>

      <ChapterBridge fromBg="#060608" toBg="#F3F3EF" label="Live Deployed Apps" />

      {/* 04. Live Deployed Web & Mobile Apps */}
      <div id="live-apps">
        <LiveAppsShowcase projects={archiveProjects} />
      </div>

      <ChapterBridge fromBg="#F3F3EF" toBg="#0B0B0E" label="Systems Topology" flip />

      {/* 05. Signature Interactive Systems & Product Topology Explorer */}
      <div id="architecture">
        <ArchitectureExplorer />
      </div>

      {/* 05. Core Capabilities — Tight 2x2 Studio Pillars */}
      <section className="relative z-20 mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-28">
        <Reveal>
          <div className="mb-12 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="space-y-2">
              <p className="text-sm font-semibold text-[var(--accent)]">
                What I Build
              </p>
              <h2 className="font-display text-4xl leading-[0.95] text-[var(--ink)] sm:text-5xl">
                FULL-STACK{' '}
                <span className="text-[var(--ink-muted)]">CAPABILITIES</span>
                <span className="text-[var(--accent)]">.</span>
              </h2>
            </div>
            <Link
              href="/about"
              className="text-xs font-semibold text-[var(--ink-muted)] hover:text-[var(--accent)] transition-colors"
            >
              Full tech stack &amp; approach →
            </Link>
          </div>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2">
          {[
            {
              index: '01',
              title: 'Web & SaaS Products',
              copy: 'End-to-end Next.js, React, and TypeScript apps with PostgreSQL, Supabase RLS, and clean product UX.',
              proof: { title: 'IMPRINT', slug: 'imprint' },
            },
            {
              index: '02',
              title: 'Commerce & Fintech Systems',
              copy: 'Multi-portal marketplaces, payment webhooks, wallets, and high-throughput settlement pipelines.',
              proof: { title: 'VATAR LIFESTYLE', slug: 'vatar-lifestyle' },
            },
            {
              index: '03',
              title: 'APIs, Portals & Security',
              copy: 'Role-gated dashboards, clinical & admin backends, 2FA, CSRF protection, and immutable audit trails.',
              proof: { title: 'Healthitude', slug: 'healthitude' },
            },
            {
              index: '04',
              title: 'Interactive UI & Motion',
              copy: 'Bold typography, fluid scroll choreography, and responsive mobile-first interfaces built to stand out.',
              proof: { title: 'Tamberma Restaurant', slug: 'tamberma' },
            },
          ].map((pillar, idx) => (
            <Reveal key={pillar.index} delay={idx * 0.04}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 space-y-5 transition-colors hover:border-[var(--accent)]/60">
                <div className="space-y-2.5">
                  <span className="font-poster text-3xl leading-none text-[var(--accent)]">
                    {pillar.index}
                  </span>
                  <h3 className="font-display text-2xl text-[var(--ink)]">
                    {pillar.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[var(--ink-muted)]">
                    {pillar.copy}
                  </p>
                </div>
                <Link
                  href={`/work/${pillar.proof.slug}`}
                  className="inline-flex w-fit items-center gap-1.5 text-xs font-semibold text-[var(--ink)] hover:text-[var(--accent)] transition-colors"
                >
                  <span>See {pillar.proof.title}</span>
                  <span>↗</span>
                </Link>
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
      <section id="contact-cta" className="relative z-20 mx-auto max-w-6xl px-5 py-24 sm:px-8 sm:py-32">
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
                  <a
                    href={siteConfig.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-cursor="CHAT NOW ↗"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#FF4D1C] px-7 py-4 text-sm font-bold text-white shadow-[0_12px_36px_rgba(255,77,28,0.4)] transition-transform hover:-translate-y-0.5 lg:w-auto"
                  >
                    <span>Chat on WhatsApp</span>
                    <span>↗</span>
                  </a>
                </MagneticButton>
                <div className="flex flex-wrap gap-2.5 w-full lg:justify-end">
                  <Link
                    href="/contact"
                    className="inline-flex flex-1 lg:flex-none items-center justify-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-bold text-[#0B0B0E] transition-colors hover:bg-white/90"
                  >
                    <span>Project Inquiry →</span>
                  </Link>
                  <CopyEmailButton className="justify-center rounded-full border border-white/20 bg-white/[0.05] px-4 py-2.5 font-mono-tech text-xs text-white/80 hover:border-white/40 hover:text-white" />
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
