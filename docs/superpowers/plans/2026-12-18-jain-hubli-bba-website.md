# JAIN College, Hubli (BBA Website & AICTE Compliance Platform) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a 100% BBA-only, AICTE APH 2024–27 compliant institutional website and `/admin` CMS for JAIN College, Hubli (`hbl.jaincollege.ac.in`) using JAIN College’s signature Blue theme and modern higher-ed motion patterns.

**Architecture:** Next.js App Router (TypeScript) + Tailwind CSS + `motion/react` deployed on Vercel, backed by Supabase (Postgres + Auth + Storage) with resilient server-side fallback to local seed data (`src/data/seed.ts` hydrated from `scraped-data/`). Confidential grievance attachments use a private Storage bucket accessed via expiring signed URLs in `/admin`, and a daily Vercel Cron (`GET /api/health`) keeps the Supabase free tier active.

**Tech Stack:** Next.js 15+ (App Router), React 19, TypeScript 5, Tailwind CSS v4, `motion/react`, `lucide-react`, `zod`, `@supabase/supabase-js`, `@supabase/ssr`, `vitest`, `@testing-library/react`.

**Spec:** `docs/superpowers/specs/2026-12-18-jain-hubli-bba-design.md` (and `docs/PRD.md`, `docs/DECISIONS.md`)

## Global Constraints
- **100% BBA Only:** Zero PUC Commerce (Club Road) or B.Com pages, menus, faculty filters, or gallery albums.
- **Hubli-Only Compliance:** Never include Bangalore (`www.jaincollege.ac.in`) AICTE EoA, AISHE, or committee PDFs; use clearly labeled `[Pending Official Upload]` editable slots until Hubli provides official files.
- **JAIN Blue Palette:** Deep Navy `#001C54` / `#071A3E`, Royal Blue `#094183` / `#00559A`, Bright Blue `#0558A5` / `#1B6BAA`, Soft Ice-Blue `#EEF4FB` / `#F4F8FD`, Crisp White `#FFFFFF`, selective CTA Amber/Orange `#F59E0B` / `#E8710A`, WCAG 2.2 AA contrast.
- **Typography:** Display serif `Playfair Display` + body sans `Plus Jakarta Sans` + tabular sans `Inter`.
- **Zero Blocking Load Modals / Zero Navbar Wrap / Zero Soft-404s:** No full-screen popup on load, 6 concise desktop nav items, real `not-found.tsx`.
- **Respect `prefers-reduced-motion`:** All `motion/react` animations must honor reduced motion preferences.
- **Keep Existing Directories Intact:** Preserve `scraped-data/` and `docs/` at workspace root.

## Review Focus
1. **Supabase unreachable or unconfigured:** Public data fetchers must return `SEED_DATA` cleanly without throwing (pinned in Task 2).
2. **Disallowed or oversized grievance attachment (non-PDF/JPG/PNG or >5 MB):** `POST /api/grievance` must return HTTP 400 and never upload or insert (pinned in Task 6).
3. **Public grievance status lookup PII leak:** `GET /api/grievance?ticket=...` must return only `ticket_id`, `status`, `updated_at`, `resolution_note` — never `name`, `email`, `phone`, `roll_no`, `description`, or `attachment_path` (pinned in Task 6).
4. **Unauthenticated access to `/admin` or `/api/revalidate`:** Middleware must redirect unauthenticated `/admin/*` requests to `/admin/login`, and `/api/revalidate` must return HTTP 401 (pinned in Task 7).
5. **Missing `RESEND_API_KEY` on form submission:** Optional email alert helper must no-op cleanly so `POST /api/grievance` and `POST /api/enquiry` still return HTTP 201 (pinned in Task 6).

---

## File Map (High-Level Decomposition)

