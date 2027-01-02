'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowDown,
  ArrowRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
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
    focus: 'center 12%',
    isTall: true,
  },
  {
    src: '/images/hero/nss-award.webp',
    title: 'JAIN College, Hubballi honoured at the Karnatak University, Dharwad NSS awards',
    focus: 'center 40%',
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

export function HeroSection({
  hero,
  videoSrc,
}: {
  hero: HeroSettings;
  videoSrc?: string;
}) {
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

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [progress, setProgress] = useState(33);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia?.('(prefers-reduced-motion: reduce)');
    const saveData =
      typeof navigator !== 'undefined' &&
      'connection' in navigator &&
      Boolean((navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData);
    const shouldReduce = Boolean(mq?.matches || saveData);
    setReducedMotion(shouldReduce);
    if (shouldReduce) setIsPlaying(false);
  }, []);

  useEffect(() => {
    if (videoSrc) return;
    setProgress(((index + 1) / slides.length) * 100);
    if (!isPlaying || reducedMotion) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [index, isPlaying, reducedMotion, slides.length, videoSrc]);

  const slide = slides[index] ?? slides[0];

  function togglePlay() {
    if (videoSrc && videoRef.current) {
      if (videoRef.current.paused) {
        void videoRef.current.play();
        setIsPlaying(true);
      } else {
        videoRef.current.pause();
        setIsPlaying(false);
      }
      return;
    }
    setIsPlaying((prev) => !prev);
  }

  function toggleMute() {
    if (videoSrc && videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
      return;
    }
    setIsMuted((prev) => !prev);
  }

  return (
    <section className="jgi-hero" aria-label="BBA at JAIN College, Hubballi">
      <figure className="jgi-hero-photo">
        {videoSrc && !reducedMotion ? (
          <video
            ref={videoRef}
            autoPlay
            muted={isMuted}
            loop
            playsInline
            poster={slide.src}
            onTimeUpdate={(event) => {
              const el = event.currentTarget;
              if (el.duration > 0) {
                setProgress((el.currentTime / el.duration) * 100);
              }
            }}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        ) : (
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
        )}
        <figcaption className="sr-only" aria-live="polite">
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

          <div className="jgi-hero-controls" role="group" aria-label="Campus film controls">
            <span className="text-xs font-semibold tracking-wider text-jain-powder">
              Campus film
            </span>
            <div className="jgi-hero-progress-track" aria-hidden="true">
              <div
                className="jgi-hero-progress-fill"
                style={{ width: `${Math.max(12, Math.min(100, progress))}%` }}
              />
            </div>
            <button
              type="button"
              className="jgi-hero-ctrl-btn"
              aria-label={isPlaying ? 'Pause campus film' : 'Play campus film'}
              onClick={togglePlay}
            >
              {isPlaying ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
            </button>
            <button
              type="button"
              className="jgi-hero-ctrl-btn"
              aria-label={isMuted ? 'Unmute campus film' : 'Mute campus film'}
              onClick={toggleMute}
            >
              {isMuted ? <VolumeX size={15} aria-hidden="true" /> : <Volume2 size={15} aria-hidden="true" />}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
