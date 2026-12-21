import React from 'react';
import { describe, it, expect, vi, beforeEach } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { SEED_DATA } from '@/data/seed';
import { SemesterCurriculum } from '@/components/bba/SemesterCurriculum';
import { FacultyDirectory } from '@/components/faculty/FacultyDirectory';
import { GalleryLightbox } from '@/components/campus/GalleryLightbox';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import BbaPage from '@/app/(public)/bba/page';
import AdmissionsPage from '@/app/(public)/admissions/page';
import FacultyPage from '@/app/(public)/faculty/page';
import PlacementsPage from '@/app/(public)/placements/page';
import CampusLifePage from '@/app/(public)/campus-life/page';
import ContactPage from '@/app/(public)/contact/page';

vi.mock('next/navigation', () => ({
  usePathname: () => '/bba',
}));

vi.mock('@/lib/data', () => ({
  getSiteSettings: vi.fn(async () => SEED_DATA.siteSettings),
  getBbaSemesters: vi.fn(async () => SEED_DATA.bbaSemesters),
  getFaculty: vi.fn(async () => SEED_DATA.faculty),
  getPlacements: vi.fn(async () => ({
    stats: SEED_DATA.placementStats,
    recruiters: SEED_DATA.recruiters,
  })),
  getGalleryAlbums: vi.fn(async () => SEED_DATA.galleryAlbums),
  getDocuments: vi.fn(async (category?: string) =>
    category
      ? SEED_DATA.documents.filter((d) => d.category === category)
      : SEED_DATA.documents,
  ),
}));

