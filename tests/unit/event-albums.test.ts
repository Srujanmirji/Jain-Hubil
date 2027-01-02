import { describe, expect, it } from 'vitest';
import { EVENT_ALBUMS, withEventAlbums } from '@/data/event-albums';
import { SEED_DATA } from '@/data/seed';

const older = SEED_DATA.galleryAlbums.filter(({ slug }) => !EVENT_ALBUMS.some((album) => album.slug === slug));
const olderSlugs = older.map(({ slug }) => slug);
const firstImport = (slug: string) => {
  const album = EVENT_ALBUMS.find((item) => item.slug === slug)!;
  const url = `/images/client/albums/${slug}/photo-1.jpg`;
  return { ...album, cover_image_url: url, photos: [{ ...album.photos[0], image_url: url }] };
};

describe('event albums', () => {
  it('holds all 334 photos with unique ids, latest year first', () => {
    const photos = EVENT_ALBUMS.flatMap((album) => album.photos);
    expect(photos).toHaveLength(334);
    expect(new Set(photos.map(({ id }) => id)).size).toBe(334);
    expect(new Set(SEED_DATA.galleryAlbums.map(({ id }) => id)).size).toBe(SEED_DATA.galleryAlbums.length);
    const years = EVENT_ALBUMS.flatMap(({ event_date }) => event_date ?? []);
    expect(years).toEqual([...years].sort().reverse());
  });

  it('upgrades first-import albums, leaves removed ones out and puts staff albums first', () => {
    const staff = { ...older[0], id: 'staff', slug: 'new-by-staff' };
    const edited = { ...firstImport('sports-2026-27'), cover_image_url: 'https://example.supabase.co/new.jpg' };
    const slugs = (list: { slug: string }[]) => list.map(({ slug }) => slug);
    const result = withEventAlbums([firstImport('bba-orientation-2026-27'), edited, older[0], staff], olderSlugs);

    expect(slugs(result).slice(0, 2)).toEqual(['sports-2026-27', 'new-by-staff']);
    expect(result[0]).toBe(edited);
    expect(result.find(({ slug }) => slug === 'bba-orientation-2026-27')?.photos).toHaveLength(9);
    expect(slugs(result)).not.toContain('b-plan-2026-27');
    expect(slugs(result).at(-1)).toBe(older[0].slug);
    expect(new Set(slugs(result)).size).toBe(result.length);
  });
});
