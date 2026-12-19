'use client';

import { useRef, type CSSProperties, type ReactNode } from 'react';
import { useInView } from 'motion/react';

export interface RevealProps {
  children: ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  delay?: number;
  duration?: number;
  distance?: number;
  /** Use a fade without translation for photographs. */
  mask?: boolean;
  className?: string;
}

export function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.4,
  distance = 16,
  mask = false,
  className,
}: RevealProps) {
  const wrapper = useRef<HTMLDivElement>(null);
  const seen = useInView(wrapper, { once: true, amount: 0.15 });
  const movement = Math.min(distance, 16);
  const offset = {
    up: [0, movement],
    down: [0, -movement],
    left: [movement, 0],
    right: [-movement, 0],
    none: [0, 0],
  }[direction];
  const style = {
    '--reveal-x': `${mask ? 0 : offset[0]}px`,
    '--reveal-y': `${mask ? 0 : offset[1]}px`,
    '--reveal-duration': `${duration}s`,
    '--reveal-delay': `${delay}s`,
  } as CSSProperties;

  return (
    <div ref={wrapper} data-motion-reveal={seen ? 'visible' : ''} style={style} className={className}>
      {children}
    </div>
  );
}
