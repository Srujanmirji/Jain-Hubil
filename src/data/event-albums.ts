import type { GalleryAlbumWithPhotos } from '@/types/database';

// Photos from the college's "BBA PICS" Drive folder, latest year first. Photo 1 is the cover.
// Files: public/images/events/<slug>/<number>.webp
type EventAlbum = readonly [slug: string, title: string, category: string, year: string | null, photoCount: number];

const EVENT_ALBUM_LIST: readonly EventAlbum[] = [
  ['sports-2026-27', 'Annual Sports & Athletics 2026–27', 'Campus Life', '2026-27', 6],
  ['saturday-activity-2026-27', 'Saturday Activity 2026–27', 'Campus Life', '2026-27', 3],
  ['b-plan-2026-27', 'B-Plan Competition 2026–27', 'Industry & EDI', '2026-27', 4],
  ['basha-fusion-2026-27', 'Basha Fusion 2026–27', 'Campus Life', '2026-27', 8],
  ['bba-freshers-2026-27', 'BBA Freshers 2026–27', 'Campus Life', '2026-27', 4],
  ['mylogic-session-2026-27', 'Session by Mylogic 2026–27', 'Industry & EDI', '2026-27', 3],
  ['cms-orientation-2026-27', 'CMS Orientation 2026–27', 'Academics', '2026-27', 10],
  ['bba-orientation-2026-27', 'BBA Orientation 2026–27', 'Academics', '2026-27', 9],
  ['press-clippings-2026-27', 'Press & Media Clippings 2026–27', 'Press & Media', '2026-27', 9],
  ['nss-camp-2025-26', 'NSS Camp 2025–26', 'NSS & Outreach', '2025-26', 7],
  ['sports-2025-26', 'Sports 2025–26', 'Campus Life', '2025-26', 6],
  ['fest-awards-2025-26', 'Fest Awards 2025–26', 'Management Fests', '2025-26', 9],
  ['cna-2025-26', 'Current News Awareness (CNA) 2025–26', 'Academics', '2025-26', 9],
  ['karate-championship-2025-26', 'Karate Championship 2025–26', 'Campus Life', '2025-26', 10],
  ['achievers-day-2025-26', 'Achievers Day 2025–26', 'Campus Life', '2025-26', 6],
  ['skymount-session-2025-26', 'Session by Skymount 2025–26', 'Industry & EDI', '2025-26', 4],
  ['resume-writing-2025-26', 'Resume Writing Session 2025–26', 'Placements', '2025-26', 4],
  ['basha-fusion-2025-26', 'Basha Fusion 2025–26', 'Campus Life', '2025-26', 13],
  ['principal-session-2025-26', 'Session by the Principal 2025–26', 'Academics', '2025-26', 4],
  ['budget-session-2025-26', 'Budget Session 2025–26', 'Industry & EDI', '2025-26', 4],
  ['infinity-fest-2025-26', 'Infinity Management Fest 2025–26', 'Management Fests', '2025-26', 10],
  ['bia-masterclass-2025-26', 'BIA Masterclass: Data Science & Artificial Intelligence 2025–26', 'Industry & EDI', '2025-26', 4],
  ['sahaya-2025-26', 'Sahaya 2025–26', 'NSS & Outreach', '2025-26', 3],
  ['career-opportunity-2025-26', 'Career Opportunity Session 2025–26', 'Placements', '2025-26', 4],
  ['bba-freshers-2025-26', 'BBA Freshers 2025–26', 'Campus Life', '2025-26', 10],
  ['batch-ceremony-2025-26', 'Batch Ceremony 2025–26', 'Campus Life', '2025-26', 6],
  ['b-plan-2025-26', 'B-Plan Session 2025–26', 'Industry & EDI', '2025-26', 8],
  ['nasha-mukti-2025-26', 'Nasha Mukti Session 2025–26', 'NSS & Outreach', '2025-26', 5],
  ['mylogic-session-2025-26', 'Session by Mylogic 2025–26', 'Industry & EDI', '2025-26', 5],
  ['nss-day-2025-26', 'NSS Day 2025–26', 'NSS & Outreach', '2025-26', 5],
  ['eduplant-session-2025-26', 'Eduplant Session 2025–26', 'Industry & EDI', '2025-26', 5],
  ['cms-orientation-2025-26', 'CMS Orientation 2025–26', 'Academics', '2025-26', 7],
  ['ca-session-2025-26', 'Session by a Chartered Accountant 2025–26', 'Industry & EDI', '2025-26', 4],
  ['library-day-2025-26', 'Library Day 2025–26', 'Academics', '2025-26', 4],
  ['neev-bba-orientation-2025-26', 'Neev: BBA Orientation by Seniors 2025–26', 'Academics', '2025-26', 7],
  ['nss-awards', 'NSS Awards', 'NSS & Outreach', null, 7],
  ['college-activities', 'College Activities', 'Campus Life', null, 8],
  ['nss-camp-2024-25', 'NSS Camp 2024–25', 'NSS & Outreach', '2024-25', 12],
  ['sports-2024-25', 'Sports 2024–25', 'Campus Life', '2024-25', 9],
  ['womens-cricket-2024-25', "Women's Cricket 2024–25", 'Campus Life', '2024-25', 3],
  ['university-blue-2024-25', 'University Blue 2024–25', 'Campus Life', '2024-25', 2],
  ['motilal-oswal-investment-2024-25', 'New Age Investment Session by Motilal Oswal 2024–25', 'Industry & EDI', '2024-25', 3],
  ['soft-skills-2024-25', 'Motivation & Soft Skills Session 2024–25', 'Placements', '2024-25', 4],
  ['marketing-presentation-2024-25', 'Marketing Presentation 2024–25', 'Academics', '2024-25', 3],
  ['fest-awards-2024-25', 'Fest Awards 2024–25', 'Management Fests', '2024-25', 7],
  ['cna-2024-25', 'Current News Awareness (CNA) 2024–25', 'Academics', '2024-25', 9],
  ['connect-to-career-2024-25', 'Connect to Career: Campus Placement Drive 2024–25', 'Placements', '2024-25', 5],
  ['resume-writing-2024-25', 'Resume Writing Session 2024–25', 'Placements', '2024-25', 3],
  ['entrepreneurial-talks-2024-25', 'Entrepreneurial Talks 2024–25', 'Industry & EDI', '2024-25', 3],
  ['budget-session-2024-25', 'Budget Session 2024–25', 'Industry & EDI', '2024-25', 4],
  ['infinity-fest-2024-25', 'Infinity Management Fest 2024–25', 'Management Fests', '2024-25', 8],
  ['sahaya-2024-25', 'Sahaya 2024–25', 'NSS & Outreach', '2024-25', 4],
  ['orion-team-2024-25', 'Orion Team 2024–25', 'Campus Life', '2024-25', 3],
  ['esparanza-2024-25', 'Esparanza 2024–25', 'Campus Life', '2024-25', 5],
  ['tally-awareness-2024-25', 'Tally Awareness Session 2024–25', 'Industry & EDI', '2024-25', 5],
  ['industrial-visit-2024-25', 'BBA Industrial Visit 2024–25', 'Industry & EDI', '2024-25', 4],
  ['cms-orientation-2024-25', 'CMS Orientation 2024–25', 'Academics', '2024-25', 4],
  ['bba-orientation-2024-25', 'BBA Orientation by Seniors 2024–25', 'Academics', '2024-25', 5],
];

