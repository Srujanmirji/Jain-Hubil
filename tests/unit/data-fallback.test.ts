import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import fs from 'node:fs';
import path from 'node:path';
import {
  getSiteSettings,
  getFaculty,
  getCommittees,
  getDocuments,
  getBbaSemesters,
  getPlacements,
  getGalleryAlbums,
  getNoticesEvents,
} from '@/lib/data';
import { SEED_DATA } from '@/data/seed';
import { formatFacultyExperience } from '@/lib/faculty-experience';
import * as supabaseServer from '@/lib/supabase/server';

describe('resilient data layer fallback', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', '');
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', '');
  });

  afterEach(() => {
    vi.restoreAllMocks();
    vi.unstubAllEnvs();
  });

  it('falls back to SEED_DATA when Supabase env vars are missing', async () => {
    const [settings, faculty, committees, docs, semesters, placements, albums, notices] =
      await Promise.all([
        getSiteSettings(),
        getFaculty(),
        getCommittees(),
        getDocuments(),
        getBbaSemesters(),
        getPlacements(),
        getGalleryAlbums(),
        getNoticesEvents(),
      ]);

    expect(settings.institution.name).toBe(SEED_DATA.siteSettings.institution.name);
    expect(settings.disclosure_meta.sections).toHaveLength(18);
    expect(faculty.length).toBe(SEED_DATA.faculty.length);
    expect(committees.length).toBeGreaterThanOrEqual(5);
    expect(docs.length).toBe(SEED_DATA.documents.length);
    expect(semesters).toHaveLength(6);
    expect(placements.recruiters.length).toBeGreaterThanOrEqual(3);
    expect(placements.stats.length).toBeGreaterThan(0);
    expect(albums).toHaveLength(SEED_DATA.galleryAlbums.length);
    expect(notices.length).toBeGreaterThan(0);

    const brochureDocs = await getDocuments('brochure');
    expect(brochureDocs.every((doc) => doc.category === 'brochure')).toBe(true);
    expect(brochureDocs.length).toBeGreaterThan(0);
  });

  it('falls back cleanly to SEED_DATA when Supabase returns query errors', async () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://example.supabase.co');
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', 'anon-test-key');

    const errorResult = { data: null, error: { message: 'relation does not exist' } };
    const chain = {
      select: vi.fn().mockReturnThis(),
      eq: vi.fn().mockReturnThis(),
      order: vi.fn().mockImplementation(() => Promise.resolve(errorResult)),
      then: (resolve: (val: typeof errorResult) => void) => resolve(errorResult),
    };

    vi.spyOn(supabaseServer, 'createPublicSupabaseClient').mockReturnValue({
      from: vi.fn(() => chain),
    } as unknown as ReturnType<typeof supabaseServer.createPublicSupabaseClient>);

    const [settings, faculty, committees, docs, semesters, placements, albums, notices] =
      await Promise.all([
        getSiteSettings(),
        getFaculty(),
        getCommittees(),
        getDocuments(),
        getBbaSemesters(),
        getPlacements(),
        getGalleryAlbums(),
        getNoticesEvents(),
      ]);

    expect(settings.institution.name).toBe(SEED_DATA.siteSettings.institution.name);
    expect(faculty).toHaveLength(SEED_DATA.faculty.length);
    expect(committees).toHaveLength(SEED_DATA.committees.length);
    expect(docs).toHaveLength(SEED_DATA.documents.length);
    expect(semesters).toHaveLength(6);
    expect(placements.recruiters).toHaveLength(SEED_DATA.recruiters.length);
    expect(albums).toHaveLength(SEED_DATA.galleryAlbums.length);
    expect(notices).toHaveLength(SEED_DATA.noticesEvents.length);
  });

  it('replaces the retired CMS programme list while preserving college-authored content', async () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://example.supabase.co');
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', 'anon-test-key');

    const overview = 'College-authored programme overview.';
    const legacyNames = [
      'stock-market', 'digital-marketing', 'event-management', 'entrepreneurship', 'advertising-branding',
    ];
    const bba = {
      ...SEED_DATA.siteSettings.bba_content,
      overview,
      valueEnhancementPrograms: legacyNames.map((name) => ({ id: `vep-${name}` })),
    };
    vi.spyOn(supabaseServer, 'createPublicSupabaseClient').mockReturnValue({
      from: vi.fn(() => ({
        select: vi.fn().mockResolvedValue({ data: [{ key: 'bba_content', value: bba }], error: null }),
      })),
    } as unknown as ReturnType<typeof supabaseServer.createPublicSupabaseClient>);

    const result = (await getSiteSettings()).bba_content;
    expect(result.overview).toBe(overview);
    expect(result.valueEnhancementPrograms.map(({ title }) => title)).toEqual([
      'Business Analytics', 'AI', 'Advanced Excel',
    ]);
  });

  it('updates legacy CMS leadership and campus wording while preserving current entries', async () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://example.supabase.co');
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', 'anon-test-key');

    const about = structuredClone(SEED_DATA.siteSettings.about_content);
    const maya = about.leadershipMessages.find(({ id }) => id === 'principal')!;
    maya.name = 'Mrs. Maya Kulhalli';
    maya.role = 'Principal';
    maya.quote = 'Welcome to the Vidyanagar BBA campus.';
    about.leadershipMessages.push({ ...maya, id: 'director', name: 'Dr. Dinesh Nilkant' });
    vi.spyOn(supabaseServer, 'createPublicSupabaseClient').mockReturnValue({
      from: vi.fn(() => ({
        select: vi.fn().mockResolvedValue({
          data: [{ key: 'about_content', value: about }],
          error: null,
        }),
      })),
    } as unknown as ReturnType<typeof supabaseServer.createPublicSupabaseClient>);

    const result = (await getSiteSettings()).about_content;
    expect(result.leadershipMessages.find(({ id }) => id === 'principal')).toMatchObject({
      name: 'Dr. Maya Kulhalli',
      role: 'Principal and Director',
      quote: 'Welcome to the campus.',
    });
    expect(result.leadershipMessages.some(({ id }) => id === 'director')).toBe(false);
    expect(about.leadershipMessages).toContain(maya);
    expect(maya.name).toBe('Mrs. Maya Kulhalli');
  });

  it('formats verified experience separately and shows years without a total label', () => {
    const member = SEED_DATA.faculty[0];
    expect(formatFacultyExperience(member)).toBe('23 years, breakdown not published');
    expect(formatFacultyExperience({
      ...member,
      corporate_experience_years: 7,
      academic_experience_years: 15,
    })).toBe('7 years corporate and 15 years academic');
    expect(formatFacultyExperience({
      ...member,
      corporate_experience_years: 0,
      academic_experience_years: 1,
    })).toBe('0 years corporate and 1 year academic');
  });

  it('falls back cleanly to SEED_DATA when Supabase client throws an exception', async () => {
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_URL', 'https://example.supabase.co');
    vi.stubEnv('NEXT_PUBLIC_SUPABASE_ANON_KEY', 'anon-test-key');

    vi.spyOn(supabaseServer, 'createPublicSupabaseClient').mockImplementation(() => {
      throw new Error('Network unreachable');
    });

    await expect(getSiteSettings()).resolves.toEqual(SEED_DATA.siteSettings);
    await expect(getFaculty()).resolves.toEqual(SEED_DATA.faculty);
    await expect(getCommittees()).resolves.toEqual(SEED_DATA.committees);
    await expect(getDocuments('eoa')).resolves.toEqual(
      SEED_DATA.documents.filter((d) => d.category === 'eoa')
    );
  });

  it('verifies all local media/PDF paths in SEED_DATA exist in public/ and contain zero PUC/B.Com/Bangalore leakage', () => {
    const publicDir = path.resolve(process.cwd(), 'public');
    const localPaths: string[] = [
      SEED_DATA.siteSettings.hero.heroImageUrl,
      SEED_DATA.siteSettings.institution.brochureUrl,
      ...SEED_DATA.siteSettings.about_content.leadershipMessages
        .map((m) => m.photoUrl)
        .filter((p): p is string => Boolean(p && p.startsWith('/'))),
      ...SEED_DATA.faculty
        .map((f) => f.cv_pdf_url)
        .filter((p): p is string => Boolean(p && p.startsWith('/'))),
      ...SEED_DATA.documents
        .map((d) => d.file_url)
        .filter((p): p is string => Boolean(p && p.startsWith('/'))),
      ...SEED_DATA.galleryAlbums.flatMap((a) => [
        a.cover_image_url,
        ...a.photos.map((p) => p.image_url),
      ]),
    ];

    for (const relPath of localPaths) {
      const fullPath = path.join(publicDir, relPath.replace(/^\//, ''));
      expect(fs.existsSync(fullPath), `Missing public asset: ${relPath}`).toBe(true);
    }

    const serialized = JSON.stringify(SEED_DATA);
    expect(serialized).not.toMatch(/Vasavi Road|V\.V\. Puram|B\.Com|PUC Commerce|Club Road/i);
  });
});
