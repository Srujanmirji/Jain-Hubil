'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

export function HomeScrollChoreography({ children }: { children: ReactNode }) {
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      // 1. Razor-thin Golden Yellow scroll progress indicator across the homepage
      const progressBar = rootRef.current?.querySelector<HTMLElement>('[data-gsap-progress]');
      if (progressBar) {
        gsap.fromTo(
          progressBar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: rootRef.current,
              start: 'top top',
              end: 'bottom bottom',
              scrub: 0.15,
            },
          },
        );
      }

      // 2. Refined Hero Scroll Depth (smooth scrubbed scale + lift out of THE BUSINESS OF TOMORROW.)
      const heroSection = rootRef.current?.querySelector<HTMLElement>('.jgi-hero');
      const heroMedia = rootRef.current?.querySelector<HTMLElement>('.jgi-hero-photo');
      const heroPlate = rootRef.current?.querySelector<HTMLElement>('.jgi-hero-plate');
      if (heroSection && heroMedia) {
        gsap.fromTo(
          heroMedia,
          { yPercent: 0, scale: 1 },
          {
            yPercent: 16,
            scale: 1.09,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSection,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.45,
            },
          },
        );
      }
      if (heroSection && heroPlate) {
        gsap.fromTo(
          heroPlate,
          { y: 0, opacity: 1 },
          {
            y: -46,
            opacity: 0.3,
            ease: 'none',
            scrollTrigger: {
              trigger: heroSection,
              start: 'top top',
              end: 'bottom top',
              scrub: 0.45,
            },
          },
        );
      }

      // 3. Scrubbed Editorial Photo Parallax (scale 1.12 -> 1 + gentle vertical parallax continuously on scroll)
      const photos = gsap.utils.toArray<HTMLElement>('[data-gsap-photo]');
      for (const el of photos) {
        const img = el.querySelector('img');
        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.12, yPercent: -5 },
            {
              scale: 1,
              yPercent: 5,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.55,
              },
            },
          );
        }
      }

      // 4. Scrubbed Royal Cobalt accent hairline + staggered lift on VALUE ENHANCEMENT PROGRAMMES.
      const vepSection = rootRef.current?.querySelector<HTMLElement>('[data-gsap-vep-section]');
      const vepBar = rootRef.current?.querySelector<HTMLElement>('[data-gsap-vep-bar]');
      const vepItems = gsap.utils.toArray<HTMLElement>('.jgi-vep-list li');
      if (vepSection && vepBar) {
        gsap.fromTo(
          vepBar,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: vepSection,
              start: 'top 82%',
              end: 'center 40%',
              scrub: 0.45,
            },
          },
        );
      }
      if (vepItems.length) {
        gsap.fromTo(
          vepItems,
          { y: 20, opacity: 0.85 },
          {
            y: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: '.jgi-vep-list',
              start: 'top 86%',
              once: true,
            },
          },
        );
      }

      // 5. Expressive headline lift reveals (always legible >= 0.9 opacity)
      const headlines = gsap.utils.toArray<HTMLElement>('[data-gsap-headline]');
      for (const el of headlines) {
        gsap.fromTo(
          el,
          { y: 18, opacity: 0.9 },
          {
            y: 0,
            opacity: 1,
            duration: 0.75,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: el,
              start: 'top 88%',
              once: true,
            },
          },
        );
      }

      // 6. Oversized stat count-up (03, 6, 3)
      const statNodes = gsap.utils.toArray<HTMLElement>('[data-gsap-count]');
      for (const el of statNodes) {
        const target = Number(el.dataset.gsapCount ?? '0');
        const pad = Number(el.dataset.gsapPad ?? '0');
        if (!Number.isFinite(target) || target <= 0) continue;
        const counter = { val: 0 };
        gsap.to(counter, {
          val: target,
          duration: 0.95,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
          onUpdate: () => {
            const rounded = Math.round(counter.val);
            el.textContent = pad > 0 ? String(rounded).padStart(pad, '0') : String(rounded);
          },
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      <div
        data-gsap-progress
        aria-hidden="true"
        className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2px] origin-left bg-jain-cta"
        style={{ transform: 'scaleX(0)' }}
      />
      {children}
    </div>
  );
}
