'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const STORAGE_KEY = 'ap-cinema-entrance-v6';

/**
 * Bulletproof 3-beat cinema entrance (~4.2s total, tap anywhere to skip):
 * - Pre-paint `#ap-intro-shield` (z-125) stays solid pitch-black underneath during Beats 1 & 2,
 *   guaranteeing ZERO flash of the landing page before or between beats.
 * - `sessionStorage` is written ONLY on completion or manual skip so React StrictMode
 *   can never abort or skip the sequence midway.
 * - Shield is removed at the exact start of Beat 3 (`split`) while both shutters (z-130)
 *   are still closed, then the shutters glide smoothly apart to unveil the Hero.
 */
export default function EditorialEntrance() {
  const [phase, setPhase] = useState<'idle' | 'monogram' | 'wordmark' | 'split' | 'done'>('idle');
  const timersRef = useRef<ReturnType<typeof setTimeout>[]>([]);

  const finishIntro = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
    try {
      sessionStorage.setItem(STORAGE_KEY, '1');
    } catch {}
    document.documentElement.removeAttribute('data-intro');
    document.body.style.overflow = '';
    setPhase('done');
  };

  useEffect(() => {
    let alreadySeen = false;
    try {
      alreadySeen = Boolean(sessionStorage.getItem(STORAGE_KEY));
    } catch {}

    if (alreadySeen) {
      document.documentElement.removeAttribute('data-intro');
      setPhase('done');
      return;
    }

    // Lock scroll while the cinema sequence plays
    document.body.style.overflow = 'hidden';
    setPhase('monogram');

    const t1 = setTimeout(() => {
      setPhase('wordmark');
    }, 1750);

    const t2 = setTimeout(() => {
      // Remove the solid shield behind our closed shutters right before they split open
      document.documentElement.removeAttribute('data-intro');
      setPhase('split');
    }, 3300);

    const t3 = setTimeout(() => {
      finishIntro();
    }, 4300);

    timersRef.current = [t1, t2, t3];

    return () => {
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
      document.body.style.overflow = '';
    };
  }, []);

  if (phase === 'idle' || phase === 'done') return null;

  const isSplitting = phase === 'split';

  return (
    <div
      onClick={finishIntro}
      aria-label="Intro sequence — tap to skip"
      className="no-print fixed inset-0 z-[130] cursor-pointer overflow-hidden select-none"
    >
      {/* Top Cinema Shutter */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: isSplitting ? '-100%' : 0 }}
        transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#060608] border-b border-[#FF4D1C]/50 shadow-[0_8px_40px_rgba(255,77,28,0.25)]"
      />

      {/* Bottom Cinema Shutter */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: isSplitting ? '100%' : 0 }}
        transition={{ duration: 0.95, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#060608] border-t border-[#FF4D1C]/50 shadow-[0_-8px_40px_rgba(255,77,28,0.25)]"
      />

      {/* Center Electric Signal Vermilion Light Seam */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={
          phase === 'wordmark'
            ? { scaleX: 1, opacity: 1 }
            : isSplitting
              ? { scaleX: 1.15, opacity: 0 }
              : { scaleX: 0.12, opacity: 0.25 }
        }
        transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute top-1/2 left-0 right-0 z-10 h-[2px] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#FF4D1C] to-transparent shadow-[0_0_28px_rgba(255,77,28,1)]"
      />

      {/* Center Stage Content */}
      <motion.div
        animate={{ opacity: isSplitting ? 0 : 1, scale: isSplitting ? 1.08 : 1 }}
        transition={{ duration: 0.42, ease: 'easeOut' }}
        className="relative z-20 flex h-full w-full flex-col items-center justify-center px-6"
      >
        {/* Breathing Ambient Vermilion Halo */}
        <motion.div
          aria-hidden="true"
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: [0.85, 1.15, 1], opacity: [0.15, 0.3, 0.22] }}
          transition={{ duration: 2.2, ease: 'easeInOut' }}
          className="pointer-events-none absolute h-80 w-80 rounded-full bg-[#FF4D1C] blur-[120px]"
        />

        <AnimatePresence mode="wait">
          {phase === 'monogram' && (
            <motion.div
              key="beat-monogram"
              initial={{ opacity: 0, scale: 0.55 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.45, filter: 'blur(10px)' }}
              transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex items-center justify-center"
              style={{ perspective: '1000px' }}
            >
              {/* Outer Clockwise Orbital Ring */}
              <motion.svg
                width="220"
                height="220"
                viewBox="0 0 220 220"
                initial={{ rotate: 0, opacity: 0 }}
                animate={{ rotate: 360, opacity: 1 }}
                transition={{ duration: 1.7, ease: [0.16, 1, 0.3, 1] }}
                className="absolute"
              >
                <circle
                  cx="110"
                  cy="110"
                  r="102"
                  fill="none"
                  stroke="rgba(255,255,255,0.1)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="110"
                  cy="110"
                  r="102"
                  fill="none"
                  stroke="#FF4D1C"
                  strokeWidth="3.5"
                  strokeDasharray="150 490"
                  strokeLinecap="round"
                />
              </motion.svg>

              {/* Inner Counter-Rotating Precision Ring */}
              <motion.svg
                width="164"
                height="164"
                viewBox="0 0 164 164"
                initial={{ rotate: 0, opacity: 0 }}
                animate={{ rotate: -270, opacity: 0.85 }}
                transition={{ duration: 1.7, ease: [0.16, 1, 0.3, 1] }}
                className="absolute"
              >
                <circle
                  cx="82"
                  cy="82"
                  r="76"
                  fill="none"
                  stroke="rgba(255,77,28,0.45)"
                  strokeWidth="1.5"
                  strokeDasharray="12 18"
                />
              </motion.svg>

              {/* Weighted 360° 3D-Spinning AP. Initials */}
              <motion.div
                initial={{ rotateY: -360, scale: 0.6 }}
                animate={{ rotateY: 0, scale: 1 }}
                transition={{
                  duration: 1.4,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="font-display text-6xl sm:text-7xl text-white tracking-tighter"
                style={{ transformStyle: 'preserve-3d' }}
              >
                AP<span className="text-[#FF4D1C]">.</span>
              </motion.div>
            </motion.div>
          )}

          {phase === 'wordmark' && (
            <motion.div
              key="beat-wordmark"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="text-center space-y-4"
            >
              <div className="flex flex-wrap items-center justify-center gap-x-4 overflow-hidden">
                <motion.span
                  initial={{ y: '-115%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                  className="font-poster text-[clamp(3.8rem,15vw,10rem)] leading-[0.86] text-white"
                >
                  ADEWALE
                </motion.span>
                <motion.span
                  initial={{ y: '115%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.65, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
                  className="font-poster text-[clamp(3.8rem,15vw,10rem)] leading-[0.86] text-white/45"
                >
                  PETER<span className="text-[#FF4D1C]">.</span>
                </motion.span>
              </div>
              <div className="overflow-hidden">
                <motion.p
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.55, delay: 0.32, ease: [0.16, 1, 0.3, 1] }}
                  className="text-xs sm:text-sm font-semibold uppercase tracking-[0.36em] text-[#FF4D1C]"
                >
                  Full-Stack Product Engineer
                </motion.p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quiet bottom skip hint */}
        <div className="absolute bottom-8 text-[11px] font-medium tracking-widest uppercase text-white/35">
          Tap anywhere to skip
        </div>
      </motion.div>
    </div>
  );
}
