'use client';

import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * Organic, choreographed thick Electric Signal Vermilion (#FF4D1C) ribbon
 * that draws itself down the page 1:1 with scroll, curving gently between
 * chapters and illuminating milestone nodes.
 * - Desktop: sculpted curved S-ribbon woven behind the showcase chapters.
 * - Mobile: clean left-margin kinetic thread so it never collides with text.
 */
export default function ScrollRibbon() {
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    restDelta: 0.001,
  });

  // Illuminate milestone nodes as progress passes each threshold
  const n1 = useTransform(smoothProgress, [0.06, 0.11], [0.15, 1]);
  const n2 = useTransform(smoothProgress, [0.24, 0.30], [0.15, 1]);
  const n3 = useTransform(smoothProgress, [0.46, 0.52], [0.15, 1]);
  const n4 = useTransform(smoothProgress, [0.68, 0.74], [0.15, 1]);
  const n5 = useTransform(smoothProgress, [0.88, 0.94], [0.15, 1]);

  const desktopPath =
    'M 600 0 C 980 260, 220 560, 600 920 C 980 1280, 220 1620, 600 1980 C 980 2340, 240 2680, 600 3040 C 940 3380, 320 3700, 600 4000';

  return (
    <>
      {/* Desktop: Organic Flowing Thick Ribbon */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed inset-0 z-0 hidden overflow-hidden lg:block"
      >
        <svg
          viewBox="0 0 1200 4000"
          preserveAspectRatio="none"
          className="h-full w-full opacity-[0.42]"
        >
          <defs>
            <linearGradient id="vermilionRibbon" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FF4D1C" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#FF6B3D" stopOpacity="0.85" />
              <stop offset="100%" stopColor="#FF4D1C" stopOpacity="1" />
            </linearGradient>
            <filter id="ribbonGlow" x="-20%" y="-5%" width="140%" height="110%">
              <feGaussianBlur stdDeviation="8" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle ghost track */}
          <path
            d={desktopPath}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className="text-white/[0.06]"
          />

          {/* Thick Scroll-Drawn Electric Signal Vermilion Ribbon */}
          <motion.path
            d={desktopPath}
            fill="none"
            stroke="url(#vermilionRibbon)"
            strokeWidth="12"
            strokeLinecap="round"
            filter="url(#ribbonGlow)"
            style={{ pathLength: smoothProgress }}
          />

          {/* Illuminated Milestone Nodes */}
          <motion.circle cx="600" cy="360" r="14" fill="#FF4D1C" style={{ opacity: n1 }} />
          <motion.circle cx="600" cy="920" r="16" fill="#FF4D1C" style={{ opacity: n2 }} />
          <motion.circle cx="600" cy="1980" r="16" fill="#FF4D1C" style={{ opacity: n3 }} />
          <motion.circle cx="600" cy="3040" r="16" fill="#FF4D1C" style={{ opacity: n4 }} />
          <motion.circle cx="600" cy="3760" r="16" fill="#FF4D1C" style={{ opacity: n5 }} />
        </svg>
      </div>

      {/* Mobile: Simplified Non-Intrusive Left-Edge Kinetic Thread */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed top-0 bottom-0 left-1.5 z-40 w-1.5 lg:hidden"
      >
        <div className="relative h-full w-full overflow-hidden rounded-full bg-white/[0.06]">
          <motion.div
            style={{ scaleY: smoothProgress }}
            className="h-full w-full origin-top rounded-full bg-[#FF4D1C] shadow-[0_0_14px_rgba(255,77,28,0.85)]"
          />
        </div>
      </div>
    </>
  );
}
