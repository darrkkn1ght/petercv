'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

export interface MockupScreen {
  id: 'landing' | 'inner' | 'mobile';
  label: string;
  src: string;
}

interface DeviceMockupStageProps {
  title: string;
  slug: string;
  screens: MockupScreen[];
  mobileOverlaySrc?: string;
  liveUrl?: string;
  darkBackdrop?: boolean;
  priority?: boolean;
}

/**
 * Standalone floating Desktop + Mobile Device Mockup Stage.
 * No clunky gray boxes — real product screenshots float with physical depth,
 * and visitors can tap Landing / Inner Page / Mobile to explore the product live.
 */
export default function DeviceMockupStage({
  title,
  slug,
  screens,
  mobileOverlaySrc,
  liveUrl,
  darkBackdrop = true,
  priority = false,
}: DeviceMockupStageProps) {
  const [activeId, setActiveId] = useState<MockupScreen['id']>(
    screens[0]?.id ?? 'landing'
  );

  const activeScreen = screens.find((s) => s.id === activeId) ?? screens[0];
  const isMobileFocus = activeScreen?.id === 'mobile';
  const hostLabel = liveUrl
    ? liveUrl.replace(/^https?:\/\//, '')
    : `${slug}.app`;

  return (
    <div className="relative w-full space-y-5">
      {/* Floating Device Stage */}
      <div className="relative flex items-center justify-center py-2">
        <AnimatePresence mode="wait">
          {isMobileFocus ? (
            /* Standalone Floating iPhone Mockup */
            <motion.div
              key="mobile-device"
              initial={{ opacity: 0, y: 18, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.96 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="relative mx-auto w-[250px] sm:w-[275px]"
            >
              <Link
                href={`/work/${slug}`}
                data-cursor="OPEN CASE STUDY ↗"
                className="block rounded-[2.6rem] border-[6px] border-[#1F1F26] bg-[#0B0B0E] p-1.5 shadow-[0_36px_90px_rgba(0,0,0,0.55)] ring-1 ring-white/15"
              >
                {/* Dynamic Island */}
                <div className="mx-auto mb-1.5 h-4 w-20 rounded-full bg-black" />
                <div className="relative aspect-[9/19] w-full overflow-hidden rounded-[2rem] bg-black">
                  <Image
                    src={activeScreen.src}
                    alt={`${title} — Mobile UI`}
                    fill
                    sizes="280px"
                    className="object-cover object-top"
                  />
                </div>
              </Link>
            </motion.div>
          ) : (
            /* Standalone Floating Desktop Display + Overlapping Floating Phone */
            <motion.div
              key={activeScreen.id}
              initial={{ opacity: 0, y: 14, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -10, scale: 0.985 }}
              transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
              className="relative w-full"
            >
              <Link
                href={`/work/${slug}`}
                data-cursor="OPEN CASE STUDY ↗"
                className="group relative block overflow-hidden rounded-2xl border border-white/15 bg-[#0C0C10] shadow-[0_32px_90px_rgba(0,0,0,0.55)]"
              >
                {/* Ultra-thin frameless studio top bar */}
                <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#131319] px-3.5 py-2.5 sm:px-4">
                  <div className="flex shrink-0 items-center gap-1.5">
                    <span className="h-2 w-2 rounded-full bg-[#FF4D1C]" />
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                    <span className="h-2 w-2 rounded-full bg-white/20" />
                  </div>
                  <span className="min-w-0 flex-1 truncate text-center font-mono-tech text-[10px] tracking-wider text-white/50">
                    {hostLabel}
                  </span>
                  <span className="shrink-0 whitespace-nowrap font-mono-tech text-[10px] uppercase tracking-wider text-[#FF4D1C]">
                    {activeScreen.label}
                  </span>
                </div>

                <div className="relative aspect-[16/10] w-full overflow-hidden bg-black">
                  <Image
                    src={activeScreen.src}
                    alt={`${title} — ${activeScreen.label}`}
                    fill
                    priority={priority}
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 75vw, 960px"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.025]"
                  />
                </div>
              </Link>

              {/* Floating Companion Phone Mockup (Desktop) */}
              {mobileOverlaySrc && (
                <button
                  type="button"
                  onClick={() => setActiveId('mobile')}
                  aria-label={`View ${title} mobile screen`}
                  className="hidden sm:block absolute -bottom-6 -right-3 md:-right-6 z-20 w-[138px] md:w-[162px] rounded-[1.8rem] border-[4px] border-[#22222A] bg-[#0B0B0E] p-1 shadow-[0_28px_70px_rgba(0,0,0,0.65)] ring-1 ring-white/20 transition-transform duration-300 hover:-translate-y-2 hover:scale-[1.03] cursor-pointer"
                >
                  <div className="mx-auto mb-1 h-2.5 w-12 rounded-full bg-black" />
                  <div className="relative aspect-[9/18.5] w-full overflow-hidden rounded-[1.35rem] bg-black">
                    <Image
                      src={mobileOverlaySrc}
                      alt={`${title} mobile companion`}
                      fill
                      sizes="170px"
                      className="object-cover object-top"
                    />
                  </div>
                </button>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Interactive Screen Switcher Bar */}
      {screens.length > 1 && (
        <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
          <div
            className={`inline-flex items-center gap-1 rounded-full p-1 ${
              darkBackdrop
                ? 'border border-white/15 bg-white/[0.05]'
                : 'border border-black/15 bg-black/[0.05]'
            }`}
            role="tablist"
            aria-label={`${title} screen previews`}
          >
            {screens.map((screen) => {
              const active = screen.id === activeId;
              return (
                <button
                  key={screen.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveId(screen.id)}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    active
                      ? 'bg-[#FF4D1C] text-white shadow-md'
                      : darkBackdrop
                        ? 'text-white/65 hover:text-white'
                        : 'text-black/65 hover:text-black'
                  }`}
                >
                  {screen.label}
                </button>
              );
            })}
          </div>

          <span
            className={`font-mono-tech text-[10px] uppercase tracking-[0.16em] ${
              darkBackdrop ? 'text-white/40' : 'text-black/45'
            }`}
          >
            Interactive Device Preview
          </span>
        </div>
      )}
    </div>
  );
}
