'use client';

import { useEffect, useState } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

const chapters = [
  { id: 'hero', label: 'Start' },
  { id: 'selected-work', label: 'Flagships' },
  { id: 'systems', label: 'Systems' },
  { id: 'live-apps', label: 'Live Apps' },
  { id: 'architecture', label: 'Topology' },
  { id: 'contact-cta', label: 'Contact' },
];

/**
 * Interactive right-edge vertical chapter spine (desktop xl+ only).
 * Zero overlap with page content, glowing Vermilion fill, clickable chapter jumps.
 */
export default function ChapterRail() {
  const [activeId, setActiveId] = useState('hero');
  const { scrollYProgress } = useScroll();
  const scaleY = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 30,
  });

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    chapters.forEach((chapter) => {
      const el = document.getElementById(chapter.id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveId(chapter.id);
            }
          });
        },
        { rootMargin: '-40% 0px -45% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => observers.forEach((o) => o.disconnect());
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <aside
      aria-label="Section navigation"
      className="no-print fixed right-5 top-1/2 z-40 hidden -translate-y-1/2 xl:flex flex-col items-end"
    >
      <div className="relative flex flex-col items-center gap-5 rounded-full border border-white/10 bg-[#0B0B0F]/80 px-2.5 py-4 backdrop-blur-md shadow-xl">
        {/* Background vertical track */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-5 bottom-5 left-1/2 w-[2px] -translate-x-1/2 rounded-full bg-white/15 overflow-hidden"
        >
          <motion.div
            style={{ scaleY }}
            className="h-full w-full origin-top bg-[#FF4D1C]"
          />
        </div>

        {chapters.map((chapter) => {
          const isActive = activeId === chapter.id;
          return (
            <button
              key={chapter.id}
              type="button"
              onClick={() => scrollTo(chapter.id)}
              aria-label={`Jump to ${chapter.label}`}
              className="group relative z-10 flex items-center justify-center p-1 cursor-pointer"
            >
              {/* Hover / Active Pill Label to the left */}
              <span
                className={`pointer-events-none absolute right-8 rounded-full px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap transition-all duration-200 ${
                  isActive
                    ? 'opacity-100 translate-x-0 bg-[#FF4D1C] text-white shadow-md'
                    : 'opacity-0 translate-x-2 bg-[#141419] text-white/80 border border-white/10 group-hover:opacity-100 group-hover:translate-x-0'
                }`}
              >
                {chapter.label}
              </span>

              {/* Node Dot */}
              <span
                className={`block rounded-full transition-all duration-200 ${
                  isActive
                    ? 'h-3 w-3 bg-[#FF4D1C] ring-4 ring-[#FF4D1C]/25'
                    : 'h-2 w-2 bg-white/40 group-hover:bg-white'
                }`}
              />
            </button>
          );
        })}
      </div>
    </aside>
  );
}
