/**
 * Idempotent Supabase seed script for JAIN College, Hubballi (BBA Website).
 *
 * Usage:
 *   NEXT_PUBLIC_SUPABASE_URL=... SUPABASE_SERVICE_ROLE_KEY=... npx tsx scripts/seed-supabase.ts
 */
import { SEED_DATA } from '../src/data/seed';
import {
  createAdminSupabaseClient,
  isSupabaseAdminConfigured,
} from '../src/lib/supabase/admin';

async function main() {
  if (!isSupabaseAdminConfigured()) {
    console.error(
      'Missing NEXT_PUBLIC_SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY. Aborting seed.'
    );
    process.exit(1);
  }

  const supabase = createAdminSupabaseClient();

  // 1. site_settings
  const settingsRows = Object.entries(SEED_DATA.siteSettings).map(([key, value]) => ({
    key,
    value,
  }));
  const { error: settingsErr } = await supabase
    .from('site_settings')
    .upsert(settingsRows, { onConflict: 'key' });
  if (settingsErr) throw new Error(`site_settings seed failed: ${settingsErr.message}`);

  // 2. faculty
  const { error: facultyErr } = await supabase
    .from('faculty')
    .upsert(SEED_DATA.faculty, { onConflict: 'id' });
  if (facultyErr) throw new Error(`faculty seed failed: ${facultyErr.message}`);

  // 3. committees & committee_members
  const committeeRows = SEED_DATA.committees.map(
    ({ members: _members, documents: _documents, ...committee }) => committee
  );
  const { error: committeeErr } = await supabase
    .from('committees')
    .upsert(committeeRows, { onConflict: 'id' });
  if (committeeErr) throw new Error(`committees seed failed: ${committeeErr.message}`);

  const memberRows = SEED_DATA.committees.flatMap((c) => c.members);
  const { error: memberErr } = await supabase
    .from('committee_members')
    .upsert(memberRows, { onConflict: 'id' });
  if (memberErr) throw new Error(`committee_members seed failed: ${memberErr.message}`);

  // 4. documents
  const { error: docErr } = await supabase
    .from('documents')
    .upsert(SEED_DATA.documents, { onConflict: 'id' });
  if (docErr) throw new Error(`documents seed failed: ${docErr.message}`);

  // 5. bba_semesters
  const { error: semErr } = await supabase
    .from('bba_semesters')
    .upsert(SEED_DATA.bbaSemesters, { onConflict: 'semester_number' });
  if (semErr) throw new Error(`bba_semesters seed failed: ${semErr.message}`);

  // 6. recruiters & placement_stats
  const { error: recErr } = await supabase
    .from('recruiters')
    .upsert(SEED_DATA.recruiters, { onConflict: 'id' });
  if (recErr) throw new Error(`recruiters seed failed: ${recErr.message}`);

  const { error: statErr } = await supabase
    .from('placement_stats')
    .upsert(SEED_DATA.placementStats, { onConflict: 'id' });
  if (statErr) throw new Error(`placement_stats seed failed: ${statErr.message}`);

  // 7. gallery_albums & gallery_photos
  const albumRows = SEED_DATA.galleryAlbums.map(({ photos: _photos, ...album }) => album);
  const { error: albumErr } = await supabase
    .from('gallery_albums')
    .upsert(albumRows, { onConflict: 'id' });
  if (albumErr) throw new Error(`gallery_albums seed failed: ${albumErr.message}`);

  const photoRows = SEED_DATA.galleryAlbums.flatMap((album) => album.photos);
  const { error: photoErr } = await supabase
    .from('gallery_photos')
    .upsert(photoRows, { onConflict: 'id' });
  if (photoErr) throw new Error(`gallery_photos seed failed: ${photoErr.message}`);

  // 8. notices_events
  const { error: noticeErr } = await supabase
    .from('notices_events')
    .upsert(SEED_DATA.noticesEvents, { onConflict: 'id' });
  if (noticeErr) throw new Error(`notices_events seed failed: ${noticeErr.message}`);

  console.log('Supabase seed completed successfully for JAIN College, Hubballi (BBA).');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
