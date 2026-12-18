-- JAIN College, Hubli (BBA Website & AICTE Compliance Platform)
-- Initial Supabase Schema, Row-Level Security (RLS), and Storage Buckets

create extension if not exists pgcrypto;

-- Shared updated_at trigger function
create or replace function public.set_updated_at()
returns trigger
language plpgsql
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

-- 1. site_settings (key-value JSONB sections)
create table if not exists public.site_settings (
  key text primary key,
  value jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_site_settings_updated_at on public.site_settings;
create trigger trg_site_settings_updated_at
  before update on public.site_settings
  for each row execute function public.set_updated_at();

-- 2. faculty
create table if not exists public.faculty (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  designation text not null,
  qualification text not null,
  specialization text,
  experience_years numeric(4, 1),
  joining_date text,
  aicte_id text,
  email text,
  photo_url text,
  cv_pdf_url text,
  is_hod boolean not null default false,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_faculty_updated_at on public.faculty;
create trigger trg_faculty_updated_at
  before update on public.faculty
  for each row execute function public.set_updated_at();

-- 3. committees
create table if not exists public.committees (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name text not null,
  short_name text,
  description text not null,
  helpline text,
  ombudsman_info text,
  nodal_officer text,
  nodal_email text,
  nodal_phone text,
  external_url text,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_committees_updated_at on public.committees;
create trigger trg_committees_updated_at
  before update on public.committees
  for each row execute function public.set_updated_at();

-- 4. committee_members
create table if not exists public.committee_members (
  id uuid primary key default gen_random_uuid(),
  committee_id uuid not null references public.committees(id) on delete cascade,
  name text not null,
  role text not null,
  designation text not null,
  phone text,
  email text,
  sort_order integer not null default 0
);

create index if not exists idx_committee_members_committee_id on public.committee_members(committee_id);

-- 5. documents (with nullable committee_id FK for multiple committee orders/minutes PDFs)
create table if not exists public.documents (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null check (
    category in (
      'eoa',
      'affiliation',
      'disclosure',
      'audit',
      'policy',
      'syllabus',
      'brochure',
      'calendar',
      'committee'
    )
  ),
  committee_id uuid references public.committees(id) on delete set null,
  academic_year text not null,
  file_url text,
  status text not null default 'published' check (status in ('published', 'pending_upload')),
  notes text,
  published_at timestamptz not null default now(),
  is_active boolean not null default true
);

create index if not exists idx_documents_category on public.documents(category);
create index if not exists idx_documents_committee_id on public.documents(committee_id);

-- 6. bba_semesters
create table if not exists public.bba_semesters (
  id uuid primary key default gen_random_uuid(),
  semester_number integer unique not null check (semester_number between 1 and 6),
  title text not null,
  credits integer,
  subjects jsonb not null default '[]'::jsonb,
  updated_at timestamptz not null default now()
);

drop trigger if exists trg_bba_semesters_updated_at on public.bba_semesters;
create trigger trg_bba_semesters_updated_at
  before update on public.bba_semesters
  for each row execute function public.set_updated_at();

-- 7. recruiters
create table if not exists public.recruiters (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  sector text,
  logo_url text,
  website_url text,
  sort_order integer not null default 0,
  is_active boolean not null default true
);

-- 8. placement_stats
create table if not exists public.placement_stats (
  id uuid primary key default gen_random_uuid(),
  academic_year text not null,
  label text not null,
  value text not null,
  note text,
  sort_order integer not null default 0,
  is_active boolean not null default true
);

-- 9. gallery_albums
create table if not exists public.gallery_albums (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  title text not null,
  category text not null,
  event_date text,
  description text,
  cover_image_url text not null,
  sort_order integer not null default 0,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 10. gallery_photos
create table if not exists public.gallery_photos (
  id uuid primary key default gen_random_uuid(),
  album_id uuid not null references public.gallery_albums(id) on delete cascade,
  image_url text not null,
  caption text,
  sort_order integer not null default 0
);

create index if not exists idx_gallery_photos_album_id on public.gallery_photos(album_id);

-- 11. notices_events
create table if not exists public.notices_events (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  type text not null check (type in ('notice', 'event', 'circular', 'achievement')),
  date text not null,
  summary text not null,
  link_url text,
  is_pinned boolean not null default false,
  is_active boolean not null default true,
  created_at timestamptz not null default now()
);

-- 12. grievances (zero direct anon access; handled via service-role API routes)
create table if not exists public.grievances (
  id uuid primary key default gen_random_uuid(),
  ticket_id text unique not null,
  category text not null check (
    category in ('Academic', 'Ragging', 'Harassment', 'Fee', 'Infrastructure', 'Other')
  ),
  submitter_type text not null check (
    submitter_type in ('Student', 'Faculty', 'Parent', 'Staff')
  ),
  name text,
  email text,
  phone text,
  roll_no text,
  is_anonymous boolean not null default false,
  subject text not null,
  description text not null,
  attachment_path text,
  attachment_name text,
  status text not null default 'Submitted' check (
    status in ('Submitted', 'Under Review', 'Resolved')
  ),
  resolution_note text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_grievances_ticket_id on public.grievances(ticket_id);
create index if not exists idx_grievances_status on public.grievances(status);

drop trigger if exists trg_grievances_updated_at on public.grievances;
create trigger trg_grievances_updated_at
  before update on public.grievances
  for each row execute function public.set_updated_at();

-- 13. enquiries
create table if not exists public.enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text not null,
  city text,
  qualification text,
  message text,
  status text not null default 'New' check (
    status in ('New', 'Contacted', 'Converted', 'Closed')
  ),
  created_at timestamptz not null default now()
);

create index if not exists idx_enquiries_status on public.enquiries(status);

-- ============================================================================
-- Row-Level Security (RLS)
-- ============================================================================

alter table public.site_settings enable row level security;
alter table public.faculty enable row level security;
alter table public.committees enable row level security;
alter table public.committee_members enable row level security;
alter table public.documents enable row level security;
alter table public.bba_semesters enable row level security;
alter table public.recruiters enable row level security;
alter table public.placement_stats enable row level security;
alter table public.gallery_albums enable row level security;
alter table public.gallery_photos enable row level security;
alter table public.notices_events enable row level security;
alter table public.grievances enable row level security;
alter table public.enquiries enable row level security;

-- Public (anon) read-only policies for active public content tables
create policy "anon_select_site_settings" on public.site_settings
  for select to anon using (true);

create policy "anon_select_active_faculty" on public.faculty
  for select to anon using (is_active = true);

create policy "anon_select_active_committees" on public.committees
  for select to anon using (is_active = true);

create policy "anon_select_committee_members" on public.committee_members
  for select to anon using (
    exists (
      select 1 from public.committees c
      where c.id = committee_members.committee_id and c.is_active = true
    )
  );

create policy "anon_select_active_documents" on public.documents
  for select to anon using (is_active = true);

create policy "anon_select_bba_semesters" on public.bba_semesters
  for select to anon using (true);

create policy "anon_select_active_recruiters" on public.recruiters
  for select to anon using (is_active = true);

create policy "anon_select_active_placement_stats" on public.placement_stats
  for select to anon using (is_active = true);

create policy "anon_select_active_gallery_albums" on public.gallery_albums
  for select to anon using (is_active = true);

create policy "anon_select_gallery_photos" on public.gallery_photos
  for select to anon using (
    exists (
      select 1 from public.gallery_albums a
      where a.id = gallery_photos.album_id and a.is_active = true
    )
  );

create policy "anon_select_active_notices_events" on public.notices_events
  for select to anon using (is_active = true);

-- Public (anon) INSERT-only on enquiries; ZERO anon policies on grievances
create policy "anon_insert_enquiries" on public.enquiries
  for insert to anon with check (true);

-- Authenticated staff admin: full CRUD on all 13 tables
create policy "auth_all_site_settings" on public.site_settings
  for all to authenticated using (true) with check (true);

create policy "auth_all_faculty" on public.faculty
  for all to authenticated using (true) with check (true);

create policy "auth_all_committees" on public.committees
  for all to authenticated using (true) with check (true);

create policy "auth_all_committee_members" on public.committee_members
  for all to authenticated using (true) with check (true);

create policy "auth_all_documents" on public.documents
  for all to authenticated using (true) with check (true);

create policy "auth_all_bba_semesters" on public.bba_semesters
  for all to authenticated using (true) with check (true);

create policy "auth_all_recruiters" on public.recruiters
  for all to authenticated using (true) with check (true);

create policy "auth_all_placement_stats" on public.placement_stats
  for all to authenticated using (true) with check (true);

create policy "auth_all_gallery_albums" on public.gallery_albums
  for all to authenticated using (true) with check (true);

create policy "auth_all_gallery_photos" on public.gallery_photos
  for all to authenticated using (true) with check (true);

create policy "auth_all_notices_events" on public.notices_events
  for all to authenticated using (true) with check (true);

create policy "auth_all_grievances" on public.grievances
  for all to authenticated using (true) with check (true);

create policy "auth_all_enquiries" on public.enquiries
  for all to authenticated using (true) with check (true);

-- ============================================================================
-- Storage Buckets & Storage RLS Policies
-- ============================================================================

insert into storage.buckets (id, name, public)
values
  ('media', 'media', true),
  ('documents', 'documents', true),
  ('grievance-attachments', 'grievance-attachments', false)
on conflict (id) do update
set public = excluded.public;

-- Public read for media and documents buckets
create policy "public_read_media_bucket" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'media');

create policy "public_read_documents_bucket" on storage.objects
  for select to anon, authenticated
  using (bucket_id = 'documents');

-- Authenticated admin write access for media and documents buckets
create policy "auth_insert_media_bucket" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'media');

create policy "auth_update_media_bucket" on storage.objects
  for update to authenticated
  using (bucket_id = 'media')
  with check (bucket_id = 'media');

create policy "auth_delete_media_bucket" on storage.objects
  for delete to authenticated
  using (bucket_id = 'media');

create policy "auth_insert_documents_bucket" on storage.objects
  for insert to authenticated
  with check (bucket_id = 'documents');

create policy "auth_update_documents_bucket" on storage.objects
  for update to authenticated
  using (bucket_id = 'documents')
  with check (bucket_id = 'documents');

create policy "auth_delete_documents_bucket" on storage.objects
  for delete to authenticated
  using (bucket_id = 'documents');

-- Private grievance-attachments bucket: zero anon access; authenticated admin read/delete only
-- (Public grievance uploads are performed via server API using service_role)
create policy "auth_read_grievance_attachments" on storage.objects
  for select to authenticated
  using (bucket_id = 'grievance-attachments');

create policy "auth_delete_grievance_attachments" on storage.objects
  for delete to authenticated
  using (bucket_id = 'grievance-attachments');