// Albums the website had before this collection, each with a few of the same photos.
// In the order of their stored ids, which end in 11 to 22.
const FIRST_IMPORT_PATH = '/images/client/albums/';
const FIRST_IMPORT_SLUGS = [
  'bba-orientation-2026-27', 'bba-freshers-2026-27', 'b-plan-2026-27', 'basha-fusion-2026-27', 'sports-2026-27',
  'neev-bba-orientation-2025-26', 'infinity-fest-2025-26', 'achievers-day-2025-26', 'connect-to-career-2024-25',
  'industrial-visit-2024-25', 'motilal-oswal-investment-2024-25', 'press-clippings-2026-27',
];

export const EVENT_ALBUMS: GalleryAlbumWithPhotos[] = EVENT_ALBUM_LIST.map(([slug, title, category, year, photoCount], index) => {
  const number = String(index + 1).padStart(4, '0');
  const firstImport = FIRST_IMPORT_SLUGS.indexOf(slug);
  const id =
    firstImport < 0 ? `22222222-2222-4222-8222-22223333${number}` : `22222222-2222-4222-8222-2222222222${firstImport + 11}`;
  const photos = Array.from({ length: photoCount }, (_, i) => ({
    id: `99999999-9999-4999-8999-9999${number}${String(i + 1).padStart(4, '0')}`,
    album_id: id,
    image_url: `/images/events/${slug}/${i + 1}.webp`,
    caption: null,
    sort_order: i + 1,
  }));
  return {
    id,
    slug,
    title,
    category,
    event_date: year,
    description: null,
    cover_image_url: photos[0].image_url,
    sort_order: index + 1,
    is_active: true,
    photos,
  };
});

/**
 * Combines stored albums with the event albums: albums staff created or changed come first,
 * then the event albums, then older ones. First-import albums staff removed stay removed.
 */
export function withEventAlbums(stored: GalleryAlbumWithPhotos[], olderSlugs: string[]): GalleryAlbumWithPhotos[] {
  const isUnchangedImport = (album: GalleryAlbumWithPhotos): boolean =>
    FIRST_IMPORT_SLUGS.includes(album.slug) &&
    [album.cover_image_url, ...album.photos.map(({ image_url }) => image_url)].every((url) => url.startsWith(FIRST_IMPORT_PATH));
  const kept = stored.filter((album) => !isUnchangedImport(album));
  const keptSlugs = new Set(kept.map(({ slug }) => slug));
  const storedSlugs = new Set(stored.map(({ slug }) => slug));
  const events = EVENT_ALBUMS.filter(
    ({ slug }) => !keptSlugs.has(slug) && (storedSlugs.has(slug) || !FIRST_IMPORT_SLUGS.includes(slug)),
  );
  const isOlder = ({ slug }: GalleryAlbumWithPhotos): boolean => olderSlugs.includes(slug);
  return [...kept.filter((album) => !isOlder(album)), ...events, ...kept.filter(isOlder)];
}
