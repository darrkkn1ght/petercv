'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';

interface TopologyNode {
  id: string;
  tier: string;
  title: string;
  tech: string;
  detail: string;
}

interface DomainBlueprint {
  id: string;
  label: string;
  projectTitle: string;
  projectSlug: string;
  accent: string;
  summary: string;
  nodes: TopologyNode[];
}

const blueprints: DomainBlueprint[] = [
  {
    id: 'saas-rls',
    label: 'SaaS & Row-Level Security',
    projectTitle: 'IMPRINT',
    projectSlug: 'imprint',
    accent: "#FF4D1C",
    summary:
      'Server-only document persistence where anonymous direct database access is revoked and public shareable receipts expose zero private metadata.',
    nodes: [
      {
        id: 'ui',
        tier: '01 · CLIENT',
        title: 'Editorial Composer',
        tech: 'Next.js 16 · Framer Motion',
        detail: 'Live keystroke thermal receipt rendering with Instrument Serif totals and multi-currency formatting.',
      },
      {
        id: 'api',
        tier: '02 · SERVER-ONLY API',
        title: 'Validated Route Handlers',
        tech: 'Zod · server-only · Crypto ID',
        detail: 'Validates inputs server-side, generates cryptographic public_id, and strictly projects only safe public columns.',
      },
      {
        id: 'db',
        tier: '03 · PERSISTENCE',
        title: 'Supabase PostgreSQL + RLS',
        tech: 'Row Level Security · SQL Constraints',
        detail: 'Enforces check constraints, indexed lookups, automatic updated_at triggers, and revoked anonymous reads.',
      },
      {
        id: 'artifact',
        tier: '04 · ARTIFACT',
        title: 'Shareable /r/[publicId]',
        tech: 'QRCode · jsPDF · Playwright E2E',
        detail: 'Account-free, print-ready receipt pages verified end-to-end with automated Playwright suites.',
      },
    ],
  },
  {
    id: 'clinical',
    label: 'Clinical Governance & Audit',
    projectTitle: 'Healthitude',
    projectSlug: 'healthitude',
    accent: '#FF4D1C',
    summary:
      'Isolated doctor and patient authentication planes with verified-provider gating and immutable Break-Glass emergency audit trails.',
    nodes: [
      {
        id: 'portal',
        tier: '01 · PORTALS',
        title: 'Patient & Doctor Dashboards',
        tech: 'React 19 · TypeScript · Vite',
        detail: 'Verification-gated clinical UI with live queue auto-refresh, prescriptions, and 7-day adherence tracking.',
      },
      {
        id: 'guard',
        tier: '02 · GOVERNANCE',
        title: 'Dual-Session + CSRF Gate',
        tech: 'SHA-256 Sessions · Double-Submit CSRF',
        detail: 'Independent professional cookies and requireVerifiedProfessional middleware blocking unverified clinicians.',
      },
      {
        id: 'clinical-api',
        tier: '03 · CLINICAL ENGINE',
        title: '18+ Clinical Endpoints',
        tech: 'Express · Zod · Prisma',
        detail: 'Atomic consultation completion authoring immutable diagnoses, vitals, treatment notes, and prescriptions.',
      },
      {
        id: 'audit',
        tier: '04 · COMPLIANCE',
        title: 'Break-Glass Audit Log',
        tech: 'PostgreSQL · EmergencyAuditLog',
        detail: 'Emergency relationship bypass requires written justification written permanently to an immutable audit table.',
      },
    ],
  },
  {
    id: 'commerce',
    label: 'Multi-Tier Community & Commerce',
    projectTitle: 'VATAR LIFESTYLE BY SOFT',
    projectSlug: 'vatar-lifestyle',
    accent: '#FF4D1C',
    summary:
      'Three-tier live web platform uniting a public brand & live-quote storefront, an approval-gated Member Portal, and an Admin Control Center backed by Supabase RLS.',
    nodes: [
      {
        id: 'edge',
        tier: '01 · PUBLIC & QUOTE',
        title: 'Storefront & Live Quote',
        tech: 'React 19 · TypeScript · Tailwind v4',
        detail: 'Instant NGN/token quote calculator, verified member reviews, competitions, and published leaderboards.',
      },
      {
        id: 'portal-tier',
        tier: '02 · MEMBER PORTAL',
        title: 'Approval-Gated Dashboard',
        tech: 'Supabase Auth · React Router 7',
        detail: 'Curated peer marketplace, order lifecycle tracking, achievements, announcements, and hardened mobile sessions.',
      },
      {
        id: 'admin-tier',
        tier: '03 · ADMIN CENTER',
        title: 'Moderation & Live Audits',
        tech: 'Role-Gated Console · audit_logs',
        detail: 'Member dossier review, listing moderation, dispute resolution, competition scoring, and live audit trails.',
      },
      {
        id: 'supabase',
        tier: '04 · CLOUD BACKEND',
        title: 'Supabase PostgreSQL + RLS',
        tech: 'Row Level Security · Render Live',
        detail: 'Strict role separation across public visitors, pending/approved members, admins, and super admins.',
      },
    ],
  },
  {
    id: 'settlement',
    label: 'Parallel Settlement Pipelines',
    projectTitle: 'MoneySender & HyperFlow',
    projectSlug: 'moneysender',
    accent: '#FF4D1C',
    summary:
      'High-throughput multi-account disbursement orchestration with millisecond cooldown tracking, parallel lanes, and 1-click TOTP auto-2FA.',
    nodes: [
      {
        id: 'studio',
        tier: '01 · CONTROL PLANE',
        title: 'Admin Hub & Client Portal',
        tech: 'Express 5 · Live Job Controls',
        detail: 'Split-total, per-account, and scheduled batch execution with real-time pause, resume, and reschedule.',
      },
      {
        id: 'cooldown',
        tier: '02 · RATE ENGINE',
        title: '30,500ms Cooldown Sync',
        tech: 'In-Memory Map · 5s Queue Poller',
        detail: 'Per-account rolling cooldown precision eliminating HTTP 429 bounce-backs across multi-trillion chunks.',
      },
      {
        id: 'lanes',
        tier: '03 · PARALLEL LANES',
        title: 'HyperFlow Multi-Pipeline',
        tech: 'Idempotency Keys · TOTP Auto-2FA',
        detail: 'Independent concurrent lanes with 1-click TOTP enrollment and paused-lane Email 2FA recovery.',
      },
      {
        id: 'ledger',
        tier: '04 · PERSISTENCE',
        title: 'Atomic State & Ledger',
        tech: 'Neon PostgreSQL · Atomic *.tmp JSON',
        detail: 'Crash-safe atomic balance snapshots and complete transaction history across all executed lanes.',
      },
    ],
  },
];

