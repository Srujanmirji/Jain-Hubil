# Design Document — JAIN College, Hubli (BBA Website & AICTE Compliance Platform)

**Date:** 2026-12-18  
**Domain:** `https://hbl.jaincollege.ac.in/`  
**Scope:** 100% Bachelor of Business Administration (BBA) — Vidyanagar Campus, Hubli (Affiliated to Karnatak University, Dharwad; JGI Group)  
**Status:** Ready for User Approval (Builder Check Completed)

---

## 1. Intent & Why

JAIN College, Hubli currently runs an outdated (~2018–2023) Bootstrap 4 PHP website that mixes PUC Commerce, B.Com, and BBA, suffers from broken desktop navigation and JavaScript errors, and lacks almost every website disclosure required by the **AICTE Approval Process Handbook (APH 2024–27)** for undergraduate BBA institutions.

This project rebuilds `hbl.jaincollege.ac.in` from scratch as a **dedicated, standalone BBA institutional website** that achieves two goals equally well:
1. **AICTE Approval & EoA Inspection Readiness:** Every mandatory AICTE APH website requirement (Annexure-18 Mandatory Disclosure, EoA/LoA & Audited PDF vault, Statutory Committees, functional Online Grievance Redressal with Ticket Tracking, AICTE Feedback link, Fee Structure & Refund Policy, Faculty Matrix with AICTE IDs, and GIGW/WCAG accessibility support) is prominent, structured, and verifiable in 1 click.
2. **Flagship Admissions Experience:** Delivers the modern editorial polish, scroll-driven motion, and structured BBA programme storytelling of India’s top higher-ed websites (benchmarked against Christ University, FLAME, Plaksha, Ashoka, and NMIMS), grounded in **JAIN College’s signature Blue brand identity**, with a staff-friendly `/admin` dashboard so the college can update data, PDFs, and photos without a developer.

---

## 2. Goals, Non-Goals & Anti-Goals

### Goals
- **100% BBA Focus:** Every page, headline, faculty listing, gallery album, and enquiry flow serves the 3-Year (6-Semester) BBA programme at the Vidyanagar, Hubli campus.
- **Complete AICTE APH 2024–27 Compliance:** Homepage-visible `AICTE Mandatory Disclosure`, complete Annexure-18 structure, dedicated Statutory Committees hub, working Online Grievance Redressal submission + status lookup, AICTE Feedback portal link, and screen-reader/accessibility toolbar.
- **Self-Serve `/admin` CMS:** Authorized college staff can log in and update text, numbers (intake, fees, infra stats), faculty profiles, committee rosters, gallery images, and official PDFs (EoA, audited accounts, syllabus, brochure), and manage incoming Grievance tickets and Admissions enquiries.
- **Resilient Uptime:** Daily scheduled health-check (`/api/health`) keeps Supabase active, and public pages fall back safely to bundled local seed data (`src/data/seed.ts`) if the database is ever unreachable.
- **High-Craft JAIN Blue Visuals & Motion:** Signature JAIN College Blue palette paired with smooth, performant scroll reveals, sticky navigation, animated KPI counters, recruiter marquee, and interactive curriculum tabs.

### Non-Goals
- No PUC Commerce (Club Road campus) or B.Com pages, menus, or galleries.
- No online fee payment gateway or full ERP/LMS student portal (external portal links only if provided later).
- No multi-campus CMS for Bangalore/other JGI campuses.

### Anti-Goals (Must Avoid)
- **Never** mix Bangalore (`www.jaincollege.ac.in` Vasavi Road / V.V. Puram) AICTE EoA, AISHE, or committee PDFs into Hubli’s compliance pages.
- **Never** block first-time visitors with an intrusive full-screen admission popup on page load.
- **Never** wrap the main desktop navbar onto two rows or use cluttered 10+ slide hero carousels.
- **Never** bury Mandatory Disclosure or Statutory Committees deep inside hidden menus.
- **Never** hotlink images or PDFs from the old `hbl.jaincollege.ac.in` server.

---

## 3. Constraints & Real Hubli Baseline

