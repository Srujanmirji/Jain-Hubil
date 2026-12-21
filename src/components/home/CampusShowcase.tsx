'use client';

import { useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { GalleryAlbumWithPhotos } from '@/types/database';

export function CampusShowcase({ albums }: { albums: GalleryAlbumWithPhotos[] }) {
  const items = albums
    .filter((album) => album.cover_image_url || album.photos[0]?.image_url)
    .slice(0, 6);

  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const scrollTrackRef = useRef<HTMLDivElement>(null);
  const dragStartX = useRef<number | null>(null);

  const [index, setIndex] = useState(0);
  const [scrubProgress, setScrubProgress] = useState<number | null>(null);

  const total = items.length;

  useEffect(() => {
    if (
      typeof window === 'undefined' ||
      typeof window.matchMedia !== 'function' ||
      total <= 1
    ) {
      return;
    }

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      const section = sectionRef.current;
      const viewport = viewportRef.current;
      const scrollTrack = scrollTrackRef.current;
      if (!section || !viewport || !scrollTrack) return;

      // Scrubbed horizontal filmstrip glide without pin: true (zero pin-spacer, zero blank gap)
      gsap.fromTo(
        scrollTrack,
        { x: 0 },
        {
          x: () => {
            const overflow = scrollTrack.scrollWidth - viewport.clientWidth;
            return overflow > 0 ? -Math.min(overflow * 0.52, viewport.clientWidth * 1.1) : 0;
          },
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              setScrubProgress(self.progress);
            },
          },
        },
      );
    }, sectionRef);

    return () => ctx.revert();
  }, [total]);

  if (!total) return null;

  const current = items[index] ?? items[0];
  const manualProgress = ((index + 1) / total) * 100;
  const displayProgress =
    scrubProgress !== null && index === 0
      ? Math.max(16, Math.min(100, scrubProgress * 100))
      : manualProgress;

  function step(delta: number) {
    setIndex((prev) => (prev + delta + total) % total);
  }

  return (
    <section
      ref={sectionRef}
      data-chapter="4"
      id="notices"
      className="jgi-chapter jgi-chapter-night overflow-hidden"
      aria-labelledby="campus-home"
    >
      <div className="jgi-wrap grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4" data-gsap-headline>
          <h2 id="campus-home">
            Beyond
            <br />
            the classroom<span className="jgi-dot" aria-hidden="true">.</span>
          </h2>
          <p>
            A vibrant campus life with student clubs, management fests,
            events and real-world exposure that shapes well-rounded business
            leaders.
          </p>
          <Link className="jgi-light-link mt-4" href="/campus-life#gallery">
            Browse the photo gallery <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <div className="lg:col-span-8">
          <div
            className="relative select-none"
            onPointerDown={(e) => {
              dragStartX.current = e.clientX;
            }}
            onPointerUp={(e) => {
              if (dragStartX.current === null) return;
              const dx = e.clientX - dragStartX.current;
              dragStartX.current = null;
              if (Math.abs(dx) > 40) {
                step(dx < 0 ? 1 : -1);
              }
            }}
            onPointerCancel={() => {
              dragStartX.current = null;
            }}
          >
            <div ref={viewportRef} className="relative overflow-hidden">
              {/* Outer track: GSAP scroll-scrubbed horizontal glide (no pin) */}
              <div ref={scrollTrackRef} className="will-change-transform">
                {/* Inner track: Interactive prev/next & swipe offset */}
                <div
                  className="flex gap-4 will-change-transform"
                  style={{
                    transform: `translate3d(-${index * 68}%, 0, 0)`,
                    transition: 'transform 520ms cubic-bezier(0.22, 1, 0.36, 1)',
                  }}
                >
                  {items.map((album, idx) => {
                    const imgSrc = album.cover_image_url || album.photos[0]?.image_url;
                    return (
                      <Link
                        key={album.id}
                        href={`/campus-life#${album.slug}`}
                        className="group relative aspect-[16/10] w-[82%] shrink-0 overflow-hidden bg-jain-secondary sm:w-[72%] lg:w-[68%]"
                      >
                        <Image
                          src={imgSrc}
                          alt={album.title}
                          fill
                          priority={idx < 2}
                          sizes="(max-width: 640px) 82vw, (max-width: 1024px) 72vw, 46vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                          draggable={false}
                        />
                        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-jain-navy/85 via-jain-navy/35 to-transparent px-4 pb-3 pt-10">
                          <span className="text-xs font-bold tracking-wide text-white">
                            {album.title}
                          </span>
                        </div>
                      </Link>
                    );
                  })}
                </div>
              </div>

              <button
                type="button"
                onClick={() => step(-1)}
                aria-label="Previous campus event"
                className="absolute left-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-jain-navy/75 text-white transition hover:border-jain-cta hover:text-jain-cta cursor-pointer"
              >
                <ArrowLeft size={18} aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => step(1)}
                aria-label="Next campus event"
                className="absolute right-3 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/30 bg-jain-navy/75 text-white transition hover:border-jain-cta hover:text-jain-cta cursor-pointer"
              >
                <ArrowRight size={18} aria-hidden="true" />
              </button>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-4">
              <Link
                href={`/campus-life#${current.slug}`}
                className="text-sm font-bold text-white transition hover:text-jain-cta hover:underline"
              >
                {current.title}
              </Link>

              <div className="flex items-center gap-3">
                <span className="font-display text-sm font-bold tracking-widest text-jain-powder">
                  {String(index + 1).padStart(2, '0')} / {String(total).padStart(2, '0')}
                </span>
                <div className="relative h-0.5 w-28 rounded-full bg-white/20" aria-hidden="true">
                  <div
                    className="relative h-full rounded-full bg-jain-cta transition-all duration-200"
                    style={{ width: `${displayProgress}%` }}
                  >
                    <span className="absolute -right-1.5 top-1/2 h-2.5 w-2.5 -translate-y-1/2 rounded-full bg-white" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
