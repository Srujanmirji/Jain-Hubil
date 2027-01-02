import React from 'react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import { HeroSection } from '@/components/home/HeroSection';
import { SEED_DATA } from '@/data/seed';

const AUTO_SCROLL_MS = 6500;
const currentPhoto = () =>
  screen.getAllByRole('button', { name: /^Show photo/ }).findIndex((dot) => dot.hasAttribute('aria-current'));

describe('Homepage hero photos', () => {
  afterEach(() => vi.useRealTimers());

  it('moves with the arrows and dots, wrapping at both ends', () => {
    render(<HeroSection hero={SEED_DATA.siteSettings.hero} />);
    const last = screen.getAllByRole('button', { name: /^Show photo/ }).length - 1;

    fireEvent.click(screen.getByRole('button', { name: 'Previous photo' }));
    expect(currentPhoto()).toBe(last);
    fireEvent.click(screen.getByRole('button', { name: 'Next photo' }));
    expect(currentPhoto()).toBe(0);
    fireEvent.click(screen.getByRole('button', { name: /^Show photo 3 of/ }));
    expect(currentPhoto()).toBe(2);
    expect(screen.queryByText(/campus film/i)).not.toBeInTheDocument();
  });

  it('scrolls by itself and waits while the controls are in use', () => {
    vi.useFakeTimers();
    render(<HeroSection hero={SEED_DATA.siteSettings.hero} />);
    const controls = screen.getByRole('group', { name: 'Hero photos' });

    act(() => void vi.advanceTimersByTime(AUTO_SCROLL_MS));
    expect(currentPhoto()).toBe(1);
    fireEvent.mouseEnter(controls);
    act(() => void vi.advanceTimersByTime(AUTO_SCROLL_MS * 2));
    expect(currentPhoto()).toBe(1);
    fireEvent.mouseLeave(controls);
    act(() => void vi.advanceTimersByTime(AUTO_SCROLL_MS));
    expect(currentPhoto()).toBe(2);
  });
});
