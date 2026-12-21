'use client';

import Link from 'next/link';
import { Project } from '@/data/projects';
import DeviceMockupStage, { MockupScreen } from './DeviceMockupStage';
import Reveal from './Reveal';
import MagneticButton from './MagneticButton';

interface FlagshipCinemaProps {
  flagships: Project[];
  totalCount: number;
}

const flagshipScreensMap: Record<
  string,
  { screens: MockupScreen[]; mobileOverlay: string }
> = {
  imprint: {
    screens: [
      { id: 'landing', label: 'Composer', src: '/projects/imprint-desktop.png' },
      { id: 'inner', label: 'Public Receipt', src: '/projects/imprint-receipt.png' },
      { id: 'mobile', label: 'Mobile', src: '/projects/imprint-mobile.png' },
    ],
    mobileOverlay: '/projects/imprint-mobile.png',
  },
  healthitude: {
    screens: [
      { id: 'landing', label: 'Landing', src: '/projects/healthitude-desktop.png' },
      { id: 'inner', label: 'Platform View', src: '/projects/healthitude-inner.png' },
      { id: 'mobile', label: 'Mobile', src: '/projects/healthitude-mobile.png' },
    ],
    mobileOverlay: '/projects/healthitude-mobile.png',
  },
  ticketify: {
    screens: [
      { id: 'landing', label: 'Ticket Drop', src: '/projects/ticketify-desktop.png' },
      { id: 'inner', label: 'Events & Flow', src: '/projects/ticketify-inner.png' },
      { id: 'mobile', label: 'Mobile', src: '/projects/ticketify-mobile.png' },
    ],
    mobileOverlay: '/projects/ticketify-mobile.png',
  },
  'vatar-lifestyle': {
    screens: [
      { id: 'landing', label: 'Live Quote', src: '/projects/vatar-desktop.png' },
      { id: 'inner', label: 'Community', src: '/projects/vatar-inner.png' },
      { id: 'mobile', label: 'Mobile', src: '/projects/vatar-mobile.png' },
    ],
    mobileOverlay: '/projects/vatar-mobile.png',
  },
};

