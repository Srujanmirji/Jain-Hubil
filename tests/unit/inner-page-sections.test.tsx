import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { SEED_DATA } from '@/data/seed';
import BbaPage from '@/app/(public)/bba/page';
import CampusLifePage from '@/app/(public)/campus-life/page';
import { DocumentVault } from '@/components/compliance/DocumentVault';
import { FacultyDirectory } from '@/components/faculty/FacultyDirectory';

vi.mock('@/lib/data', () => ({
  getSiteSettings: vi.fn(async () => SEED_DATA.siteSettings),
  getBbaSemesters: vi.fn(async () => SEED_DATA.bbaSemesters),
  getGalleryAlbums: vi.fn(async () => SEED_DATA.galleryAlbums),
  getDocuments: vi.fn(async () => []),
}));

const SPLIT_NOTE = /corporate and academic split has not been published/;

describe('inner page sections', () => {
  it('uses the programme name as the visible BBA page title', async () => {
    render(await BbaPage());
    const title = screen.getByRole('heading', { level: 1, name: /Bachelor of Business Administration \(BBA\)/ });
    expect(title).not.toHaveClass('sr-only');
  });

  it('states the missing experience split once instead of on every profile', () => {
    const faculty = SEED_DATA.faculty.map((member) => ({
      ...member,
      corporate_experience_years: null,
      academic_experience_years: null,
    }));
    const { container } = render(<FacultyDirectory faculty={faculty} />);
    expect(screen.getAllByText(SPLIT_NOTE)).toHaveLength(1);
    expect(container).not.toHaveTextContent('breakdown not published');
  });

  it('shows the corporate and academic split, without the note, when it is published', () => {
    const member = { ...SEED_DATA.faculty[0], corporate_experience_years: 1, academic_experience_years: 16 };
    render(<FacultyDirectory faculty={[member]} />);
    expect(screen.getByText('1 year corporate and 16 years academic')).toBeInTheDocument();
    expect(screen.queryByText(SPLIT_NOTE)).not.toBeInTheDocument();
  });

  it('lists unpublished facility figures once', async () => {
    render(await CampusLifePage());
    expect(screen.getByText(/^Figures awaiting publication:/)).toHaveTextContent('campus area, built-up area');
    expect(screen.queryByText('Awaiting publication')).not.toBeInTheDocument();
  });

  it('offers only the document categories that hold files', () => {
    const brochure = SEED_DATA.documents.find((doc) => doc.category === 'brochure')!;
    render(<DocumentVault documents={[{ ...brochure, status: 'published', file_url: '/brochure.pdf' }]} />);
    const filters = screen.getByRole('group', { name: 'Filter documents by category' });
    expect([...filters.querySelectorAll('button')].map((button) => button.textContent)).toEqual([
      'All Documents (1)',
      'Brochure (1)',
    ]);
  });
});
