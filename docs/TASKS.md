# Implementation Tasks — JAIN College, Hubli (BBA Website & AICTE Platform)

**Status:** Planning Complete — Ready for Approval Before Coding  
**Specs:** [Design Doc](file:///Users/srujanmirji/Jain%20College/docs/superpowers/specs/2026-12-18-jain-hubli-bba-design.md) · [PRD](file:///Users/srujanmirji/Jain%20College/docs/PRD.md) · [Decisions](file:///Users/srujanmirji/Jain%20College/docs/DECISIONS.md)

---

## Phase 0: Project Scaffolding & JAIN Blue Design System
- [ ] Initialize Next.js (App Router, TypeScript, Tailwind CSS, ESLint) project in workspace (keeping `scraped-data/` and `docs/` intact)
- [ ] Configure Google Fonts (`Playfair Display` + `Plus Jakarta Sans` + `Inter`) and JAIN Blue CSS variables/tokens (`#001C54`, `#094183`, `#00559A`, `#0558A5`, `#EEF4FB`, `#F59E0B`)
- [ ] Install core dependencies (`motion`, `lucide-react`, `zod`, `@supabase/supabase-js`, `@supabase/ssr`)
- [ ] Curate and copy essential brand assets (`logo`, `favicon`), facility photos, and ~40–60 best BBA/Degree gallery photos from `scraped-data/images/` into `public/images/`
- [ ] Add `.env.example` documenting Supabase, Resend (optional), and Cron secret env vars

## Phase 1: Supabase Schema, RLS, Storage & Resilient Seed Data
- [ ] Write SQL migration (`supabase/migrations/001_initial_schema.sql`) for all tables: `site_settings`, `faculty`, `committees`, `committee_members`, `documents`, `bba_semesters`, `recruiters`, `placement_stats`, `gallery_albums`, `gallery_photos`, `notices_events`, `grievances`, `enquiries`
- [ ] Configure Row-Level Security (RLS) policies (public `SELECT` on active content; `anon` blocked from reading `grievances`/`enquiries`; single `authenticated` admin full CRUD)
- [ ] Document & script Storage buckets: `media` (public read), `documents` (public read), `grievance-attachments` (private, service-role upload, signed-URL read)
- [ ] Build `src/data/seed.ts` hydrated with verified Hubli BBA data from `scraped-data/` + clearly marked `[Pending Official Upload]` AICTE slots
- [ ] Build resilient server data layer (`src/lib/data.ts`) that queries Supabase and falls back cleanly to `src/data/seed.ts` on error/unconfigured env
- [ ] Write idempotent Supabase seed script (`scripts/seed-supabase.ts`)

## Phase 2: Shared Layout, Navigation, Motion Primitives & Accessibility
- [ ] Build Top Utility Bar (`AICTE Mandatory Disclosure`, `Online Grievance`, `Anti-Ragging: 1800-180-5522`, `AICTE Feedback`, `Apply Now`)
- [ ] Build Transparent-to-Solid Sticky Main Navbar (zero-wrap, 6 links, JAIN Hubli logo, `Menu` button)
- [ ] Build Split-Screen Mega-Menu Overlay (quick-access compliance/portal icon tiles + structured links + keyboard focus trap)
- [ ] Build Deep Navy Footer with dedicated `AICTE & Statutory Info` column + Vidyanagar campus contact
- [ ] Build Floating GIGW Accessibility & Screen-Reader Toolbar (`A- / A / A+`, High Contrast, Focus Ring toggle, Skip-to-Content) + non-intrusive `Enquire Now` slide-over drawer
- [ ] Build reusable `motion/react` primitives (`Reveal`, `StaggerGrid`, `AnimatedCounter`, `InfiniteMarquee`) respecting `prefers-reduced-motion`

## Phase 3: Core BBA & Institutional Public Pages
- [ ] **`/` (Homepage):** Full-bleed hero + 4-stat navy bar + scroll cue, AICTE/KUD trust strip, BBA & 5 VEPs showcase, Pedagogy snapshot, Placements & Recruiter marquee, Leadership/Faculty preview, Campus Life bento grid, 5-step Admissions funnel, Notices/Events
- [ ] **`/about`:** Hubli overview, JGI legacy, Vision & Mission, Leadership messages (Founder, Director, Principal, HOD), Org Chart, Vidyanagar campus profile
- [ ] **`/bba`:** Christ-inspired hero (tags + optional HOD video), sticky left `Programme Guide` + `Quick Facts`, 9 Objectives & 7 Outcomes, 5 Value Enhancement Certificates, interactive Semester I–VI curriculum tabs, Pedagogy & Assessment
- [ ] **`/admissions`:** 5-step visual admission timeline, Eligibility & Languages, Required Documents, Fee Structure & AICTE/UGC Refund Policy, Academic Calendar, Brochure download, embedded Admissions Enquiry form
- [ ] **`/faculty`:** SFR/Cadre summary bar, searchable Card + AICTE Compliance Table toggle (Name, Designation, Qualification, Joining Date, Experience, AICTE Faculty ID, CV PDF)
- [ ] **`/placements`:** Placement Cell overview, animated KPI stats, infinite Recruiter marquee, Connect-to-Careers highlights, Alumni testimonials
- [ ] **`/campus-life`:** AICTE quantitative infrastructure cards (Classrooms, IT Centre, Library, Barrier-Free, Sports), Clubs & Fests (*Prudence*, *Cavalcade*, *Infinity*, NSS), filterable Photo Gallery with lightbox
- [ ] **`/contact`:** Vidyanagar campus address, map embed, Landline & Admissions phones, official emails, enquiry form

## Phase 4: AICTE Compliance & Online Grievance Flows
- [ ] **`/mandatory-disclosure`:** Complete 18-section AICTE APH 2024–27 Annexure-18 accordion/tables, searchable category-filtered PDF Document Vault, prominent `AICTE Feedback Portal` CTA (`https://www.aicte-india.org/feedback/`)
- [ ] **`/committees`:** Tabbed/anchored sections for Anti-Ragging Committee & Squad (`1800-180-5522` / `antiragging.in`), SGRC & KUD Ombudsman, ICC (POSH), SC/ST & Equal Opportunity Cell, IQAC — with member tables and multiple PDF downloads per committee
- [ ] **`/grievance`:** Online Grievance Redressal submission form (multipart upload ≤ 5 MB PDF/JPG/PNG, anonymous option) + instant Ticket ID display + public **Track Grievance Status** lookup
- [ ] **API Routes:** Implement `POST /api/grievance`, `GET /api/grievance?ticket=...`, `POST /api/enquiry` with Zod validation, private bucket upload, and optional env-gated Resend alerts

## Phase 5: Staff `/admin` CMS Dashboard
- [ ] Auth & Middleware: `/admin/login` (Supabase Auth), protected `/admin/*` layout & navigation sidebar
- [ ] `/admin` Overview: Live counts (Open Grievances, New Enquiries, Faculty, Documents, Health status)
- [ ] `/admin/settings`: Structured editors for Institution/AICTE details, Intake, Fees, Refund Policy, Infrastructure specs, `/about`, `/bba`, and `/placements` content
- [ ] `/admin/faculty`: CRUD for BBA faculty + photo & CV PDF upload to Supabase Storage
- [ ] `/admin/committees`: CRUD for committees, member rosters, and multiple PDF attachments
- [ ] `/admin/documents`: Upload/manage EoA/LoA, Affiliation, Audited Financials, Syllabus, Brochure, Academic Calendar PDFs
- [ ] `/admin/media`: Gallery album & photo manager, Notices/Events CRUD, Recruiters & Placement stats manager
- [ ] `/admin/inbox`: Grievance Ticket inbox (expiring signed-URL attachment viewer, status updates, public resolution remark) + Admissions Enquiry inbox (status + CSV export)
- [ ] Implement `POST /api/revalidate` called automatically on admin mutations

## Phase 6: Daily Health-Check Cron, SEO & Verification
- [ ] Implement `GET /api/health` (lightweight Supabase read query) and configure daily cron in `vercel.json` (+ optional `.github/workflows/health-check.yml`)
- [ ] Add per-page SEO metadata, OpenGraph tags, `CollegeOrUniversity` JSON-LD, dynamic `sitemap.ts`, `robots.ts`, and branded `not-found.tsx`
- [ ] Verify build (`npm run build`), TypeScript (`tsc --noEmit`), and lint with zero errors
- [ ] End-to-end verification: visual/responsive check across desktop & mobile, AICTE 1–2 click compliance audit, Grievance submit → track → admin resolve flow, and Supabase-offline fallback test

## Phase 7: Client Asset Handover & Production Cutover
- [ ] Populate Hubli client’s official EoA/LoA PDFs, AICTE Permanent ID, KUD Affiliation, 3-year Audited Financials, Fee Structure, Semester I–VI Syllabus, updated 2025–26 BBA Faculty AICTE IDs, and Statutory Committee rosters via `/admin`
- [ ] Provision Hubli staff admin login(s) in Supabase Auth (with public signups disabled)
- [ ] Deploy to Vercel, configure environment variables, verify daily cron, and point `hbl.jaincollege.ac.in` DNS
