'use client';

import Image from 'next/image';
import { Project } from '@/data/projects';

interface ProjectVisualProps {
  project: Project;
  aspect?: 'wide' | 'tall' | 'card';
  priority?: boolean;
}

export default function ProjectVisual({
  project,
  aspect = 'wide',
  priority = false,
}: ProjectVisualProps) {
  const aspectClass =
    aspect === 'tall'
      ? 'aspect-[4/3] md:aspect-[16/11]'
      : aspect === 'card'
        ? 'aspect-[16/10]'
        : 'aspect-[16/10]';

  // Real screenshot projects — framed in an art-directed studio browser stage
  if (project.visualType === 'screenshot' && project.image) {
    const displayHost = project.liveUrl
      ? project.liveUrl.replace(/^https?:\/\//, '')
      : `${project.slug}.app`;

    return (
      <div
        data-cursor="VIEW CASE STUDY ↗"
        className="group relative w-full overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] p-2.5 sm:p-4 transition-all duration-500 hover:border-[var(--accent)]/60"
      >
        {/* Subtle brand ambient tint */}
        <div
          className="pointer-events-none absolute -top-24 -right-24 h-64 w-64 rounded-full blur-3xl opacity-15 transition-opacity duration-500 group-hover:opacity-30"
          style={{ backgroundColor: project.accent }}
        />

        {/* Minimal studio browser frame */}
        <div className="relative overflow-hidden rounded-xl border border-[var(--border)] bg-[#0C0C0E] shadow-2xl">
          <div className="flex items-center justify-between border-b border-white/10 bg-[#141418] px-3.5 py-2">
            <div className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
              <span className="h-2 w-2 rounded-full bg-white/20" />
            </div>
            <div className="truncate rounded-md bg-white/[0.05] px-2.5 py-0.5 font-mono-tech text-[10px] text-white/55">
              {displayHost}
            </div>
            <div className="flex items-center gap-1.5">
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: project.accent }}
              />
              <span className="hidden font-mono-tech text-[9px] uppercase tracking-wider text-white/60 sm:inline">
                {project.status}
              </span>
            </div>
          </div>

          <div className={`relative w-full ${aspectClass} overflow-hidden bg-[#0A0A0B]`}>
            <Image
              src={project.image}
              alt={`${project.title} — ${project.subtitle}`}
              fill
              priority={priority}
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 65vw, 860px"
              className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.035]"
            />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-60" />
          </div>
        </div>
      </div>
    );
  }

  // Bespoke Architectural / Product Previews
  return (
    <div
      className={`group relative w-full ${aspectClass} overflow-hidden rounded-2xl border border-[var(--border)] bg-[#0E0E11] text-[#F4F3EF] p-5 sm:p-6 flex flex-col justify-between select-none`}
    >
      {/* Subtle architectural grid & ambient accent glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />
      <div
        className="pointer-events-none absolute -top-20 -right-20 h-56 w-56 rounded-full blur-3xl opacity-20 transition-opacity duration-500 group-hover:opacity-35"
        style={{ backgroundColor: project.accent }}
      />

      {/* Top chrome bar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 pb-3">
        <div className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full"
            style={{ backgroundColor: project.accent }}
          />
          <span className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-white/75">
            {project.title}
          </span>
        </div>
        <span className="font-mono-tech text-[10px] uppercase tracking-wider text-white/45">
          {project.status}
        </span>
      </div>

      {/* Domain-specific visual canvas */}
      <div className="relative z-10 my-auto py-3">
        {project.previewVariant === 'healthitude' && (
          <div className="grid grid-cols-12 gap-3 text-left">
            <div className="col-span-7 rounded-xl border border-white/10 bg-white/[0.03] p-3.5 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[10px] uppercase tracking-wider text-emerald-400">
                  /api/professional/clinical
                </span>
                <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 font-mono-tech text-[9px] text-emerald-300">
                  VERIFIED
                </span>
              </div>
              <div className="space-y-1.5">
                {['Provider Discovery → PostgreSQL', 'Consultation → Rx + Diagnosis', 'Break-Glass → EmergencyAuditLog'].map(
                  (row) => (
                    <div
                      key={row}
                      className="flex items-center justify-between rounded-lg border border-white/5 bg-black/30 px-2.5 py-1.5 font-mono-tech text-[10px] text-white/80"
                    >
                      <span>{row}</span>
                      <span className="text-emerald-400">200</span>
                    </div>
                  )
                )}
              </div>
            </div>
            <div className="col-span-5 flex flex-col justify-between rounded-xl border border-white/10 bg-white/[0.03] p-3.5">
              <div className="font-mono-tech text-[9px] uppercase tracking-wider text-white/50">
                Governance
              </div>
              <div className="space-y-1.5 my-2">
                <div className="rounded border border-white/10 bg-black/40 px-2 py-1 font-mono-tech text-[10px] text-white/85">
                  SHA-256 Session
                </div>
                <div className="rounded border border-white/10 bg-black/40 px-2 py-1 font-mono-tech text-[10px] text-white/85">
                  Double-Submit CSRF
                </div>
                <div className="rounded border border-emerald-500/30 bg-emerald-500/10 px-2 py-1 font-mono-tech text-[10px] text-emerald-300">
                  Immutable Audit
                </div>
              </div>
              <div className="font-mono-tech text-[9px] text-white/45">
                React 19 · Prisma · PG
              </div>
            </div>
          </div>
        )}

        {project.previewVariant === 'ticketify' && (
          <div className="grid grid-cols-12 gap-3 items-stretch">
            <div className="col-span-8 rounded-xl border border-white/10 bg-white/[0.03] p-4 flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <span className="font-mono-tech text-[10px] uppercase tracking-widest text-indigo-300">
                  TICKET DROP · CAMPUS PASS
                </span>
                <span className="rounded-full border border-indigo-400/30 bg-indigo-500/15 px-2 py-0.5 font-mono-tech text-[9px] text-indigo-200">
                  1-PER-STUDENT
                </span>
              </div>
              <div className="my-3">
                <div className="font-serif-display text-2xl text-white">
                  Verified Student Allocation
                </div>
                <div className="mt-1 font-mono-tech text-[10px] text-white/55">
                  Student ID Gate → Instant Booking → Auto-Waitlist Promotion
                </div>
              </div>
              <div className="flex gap-2 font-mono-tech text-[9px] text-white/65">
                <span className="rounded border border-white/10 px-2 py-0.5">Next.js 16</span>
                <span className="rounded border border-white/10 px-2 py-0.5">Payload CMS 4</span>
                <span className="rounded border border-white/10 px-2 py-0.5">PostgreSQL</span>
              </div>
            </div>
            <div className="col-span-4 rounded-xl border border-dashed border-white/20 bg-white/[0.04] p-3 flex flex-col items-center justify-center gap-2">
              {/* Stylized QR Matrix */}
              <div className="grid grid-cols-5 gap-1 p-2 rounded-lg bg-white">
                {[1,1,1,0,1, 1,0,1,1,0, 1,1,0,1,1, 0,1,1,0,1, 1,0,1,1,1].map((cell, idx) => (
                  <span
                    key={idx}
                    className={`h-2.5 w-2.5 rounded-[1px] ${cell ? 'bg-[#0E0E11]' : 'bg-transparent'}`}
                  />
                ))}
              </div>
              <span className="font-mono-tech text-[9px] uppercase tracking-widest text-white/60">
                QR VERIFIED
              </span>
            </div>
          </div>
        )}

        {project.previewVariant === 'vatar' && (
          <div className="space-y-2.5">
            <div className="grid grid-cols-3 gap-2.5">
              {[
                { label: 'Public Site', desc: 'Brand, Competitions & Rankings' },
                { label: 'Member Portal', desc: 'Dashboard, Marketplace & Orders' },
                { label: 'Admin Center', desc: 'Moderation, Scores & Audit Logs' },
              ].map((tier) => (
                <div
                  key={tier.label}
                  className="rounded-xl border border-white/10 bg-white/[0.03] p-3"
                >
                  <div className="font-mono-tech text-[10px] uppercase tracking-wider text-amber-400">
                    {tier.label}
                  </div>
                  <div className="mt-1.5 text-[11px] leading-snug text-white/75">
                    {tier.desc}
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-between rounded-xl border border-amber-500/20 bg-amber-500/[0.06] px-3.5 py-2 font-mono-tech text-[10px]">
              <span className="text-amber-200">vatar-lifestyle-by-soft.onrender.com</span>
              <span className="text-emerald-400">● LIVE · SUPABASE RLS</span>
            </div>
          </div>
        )}

        {project.previewVariant === 'bigola' && (
          <div className="space-y-3">
            <div className="grid grid-cols-3 gap-2 font-mono-tech text-[10px]">
              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
                <div className="text-teal-300">Vercel Edge</div>
                <div className="mt-1 text-white/70">Next.js Portals</div>
                <div className="text-[9px] text-white/40">/marketplace · /partner · /owner</div>
              </div>
              <div className="rounded-lg border border-teal-400/30 bg-teal-500/10 p-2.5">
                <div className="text-teal-300">Railway API</div>
                <div className="mt-1 text-white/90">Fastify + RBAC</div>
                <div className="text-[9px] text-teal-200/70">TOTP 2FA · CSRF · Audits</div>
              </div>
              <div className="rounded-lg border border-white/10 bg-white/[0.03] p-2.5">
                <div className="text-teal-300">Railway Worker</div>
                <div className="mt-1 text-white/70">BullMQ Queues</div>
                <div className="text-[9px] text-white/40">order-expiry · infra-health</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2 font-mono-tech text-[10px]">
              <div className="rounded-lg border border-white/10 bg-black/40 px-3 py-2 flex items-center justify-between">
                <span className="text-white/75">Neon PostgreSQL</span>
                <span className="text-teal-300">Pooled + Direct</span>
              </div>
              <div className="rounded-lg border border-white/10 bg-black/40 px-3 py-2 flex items-center justify-between">
                <span className="text-white/75">Upstash Redis</span>
                <span className="text-teal-300">TLS rediss://</span>
              </div>
            </div>
          </div>
        )}

        {project.previewVariant === 'moneysender' && (
          <div className="space-y-2.5 font-mono-tech text-[10px]">
            <div className="flex items-center justify-between rounded-lg border border-orange-500/25 bg-orange-500/10 px-3 py-2">
              <span className="text-orange-200">HYPERFLOW · PARALLEL PIPELINES</span>
              <span className="text-orange-300">COOLDOWN: 30,500ms</span>
            </div>
            <div className="space-y-1.5">
              {[
                { lane: 'LANE-01', status: 'IDEMPOTENT DISPATCH', pct: '92%' },
                { lane: 'LANE-02', status: 'COOLDOWN SYNC', pct: '68%' },
                { lane: 'LANE-03', status: 'TOTP AUTO-2FA READY', pct: '100%' },
              ].map((item) => (
                <div
                  key={item.lane}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2"
                >
                  <div className="flex justify-between text-[9px] text-white/75 mb-1">
                    <span>{item.lane} · {item.status}</span>
                    <span className="text-orange-300">{item.pct}</span>
                  </div>
                  <div className="h-1 w-full rounded-full bg-white/10 overflow-hidden">
                    <div
                      className="h-full rounded-full bg-orange-400"
                      style={{ width: item.pct }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {project.previewVariant === 'tgscout' && (
          <div className="space-y-2.5 font-mono-tech text-[10px]">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-sky-400/25 bg-sky-500/10 p-3">
                <div className="text-sky-300 text-[9px] uppercase">Verified Observation</div>
                <div className="mt-1.5 text-white/85">public_community_discovered</div>
                <div className="text-white/55 text-[9px] mt-0.5">public_profile_resolved</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <div className="text-white/50 text-[9px] uppercase">Possible Association</div>
                <div className="mt-1.5 text-white/75">@username mention</div>
                <div className="text-white/45 text-[9px] mt-0.5">Separated from membership</div>
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-black/40 px-3 py-2 flex justify-between text-[9px] text-white/70">
              <span>Next.js 15 → FastAPI → Celery (--pool=solo)</span>
              <span className="text-sky-300">Neon + Upstash</span>
            </div>
          </div>
        )}

        {project.previewVariant === 'pluggspace' && (
          <div className="space-y-2.5 font-mono-tech text-[10px]">
            <div className="grid grid-cols-2 gap-2">
              {['Proxies (IP / Data)', 'VPN Services', 'Gaming Accounts', 'Digital Accounts'].map(
                (cat) => (
                  <div
                    key={cat}
                    className="rounded-lg border border-white/10 bg-white/[0.03] px-3 py-2 text-white/80"
                  >
                    <span className="text-violet-400 mr-1.5">▸</span>
                    {cat}
                  </div>
                )
              )}
            </div>
            <div className="rounded-lg border border-violet-400/25 bg-violet-500/10 px-3 py-2 flex justify-between text-[9px] text-violet-200">
              <span>Django Modular Commerce · Naira Wallets</span>
              <span>Instant + Manual Fulfilment</span>
            </div>
          </div>
        )}

        {project.previewVariant === 'eljaf' && (
          <div className="space-y-2.5 font-mono-tech text-[10px]">
            <div className="grid grid-cols-2 gap-2.5">
              <div className="rounded-xl border border-emerald-400/25 bg-emerald-500/10 p-3">
                <div className="text-emerald-300 text-[9px] uppercase">Treasury Vault</div>
                <div className="mt-1 text-white/90">AES-256-GCM</div>
                <div className="text-white/50 text-[9px]">Write-only in Admin</div>
              </div>
              <div className="rounded-xl border border-white/10 bg-white/[0.03] p-3">
                <div className="text-white/50 text-[9px] uppercase">Ledger Engine</div>
                <div className="mt-1 text-white/90">Integer-Safe Math</div>
                <div className="text-white/50 text-[9px]">Flutterwave Webhooks</div>
              </div>
            </div>
            <div className="rounded-lg border border-white/10 bg-black/40 px-3 py-2 flex justify-between text-[9px] text-white/70">
              <span>Next.js · Prisma · PostgreSQL</span>
              <span className="text-emerald-300">Vitest Verified</span>
            </div>
          </div>
        )}
      </div>

      {/* Bottom meta strip */}
      <div className="relative z-10 flex items-center justify-between border-t border-white/10 pt-3 font-mono-tech text-[10px] text-white/50">
        <span>{project.category}</span>
        <span>{project.index} / 14</span>
      </div>
    </div>
  );
}
