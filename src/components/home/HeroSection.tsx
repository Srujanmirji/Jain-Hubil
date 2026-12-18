'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, Download, Sparkles } from 'lucide-react';
import type { HeroSettings, NoticeEvent, StatItem } from '@/types/database';
import { useEnquiryDrawer } from '@/components/layout/SiteShell';
import { Reveal } from '@/components/motion/Reveal';

export interface HeroSectionProps {
  hero: HeroSettings;
  stats: StatItem[];
  pinnedNotice?: NoticeEvent;
}

export function HeroSection({ hero, stats, pinnedNotice }: HeroSectionProps) {
  const { openEnquiryDrawer } = useEnquiryDrawer();
  const backgroundSrc = hero.heroImageUrl || '/images/facilities/corporate-bba.jpg';

  return (
    <section
      aria-label="JAIN College Hubli BBA Hero"
      className="relative overflow-hidden bg-jain-navy text-white"
    >
      {/* Full-bleed campus photography + editorial JAIN Blue gradient scrim */}
      <div className="absolute inset-0">
        <Image
          src={backgroundSrc}
          alt="JAIN College Hubli Vidyanagar BBA Campus"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center opacity-35"
        />
        <div
          className="absolute inset-0 bg-gradient-to-br from-jain-navy/95 via-jain-navy/85 to-jain-royal/80"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-jain-bright/25 blur-3xl"
          aria-hidden="true"
        />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-12 pt-14 sm:px-6 lg:px-8 lg:pb-16 lg:pt-20">
        <div className="max-w-4xl">
          <Reveal direction="down" distance={14}>
            <p className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-medium tracking-wide text-blue-100 backdrop-blur-sm sm:text-sm">
              <Sparkles className="h-3.5 w-3.5 text-jain-cta" aria-hidden="true" />
              <span>{hero.badge}</span>
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 font-serif text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              {hero.headline}{' '}
              <span className="italic text-jain-cta">{hero.highlightText}</span>
            </h1>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-blue-100/90 sm:text-lg">
              {hero.subheadline}
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={openEnquiryDrawer}
                className="inline-flex items-center gap-2 rounded-lg bg-jain-cta px-6 py-3.5 text-sm font-bold text-jain-navy shadow-lg shadow-black/20 transition hover:bg-amber-400 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-jain-navy sm:text-base"
              >
                <span>{hero.primaryCtaLabel}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>

              <a
                href={hero.secondaryCtaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-6 py-3.5 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/20 sm:text-base"
              >
                <Download className="h-4 w-4 text-jain-cta" aria-hidden="true" />
                <span>{hero.secondaryCtaLabel}</span>
              </a>
            </div>
          </Reveal>
        </div>

        {/* Above-the-fold 4-stat navy bar */}
        <Reveal delay={0.26}>
          <div className="mt-12 grid grid-cols-1 gap-4 rounded-2xl border border-white/15 bg-jain-navy/85 p-5 shadow-2xl shadow-black/25 backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-white/15">
            {stats.slice(0, 4).map((stat) => (
              <div key={stat.label} className="lg:px-6 first:lg:pl-2 last:lg:pr-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                  {stat.label}
                </p>
                <p className="mt-1 font-serif text-2xl font-bold text-jain-cta">
                  {stat.value}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-blue-100/80">
                  {stat.sublabel}
                </p>
              </div>
            ))}
          </div>
        </Reveal>

        {/* Peeking announcement & scroll-cue strip at bottom edge */}
        <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-xl border border-white/15 bg-white/10 px-5 py-3.5 backdrop-blur-sm sm:flex-row sm:items-center">
          <div className="flex items-center gap-3 text-sm text-blue-50">
            <span className="shrink-0 rounded-full bg-jain-cta px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-jain-navy">
              Latest
            </span>
            {pinnedNotice ? (
              <Link
                href={pinnedNotice.link_url || '/admissions'}
                className="font-medium text-white underline-offset-4 hover:underline"
              >
                {pinnedNotice.title}
              </Link>
            ) : (
              <span>BBA Admissions Open — Vidyanagar Campus, Hubli</span>
            )}
          </div>

          <a
            href="#trust-strip"
            className="inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-blue-200 transition hover:text-jain-cta"
          >
            <span>Explore Campus</span>
            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