describe('Task 5: Academic, Admissions, Faculty, Placements, Campus Life & Contact Pages', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('SemesterCurriculum', () => {
    it('rail opens the chosen semester, marks it current and fills the steps before it', () => {
      const { container } = render(<SemesterCurriculum semesters={SEED_DATA.bbaSemesters} />);
      fireEvent.click(screen.getByRole('button', { name: 'Semester III' }));

      const groups = [...container.querySelectorAll('details')];
      expect(groups.map((group) => group.open)).toEqual([false, false, true, false, false, false]);
      expect(screen.getByRole('button', { name: 'Semester III' })).toHaveAttribute('aria-current', 'step');
      expect(screen.getByRole('button', { name: 'Semester I' })).not.toHaveAttribute('aria-current');
      const states = [...container.querySelectorAll('.jgi-rail li')].map((li) => li.getAttribute('data-state'));
      expect(states).toEqual(['done', 'done', 'current', 'ahead', 'ahead', 'ahead']);
    });

    it('renders the six semester disclosures and their subject tables', () => {
      const { container } = render(<SemesterCurriculum semesters={SEED_DATA.bbaSemesters} />);
      const groups = [...container.querySelectorAll('details')];
      expect(groups).toHaveLength(6);
      expect(groups[0].open).toBe(true);
      expect(groups.slice(1).every((group) => !group.open)).toBe(true);
      ['Management Principles & Practice', 'Organisational Behaviour', 'Principles of Marketing',
        'Financial Management', 'Entrepreneurship Development Programme', 'International Business'].forEach((subject, index) => {
        expect(groups[index]).toHaveTextContent(subject);
      });
    });
  });

  describe('FacultyDirectory', () => {
    it('toggles between Card view and AICTE Table view displaying AICTE Faculty ID, Qualification, and Designation columns and supports search', () => {
      render(<FacultyDirectory faculty={SEED_DATA.faculty} />);

      // Default Card view shows faculty cards
      expect(screen.getByText('Mrs. Maya Kulhalli')).toBeInTheDocument();
      expect(screen.getByText('Mrs. Tanuja B')).toBeInTheDocument();

      // Switch to AICTE Table view
      const tableViewBtn = screen.getByRole('button', { name: /AICTE Table View/i });
      fireEvent.click(tableViewBtn);
      expect(tableViewBtn).toHaveAttribute('aria-pressed', 'true');

      // Table headers required by AICTE APH 2024-27
      expect(screen.getByRole('columnheader', { name: /Name/i })).toBeInTheDocument();
      expect(screen.getByRole('columnheader', { name: /Designation/i })).toBeInTheDocument();
      expect(screen.getByRole('columnheader', { name: /Qualification/i })).toBeInTheDocument();
      expect(screen.getByRole('columnheader', { name: /Joining Date/i })).toBeInTheDocument();
      expect(screen.getByRole('columnheader', { name: /Experience/i })).toBeInTheDocument();
      expect(screen.getByRole('columnheader', { name: /AICTE Faculty ID/i })).toBeInTheDocument();
      expect(screen.getByRole('columnheader', { name: /CV PDF/i })).toBeInTheDocument();

      // Filter by search input
      const searchInput = screen.getByRole('searchbox', { name: /Search faculty/i });
      fireEvent.change(searchInput, { target: { value: 'Tanuja' } });
      expect(screen.getByText('Mrs. Tanuja B')).toBeInTheDocument();
      expect(screen.queryByText('Mrs. Maya Kulhalli')).not.toBeInTheDocument();

      // Toggle back to Card View
      const cardViewBtn = screen.getByRole('button', { name: /Card View/i });
      fireEvent.click(cardViewBtn);
      expect(cardViewBtn).toHaveAttribute('aria-pressed', 'true');
    });
  });

  describe('GalleryLightbox', () => {
    it('paginates albums with Load More, filters by category and opens/closes modal lightbox on photo click and Escape', () => {
      render(<GalleryLightbox albums={SEED_DATA.galleryAlbums} />);

      // Initial paginated view shows first 6 albums and Load More button
      expect(screen.getByText(/BBA Orientation 2026–27/i)).toBeInTheDocument();
      const loadMoreBtn = screen.getByRole('button', { name: /Load more albums/i });
      fireEvent.click(loadMoreBtn);
      fireEvent.click(screen.getByRole('button', { name: /Load more albums/i }));
      fireEvent.click(screen.getByRole('button', { name: /Load more albums/i }));
      expect(screen.getByText(/Cavalcade — National-Level Management Fest/i)).toBeInTheDocument();
      expect(screen.getByText(/Community Health Camps by NSS Unit/i)).toBeInTheDocument();

      // Filter by Placements
      const placementsFilter = screen.getByRole('button', { name: /^Placements$/i });
      fireEvent.click(placementsFilter);
      expect(screen.getByText(/Placement Drive — Connect to Careers 2023/i)).toBeInTheDocument();
      expect(screen.queryByText(/Community Health Camps by NSS Unit/i)).not.toBeInTheDocument();

      // Open photo in lightbox
      const photoButtons = screen.getAllByRole('button', { name: /^View (?:\d+ )?photos?:/i });
      expect(photoButtons.length).toBeGreaterThan(0);
      fireEvent.click(photoButtons[0]);

      expect(screen.getByRole('dialog', { name: /Photo lightbox/i })).toBeInTheDocument();

      // Navigate next photo (first Placements album is Connect to Career 2024-25 with 4 curated photos)
      const nextBtn = screen.getByRole('button', { name: /Next photo/i });
      fireEvent.click(nextBtn);
      expect(screen.getByRole('status')).toHaveTextContent('Photo 2 of 4');

      nextBtn.focus();
      fireEvent.keyDown(document, { key: 'Tab' });
      const closeBtn = screen.getByRole('button', { name: /Close photo lightbox/i });
      expect(closeBtn).toHaveFocus();
      fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
      expect(nextBtn).toHaveFocus();

      // Close on Escape
      fireEvent.keyDown(document, { key: 'Escape' });
      expect(screen.queryByRole('dialog', { name: /Photo lightbox/i })).not.toBeInTheDocument();
      expect(photoButtons[0]).toHaveFocus();
    });
  });

  describe('EnquiryForm', () => {
    it('validates inputs and submits to POST /api/enquiry', async () => {
      const fetchMock = vi.fn().mockResolvedValue({
        ok: true,
        json: async () => ({ id: 'enq-1', message: 'Enquiry submitted' }),
      });
      vi.stubGlobal('fetch', fetchMock);

      render(<EnquiryForm institution={SEED_DATA.siteSettings.institution} />);

      // Submit empty -> validation error
      fireEvent.click(screen.getByRole('button', { name: /Submit BBA Enquiry/i }));
      expect(screen.getByRole('alert')).toHaveTextContent(/full name/i);

      // Fill valid values
      fireEvent.change(screen.getByLabelText(/Full Name/i), { target: { value: 'Aarav Kulkarni' } });
      fireEvent.change(screen.getByLabelText(/Email Address/i), {
        target: { value: 'aarav@example.com' },
      });
      fireEvent.change(screen.getByLabelText(/Mobile Number/i), {
        target: { value: '9876543210' },
      });
      fireEvent.click(screen.getByRole('button', { name: /Submit BBA Enquiry/i }));

      await waitFor(() => {
        expect(screen.getByText(/Enquiry Submitted Successfully/i)).toBeInTheDocument();
      });
      expect(fetchMock).toHaveBeenCalledWith(
        '/api/enquiry',
        expect.objectContaining({ method: 'POST' }),
      );

      vi.unstubAllGlobals();
    });
  });

  describe('Public Page Server Components (BBA-only & no duplicate <main>)', () => {
    it.each([
      ['/bba', BbaPage],
      ['/admissions', AdmissionsPage],
      ['/faculty', FacultyPage],
      ['/placements', PlacementsPage],
      ['/campus-life', CampusLifePage],
      ['/contact', ContactPage],
    ])('%s renders without duplicate <main> and contains zero PUC Commerce/Club Road/B.Com copy', async (_route, PageComponent) => {
      const ui = await PageComponent();
      const { container } = render(ui);

      expect(container.querySelector('main')).toBeNull();
      const fullText = container.textContent ?? '';
      expect(fullText).not.toMatch(/PUC Commerce/i);
      expect(fullText).not.toMatch(/Club Road/i);
      expect(fullText).not.toMatch(/\bB\.?\s?Com\b/i);
    });
  });
});
