'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Download } from 'lucide-react';
import type { HeroSettings, NoticeEvent, StatItem } from '@/types/database';
import { useEnquiryDrawer } from '@/components/layout/SiteShell';

export interface HeroSectionProps {
  hero: HeroSettings;
  stats: StatItem[];
  pinnedNotice?: NoticeEvent;
}

export function HeroSection({ hero, stats, pinnedNotice }: HeroSectionProps) {
  const { openEnquiryDrawer } = useEnquiryDrawer();
  const imageSrc = hero.heroImageUrl || '/images/gallery/bba-freshers-meet-prarambh/1.jpg';
  const headline = hero.headline === 'Shape Your Management Career with the'
    ? hero.highlightText
    : [hero.headline, hero.highlightText].filter(Boolean).join(' ');

  return (
    <section aria-labelledby="home-heading" className="bg-jain-navy text-white">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-8 py-9 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-12 md:py-14">
          <div className="min-w-0">
            <h1 id="home-heading" className="wrap-break-word font-serif text-4xl leading-tight sm:text-5xl">
              {headline}
            </h1>
            <p className="mt-4 max-w-md text-base leading-relaxed text-blue-100">
              {hero.subheadline}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-3">
              <a
                href={hero.primaryCtaHref}
                onClick={(event) => {
                  if (!event.metaKey && !event.ctrlKey && !event.shiftKey && !event.altKey) {
                    event.preventDefault();
                    openEnquiryDrawer();
                  }
                }}
                className="inline-flex min-h-11 items-center rounded-md bg-jain-cta px-4 py-2 text-sm font-bold text-jain-navy hover:brightness-110"
              >
                {hero.primaryCtaLabel}
              </a>
              <a
                href={hero.secondaryCtaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold underline underline-offset-4 hover:text-jain-cta"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                {hero.secondaryCtaLabel}
              </a>
            </div>
          </div>
          <div className="relative aspect-[3/2] min-w-0 bg-jain-royal">
            <Image
              src={imageSrc}
              alt=""
              fill
              priority
              sizes="(min-width: 80rem) 680px, (min-width: 48rem) 54vw, 94vw"
              className="object-cover"
            />
          </div>
        </div>

        {stats.length > 0 && (
          <dl className="grid grid-cols-2 gap-x-6 gap-y-5 border-t border-white/25 py-6 lg:grid-cols-4">
            {stats.slice(0, 4).map((stat) => (
              <div key={stat.label} className="min-w-0">
                <dt className="text-sm text-blue-100">{stat.label}</dt>
                <dd className="mt-1 font-semibold text-white">{stat.value}</dd>
                {stat.sublabel && <dd className="mt-1 text-sm text-blue-100">{stat.sublabel}</dd>}
              </div>
            ))}
          </dl>
        )}

        {pinnedNotice && (
          <div className="flex flex-wrap items-center gap-x-4 border-t border-white/25 py-2 text-sm">
            <p>{pinnedNotice.title}</p>
            <Link
              href={pinnedNotice.link_url || '/admissions'}
              className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-jain-cta"
              aria-label={`Read notice: ${pinnedNotice.title}`}
            >
              Read notice
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
