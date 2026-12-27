import { asset } from '../lib/asset';
import type { LayerId } from './layers';

export type ProjectKind = 'Full stack' | 'Backend' | 'Frontend' | 'Realtime' | 'AI / ML';

export interface ProjectMetric {
    value: string;
    label: string;
}

export interface ProjectLiveLink {
    label: string;
    url: string;
    note?: string;
}

export interface ProjectApp {
    name: string;
    users: string;
    stack: string;
    size?: string;
    summary: string;
}

export interface ProjectModule {
    title: string;
    summary: string;
}

export interface ProjectChallenge {
    title: string;
    problem: string;
    approach: string;
    result: string;
}

export interface ProjectMilestone {
    period: string;
    phase: string;
    highlights: string;
}

export interface Project {
    slug: string;
    title: string;
    kind: ProjectKind;
    /** Stack layers this project touches. */
    layers: LayerId[];
    overview: string;
    stack: string[];
    problem: string;
    solution: string;
    /** Steps separated by "->", rendered as a flow diagram. */
    architecture: string;
    learnings: string;
    images?: string[];
    githubUrl?: string;
    liveUrl?: string;
    /** The other half of a product (frontend <-> backend repo). */
    pairedWith?: string;
    /** Optional deep-dive sections for flagship production systems. */
    metrics?: ProjectMetric[];
    liveLinks?: ProjectLiveLink[];
    apps?: ProjectApp[];
    modules?: ProjectModule[];
    challenges?: ProjectChallenge[];
    security?: string[];
    devops?: string[];
    timeline?: ProjectMilestone[];
}

