'use client';

import { useRef, type ReactNode } from 'react';
import { motion, useInView, useReducedMotion } from 'motion/react';

export interface RevealProps {
  children: ReactNode;
  direction?: 'up' | 'down' | 'left' | 'right' | 'none';
  delay?: number;
  duration?: number;
  distance?: number;
  /** Unveil with a clip-path wipe instead of a rise. Intended for photographs. */
  mask?: boolean;
  className?: string;
}

const EASE = [0.22, 1, 0.36, 1] as const;

export function Reveal({
  children,
  direction = 'up',
  delay = 0,
  duration = 0.7,
  distance = 24,
  mask = false,
  className,
}: RevealProps) {
  const prefersReducedMotion = useReducedMotion();
  const wrapper = useRef<HTMLDivElement>(null);
  const seen = useInView(wrapper, { once: true, amount: 0.15 });
  // Reduced motion keeps a short fade so the change of state is still visible.
  const movement = prefersReducedMotion ? 0 : Math.min(distance, 32);
  const offset =
    direction === 'up'
      ? { x: 0, y: movement }
      : direction === 'down'
        ? { x: 0, y: -movement }
        : direction === 'left'
          ? { x: movement, y: 0 }
          : direction === 'right'
            ? { x: -movement, y: 0 }
            : { x: 0, y: 0 };
  const transition = {
    duration: prefersReducedMotion ? 0.2 : duration,
    delay: prefersReducedMotion ? 0 : delay,
    ease: EASE,
  };

  if (mask && !prefersReducedMotion) {
    // A clipped element reports zero intersection, so the observed wrapper
    // stays unclipped and the wipe runs on its child.
    return (
      <div ref={wrapper} className={className}>
        <motion.div
          data-motion-reveal=""
          initial={{ clipPath: 'inset(0 0 100% 0)' }}
          animate={{ clipPath: seen ? 'inset(0 0 0% 0)' : 'inset(0 0 100% 0)' }}
          transition={transition}
          style={{ display: 'flex', flexDirection: 'column', height: '100%' }}
        >
          {children}
        </motion.div>
      </div>
    );
  }

  return (
    <motion.div
      ref={wrapper}
      data-motion-reveal=""
      initial={{ opacity: 0, ...offset }}
      animate={seen ? { opacity: 1, x: 0, y: 0 } : { opacity: 0, ...offset }}
      transition={transition}
      className={className}
    >
      {children}
    </motion.div>
  );
}
