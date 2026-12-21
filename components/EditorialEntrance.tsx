'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function EditorialEntrance() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const seen = sessionStorage.getItem('ap-entrance-seen');
    if (seen) return;

    setVisible(true);
    sessionStorage.setItem('ap-entrance-seen', '1');

    const start = performance.now();
    const duration = 950;
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 260);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="editorial-entrance"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          onClick={() => setVisible(false)}
          className="no-print fixed inset-0 z-[120] flex cursor-pointer flex-col justify-between bg-[#0A0A0B] px-6 py-8 text-[#F4F3EF] sm:px-12 sm:py-10"
          aria-label="Intro sequence — click to skip"
        >
          {/* Top Coordinate Strip */}
          <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.22em] text-[#8A8A93]">
            <span>AP. · DIGITAL HEADQUARTERS</span>
            <span className="hidden sm:inline">07.3775° N · 3.9470° E</span>
          </div>

          {/* Center Kinetic Wordmark */}
          <div className="mx-auto max-w-4xl text-center space-y-4">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%', opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono-tech text-xs uppercase tracking-[0.28em] text-[#E85D2A]"
              >
                Full-Stack Product Engineer
              </motion.p>
            </div>
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.65, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="font-serif-display text-5xl tracking-tight sm:text-7xl md:text-8xl"
              >
                Adewale Peter{' '}
                <span className="italic text-[#8A8A93]">Tomiwa</span>
              </motion.h1>
            </div>
          </div>

          {/* Bottom Hairline Progress */}
          <div className="space-y-3">
            <div className="flex items-end justify-between font-mono-tech text-xs">
              <span className="text-[10px] uppercase tracking-[0.2em] text-[#64646E]">
                Click anywhere to enter
              </span>
              <span className="font-serif-display text-3xl tabular-nums leading-none text-[#F4F3EF]">
                {String(progress).padStart(2, '0')}
              </span>
            </div>
            <div className="h-px w-full bg-white/10 overflow-hidden">
              <div
                className="h-full bg-[#E85D2A] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
