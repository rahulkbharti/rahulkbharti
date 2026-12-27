import { Link } from 'react-router-dom';

const STATS = [
    { label: 'Timeline', value: '24 Dec 2025 – Present (12 months, solo)' },
    { label: 'Applications', value: '6 deployed apps on one modular API' },
    { label: 'Code & history', value: '1,483 commits · ~152k lines of source' },
    { label: 'Backend', value: '~383 REST endpoints · 53 PostgreSQL models · 81 migrations' },
    { label: 'Automation', value: '8 active scheduled jobs & health snapshots' },
    { label: 'Localization', value: '5 Indian languages (EN, HI, BN, GU, MR)' },
];

export default function LibSpacePost() {
    return (
        <div className="prose">
            <div>
                <p>
                    Across India, private self-study libraries — often called <em>abhyasikas</em> or reading rooms — are
                    the quiet backbone of competitive exam preparation. Students rent a dedicated desk for a morning,
                    afternoon, evening, or full-day shift and spend six to twelve hours a day studying for UPSC, SSC,
                    Banking, NEET, JEE, CA, and state exams.
                </p>
                <p>
                    When I started talking to library owners, I noticed that the software gap was not about missing
                    dashboards. The real problem was much simpler: seats were double-booked across overlapping shifts,
                    fee expiry dates lived in the owner’s memory, cash and UPI had no clean daily closing split, and
                    staff either received full access to every student’s phone number or could not help at the desk at
                    all.
                </p>
                <blockquote>
                    Paper registers did not survive because owners loved paper. They survived because moving 100+
                    students onto clunky desktop software felt harder than living with the mess.
                </blockquote>

                <h2>Why I built LibSpace</h2>
                <p>
                    I started <strong>LibSpace</strong> on 24 December 2025 with one clear target: build a platform that
                    feels natural in the hand of a library owner standing at a busy front desk on patchy mobile data.
                </p>
                <p>
                    Over the next 12 months, that empty repository grew into a six-application multi-tenant SaaS that I
                    designed, built, deployed, and operate alone — serving real libraries in production:
                </p>
                <ul>
                    <li>
                        <strong>LibSpace API</strong> (Node.js, Express 5, TypeScript, Prisma) — a modular monolith
                        serving ~383 REST endpoints across PostgreSQL, Redis, and MongoDB.
                    </li>
                    <li>
                        <strong>Owner App</strong> (React 19, Vite 7, MUI 7, Redux Toolkit, TanStack Query) — a
                        mobile-first PWA translated into English, Hindi, Bengali, Gujarati, and Marathi.
                    </li>
                    <li>
                        <strong>Student App</strong> (React 19, Vite 7, MUI 7, Capacitor 8) — an installable member app
                        for QR check-in/out, ID passes, dues, receipts, online/UPI payments, leave requests, and short
                        MindSprint study-break challenges.
                    </li>
                    <li>
                        <strong>Superadmin Console</strong> (React, MUI, Recharts) — platform operations with 2FA TOTP
                        staff roles, versioned plans, feature catalogs, billing, monitoring, and job history.
                    </li>
                    <li>
                        <strong>Landing Site</strong> (<a href="https://www.libspace.in" target="_blank" rel="noreferrer">libspace.in</a>) —
                        pulls live pricing directly from the API alongside a Profit Calculator, comparison page, and
                        multilingual SEO articles.
                    </li>
                    <li>
                        <strong>Library Websites</strong> (Next.js, MongoDB) — per-library public sites on subdomains or
                        custom domains with live seat availability and direct admission requests.
                    </li>
                </ul>

                <h2>How it runs in the real world</h2>
                <p>
                    Every module in LibSpace follows the actual day of a reading room, from a walk-in enquiry to the
                    evening cash count:
                </p>
                <ul>
                    <li>
                        <strong>Admissions and privacy.</strong> A printed desk QR opens a public form with early
                        duplicate checks, live plan pricing, and <strong>DPDP Act 2023 consent</strong> (including
                        guardian consent for minors). Owners approve in one step with first payment collected or left as
                        due.
                    </li>
                    <li>
                        <strong>Space, shifts, and lockers.</strong> Halls map live shift-based seats (including
                        cross-midnight shifts), gender-restricted seats, an “inside now” view, and rentable lockers with
                        deposits and renewals.
                    </li>
                    <li>
                        <strong>An offline-first front desk.</strong> Students check in and out by scanning QR codes
                        with optional geofencing and shift-aware grace windows. Desk taps update the screen immediately
                        into a local outbox that syncs in batches once connectivity returns.
                    </li>
                    <li>
                        <strong>Money without ambiguity.</strong> Cash, UPI claims with owner UTR verification, and
                        direct-to-library Razorpay payments all flow through one shared payment service. Wrong entries
                        are never deleted — they are voided with a reason so audit reports stay intact.
                    </li>
                    <li>
                        <strong>Visibility and control.</strong> Owners get a live dashboard, 13 plan-gated reports,
                        automated daily and monthly summaries, MSG91 WhatsApp/email/push reminders, bitmask RBAC with
                        phone-number masking, and cross-app login guidance that routes owners and students to the right
                        app without leaking account existence.
                    </li>
                </ul>

                <h2>The engineering discipline beneath the surface</h2>
                <p>
                    Shipping a demo is forgiving. Operating a multi-tenant SaaS with real money, real members, and older
                    app builds still talking to production forces a different set of habits:
                </p>
                <ul>
                    <li>
                        <strong>One clock, one rule.</strong> Every server runs on UTC, while all business dates go
                        through one <code>Asia/Kolkata</code> module. Attendance days, expiry cutoffs, birthdays, and
                        midnight jobs agree regardless of where the code runs.
                    </li>
                    <li>
                        <strong>Payments safe under retries.</strong> Gateways retry webhooks, people pay in two tabs,
                        and phones drop signal right after checkout. Every event is raw-body HMAC-SHA256 verified, stored
                        once under a unique idempotency key inside a transaction, and paired with a reconciliation job
                        for payments the app never confirmed.
                    </li>
                    <li>
                        <strong>Once-only automation under clusters.</strong> PM2 runs one API process per CPU core.
                        Eight scheduled jobs and health collectors start from one bootstrap on a single process and
                        take distributed Redis or PostgreSQL advisory locks, preventing duplicate billing or reminders.
                    </li>
                    <li>
                        <strong>Fast auth with instant revoke.</strong> Sessions validate through a layered cache
                        (process memory → Redis → PostgreSQL). Most requests skip the database while still revoking
                        deactivated staff immediately and isolating role permission edits to that role alone.
                    </li>
                    <li>
                        <strong>Evolving without breaking live libraries.</strong> Schema changes are additive-only
                        across 81 migrations, old endpoints are deprecated before removal, existing core modules stay
                        unlocked when versioned SaaS plans launch, and file storage sits behind one S3/Azure Blob
                        interface.
                    </li>
                </ul>

                <h2>At a glance</h2>
                <div className="prose__table-wrap">
                    <table className="prose__table">
                        <tbody>
                            {STATS.map((row) => (
                                <tr key={row.label}>
                                    <th scope="row">{row.label}</th>
                                    <td className="mono">{row.value}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>

                <h2>What building it taught me</h2>
                <p>
                    The biggest lesson was that constraints make the architecture cleaner. Putting all date maths in one
                    module and all money writes in one payment service eliminated whole classes of subtle bugs. Designing
                    for retries, patchy networks, and phone-width screens first mattered far more than chasing clever
                    abstractions.
                </p>
                <p>
                    You can explore the structured technical breakdown in the{' '}
                    <Link to="/projects/libspace">LibSpace case study</Link>, read the public report at{' '}
                    <a href="https://github.com/rahulkbharti/libspace-case-study" target="_blank" rel="noreferrer">
                        github.com/rahulkbharti/libspace-case-study
                    </a>
                    , or browse the live platform at{' '}
                    <a href="https://www.libspace.in" target="_blank" rel="noreferrer">
                        www.libspace.in
                    </a>{' '}
                    and the demo library site at{' '}
                    <a href="https://library.libspace.in/LIB01" target="_blank" rel="noreferrer">
                        library.libspace.in/LIB01
                    </a>
                    .
                </p>
            </div>
        </div>
    );
}
