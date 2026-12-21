-- Grant schema and table privileges matching the RLS policies in 001_initial_schema.sql
-- (Required on Postgres 17 / Supabase when tables are created without default role grants)

grant usage on schema public to anon, authenticated, service_role;

-- Public (anon): read-only on active public content tables
grant select on
  public.site_settings,
  public.faculty,
  public.committees,
  public.committee_members,
  public.documents,
  public.bba_semesters,
  public.recruiters,
  public.placement_stats,
  public.gallery_albums,
  public.gallery_photos,
  public.notices_events
to anon;

-- Public (anon): insert-only on enquiries; zero grants on grievances
grant insert on public.enquiries to anon;

-- Authenticated staff admins: full CRUD on all 13 public tables (RLS enabled)
grant select, insert, update, delete on
  public.site_settings,
  public.faculty,
  public.committees,
  public.committee_members,
  public.documents,
  public.bba_semesters,
  public.recruiters,
  public.placement_stats,
  public.gallery_albums,
  public.gallery_photos,
  public.notices_events,
  public.grievances,
  public.enquiries
to authenticated;

-- Service role: full access for server-side API routes
grant all privileges on all tables in schema public to service_role;
grant all privileges on all sequences in schema public to service_role;