### Institutional Baseline (Verified from `scraped-data/`)
All existing Hubli BBA copy, 11 PDFs, 7 brand assets, 39 facility images, and 44 BBA/Degree photo albums (323 photos) are already archived locally in `/Users/srujanmirji/Jain College/scraped-data/` (see `scraped-data/inventory.json`):
- **Institution:** JAIN College, Hubli (JGI Group)
- **Affiliating University:** Karnatak University, Dharwad (KUD)
- **BBA Campus Address:** Suvidha Plaza, CTS No. 2927/A-6, Bailappanavar Nagar, Behind KIMS, Vidyanagar, Hubli – 580029
- **Contact:** Landline `+91 836 4850394 / 95` | Admissions `8884426235`, `9538134258` | Email `info.hbl@jaincollege.ac.in`, `jaincollegehubli@gmail.com`
- **Leadership:** Dr. Chenraj Roychand (Founder Chairman, JGI), Dr. Dinesh Nilkant (Director – Hubli), Prof. Maya Kulhalli (Principal – Hubli), Mrs. Tanuja B (HOD – BBA)
- **BBA Programme:** 3 Years / 6 Semesters; 10+2 eligibility; 9 Objectives & 7 Outcomes; 5 Value Enhancement Programmes (*Stock Market, Digital Marketing, Event Management, Entrepreneurship/EDI, Advertising & Branding*); 3 verified past recruiters (*Wipro WASE, IBM Global Process Services, Federal Bank*).

### Missing Client Items (Structured Editable Slots Required)
Because zero AICTE compliance documents exist on the current Hubli site, the initial build will populate clean, clearly labeled `[Pending Official Upload]` / editable seed records in Supabase (editable in `/admin`) for:
- Hubli AICTE Permanent ID, EoA/LoA PDFs, KUD Affiliation Order PDF, and 3-year Audited Financial Statements
- Sanctioned BBA Seat Intake, Fee Structure & Refund Policy, Academic Calendar, and KUD Semester I–VI Syllabus
- Updated 2025–26 BBA-only Faculty confirmation + AICTE Faculty IDs & exact joining dates
- Statutory Committee member rosters & orders (Anti-Ragging Committee/Squad, SGRC + KUD Ombudsman, ICC, SC/ST & Equal Opportunity Cell, IQAC)
- Quantitative Infrastructure specs (classroom/lab/PC counts, Wi-Fi Mbps, library volumes/journals, barrier-free specs)
- Target notification emails for Admissions Enquiries and Grievance Redressal

---

## 4. Approaches Considered & Selected

| Approach | Summary | Trade-offs | Decision |
|---|---|---|---|
| **Option 1: Next.js + Static Data + Form APIs** | Multi-page Next.js app with JSON data files and API routes for forms | Great SEO & motion, but no `/admin` UI for client self-editing | Superseded by Option 3 |
| **Option 2: Vite + React Static SPA** | Client-side React deployed to cPanel/static hosting + external form webhook | Easy cPanel hosting, but weaker SEO and no built-in `/admin` or grievance tracking | Rejected |
| **Option 3 (Selected): Next.js (App Router) + Tailwind CSS + Motion + Supabase + `/admin` CMS** | Full Next.js App Router site on Vercel with Supabase (Postgres + Auth + Storage) powering `/admin`, Online Grievance tracking, and a daily `/api/health` cron + resilient local seed fallback | Single unified backend for DB/Auth/PDFs/Images; daily cron keeps Supabase free tier awake; local fallback guarantees 100% public uptime even if DB is unreachable | **Selected** |
| **Alternative Cloud Stack: Turso + Cloudinary** | Zero-pause SQLite DB + Cloudinary media CDN | Never pauses natively, but requires managing multiple separate cloud dashboards | Kept as future migration option if needed |

---

## 5. Visual Design System & Motion Blueprint (JAIN Signature Blue)

### Brand Palette (JAIN College Blue Theme)
- **Deep Institutional Navy (Hero overlays, top utility bar, dark bands, footer):** `#001C54` / `#071A3E`
- **Signature JAIN Royal Blue (Primary brand, headings, active tabs, cards):** `#094183` / `#00559A`
- **Bright Institutional Blue (Hover states, highlights, badges):** `#0558A5` / `#1B6BAA`
- **Soft Ice-Blue Surface (Alternating section bands, subtle cards):** `#EEF4FB` / `#F4F8FD`
- **Crisp White Surface (Primary reading background):** `#FFFFFF`
- **Selective High-Contrast CTA Accent (Reserved strictly for `Apply Now` / `Enquire Now` / key badges):** Warm Amber/Orange `#F59E0B` / `#E8710A` (retaining JAIN Hubli’s recognizable CTA pop while keeping Blue unmistakably dominant)
- **Text Neutrals:** `#0F172A` (primary ink), `#475569` (secondary ink), `#E2E8F0` (borders) — all pairs meeting WCAG 2.2 AA contrast.

