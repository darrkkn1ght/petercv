export interface Capability {
  id: string;
  index: string;
  title: string;
  description: string;
  deliverables: string[];
  proofProjects: { title: string; slug: string }[];
}

export interface TimelineEntry {
  period: string;
  role: string;
  organization: string;
  location: string;
  type: "engineering" | "education" | "leadership" | "placement";
  summary: string;
  highlights: string[];
}

export const siteConfig = {
  name: "Adewale Peter Tomiwa",
  shortName: "Adewale Peter",
  monogram: "AP.",
  title: "Full-Stack Product Engineer",
  tagline:
    "I design, engineer, and ship production web applications, SaaS platforms, commerce systems, and interactive software experiences.",
  email: "peteradewaletomiwa@gmail.com",
  phone: "+234 812 974 4447",
  whatsappDisplay: "0703 350 1631",
  whatsappUrl: "https://wa.me/2347033501631?text=Hi%20Peter%2C%20I%20just%20checked%20out%20your%20portfolio%20and%20would%20love%20to%20discuss%20a%20project.",
  location: "Ibadan, Nigeria",
  timezone: "Africa/Lagos",
  availability: "Available for select contracts & full-stack roles",
  remoteStatus: "Ibadan, Nigeria · Remote Worldwide",
  siteUrl: "https://peteradewale.vercel.app",
  socials: {
    github: "https://github.com/darrkkn1ght",
    linkedin: "https://www.linkedin.com/in/digital-moment-studio-a3b5053a7/",
    twitter: "https://x.com/MilesPetes",
    instagram: "https://www.instagram.com/dark.knighthq/",
  },
};

export const capabilities: Capability[] = [
  {
    id: "fullstack-web",
    index: "01",
    title: "Full-Stack Web Development",
    description:
      "End-to-end web applications engineered from database schema and API contracts through responsive, accessible React and Next.js interfaces.",
    deliverables: [
      "Next.js App Router & React 19",
      "TypeScript end-to-end type safety",
      "PostgreSQL, Prisma & Supabase",
    ],
    proofProjects: [
      { title: "IMPRINT", slug: "imprint" },
      { title: "Healthitude", slug: "healthitude" },
      { title: "VATAR LIFESTYLE", slug: "vatar-lifestyle" },
    ],
  },
  {
    id: "saas-engineering",
    index: "02",
    title: "SaaS Product Engineering",
    description:
      "Multi-tenant workflows, row-level security, server-only APIs, shareable public artifacts, and automated end-to-end test suites built for reliability.",
    deliverables: [
      "Supabase RLS & RBAC access control",
      "Document & PDF/QR generation engines",
      "Playwright & Vitest verification",
    ],
    proofProjects: [
      { title: "IMPRINT", slug: "imprint" },
      { title: "Ticketify", slug: "ticketify" },
    ],
  },
  {
    id: "ecommerce-marketplaces",
    index: "03",
    title: "E-Commerce & Marketplaces",
    description:
      "Multi-portal commerce platforms with customer storefronts, partner portals, inventory/fulfilment pipelines, referral engines, and dispute moderation.",
    deliverables: [
      "Customer, Partner & Owner portals",
      "Instant & manual fulfilment pipelines",
      "Referral commissions & order moderation",
    ],
    proofProjects: [
      { title: "VATAR LIFESTYLE", slug: "vatar-lifestyle" },
      { title: "El Jaf's Vatar Funds", slug: "el-jafs-vatar-funds" },
      { title: "ShopNow", slug: "shopnow" },
    ],
  },
  {
    id: "fintech-payments",
    index: "04",
    title: "Fintech & Payment Systems",
    description:
      "Server-verified payment flows, webhook handlers, integer-safe financial arithmetic, encrypted credential vaults, and idempotent settlement pipelines.",
    deliverables: [
      "Flutterwave & PocketFi integrations",
      "AES-256-GCM encrypted credential storage",
      "Idempotency keys & ledger tracking",
    ],
    proofProjects: [
      { title: "El Jaf's Vatar Funds", slug: "el-jafs-vatar-funds" },
      { title: "MoneySender & HyperFlow", slug: "moneysender" },
      { title: "IMPRINT", slug: "imprint" },
    ],
  },
  {
    id: "dashboards-portals",
    index: "05",
    title: "Admin Dashboards & Portals",
    description:
      "Role-gated clinical, operational, and executive consoles with real-time queues, audit trails, verification workflows, and live data visualization.",
    deliverables: [
      "Dual-session & TOTP 2FA protection",
      "Immutable audit logs & compliance trails",
      "Operational moderation & review queues",
    ],
    proofProjects: [
      { title: "Healthitude", slug: "healthitude" },
      { title: "VATAR LIFESTYLE", slug: "vatar-lifestyle" },
      { title: "Salesly", slug: "salesly" },
    ],
  },
  {
    id: "api-architecture",
    index: "06",
    title: "API Development & Architecture",
    description:
      "Distributed cloud architectures pairing Fastify, FastAPI, Django, and Express APIs with Neon PostgreSQL, Upstash Redis, BullMQ, and Celery workers.",
    deliverables: [
      "Pooled & direct cloud Postgres topologies",
      "BullMQ & Celery background job workers",
      "Rate-limit & cooldown orchestration",
    ],
    proofProjects: [
      { title: "MoneySender & HyperFlow", slug: "moneysender" },
      { title: "Healthitude", slug: "healthitude" },
      { title: "El Jaf's Vatar Funds", slug: "el-jafs-vatar-funds" },
    ],
  },
  {
    id: "ui-motion",
    index: "07",
    title: "UI Engineering & Motion",
    description:
      "Editorial typography, tactile micro-interactions, responsive layouts, and performance-conscious motion built with Framer Motion, GSAP, and Tailwind CSS.",
    deliverables: [
      "Design systems & dark/light theming",
      "Framer Motion & GSAP choreography",
      "Accessibility & Core Web Vitals tuning",
    ],
    proofProjects: [
      { title: "IMPRINT", slug: "imprint" },
      { title: "VATAR LIFESTYLE", slug: "vatar-lifestyle" },
      { title: "Tamberma Restaurant", slug: "tamberma" },
    ],
  },
];

