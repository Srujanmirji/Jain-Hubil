import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SEED_DATA } from '@/data/seed';
import HomePage from '@/app/(public)/page';
import AboutPage from '@/app/(public)/about/page';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

vi.mock('@/lib/data', () => ({
  getSiteSettings: vi.fn(async () => SEED_DATA.siteSettings),
  getFaculty: vi.fn(async () => SEED_DATA.faculty),
  getPlacements: vi.fn(async () => ({
    stats: SEED_DATA.placementStats,
    recruiters: SEED_DATA.recruiters,
  })),
  getGalleryAlbums: vi.fn(async () => SEED_DATA.galleryAlbums),
  getNoticesEvents: vi.fn(async () => SEED_DATA.noticesEvents),
}));

describe('JAIN Hubballi BBA Homepage & About Page', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('Homepage (/)', () => {
    it('renders the college hero, programme stats, VEPs, campus showcase and admissions CTA', async () => {
      const { container } = render(await HomePage());

      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
      expect(screen.getByRole('heading', { level: 1, name: /THE BUSINESS OF TOMORROW/i })).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /Explore BBA/i })).toHaveAttribute('href', '/bba');
      expect(screen.getByRole('link', { name: /Enquire now/i })).toHaveAttribute('href', '/admissions#enquiry-form');
      expect(screen.getByRole('heading', { name: /Learn business by doing business/i })).toBeInTheDocument();
      // Claims the college has not verified, and the closed admissions cycle, stay off the page.
      expect(screen.queryByText(/100% Mentoring/i)).not.toBeInTheDocument();
      expect(screen.queryByText(/2025–26 Open/i)).not.toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /Value Enhancement Programmes/i })).toBeInTheDocument();
      const vepTitles = [...container.querySelectorAll('.jgi-vep-list li')].map((item) => item.textContent ?? '');
      expect(vepTitles[0]).toContain('Business Analytics');
      expect(vepTitles[1]).toContain('AI');
      expect(vepTitles[2]).toContain('Advanced Excel');
      expect(screen.getByRole('link', { name: /Browse the photo gallery/i })).toHaveAttribute('href', '/campus-life#gallery');
      expect(screen.getByRole('heading', { name: /Notices & Announcements/i })).toBeInTheDocument();
      expect(
        screen.getByRole('link', { name: /Online Grievance Redressal Portal & AICTE Mandatory Disclosure Live/i }),
      ).toHaveAttribute('href', '/mandatory-disclosure');

      // Strictly 100% BBA only — zero mentions of PUC or B.Com
      const fullText = container.textContent ?? '';
      expect(fullText).not.toMatch(/\bPUC\b/i);
      expect(fullText).not.toMatch(/\bB\.?\s?Com\b/i);
    });
  });

  describe('About Page (/about)', () => {
    afterEach(() => vi.unstubAllEnvs());

    it('renders college branding, current leadership and campus address while hiding the governance chart', async () => {
      vi.stubEnv('NEXT_PUBLIC_SHOW_GOVERNANCE_CHART', undefined);
      const ui = await AboutPage();
      const { container } = render(ui);

      // Editorial header & legacy
      expect(
        screen.getByRole('heading', { level: 1, name: /About JAIN College, Hubballi/i }),
      ).toBeInTheDocument();
      expect(screen.getAllByText(/Jain Group of Institutions/i).length).toBeGreaterThanOrEqual(1);

      // Vision & Mission
      expect(screen.getByRole('heading', { name: /Our Vision/i })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /Our Mission/i })).toBeInTheDocument();
      expect(screen.getByText(SEED_DATA.siteSettings.about_content.vision)).toBeInTheDocument();

      // College overview sits between Vision & Mission and the leadership messages
      const headings = screen.getAllByRole('heading', { level: 2 }).map((heading) => heading.textContent);
      const position = headings.indexOf('JAIN College Hubballi overview');
      expect(headings[position - 1]).toBe('Vision & Mission');
      expect(headings[position + 1]).toBe('Messages from Our Leadership');
      expect(container).toHaveTextContent(/Our core values: Achievement, Integrity, Fairness/);

      // Header menu targets
      expect(container.querySelector('#chairman-message')).toHaveTextContent('Dr. Chenraj Roychand');
      expect(container.querySelector('#director-message')).toHaveTextContent('Dr. Maya Kulhalli');

      // Current leadership messages
      expect(screen.getAllByText(/Dr\. Chenraj Roychand/i).length).toBeGreaterThanOrEqual(1);
      expect(container).not.toHaveTextContent(/Dinesh Nilkant|Vidyanagar|JGI Group/i);
      expect(screen.getAllByText(/Maya Kulhalli/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getByText('Principal and Director')).toBeInTheDocument();
      expect(container).not.toHaveTextContent(/Tanuja/i);
      expect(screen.getByRole('link', { name: 'Jain degree college' })).toHaveAttribute(
        'href',
        'https://jaindegreecollege.ac.in/',
      );
      expect(container).toHaveTextContent(/welcoming you to the campus soon\./);

      expect(screen.queryByRole('heading', { name: /Organizational Chart/i })).not.toBeInTheDocument();
      expect(screen.queryByText('AICTE Governance Transparency')).not.toBeInTheDocument();

      // Campus address & statutory quick links
      expect(
        screen.getByText(
          /Suvidha Plaza, CTS No\. 2927\/A-6, Bailappanavar Nagar, Behind KIMS, Hubballi – 580029/i,
        ),
      ).toBeInTheDocument();
      expect(
        screen
          .getAllByRole('link', { name: /Mandatory Disclosure/i })
          .some((a) => a.getAttribute('href') === '/mandatory-disclosure'),
      ).toBe(true);
      expect(
        screen
          .getAllByRole('link', { name: /Statutory Committees/i })
          .some((a) => a.getAttribute('href') === '/committees'),
      ).toBe(true);

      // Strictly 100% BBA only — zero mentions of PUC or B.Com
      const fullText = container.textContent ?? '';
      expect(fullText).not.toMatch(/\bPUC\b/i);
      expect(fullText).not.toMatch(/\bB\.?\s?Com\b/i);
    });

    it('restores the governance chart when enabled', async () => {
      vi.stubEnv('NEXT_PUBLIC_SHOW_GOVERNANCE_CHART', 'true');
      render(await AboutPage());

      const heading = screen.getByRole('heading', { name: 'Organizational Chart & Governance Hierarchy' });
      expect(heading).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: 'Founder Chairman (Jain Group of Institutions)' })).toBeInTheDocument();
    });
  });
});