### Typography
- **Display / Section Headings:** Editorial Serif (*Playfair Display* or *Instrument Serif*) with optional italic blue/gold emphasis words (Christ/Ashoka prestige).
- **Body, Navigation, Tables & Disclosures:** Clean geometric/humanist Sans-Serif (*Plus Jakarta Sans* + *Inter* for tabular numbers in fee/faculty/intake tables).

### Navigation, Scroll Effects & Animations
- **Top Utility Bar (Deep Navy `#001C54`):** 1-click links to `AICTE Mandatory Disclosure`, `Online Grievance`, `Anti-Ragging Helpline: 1800-180-5522`, `AICTE Feedback`, and compact `Apply Now` pill (Plaksha pattern).
- **Main Sticky Navbar (Zero-Wrap):** Transparent over hero → smooth solid white with subtle shadow on scroll (FLAME pattern). Left: JAIN College Hubli logo; Center: 6 concise links (`About`, `BBA Programme`, `Faculty`, `Placements`, `Campus Life`, `Admissions`); Right: `Menu` trigger opening a **Split-Screen Mega-Menu Overlay** (Christ pattern: quick-access icon tile grid for Compliance/Portals on the left, clean section links on the right).
- **Motion & Scroll Patterns (`motion/react`, respecting `prefers-reduced-motion`):**
  - Full-bleed campus hero with dark blue gradient scrim, staggered serif headline reveal, dual CTAs (`Apply for BBA` + `Download Brochure`), and an **above-the-fold 4-stat navy bar** (`AICTE Approved`, `3-Year KUD BBA`, `5 Value-Added Certs`, `Placement Support`) + subtle peeking card scroll cue.
  - Alternating White → Soft Ice-Blue → Deep Navy section rhythm with smooth viewport-triggered fade/slide reveals.
  - Animated KPI counters on scroll, infinite horizontal **Recruiters Marquee**, interactive **Semester I–VI Curriculum Tabs** with animated active indicator, sticky left **Programme Guide** sidebar on `/bba`, and Bento-style Campus Life gallery with modal lightbox.
  - Floating bottom-right **Accessibility & Screen-Reader Widget** (Ashoka/GIGW pattern: Font Size `A- / A / A+`, High Contrast toggle, Focus highlight, Skip-to-Main-Content) + non-intrusive `Enquire Now` drawer trigger.

---

## 6. Sitemap & Page-by-Page Architecture

