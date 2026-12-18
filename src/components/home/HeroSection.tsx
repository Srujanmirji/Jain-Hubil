'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { useEnquiryDrawer } from '@/components/layout/SiteShell';
import type { HeroSettings } from '@/types/database';

// `focus` is the CSS object-position: where the photo keeps its crop when the hero is wider than the image.
const DEFAULT_FOCUS = 'center 72%';

const eventSlides = [
  {
    src: '/images/client/albums/infinity-fest-2025-26/photo-2.jpg',
    title: 'Infinity Management Fest, 2025–26',
    focus: DEFAULT_FOCUS,
  },
  {
    src: '/images/client/highlights/campus-group.jpg',
    title: 'Students at JAIN College, Hubli',
    focus: DEFAULT_FOCUS,
  },
  {
    // Faces sit in the upper third of this photo; the default crop cuts the heads off.
    src: '/images/client/highlights/cavalcade-valedictory.jpg',
    title: 'Cavalcade valedictory at JAIN College',
    focus: 'center 35%',
  },
];

// Seed-data defaults the carousel replaces: only a banner the college uploads itself becomes an extra slide.
const DEFAULT_BANNERS = [
  '/images/brand/jain-college-banner.jpg',
  '/images/gallery/bba-freshers-meet-prarambh/1.jpg',
];
const DEFAULT_APPLY_LABELS = ['apply for bba', 'ask about admissions'];

export function HeroSection({ hero }: { hero: HeroSettings }) {
  const { openEnquiryDrawer } = useEnquiryDrawer();
  const slides =
    hero.heroImageUrl && !DEFAULT_BANNERS.includes(hero.heroImageUrl)
      ? [
          { src: hero.heroImageUrl, title: 'JAIN College banner', focus: DEFAULT_FOCUS },
          ...eventSlides,
        ]
      : eventSlides;
  const [index, setIndex] = useState(0);
  const slide = slides[index] ?? slides[0];
  const isDefaultHeadline =
    hero.headline === 'Shape Your Management Career with the';
  const headline = [isDefaultHeadline ? '' : hero.headline, hero.highlightText]
    .filter(Boolean)
    .join(' ');
  const defaultApply =
    hero.primaryCtaHref === '/admissions#enquiry-form' || !hero.primaryCtaHref;
  const applyLabel =
    !hero.primaryCtaLabel ||
    DEFAULT_APPLY_LABELS.includes(hero.primaryCtaLabel.toLowerCase())
      ? 'Apply Now'
      : hero.primaryCtaLabel;
  const customSecondary =
    hero.secondaryCtaHref &&
    hero.secondaryCtaLabel.toLowerCase() !== 'download brochure';

  function step(delta: number) {
    setIndex((index + delta + slides.length) % slides.length);
  }

  return (
    <section className="jgi-hero" aria-label="BBA at JAIN College">
      <figure className="jgi-hero-photo">
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.title}
          fill
          sizes="100vw"
          style={{ objectPosition: slide.focus }}
          priority={index === 0}
        />
        <figcaption className="sr-only" aria-live="polite">
          {slide.title}
        </figcaption>
      </figure>
      <div className="jgi-wrap jgi-hero-wrap">
        <div className="jgi-hero-plate">
          <p className="jgi-eyebrow">01 · Semester one</p>
          <h1>{headline || 'BBA at JAIN College, Hubli'}</h1>
          <p className="jgi-hero-sub">
            {hero.subheadline.startsWith('A rigorous 3-Year (6-Semester)')
              ? 'Business education. Practical experience.'
              : hero.subheadline}
          </p>
          <div className="jgi-hero-actions">
            {defaultApply ? (
              <button
                type="button"
                className="jgi-button"
                onClick={openEnquiryDrawer}
              >
                {applyLabel}
              </button>
            ) : (
              <Link className="jgi-button" href={hero.primaryCtaHref}>
                {applyLabel}
              </Link>
            )}
            <Link href="/bba">
              Explore BBA <ArrowRight size={20} aria-hidden="true" />
            </Link>
            {customSecondary && (
              <Link href={hero.secondaryCtaHref}>{hero.secondaryCtaLabel}</Link>
            )}
          </div>
        </div>
      </div>
      <div
        className="jgi-carousel"
        role="group"
        aria-label="Campus photo controls"
      >
        <button
          type="button"
          aria-label="Previous photo"
          onClick={() => step(-1)}
        >
          <ArrowLeft size={17} aria-hidden="true" />
        </button>
        {slides.map((item, position) => (
          <button
            type="button"
            key={item.src}
            aria-label={`Show photo ${position + 1}: ${item.title}`}
            aria-current={index === position ? 'true' : undefined}
            onClick={() => setIndex(position)}
          >
            <span />
          </button>
        ))}
        <button type="button" aria-label="Next photo" onClick={() => step(1)}>
          <ArrowRight size={17} aria-hidden="true" />
        </button>
      </div>
    </section>
  );
}