export const timeline: TimelineEntry[] = [
  {
    period: "2024 — Present",
    role: "Full-Stack Product Engineer",
    organization: "Independent & Contract Engineering",
    location: "Ibadan, Nigeria · Remote",
    type: "engineering",
    summary:
      "Designing and shipping production full-stack applications across fintech, healthcare, commerce, event-tech, and automation ecosystems.",
    highlights: [
      "Architected and built IMPRINT, a Swiss-editorial invoice & thermal receipt studio with Supabase RLS, QR verification, and Playwright E2E coverage.",
      "Engineered multi-portal commerce & fintech platforms (VATAR LIFESTYLE BY SOFT, El Jaf's Vatar Funds) using Next.js, React, TypeScript, Prisma, Supabase, and PostgreSQL.",
      "Collaborated on Healthitude (doctor–patient clinical API & Break-Glass audit workflows) and Ticketify (campus event ticketing with QR codes & waitlists).",
      "Built MoneySender & HyperFlow, a high-throughput parallel settlement and automated cooldown orchestration suite.",
    ],
  },
  {
    period: "Mar 2025 — May 2025",
    role: "IT Placement Intern — Accounting Office",
    organization: "University of Ibadan Staff School",
    location: "Ibadan, Nigeria",
    type: "placement",
    summary:
      "Industrial Training placement supporting institutional financial record management and digital workflow operations.",
    highlights: [
      "Managed daily spreadsheet operations and structured invoice record keeping.",
      "Observed and supported institutional accounting workflows and reporting accuracy.",
    ],
  },
  {
    period: "2022 — Present",
    role: "Founder & Community Lead",
    organization: "OtakuHub",
    location: "University of Ibadan / Online",
    type: "leadership",
    summary:
      "Founded and scaled a youth creative & anime community from the ground up into a 1,000+ participant movement.",
    highlights: [
      "Organized large-scale in-person and online community events and activations.",
      "Built and led Growth, Content, and Engagement operational teams.",
      "Directed brand identity, event logistics, and community strategy.",
    ],
  },
  {
    period: "2022 — 2026 (Expected)",
    role: "B.Sc. Computer Science (In View)",
    organization: "University of Ibadan",
    location: "Ibadan, Nigeria",
    type: "education",
    summary:
      "Undergraduate studies focused on systems architecture, software engineering, and computer science fundamentals.",
    highlights: [
      "Core coursework: Computer Architecture, Systems Analysis, Operating Systems, Data Communication, and Software Project Management.",
    ],
  },
];

export const techMatrix = [
  {
    group: "Frontend & UI",
    items: [
      "Next.js (App Router)",
      "React 19",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "GSAP",
      "React Native / Expo",
    ],
  },
  {
    group: "Backend & APIs",
    items: [
      "Node.js",
      "Fastify",
      "Express",
      "Python / FastAPI",
      "Django",
      "PHP (OOP / MVC)",
      "Payload CMS",
    ],
  },
  {
    group: "Data & Infrastructure",
    items: [
      "PostgreSQL (Neon & Supabase)",
      "Prisma ORM",
      "Upstash Redis",
      "BullMQ & Celery Workers",
      "Firebase",
      "MySQL",
      "Vercel / Railway / Render",
    ],
  },
  {
    group: "Security & Quality",
    items: [
      "Supabase RLS & RBAC",
      "TOTP 2FA & CSRF Protection",
      "AES-256-GCM Encryption",
      "Webhook Verification",
      "Zod & Pydantic Validation",
      "Playwright E2E",
      "Vitest",
    ],
  },
];
