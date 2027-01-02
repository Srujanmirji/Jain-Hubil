import { updatePublicContent, updateSiteSettings, updatedDesignation, updatedExperience, withCurrentCommittees, withoutBrackets } from '@/lib/college-content';
import { updateLegacyProgrammes } from '@/data/value-enhancement';
import { EVENT_ALBUMS, withEventAlbums } from '@/data/event-albums';
import { withCurrentSemesters } from '@/data/kud-bba-curriculum';
import { SEED_DATA } from '@/data/seed';
import {
  createPublicSupabaseClient,
  isSupabaseConfigured,
} from '@/lib/supabase/server';
import type {
  BbaSemester,
  CommitteeMember,
  CommitteeRecord,
  CommitteeWithMembers,
  DocumentRecord,
  FacultyMember,
  GalleryAlbum,
  GalleryAlbumWithPhotos,
  GalleryPhoto,
  NoticeEvent,
  PlacementStat,
  Recruiter,
  SiteSettingsKey,
  SiteSettingsMap,
} from '@/types/database';

const VALID_SETTING_KEYS = new Set<SiteSettingsKey>([
  'institution',
  'hero',
  'stats',
  'fees',
  'infrastructure',
  'admissions',
  'disclosure_meta',
  'about_content',
  'bba_content',
  'placements_content',
]);

export async function getSiteSettings(): Promise<SiteSettingsMap> {
  if (!isSupabaseConfigured()) {
    return SEED_DATA.siteSettings;
  }

  try {
    const supabase = createPublicSupabaseClient();
    const { data, error } = await supabase
      .from('site_settings')
      .select('key, value');

    if (error || !data || data.length === 0) {
      return SEED_DATA.siteSettings;
    }

    const merged: SiteSettingsMap = { ...SEED_DATA.siteSettings };
    for (const row of data as Array<{ key: string; value: unknown }>) {
      if (VALID_SETTING_KEYS.has(row.key as SiteSettingsKey) && row.value != null) {
        const key = row.key as SiteSettingsKey;
        (merged as Record<SiteSettingsKey, unknown>)[key] = row.value;
      }
    }

    merged.bba_content = {
      ...merged.bba_content,
      valueEnhancementPrograms: updateLegacyProgrammes(merged.bba_content.valueEnhancementPrograms),
    };
    return updateSiteSettings(merged);
  } catch {
    return SEED_DATA.siteSettings;
  }
}

export async function getFaculty(): Promise<FacultyMember[]> {
  if (!isSupabaseConfigured()) {
    return SEED_DATA.faculty;
  }

  try {
    const supabase = createPublicSupabaseClient();
    const existingColumns = 'id, name, designation, qualification, specialization, experience_years, joining_date, aicte_id, email, photo_url, cv_pdf_url, is_hod, sort_order, is_active';
    const queryFaculty = (columns: string) => supabase
      .from('faculty')
      .select(columns)
      .eq('is_active', true)
      .order('sort_order', { ascending: true });
    let { data, error } = await queryFaculty(
      existingColumns + ', corporate_experience_years, academic_experience_years',
    );
    if (error?.code === '42703') {
      ({ data, error } = await queryFaculty(existingColumns));
    }

    if (error || !data || data.length === 0) {
      return SEED_DATA.faculty;
    }

    return updatePublicContent(data as unknown as FacultyMember[]).map((member) => ({
      ...member,
      designation: updatedDesignation(member.name, member.designation),
      qualification: withoutBrackets(member.qualification),
      experience_years: updatedExperience(member.name, member.experience_years),
      is_hod: /\bTanuja B\b/i.test(member.name) ? false : member.is_hod,
    }));
  } catch {
    return SEED_DATA.faculty;
  }
}

export async function getCommittees(): Promise<CommitteeWithMembers[]> {
  if (!isSupabaseConfigured()) {
    return SEED_DATA.committees;
  }

  try {
    const supabase = createPublicSupabaseClient();
    const [committeesRes, membersRes, docsRes] = await Promise.all([
      supabase
        .from('committees')
        .select(
          'id, slug, name, short_name, description, helpline, ombudsman_info, nodal_officer, nodal_email, nodal_phone, external_url, sort_order, is_active'
        )
        .eq('is_active', true)
        .order('sort_order', { ascending: true }),
      supabase
        .from('committee_members')
        .select('id, committee_id, name, role, designation, phone, email, sort_order')
        .order('sort_order', { ascending: true }),
      supabase
        .from('documents')
        .select(
          'id, title, category, committee_id, academic_year, file_url, status, notes, published_at, is_active'
        )
        .eq('is_active', true)
        .eq('category', 'committee')
        .order('published_at', { ascending: false }),
    ]);

    if (
      committeesRes.error ||
      !committeesRes.data ||
      committeesRes.data.length === 0
    ) {
      return SEED_DATA.committees;
    }

    const members = (membersRes.error ? [] : membersRes.data ?? []) as CommitteeMember[];
    const docs = (docsRes.error ? [] : docsRes.data ?? []) as DocumentRecord[];

    const stored = updatePublicContent(committeesRes.data as CommitteeRecord[]).map((committee) => ({
      ...committee,
      members: updatePublicContent(members.filter((member) => member.committee_id === committee.id))
        .map((member) => ({
          ...member,
          designation: updatedDesignation(member.name, member.designation ?? '') || member.designation,
        })),
      documents: updatePublicContent(docs.filter((doc) => doc.committee_id === committee.id)),
    }));
    return withCurrentCommittees(stored);
  } catch {
    return SEED_DATA.committees;
  }
}

