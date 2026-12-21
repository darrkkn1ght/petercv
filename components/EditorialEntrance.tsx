'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

/**
 * Dramatic 3-beat cinematic entrance (~2.3s total, tap anywhere to skip):
 * Beat 1 (0.0s–0.85s): Weighted 3D spinning `AP.` monogram inside an orbital Vermilion ring.
 * Beat 2 (0.85s–1.65s): Full `ADEWALE PETER.` kinetic reveal + Vermilion light slash.
 * Beat 3 (1.65s–2.35s): Split-shutter cinema doors sweep open (top up, bottom down) unveiling the Hero.
 */
export default function EditorialEntrance() {
  const [phase, setPhase] = useState<'hidden' | 'monogram' | 'wordmark' | 'split'>('hidden');

  useEffect(() => {
    const seen = sessionStorage.getItem('ap-cinema-entrance-v3');
    if (seen) return;

    sessionStorage.setItem('ap-cinema-entrance-v3', '1');
    setPhase('monogram');

    const t1 = setTimeout(() => setPhase('wordmark'), 900);
    const t2 = setTimeout(() => setPhase('split'), 1750);
    const t3 = setTimeout(() => setPhase('hidden'), 2550);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
    };
  }, []);

  if (phase === 'hidden') return null;

  const isSplitting = phase === 'split';

  return (
    <div
      onClick={() => setPhase('hidden')}
      aria-label="Intro sequence — tap to skip"
      className="no-print fixed inset-0 z-[130] cursor-pointer overflow-hidden select-none"
    >
      {/* Top Cinema Shutter */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: isSplitting ? '-100%' : 0 }}
        transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-x-0 top-0 h-1/2 bg-[#060608] border-b border-[#FF4D1C]/35"
      />

      {/* Bottom Cinema Shutter */}
      <motion.div
        initial={{ y: 0 }}
        animate={{ y: isSplitting ? '100%' : 0 }}
        transition={{ duration: 0.72, ease: [0.76, 0, 0.24, 1] }}
        className="absolute inset-x-0 bottom-0 h-1/2 bg-[#060608] border-t border-[#FF4D1C]/35"
      />

      {/* Center Electric Signal Vermilion Split Flash */}
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        animate={
          phase === 'wordmark'
            ? { scaleX: 1, opacity: 0.9 }
            : isSplitting
              ? { scaleX: 1.2, opacity: 0 }
              : { scaleX: 0, opacity: 0 }
        }
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="pointer-events-none absolute top-1/2 left-0 right-0 z-10 h-[2px] -translate-y-1/2 bg-gradient-to-r from-transparent via-[#FF4D1C] to-transparent shadow-[0_0_24px_rgba(255,77,28,0.95)]"
      />

      {/* Center Stage Content */}
      <motion.div
        animate={{ opacity: isSplitting ? 0 : 1, scale: isSplitting ? 1.06 : 1 }}
        transition={{ duration: 0.32, ease: 'easeOut' }}
        className="relative z-20 flex h-full w-full flex-col items-center justify-center px-6"
      >
        {/* Subtle Ambient Vermilion Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute h-64 w-64 rounded-full bg-[#FF4D1C] opacity-20 blur-[100px]"
        />

        <AnimatePresence mode="wait">
          {phase === 'monogram' && (
            <motion.div
              key="beat-monogram"
              initial={{ opacity: 0, scale: 0.65 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.35, filter: 'blur(8px)' }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex items-center justify-center"
              style={{ perspective: '900px' }}
            >
              {/* Outer Spinning Orbital Ring */}
              <motion.svg
                width="176"
                height="176"
                viewBox="0 0 176 176"
                initial={{ rotate: 0 }}
                animate={{ rotate: 360 }}
                transition={{ duration: 1.1, ease: [0.22, 1, 0.36, 1] }}
                className="absolute"
              >
                <circle
                  cx="88"
                  cy="88"
                  r="82"
                  fill="none"
                  stroke="rgba(255,255,255,0.12)"
                  strokeWidth="1.5"
                />
                <circle
                  cx="88"
                  cy="88"
                  r="82"
                  fill="none"
                  stroke="#FF4D1C"
                  strokeWidth="3"
                  strokeDasharray="120 400"
                  strokeLinecap="round"
                />
              </motion.svg>

              {/* Weighted 3D-Spinning AP. Initials */}
              <motion.div
                initial={{ rotateY: -220, scale: 0.7 }}
                animate={{ rotateY: 0, scale: 1 }}
                transition={{
                  duration: 0.78,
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
              transition={{ duration: 0.25 }}
              className="text-center space-y-3"
            >
              <div className="overflow-hidden">
                <motion.div
                  initial={{ y: '110%' }}
                  animate={{ y: 0 }}
                  transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
                  className="font-poster text-[clamp(3.6rem,14vw,9.5rem)] leading-[0.86] text-white"
                >
                  ADEWALE{' '}
                  <span className="text-white/45">PETER</span>
                  <span className="text-[#FF4D1C]">.</span>
                </motion.div>
              </div>
              <div className="overflow-hidden">
                <motion.p
                  initial={{ y: '100%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.42, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className="text-xs sm:text-sm font-semibold uppercase tracking-[0.32em] text-[#FF4D1C]"
                >
                  Full-Stack Product Engineer
                </motion.p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Quiet bottom skip hint */}
        <div className="absolute bottom-8 text-[11px] font-medium tracking-widest uppercase text-white/35">
          Tap anywhere to enter
        </div>
      </motion.div>
    </div>
  );
}
