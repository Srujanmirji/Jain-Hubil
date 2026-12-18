import { describe, it, expect } from 'vitest';
import {
  chapterAt,
  scrollProgress,
} from '@/components/motion/semester-thread';

describe('semester thread maths', () => {
  it('clamps scroll progress between 0 and 1', () => {
    expect(scrollProgress(-40, 1000)).toBe(0);
    expect(scrollProgress(500, 1000)).toBe(0.5);
    expect(scrollProgress(2000, 1000)).toBe(1);
  });

  it('treats a page that fits the viewport as unscrolled', () => {
    expect(scrollProgress(0, 0)).toBe(0);
    expect(scrollProgress(10, -5)).toBe(0);
  });

  it('picks the last chapter whose top has reached the reading line', () => {
    const tops = [-1200, -300, 90, 700, 1400, 2100];
    expect(chapterAt(tops, 320)).toBe(3);
    expect(chapterAt(tops, 700)).toBe(4);
  });

  it('stays on chapter 1 before any chapter reaches the line', () => {
    expect(chapterAt([500, 1200, 1900], 320)).toBe(1);
  });
});