export const PROJECTS: Project[] = [
    {
        slug: 'libspace',
        title: 'libspace',
        kind: 'Full stack',
        layers: ['ui', 'api', 'data', 'realtime', 'infra'],
        overview: 'Multi-tenant SaaS running private self-study libraries end to end: admissions, shifts, seats, QR attendance, fees, books, lockers, reports and five Indian languages.',
        stack: [
            'TypeScript',
            'Node.js',
            'Express 5',
            'PostgreSQL',
            'Prisma',
            'Redis',
            'MongoDB',
            'React 19',
            'Next.js',
            'MUI 7',
            'TanStack Query',
            'Redux Toolkit',
            'Razorpay',
            'MSG91',
            'AWS EC2 / S3',
            'Azure Blob',
            'Docker',
            'GitHub Actions',
        ],
        problem:
            'Private self-study libraries rent desks by time shift to students preparing for competitive exams, and most run on paper registers, spreadsheets and WhatsApp groups. Owners cannot see which seat is free in which shift, chase every fee by hand, lose money to fake payment screenshots, and have no reliable record of attendance, daily cash closing, or staff permissions.',
        solution:
            'A solo-built modular monolith serving six production applications from one TypeScript codebase and one PostgreSQL database with strict tenant isolation. Every library gets admissions with DPDP consent, live shift-based seat grids, offline-first QR attendance, cash/UPI/Razorpay fee collection, lending books, lockers, 13 plan-gated reports, automated WhatsApp/email reminders, and its own public website — all gated by versioned SaaS plans and bitmask staff RBAC.',
        architecture: 'Owner, Student, Console & Next.js Sites -> Express 5 API (Auth, Plan Guard, RBAC) -> Modular Services -> PostgreSQL (53 tables) + Redis Cache & Locks -> MongoDB Logs + S3 / Azure Blob -> Razorpay, MSG91 & Web Push',
        learnings:
            'Running a live multi-tenant product teaches things tutorials skip: additive-only schema migrations, keeping older app builds working, single UTC/IST date maths, idempotent payment webhooks, distributed job locks under PM2 clusters, phone-first UX for owners at a busy desk, and launching paid plans without breaking existing customers.',
        githubUrl: 'https://github.com/rahulkbharti/libspace-case-study',
        liveUrl: 'https://www.libspace.in',
        metrics: [
            { value: '6 apps', label: 'API, owner, student, console, landing & library sites' },
            { value: '1,483', label: 'Commits across the 6 production repositories' },
            { value: '~152k', label: 'Lines of TypeScript & JS application source' },
            { value: '53 / 81', label: 'PostgreSQL models & additive Prisma migrations' },
            { value: '~383', label: 'REST API endpoints across modular services' },
            { value: '8 jobs', label: 'Scheduled jobs & health snapshots with locks' },
        ],
        liveLinks: [
            { label: 'Product website', url: 'https://www.libspace.in', note: 'Public · live API pricing' },
            { label: 'Demo library site', url: 'https://library.libspace.in/LIB01', note: 'Public · demo library data' },
            { label: 'Owner app (PWA)', url: 'https://erp.libspace.in', note: 'Sign-in required · demo on request' },
            { label: 'Student app (PWA)', url: 'https://student.libspace.in', note: 'Sign-in required · demo on request' },
        ],
        apps: [
            { name: 'LibSpace API', users: 'All apps & payment webhooks', stack: 'Node.js, Express 5, TypeScript, Prisma, Zod', size: '469 commits · ~48k LOC', summary: 'Modular REST monolith with layered session cache, bitmask RBAC, plan guards, distributed cron jobs, Razorpay webhooks, and observability.' },
            { name: 'Owner App', users: 'Library owners & staff', stack: 'React 19, Vite 7, MUI 7, Redux Toolkit, TanStack Query', size: '671 commits · ~64k LOC', summary: 'Mobile-first PWA in 5 languages (EN, HI, BN, GU, MR) covering admissions, seats, lockers, offline-first attendance, finance, books, reports, and settings.' },
            { name: 'Student App', users: 'Library members', stack: 'React 19, Vite 7, MUI 7, Capacitor 8, PWA', size: '141 commits · ~11k LOC', summary: 'Installable app for QR check-in/out, membership pass & ID QR, dues, online/UPI fee claims, leave requests, library notices, and MindSprint study breaks.' },
            { name: 'Superadmin Console', users: 'Platform team', stack: 'React, MUI, TanStack Query, Recharts', size: '83 commits · ~14.5k LOC', summary: 'Mobile-ready console with 2FA TOTP platform staff roles, versioned plans, feature catalog, billing, voids audit trail, monitoring, and job history.' },
            { name: 'Landing Site', users: 'Prospective library owners', stack: 'React 19, Vite 7, MUI 7', size: '69 commits · ~14k LOC', summary: 'Public marketing site at libspace.in reading live plan pricing from the API, with a Profit Calculator, comparison page, and multilingual SEO blogs.' },
            { name: 'Library Websites', users: 'Each library’s visitors', stack: 'Next.js, MongoDB', size: '50 commits', summary: 'Multi-tenant public sites on subdomains or custom domains showing live seat availability, amenities, and direct admission requests into the owner app.' },
        ],
        modules: [
            { title: 'Admissions & DPDP Consent', summary: 'Printed desk QR opens a public form with early duplicate checks, plan pricing, and DPDP consent (with guardian consent for minors). Owner approves with first payment or fee due.' },
            { title: 'Students, Plans & Bulk Import', summary: 'Dated access periods for pauses, leave, part-payment renewals and exits; Excel bulk import (150 rows/batch); global student identity across multiple libraries; birthday highlights on profiles.' },
            { title: 'Halls, Seats, Shifts & Lockers', summary: 'Live seat map per shift (including cross-midnight shifts), gender-restricted seats, an inside-now view, seat preferences, and rentable lockers with deposits and renewals.' },
            { title: 'Offline-First Attendance', summary: 'QR check-in/out with optional geofencing and shift-aware grace windows. Desk taps update instantly into a local outbox that syncs in batches when connectivity returns.' },
            { title: 'Fees, Invoices & Finance', summary: 'One shared payment service writes invoices, receipts, discounts, expenses, cash/UPI splits, and reasoned voids — never deleting financial records.' },
            { title: 'Online Fee Payments', summary: 'Two direct-to-library options: UPI payment claims with owner UTR verification, and the library’s own Razorpay account with AES-256-GCM encrypted keys and settlement recovery job.' },
            { title: 'Book Lending Library', summary: 'Catalog with barcode scan entry, copies, issue/return/renew, loan rules, daily fines billed as invoices, waivers, overdue reminders, and lost/found tracking.' },
            { title: 'Dashboard & 13 Reports', summary: 'Owner dashboard with dues, seat occupancy and collections; 13 plan-gated reports across money, members, space and audit control with CSV/Excel export and automated daily/monthly summaries.' },
            { title: 'Messaging & Announcements', summary: 'MSG91 WhatsApp templates (plus own WhatsApp Business connection), Resend/SMTP email, web push, in-app notices, and pinned library announcements with per-reader tracking.' },
            { title: 'Staff RBAC & Cross-App Auth', summary: 'Bitmask permissions per module (read, write, delete, unmask phone numbers) plus wrong-app login detection guiding owners and students to the right app cleanly.' },
        ],
        challenges: [
            { title: 'Dates that agree everywhere', problem: 'Near midnight, expiry dates, attendance days and cron runs drifted across server and browser time zones.', approach: 'Standardised every server process on UTC and routed all business day maths through one India-time (Asia/Kolkata) module.', result: 'Consistent attendance, billing, birthdays and reports regardless of deployment region.' },
            { title: 'Payments that never apply twice', problem: 'Gateways retry webhooks, users pay in two tabs, and phones drop signal right after checkout.', approach: 'Raw-body HMAC-SHA256 verification, unique event idempotency keys inside transactions, manual-refund flags for duplicate live payments, and a reconciliation job.', result: 'Retried events stay harmless and confirmed payments never go missing.' },
            { title: 'A front desk that never waits', problem: 'At shift change on patchy mobile data, each attendance tap used to block on a round trip.', approach: 'Optimistic local updates backed by a persistent outbox, batch sync endpoint, and multi-select bulk marking.', result: 'Instant desk check-ins that survive temporary drops in connectivity.' },
            { title: 'Scheduled jobs on many processes', problem: 'PM2 runs one API process per CPU core; plain cron triggers duplicate reminders and billing runs.', approach: 'Centralised job bootstrap on one process backed by distributed Redis and PostgreSQL advisory locks, mirrored by console run-now triggers.', result: 'Exactly-once job execution across clustered processes and manual runs.' },
            { title: 'Paid plans on a live product', problem: 'Adding plan-gated modules after live adoption risked locking existing libraries out overnight.', approach: 'Core modules stay on unless a plan disables them; new features default off; published plan versions lock entitlements.', result: 'Zero disruption for live libraries and clear Upgrade states for gated features.' },
            { title: 'Fast auth with instant revoke', problem: 'Per-request DB session lookups added latency, and editing one role logged out unrelated staff.', approach: 'Layered cache (memory -> Redis -> PostgreSQL), negative caching, per-role permission versions, and server-side logout revocation.', result: 'Most requests authorise from memory while revoking deactivated staff immediately.' },
            { title: 'One Owner App UI kit', problem: 'Rapid feature growth left duplicated card, badge, list, dialog and empty-state patterns across modules.', approach: 'Consolidated onto shared @/shared/ui primitives, theme tokens, ESLint alpha()/raw-hex guardrails, and a mobile-first DESIGN_SYSTEM.md.', result: 'Consistent light/dark mobile UX and ~600 fewer duplicated lines.' },
            { title: 'Cloud-agnostic file storage', problem: 'Switching storage providers risked rewriting upload and signed-URL flows across controllers.', approach: 'Unified storage interface backed by S3-compatible and Azure Blob adapters with separate public and private buckets.', result: 'Moving between clouds is a configuration change instead of a code rewrite.' },
        ],
        security: [
            'HttpOnly cookie access/refresh tokens with rotation and cross-app wrong-login redirect (no enumeration)',
            'Google OAuth authorization-code flow keeping client secrets strictly server-side',
            'Bitmask RBAC permissions (read, write, delete, unmask phone numbers) with instant revocation',
            'Separate platform staff roles with invitations, TOTP 2FA, and immutable audit logs',
            'AES-256-GCM encryption for tenant Razorpay keys and WhatsApp credentials; bcrypt password hashes',
            'Private bucket + short-lived signed URLs for ID proofs; Redis rate limits & dual-OTP email change',
            'DPDP Act 2023 consent (including guardian consent for minors) stored on admission',
        ],
        devops: [
            'GitHub Actions CI/CD to AWS EC2 with zero-downtime PM2 cluster reloads on push to main',
            'Front ends deployed independently on Vercel with visible version & git commit stamps',
            'Additive-only Prisma migrations and deprecated-before-removed endpoint compatibility',
            'MongoDB request logs, error logs and 5-minute system-health snapshots kept out of PostgreSQL',
            '11 scripted flow tests against a dedicated test DB covering money, billing, RBAC and time zones',
            'Automated i18n key-parity check across EN, HI, BN, GU and MR plus multi-stage Docker build',
        ],
        timeline: [
            { period: 'Dec 2026', phase: 'Polish & flows', highlights: 'Lockers with deposits & renewals, cross-app wrong-login redirect, birthday profile highlights, hardened bulk import & dashboard alignment.' },
            { period: 'Nov 2026', phase: 'Payments & reports', highlights: 'MSG91 WhatsApp reminders, UPI claims & direct Razorpay collection, 13-report centre with summaries, 5 languages, DPDP consent, offline attendance sync.' },
            { period: 'Oct 2026', phase: 'SaaS billing & security', highlights: 'Versioned plans & feature catalog, Razorpay autopay & payment links, cookie rotation, TOTP 2FA platform staff, loan rules, shared Owner UI kit.' },
            { period: 'Jul — Sep 2026', phase: 'Growth', highlights: 'Geofenced & cross-midnight attendance, part payments & dues, bulk import, onboarding, announcements, voids with reasons, Next.js library websites.' },
            { period: 'Apr — Jun 2026', phase: 'Hardening', highlights: 'UTC/IST date standardisation, S3/Azure storage interface, secure Google sign-in, WhatsApp Business setup, landing site, global student identity.' },
            { period: 'Feb — Mar 2026', phase: 'Platform', highlights: 'CI/CD deploys, backups, superadmin console, expenses, gender-restricted seats, private document vault, multi-tenancy foundations.' },
            { period: 'Dec 2025 — Jan 2026', phase: 'Foundation', highlights: 'First commit on 24 Dec 2025: auth, roles, staff, students, invoices, plans, QR attendance, email reminders, and Student App launched 26 Jan.' },
        ],
    },
    {
        slug: 'nexus-core-backend',
        title: 'nexus-core-backend',
        kind: 'Backend',
        layers: ['api', 'data', 'infra'],
        overview: 'Multi-tenant library ERP backend with RBAC, tenant isolation and automated billing.',
        stack: ['TypeScript', 'Node.js', 'PostgreSQL', 'Prisma', 'Redis', 'Docker', 'JWT'],
        problem:
            'Libraries need completely separate data, separate admins and separate billing — but one deployment per library doesn’t scale.',
        solution:
            'Tenant isolation in PostgreSQL. Every request carries a tenant context via JWT middleware, and all queries go through a tenant-scoped Prisma client.',
        architecture: 'React -> Express API -> Tenant middleware -> Prisma (row-level isolation) -> PostgreSQL + Redis cache',
        learnings: 'Multi-tenancy patterns, RBAC design, complex relational models in Prisma, and Redis caching for tenant config.',
        images: [asset('projects/nexuscore1-dark.png'), asset('projects/nexuscore2-light.png'), asset('projects/nexuscore3.png')],
        githubUrl: 'https://github.com/rahulkbharti/nexus-core-backend',
        liveUrl: 'https://nexuscore.rahulkbharti.me',
        pairedWith: 'nexus-core-frontend',
    },
    {
        slug: 'nexus-core-frontend',
        title: 'nexus-core-frontend',
        kind: 'Frontend',
        layers: ['ui'],
        overview: 'The NexusCore web app: tenant-aware UI, RBAC-driven screens, dashboards and seat booking.',
        stack: ['TypeScript', 'Next.js', 'Tailwind CSS', 'React'],
        problem: 'A multi-tenant SaaS needs a UI that adapts per tenant — different branding, roles and feature access.',
        solution:
            'Next.js App Router with tenant-aware layouts and middleware renders the right role-based UI from one shared component library.',
        architecture: 'Next.js App Router -> Tenant middleware -> Role-based layout -> Shared UI components -> API layer',
        learnings: 'App Router patterns, dynamic tenant theming, RBAC-driven rendering and strict TypeScript.',
        images: [asset('projects/nexuscore2-light.png'), asset('projects/nexuscore1-dark.png')],
        githubUrl: 'https://github.com/rahulkbharti/nexus-core-frontend',
        liveUrl: 'https://nexuscore.rahulkbharti.me',
        pairedWith: 'nexus-core-backend',
    },
    {
        slug: 'streamlet-microservices',
        title: 'streamlet-microservices',
        kind: 'Backend',
        layers: ['api', 'data', 'realtime', 'infra'],
        overview: 'Microservice video platform: async transcoding with BullMQ, FFmpeg HLS output and adaptive bitrate delivery.',
        stack: ['Node.js', 'Express', 'BullMQ', 'FFmpeg', 'HLS', 'MongoDB', 'Docker'],
        problem: 'In a monolith, transcoding blocks everything — one large upload can freeze the whole service.',
        solution:
            'Upload, transcoding and delivery are separate services. BullMQ queues the jobs, FFmpeg workers produce multi-resolution HLS, and delivery streams independently.',
        architecture: 'Upload service -> BullMQ queue -> FFmpeg worker -> HLS storage -> Streaming service -> Next.js player',
        learnings: 'Service boundaries, async job processing, adaptive bitrate streaming and Docker networking between services.',
        images: [asset('projects/streamlet1-home.png'), asset('projects/streamlet2-player.png')],
        githubUrl: 'https://github.com/rahulkbharti/streamlet-microservices',
        liveUrl: 'https://streamlet.rahulkbharti.me',
        pairedWith: 'streamlet-frontend',
    },
    {
        slug: 'streamlet-frontend',
        title: 'streamlet-frontend',
        kind: 'Frontend',
        layers: ['ui', 'realtime'],
        overview: 'The Streamlet web app: upload, browse and watch, with an adaptive HLS player and live upload progress.',
        stack: ['TypeScript', 'Next.js', 'Tailwind CSS', 'Video.js', 'HLS.js'],
        problem: 'Video platforms need a UI that handles heavy media without blocking the main thread.',
        solution:
            'Lazy-loaded video components, HLS.js for adaptive streaming, and an upload flow that reports backend transcoding progress over WebSockets.',
        architecture: 'Next.js pages -> HLS.js player -> REST API (upload + stream) -> WebSocket progress updates',
        learnings: 'HLS.js integration, lazy loading for media-heavy pages, upload-progress UX and typed API responses.',
        images: [asset('projects/streamlet2-player.png'), asset('projects/streamlet1-home.png')],
        githubUrl: 'https://github.com/rahulkbharti/streamlet-frontend',
        liveUrl: 'https://streamlet.rahulkbharti.me',
        pairedWith: 'streamlet-microservices',
    },
    {
        slug: 'mesh-talk',
        title: 'mesh-talk',
        kind: 'Full stack',
        layers: ['ui', 'api', 'realtime'],
        overview: 'Peer-to-peer video calls and realtime chat — media goes browser to browser, no media server.',
        stack: ['React', 'Node.js', 'Express', 'Socket.io', 'WebRTC', 'MongoDB'],
        problem: 'Most call apps route video through a media server, adding latency and cost even when two people could connect directly.',
        solution:
            'WebRTC carries the media directly between peers; Socket.io only handles the SDP offer/answer signalling. STUN servers handle NAT traversal.',
        architecture: 'Browser A -> Socket.io signalling -> Browser B -> Direct WebRTC media stream',
        learnings: 'The WebRTC offer/answer flow, ICE candidates, STUN vs TURN, and signalling with Socket.io.',
        images: [asset('projects/mesh-talk.png'), asset('projects/mesh-talk3.png'), asset('projects/mesh-talk4.png')],
        githubUrl: 'https://github.com/rahulkbharti/mesh-talk',
        liveUrl: 'https://rahulkbharti.github.io/mesh-talk/',
    },
    {
        slug: 'ai-career-assistant',
        title: 'ai-career-assistant',
        kind: 'Full stack',
        layers: ['ui', 'api', 'data', 'ai'],
        overview: 'LLM-powered resume tailoring: matches a resume against a job description and rewrites it section by section.',
        stack: ['TypeScript', 'Next.js', 'Gemini API', 'PostgreSQL', 'Prisma', 'Tailwind CSS'],
        problem: 'People send one generic resume everywhere, and ATS filters drop it when keywords don’t match.',
        solution:
            'Gemini compares the job description with the resume, suggests targeted rewrites per section, and keeps multiple role-specific versions.',
        architecture: 'Next.js UI -> API routes -> Gemini API (JD + resume prompt) -> Diff suggestions -> PostgreSQL',
        learnings: 'Prompting for structured output, LLM document comparison, multi-version state and Prisma schema design.',
        githubUrl: 'https://github.com/rahulkbharti/ai-career-assistant',
    },
    {
        slug: 'library-management-system',
        title: 'library-management-system',
        kind: 'Full stack',
        layers: ['ui', 'api', 'data'],
        overview: 'Library management with separate student and librarian portals, book tracking and return reminders.',
        stack: ['React', 'Node.js', 'Express', 'MariaDB', 'JavaScript'],
        problem: 'Manual library management means lost records, missed returns and no visibility for students.',
        solution:
            'Students browse, borrow and get reminders in their portal; librarians manage inventory, transactions and reports in theirs.',
        architecture: 'React frontend -> Express REST API -> MariaDB (transactions, catalogue, users)',
        learnings: 'Role-based portals, transaction handling, SQL joins for reports and scheduled reminders with node-cron.',
        githubUrl: 'https://github.com/rahulkbharti',
    },
    {
        slug: 'm3u8-video-streaming',
        title: 'm3u8-video-streaming',
        kind: 'Backend',
        layers: ['ui', 'api', 'realtime'],
        overview: 'HLS video hosting server that serves m3u8 playlists to an adaptive browser player.',
        stack: ['Node.js', 'Express', 'FFmpeg', 'HLS / m3u8', 'Video.js'],
        problem: 'Raw video downloads are slow, heavy, and can’t adapt to changing network speeds.',
        solution: 'FFmpeg segments video into HLS chunks; the server serves m3u8 playlists; Video.js streams them adaptively.',
        architecture: 'FFmpeg -> .ts segments + .m3u8 playlist -> Express static server -> Video.js HLS player',
        learnings: 'HLS internals, FFmpeg segmentation flags, CORS for media and adaptive bitrate concepts.',
        githubUrl: 'https://github.com/rahulkbharti/m3u8-video-streaming',
    },
    {
        slug: 'real-time-video-chat',
        title: 'real-time-video-chat',
        kind: 'Realtime',
        layers: ['ui', 'realtime'],
        overview: 'Bare-metal WebRTC video chat using Google STUN servers — no SDKs.',
        stack: ['WebRTC', 'JavaScript', 'HTML5', 'CSS3', 'Node.js'],
        problem: 'How does browser-native realtime communication actually work without a third-party video SDK?',
        solution: 'Raw WebRTC: getUserMedia for camera and mic, RTCPeerConnection for the streams, Google STUN for NAT traversal.',
        architecture: 'getUserMedia -> RTCPeerConnection -> Google STUN -> P2P media stream',
        learnings: 'Raw WebRTC APIs, media constraints, NAT traversal and cross-browser quirks.',
        githubUrl: 'https://github.com/rahulkbharti/real-time-video-chat',
    },
    {
        slug: 'college-chatbot-gemini',
        title: 'college-chatbot (Gemini)',
        kind: 'AI / ML',
        layers: ['api', 'ai'],
        overview: 'Gemini-powered college assistant for academic queries, course information and events.',
        stack: ['Python', 'FastAPI', 'Gemini API', 'NLP'],
        problem: 'Students ask the same questions about schedules, courses and events over and over, eating admin time.',
        solution: 'Gemini gets a system prompt with college-specific knowledge; FastAPI handles routing and conversation history.',
        architecture: 'Chat UI -> FastAPI -> Gemini API (system prompt + college context) -> Structured response',
        learnings: 'System-prompt design, injecting domain context, async FastAPI and conversation history management.',
        githubUrl: 'https://github.com/rahulkbharti',
    },
    {
        slug: 'nutrition-advisor',
        title: 'nutrition-advisor',
        kind: 'AI / ML',
        layers: ['ui', 'ai'],
        overview: 'Generative AI nutrition advisor that builds personalised meal and diet plans.',
        stack: ['Python', 'Streamlit', 'Gemini API'],
        problem: 'Generic nutrition advice ignores individual goals, allergies and dietary restrictions.',
        solution: 'Users enter goals and preferences; Gemini generates a context-aware plan with meals and macro breakdowns.',
        architecture: 'Streamlit UI -> Python handler -> Gemini API (structured prompt) -> Formatted nutrition plan',
        learnings: 'Structured prompting, the Google GenAI SDK, rapid prototyping with Streamlit and API key handling.',
        githubUrl: 'https://github.com/rahulkbharti/nutrition-advisor',
    },
    {
        slug: 'college-chatbot-deep-learning',
        title: 'college-chatbot (Deep Learning)',
        kind: 'AI / ML',
        layers: ['ai'],
        overview: 'A chatbot trained from scratch — LSTM, then a Transformer — for intent classification.',
        stack: ['Python', 'PyTorch', 'LSTM', 'Transformers', 'NLP'],
        problem: 'Calling an API teaches you little about how language models work. This builds the pipeline by hand.',
        solution:
            'An LSTM intent classifier trained on a custom college Q&A dataset, later upgraded to a Transformer with tokenisation, embeddings and softmax routing.',
        architecture: 'User query -> Tokeniser -> LSTM / Transformer encoder -> Intent classification -> Response mapping',
        learnings: 'Sequence modelling, attention, building a dataset, PyTorch training loops, intents vs entities.',
        githubUrl: 'https://github.com/rahulkbharti',
    },
    {
        slug: 'portfolio',
        title: 'rahulkbharti (this site)',
        kind: 'Frontend',
        layers: ['ui', 'infra'],
        overview: 'This portfolio — hand-written CSS, a 3D CSS stack, a command palette and light/dark themes.',
        stack: ['React', 'TypeScript', 'Vite', 'CSS', 'GitHub Actions'],
        problem: 'A developer portfolio should show the work and also be a piece of work itself — fast, accessible and free to host.',
        solution:
            'A dependency-light React + Vite app with no UI kit, deployed to GitHub Pages by a GitHub Actions workflow on every push.',
        architecture: 'React + Vite build -> GitHub Actions -> GitHub Pages CDN',
        learnings: 'CSS 3D transforms, design tokens for theming, accessible keyboard UI and SPA routing on static hosting.',
        githubUrl: 'https://github.com/rahulkbharti/rahulkbharti',
        liveUrl: 'https://rahulkbharti.github.io/rahulkbharti',
    },
];