export default function FlagshipCinema({ flagships, totalCount }: FlagshipCinemaProps) {
  return (
    <section id="selected-work" className="relative z-10">
      {/* Chapter Intro */}
      <div className="bg-[#060608] text-[#F5F5F2] pt-24 pb-16 sm:pt-32 sm:pb-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
              <div className="space-y-3">
                <p className="font-mono-tech text-xs uppercase tracking-[0.24em] text-[#FF4D1C]">
                  01 / Flagship Case Studies
                </p>
                <h2 className="font-display text-4xl leading-[0.94] text-white sm:text-6xl md:text-7xl">
                  BUILT TO{' '}
                  <span className="text-white/40">COMMAND</span>
                  <br />
                  ATTENTION<span className="text-[#FF4D1C]">.</span>
                </h2>
              </div>
              <MagneticButton>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 font-mono-tech text-xs uppercase tracking-[0.16em] text-white transition-colors hover:border-[#FF4D1C] hover:bg-[#FF4D1C]"
                >
                  <span>All {totalCount} Projects</span>
                  <span>→</span>
                </Link>
              </MagneticButton>
            </div>
          </Reveal>
        </div>
      </div>

      {/* Alternating Dark / Light Contrasting Chapters */}
      <div>
        {flagships.map((project, idx) => {
          // Chapter 2 (Healthitude) & Chapter 4 contrast cleanly between Pitch Black & Crisp Gallery Light!
          const isLightChapter = idx % 2 === 1;
          const media = flagshipScreensMap[project.slug] ?? {
            screens: [
              {
                id: 'landing' as const,
                label: 'Overview',
                src: project.image ?? '/projects/imprint-desktop.png',
              },
            ],
            mobileOverlay: '',
          };

          return (
            <article
              key={project.slug}
              className={`relative overflow-hidden py-24 sm:py-32 transition-colors ${
                isLightChapter
                  ? 'bg-[#F3F3EF] text-[#0A0A0C]'
                  : 'bg-[#09090D] text-[#F5F5F2] border-y border-white/[0.06]'
              }`}
            >
              {/* Towering Monumental Poster Numeral in Background */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -top-6 right-4 sm:right-10 font-poster text-[11rem] sm:text-[18rem] leading-none select-none ${
                  isLightChapter ? 'text-outline-light' : 'text-outline-dark'
                }`}
              >
                {project.index}
              </div>

              <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8 space-y-12">
                {/* Editorial Top Spread */}
                <Reveal>
                  <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
                    <div className="lg:col-span-7 space-y-4">
                      <div className="flex flex-wrap items-center gap-3 font-mono-tech text-xs uppercase tracking-[0.2em]">
                        <span className="font-bold text-[#FF4D1C]">{project.index}</span>
                        <span className={isLightChapter ? 'text-black/30' : 'text-white/30'}>/</span>
                        <span className={isLightChapter ? 'text-black/65' : 'text-white/65'}>
                          {project.category}
                        </span>
                        <span className={isLightChapter ? 'text-black/30' : 'text-white/30'}>·</span>
                        <span className={isLightChapter ? 'text-black/50' : 'text-white/50'}>
                          {project.year}
                        </span>
                      </div>

                      <h3 className="font-display text-4xl leading-[0.94] sm:text-6xl">
                        <Link
                          href={`/work/${project.slug}`}
                          className="hover:text-[#FF4D1C] transition-colors"
                        >
                          {project.title}
                        </Link>
                      </h3>

                      <p
                        className={`max-w-2xl text-base leading-relaxed sm:text-lg ${
                          isLightChapter ? 'text-black/70' : 'text-white/70'
                        }`}
                      >
                        {project.summary}
                      </p>

                      {project.collaborationNote && (
                        <p
                          className={`inline-block rounded-xl px-4 py-2.5 text-xs ${
                            isLightChapter
                              ? 'border border-black/10 bg-black/[0.04] text-black/75'
                              : 'border border-white/10 bg-white/[0.04] text-white/75'
                          }`}
                        >
                          <span className="font-mono-tech font-bold uppercase tracking-wider text-[#FF4D1C]">
                            Collaborative ·{' '}
                          </span>
                          {project.role}
                        </p>
                      )}
                    </div>

                    <div className="lg:col-span-5 flex flex-col gap-4 lg:items-end">
                      <div className="flex flex-wrap gap-1.5 lg:justify-end">
                        {project.techStack.slice(0, 5).map((t) => (
                          <span
                            key={t}
                            className={`rounded-full px-3 py-1 font-mono-tech text-[11px] ${
                              isLightChapter
                                ? 'border border-black/15 bg-white text-black/75'
                                : 'border border-white/15 bg-white/[0.05] text-white/75'
                            }`}
                          >
                            {t}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <MagneticButton>
                          <Link
                            href={`/work/${project.slug}`}
                            data-cursor="OPEN CASE STUDY ↗"
                            className="inline-flex items-center gap-2 rounded-full bg-[#FF4D1C] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-[0_10px_28px_rgba(255,77,28,0.35)] transition-transform hover:-translate-y-0.5"
                          >
                            <span>Read Case Study</span>
                            <span>→</span>
                          </Link>
                        </MagneticButton>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className={`rounded-full px-5 py-3 font-mono-tech text-xs uppercase tracking-wider transition-colors ${
                              isLightChapter
                                ? 'border border-black/20 text-black hover:border-[#FF4D1C] hover:text-[#FF4D1C]'
                                : 'border border-white/20 text-white hover:border-[#FF4D1C] hover:text-[#FF4D1C]'
                            }`}
                          >
                            Live Site ↗
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </Reveal>

                {/* Standalone Floating Desktop + Mobile Interactive Device Mockup Stage */}
                <Reveal delay={0.08}>
                  <DeviceMockupStage
                    title={project.title}
                    slug={project.slug}
                    screens={media.screens}
                    mobileOverlaySrc={media.mobileOverlay || undefined}
                    liveUrl={project.liveUrl}
                    darkBackdrop={!isLightChapter}
                    priority={idx === 0}
                  />
                </Reveal>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
