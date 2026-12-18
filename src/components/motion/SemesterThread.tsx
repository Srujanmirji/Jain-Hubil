'use client';

import { useEffect, useRef, useState } from 'react';
import { chapterAt, scrollProgress } from './semester-thread';

/**
 * Scroll progress drawn as six semesters. Chapters are the elements marked
 * `data-chapter` on the page. Decorative only, so it is hidden from assistive tech.
 * Reduced motion: the thread is drawn in full and does not animate.
 */
export function SemesterThread() {
  const root = useRef<HTMLDivElement>(null);
  const [chapter, setChapter] = useState(1);
  const [total, setTotal] = useState(6);

  useEffect(() => {
    const chapters = Array.from(
      document.querySelectorAll<HTMLElement>('[data-chapter]'),
    );
    if (chapters.length === 0) return;
    setTotal(chapters.length);
    const reduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    let frame = 0;

    const update = () => {
      frame = 0;
      const doc = document.documentElement;
      const progress = reduced
        ? 1
        : scrollProgress(window.scrollY, doc.scrollHeight - window.innerHeight);
      root.current?.style.setProperty('--p', String(progress));
      root.current?.setAttribute(
        'data-scrolled',
        String(window.scrollY > window.innerHeight * 0.5),
      );
      setChapter(
        chapterAt(
          chapters.map((node) => node.getBoundingClientRect().top),
          window.innerHeight * 0.4,
        ),
      );
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return (
    <div ref={root} className="jgi-thread" aria-hidden="true">
      <span className="jgi-thread-fill" />
      <span className="jgi-thread-label">
        Semester {chapter} of {total}
      </span>
    </div>
  );
}