export async function getDocuments(category?: string): Promise<DocumentRecord[]> {
  const fallback = category
    ? SEED_DATA.documents.filter((doc) => doc.category === category)
    : SEED_DATA.documents;

  if (!isSupabaseConfigured()) {
    return fallback;
  }

  try {
    const supabase = createPublicSupabaseClient();
    let query = supabase
      .from('documents')
      .select(
        'id, title, category, committee_id, academic_year, file_url, status, notes, published_at, is_active'
      )
      .eq('is_active', true);

    if (category) {
      query = query.eq('category', category);
    }

    const { data, error } = await query.order('published_at', { ascending: false });

    if (error || !data || data.length === 0) {
      return fallback;
    }

    return updatePublicContent(data as DocumentRecord[]);
  } catch {
    return fallback;
  }
}

export async function getBbaSemesters(): Promise<BbaSemester[]> {
  if (!isSupabaseConfigured()) {
    return SEED_DATA.bbaSemesters;
  }

  try {
    const supabase = createPublicSupabaseClient();
    const { data, error } = await supabase
      .from('bba_semesters')
      .select('id, semester_number, title, credits, subjects')
      .order('semester_number', { ascending: true });

    if (error || !data || data.length === 0) {
      return SEED_DATA.bbaSemesters;
    }

    return withCurrentSemesters(updatePublicContent(data as BbaSemester[]));
  } catch {
    return SEED_DATA.bbaSemesters;
  }
}

export async function getPlacements(): Promise<{
  stats: PlacementStat[];
  recruiters: Recruiter[];
}> {
  if (!isSupabaseConfigured()) {
    return {
      stats: SEED_DATA.placementStats,
      recruiters: SEED_DATA.recruiters,
    };
  }

  try {
    const supabase = createPublicSupabaseClient();
    const [statsRes, recruitersRes] = await Promise.all([
      supabase
        .from('placement_stats')
        .select('id, academic_year, label, value, note, sort_order, is_active')
        .eq('is_active', true)
        .order('sort_order', { ascending: true }),
      supabase
        .from('recruiters')
        .select('id, name, sector, logo_url, website_url, sort_order, is_active')
        .eq('is_active', true)
        .order('sort_order', { ascending: true }),
    ]);

    const stats =
      statsRes.error || !statsRes.data || statsRes.data.length === 0
        ? SEED_DATA.placementStats
        : (statsRes.data as PlacementStat[]);

    const recruiters =
      recruitersRes.error || !recruitersRes.data || recruitersRes.data.length === 0
        ? SEED_DATA.recruiters
        : (recruitersRes.data as Recruiter[]);

    return updatePublicContent({ stats, recruiters });
  } catch {
    return {
      stats: SEED_DATA.placementStats,
      recruiters: SEED_DATA.recruiters,
    };
  }
}

const OLDER_ALBUM_SLUGS = SEED_DATA.galleryAlbums
  .map(({ slug }) => slug)
  .filter((slug) => !EVENT_ALBUMS.some((album) => album.slug === slug));

export async function getGalleryAlbums(): Promise<GalleryAlbumWithPhotos[]> {
  if (!isSupabaseConfigured()) {
    return SEED_DATA.galleryAlbums;
  }

  try {
    const supabase = createPublicSupabaseClient();
    const [albumsRes, photosRes] = await Promise.all([
      supabase
        .from('gallery_albums')
        .select(
          'id, slug, title, category, event_date, description, cover_image_url, sort_order, is_active'
        )
        .eq('is_active', true)
        .order('sort_order', { ascending: true }),
      supabase
        .from('gallery_photos')
        .select('id, album_id, image_url, caption, sort_order')
        .order('sort_order', { ascending: true }),
    ]);

    if (albumsRes.error || !albumsRes.data || albumsRes.data.length === 0) {
      return SEED_DATA.galleryAlbums;
    }

    const photos = (photosRes.error ? [] : photosRes.data ?? []) as GalleryPhoto[];

    const stored = updatePublicContent(albumsRes.data as GalleryAlbum[]).map((album) => ({
      ...album,
      photos: updatePublicContent(photos.filter((photo) => photo.album_id === album.id)),
    }));
    return withEventAlbums(stored, OLDER_ALBUM_SLUGS);
  } catch {
    return SEED_DATA.galleryAlbums;
  }
}

export async function getNoticesEvents(): Promise<NoticeEvent[]> {
  if (!isSupabaseConfigured()) {
    return SEED_DATA.noticesEvents;
  }

  try {
    const supabase = createPublicSupabaseClient();
    const { data, error } = await supabase
      .from('notices_events')
      .select('id, title, type, date, summary, link_url, is_pinned, is_active')
      .eq('is_active', true)
      .order('is_pinned', { ascending: false })
      .order('date', { ascending: false });

    if (error || !data || data.length === 0) {
      return SEED_DATA.noticesEvents;
    }

    return updatePublicContent(data as NoticeEvent[]);
  } catch {
    return SEED_DATA.noticesEvents;
  }
}