- `src/app/layout.tsx`, `src/app/globals.css`, `src/app/not-found.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts` — Root layout, JAIN Blue tokens, fonts, SEO, 404
- `supabase/migrations/001_initial_schema.sql`, `scripts/seed-supabase.ts` — Postgres schema, RLS, buckets, seed script
- `src/types/database.ts`, `src/data/seed.ts`, `src/lib/supabase/{client,server,admin}.ts`, `src/lib/data.ts`, `src/lib/email.ts`, `src/lib/validation.ts` — Types, seed fallback, Supabase clients, data fetchers, Zod schemas
- `src/components/layout/{TopUtilityBar,MainNavbar,MegaMenuOverlay,Footer,AccessibilityToolbar,EnquiryDrawer}.tsx` — Shared chrome & GIGW accessibility
- `src/components/motion/{Reveal,StaggerGrid,AnimatedCounter,InfiniteMarquee}.tsx` — Reusable motion primitives
- `src/app/{page,about/page,bba/page,admissions/page,faculty/page,placements/page,campus-life/page,mandatory-disclosure/page,committees/page,grievance/page,contact/page}.tsx` — 11 public routes
- `src/app/api/{grievance/route,enquiry/route,revalidate/route,health/route}.ts` — API endpoints
- `src/middleware.ts`, `src/app/admin/{login/page,layout,page,settings/page,faculty/page,committees/page,documents/page,media/page,inbox/page}.tsx` — Protected staff CMS
- `vercel.json`, `.github/workflows/health-check.yml` — Daily health-check cron

---

### Task 1: Project Scaffolding, JAIN Blue Design Tokens, Curated Media Assets & Test Harness

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `vitest.config.ts`, `src/test/setup.ts`, `.env.example`, `src/app/globals.css`, `src/app/layout.tsx`
- Copy curated assets from `scraped-data/images/` → `public/images/{brand,facilities,gallery}/` and `scraped-data/pdfs/` → `public/documents/`
- Test: `tests/unit/tokens.test.ts`

**Interfaces:**
- Consumes: Archived assets in `scraped-data/`
- Produces: Next.js App Router workspace, Vitest runner (`npm test`), JAIN Blue CSS custom properties (`--jain-navy`, `--jain-blue`, `--jain-blue-bright`, `--jain-ice`, `--jain-cta`), curated local assets under `public/images/` and `public/documents/`.

- [ ] **Step 1: Scaffold Next.js App Router project with TypeScript, Tailwind CSS v4, and install dependencies**
  Initialize Next.js in `/Users/srujanmirji/Jain College` without overwriting `docs/` or `scraped-data/`. Install runtime deps (`motion`, `lucide-react`, `zod`, `@supabase/supabase-js`, `@supabase/ssr`) and dev deps (`vitest`, `@vitejs/plugin-react`, `@testing-library/react`, `@testing-library/jest-dom`, `jsdom`). Configure `next.config.ts` with `images.remotePatterns` allowing `*.supabase.co`.

- [ ] **Step 2: Curate local assets from `scraped-data/` into `public/`**
  Copy `Jain-college-logo.png`, `favicon.png`, top facility photos, ~45 best BBA/degree gallery photos across 8 key albums (*BBA Orientation, Prarambh Freshers, Neev, Placement Drive Connect-to-Careers 2023, Cavalcade, Infinity 9, Entrepreneurial Talks, NSS*), and the 11 PDFs from `scraped-data/pdfs/` into `public/documents/`. Create `.env.example` listing `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `SUPABASE_SERVICE_ROLE_KEY`, `CRON_SECRET`, `RESEND_API_KEY`, `GRIEVANCE_NOTIFY_EMAIL`, `ENQUIRY_NOTIFY_EMAIL`.

- [ ] **Step 3: Write failing test verifying JAIN Blue CSS tokens and curated assets**
  In `tests/unit/tokens.test.ts`:
  ```ts
  import { describe, it, expect } from 'vitest';
  import fs from 'node:fs';
  import path from 'node:path';

  describe('JAIN Blue design tokens & brand assets', () => {
    it('defines all required JAIN Blue CSS variables in globals.css', () => {
      const css = fs.readFileSync(path.join(process.cwd(), 'src/app/globals.css'), 'utf8');
      expect(css).toContain('#001C54');
      expect(css).toContain('#094183');
      expect(css).toContain('#00559A');
      expect(css).toContain('#EEF4FB');
      expect(css).toContain('#F59E0B');
    });

    it('includes official Hubli logo in public/images/brand', () => {
      expect(fs.existsSync(path.join(process.cwd(), 'public/images/brand/Jain-college-logo.png'))).toBe(true);
    });
  });
  ```

- [ ] **Step 4: Run test to verify it fails**
  Run: `npx vitest run tests/unit/tokens.test.ts`
  Expected: FAIL (`globals.css` missing tokens)

- [ ] **Step 5: Implement `src/app/globals.css` and `src/app/layout.tsx`**
  Define JAIN Blue Tailwind v4 `@theme` tokens (`--color-jain-navy: #001C54`, `--color-jain-royal: #094183`, `--color-jain-blue: #00559A`, `--color-jain-bright: #0558A5`, `--color-jain-ice: #EEF4FB`, `--color-jain-cta: #F59E0B`), load `Playfair Display`, `Plus Jakarta Sans`, and `Inter` via `next/font/google`, and add high-contrast / font-scale CSS root classes for the GIGW toolbar.