### Public Pages (11 Routes)
1. **`/` — Homepage:** Hero + 4-stat bar → AICTE/KUD Trust Strip → Why JAIN Hubli BBA & 5 Value-Added Certificates → Programme & Pedagogy Snapshot → Placements & Recruiter Marquee → Leadership & Faculty Highlights → Campus Life Bento Showcase → 5-Step Admissions Funnel + Enquiry CTA → Announcements & Events → Deep Navy Footer with dedicated **`AICTE & Statutory Info`** column (FLAME/Plaksha pattern).
2. **`/about` — About Institution:** JAIN College Hubli overview, JGI Group legacy, Vision & Mission, Messages from Founder Chairman, Director, Principal & BBA HOD, Organizational Chart, and Vidyanagar Campus profile.
3. **`/bba` — BBA Programme Detail (Christ University Blueprint):** Hero with programme tags + optional HOD intro video → Sticky Left `Programme Guide` + `Quick Facts` (`Degree`, `Duration: 3 Yrs / 6 Sems`, `Affiliated to KUD`, `AICTE Approved`, `Intake`) → About BBA → 9 Objectives & 7 Outcomes → 5 Value Enhancement Programmes → Interactive **Semester I–VI Curriculum Tabs** (with downloadable Syllabus PDF) → Pedagogy & Assessment.
4. **`/admissions` — Admissions & Fees:** 5-Step Visual Admission Timeline (`Enquire → Application → Interview with Parents → Document Verification → Fee Payment`) → Eligibility & Part-I Languages → Required Documents checklist → **Fee Structure & AICTE/UGC Fee Refund Policy** → Academic Calendar → Brochure PDF download → Embedded **Admissions Enquiry Form**.
5. **`/faculty` — BBA Faculty & Staff:** Student-Faculty Ratio & Cadre Ratio summary → Filterable/searchable Faculty Directory cards + tabular AICTE view (Photo, Name, Designation, Qualification, Joining Date, Experience, **AICTE Faculty ID**, downloadable CV PDF).
6. **`/placements` — Placements & Career Guidance:** Placement Cell overview, animated KPI stats, infinite Recruiter logo marquee, Internship support, Connect-to-Careers drive highlights, and Alumni testimonials.
7. **`/campus-life` — Campus, Infrastructure & Gallery:** Quantitative AICTE Infrastructure grid (Digital Classrooms, IT Centre/PCs/Wi-Fi, Library Titles/Volumes/Journals, Seminar Hall, Barrier-Free/Divyangjan facilities, Sports/Medical) → Clubs, *Prudence* BBA Fest, *Cavalcade*, *Infinity*, NSS → Filterable Photo Gallery (using curated archived albums from `scraped-data/images/gallery/`) with lightbox.
8. **`/mandatory-disclosure` — AICTE Mandatory Disclosure (Annexure-18 Hub):** Structured 18-section AICTE APH 2024–27 disclosure page (Institution/Trust details, Principal, Governance/Org Chart, Programme/Intake, Faculty Matrix link, Fee & Refund Policy, Admission Quota/Criteria, Infrastructure/Library/IT specs, Audited Financials, LoA/EoA status) + **Searchable PDF Document Vault** grouped by category/year + prominent **AICTE Student & Faculty Feedback Portal** external link (`https://www.aicte-india.org/feedback/`).
9. **`/committees` — Statutory Committees & Cells:** Tabbed/anchored sections for **Anti-Ragging Committee & Squad** (with National Helpline `1800-180-5522` & `antiragging.in`), **Student Grievance Redressal Committee (SGRC) & Karnatak University Ombudsman**, **Internal Complaints Committee (ICC / POSH)**, **SC/ST & Equal Opportunity Cell**, and **IQAC** — each with member roster table, nodal officer contact, and downloadable constitution/minutes PDFs.
10. **`/grievance` — Online Grievance Redressal Portal:** Functional online grievance submission form (Category: Academic / Ragging / Harassment / Fee / Infrastructure / Other; Student/Faculty/Parent selector; optional anonymity; description & optional attachment) → saves to Supabase and immediately returns a unique **Ticket ID (`JCH-GRV-YYYY-XXXX`)** + **Track Grievance Status** lookup box by Ticket ID.
11. **`/contact` — Contact Us:** Vidyanagar BBA Campus address, Google Maps embed, Landline & Admissions mobile numbers, official emails, visiting hours, and quick enquiry form.

### Staff Admin CMS (`/admin`)
Protected by **Supabase Auth** (email + password; `/admin/login` redirects unauthenticated users; public signups disabled; staff accounts provisioned manually in Supabase Dashboard — *single flat admin role for v1, builder call*). Includes:
- **Overview Dashboard:** Counts of open Grievances, new Admissions Enquiries, Faculty, Documents, and last health-check timestamp.
- **Site, Page Content & AICTE Settings:** Edit institution metadata, AICTE Permanent ID, sanctioned intake, fee table, refund policy, infrastructure numbers, contact info, plus structured page content for `/about` (Leadership messages & Org Chart), `/bba` (Objectives, Outcomes, 5 Value Enhancement Programmes, HOD intro video URL), and `/placements` (Alumni testimonials & Connect-to-Careers highlights).
- **Faculty Manager:** Add/edit/remove BBA faculty, upload headshots & CV PDFs, enter AICTE Faculty IDs.
- **Statutory Committees Manager:** Edit committee descriptions/ombudsman/helplines, add/remove members, and attach unlimited constitution orders & meeting minutes PDFs per committee.
- **Document & PDF Vault:** Upload/replace AICTE EoA/LoA letters, KUD Affiliation, Audited Financials, BBA Brochure, Syllabus, Academic Calendar, and committee PDFs.
- **Gallery, Events & Placements Manager:** Create albums, upload/delete campus photos, post notices/events, manage recruiter logos & placement stats.
- **Grievance & Enquiry Inbox:** Filter and review incoming Online Grievances (including expiring signed-URL access to confidential attachments, update status `Submitted` → `Under Review` → `Resolved`, and add resolution remark visible on public Ticket Tracker) and Admissions Enquiries (mark contacted/export CSV).

---

## 7. Data Model, APIs & Resilience

