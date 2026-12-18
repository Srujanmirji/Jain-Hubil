import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, Sparkles } from 'lucide-react';
import type { GalleryAlbumWithPhotos } from '@/types/database';
import { Reveal } from '@/components/motion/Reveal';

export interface CampusBentoProps {
  albums: GalleryAlbumWithPhotos[];
}

export function CampusBento({ albums }: CampusBentoProps) {
  const bySlug = new Map(albums.map((a) => [a.slug, a]));
  const orientation2627 = bySlug.get('bba-orientation-2026-27') ?? albums[0];
  const bPlan2627 = bySlug.get('b-plan-2026-27') ?? albums[1];
  const connectToCareer = bySlug.get('connect-to-career-2024-25') ?? albums[2];
  const infinityFest = bySlug.get('infinity-fest-2025-26') ?? albums[3];
  const pressClippings = bySlug.get('press-clippings-2026-27') ?? albums[4];

  const tiles = [
    {
      album: orientation2627,
      badge: '2026–27 BBA Cohort',
      spanClass: 'md:col-span-2 md:row-span-2 min-h-[280px] md:min-h-[420px]',
    },
    {
      album: bPlan2627,
      badge: 'Entrepreneurship & B-Plan',
      spanClass: 'min-h-[200px]',
    },
    {
      album: connectToCareer,
      badge: 'Campus Placement Drive',
      spanClass: 'min-h-[200px]',
    },
    {
      album: infinityFest,
      badge: 'Flagship Management Fest',
      spanClass: 'min-h-[200px]',
    },
    {
      album: pressClippings,
      badge: 'Press & Media 2026–27',
      spanClass: 'min-h-[200px]',
    },
  ].filter((t): t is { album: GalleryAlbumWithPhotos; badge: string; spanClass: string } =>
    Boolean(t.album),
  );

  return (
    <section
      aria-labelledby="campus-bento-heading"
      className="bg-jain-ice py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
                Vidyanagar Campus Culture
              </p>
              <h2
                id="campus-bento-heading"
                className="mt-2 font-serif text-3xl font-bold text-jain-navy sm:text-4xl"
              >
                Management Fests, NSS Outreach &amp; Student Leadership
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-700">
                From flagship BBA fests like <span className="font-semibold text-jain-navy">Prudence</span>,{' '}
                <span className="font-semibold text-jain-navy">Cavalcade</span>, and{' '}
                <span className="font-semibold text-jain-navy">Infinity</span> to our state-award-winning
                NSS community camps, Vidyanagar campus life builds real-world leadership.
              </p>
            </div>

            <Link
              href="/campus-life"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-jain-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-jain-royal lg:self-auto"
            >
              <span>Explore Campus Life &amp; Gallery</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-4 md:auto-rows-[205px]">
            {tiles.map(({ album, badge, spanClass }) => (
              <Link
                key={album.id}
                href={`/campus-life#${album.slug}`}
                className={`group relative overflow-hidden rounded-2xl bg-jain-navy shadow-sm ${spanClass}`}
              >
                <Image
                  src={album.cover_image_url}
                  alt={album.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover transition duration-500 group-hover:scale-105"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-jain-navy/95 via-jain-navy/40 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <span className="inline-flex items-center gap-1 rounded-full bg-white/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-jain-cta backdrop-blur-sm">
                    <Sparkles className="h-3 w-3" aria-hidden="true" />
                    {badge}
                  </span>
                  <h3 className="mt-2 font-serif text-lg font-bold leading-snug text-white">
                    {album.title}
                  </h3>
                </div>
              </Link>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
