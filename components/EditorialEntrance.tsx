'use client';

import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function EditorialEntrance() {
  const [visible, setVisible] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const seen = sessionStorage.getItem('ap-kinetic-entrance-v2');
    if (seen) return;

    setVisible(true);
    sessionStorage.setItem('ap-kinetic-entrance-v2', '1');

    const start = performance.now();
    const duration = 900;
    let raf = 0;

    const tick = (now: number) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (pct < 100) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => setVisible(false), 240);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="kinetic-entrance"
          initial={{ y: 0 }}
          exit={{
            y: '-100%',
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] },
          }}
          onClick={() => setVisible(false)}
          className="no-print fixed inset-0 z-[120] flex cursor-pointer flex-col justify-between bg-[#060608] px-6 py-8 text-[#F5F5F2] sm:px-12 sm:py-10"
          aria-label="Intro sequence — tap to enter"
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between font-mono-tech text-[10px] uppercase tracking-[0.24em] text-white/45">
            <span>AP. · STUDIO</span>
            <span className="text-[#FF4D1C]">● LOADING EXPERIENCE</span>
          </div>

          {/* Center Monumental Typography */}
          <div className="mx-auto text-center space-y-2">
            <div className="overflow-hidden">
              <motion.p
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="font-mono-tech text-[11px] uppercase tracking-[0.3em] text-[#FF4D1C]"
              >
                Full-Stack Product Engineer
              </motion.p>
            </div>
            <div className="overflow-hidden">
              <motion.h1
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                transition={{ duration: 0.6, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
                className="font-poster text-[clamp(4.2rem,15vw,11rem)] leading-[0.86] text-white"
              >
                ADEWALE PETER
              </motion.h1>
            </div>
          </div>

          {/* Bottom High-Voltage Vermilion Progress */}
          <div className="space-y-3">
            <div className="flex items-end justify-between">
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.22em] text-white/40">
                Tap anywhere to skip
              </span>
              <span className="font-poster text-5xl sm:text-6xl leading-none tabular-nums text-[#FF4D1C]">
                {String(progress).padStart(2, '0')}
              </span>
            </div>
            <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
              <div
                className="h-full rounded-full bg-[#FF4D1C] shadow-[0_0_20px_rgba(255,77,28,0.8)] transition-all duration-75"
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