- [ ] **Step 6: Run test and verify pass**
  Run: `npx vitest run tests/unit/tokens.test.ts`
  Expected: PASS

- [ ] **Step 7: Initialize git (if needed) and commit**
  ```bash
  git init && git add -A && git commit -m "chore: scaffold Next.js app with JAIN Blue tokens and curated assets"
  ```

---

### Task 2: Supabase Schema, RLS, Storage Buckets, Seed Data & Resilient Data Layer

**Files:**
- Create: `supabase/migrations/001_initial_schema.sql`, `src/types/database.ts`, `src/data/seed.ts`, `src/lib/supabase/client.ts`, `src/lib/supabase/server.ts`, `src/lib/supabase/admin.ts`, `src/lib/data.ts`, `scripts/seed-supabase.ts`
- Test: `tests/unit/data-fallback.test.ts`

**Interfaces:**
- Consumes: `public/images/` and `public/documents/` paths from Task 1; `scraped-data/content/` verified Hubli copy
- Produces:
  - Types in `src/types/database.ts`: `SiteSettingsMap`, `FacultyMember`, `CommitteeWithMembers`, `DocumentRecord`, `BbaSemester`, `Recruiter`, `PlacementStat`, `GalleryAlbumWithPhotos`, `NoticeEvent`, `GrievanceRecord`, `EnquiryRecord`
  - Helpers in `src/lib/data.ts`: `getSiteSettings(): Promise<SiteSettingsMap>`, `getFaculty(): Promise<FacultyMember[]>`, `getCommittees(): Promise<CommitteeWithMembers[]>`, `getDocuments(category?: string): Promise<DocumentRecord[]>`, `getBbaSemesters(): Promise<BbaSemester[]>`, `getPlacements(): Promise<{ stats: PlacementStat[]; recruiters: Recruiter[] }>`, `getGalleryAlbums(): Promise<GalleryAlbumWithPhotos[]>`, `getNoticesEvents(): Promise<NoticeEvent[]>`
  - Supabase helpers: `createBrowserSupabaseClient()`, `createServerSupabaseClient()`, `createAdminSupabaseClient()`

- [ ] **Step 1: Write `supabase/migrations/001_initial_schema.sql`**
  Define all 13 tables from Design Doc Section 7 (`site_settings`, `faculty`, `committees`, `committee_members`, `documents` with nullable `committee_id` FK, `bba_semesters`, `recruiters`, `placement_stats`, `gallery_albums`, `gallery_photos`, `notices_events`, `grievances` with `attachment_path`/`attachment_name`, `enquiries`). Enable RLS on every table: `anon` `SELECT` only on active public tables; zero `anon` policies on `grievances`; `authenticated` full CRUD. Create buckets `media` (public), `documents` (public), and `grievance-attachments` (private).

- [ ] **Step 2: Write `src/types/database.ts` and `src/data/seed.ts`**
  Populate `SEED_DATA` with real Hubli BBA data from `scraped-data/` (Vidyanagar Suvidha Plaza address, phone numbers, leadership messages, 10 faculty members with local CV PDF links, 9 BBA objectives, 7 outcomes, 5 VEPs, 3 past recruiters, 8 curated gallery albums, 5 statutory committee skeletons, 18 Annexure-18 disclosure sections with `[Pending Official Upload]` flags where Hubli client docs are pending).