### Supabase Schema (Postgres + RLS)
Core tables:
- `site_settings` (key-value JSONB sections: `institution`, `hero`, `stats`, `fees`, `infrastructure`, `admissions`, `disclosure_meta`, `about_content` [leadership messages, org chart], `bba_content` [objectives, outcomes, 5 VEPs, HOD video URL], `placements_content` [testimonials, Connect-to-Careers highlights])
- `faculty` (`id`, `name`, `designation`, `qualification`, `experience_years`, `joining_date`, `aicte_id`, `email`, `photo_url`, `cv_pdf_url`, `is_hod`, `sort_order`, `is_active`)
- `committees` (`id`, `slug`, `name`, `description`, `helpline`, `ombudsman_info`, `sort_order`)
- `committee_members` (`id`, `committee_id`, `name`, `role`, `designation`, `phone`, `email`, `sort_order`)
- `documents` (`id`, `title`, `category` [`eoa`, `affiliation`, `disclosure`, `audit`, `policy`, `syllabus`, `brochure`, `calendar`, `committee`], `committee_id` nullable FK → `committees.id` for multiple constitution/minutes PDFs per committee, `academic_year`, `file_url`, `published_at`, `is_active`)
- `bba_semesters` (`id`, `semester_number`, `title`, `subjects` JSONB)
- `recruiters` & `placement_stats`
- `gallery_albums` & `gallery_photos`
- `notices_events` (`id`, `title`, `type`, `date`, `summary`, `link_url`, `is_pinned`)
- `grievances` (`id`, `ticket_id` unique, `category`, `submitter_type`, `name`, `email`, `phone`, `roll_no`, `is_anonymous`, `subject`, `description`, `attachment_path` nullable, `attachment_name` nullable, `status`, `resolution_note`, `created_at`, `updated_at`)
- `enquiries` (`id`, `name`, `email`, `phone`, `city`, `qualification`, `message`, `status`, `created_at`)

**Storage Buckets & Row-Level Security (RLS):**
- **Buckets:** `media` (public read, admin write — photos/headshots), `documents` (public read, admin write — EoA/LoA/brochure/syllabus/committee PDFs), and `grievance-attachments` (**private**, zero public access — uploaded only via server service-role in `POST /api/grievance` and viewed in `/admin` via short-lived signed URLs).
- **RLS:** Public `anon` role has `SELECT` only on active public content tables and `INSERT` only on `enquiries` (public grievance writes + status lookups run through server API routes so `grievances` has zero direct `anon` read/write exposure, and status lookup returns only `ticket_id`, `status`, `updated_at`, and `resolution_note`, never PII). Authenticated `admin` users (single flat role, signups disabled) have full CRUD on all tables and Storage buckets.

### API Routes & Daily Keep-Alive
- `POST /api/grievance` (`multipart/form-data`, optional single attachment PDF/JPG/PNG ≤ 5 MB validated server-side and uploaded to private `grievance-attachments` bucket) & `GET /api/grievance?ticket=JCH-GRV-...` — safe status lookup.
- `POST /api/enquiry` — validated admissions enquiry submission.
- **Email Notifications (*Builder Call*):** Saving to the `/admin` inbox + displaying the Ticket ID on screen is the primary guaranteed flow; optional Resend email alerts activate automatically if `RESEND_API_KEY`, `GRIEVANCE_NOTIFY_EMAIL`, and `ENQUIRY_NOTIFY_EMAIL` are configured in environment variables (graceful no-op when unset).
- `POST /api/revalidate` — authenticated admin endpoint calling `revalidatePath` so `/admin` edits appear live immediately.
- `GET /api/health` — executes a lightweight read query against Supabase (`site_settings` count) and returns `{ ok, db, timestamp }`. Triggered **once daily** via **Vercel Cron (`vercel.json`)** (and optional GitHub Actions backup cron) to keep the Supabase free-tier database continuously active.
- **Fallback Safety:** Every public data fetcher wraps Supabase reads in a `try/catch` that falls back to `src/data/seed.ts` (seeded from `scraped-data/`), guaranteeing the public college website stays 100% online even during a database outage.

---

## 8. Left to the Builder

The following implementation details are intentionally left to the engineering plan and builder:
- Exact Next.js folder layout, Tailwind v4 config, and component decomposition.
- Specific Framer Motion / `motion/react` animation curves, intersection thresholds, and reduced-motion fallbacks.
- Curating the best ~40–60 photos from `scraped-data/images/gallery/` for initial seed albums (avoiding shipping all 323 raw files into git unless uploaded to Supabase Storage).
- Exact Supabase SQL migration scripts, seed script, and form validation schemas (Zod).
- Detailed WCAG 2.2 AA ARIA attributes, keyboard focus traps for modals/mega-menu, and SEO `metadata` / JSON-LD (`CollegeOrUniversity`) markup.
