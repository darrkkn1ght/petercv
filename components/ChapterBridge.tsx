'use client';

import { useRef } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

interface ChapterBridgeProps {
  fromBg: string;
  toBg: string;
  label: string;
  flip?: boolean;
}

/**
 * Dedicated sculptural Electric Signal Vermilion (#FF4D1C) curved connector
 * placed strictly at the seam between two chapters. Never collides with text
 * or mockups, and works cleanly on both mobile and desktop.
 */
export default function ChapterBridge({
  fromBg,
  toBg,
  label,
  flip = false,
}: ChapterBridgeProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 90%', 'end 35%'],
  });

  const smooth = useSpring(scrollYProgress, {
    stiffness: 260,
    damping: 30,
    mass: 0.25,
  });

  const path = flip
    ? 'M 620 0 C 620 65, 380 55, 380 120'
    : 'M 380 0 C 380 65, 620 55, 620 120';

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className="relative h-24 sm:h-28 w-full overflow-hidden select-none"
      style={{
        background: `linear-gradient(to bottom, ${fromBg} 0%, ${fromBg} 50%, ${toBg} 50%, ${toBg} 100%)`,
      }}
    >
      {/* Crisp subtle hairline across the seam */}
      <div className="absolute inset-x-0 top-1/2 h-px bg-white/10" />

      {/* Sculptural Curved Vermilion Connector */}
      <svg
        viewBox="0 0 1000 120"
        preserveAspectRatio="none"
        className="absolute inset-0 h-full w-full"
      >
        {/* Quiet guide track */}
        <path
          d={path}
          fill="none"
          stroke="#FF4D1C"
          strokeOpacity="0.16"
          strokeWidth="2.5"
        />
        {/* Animated Electric Signal Vermilion stroke */}
        <motion.path
          d={path}
          fill="none"
          stroke="#FF4D1C"
          strokeWidth="5"
          strokeLinecap="round"
          style={{ pathLength: smooth }}
        />
      </svg>

      {/* Center Milestone Pill */}
      <div className="relative z-10 flex h-full items-center justify-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-[#FF4D1C]/40 bg-[#0B0B0F] px-3.5 py-1 text-[11px] font-semibold tracking-wider text-white shadow-[0_6px_24px_rgba(255,77,28,0.28)]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#FF4D1C]" />
          <span>{label}</span>
        </span>
      </div>
    </div>
  );
}