- [ ] **Step 3: Write failing test for Supabase-unconfigured and Supabase-error fallback (Review Focus #1)**
  In `tests/unit/data-fallback.test.ts`:
  ```ts
  import { describe, it, expect, vi, beforeEach } from 'vitest';
  import { getSiteSettings, getFaculty, getCommittees, getDocuments } from '@/lib/data';
  import { SEED_DATA } from '@/data/seed';

  describe('resilient data layer fallback', () => {
    beforeEach(() => {
      vi.unstubAllEnvs();
      vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', '');
      vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', '');
    });

    it('falls back to SEED_DATA when Supabase env vars are missing', async () => {
      const [settings, faculty, committees, docs] = await Promise.all([
        getSiteSettings(),
        getFaculty(),
        getCommittees(),
        getDocuments(),
      ]);
      expect(settings.institution.name).toBe(SEED_DATA.siteSettings.institution.name);
      expect(faculty.length).toBe(SEED_DATA.faculty.length);
      expect(committees.length).toBeGreaterThanOrEqual(5);
      expect(docs.length).toBeGreaterThan(0);
    });
  });
  ```

- [ ] **Step 4: Run test to verify it fails**
  Run: `npx vitest run tests/unit/data-fallback.test.ts`
  Expected: FAIL (`@/lib/data` not found)

- [ ] **Step 5: Implement Supabase clients (`src/lib/supabase/*.ts`), `src/lib/data.ts`, and `scripts/seed-supabase.ts`**
  Every function in `src/lib/data.ts` checks for Supabase config, wraps queries in `try/catch`, and falls back to `SEED_DATA` if Supabase throws or returns empty core settings.

- [ ] **Step 6: Run test to verify it passes**
  Run: `npx vitest run tests/unit/data-fallback.test.ts`
  Expected: PASS

- [ ] **Step 7: Commit**
  ```bash
  git add supabase src/types src/data src/lib scripts tests/unit/data-fallback.test.ts
  git commit -m "feat: add Supabase schema, RLS, Hubli BBA seed data, and resilient data layer"
  ```

---

### Task 3: Shared Layout Chrome, Motion Primitives & GIGW Accessibility Toolbar

**Files:**
- Create: `src/components/motion/Reveal.tsx`, `src/components/motion/StaggerGrid.tsx`, `src/components/motion/AnimatedCounter.tsx`, `src/components/motion/InfiniteMarquee.tsx`
- Create: `src/components/layout/TopUtilityBar.tsx`, `src/components/layout/MainNavbar.tsx`, `src/components/layout/MegaMenuOverlay.tsx`, `src/components/layout/Footer.tsx`, `src/components/layout/AccessibilityToolbar.tsx`, `src/components/layout/EnquiryDrawer.tsx`, `src/components/layout/SiteShell.tsx`
- Modify: `src/app/layout.tsx`
- Test: `tests/unit/chrome.test.tsx`

**Interfaces:**
- Consumes: `SiteSettingsMap` from Task 2
- Produces: Motion primitives (`Reveal`, `StaggerGrid`, `AnimatedCounter`, `InfiniteMarquee`) and `SiteShell` wrapping all public routes with TopUtilityBar, Sticky MainNavbar (6 links + MegaMenuOverlay), Footer (with `AICTE & Statutory Info` column), `AccessibilityToolbar`, and `EnquiryDrawer`.

- [ ] **Step 1: Write failing test for AICTE top-bar links, 6-item navbar, footer compliance column, and accessibility controls**
  In `tests/unit/chrome.test.tsx`: assert `TopUtilityBar` renders links to `/mandatory-disclosure`, `/grievance`, `1800-180-5522`, and `https://www.aicte-india.org/feedback/`; assert `MainNavbar` has exactly 6 top-level links (`About`, `BBA Programme`, `Faculty`, `Placements`, `Campus Life`, `Admissions`) and opens `MegaMenuOverlay` on `Menu` click; assert `Footer` contains `AICTE & Statutory Info` links; assert `AccessibilityToolbar` toggles high-contrast and font-size classes on `document.documentElement`.

- [ ] **Step 2: Run test to verify it fails**
  Run: `npx vitest run tests/unit/chrome.test.tsx`
  Expected: FAIL (components missing)

- [ ] **Step 3: Implement motion primitives and layout chrome components**
  Use `useReducedMotion()` from `motion/react` in all motion components. Implement scroll listener in `MainNavbar` for transparent-to-solid white transition over hero pages. Ensure `MegaMenuOverlay` and `EnquiryDrawer` close on `Escape` and trap keyboard focus. Wire `SiteShell` in public layout (excluding `/admin`).

- [ ] **Step 4: Run test to verify it passes**
  Run: `npx vitest run tests/unit/chrome.test.tsx`
  Expected: PASS

- [ ] **Step 5: Commit**
  ```bash
  git add src/components src/app/layout.tsx tests/unit/chrome.test.tsx
  git commit -m "feat: add JAIN Blue navigation chrome, motion primitives, and GIGW accessibility toolbar"
  ```

---

### Task 4: Homepage (`/`) & About Institution (`/about`)

**Files:**
- Create: `src/app/(public)/layout.tsx`, `src/app/(public)/page.tsx`, `src/components/home/{HeroSection,TrustStrip,BbaHighlights,PlacementsPreview,FacultyPreview,CampusBento,AdmissionsFunnel,NoticesSection}.tsx`, `src/app/(public)/about/page.tsx`
- Test: `tests/unit/home-about.test.tsx`

**Interfaces:**
- Consumes: `SiteShell` & motion primitives (Task 3), `getSiteSettings`, `getFaculty`, `getPlacements`, `getGalleryAlbums`, `getNoticesEvents` (Task 2)
- Produces: Flagship JAIN Blue BBA Homepage (`/`) and About page (`/about`).

- [ ] **Step 1: Write failing test for Homepage and About page**
  In `tests/unit/home-about.test.tsx`: render `HomePage` and `AboutPage` with `SEED_DATA` (mocking data layer) and assert presence of hero headline, 4-stat bar, 5 Value Enhancement Programmes, recruiter marquee items (*Wipro WASE, IBM Global Process Services, Federal Bank*), 5-step Admissions timeline, Vidyanagar campus address, and Leadership names (Dr. Chenraj Roychand, Dr. Dinesh Nilkant, Prof. Maya Kulhalli, Mrs. Tanuja B), plus zero mentions of PUC or B.Com.

- [ ] **Step 2: Run test to verify it fails**
  Run: `npx vitest run tests/unit/home-about.test.tsx`
  Expected: FAIL

- [ ] **Step 3: Implement `src/app/(public)/layout.tsx`, Homepage sections, and `/about`**
  Follow alternating White → Soft Ice-Blue (`#EEF4FB`) → Deep Navy (`#001C54`) editorial band rhythm, serif display headings, peeking hero scroll cue, and zero blocking modals on load.

- [ ] **Step 4: Run test to verify it passes**
  Run: `npx vitest run tests/unit/home-about.test.tsx`
  Expected: PASS

- [ ] **Step 5: Commit**
  ```bash
  git add "src/app/(public)" src/components/home tests/unit/home-about.test.tsx
  git commit -m "feat: build JAIN Blue BBA homepage and about page"
  ```

---

### Task 5: Academic, Admissions, Faculty, Placements, Campus Life & Contact Pages

**Files:**
- Create: `src/app/(public)/bba/page.tsx`, `src/components/bba/SemesterCurriculumTabs.tsx`
- Create: `src/app/(public)/admissions/page.tsx`, `src/components/forms/EnquiryForm.tsx`
- Create: `src/app/(public)/faculty/page.tsx`, `src/components/faculty/FacultyDirectory.tsx`
- Create: `src/app/(public)/placements/page.tsx`
- Create: `src/app/(public)/campus-life/page.tsx`, `src/components/campus/GalleryLightbox.tsx`
- Create: `src/app/(public)/contact/page.tsx`
- Test: `tests/unit/academic-pages.test.tsx`

**Interfaces:**
- Consumes: Data fetchers (Task 2), motion primitives (Task 3), `POST /api/enquiry` contract (implemented in Task 6)
- Produces: Interactive `/bba` (sticky `Programme Guide` + Semester I–VI tabs), `/admissions` (5-step timeline + Fee/Refund Policy + EnquiryForm), `/faculty` (Card/AICTE Table toggle with AICTE Faculty IDs), `/placements`, `/campus-life` (AICTE infra metrics + filterable gallery lightbox), `/contact`.

- [ ] **Step 1: Write failing test for interactive BBA Semester tabs and Faculty Card/AICTE Table toggle**
  In `tests/unit/academic-pages.test.tsx`: assert `SemesterCurriculumTabs` switches active semester content when clicking Semester 1 through Semester 6; assert `FacultyDirectory` toggles between Card view and AICTE Table view displaying `AICTE Faculty ID`, `Qualification`, and `Designation` columns; assert `GalleryLightbox` filters albums and opens/closes modal on photo click and `Escape`.

- [ ] **Step 2: Run test to verify it fails**
  Run: `npx vitest run tests/unit/academic-pages.test.tsx`
  Expected: FAIL

- [ ] **Step 3: Implement the 6 pages and their interactive client components**
  Build Christ-inspired `/bba` layout (sticky sidebar + Quick Facts + 9 Objectives/7 Outcomes + 5 VEPs + interactive Semester I–VI tabs), `/admissions` (5-step visual timeline + eligibility + Fee Structure & Refund Policy + EnquiryForm), `/faculty` (SFR summary + searchable Card/Table toggle), `/placements`, `/campus-life` (AICTE quantitative infra grid + clubs/fests + GalleryLightbox), and `/contact` (Vidyanagar address, map embed, phones, EnquiryForm).

- [ ] **Step 4: Run test to verify it passes**
  Run: `npx vitest run tests/unit/academic-pages.test.tsx`
  Expected: PASS

- [ ] **Step 5: Commit**
  ```bash
  git add "src/app/(public)" src/components/{bba,forms,faculty,campus} tests/unit/academic-pages.test.tsx
  git commit -m "feat: add BBA, admissions, faculty, placements, campus-life, and contact pages"
  ```

---

### Task 6: AICTE Compliance Hub, Statutory Committees, Online Grievance Portal & Form APIs

**Files:**
- Create: `src/lib/validation.ts`, `src/lib/email.ts`
- Create: `src/app/api/grievance/route.ts`, `src/app/api/enquiry/route.ts`
- Create: `src/app/(public)/mandatory-disclosure/page.tsx`, `src/components/compliance/DocumentVault.tsx`
- Create: `src/app/(public)/committees/page.tsx`, `src/components/compliance/CommitteesView.tsx`
- Create: `src/app/(public)/grievance/page.tsx`, `src/components/forms/GrievancePortal.tsx`
- Test: `tests/unit/grievance-api.test.ts`

**Interfaces:**
- Consumes: `createAdminSupabaseClient`, `getSiteSettings`, `getCommittees`, `getDocuments` (Task 2)
- Produces:
  - `POST /api/grievance` (`multipart/form-data`, optional attachment PDF/JPG/PNG ≤ 5 MB → private `grievance-attachments` bucket → returns HTTP 201 `{ ticket_id: "JCH-GRV-YYYY-XXXX", status: "submitted" }`)
  - `GET /api/grievance?ticket=JCH-GRV-...` (returns HTTP 200 `{ ticket_id, status, updated_at, resolution_note }` only — zero PII)
  - `POST /api/enquiry` (returns HTTP 201 `{ ok: true }`)
  - `sendOptionalAlert(payload)` in `src/lib/email.ts` (graceful no-op when `RESEND_API_KEY` is unset)
  - Public routes `/mandatory-disclosure`, `/committees`, `/grievance`

- [ ] **Step 1: Write failing tests covering Review Focus #2, #3, and #5**
  In `tests/unit/grievance-api.test.ts`:
  1. `POST /api/grievance` rejects `.exe` file or file > 5 MB with HTTP 400 and never calls Supabase storage upload or DB insert.
  2. `POST /api/grievance` with valid form + missing `RESEND_API_KEY` still succeeds with HTTP 201 and returns a `JCH-GRV-` ticket ID.
  3. `GET /api/grievance?ticket=JCH-GRV-2026-1234` returns only `{ ticket_id, status, updated_at, resolution_note }` and explicitly asserts `name`, `email`, `phone`, `roll_no`, `description`, and `attachment_path` are `undefined`.
  4. `POST /api/enquiry` with missing `RESEND_API_KEY` returns HTTP 201.

- [ ] **Step 2: Run test to verify it fails**
  Run: `npx vitest run tests/unit/grievance-api.test.ts`
  Expected: FAIL

- [ ] **Step 3: Implement Zod validators, `src/lib/email.ts`, API routes, and `/mandatory-disclosure`, `/committees`, `/grievance`**
  - `/mandatory-disclosure`: 18-section AICTE APH 2024–27 Annexure-18 accordion + searchable `DocumentVault` + prominent `AICTE Feedback Portal` external CTA (`https://www.aicte-india.org/feedback/`).
  - `/committees`: Tabbed Anti-Ragging (`1800-180-5522`, `antiragging.in`), SGRC + KUD Ombudsman, ICC (POSH), SC/ST & Equal Opportunity Cell, IQAC — each rendering member tables and all linked PDFs (`documents.committee_id`).
  - `/grievance`: Submission form (with anonymous toggle and optional attachment ≤ 5 MB) + Ticket Status Tracker.

- [ ] **Step 4: Run test to verify it passes**
  Run: `npx vitest run tests/unit/grievance-api.test.ts`
  Expected: PASS

- [ ] **Step 5: Commit**
  ```bash
  git add src/lib/{validation,email}.ts src/app/api/{grievance,enquiry} "src/app/(public)"/{mandatory-disclosure,committees,grievance} src/components/compliance src/components/forms/GrievancePortal.tsx tests/unit/grievance-api.test.ts
  git commit -m "feat: add AICTE mandatory disclosure hub, committees, and online grievance portal"
  ```

---

### Task 7: Staff `/admin` CMS Dashboard, Auth Middleware & On-Demand Revalidation

**Files:**
- Create: `src/middleware.ts`, `src/app/api/revalidate/route.ts`
- Create: `src/app/admin/login/page.tsx`, `src/app/admin/layout.tsx`, `src/app/admin/page.tsx`, `src/app/admin/settings/page.tsx`, `src/app/admin/faculty/page.tsx`, `src/app/admin/committees/page.tsx`, `src/app/admin/documents/page.tsx`, `src/app/admin/media/page.tsx`, `src/app/admin/inbox/page.tsx`
- Create: `src/app/api/admin/grievance-attachment/route.ts` (authenticated signed-URL generator for private `grievance-attachments` bucket)
- Test: `tests/unit/admin-auth.test.ts`

**Interfaces:**
- Consumes: Supabase clients (Task 2), Zod schemas (Task 6)
- Produces: Protected `/admin/*` CMS covering all editable tables/buckets, `POST /api/revalidate` (authenticated), `GET /api/admin/grievance-attachment?path=...` (authenticated 60s signed URL).

- [ ] **Step 1: Write failing test for unauthenticated `/admin` redirect and `/api/revalidate` HTTP 401 (Review Focus #4)**
  In `tests/unit/admin-auth.test.ts`:
  1. Calling `middleware` on `/admin/settings` without a valid Supabase session redirects to `/admin/login`.
  2. Calling `POST /api/revalidate` without a valid Supabase session returns HTTP 401.
  3. Calling `GET /api/admin/grievance-attachment?path=test.pdf` without a valid session returns HTTP 401.

- [ ] **Step 2: Run test to verify it fails**
  Run: `npx vitest run tests/unit/admin-auth.test.ts`
  Expected: FAIL

- [ ] **Step 3: Implement `src/middleware.ts`, `/api/revalidate`, `/api/admin/grievance-attachment`, and `/admin/*` pages**
  Build clean JAIN Blue admin sidebar & CRUD views:
  - `/admin`: Dashboard counts (open grievances, new enquiries, faculty, documents, last health check).
  - `/admin/settings`: Tabbed editors for `institution`, `hero`, `stats`, `fees`, `infrastructure`, `admissions`, `disclosure_meta`, `about_content`, `bba_content`, `placements_content`.
  - `/admin/faculty`: Add/edit/delete BBA faculty + upload headshot (`media`) & CV PDF (`documents`).
  - `/admin/committees`: Edit committees, manage `committee_members`, attach multiple PDFs (`documents.committee_id`).
  - `/admin/documents`: Upload/filter/delete EoA/LoA, Affiliation, Audited Accounts, Policy, Syllabus, Brochure, Calendar PDFs.
  - `/admin/media`: Gallery albums/photos, Notices/Events, Recruiters & Placement stats.
  - `/admin/inbox`: Grievance status updates (`Submitted` / `Under Review` / `Resolved`), resolution note, signed-URL attachment viewer, and Enquiry status + CSV export.
  Every mutation triggers `POST /api/revalidate` for affected paths.

- [ ] **Step 4: Run test to verify it passes**
  Run: `npx vitest run tests/unit/admin-auth.test.ts`
  Expected: PASS

- [ ] **Step 5: Commit**
  ```bash
  git add src/middleware.ts src/app/admin src/app/api/{revalidate,admin} tests/unit/admin-auth.test.ts
  git commit -m "feat: build Supabase-backed staff admin CMS with auth guard and revalidation"
  ```

---

### Task 8: Daily Health-Check Cron, SEO Metadata, JSON-LD & Full Build Verification

**Files:**
- Create: `src/app/api/health/route.ts`, `vercel.json`, `.github/workflows/health-check.yml`, `src/app/sitemap.ts`, `src/app/robots.ts`, `src/app/not-found.tsx`, `src/components/seo/InstitutionJsonLd.tsx`
- Modify: `src/app/(public)/layout.tsx` (attach `InstitutionJsonLd`)
- Test: `tests/unit/health-seo.test.ts`

**Interfaces:**
- Consumes: `createServerSupabaseClient` (Task 2)
- Produces: `GET /api/health` returning `{ ok: true, db: "connected" | "fallback", timestamp }`, daily cron in `vercel.json` (`0 4 * * *`) + GitHub Actions workflow, dynamic `sitemap.xml`, `robots.txt`, branded `404` page, `CollegeOrUniversity` JSON-LD.

- [ ] **Step 1: Write failing test for `/api/health`, `sitemap`, and `robots`**
  In `tests/unit/health-seo.test.ts`: assert `GET /api/health` returns HTTP 200 with `{ ok: true, db: expect.stringMatching(/connected|fallback/), timestamp: expect.any(String) }`; assert `sitemap()` includes all 11 public routes and excludes `/admin`; assert `robots()` disallows `/admin` and `/api/`.

- [ ] **Step 2: Run test to verify it fails**
  Run: `npx vitest run tests/unit/health-seo.test.ts`
  Expected: FAIL

- [ ] **Step 3: Implement `/api/health`, `vercel.json`, `.github/workflows/health-check.yml`, `sitemap.ts`, `robots.ts`, `not-found.tsx`, and `InstitutionJsonLd.tsx`**
  Configure `vercel.json` cron (`"path": "/api/health"`, `"schedule": "0 4 * * *"`) and mirror in `.github/workflows/health-check.yml`.

- [ ] **Step 4: Run full test suite, typecheck, lint, and production build**
  Run:
  ```bash
  npx vitest run && npx tsc --noEmit && npm run lint && npm run build
  ```
  Expected: All tests PASS, zero TypeScript errors, zero lint errors, clean Next.js production build.

- [ ] **Step 5: Commit**
  ```bash
  git add src/app/api/health src/app/{sitemap,robots,not-found}.ts* src/components/seo vercel.json .github tests/unit/health-seo.test.ts
  git commit -m "feat: add daily Supabase health cron, SEO metadata, JSON-LD, and 404 page"
  ```
