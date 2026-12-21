'use client';

import { motion, useScroll, useSpring, useTransform } from 'framer-motion';

/**
 * Full-document organic thick Electric Signal Vermilion (#FF4D1C) ribbon.
 * Positioned at z-[12] inside <main className="relative"> so it flows visibly
 * OVER all dark/light section backgrounds (z-0) and cleanly BEHIND all
 * headlines, device mockups, and interactive cards (z-20) — physically
 * connecting every project chapter from top to bottom.
 */
export default function ScrollRibbon() {
  const { scrollYProgress } = useScroll();
  // Offset slightly ahead so the glowing tip draws right through the middle of the viewport
  const leadProgress = useTransform(scrollYProgress, [0, 0.94], [0.08, 1]);
  const smoothProgress = useSpring(leadProgress, {
    stiffness: 340,
    damping: 34,
    mass: 0.2,
    restDelta: 0.001,
  });

  // Sweeping organic S-curves spanning the full document height
  const ribbonPath =
    'M 720 40 C 1180 420, 140 820, 680 1280 C 1220 1740, 160 2200, 700 2680 C 1200 3140, 160 3600, 680 4080 C 1180 4540, 200 5000, 700 5460 C 1160 5900, 240 6340, 700 6800';

  return (
    <>
      {/* Desktop & Tablet: Full-Document Organic Thick Ribbon */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none absolute inset-0 z-[12] hidden overflow-hidden md:block"
      >
        <svg
          viewBox="0 0 1440 6840"
          preserveAspectRatio="none"
          className="h-full w-full"
        >
          <defs>
            <linearGradient id="vermilionFlow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FF4D1C" stopOpacity="0.92" />
              <stop offset="50%" stopColor="#FF6B3D" stopOpacity="0.88" />
              <stop offset="100%" stopColor="#FF4D1C" stopOpacity="0.95" />
            </linearGradient>
            <filter id="vermilionGlow" x="-15%" y="-2%" width="130%" height="104%">
              <feGaussianBlur stdDeviation="10" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* Subtle guide path */}
          <path
            d={ribbonPath}
            fill="none"
            stroke="#FF4D1C"
            strokeOpacity="0.12"
            strokeWidth="3"
          />

          {/* Thick Scroll-Drawn Electric Signal Vermilion Ribbon */}
          <motion.path
            d={ribbonPath}
            fill="none"
            stroke="url(#vermilionFlow)"
            strokeWidth="14"
            strokeLinecap="round"
            filter="url(#vermilionGlow)"
            style={{ pathLength: smoothProgress }}
          />
        </svg>
      </div>

      {/* Mobile: Clean Left-Margin Glowing Kinetic Ribbon */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed top-0 bottom-0 left-1.5 z-40 w-1.5 md:hidden"
      >
        <div className="relative h-full w-full overflow-hidden rounded-full bg-[#FF4D1C]/15">
          <motion.div
            style={{ scaleY: smoothProgress }}
            className="h-full w-full origin-top rounded-full bg-[#FF4D1C] shadow-[0_0_16px_rgba(255,77,28,0.9)]"
          />
        </div>
      </div>
    </>
  );
}