export interface Product {
    name: string;
    tagline: string;
    summary: string;
    /** Repos that make up the product, primary first. */
    slugs: string[];
}

/** The flagship work, presented as whole products rather than single repos. */
export const PRODUCTS: Product[] = [
    {
        name: 'LibSpace',
        tagline: 'Live multi-tenant SaaS for study libraries',
        summary:
            'Solo-built production platform running private self-study libraries end to end — admissions with DPDP consent, shift-based seat grids, offline-first QR attendance, direct UPI & Razorpay payments, books, lockers, 13 reports, and 5 Indian languages across 6 deployed apps.',
        slugs: ['libspace'],
    },
    {
        name: 'NexusCore',
        tagline: 'Multi-tenant library ERP',
        summary:
            'One deployment, many libraries — each with isolated data, its own admins, roles, seat booking and billing. Built front to back: Next.js app, Express API, Prisma on PostgreSQL, Redis and Docker.',
        slugs: ['nexus-core-backend', 'nexus-core-frontend'],
    },
    {
        name: 'Streamlet',
        tagline: 'Video platform on microservices',
        summary:
            'Upload a video, watch it adapt to your connection. Uploads queue through BullMQ, FFmpeg workers produce multi-bitrate HLS, and a Next.js player streams it — with live transcoding progress.',
        slugs: ['streamlet-microservices', 'streamlet-frontend'],
    },
    {
        name: 'MeshTalk',
        tagline: 'Peer-to-peer video calling',
        summary:
            'Video calls and chat where the media never touches a server. Socket.io does the signalling, WebRTC does the rest — lower latency and almost zero infrastructure cost.',
        slugs: ['mesh-talk'],
    },
];

export const getProject = (slug: string) => PROJECTS.find((project) => project.slug === slug);
