'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  Volume2,
  VolumeX,
} from 'lucide-react';
import type { HeroSettings } from '@/types/database';

const CAMPUS_SLIDES = [
  {
    src: '/images/client/highlights/campus-group.jpg',
    title: 'BBA students at the JAIN College, Hubli campus entrance',
  },
  {
    src: '/images/client/albums/infinity-fest-2025-26/photo-3.jpg',
    title: 'Students presenting at Infinity Management Fest, 2025–26',
  },
  {
    src: '/images/client/highlights/cavalcade-valedictory.jpg',
    title: 'Cavalcade valedictory at JAIN College, Hubli',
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
  const slides =
    hero.heroImageUrl && !DEFAULT_BANNERS.includes(hero.heroImageUrl)
      ? [
          {
            src: hero.heroImageUrl,
            title: 'JAIN College, Hubli campus',
          },
          ...CAMPUS_SLIDES.filter((item) => item.src !== hero.heroImageUrl),
        ]
      : CAMPUS_SLIDES;

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [index, setIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [hovered, setHovered] = useState(false);
  const showVideo = Boolean(videoSrc && !reducedMotion);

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
    if (showVideo) return;
    if (!isPlaying || hovered) return;
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % slides.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [index, isPlaying, hovered, slides.length, showVideo]);

  const slide = slides[index] ?? slides[0];

  function togglePlay() {
    if (showVideo && videoRef.current) {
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

  function changeSlide(offset: number) {
    setIndex((current) => (current + offset + slides.length) % slides.length);
  }

  function toggleMute() {
    if (showVideo && videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(videoRef.current.muted);
      return;
    }
    setIsMuted((prev) => !prev);
  }

  return (
    <section className="jgi-hero" aria-label="BBA at JAIN College, Hubli">
      <figure className="jgi-hero-photo" onMouseEnter={() => setHovered(true)} onMouseLeave={() => setHovered(false)}>
        {showVideo ? (
          <video
            ref={videoRef}
            autoPlay
            muted={isMuted}
            loop
            playsInline
            poster={slide.src}
          >
            <source src={videoSrc} type="video/mp4" />
          </video>
        ) : (
          slides.map((item, slideIndex) => (
            <Image
              key={item.src}
              src={item.src}
              alt={slideIndex === index ? item.title : ''}
              aria-hidden={slideIndex !== index}
              className={slideIndex === index ? 'jgi-hero-slide is-active' : 'jgi-hero-slide'}
              fill
              sizes="100vw"
              priority={slideIndex === 0}
              loading={slideIndex === 0 ? undefined : 'eager'}
            />
          ))
        )}
        <figcaption className="sr-only" aria-live={isPlaying ? 'off' : 'polite'}>
          {slide.title}
        </figcaption>
      </figure>

      <div className="jgi-hero-controls" role="group" aria-label={showVideo ? 'Campus film controls' : 'Campus slideshow controls'}>
        {!showVideo && (
          <button type="button" className="jgi-hero-ctrl-btn" aria-label="Previous image" onClick={() => changeSlide(-1)}>
            <ChevronLeft size={20} aria-hidden="true" />
          </button>
        )}
        <span className="text-sm font-semibold text-jain-powder" aria-label={showVideo ? 'Campus film' : 'Current image'}>
          {showVideo ? 'Campus film' : `${index + 1} / ${slides.length}`}
        </span>
        <button type="button" className="jgi-hero-ctrl-btn"
          aria-label={isPlaying ? (showVideo ? 'Pause campus film' : 'Pause slideshow') : (showVideo ? 'Play campus film' : 'Play slideshow')}
          onClick={togglePlay}
        >
          {isPlaying ? <Pause size={18} aria-hidden="true" /> : <Play size={18} aria-hidden="true" />}
        </button>
        {showVideo ? (
          <button type="button" className="jgi-hero-ctrl-btn" aria-label={isMuted ? 'Unmute campus film' : 'Mute campus film'} onClick={toggleMute}>
            {isMuted ? <VolumeX size={18} aria-hidden="true" /> : <Volume2 size={18} aria-hidden="true" />}
          </button>
        ) : (
          <button type="button" className="jgi-hero-ctrl-btn" aria-label="Next image" onClick={() => changeSlide(1)}>
            <ChevronRight size={20} aria-hidden="true" />
          </button>
        )}
      </div>

      <div className="jgi-wrap jgi-hero-wrap">
        <div className="jgi-hero-plate">
          <p className="jgi-eyebrow-bar">BBA at JAIN College, Hubli</p>
          <h1 className="jgi-hero-title">
            THE BUSINESS OF TOMORROW<span className="jgi-dot" aria-hidden="true">.</span>
          </h1>
          <div className="jgi-hero-actions">
            <Link href="/bba" className="jgi-button">
              <span>Explore BBA</span>
              <ArrowRight size={18} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
