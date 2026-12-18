'use client';

import { useState, type ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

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
  const [isPaused, setIsPaused] = useState(false);

  if (prefersReducedMotion) {
    return (
      <div className={`flex flex-wrap items-center justify-center gap-6 ${className}`.trim()}>
        {children}
      </div>
    );
  }

  const animateX = direction === 'left' ? ['0%', '-50%'] : ['-50%', '0%'];

  return (
    <div
      className={`overflow-hidden ${className}`.trim()}
      onMouseEnter={pauseOnHover ? () => setIsPaused(true) : undefined}
      onMouseLeave={pauseOnHover ? () => setIsPaused(false) : undefined}
    >
      <motion.div
        className="flex w-max items-center gap-8"
        animate={isPaused ? undefined : { x: animateX }}
        transition={{
          repeat: Infinity,
          ease: 'linear',
          duration: speedSeconds,
        }}
      >
        <div className="flex shrink-0 items-center gap-8">{children}</div>
        <div className="flex shrink-0 items-center gap-8" aria-hidden="true">
          {children}
        </div>
      </motion.div>
    </div>
  );
}
