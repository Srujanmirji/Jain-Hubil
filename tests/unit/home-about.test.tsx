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
    it('renders hero, programme facts, trust strip, 5 VEPs, recruiters, faculty, campus bento, 5-step admissions, and notices with zero PUC/B.Com mentions', async () => {
      const ui = await HomePage();
      const { container } = render(ui);

      // No blocking modal on load
      expect(screen.queryByRole('dialog')).not.toBeInTheDocument();

      // Hero headline & dual CTAs
      expect(
        screen.getByRole('heading', {
          level: 1,
          name: /^BBA at JAIN College, Hubli$/i,
        }),
      ).toBeInTheDocument();
      expect(screen.getByRole('link', { name: /Ask about admissions/i })).toBeInTheDocument();
      const brochureLink = screen.getByRole('link', { name: /Download Brochure/i });
      expect(brochureLink).toHaveAttribute(
        'href',
        '/documents/3550-Jain-college-hubli-brochure-2023-V1.pdf',
      );

      // Above-the-fold programme facts
      expect(screen.getByText('3 years')).toBeInTheDocument();
      expect(screen.getByText('6 semesters')).toBeInTheDocument();
      expect(screen.getByText('5 programmes')).toBeInTheDocument();
      expect(screen.queryByText(/100% Mentoring/i)).not.toBeInTheDocument();

      // Trust strip & 1-click disclosure link
      const disclosureLinks = screen.getAllByRole('link', { name: /Mandatory Disclosure/i });
      expect(disclosureLinks.some((a) => a.getAttribute('href') === '/mandatory-disclosure')).toBe(
        true,
      );

      // 5 Value Enhancement Programmes
      expect(screen.getByText('Stock Market Operations')).toBeInTheDocument();
      expect(screen.getByText('Digital Marketing')).toBeInTheDocument();
      expect(screen.getByText('Event Management')).toBeInTheDocument();
      expect(screen.getByText('Entrepreneurship Development (EDI)')).toBeInTheDocument();
      expect(screen.getByText('Advertising & Branding')).toBeInTheDocument();

      // Recruiter marquee items
      expect(screen.getAllByText('Wipro WASE').length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText('IBM Global Process Services').length).toBeGreaterThanOrEqual(1);
      expect(screen.getAllByText('Federal Bank').length).toBeGreaterThanOrEqual(1);

      // Faculty preview (Principal & HOD)
      expect(screen.getByText(/Maya Kulhalli/i)).toBeInTheDocument();
      expect(screen.getByText(/Mrs\. Tanuja B/i)).toBeInTheDocument();

      // Campus Bento (2024-2027 curated client albums)
      expect(
        screen.getByRole('heading', { name: /BBA Orientation 2026–27/i }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('heading', { name: /Infinity Management Fest 2025–26/i }),
      ).toBeInTheDocument();
      expect(
        screen.getByRole('heading', { name: /Press & Media Clippings 2026–27/i }),
      ).toBeInTheDocument();
      expect(screen.getAllByText(/NSS/i).length).toBeGreaterThanOrEqual(1);

      // 5-step Admissions timeline
      expect(screen.getByText('Submit Online Enquiry')).toBeInTheDocument();
      expect(screen.getByText('Application Form')).toBeInTheDocument();
      expect(screen.getByText('Counselling & Parent Interaction')).toBeInTheDocument();
      expect(screen.getByText('Document Verification')).toBeInTheDocument();
      expect(screen.getByText('Fee Payment & Seat Confirmation')).toBeInTheDocument();

      // Notices section
      expect(
        screen.getAllByText(/2025–26 BBA admissions notice/i).length,
      ).toBeGreaterThanOrEqual(1);
      expect(screen.queryByText(/2025–26 Open/i)).not.toBeInTheDocument();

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
