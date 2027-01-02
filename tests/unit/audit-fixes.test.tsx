import { describe, expect, it, vi } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { SEED_DATA } from '@/data/seed';
import { SemesterCurriculum } from '@/components/bba/SemesterCurriculum';
import { CampusLocationMap } from '@/components/contact/CampusLocationMap';
import { MainNavbar } from '@/components/layout/MainNavbar';
import { publishedText } from '@/lib/published-text';

vi.mock('next/navigation', () => ({
  usePathname: () => '/faculty',
}));

describe('audit fixes', () => {
  it('removes pending-upload notes from text without touching other brackets', () => {
    expect(publishedText('Branding Lab [Official KUD 2025-26 Syllabus Pending Upload]')).toBe('Branding Lab');
    expect(publishedText('Languages [Kannada / Hindi]')).toBe('Languages [Kannada / Hindi]');
  });

  it('lists subjects without internal notes and links to the university syllabus', () => {
    const { container } = render(<SemesterCurriculum semesters={SEED_DATA.bbaSemesters} />);
    for (const numeral of ['I', 'II', 'III', 'IV', 'V', 'VI']) {
      fireEvent.click(screen.getByRole('button', { name: `Semester ${numeral}` }));
      expect(container).not.toHaveTextContent(/pending upload/i);
    }
    expect(screen.getByRole('link', { name: /Official syllabus on the university website/i })).toHaveAttribute(
      'href',
      'https://www.kud.ac.in/neprevised.php',
    );
  });

  it('labels the map cleanly and disables the covered fallback once the map loads', () => {
    render(<CampusLocationMap address="Hubballi" campusName="Hubballi Campus" mapEmbedUrl="" />);
    expect(screen.getByText('Campus Location Map, Hubballi')).toBeInTheDocument();

    const fallbackLink = screen.getByText('Get Directions on Google Maps');
    expect(fallbackLink.closest('[inert]')).toBeNull();
    fireEvent.load(screen.getByTitle('JAIN College Hubballi Campus Map'));
    expect(fallbackLink.closest('[inert]')).not.toBeNull();
  });

  it('marks only one menu as current when two menus share a page', () => {
    const { container } = render(<MainNavbar onApplyClick={() => {}} brochureUrl="" />);
    const current = container.querySelectorAll('[data-current="true"]');
    expect(current).toHaveLength(1);
    expect(current[0]).toHaveTextContent('Faculty & Research');
  });
});
