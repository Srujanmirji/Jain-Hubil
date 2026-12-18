'use client';

import type { ReactNode } from 'react';
import { useReducedMotion } from 'motion/react';

export interface InfiniteMarqueeProps {
  children: ReactNode;
  speedSeconds?: number;
  direction?: 'left' | 'right';
  pauseOnHover?: boolean;
  className?: string;
}

export function InfiniteMarquee({
  children,
  speedSeconds = 28,
  direction = 'left',
  pauseOnHover = true,
  className = '',
}: InfiniteMarqueeProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return (
      <div className={`flex flex-wrap items-center justify-center gap-6 ${className}`.trim()}>
        {children}
      </div>
    );
  }

  const animationName = direction === 'left' ? 'marquee-scroll' : 'marquee-scroll-reverse';

  return (
    <div className={`overflow-hidden ${className}`.trim()}>
      <div
        className={`flex w-max items-center ${
          pauseOnHover ? 'hover:[animation-play-state:paused]' : ''
        }`.trim()}
        style={{
          animation: `${animationName} ${speedSeconds}s linear infinite`,
        }}
      >
        <div className="flex shrink-0 items-center gap-8 pr-8">{children}</div>
        <div className="flex shrink-0 items-center gap-8 pr-8" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
