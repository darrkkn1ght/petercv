export type ProjectTier = "flagship" | "featured" | "archive";

export type ProjectCategory =
  | "SaaS & Fintech"
  | "Healthcare & Systems"
  | "Event Tech"
  | "Commerce & Marketplaces"
  | "Automation & Intelligence"
  | "Mobile & Web";

export interface ArchitectureLayer {
  layer: string;
  tech: string;
  detail: string;
}

export interface ProjectChallenge {
  challenge: string;
  solution: string;
}

export interface Project {
  slug: string;
  index: string;
  title: string;
  subtitle: string;
  tier: ProjectTier;
  category: ProjectCategory;
  year: string;
  role: string;
  collaborationNote?: string;
  status: "Live" | "Production Architecture" | "Completed" | "Active Suite";
  summary: string;
  problem: string;
  purpose: string;
  contributions: string[];
  designDecisions: string[];
  architecture: ArchitectureLayer[];
  features: string[];
  challenges: ProjectChallenge[];
  techStack: string[];
  visualType: "screenshot" | "architectural";
  previewVariant:
    | "imprint"
    | "healthitude"
    | "ticketify"
    | "vatar"
    | "bigola"
    | "moneysender"
    | "tgscout"
    | "pluggspace"
    | "eljaf"
    | "screenshot";
  image?: string;
  gallery?: { src: string; caption: string }[];
  liveUrl?: string;
  githubUrl?: string;
  accent: string;
  highlights: string[];
}

