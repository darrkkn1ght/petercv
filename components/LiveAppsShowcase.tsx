'use client';

import Link from 'next/link';
import { Project } from '@/data/projects';
import ProjectVisual from './ProjectVisual';
import DeviceMockupStage from './DeviceMockupStage';
import Reveal from './Reveal';
import MagneticButton from './MagneticButton';

interface LiveAppsShowcaseProps {
  projects: Project[];
}

export default function LiveAppsShowcase({ projects }: LiveAppsShowcaseProps) {
  if (projects.length === 0) return null;

  const tamberma = projects.find((p) => p.slug === 'tamberma');
  const rest = projects.filter((p) => p.slug !== 'tamberma');

  return (
    <section className="relative bg-[#F3F3EF] py-24 text-[#0A0A0C] sm:py-32">
      <div className="relative z-20 mx-auto max-w-6xl px-5 sm:px-8 space-y-20">
        {/* Header */}
        <Reveal>
          <div className="flex flex-col justify-between gap-6 border-b border-black/10 pb-8 md:flex-row md:items-end">
            <div className="space-y-3">
              <p className="font-mono-tech text-xs font-semibold uppercase tracking-[0.24em] text-[#FF4D1C]">
                03 / Live Deployed Web &amp; Mobile Apps
              </p>
              <h2 className="font-display text-4xl leading-[0.94] text-[#0A0A0C] sm:text-6xl">
                LIVE IN THE{' '}
                <span className="text-black/40">WILD</span>
                <span className="text-[#FF4D1C]">.</span>
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-black/65">
              Hospitality, SaaS landing pages, analytics dashboards, e-commerce, and
              community websites — deployed live with interactive multi-screen previews.
            </p>
          </div>
        </Reveal>

        {/* Tamberma Restaurant — Standalone Multi-Device Feature Spread */}
        {tamberma && (
          <Reveal>
            <article className="space-y-10">
              <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                <div className="lg:col-span-7 space-y-3">
                  <div className="flex items-center gap-3 font-mono-tech text-xs uppercase tracking-[0.2em]">
                    <span className="font-bold text-[#FF4D1C]">{tamberma.index}</span>
                    <span className="text-black/30">/</span>
                    <span className="text-black/60">Featured Live Site</span>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600/15 px-2.5 py-0.5 text-[10px] font-semibold text-emerald-700">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                      LIVE ON RENDER
                    </span>
                  </div>
                  <h3 className="font-display text-4xl sm:text-5xl text-[#0A0A0C]">
                    {tamberma.title}
                  </h3>
                  <p className="max-w-xl text-base leading-relaxed text-black/70">
                    {tamberma.summary}
                  </p>
                </div>
                <div className="lg:col-span-5 flex flex-wrap items-center gap-3 lg:justify-end">
                  {tamberma.liveUrl && (
                    <MagneticButton>
                      <a
                        href={tamberma.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-full bg-[#FF4D1C] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-[0_10px_28px_rgba(255,77,28,0.3)]"
                      >
                        <span>Visit Live Site</span>
                        <span>↗</span>
                      </a>
                    </MagneticButton>
                  )}
                  <Link
                    href={`/work/${tamberma.slug}`}
                    className="rounded-full border border-black/20 px-5 py-3 font-mono-tech text-xs uppercase tracking-wider text-black hover:border-[#FF4D1C] hover:text-[#FF4D1C] transition-colors"
                  >
                    Case Study →
                  </Link>
                </div>
              </div>

              <DeviceMockupStage
                title={tamberma.title}
                slug={tamberma.slug}
                screens={[
                  { id: 'landing', label: 'Landing', src: '/projects/tamberma-desktop.png' },
                  { id: 'inner', label: 'Dining & Menu', src: '/projects/tamberma-inner.png' },
                  { id: 'mobile', label: 'Mobile', src: '/projects/tamberma-mobile.png' },
                ]}
                mobileOverlaySrc="/projects/tamberma-mobile.png"
                liveUrl={tamberma.liveUrl}
                darkBackdrop={false}
              />
            </article>
          </Reveal>
        )}

        {/* Remaining 5 Live Apps Grid */}
        <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {rest.map((project, idx) => (
            <Reveal key={project.slug} delay={idx * 0.04}>
              <article className="group flex h-full flex-col justify-between rounded-2xl border border-black/10 bg-white p-4 sm:p-5 shadow-[0_12px_40px_rgba(0,0,0,0.06)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_24px_60px_rgba(0,0,0,0.12)]">
                <div className="space-y-4">
                  <Link href={`/work/${project.slug}`} className="block">
                    <ProjectVisual project={project} aspect="card" />
                  </Link>

                  <div className="space-y-2">
                    <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-wider text-black/50">
                      <span>
                        <span className="font-bold text-[#FF4D1C]">{project.index}</span> ·{' '}
                        {project.category}
                      </span>
                      <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700">
                        <span className="h-1.5 w-1.5 rounded-full bg-emerald-600" />
                        Live
                      </span>
                    </div>

                    <h3 className="font-display text-2xl text-[#0A0A0C]">
                      <Link
                        href={`/work/${project.slug}`}
                        className="hover:text-[#FF4D1C] transition-colors"
                      >
                        {project.title}
                      </Link>
                    </h3>

                    <p className="text-xs leading-relaxed text-black/65 line-clamp-2">
                      {project.summary}
                    </p>
                  </div>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-black/10 pt-4 font-mono-tech text-[11px]">
                  <Link
                    href={`/work/${project.slug}`}
                    className="font-medium text-black hover:text-[#FF4D1C] transition-colors"
                  >
                    Case Study →
                  </Link>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 rounded-full border border-black/15 bg-[#F3F3EF] px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-black transition-colors hover:border-[#FF4D1C] hover:bg-[#FF4D1C] hover:text-white"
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
      </div>
    </section>
  );
}
