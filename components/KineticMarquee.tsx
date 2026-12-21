'use client';

import { motion } from 'framer-motion';

const items = [
  'FULL-STACK PRODUCT ENGINEERING',
  'SAAS & FINTECH',
  'DISTRIBUTED SYSTEMS',
  'INTERACTIVE EXPERIENCES',
  'MULTI-DEVICE CRAFT',
  'NEXT.JS · TYPESCRIPT · POSTGRESQL',
];

export default function KineticMarquee() {
  const renderSet = (prefix: string) => (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((item, idx) => (
        <div key={`${prefix}-${idx}`} className="flex items-center gap-8">
          <span
            className={
              idx % 2 === 0
                ? 'font-poster text-3xl sm:text-4xl tracking-tight text-white'
                : 'font-mono-tech text-xs font-semibold uppercase tracking-[0.22em] text-black/80'
            }
          >
            {item}
          </span>
          <span className="h-2 w-2 rotate-45 bg-black/75" />
        </div>
      ))}
    </div>
  );

  return (
    <div
      aria-label="Engineering disciplines"
      className="relative z-10 overflow-hidden bg-[#FF4D1C] py-3.5 select-none shadow-[0_12px_40px_rgba(255,77,28,0.25)]"
    >
      <motion.div
        className="flex w-max whitespace-nowrap will-change-transform"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          duration: 24,
          ease: 'linear',
          repeat: Infinity,
        }}
      >
        {renderSet('a')}
        {renderSet('b')}
      </motion.div>
    </div>
  );
}
