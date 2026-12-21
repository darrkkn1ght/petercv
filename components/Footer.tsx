'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { siteConfig } from '@/data/site';
import CopyEmailButton from './CopyEmailButton';

export default function Footer() {
  const [clockText, setClockText] = useState<string>('');

  useEffect(() => {
    const updateClock = () => {
      try {
        const now = new Date();
        const myTime = new Intl.DateTimeFormat('en-GB', {
          timeZone: siteConfig.timezone,
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now);

        const visitorTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const visitorTime = new Intl.DateTimeFormat('en-GB', {
          hour: '2-digit',
          minute: '2-digit',
          hour12: false,
        }).format(now);

        const visitorZoneShort =
          new Intl.DateTimeFormat('en-US', { timeZoneName: 'short' })
            .formatToParts(now)
            .find((p) => p.type === 'timeZoneName')?.value ?? '';

        if (visitorTz === siteConfig.timezone || myTime === visitorTime) {
          setClockText(`Same timezone · ${myTime} WAT`);
        } else {
          setClockText(
            `My time ${myTime} WAT · Your time ${visitorTime}${visitorZoneShort ? ` ${visitorZoneShort}` : ''}`
          );
        }
      } catch {
        setClockText('WAT');
      }
    };
    updateClock();
    const id = setInterval(updateClock, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <footer className="no-print border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto max-w-6xl px-5 py-16 sm:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Identity Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <span className="font-serif-display text-3xl text-[var(--ink)]">
                {siteConfig.monogram}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border)] px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[var(--ink-muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--emerald)]" />
                Open to select projects
              </span>
            </div>
            <p className="max-w-sm text-sm leading-relaxed text-[var(--ink-muted)]">
              {siteConfig.name} — {siteConfig.title}. Designing and shipping full-stack web products, SaaS platforms, commerce systems, and digital experiences from Ibadan, Nigeria.
            </p>
            <div className="pt-1">
              <CopyEmailButton className="font-mono-tech text-xs text-[var(--ink)] hover:text-[var(--accent)]" />
            </div>
          </div>

          {/* Navigation */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
              Navigation
            </p>
            <ul className="space-y-2 text-sm text-[var(--ink-muted)]">
              <li><Link href="/" className="hover:text-[var(--ink)] transition-colors">Home</Link></li>
              <li><Link href="/work" className="hover:text-[var(--ink)] transition-colors">Selected Work</Link></li>
              <li><Link href="/about" className="hover:text-[var(--ink)] transition-colors">About &amp; Craft</Link></li>
              <li><Link href="/resume" className="hover:text-[var(--ink)] transition-colors">Interactive Resume</Link></li>
              <li><Link href="/contact" className="hover:text-[var(--ink)] transition-colors">Contact</Link></li>
            </ul>
          </div>

          {/* Socials & Location */}
          <div className="md:col-span-4 space-y-3">
            <p className="font-mono-tech text-[11px] uppercase tracking-[0.18em] text-[var(--ink-subtle)]">
              Connect
            </p>
            <ul className="space-y-2 text-sm text-[var(--ink-muted)]">
              <li>
                <a href={siteConfig.socials.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)] transition-colors">
                  GitHub ↗
                </a>
              </li>
              <li>
                <a href={siteConfig.socials.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)] transition-colors">
                  LinkedIn ↗
                </a>
              </li>
              <li>
                <a href={siteConfig.socials.twitter} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)] transition-colors">
                  X (Twitter) ↗
                </a>
              </li>
              <li>
                <a href={siteConfig.socials.instagram} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--ink)] transition-colors">
                  Instagram ↗
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-14 flex flex-col gap-3 border-t border-[var(--border)] pt-6 text-xs text-[var(--ink-subtle)] sm:flex-row sm:items-center sm:justify-between">
          <div>
            © {new Date().getFullYear()} {siteConfig.name}. Engineered with Next.js &amp; TypeScript.
          </div>
          <div className="flex flex-wrap items-center gap-5">
            {clockText && (
              <span className="inline-flex items-center gap-2 text-[var(--ink-muted)]">
                <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
                <span>{clockText}</span>
              </span>
            )}
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="font-medium text-[var(--ink-muted)] hover:text-[var(--ink)] transition-colors cursor-pointer"
            >
              Back to top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
