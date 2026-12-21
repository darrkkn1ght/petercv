'use client';

import Link from 'next/link';
import { Project } from '@/data/projects';
import DeviceMockupStage, { MockupScreen } from './DeviceMockupStage';
import ChapterBridge from './ChapterBridge';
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
    <section id="selected-work" className="relative">
      {/* Chapter Intro */}
      <div className="bg-[#060608] text-[#F5F5F2] pt-24 pb-14 sm:pt-32 sm:pb-16">
        <div className="relative z-20 mx-auto max-w-6xl px-5 sm:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
              <div className="space-y-2">
                <p className="text-sm font-semibold text-[#FF4D1C]">
                  Selected Work
                </p>
                <h2 className="font-display text-3xl leading-[0.95] text-white sm:text-6xl md:text-7xl">
                  BUILT TO{' '}
                  <span className="text-white/40">STAND OUT</span>
                  <span className="text-[#FF4D1C]">.</span>
                </h2>
              </div>
              <MagneticButton>
                <Link
                  href="/work"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-xs font-semibold text-white transition-colors hover:border-[#FF4D1C] hover:bg-[#FF4D1C]"
                >
                  <span>View all {totalCount} projects</span>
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
          const isLightChapter = idx % 2 === 1;
          const nextProject = flagships[idx + 1];
          const nextIsLight = (idx + 1) % 2 === 1;
          const currentBg = isLightChapter ? '#F3F3EF' : '#09090D';
          const nextBg = nextIsLight ? '#F3F3EF' : '#09090D';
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
            <div key={project.slug}>
              <article
                className={`relative overflow-hidden py-20 sm:py-28 transition-colors ${
                  isLightChapter
                    ? 'bg-[#F3F3EF] text-[#0A0A0C]'
                    : 'bg-[#09090D] text-[#F5F5F2]'
                }`}
              >
              {/* Towering Monumental Poster Numeral in Background */}
              <div
                aria-hidden="true"
                className={`pointer-events-none absolute -top-6 right-4 sm:right-10 font-poster text-[10rem] sm:text-[17rem] leading-none select-none ${
                  isLightChapter ? 'text-outline-light' : 'text-outline-dark'
                }`}
              >
                {project.index}
              </div>

              <div className="relative z-20 mx-auto max-w-6xl px-5 sm:px-8 space-y-10">
                {/* Clean, Concise Top Header — Let the Product Visual Lead */}
                <Reveal>
                  <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
                    <div className="lg:col-span-7 space-y-3">
                      <div className="flex flex-wrap items-center gap-2.5 text-xs font-semibold">
                        <span className="text-[#FF4D1C]">{project.category}</span>
                        <span className={isLightChapter ? 'text-black/30' : 'text-white/30'}>·</span>
                        <span className={isLightChapter ? 'text-black/55' : 'text-white/55'}>
                          {project.year}
                        </span>
                        {project.collaborationNote && (
                          <>
                            <span className={isLightChapter ? 'text-black/30' : 'text-white/30'}>·</span>
                            <span className={isLightChapter ? 'text-black/60' : 'text-white/60'}>
                              Collaborative Build
                            </span>
                          </>
                        )}
                      </div>

                      <h3 className="font-display text-3xl leading-[0.96] sm:text-5xl md:text-6xl break-words">
                        <Link
                          href={`/work/${project.slug}`}
                          className="hover:text-[#FF4D1C] transition-colors"
                        >
                          {project.title}
                        </Link>
                      </h3>

                      <p
                        className={`max-w-xl text-base leading-relaxed sm:text-lg ${
                          isLightChapter ? 'text-black/70' : 'text-white/70'
                        }`}
                      >
                        {project.subtitle}.
                      </p>
                    </div>

                    <div className="lg:col-span-5 flex flex-wrap items-center gap-3 lg:justify-end">
                      <MagneticButton>
                        <Link
                          href={`/work/${project.slug}`}
                          data-cursor="OPEN CASE STUDY ↗"
                          className="inline-flex items-center gap-2 rounded-full bg-[#FF4D1C] px-6 py-3 text-xs font-bold text-white shadow-[0_10px_28px_rgba(255,77,28,0.35)] transition-transform hover:-translate-y-0.5"
                        >
                          <span>Explore Project</span>
                          <span>→</span>
                        </Link>
                      </MagneticButton>

                      {project.liveUrl && (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`rounded-full px-5 py-3 text-xs font-semibold transition-colors ${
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
                </Reveal>

                {/* Standalone Floating Desktop + Mobile Interactive Device Mockup Stage */}
                <Reveal delay={0.06}>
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

              {nextProject && (
                <ChapterBridge
                  fromBg={currentBg}
                  toBg={nextBg}
                  label={`${project.index} → ${nextProject.index}`}
                  flip={idx % 2 === 1}
                />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