export const projects: Project[] = [
  // =========================================================================
  // FLAGSHIP TIER (01 — 05)
  // =========================================================================
  {
    slug: "imprint",
    index: "01",
    title: "IMPRINT",
    subtitle: "Swiss-editorial invoice & thermal receipt studio",
    tier: "flagship",
    category: "SaaS & Fintech",
    year: "2026",
    role: "Creator, Product Designer & Full-Stack Engineer",
    status: "Production Architecture",
    summary:
      "A production-minded receipt and invoice web studio pairing Swiss editorial typography with tactile thermal-receipt precision, backed by Supabase PostgreSQL, Row Level Security, QR verification, and immutable shareable links.",
    problem:
      "Most invoicing tools produce generic, forgettable PDFs and lock simple shareable receipts behind bloated accounts. Independent studios and freelancers needed a way to compose unmistakably crafted invoices and payment receipts that clients can verify and print instantly.",
    purpose:
      "Provide an editorial document composer with live thermal-paper rendering, multi-currency formatting (NGN, USD, GBP, EUR), cryptographically random public links, QR code verification, and high-resolution PDF/PNG export.",
    contributions: [
      "Designed and engineered the complete Swiss-editorial UI system, including the live ThermalReceipt component with paper grain, serrated tear-off edges, and oversized Instrument Serif totals.",
      "Authored the Supabase PostgreSQL schema (`public.documents`) with strict check constraints, indexes, automatic `updated_at` triggers, and Row Level Security revoking anonymous direct table access.",
      "Built server-only Next.js API routes (`POST /api/documents`, `GET /api/documents/[publicId]`) with Zod validation, cryptographically random `public_id` generation, and strict field projection so private client emails and internal IDs never leak.",
      "Implemented server-rendered shareable receipt routes (`/r/[publicId]`), QR verification codes, PDF/image export (`jspdf` & `html-to-image`), immutable document history, and Playwright end-to-end tests.",
    ],
    designDecisions: [
      "Separated the public receipt renderer (`/r/[publicId]`) completely from the composer so shared links remain fast, account-free, refresh-resilient, and print-ready.",
      "Used deterministic reference barcodes and QR codes directly on the thermal canvas to blend physical print authenticity with digital verifiability.",
      "Enforced server-only Supabase service-role access via the `server-only` package so client bundles never touch privileged database credentials.",
    ],
    architecture: [
      {
        layer: "Editorial Composer & Motion",
        tech: "Next.js 16 App Router · React 19 · Framer Motion · Tailwind CSS v4",
        detail: "Live keystroke preview syncing form inputs to the thermal receipt engine with smooth state transitions.",
      },
      {
        layer: "Server-Only API & Validation",
        tech: "Next.js Route Handlers · Zod · server-only",
        detail: "Validates payloads server-side, generates cryptographic `public_id` & readable document numbers, and strips private fields on read.",
      },
      {
        layer: "Persistence & Security",
        tech: "Supabase PostgreSQL · Row Level Security (RLS)",
        detail: "Strict SQL check constraints, indexed public lookups, and revoked anonymous table access.",
      },
      {
        layer: "Export & Verification",
        tech: "QRCode · jsPDF · html-to-image · Playwright",
        detail: "Print-ready receipt exports, scannable QR verification, and automated Playwright E2E regression tests.",
      },
    ],
    features: [
      "Editorial Document Composer supporting Invoices and Payment Receipts across NGN, USD, GBP, and EUR",
      "Live Thermal Receipt Engine with serrated tear-off edge, deterministic reference barcode, and Instrument Serif totals",
      "Server-rendered public shareable receipt pages (`/r/[publicId]`) with zero login friction",
      "QR verification, one-click PDF/PNG export, and immutable document history",
      "Playwright automated end-to-end test suite verifying desktop, mobile, and public receipt flows",
    ],
    challenges: [
      {
        challenge: "Preventing sensitive metadata (internal primary keys and private client emails) from leaking through public receipt URLs.",
        solution: "Revoked anonymous RLS read access on `public.documents` and routed all lookups through server-only handlers that explicitly project only safe public fields.",
      },
      {
        challenge: "Ensuring exported PNG/PDF receipts match the exact editorial typography and crispness of the live browser preview.",
        solution: "Engineered a dedicated print-safe layout container with explicit font loading checks before invoking `html-to-image` and `jsPDF`.",
      },
    ],
    techStack: [
      "Next.js 16",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
      "Supabase PostgreSQL",
      "Zod",
      "QRCode",
      "Playwright",
    ],
    visualType: "screenshot",
    previewVariant: "imprint",
    image: "/projects/imprint-desktop.png",
    gallery: [
      { src: "/projects/imprint-desktop.png", caption: "Editorial Composer & Live Thermal Receipt Preview (Desktop)" },
      { src: "/projects/imprint-receipt.png", caption: "Public Shareable Receipt View with QR Verification" },
      { src: "/projects/imprint-mobile.png", caption: "Responsive Mobile Composer & Receipt Layout" },
    ],
    githubUrl: "https://github.com/darrkkn1ght/IMPRINT",
    accent: "#E85D2A",
    highlights: ["Next.js 16 + Supabase RLS", "QR & PDF/PNG Export", "Playwright E2E Tested"],
  },
  {
    slug: "healthitude",
    index: "02",
    title: "Healthitude",
    subtitle: "Clinical doctor–patient platform & Break-Glass healthcare backend",
    tier: "flagship",
    category: "Healthcare & Systems",
    year: "2026",
    role: "Full-Stack Systems Engineer (Collaborative Project)",
    collaborationNote:
      "Built collaboratively on a shared repository (bolajidavid25/Healthitude-). My core contributions focused on completing the end-to-end Doctor/Professional clinical backend, live verified provider discovery, doctor–patient appointment binding, Break-Glass emergency audit workflows, and wiring the Doctor Dashboard to live APIs.",
    status: "Production Architecture",
    summary:
      "A full-stack clinical healthcare platform connecting patients with verified healthcare professionals across appointments, immutable clinical records, prescription adherence tracking, and audited Break-Glass emergency access.",
    problem:
      "Healthitude initially had a patient backend and professional verification foundation, but provider discovery relied on static mock records and the Doctor Dashboard operated on hardcoded arrays — preventing real clinical interactions between patients and verified doctors.",
    purpose:
      "Establish a secure, verifiable end-to-end clinical loop where only administrator-verified clinicians appear to patients, consultations immediately sync records and prescriptions to the patient portal, and emergency overrides are strictly audited.",
    contributions: [
      "Built live verified provider discovery (`providerService.ts`) querying `VERIFIED` and `VERIFIED_WITH_RESTRICTIONS` clinicians from PostgreSQL while strictly excluding pending, rejected, or suspended accounts.",
      "Implemented the complete `/api/professional/...` clinical API covering dashboard metrics, patient dossiers, clinical profile verification, appointment completion, diagnosis/vitals/prescription authoring, and complaint queues.",
      "Enforced strict clinical governance: independent `healthitude_prof_session` cookies, double-submit CSRF protection (`profCsrfProtection`), Zod validation, and immutable `EmergencyAuditLog` entries for Break-Glass emergency access.",
      "Replaced all hardcoded mock arrays in `DoctorDashboard.tsx` with typed live API clients (`api.professional.*`), added verification gating, dynamic notification routing, and live auto-refresh across clinician queues.",
    ],
    designDecisions: [
      "Isolated professional sessions (`healthitude_prof_session`) from patient sessions with separate CSRF tokens so cross-portal privilege escalation is impossible.",
      "Derived clinical author credentials strictly from the verified server session rather than request payloads when authoring diagnoses or prescriptions.",
      "Built an idempotent Prisma seed script (`npm run seed`) to provision a default administrator and verified clinicians cleanly on fresh Render deployments.",
    ],
    architecture: [
      {
        layer: "Clinical Portals (Patient & Doctor)",
        tech: "React 19 · TypeScript · Vite · Tailwind CSS v4",
        detail: "Role-gated dashboards with verification gating, live queue auto-refresh, and 7-day prescription adherence views.",
      },
      {
        layer: "Verified Clinical API",
        tech: "Node.js · Express · Zod · Double-Submit CSRF",
        detail: "18+ protected `/api/professional` endpoints with session hashing (SHA-256) and verification status enforcement.",
      },
      {
        layer: "Relational Clinical Store",
        tech: "PostgreSQL · Prisma ORM · Firebase",
        detail: "Normalized models for Patients, Verified Professionals, Appointments, ClinicalRecords, Prescriptions, and EmergencyAuditLogs.",
      },
    ],
    features: [
      "Live verified healthcare professional discovery (Doctors, Nurses, Pharmacists)",
      "Pre-consultation patient intake (symptoms, allergies, conditions, active medications) bound to verified doctors",
      "One-step consultation completion authoring immutable treatment notes, diagnoses, vitals, and prescriptions",
      "Break-Glass emergency response system requiring written justification logged to an immutable `EmergencyAuditLog`",
      "Cross-portal real-time notifications whenever clinicians verify profiles, update appointments, or issue prescriptions",
    ],
    challenges: [
      {
        challenge: "Balancing urgent Break-Glass emergency record access with strict patient privacy and clinical accountability.",
        solution: "Implemented a controlled relationship-bypass flow that requires a validated clinical justification string and atomically writes every access and resolution event to an immutable `EmergencyAuditLog`.",
      },
      {
        challenge: "Ensuring unverified or newly registered clinicians cannot accidentally access patient clinical data.",
        solution: "Added both server-side `requireVerifiedProfessional` middleware (returning `403 Forbidden`) and UI-level verification gating in the Doctor Dashboard.",
      },
    ],
    techStack: [
      "React 19",
      "TypeScript",
      "Prisma ORM",
      "PostgreSQL",
      "Firebase",
      "Zod",
      "Vite",
      "Tailwind CSS",
    ],
    visualType: "screenshot",
    previewVariant: "healthitude",
    image: "/projects/healthitude-desktop.png",
    gallery: [
      { src: "/projects/healthitude-desktop.png", caption: "Healthitude Clinical Platform Landing (Desktop)" },
      { src: "/projects/healthitude-inner.png", caption: "Healthcare Services & Professional Workflow View" },
      { src: "/projects/healthitude-mobile.png", caption: "Responsive Mobile Experience (390×844)" },
    ],
    githubUrl: "https://github.com/bolajidavid25/Healthitude-",
    accent: "#10B981",
    highlights: ["18+ Clinical API Endpoints", "Break-Glass Audit Logs", "Dual-Session CSRF & RBAC"],
  },
  {
    slug: "ticketify",
    index: "03",
    title: "Ticketify (Ticket Drop)",
    subtitle: "Fair campus event discovery, QR ticketing & waitlist allocation",
    tier: "flagship",
    category: "Event Tech",
    year: "2026",
    role: "Full-Stack Engineer (Collaborative Project)",
    collaborationNote:
      "Built collaboratively on a shared repository (bolajidavid25/Ticketify). My verified contributions include scannable QR ticket generation across student tickets, application branding/icon integration, and full-stack feature implementation within the Next.js + Payload CMS architecture.",
    status: "Production Architecture",
    summary:
      "A student-focused campus event discovery and fair ticketing platform (branded Ticket Drop) combining Student ID validation, one-active-ticket-per-student rules, automated waitlist promotion, and scannable QR tickets.",
    problem:
      "Campus events frequently suffer from ticket hoarding, chaotic manual check-ins, and unfair allocation when students cancel at the last minute.",
    purpose:
      "Deliver an organized, fair student ticketing workflow powered by Next.js 16 and Payload CMS 4 where every booking is tied to a validated Student ID, waitlists promote seats automatically on cancellation, and entry is verified via QR codes.",
    contributions: [
      "Implemented scannable QR code generation (`qrcode`) across all issued student tickets for fast event check-in.",
      "Integrated application icon assets, site favicon, and Apple touch icons across the Next.js App Router metadata pipeline.",
      "Contributed within the Next.js 16 + Payload CMS 4 + PostgreSQL codebase supporting event discovery, student ticket views, and notification workflows.",
    ],
    designDecisions: [
      "Leveraged Payload CMS 4 directly inside Next.js 16 to unify event administration, collections, and student-facing routes in a single typed codebase.",
      "Enforced a strict one-active-ticket-per-student-per-event invariant to guarantee fair campus access.",
    ],
    architecture: [
      {
        layer: "Student Web Experience",
        tech: "Next.js 16 · React 19 · Tailwind CSS v4",
        detail: "Event discovery catalog, student account portal, digital ticket wallet, and in-app notification center.",
      },
      {
        layer: "CMS & Event Engine",
        tech: "Payload CMS 4 · GraphQL · Cloud Storage Plugin",
        detail: "Admin event publishing, capacity management, Student ID verification, and waitlist allocation hooks.",
      },
      {
        layer: "Database & Ticket Media",
        tech: "PostgreSQL · QRCode · Sharp",
        detail: "Relational ticket/waitlist persistence with optimized event imagery and scannable QR ticket payloads.",
      },
    ],
    features: [
      "Published campus event discovery with capacity visibility and detailed event pages",
      "Mandatory Student ID verification before booking a ticket or joining an event waitlist",
      "Strict one-active-ticket-per-student-per-event fairness enforcement",
      "Automated waitlist promotion reallocating cancelled seats to the next eligible student in order",
      "Scannable QR codes rendered on every issued student ticket",
    ],
    challenges: [
      {
        challenge: "Preventing duplicate bookings and race conditions when high-demand campus events near capacity.",
        solution: "Combined Student ID validation with server-enforced single-active-ticket constraints and ordered waitlist queuing.",
      },
    ],
    techStack: [
      "Next.js 16",
      "Payload CMS 4",
      "TypeScript",
      "PostgreSQL",
      "QRCode",
      "Tailwind CSS",
      "GraphQL",
    ],
    visualType: "screenshot",
    previewVariant: "ticketify",
    image: "/projects/ticketify-desktop.png",
    gallery: [
      { src: "/projects/ticketify-desktop.png", caption: "Ticketify / Ticket Drop Hero Experience" },
      { src: "/projects/ticketify-inner.png", caption: "Campus Event Discovery & Fair Allocation Flow" },
      { src: "/projects/ticketify-mobile.png", caption: "Mobile Ticket Drop View (390×844)" },
    ],
    githubUrl: "https://github.com/bolajidavid25/Ticketify",
    accent: "#6366F1",
    highlights: ["Next.js 16 + Payload CMS 4", "Scannable QR Tickets", "Automated Waitlist Promotion"],
  },
  {
    slug: "vatar-lifestyle",
    index: "04",
    title: "VATAR LIFESTYLE BY SOFT",
    subtitle: "Full-stack community, competitions, marketplace & admin control center",
    tier: "flagship",
    category: "Commerce & Marketplaces",
    year: "2026",
    role: "Lead Full-Stack Engineer",
    status: "Live",
    summary:
      "A live community and lifestyle web platform featuring a public brand experience, approval-gated Member Portal, competitive leaderboards, curated peer marketplace with dispute resolution, and an executive Admin Control Center.",
    problem:
      "A growing digital gaming and lifestyle community needed a unified digital headquarters to replace fragmented group chats with structured membership onboarding, verified competitions, a moderated marketplace, and transparent administration.",
    purpose:
      "Deliver a cohesive three-tier web platform (Public Site, Member Portal, and Admin Control Center) backed by Supabase with real-time operational visibility, live audit logs, and hardened mobile session persistence.",
    contributions: [
      "Built the complete React 19 + TypeScript + Vite + Tailwind v4 frontend across 25+ public, member, and admin routes.",
      "Engineered the approval-gated membership lifecycle (`pending`, `approved`, `rejected`, `suspended`), profile management, and password-recovery flows via Supabase Auth.",
      "Built the Competition & Leaderboard engine, Curated Marketplace with order lifecycle & dispute moderation, Announcements system, and live Treasury/Money Hub sync.",
      "Hardened mobile session persistence, fixed double-2FA payload edge cases, implemented auto-revert & Retry Send for failed queued transfers, and added 15-second live chart sync.",
    ],
    designDecisions: [
      "Structured clear route separation between public brand discovery, approved member workflows (`/dashboard/*`), and role-restricted moderation (`/admin/*`).",
      "Added an executive `audit_logs` feed inside the Admin Overview so every membership decision, listing approval, and dispute resolution is traceable.",
    ],
    architecture: [
      {
        layer: "Three-Tier Web App",
        tech: "React 19 · TypeScript · React Router 7 · Framer Motion",
        detail: "Public landing pages, Member Portal (competitions, marketplace, orders, achievements), and Admin Control Center.",
      },
      {
        layer: "Backend & Auth",
        tech: "Supabase Auth · PostgreSQL · Row Level Security",
        detail: "Role-based access control separating public visitors, pending/approved members, admins, and super admins.",
      },
      {
        layer: "Deployment & Operations",
        tech: "Vite · Render · Live Audit Feed",
        detail: "Deployed live on Render with hardened mobile session handling and automated queue failure recovery.",
      },
    ],
    features: [
      "Public brand showcase covering About, Membership, Competitions, Leaderboard, Marketplace, and Contact",
      "Approval-gated Member Portal with personalized dashboard, announcements, achievements, and activity timeline",
      "Curated Member Marketplace with listing submission, admin moderation, order tracking, and dispute resolution",
      "Competition management system with rosters, score entry, and published official leaderboards",
      "Admin Control Center with executive metrics, member dossiers, and live `audit_logs` feed",
    ],
    challenges: [
      {
        challenge: "Mobile browsers dropping active sessions and triggering false expiry or double-2FA payloads during transfers.",
        solution: "Hardened mobile session persistence, deduplicated 2FA submission payloads, and introduced automatic queue reversion with a manual Retry Send safeguard.",
      },
    ],
    techStack: [
      "React 19",
      "TypeScript",
      "Vite",
      "Tailwind CSS v4",
      "Framer Motion",
      "React Router 7",
      "Supabase",
    ],
    visualType: "screenshot",
    previewVariant: "vatar",
    image: "/projects/vatar-desktop.png",
    gallery: [
      { src: "/projects/vatar-desktop.png", caption: "VATAR LIFESTYLE BY SOFT — Live Quote & Marketplace" },
      { src: "/projects/vatar-inner.png", caption: "Verified Member Reviews & Community Sections" },
      { src: "/projects/vatar-mobile.png", caption: "Mobile Responsive Storefront (390×844)" },
    ],
    liveUrl: "https://vatar-lifestyle-by-soft.onrender.com",
    githubUrl: "https://github.com/darrkkn1ght/VATARLIFESTYLEBYSOFT",
    accent: "#F59E0B",
    highlights: ["Live Production Platform", "3-Tier Portal & Admin Center", "Marketplace & Live Audit Logs"],
  },

  // =========================================================================
  // FEATURED SYSTEMS & PRODUCTS TIER (05 — 07)
  // =========================================================================
  {
    slug: "moneysender",
    index: "05",
    title: "MoneySender & HyperFlow",
    subtitle: "High-throughput parallel settlement & automated cooldown orchestration suite",
    tier: "featured",
    category: "Automation & Intelligence",
    year: "2026",
    role: "Creator & Systems Engineer",
    status: "Active Suite",
    summary:
      "A Node.js/Express automation and parallel settlement engineering suite (`lagoslife-automation-suite` v2.0 + `HyperFlow`) featuring precision millisecond cooldown scheduling, multi-account split disbursements, instant TOTP auto-2FA step-up, idempotency protection, and a self-service client portal.",
    problem:
      "Executing large multi-account transfers under strict per-transaction caps (₦100B) and rolling 30-second per-account cooldowns manually is error-prone, slow, and vulnerable to HTTP 429 rate-limit rejections and 2FA interruptions.",
    purpose:
      "Automate chunked, multi-pipeline disbursements with millisecond-accurate cooldown tracking, pause/resume/reschedule job control, atomic ledger persistence, and streamlined 2FA step-up handling.",
    contributions: [
      "Engineered the Admin Transfer Engine (`server.js`) supporting single, multi-account split, and batch transfers with live pause, resume, stop, and reschedule controls.",
      "Built the Precision Millisecond Cooldown Engine (`SEND_COOLDOWN_MS = 30500`) and 5-second background scheduler (`checkScheduledQueue`) to eliminate HTTP 429 bounce-backs.",
      "Built HyperFlow's multi-pipeline parallel settlement engine with `idempotency-key` headers, 1-click Instant TOTP Auto-2FA enrollment, and Email 2FA resend controls for paused lanes.",
      "Created the ephemeral Self-Service Client Portal supporting credential/2FA login, username-to-ID resolution, and atomic JSON/PostgreSQL ledger tracking.",
    ],
    designDecisions: [
      "Used atomic temporary-file writes (`*.tmp` rename) and `idempotency-key` headers on standalone pipeline workers to prevent partial-write corruption or duplicate sends.",
      "Combined in-memory `Map` cooldown caches with persistent job ledgers for sub-millisecond dispatch decisions.",
    ],
    architecture: [
      {
        layer: "Control Planes (Admin & Client)",
        tech: "Express 5 · Vanilla JS · Real-Time Job Controls",
        detail: "Authenticated admin hub (`/admin`, `/vault`) and ephemeral self-service client portal with live progress streams.",
      },
      {
        layer: "Cooldown & Parallel Pipeline Engine",
        tech: "Node.js ESM · HyperFlow Multi-Lane Scheduler",
        detail: "Per-account 30,500ms rolling cooldown tracker, chunked transfer splitter, and idempotency-key enforcement.",
      },
      {
        layer: "Auth, 2FA & Persistence",
        tech: "TOTP Auto-2FA · IMAPFlow · Neon PostgreSQL · Atomic JSON",
        detail: "Automated step-up 2FA handling, scheduled job queues, and persistent transaction ledgers.",
      },
    ],
    features: [
      "Multi-account split transfers, single-sender batches, and scheduled future disbursements",
      "Precision 30,500ms per-account cooldown engine preventing HTTP 429 rate-limit collisions",
      "HyperFlow multi-pipeline parallel lanes with 1-click TOTP Auto-2FA & paused-lane recovery",
      "Real-time job lifecycle controls (Pause, Resume, Stop, Reschedule) with persistent ledgers",
      "Idempotency-key protection and atomic state persistence across standalone worker scripts",
    ],
    challenges: [
      {
        challenge: "Upstream 30-second rolling cooldowns and mid-pipeline 2FA prompts stalling multi-trillion batch jobs.",
        solution: "Built a per-account millisecond cooldown tracker paired with lane-level pause/resume and 1-click TOTP/Email 2FA step-up recovery in HyperFlow.",
      },
    ],
    techStack: [
      "Node.js",
      "Express 5",
      "PostgreSQL (Neon)",
      "Puppeteer",
      "IMAPFlow",
      "TOTP 2FA",
      "Idempotent Pipelines",
    ],
    visualType: "screenshot",
    previewVariant: "moneysender",
    image: "/projects/hyperflow.png",
    gallery: [
      { src: "/projects/hyperflow.png", caption: "HyperFlow Parallel Multi-Account Settlement Studio" },
      { src: "/projects/moneysender.png", caption: "MoneySender Treasury PRO — Client Self-Service Portal" },
    ],
    githubUrl: "https://github.com/darrkkn1ght/moneysender",
    accent: "#F97316",
    highlights: ["Millisecond Cooldown Engine", "Multi-Lane Parallel Pipelines", "1-Click TOTP Auto-2FA"],
  },
  {
    slug: "el-jafs-vatar-funds",
    index: "06",
    title: "El Jaf's Vatar Funds",
    subtitle: "Fintech storefront with Flutterwave verification & AES-256-GCM vault",
    tier: "featured",
    category: "SaaS & Fintech",
    year: "2026",
    role: "Full-Stack Fintech & Integration Engineer",
    status: "Production Architecture",
    summary:
      "A Next.js, Prisma, and PostgreSQL commerce storefront featuring server-verified Flutterwave payments, integer-safe financial arithmetic, AES-256-GCM encrypted treasury credential storage, partner storefronts, ledgers, payouts, and Vitest test coverage.",
    problem:
      "Virtual-token reselling platforms often suffer from floating-point rounding bugs, duplicate order submissions, and insecure plaintext credential storage.",
    purpose:
      "Deliver a security-hardened storefront with proportional 500B-increment pricing, strict integer math, write-only encrypted credential vaults, partner cut ledgers, and referral rewards.",
    contributions: [
      "Wired the live API adapter, `guardOk` auto-confirmation flow, and operator self-setup documentation on top of the Next.js + Prisma + PostgreSQL architecture.",
      "Worked within a strict integer-only pricing engine preventing floating-point drift across Naira amounts, discounts, partner cuts, and referral credits.",
      "Supported DB-backed HttpOnly sessions, duplicate-order protection, Flutterwave webhook verification, and AES-256-GCM encrypted treasury storage.",
    ],
    designDecisions: [
      "Enforced integer-only arithmetic rounding down on percentage discounts and partner cuts so fractional-unit over-crediting is mathematically impossible.",
      "Stored treasury credentials using AES-256-GCM encryption with a write-only admin interface.",
    ],
    architecture: [
      {
        layer: "Storefront & Portals",
        tech: "Next.js 14 · TypeScript · Vitest",
        detail: "Customer checkout, order tracking, partner storefronts/ledgers, and admin treasury dashboard.",
      },
      {
        layer: "Payments & Security",
        tech: "Flutterwave Webhooks · AES-256-GCM · HttpOnly Sessions",
        detail: "Server-side payment verification, duplicate-order guards, and encrypted credential vault in PostgreSQL.",
      },
    ],
    features: [
      "Server-verified Flutterwave payment links and webhook reconciliation",
      "Integer-safe financial pricing engine for presets, custom quantities, partner cuts, and referrals",
      "AES-256-GCM encrypted write-only treasury credential storage in PostgreSQL",
      "Admin, User, and Partner dashboards with ledgers, payouts, and timed promotions",
    ],
    challenges: [
      {
        challenge: "Eliminating floating-point inaccuracies across trillion-unit token pricing and percentage discounts.",
        solution: "Modeled all token and Naira amounts strictly as integers with deterministic floor rounding and Vitest unit tests.",
      },
    ],
    techStack: [
      "Next.js",
      "TypeScript",
      "Prisma",
      "PostgreSQL",
      "Flutterwave",
      "AES-256-GCM",
      "Vitest",
    ],
    visualType: "screenshot",
    previewVariant: "eljaf",
    image: "/projects/eljaf-desktop.png",
    gallery: [
      { src: "/projects/eljaf-desktop.png", caption: "El Jaf's Vatar Funds — Storefront & Token Pricing" },
      { src: "/projects/eljaf-inner.png", caption: "Checkout & Order Configuration" },
      { src: "/projects/eljaf-mobile.png", caption: "Mobile Checkout Experience (390×844)" },
    ],
    githubUrl: "https://github.com/el-jahrf/el-jafs-vatar-funds",
    accent: "#22C55E",
    highlights: ["Flutterwave Webhooks", "AES-256-GCM Encrypted Vault", "Integer-Safe Ledger Math"],
  },
  {
    slug: "monograph-intro",
    index: "07",
    title: "Monograph — Luxury Personal Brand",
    subtitle: "White-themed gallery introductory experience with scroll-linked portal zoom",
    tier: "featured",
    category: "Mobile & Web",
    year: "2026",
    role: "Creative Director & Full-Stack Engineer",
    status: "Live",
    summary:
      "A bespoke white-themed gallery introductory website crafted for artists, founders, and executives — featuring a 4-panel architectural louver entrance, scroll-linked full-bleed clip-path portrait portal, word-by-word illuminated manifesto, sweeping horizontal gallery wall with lightbox, and single-file client customization.",
    problem:
      "Artists, executives, and non-technical founders need an unforgettable digital introduction that radiates taste, restraint, and stature — completely distinct from dark developer portfolios.",
    purpose:
      "Deliver a gallery-grade, Awwwards-caliber personal monograph where every detail (name, portrait, ventures, gallery plates, and socials) can be swapped in minutes from a single typed configuration file.",
    contributions: [
      "Art-directed and engineered the warm alabaster (`#F9F8F4`), deep espresso (`#141413`), and Burnished Bronze (`#9A6B3E`) visual identity with `Anton`, `Bricolage Grotesque`, and `DM Sans` typography.",
      "Built the scroll-linked `PortalHero` using Framer Motion `useScroll` + `clip-path` expansion so the split headline parts cleanly while the vertical portrait opens into a full-bleed `100vw × 100vh` cinema stage.",
      "Engineered the 4-panel architectural louver entrance, word-by-word scroll-illuminated manifesto, pinned full-bleed exhibition takeover, sweeping right-to-left Gallery Wall with full-screen Plate Lightbox, and dark espresso Collector's Finale.",
      "Structured a single-file `data/profile.ts` configuration plus dynamic `app/opengraph-image.tsx` and `app/icon.tsx` so any client brand can be deployed in minutes.",
    ],
    designDecisions: [
      "Used `clip-path: inset(...)` instead of CSS `scale` on the hero portal so portrait facial framing stays razor-sharp at every scroll step without cropping.",
      "Paired a luminous alabaster gallery canvas with a contrasting deep espresso Collector's Finale for dramatic visual rhythm.",
    ],
    architecture: [
      {
        layer: "Scroll Choreography & Motion",
        tech: "Next.js 16 · React 19 · Framer Motion · Tailwind CSS v4",
        detail: "GPU-composited `useScroll` + `useSpring` timelines driving the Portal Hero, Exhibition Takeover, Word Manifesto, and Sweeping Gallery Wall.",
      },
      {
        layer: "Single-File Client Config",
        tech: "TypeScript · Dynamic OG & Favicon Generation",
        detail: "Centralized `data/profile.ts` powering all copy, photography, ventures, socials, and dynamically generated Open Graph cards.",
      },
    ],
    features: [
      "Zero-flash 4-panel architectural louver entrance with 360° spinning monogram",
      "Scroll-linked full-bleed clip-path Portal Hero with parting split typography",
      "Word-by-word scroll-illuminated Manifesto and pinned Exhibition Takeover",
      "Sweeping right-to-left Gallery Wall with full-screen keyboard-navigable Plate Lightbox",
      "Live dual-city header clock (Lagos · London) and custom bronze editorial cursor",
    ],
    challenges: [
      {
        challenge: "Expanding a vertical 3:4 portrait into a full-bleed 16:9 widescreen hero without awkwardly cropping the subject's face.",
        solution: "Engineered a vertical `clip-path: inset(11% 34% 11% 34%)` window anchored at `object-[50%_22%]` that smoothly opens to `inset(0%)` on scroll.",
      },
    ],
    techStack: [
      "Next.js 16",
      "TypeScript",
      "Framer Motion",
      "Tailwind CSS v4",
      "Custom OG Generation",
    ],
    visualType: "screenshot",
    previewVariant: "screenshot",
    image: "/projects/monograph-desktop.png",
    gallery: [
      { src: "/projects/monograph-desktop.png", caption: "Portal Hero — Vertical Portrait Window & Split Typography" },
      { src: "/projects/monograph-inner.png", caption: "Scroll-Expanded Full-Bleed Cinema Frame & Introduction" },
    ],
    liveUrl: "https://monograph-intro.vercel.app/",
    githubUrl: "https://github.com/darrkkn1ght/monograph-intro",
    accent: "#9A6B3E",
    highlights: ["Clip-Path Portal Hero", "Full-Screen Plate Lightbox", "Single-File Client Config"],
  },
  {
    slug: "cinema-reel",
    index: "08",
    title: "Cinema Reel — Director & Videographer",
    subtitle: "Awwwards-style dark-to-paper film portfolio with live video take switcher",
    tier: "featured",
    category: "Mobile & Web",
    year: "2026",
    role: "Creative Director & Full-Stack Engineer",
    status: "Live",
    summary:
      "An Awwwards-grade film director and videographer portfolio built around real 720p HD video playback — pairing a framed 16:9 viewfinder hero with keyboard take switching (1–4) and GSAP scroll-to-full-bleed expansion, a warm archival paper manifesto with live inline video windows, hover-to-play staggered film gallery, and a DaVinci S-Log3 vs. Kodak 2383 color-grade reveal.",
    problem:
      "Most videographer portfolios trap showreels inside generic dark card grids with sluggish embeds and no editorial pacing, failing to showcase the director's eye for rhythm, color grading, and visual storytelling.",
    purpose:
      "Deliver a 60fps, zero-lag digital screening room where real moving footage carries the hero, inline typography, hover previews, and full-screen screening modals — customizable for any filmmaker via a single `data/director.ts` file.",
    contributions: [
      "Designed and engineered the dramatic Cinema Black (`#0B0B0B`) to Warm Archival Paper (`#FAF7F0`) hard-cut visual architecture with bold `Outfit` display typography and Cinema Red (`#FF2424`) accents.",
      "Built the interactive `ViewfinderTakeHero` with live looping video, keyboard `1–4` NLE take switching with shutter flash, and GSAP ScrollTrigger scroll-to-full-bleed expansion.",
      "Created the Warm Paper Manifesto (`PaperManifesto`) with GSAP word-by-word illumination and live looping miniature video windows embedded directly inside the headline.",
      "Engineered the asymmetric staggered gallery (`AsymmetricFilmGallery`) with lazy-loaded hover-to-play silent video previews, GSAP shutter clip-path wipes, full-screen HTML5 screening modal, and the interactive DaVinci `ColorGradeSlider` with auto-sweep reveal.",
    ],
    designDecisions: [
      "Used `preload=\"none\"` on gallery hover videos and GPU-composited GSAP transforms so the page stays silky 60fps with zero layout shift on desktop and mobile.",
      "Paired a dark screening-room hero and color-grading room with calm warm archival paper (`#FAF7F0`) editorial sections for museum-grade contrast.",
    ],
    architecture: [
      {
        layer: "GSAP ScrollTrigger & Live Media",
        tech: "Next.js 16 · React 19 · GSAP ScrollTrigger · Framer Motion",
        detail: "Scrubbed viewfinder expansion, shutter clip-path reveals, internal scroll parallax, and live HTML5 `<video>` playback across hero, manifesto, and gallery.",
      },
      {
        layer: "Single-File Director Config",
        tech: "TypeScript · Dynamic OG & Favicon",
        detail: "Centralized `data/director.ts` managing reels, cuts, camera/lens/grade specs, services, and booking links.",
      },
    ],
    features: [
      "Interactive 16:9 Viewfinder Hero with 1–4 keyboard take switching and GSAP full-bleed scroll expansion",
      "Warm Archival Paper Manifesto with live looping inline video windows and word-by-word illumination",
      "Asymmetric staggered film gallery with hover-to-play silent video previews and full-screen screening modal",
      "Interactive DaVinci Resolve S-Log3 RAW vs. Kodak 2383 35mm drag-comparison slider with GSAP auto-sweep",
    ],
    challenges: [
      {
        challenge: "Running 7 live video elements across hero, manifesto, and gallery without causing scroll jank or heavy initial payloads.",
        solution: "Optimized 720p HD clips with crisp poster frames, lazy `preload=\"none\"` hover loading in the gallery, and GPU-only GSAP transforms.",
      },
    ],
    techStack: [
      "Next.js 16",
      "TypeScript",
      "GSAP ScrollTrigger",
      "Framer Motion",
      "Tailwind CSS v4",
    ],
    visualType: "screenshot",
    previewVariant: "screenshot",
    image: "/projects/cinema-reel-desktop.png",
    gallery: [
      { src: "/projects/cinema-reel-desktop.png", caption: "Viewfinder Take Stage — Live Video Hero & 1–4 Take Switcher" },
      { src: "/projects/cinema-reel-inner.png", caption: "Warm Archival Paper Manifesto with Live Inline Video Windows" },
      { src: "/projects/cinema-reel-mobile.png", caption: "Responsive Mobile Viewfinder Framing (0px Overflow)" },
    ],
    liveUrl: "https://cinema-reel-kappa.vercel.app/",
    githubUrl: "https://github.com/darrkkn1ght/cinema-reel",
    accent: "#FF2424",
    highlights: ["Live 720p Video Playback", "GSAP ScrollTrigger", "DaVinci Grade Slider"],
  },
  {
    slug: "atelier-solis",
    index: "09",
    title: "Atelier Solis — Architecture & Interiors",
    subtitle: "Multi-page AD100-inspired luxury architecture & spatial interiors flagship",
    tier: "featured",
    category: "Mobile & Web",
    year: "2026",
    role: "Creative Director & Full-Stack Engineer",
    status: "Live",
    summary:
      "A multi-page luxury architecture and spatial interior design studio platform inspired by world-class AD100 / RIBA practices — featuring a 100vh full-bleed facade hero with Italian Bodoni Moda datum typography and circular building scrubbers, inline baseline navigation, variable-scale horizontal exhibition wall, printed monograph single-plate spreads, and dedicated commission monograph routes.",
    problem:
      "High-ticket architecture and interior practices require calm spatial authority, proportion, and photographic permanence — not noisy SaaS templates or generic portfolio cards.",
    purpose:
      "Build a complete 5-route architectural studio flagship (`/`, `/projects`, `/projects/[slug]`, `/studio`, `/contact`) combining museum-grade limestone restraint with interactive spatial discovery.",
    contributions: [
      "Art-directed and engineered the warm limestone (`#F1F0EC`), gallery white (`#FFFFFF`), and deep graphite (`#171716`) identity pairing Italian `Bodoni Moda` display typography with `Manrope`.",
      "Built the 100vh `FacadeHero` with a 4-bay structural masthead and 3 overlapping circular facade scrubbers that crossfade full-bleed residences and update the architectural thesis live.",
      "Engineered the transparent-to-limestone `SiteHeader` with inline single-baseline navigation expansion, the variable-scale `ExhibitionStrip` gallery wall, GSAP parallax `MonographSpreads`, and the asymmetric hairline `DisciplinesIndex`.",
      "Built all 4 static-generated project monograph routes (`/projects/[slug]`), the Grid ↔ Architectural Register List archive (`/projects`), Practice page (`/studio`), and interactive Commission Inquiry configurator (`/contact`).",
    ],
    designDecisions: [
      "Eliminated decorative cards, heavy drop shadows, and glowing badges in favor of 1px architectural hairlines, uncropped monograph plates, and generous negative space.",
      "Used Next.js `generateStaticParams` across all commission monograph pages so every route pre-renders as instant static HTML.",
    ],
    architecture: [
      {
        layer: "Multi-Page Static Architecture",
        tech: "Next.js 16 App Router · React 19 · SSG (`generateStaticParams`)",
        detail: "12 pre-rendered static routes covering Homepage, Editorial/Index Archive, 4 Project Monographs, Practice, and Commission Inquiry.",
      },
      {
        layer: "Spatial Motion & Typography",
        tech: "GSAP ScrollTrigger · Framer Motion · Bodoni Moda · Manrope",
        detail: "Subtle scroll-scrubbed monograph plate parallax, smooth facade crossfades, and inline navigation transitions.",
      },
    ],
    features: [
      "100vh Full-Bleed Facade Hero with Bodoni Moda structural datum & circular facade scrubbers",
      "Variable-scale horizontal architectural Exhibition Wall and John Pawson-style Monograph Spreads",
      "Filterable Projects Archive with Editorial Grid ↔ Architectural Index Register switcher",
      "Dedicated `/projects/[slug]` monograph pages with material specifications and next-project flow",
      "Interactive Private Commission Inquiry configurator (`/contact`) with typology & area selectors",
    ],
    challenges: [
      {
        challenge: "Creating an unmistakable international architecture aesthetic completely distinct from tech and film portfolios.",
        solution: "Adopted authentic AD100/RIBA layout grammar: full-bleed facade scrubbing, inline baseline nav expansion, variable-scale exhibition plates, and hairline discipline ledgers.",
      },
    ],
    techStack: [
      "Next.js 16",
      "TypeScript",
      "GSAP ScrollTrigger",
      "Framer Motion",
      "Tailwind CSS v4",
    ],
    visualType: "screenshot",
    previewVariant: "screenshot",
    image: "/projects/atelier-solis-desktop.png",
    gallery: [
      { src: "/projects/atelier-solis-desktop.png", caption: "100vh Facade Hero — Bodoni Moda Structural Datum & Circular Scrubbers" },
      { src: "/projects/atelier-solis-inner.png", caption: "Variable-Scale Horizontal Architectural Exhibition Wall" },
      { src: "/projects/atelier-solis-mobile.png", caption: "Responsive Mobile Facade Hero (0px Overflow)" },
    ],
    liveUrl: "https://atelier-solis-plum.vercel.app/",
    githubUrl: "https://github.com/darrkkn1ght/atelier-solis",
    accent: "#171716",
    highlights: ["12 Pre-Rendered Routes", "Bodoni Moda Facade Hero", "Editorial / Index Archive"],
  },

  // =========================================================================
  // SELECTED EARLIER WORK TIER (08 — 13)
  // =========================================================================
  {
    slug: "tamberma",
    index: "08",
    title: "Tamberma Restaurant",
    subtitle: "Multi-cuisine hospitality & dining web experience",
    tier: "archive",
    category: "Mobile & Web",
    year: "2024",
    role: "Frontend Developer & Designer",
    status: "Live",
    summary:
      "A modern multi-cuisine restaurant website featuring animated menus, curated culinary galleries, guest testimonials, and location integration.",
    problem: "Translating the atmosphere of a multi-cuisine dining destination into an engaging, mobile-friendly web presence.",
    purpose: "Provide guests with effortless menu exploration, visual storytelling, and venue information.",
    contributions: [
      "Designed and built the responsive React + Tailwind CSS interface with Framer Motion menu animations.",
      "Deployed and optimized imagery for fast mobile browsing.",
    ],
    designDecisions: [
      "Paired atmospheric food photography with structured menu hierarchy for quick mobile scanning.",
    ],
    architecture: [
      { layer: "Frontend", tech: "React · Tailwind CSS · Framer Motion", detail: "Animated menu sections, gallery, and venue details." },
    ],
    features: [
      "Animated multi-cuisine menu showcase",
      "Curated image galleries and guest testimonials",
      "Responsive layout with location integration",
    ],
    challenges: [
      { challenge: "Balancing rich food photography with smooth scroll performance.", solution: "Used lightweight Framer Motion viewport triggers and responsive layout sizing." },
    ],
    techStack: ["React", "Tailwind CSS", "Framer Motion"],
    visualType: "screenshot",
    previewVariant: "screenshot",
    image: "/projects/tamberma-desktop.png",
    gallery: [
      { src: "/projects/tamberma-desktop.png", caption: "Tamberma Restaurant — Fine Dining Hero" },
      { src: "/projects/tamberma-inner.png", caption: "Culinary Menu & Dining Experience" },
      { src: "/projects/tamberma-mobile.png", caption: "Mobile Guest Experience (390×844)" },
    ],
    liveUrl: "https://tamberma-restaurant.onrender.com",
    githubUrl: "https://github.com/darrkkn1ght/tamberma-restaurant",
    accent: "#F43F5E",
    highlights: ["Hospitality UX", "Framer Motion", "Live on Render"],
  },
  {
    slug: "taskly",
    index: "09",
    title: "Taskly",
    subtitle: "Conversion-focused startup landing page with smooth motion",
    tier: "archive",
    category: "Mobile & Web",
    year: "2024",
    role: "Frontend Engineer",
    status: "Live",
    summary:
      "A modern startup landing page built with React, TypeScript, Vite, Tailwind CSS, and Framer Motion — featuring scroll choreography, form validation, and conversion-focused product presentation.",
    problem: "Early-stage productivity startups need high-converting landing pages that communicate product value immediately with smooth, responsive motion.",
    purpose: "Deliver a fast, polished SaaS marketing experience demonstrating refined typography, interactive sections, and responsive UI craft.",
    contributions: [
      "Built the complete React + TypeScript + Vite landing page with Framer Motion scroll animations and interactive form validation.",
      "Deployed and optimized assets on Render for fast initial load.",
    ],
    designDecisions: [
      "Structured clear visual hierarchy from hero value proposition through feature sections and call-to-action flows.",
    ],
    architecture: [
      { layer: "Frontend", tech: "React · TypeScript · Vite · Tailwind CSS · Framer Motion", detail: "Animated landing sections and client-side form validation." },
    ],
    features: [
      "Smooth Framer Motion scroll-triggered section reveals",
      "Conversion-focused product storytelling and interactive CTAs",
      "Responsive layout with client-side form validation",
    ],
    challenges: [
      { challenge: "Keeping scroll animations fluid across mobile and desktop screens.", solution: "Used GPU-composited transforms and viewport-once animation triggers." },
    ],
    techStack: ["React", "TypeScript", "Vite", "Tailwind CSS", "Framer Motion"],
    visualType: "screenshot",
    previewVariant: "screenshot",
    image: "/projects/taskly.png",
    liveUrl: "https://taskly-landing-page.onrender.com",
    githubUrl: "https://github.com/darrkkn1ght/taskly-landing-page",
    accent: "#10B981",
    highlights: ["React + TypeScript + Vite", "Framer Motion", "Live on Render"],
  },
  {
    slug: "salesly",
    index: "10",
    title: "Salesly",
    subtitle: "Admin analytics dashboard with interactive data visualization",
    tier: "archive",
    category: "SaaS & Fintech",
    year: "2024",
    role: "Full-Stack Developer",
    status: "Live",
    summary:
      "An executive admin dashboard featuring interactive Chart.js visualizations, sales KPI monitoring, and a responsive React frontend backed by PHP.",
    problem: "Small businesses needed a clean, browser-based overview of revenue trends and operational metrics without complex BI setup.",
    purpose: "Deliver an intuitive, responsive analytics interface demonstrating full-stack React + PHP data integration.",
    contributions: [
      "Built the responsive React + Tailwind CSS dashboard layout and interactive Chart.js visualization widgets.",
      "Integrated PHP backend endpoints for structured dashboard data delivery.",
    ],
    designDecisions: [
      "Prioritized scannable KPI hierarchy and clean chart legibility across desktop and tablet viewports.",
    ],
    architecture: [
      { layer: "Frontend", tech: "React · Chart.js · Tailwind CSS", detail: "Interactive metrics cards and responsive charts." },
      { layer: "Backend", tech: "PHP", detail: "RESTful data endpoints serving analytics payloads." },
    ],
    features: [
      "Interactive revenue and performance charts powered by Chart.js",
      "Responsive admin sidebar and KPI summary grid",
      "Full-stack React frontend paired with PHP backend",
    ],
    challenges: [
      { challenge: "Maintaining smooth chart resizing across mobile and desktop screens.", solution: "Configured responsive Chart.js containers with adaptive tick density." },
    ],
    techStack: ["React", "Chart.js", "Tailwind CSS", "PHP"],
    visualType: "screenshot",
    previewVariant: "screenshot",
    image: "/projects/salesly.png",
    liveUrl: "https://salesly-dashboard.onrender.com",
    githubUrl: "https://github.com/darrkkn1ght/salesly-dashboard",
    accent: "#A855F7",
    highlights: ["Interactive Chart.js", "React + PHP Stack", "Live on Render"],
  },
  {
    slug: "shopnow",
    index: "11",
    title: "ShopNow",
    subtitle: "Mobile-first e-commerce app with Firebase integration",
    tier: "archive",
    category: "Mobile & Web",
    year: "2024",
    role: "Mobile & Full-Stack Developer",
    status: "Live",
    summary:
      "A full-featured e-commerce mobile application built with React Native, Expo, and Firebase — featuring product search, category filtering, cart management, and checkout flows.",
    problem: "Delivering a fast, intuitive mobile shopping experience with real-time catalog filtering and persistent cart state.",
    purpose: "Build an end-to-end cross-platform mobile commerce experience using React Native and Firebase.",
    contributions: [
      "Built cross-platform product discovery, search, filtering, and cart management screens in React Native & Expo.",
      "Connected Firebase backend services for product data and user flows.",
    ],
    designDecisions: [
      "Focused on thumb-friendly navigation and streamlined checkout ergonomics for mobile shoppers.",
    ],
    architecture: [
      { layer: "Mobile Client", tech: "React Native · Expo", detail: "Cross-platform UI with smooth screen transitions." },
      { layer: "Cloud Backend", tech: "Firebase", detail: "Catalog persistence and authentication support." },
    ],
    features: [
      "Real-time product search and category filtering",
      "Interactive shopping cart with quantity and total calculations",
      "Firebase-backed product catalog and streamlined checkout UI",
    ],
    challenges: [
      { challenge: "Keeping cart state responsive while syncing catalog updates.", solution: "Implemented optimistic local cart state synchronized cleanly with Firebase." },
    ],
    techStack: ["React Native", "Expo", "Firebase"],
    visualType: "screenshot",
    previewVariant: "screenshot",
    image: "/projects/shopnow.png",
    liveUrl: "https://shopnow-app-gh5u.onrender.com",
    githubUrl: "https://github.com/darrkkn1ght/shopnow-app",
    accent: "#FB923C",
    highlights: ["React Native + Expo", "Firebase Backend", "Mobile Commerce UX"],
  },
  {
    slug: "habitify",
    index: "12",
    title: "Habitify",
    subtitle: "Daily habit-tracking mobile app with progress visualization",
    tier: "archive",
    category: "Mobile & Web",
    year: "2024",
    role: "Mobile Developer",
    status: "Live",
    summary:
      "A multi-screen React Native habit-tracking application featuring user onboarding, daily completion tracking, progress visualization, and offline-first local persistence.",
    problem: "Many habit trackers require accounts and constant internet access for simple daily check-ins.",
    purpose: "Create an instant, distraction-free mobile habit tracker with persistent AsyncStorage and clear visual streaks.",
    contributions: [
      "Built multi-screen navigation (`React Navigation`), onboarding flows, and daily habit progress visualization.",
      "Implemented offline-first state persistence with `AsyncStorage`.",
    ],
    designDecisions: [
      "Kept daily check-ins to a single tap with immediate visual feedback to encourage daily retention.",
    ],
    architecture: [
      { layer: "Mobile App", tech: "React Native · React Navigation · AsyncStorage", detail: "Offline-first habit state and multi-screen flow." },
    ],
    features: [
      "Guided user onboarding and custom habit creation",
      "Daily engagement tracking and progress visualization",
      "Offline-first local persistence via AsyncStorage",
    ],
    challenges: [
      { challenge: "Ensuring habit history persists reliably across app restarts without a remote server.", solution: "Structured serialized daily-log storage in AsyncStorage with safe hydration on launch." },
    ],
    techStack: ["React Native", "React Navigation", "AsyncStorage"],
    visualType: "screenshot",
    previewVariant: "screenshot",
    image: "/projects/habitify.png",
    liveUrl: "https://habitify-app.onrender.com",
    githubUrl: "https://github.com/darrkkn1ght/habitify-app",
    accent: "#3B82F6",
    highlights: ["Offline-First AsyncStorage", "React Native", "Multi-Screen UX"],
  },
  {
    slug: "haven-word",
    index: "13",
    title: "Haven Word Church",
    subtitle: "Community church web platform for sermons & events",
    tier: "archive",
    category: "Mobile & Web",
    year: "2024",
    role: "Frontend Developer",
    status: "Live",
    summary:
      "The official digital home for Haven Word Church featuring service schedules, sermon access, upcoming events, and an accessible, welcoming layout.",
    problem: "Members and first-time visitors needed a reliable, easy-to-navigate central site for service times, events, and sermons.",
    purpose: "Deliver a clean, accessible community website with straightforward content structure.",
    contributions: [
      "Designed and developed the responsive React + Tailwind CSS web platform and handled deployment.",
    ],
    designDecisions: [
      "Focused on high readability, warm welcoming hierarchy, and clear event/service navigation.",
    ],
    architecture: [
      { layer: "Frontend", tech: "React · Tailwind CSS", detail: "Accessible responsive pages for sermons, schedules, and events." },
    ],
    features: [
      "Service schedules and upcoming community event listings",
      "Sermon showcase and visitor information",
      "Clean, accessible responsive design",
    ],
    challenges: [
      { challenge: "Making key service and event details immediately clear for first-time visitors across all devices.", solution: "Organized above-the-fold service info with high-contrast typography and simple navigation." },
    ],
    techStack: ["React", "Tailwind CSS"],
    visualType: "screenshot",
    previewVariant: "screenshot",
    image: "/projects/haven-word-church.png",
    liveUrl: "https://haven-word-church.onrender.com",
    githubUrl: "https://github.com/darrkkn1ght/haven-word-church",
    accent: "#EAB308",
    highlights: ["Accessible Community UI", "React + Tailwind", "Live on Render"],
  },
];

export const flagshipProjects = projects.filter((p) => p.tier === "flagship");
export const featuredProjects = projects.filter((p) => p.tier === "featured");
export const archiveProjects = projects.filter((p) => p.tier === "archive");

export const projectCategories: ("All" | ProjectCategory)[] = [
  "All",
  "SaaS & Fintech",
  "Healthcare & Systems",
  "Event Tech",
  "Commerce & Marketplaces",
  "Automation & Intelligence",
  "Mobile & Web",
];

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}
