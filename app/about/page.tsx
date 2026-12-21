import type { Metadata } from 'next';
import Link from 'next/link';
import { siteConfig, techMatrix, timeline } from '@/data/site';
import Reveal from '@/components/Reveal';
import CopyEmailButton from '@/components/CopyEmailButton';

export const metadata: Metadata = {
  title: 'About',
  description: `Engineering philosophy, product thinking, technical stack, and background of ${siteConfig.name} — ${siteConfig.title}.`,
};

const principles = [
  {
    index: '01',
    title: 'Architecture Before Aesthetics — Then Both',
    detail:
      'Great software starts with clean data models, explicit security boundaries, and predictable failure modes. Once the system is solid, typography, spacing, and motion make it effortless to trust.',
  },
  {
    index: '02',
    title: 'Security & Integrity by Default',
    detail:
      'Whether enforcing Supabase Row Level Security in IMPRINT, double-submit CSRF and immutable Break-Glass audit logs in Healthitude, or integer-only arithmetic in fintech ledgers, correctness is never an afterthought.',
  },
  {
    index: '03',
    title: 'Product Thinking Over Ticket Taking',
    detail:
      'I care about why a feature exists, how a real customer or operator experiences it on mobile at 11 PM, and how to ship the cleanest version that actually solves the business problem.',
  },
  {
    index: '04',
    title: 'Performance Is Part of the Craft',
    detail:
      'Every animation, query, and dependency must earn its footprint. Fast initial loads, accessible interactions, and maintainable TypeScript outlast flashy gimmicks.',
  },
];

export default function AboutPage() {
  return (
    <main className="mx-auto max-w-5xl px-5 pt-28 pb-24 sm:px-8 sm:pt-36 sm:pb-32">
      {/* Header */}
      <header className="border-b border-[var(--border)] pb-12 space-y-5">
        <p className="font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--accent)]">
          About · Engineering &amp; Product Craft
        </p>
        <h1 className="font-serif-display text-5xl leading-[0.98] text-[var(--ink)] sm:text-6xl md:text-7xl">
          Building software that holds up{' '}
          <span className="italic text-[var(--ink-muted)]">under real use.</span>
        </h1>
        <p className="max-w-3xl text-lg leading-relaxed text-[var(--ink-muted)]">
          I&apos;m {siteConfig.name}, a {siteConfig.title} based in {siteConfig.location} working
          with teams and founders remotely worldwide. My work sits at the intersection of
          full-stack systems architecture, product design, and high-craft frontend engineering.
        </p>
      </header>

      {/* Narrative */}
      <Reveal>
        <section className="grid gap-10 border-b border-[var(--border)] py-16 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
              Perspective
            </p>
          </div>
          <div className="md:col-span-8 space-y-5 text-base leading-relaxed text-[var(--ink-muted)]">
            <p>
              Over the last few years, my work has evolved well beyond static interfaces into
              complete, multi-layered software systems: Swiss-editorial document studios with
              Row Level Security, clinical doctor–patient backends with audited emergency
              access, multi-portal commerce platforms with BullMQ workers and Upstash Redis,
              campus ticketing platforms with automated waitlists, and high-throughput
              parallel settlement pipelines.
            </p>
            <p>
              Alongside engineering, founding and leading <strong className="text-[var(--ink)]">OtakuHub</strong> (a
              1,000+ participant youth community at the University of Ibadan) taught me how to
              coordinate teams, run live logistics, shape brand identity, and build experiences
              that people genuinely care about returning to.
            </p>
            <p>
              That blend of systems rigor and creative direction shapes everything I build:
              software that is secure and maintainable underneath, and unmistakably intentional
              on the surface.
            </p>
          </div>
        </section>
      </Reveal>

      {/* Engineering Principles */}
      <Reveal>
        <section className="border-b border-[var(--border)] py-16 space-y-10">
          <div className="space-y-2">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              How I Work
            </p>
            <h2 className="font-serif-display text-4xl text-[var(--ink)]">
              Engineering Principles
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {principles.map((p) => (
              <div
                key={p.index}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/50 p-6 space-y-3"
              >
                <div className="font-mono-tech text-xs text-[var(--accent)]">{p.index}</div>
                <h3 className="text-lg font-semibold text-[var(--ink)]">{p.title}</h3>
                <p className="text-sm leading-relaxed text-[var(--ink-muted)]">{p.detail}</p>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Technical Stack Matrix */}
      <Reveal>
        <section className="border-b border-[var(--border)] py-16 space-y-10">
          <div className="space-y-2">
            <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
              Technical Expertise
            </p>
            <h2 className="font-serif-display text-4xl text-[var(--ink)]">
              Core Stack &amp; Infrastructure
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            {techMatrix.map((col) => (
              <div
                key={col.group}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)]/40 p-6 space-y-4"
              >
                <h3 className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--ink)]">
                  {col.group}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {col.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 font-mono-tech text-xs text-[var(--ink-muted)]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Timeline */}
      <Reveal>
        <section className="border-b border-[var(--border)] py-16 space-y-8">
          <div className="flex items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="font-mono-tech text-xs uppercase tracking-[0.18em] text-[var(--accent)]">
                Background
              </p>
              <h2 className="font-serif-display text-4xl text-[var(--ink)]">
                Experience &amp; Education
              </h2>
            </div>
            <Link
              href="/resume"
              className="font-mono-tech text-xs uppercase tracking-wider text-[var(--ink)] hover:text-[var(--accent)]"
            >
              Printable Resume →
            </Link>
          </div>

          <div className="divide-y divide-[var(--border)]">
            {timeline.map((item) => (
              <div
                key={`${item.organization}-${item.period}`}
                className="grid gap-4 py-6 md:grid-cols-12"
              >
                <div className="md:col-span-3 font-mono-tech text-xs text-[var(--accent)]">
                  {item.period}
                </div>
                <div className="md:col-span-9 space-y-1.5">
                  <div className="text-base font-semibold text-[var(--ink)]">
                    {item.role}{' '}
                    <span className="font-normal text-[var(--ink-muted)]">
                      · {item.organization}
                    </span>
                  </div>
                  <p className="text-sm text-[var(--ink-muted)]">{item.summary}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </Reveal>

      {/* Closing CTA */}
      <section className="pt-16 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
        <div>
          <h2 className="font-serif-display text-3xl text-[var(--ink)]">
            Want to build something together?
          </h2>
          <p className="mt-1 text-sm text-[var(--ink-muted)]">
            Available for select freelance contracts, product builds, and full-stack roles.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            href="/contact"
            className="rounded-full bg-[var(--ink)] px-6 py-3 text-sm font-semibold text-[var(--bg)] hover:opacity-90 transition-opacity"
          >
            Get in Touch →
          </Link>
          <CopyEmailButton className="rounded-full border border-[var(--border-strong)] px-4 py-3 font-mono-tech text-xs text-[var(--ink-muted)] hover:text-[var(--ink)]" />
        </div>
      </section>
    </main>
  );
}