export default function ArchitectureExplorer() {
  const [activeDomainId, setActiveDomainId] = useState(blueprints[0].id);
  const [selectedNodeIdx, setSelectedNodeIdx] = useState(0);

  const active = blueprints.find((b) => b.id === activeDomainId) ?? blueprints[0];
  const selectedNode = active.nodes[selectedNodeIdx] ?? active.nodes[0];

  const handleSwitchDomain = (id: string) => {
    setActiveDomainId(id);
    setSelectedNodeIdx(0);
  };

  return (
    <section className="relative overflow-hidden border-y border-white/10 bg-[#0B0B0E] py-24 text-[#F4F3EF] sm:py-32">
      {/* Subtle architectural grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-35"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.04) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-80 w-[640px] -translate-x-1/2 rounded-full blur-[130px] opacity-20 transition-colors duration-700"
        style={{ backgroundColor: active.accent }}
      />

      <div className="relative z-20 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Header */}
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="space-y-3">
            <p
              className="font-mono-tech text-xs uppercase tracking-[0.22em] transition-colors"
              style={{ color: active.accent }}
            >
              Signature Interactive Workspace · Systems Topology
            </p>
            <h2 className="font-serif-display text-4xl leading-[0.98] sm:text-5xl md:text-6xl">
              How I architect{' '}
              <span className="italic text-white/55">real systems.</span>
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-white/65">
            Select a domain below and click any node in the pipeline to inspect the exact
            architecture patterns shipped across my production work.
          </p>
        </div>

        {/* Domain Selector Tabs */}
        <div className="mb-10 flex flex-wrap gap-2">
          {blueprints.map((bp) => {
            const isActive = bp.id === active.id;
            return (
              <button
                key={bp.id}
                type="button"
                onClick={() => handleSwitchDomain(bp.id)}
                className={`rounded-full px-4 py-2 font-mono-tech text-xs transition-all cursor-pointer ${
                  isActive
                    ? 'bg-white text-[#0B0B0E] font-semibold shadow-lg'
                    : 'border border-white/15 bg-white/[0.04] text-white/70 hover:border-white/30 hover:text-white'
                }`}
              >
                {bp.label}
              </button>
            );
          })}
        </div>

        {/* Interactive Node Pipeline */}
        <div className="grid gap-4 md:grid-cols-4">
          {active.nodes.map((node, idx) => {
            const isSelected = idx === selectedNodeIdx;
            return (
              <button
                key={`${active.id}-${node.id}`}
                type="button"
                onClick={() => setSelectedNodeIdx(idx)}
                className={`group relative rounded-2xl border p-5 text-left transition-all duration-300 cursor-pointer ${
                  isSelected
                    ? 'border-[#FF4D1C]/60 bg-[#16161C] shadow-2xl'
                    : 'border-white/10 bg-[#111116] hover:border-white/25 hover:bg-[#15151B]'
                }`}
              >
                {/* Animated live status dot */}
                <div className="mb-4 flex items-center justify-between">
                  <span className="font-mono-tech text-[10px] tracking-[0.18em] text-white/50">
                    {node.tier}
                  </span>
                  <span
                    className={`h-2 w-2 rounded-full transition-transform ${
                      isSelected ? 'scale-125' : 'opacity-45'
                    }`}
                    style={{ backgroundColor: active.accent }}
                  />
                </div>

                <h3 className="text-base font-semibold text-white">{node.title}</h3>
                <p
                  className="mt-1.5 font-mono-tech text-[11px]"
                  style={{ color: isSelected ? active.accent : 'rgba(255,255,255,0.5)' }}
                >
                  {node.tech}
                </p>

                {/* Connector arrow on desktop */}
                {idx < active.nodes.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none hidden md:flex absolute -right-3 top-1/2 z-20 h-6 w-6 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-[#0B0B0E] font-mono-tech text-[10px] text-white/60"
                  >
                    →
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Live Inspector Panel */}
        <AnimatePresence mode="wait">
          <motion.div
            key={`${active.id}-${selectedNode.id}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="mt-6 grid gap-6 rounded-2xl border border-white/15 bg-[#121217] p-6 sm:p-8 lg:grid-cols-12 lg:items-center shadow-2xl"
          >
            <div className="lg:col-span-8 space-y-2">
              <div className="flex flex-wrap items-center gap-3 font-mono-tech text-[11px] uppercase tracking-wider">
                <span style={{ color: active.accent }}>
                  Inspecting: {selectedNode.title}
                </span>
                <span className="text-white/30">·</span>
                <span className="text-white/60">{selectedNode.tech}</span>
              </div>
              <p className="text-base leading-relaxed text-white/90">
                {selectedNode.detail}
              </p>
              <p className="text-xs leading-relaxed text-white/50 pt-1">
                System Overview: {active.summary}
              </p>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end">
              <Link
                href={`/work/${active.projectSlug}`}
                data-cursor="OPEN CASE STUDY ↗"
                className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#0B0B0E] transition-transform hover:-translate-y-0.5"
              >
                <span>Inspect {active.projectTitle}</span>
                <span>→</span>
              </Link>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
