'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowDown, ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { HeroSettings } from '@/types/database';

interface HeroSlide {
  src: string;
  title: string;
  focus: string;
  /** Tall photo: on wide screens it fills the right side instead of being cropped to full width. */
  isTall?: boolean;
  /** Pale photo: darkened so the white headline stays readable. */
  isBright?: boolean;
}

const CAMPUS_SLIDES: HeroSlide[] = [
  {
    src: '/images/client/highlights/campus-group.jpg',
    title: 'BBA students at the JAIN College, Hubballi campus entrance',
    focus: 'center 42%',
  },
  {
    src: '/images/hero/nss-state-award.webp',
    title: 'JAIN College, Hubballi receiving the NSS State Award for 2020–21',
    focus: '22% 40%',
    isBright: true,
  },
  {
    src: '/images/hero/womens-cricket-2024-25.webp',
    title: "Women's cricket player from JAIN College, Hubballi on the ground, 2024–25",
    focus: 'center 30%',
    isTall: true,
  },
  {
    src: '/images/hero/university-blue-2024-25.webp',
    title: 'University Blue athlete from JAIN College, Hubballi holding the Karnatak University, Dharwad placard, 2024–25',
    focus: 'center 3%',
    isTall: true,
  },
  {
    src: '/images/hero/nss-award.webp',
    title: 'JAIN College, Hubballi honoured at the Karnatak University, Dharwad NSS awards',
    focus: 'center 22%',
  },
  {
    src: '/images/hero/college-batch-2025-26.webp',
    title: 'Students at the JAIN College, Hubballi entrance, 2025–26',
    focus: 'center 45%',
  },
];

const DEFAULT_BANNERS = [
  '/images/brand/jain-college-banner.jpg',
  '/images/gallery/bba-freshers-meet-prarambh/1.jpg',
];

export function HeroSection({ hero }: { hero: HeroSettings }) {
  const slides: HeroSlide[] =
    hero.heroImageUrl && !DEFAULT_BANNERS.includes(hero.heroImageUrl)
      ? [
          {
            src: hero.heroImageUrl,
            title: 'JAIN College, Hubballi campus',
            focus: 'center 45%',
          },
          ...CAMPUS_SLIDES,
        ]
      : CAMPUS_SLIDES;

  const [index, setIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const saveData =
      typeof navigator !== 'undefined' &&
      'connection' in navigator &&
      Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    setReducedMotion(Boolean(mq?.matches || saveData));
  }, []);

  useEffect(() => {
    if (isPaused || reducedMotion) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [index, isPaused, reducedMotion, slides.length]);

  const slide = slides[index] ?? slides[0];

  function step(offset: number) {
    setIndex((prev) => (prev + offset + slides.length) % slides.length);
  }

  return (
    <section className="jgi-hero" aria-label="BBA at JAIN College, Hubballi">
      <figure className="jgi-hero-photo">
        <Image
          key={slide.src}
          src={slide.src}
          alt={slide.title}
          fill
          sizes="100vw"
          data-bright={slide.isBright || undefined}
          data-tall={slide.isTall || undefined}
          style={{ ['--hero-focus']: slide.focus } as CSSProperties}
          priority={index === 0}
        />
        <figcaption className="sr-only" aria-live={isPaused ? 'polite' : 'off'}>
          {slide.title}
        </figcaption>
      </figure>

      <div className="jgi-wrap jgi-hero-wrap">
        <div className="jgi-hero-plate">
          <p className="jgi-eyebrow-bar">BBA at JAIN College, Hubballi</p>
          <h1 className="jgi-hero-title">
            THE
            <br />
            BUSINESS
            <br />
            OF TOMORROW<span className="jgi-dot" aria-hidden="true">.</span>
          </h1>
          <div className="jgi-hero-actions">
            <Link href="/bba" className="jgi-button">
              <span>Explore BBA</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="jgi-hero-footer">
          <a href="#programme-experience" className="jgi-hero-scroll">
            <span>Scroll down</span>
            <ArrowDown size={15} aria-hidden="true" />
          </a>

          {/* Auto-scroll waits while someone is using the arrows or dots. */}
          <div
            className="jgi-hero-controls"
            role="group"
            aria-label="Hero photos"
            onMouseEnter={() => setIsPaused(true)}
            onMouseLeave={() => setIsPaused(false)}
            onFocus={(event) => {
              if (event.target.matches(':focus-visible')) setIsPaused(true);
            }}
            onBlur={() => setIsPaused(false)}
          >
            <button type="button" className="jgi-hero-arrow" aria-label="Previous photo" onClick={() => step(-1)}>
              <ChevronLeft size={20} aria-hidden="true" />
            </button>
            {slides.map((item, i) => (
              <button
                key={item.src}
                type="button"
                className="jgi-hero-dot"
                aria-label={`Show photo ${i + 1} of ${slides.length}`}
                aria-current={i === index || undefined}
                onClick={() => setIndex(i)}
              />
            ))}
            <button type="button" className="jgi-hero-arrow" aria-label="Next photo" onClick={() => step(1)}>
              <ChevronRight size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
