# Architecture & Product Decisions Log (ADR)

**Project:** JAIN College, Hubli — BBA Website & AICTE Compliance Platform (`hbl.jaincollege.ac.in`)  
**Last Updated:** 2026-12-18

---

## ADR-001: Standalone 100% BBA-Only Scope
- **Decision:** Build `hbl.jaincollege.ac.in` exclusively for the 3-Year (6-Semester) BBA programme at the Vidyanagar campus, excluding PUC Commerce (Club Road) and B.Com.
- **Rationale:** AICTE regulates UG management programmes (BBA/BCA/BMS) under APH 2024–27 and expects a clear, dedicated institutional presence for the approved technical programme without mixing non-AICTE pre-university or commerce streams.
- **Consequences:** All navigation, copy, faculty, photo galleries, and archived assets (`scraped-data/`) filter out PUC and B.Com-only material.

## ADR-002: JAIN College Signature Blue Brand System + Top-College Motion Patterns
- **Decision:** Retain JAIN College’s signature Blue identity (`#001C54` Deep Navy, `#094183` / `#00559A` Royal Blue, `#EEF4FB` Soft Ice-Blue, `#FFFFFF` White, with selective warm amber/orange `#F59E0B` / `#E8710A` only for primary CTAs) while adopting modern editorial serif + sans-serif typography and scroll/UX patterns benchmarked from Christ University, FLAME, Plaksha, Ashoka, and NMIMS.
- **Rationale:** Preserves unmistakable JAIN College brand recognition across JGI campuses while modernizing the visual craft and UX from the legacy 2018 Bootstrap 4 template.
- **Consequences:** All color tokens must meet WCAG 2.2 AA contrast; motion respects `prefers-reduced-motion`.

## ADR-003: Next.js (App Router) + Tailwind CSS + Motion + Supabase Stack
- **Decision:** Build with Next.js App Router, Tailwind CSS, `motion/react`, and Supabase (Postgres + Auth + Storage), deployed on Vercel.
- **Rationale:** Provides strong per-route SEO for Hubli BBA admissions, smooth modern animations, built-in API routes for AICTE grievance handling, and a unified ₹0/month backend for the staff `/admin` CMS.
- **Alternatives Rejected:** Static Vite SPA (weaker SEO, no native `/admin` or grievance tracking); multi-service Turso + Cloudinary stack (more dashboards to manage for the client).

## ADR-004: Supabase Free-Tier Continuity (Daily Health Cron + Local Seed Fallback)
- **Decision:** Keep Supabase free tier active via a daily scheduled `GET /api/health` cron (`vercel.json` + optional GitHub Actions backup) that runs a lightweight read query, AND wrap all public data fetchers with automatic fallback to bundled `src/data/seed.ts`.
- **Rationale:** Supabase free-tier projects pause after 7 days of inactivity. Combining a daily health-check cron with local seed fallback keeps running costs at ₹0/month while guaranteeing the public college website stays 100% online during AICTE inspections even if Supabase is temporarily unreachable.
- **Consequences:** Every public data query must be wrapped in safe fallback helpers; client should still be advised that Supabase Pro is an optional future upgrade if institutional SLA guarantees are ever required.

## ADR-005: Single Flat Admin Role for `/admin` (v1)
- **Decision:** Use a single authenticated staff role (`authenticated` in Supabase Auth) for `/admin` in v1, with public signups disabled and staff accounts provisioned manually in the Supabase Dashboard.
- **Rationale:** For a single BBA campus team, a single admin role avoids complex RBAC/JWT-claim overhead and speeds up delivery while keeping all writes and confidential grievance reads strictly behind authentication.
- **Consequences:** If the college later wants separate Content Editor vs. Grievance Officer permissions, RLS policies can be extended with a `staff_roles` table in v2.

## ADR-006: Private Storage Bucket & Signed URLs for Grievance Attachments
- **Decision:** Store optional grievance attachments (PDF/JPG/PNG ≤ 5 MB) in a dedicated **private** Supabase Storage bucket (`grievance-attachments`), uploaded exclusively via the server-side service role in `POST /api/grievance` and accessed in `/admin` via short-lived signed URLs.
- **Rationale:** Grievances include sensitive AICTE statutory categories (Anti-Ragging, POSH/Harassment). Publicly guessable URLs or unauthenticated bucket uploads would create a severe privacy and compliance risk.
- **Consequences:** `POST /api/grievance` handles `multipart/form-data` with strict MIME/size validation; public `grievance` status lookup returns only `ticket_id`, `status`, `updated_at`, and `resolution_note` (never PII or attachment paths).

## ADR-007: Admin Inbox Primary + Optional Env-Gated Resend Email Alerts
- **Decision:** Persist all Grievances and Enquiries to Supabase (viewable in `/admin`) and return immediate on-screen Ticket ID confirmation as the guaranteed primary flow; wire optional Resend email alerts that activate automatically only when `RESEND_API_KEY` and recipient email env vars are configured.
- **Rationale:** Eliminates DNS/SMTP setup blockers during launch and keeps costs at ₹0, while allowing instant email notifications to be turned on later with zero code changes.

## ADR-008: Strict Hubli-Only Compliance Boundary
- **Decision:** Never reuse AICTE EoA, AISHE, NAAC, or statutory committee PDFs from `www.jaincollege.ac.in/ugc-compliance` (which belong to Bangalore Vasavi Road / V.V. Puram). Instead, render clearly labeled `[Pending Official Upload]` slots in `/admin` until Hubli provides its own documents.
- **Rationale:** Hosting another campus’s AICTE Permanent ID or EoA letter on `hbl.jaincollege.ac.in` would fail AICTE scrutiny.

## ADR-009: Full CMS Editability via Structured `site_settings` + Linked Document Vault
- **Decision:** Make `/about` leadership messages & Org Chart, `/bba` objectives/outcomes/5 VEPs/HOD video, and `/placements` testimonials editable via structured JSONB keys in `site_settings`, and link committee PDFs (constitution orders + meeting minutes) via `documents.committee_id` FK.
- **Rationale:** Gives college staff complete control over all page copy and unlimited PDFs per statutory committee without over-fragmenting the database schema.
