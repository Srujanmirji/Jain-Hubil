# Product Requirements Document (PRD) — JAIN College, Hubli (BBA Website)

**Document Version:** 1.0  
**Date:** 2026-12-18  
**Target Domain:** `https://hbl.jaincollege.ac.in/`  
**Related Spec:** [2026-12-18-jain-hubli-bba-design.md](file:///Users/srujanmirji/Jain%20College/docs/superpowers/specs/2026-12-18-jain-hubli-bba-design.md)  
**Decision Log:** [DECISIONS.md](file:///Users/srujanmirji/Jain%20College/docs/DECISIONS.md)  
**Task Breakdown:** [TASKS.md](file:///Users/srujanmirji/Jain%20College/docs/TASKS.md)

---

## 1. Executive Summary

Rebuild `hbl.jaincollege.ac.in` from scratch as a **100% BBA-only** institutional website for **JAIN College, Hubli** (Vidyanagar Campus, affiliated to Karnatak University, Dharwad, under JGI Group). The product must simultaneously:
1. Pass **AICTE Approval Process Handbook (APH 2024–27)** website scrutiny with complete, homepage-accessible Mandatory Disclosures, Statutory Committees, and a functional Online Grievance Redressal system.
2. Elevate the brand to match India’s top undergraduate management institutions (Christ, FLAME, Plaksha, Ashoka, NMIMS) using **JAIN College’s signature Blue visual identity**, modern scroll-driven motion, and a high-converting BBA admissions funnel.
3. Empower Hubli college staff to self-manage content, faculty, gallery photos, official PDFs, and grievance/enquiry submissions via a secure **`/admin` CMS** at **₹0/month** baseline hosting cost.

---

## 2. Target Users & Jobs-to-be-Done

| Persona | Primary Goal | Key Friction to Eliminate |
|---|---|---|
| **Prospective BBA Student & Parents** | Evaluate BBA curriculum, 5 value-added certificates, fees, faculty, placements, campus life, and submit an enquiry | Dated site, broken navigation, missing syllabus/fees/placements, intrusive popups |
| **AICTE Inspector / Scrutiny Committee** | Verify Mandatory Disclosure (Annexure 18), EoA/LoA PDFs, sanctioned intake, faculty AICTE IDs, statutory committees, online grievance portal, AICTE feedback link, and accessibility | Missing or buried compliance links, non-functional grievance forms, wrong-campus documents |
| **Hubli College Admin Staff** | Update fees, intake, faculty CVs, EoA/audited PDFs, gallery photos, notices, and resolve student grievances without developer help | Hardcoded PHP/HTML pages requiring developer edits and FTP uploads |

---

## 3. Scope Boundaries

### In Scope
- Dedicated 3-Year (6-Semester) **BBA** website for JAIN College, Hubli (Vidyanagar Campus).
- 11 public routes + `/admin` CMS + 4 API routes (`/api/grievance`, `/api/enquiry`, `/api/revalidate`, `/api/health`).
- Full AICTE APH 2024–27 website compliance structure with editable Hubli-specific slots.
- Local seed data hydrated from `/Users/srujanmirji/Jain College/scraped-data/` (15 pages, 11 PDFs, curated campus/BBA photos).

### Out of Scope
- PUC Commerce (Club Road campus) and B.Com programmes, pages, or photo galleries.
- Online payment gateway or full student ERP/LMS.
- Multi-campus management for Bangalore or other JGI institutions.

---

## 4. Functional Requirements

### FR-01: Navigation, Brand Identity & Accessibility Chrome
- **Top Utility Bar (Deep Navy `#001C54`):** Direct 1-click links to `AICTE Mandatory Disclosure`, `Online Grievance`, `Anti-Ragging Helpline (1800-180-5522)`, `AICTE Feedback`, and `Apply Now`.
- **Sticky Main Navbar:** Transparent over hero transitioning to solid white on scroll; zero-wrap desktop bar with 6 links (`About`, `BBA Programme`, `Faculty`, `Placements`, `Campus Life`, `Admissions`) + split-screen Mega-Menu overlay for quick-access portals and compliance shortcuts.
- **Footer:** Deep Navy (`#001C54`) multi-column footer including a dedicated **`AICTE & Statutory Info`** column listing Mandatory Disclosure, EoA/LoA, Anti-Ragging, SGRC/Ombudsman, ICC, SC/ST Cell, IQAC, Fee Refund Policy, and Academic Calendar.
- **GIGW / WCAG Accessibility Toolbar:** Floating widget offering Font Size (`A- / A / A+`), High Contrast mode, Keyboard Focus highlight, and Skip-to-Main-Content.

### FR-02: Homepage (`/`)
- Full-bleed campus/BBA hero with dark-blue gradient scrim, serif headline reveal, dual CTAs (`Apply for BBA` + `Download Brochure`), above-the-fold 4-stat bar, and peeking scroll-cue strip.
- Alternating White → Soft Ice-Blue (`#EEF4FB`) → Deep Navy bands featuring: AICTE/KUD trust strip, BBA highlights & 5 Value Enhancement Programmes, Pedagogy snapshot, Placements & infinite Recruiter marquee, Leadership & Faculty preview, Bento Campus Life gallery, 5-Step Admissions funnel, and Pinned Notices/Events.

### FR-03: About Institution (`/about`)
- Institution overview, JGI Group legacy, Vision & Mission, editable Leadership messages (Founder Chairman, Director, Principal, BBA HOD), Organizational Chart, and Vidyanagar Campus profile.

### FR-04: BBA Programme Detail (`/bba`)
- Hero with programme badges + optional HOD intro video.
- Sticky left `Programme Guide` jump-nav + `Quick Facts` card (`Duration`, `Affiliation: KUD`, `AICTE Approved`, `Sanctioned Intake`, `Campus`).
- 9 Objectives, 7 Program Outcomes, 5 Value Enhancement Certificates, interactive **Semester I–VI Curriculum Tabs** (with Syllabus PDF download), and Pedagogy & Assessment methods.

### FR-05: Admissions & Fees (`/admissions`)
- 5-step visual admission timeline (`Enquire → Apply → Parent Interview → Document Verification → Fee Payment`).
- Eligibility criteria, Part-I languages, required documents list, **Official Fee Structure**, **AICTE/UGC Fee Refund Policy**, **Academic Calendar**, Brochure download, and embedded **Admissions Enquiry Form**.

### FR-06: Faculty Directory (`/faculty`)
- Student-Faculty Ratio (SFR) & Cadre Ratio summary bar.
- Toggleable Card view + AICTE Compliance Table view displaying Photo, Name, Designation, Qualification, Joining Date, Total Experience, **AICTE Faculty ID**, and downloadable CV PDF.

### FR-07: Placements & Career Guidance (`/placements`)
- Placement Cell overview, animated KPI counters, infinite Recruiter logo marquee, internship/Connect-to-Careers highlights, and editable Alumni testimonials.

### FR-08: Campus Life, Infrastructure & Gallery (`/campus-life`)
- AICTE quantitative infrastructure cards (Classrooms, Tutorial Rooms, Seminar Hall, IT Centre PCs & Wi-Fi Mbps, Library Titles/Volumes/Journals, Barrier-Free/Divyangjan facilities, Sports/Medical).
- Student clubs, *Prudence* BBA Fest, *Cavalcade*, *Infinity*, NSS, and filterable Photo Gallery with modal lightbox.

### FR-09: AICTE Mandatory Disclosure Hub (`/mandatory-disclosure`)
- Complete 18-section **AICTE APH 2024–27 Annexure-18** structured view covering governance, intake, faculty link, fees/refund, admissions, infrastructure, audited financials, and approvals.
- Searchable, category-filtered **PDF Document Vault** (EoA/LoA, KUD Affiliation, Audited Accounts, Policies, Syllabus, Brochure, Academic Calendar).
- Prominent external link to the **AICTE Student & Faculty Feedback Portal** (`https://www.aicte-india.org/feedback/`).

### FR-10: Statutory Committees & Cells (`/committees`)
- Dedicated sections for **Anti-Ragging Committee & Squad** (with `1800-180-5522` & `antiragging.in`), **SGRC & Karnatak University Ombudsman**, **Internal Complaints Committee (ICC / POSH)**, **SC/ST & Equal Opportunity Cell**, and **IQAC**.
- Each committee displays its purpose, nodal contact, member roster table, and unlimited downloadable PDFs (constitution orders + meeting minutes).

### FR-11: Online Grievance Redressal Portal (`/grievance`) & Contact (`/contact`)
- `/grievance`: Functional submission form (Category, Submitter Type, Optional Anonymity, Description, Optional single attachment PDF/JPG/PNG ≤ 5 MB stored in private bucket) returning a unique Ticket ID (`JCH-GRV-YYYY-XXXX`), plus a public **Track Grievance Status** lookup returning only non-PII status and resolution remark.
- `/contact`: Vidyanagar BBA campus address, map embed, landline & admissions mobile numbers, official emails, and quick enquiry form.

### FR-12: Staff Admin CMS (`/admin`)
- Protected by Supabase Auth (`/admin/login`, public signups disabled, single flat admin role).
- Modules: Dashboard Overview, Site/Page/AICTE Settings editor, Faculty CRUD + Photo/CV upload, Committees CRUD + multiple PDF uploads, PDF Document Vault, Gallery/Events/Placements manager, and Grievance & Enquiry Inbox (with expiring signed URLs for private grievance attachments, status updates, and CSV export).
- Automatic on-demand cache revalidation (`/api/revalidate`) on every admin save.

---

## 5. Non-Functional Requirements

- **Performance:** Lighthouse Performance ≥ 90 on desktop, ≥ 80 on mobile; optimized `next/image`, lazy-loaded gallery media, zero blocking popups on load.
- **Accessibility:** WCAG 2.2 Level AA contrast, full keyboard navigation, focus traps on modals/mega-menu, semantic landmarks, `prefers-reduced-motion` support, and GIGW accessibility toolbar.
- **Security & Privacy:** Supabase RLS enforced on all tables; `grievances` table and `grievance-attachments` bucket have zero public read access; server-side Zod validation on all form endpoints; signed URLs for private attachments.
- **Resilience & Uptime:** Daily `/api/health` cron keeps Supabase active; every public page falls back cleanly to `src/data/seed.ts` if Supabase is temporarily unreachable.
- **SEO & Clean Routing:** Proper per-page metadata, `CollegeOrUniversity` JSON-LD, `sitemap.xml`, `robots.txt`, and proper HTTP 404 page (eliminating legacy soft-404s).

---

## 6. Content Readiness Matrix

- **Ready Locally (`scraped-data/`):** BBA overview, objectives/outcomes, 5 VEPs, leadership names, Vidyanagar contact details, 10 starter faculty CVs (2020–21), 2023 brochure, 3 past recruiters, 44 BBA/degree photo albums (323 photos), 39 facility images, brand logo/favicon.
- **Pending from Hubli Client (Editable in `/admin`):** Hubli AICTE Permanent ID, EoA/LoA PDFs, KUD Affiliation Order, 3-year Audited Accounts, Sanctioned Intake, Fee Structure & Refund Policy, KUD Semester I–VI Syllabus, updated 2025–26 BBA faculty list + AICTE IDs, Statutory Committee rosters/orders, quantitative infra specs, updated placement stats/logos, Suvidha Plaza exterior photo.

---

## 7. Launch Acceptance Criteria

1. All 11 public routes and `/admin` render cleanly on mobile (375px), tablet (768px), and desktop (1440px) with zero console errors and zero navbar wrapping.
2. Every AICTE APH 2024–27 mandatory link (`Mandatory Disclosure`, `Online Grievance`, `Anti-Ragging`, `SGRC/Ombudsman`, `ICC`, `SC/ST Cell`, `IQAC`, `AICTE Feedback`, `Fee Refund Policy`) is accessible in ≤ 2 clicks from the homepage.
3. Submitting a test grievance creates a record in Supabase, uploads an optional attachment privately, returns a Ticket ID, is trackable publicly without leaking PII, and is resolvable inside `/admin`.
4. Editing any content or uploading a PDF/image in `/admin` reflects immediately on the live public site.
5. Disconnecting Supabase credentials gracefully renders all public pages using local seed fallback with zero 500 errors.
6. Daily `/api/health` cron endpoint returns HTTP 200 `{ ok: true, db: "connected" }`.
