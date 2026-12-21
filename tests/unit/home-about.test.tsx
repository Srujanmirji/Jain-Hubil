import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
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

describe('JAIN Hubli BBA Homepage & About Page', () => {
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
    it('renders JGI legacy, vision & mission, all 4 leadership names, org chart, and Vidyanagar campus address with zero PUC/B.Com mentions', async () => {
      const ui = await AboutPage();
      const { container } = render(ui);

      // Editorial header & legacy
      expect(
        screen.getByRole('heading', { level: 1, name: /About JAIN College, Hubli/i }),
      ).toBeInTheDocument();
      expect(screen.getAllByText(/JGI Group/i).length).toBeGreaterThanOrEqual(1);

      // Vision & Mission
      expect(screen.getByRole('heading', { name: /Our Vision/i })).toBeInTheDocument();
      expect(screen.getByRole('heading', { name: /Our Mission/i })).toBeInTheDocument();
      expect(screen.getByText(SEED_DATA.siteSettings.about_content.vision)).toBeInTheDocument();

      // All 4 Leadership messages
      expect(screen.getAllByText(/Dr\. Chenraj Roychand/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/Dr\. Dinesh Nilkant/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/Maya Kulhalli/i).length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText(/Mrs\. Tanuja B/i).length).toBeGreaterThanOrEqual(1);

      // Organizational Chart section
      expect(screen.getByRole('heading', { name: /Organizational Chart/i })).toBeInTheDocument();
      expect(
        screen.getByRole('heading', { name: 'Founder Chairman (JGI Group)' }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('heading', { name: 'Head of Department – BBA' }),
      ).toBeInTheDocument();

      // Vidyanagar Campus address & statutory quick links
      expect(
        screen.getByText(
          /Suvidha Plaza, CTS No\. 2927\/A-6, Bailappanavar Nagar, Behind KIMS, Vidyanagar, Hubli – 580029/i,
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
  });
});
