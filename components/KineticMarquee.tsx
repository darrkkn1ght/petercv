'use client';

import { motion } from 'framer-motion';

const items = [
  'Full-Stack Product Engineering',
  'SaaS & Fintech Systems',
  'Distributed Commerce',
  'Clinical Healthcare Platforms',
  'Parallel Settlement Pipelines',
  'Editorial UI & Motion Craft',
  'Next.js · TypeScript · PostgreSQL',
];

export default function KineticMarquee() {
  const renderSet = (prefix: string) => (
    <div className="flex shrink-0 items-center gap-8 pr-8">
      {items.map((item, idx) => (
        <div key={`${prefix}-${idx}`} className="flex items-center gap-8">
          <span
            className={
              idx % 2 === 0
                ? 'font-serif-display text-2xl italic text-[var(--ink)]'
                : 'font-mono-tech text-xs uppercase tracking-[0.2em] text-[var(--ink-muted)]'
            }
          >
            {item}
          </span>
          <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
        </div>
      ))}
    </div>
  );

  return (
    <div
      aria-label="Engineering disciplines"
      className="relative overflow-hidden border-b border-[var(--border)] bg-[var(--surface)]/55 py-4 select-none"
    >
      <motion.div
        className="flex w-max whitespace-nowrap will-change-transform"
        animate={{ x: ['0%', '-50%'] }}
        transition={{
          duration: 30,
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
