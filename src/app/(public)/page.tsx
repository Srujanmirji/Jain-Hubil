import type { Metadata } from 'next';
import {
  getFaculty,
  getGalleryAlbums,
  getNoticesEvents,
  getPlacements,
  getSiteSettings,
} from '@/lib/data';
import { HeroSection } from '@/components/home/HeroSection';
import { TrustStrip } from '@/components/home/TrustStrip';
import { BbaHighlights } from '@/components/home/BbaHighlights';
import { PlacementsPreview } from '@/components/home/PlacementsPreview';
import { FacultyPreview } from '@/components/home/FacultyPreview';
import { CampusBento } from '@/components/home/CampusBento';
import { AdmissionsFunnel } from '@/components/home/AdmissionsFunnel';
import { NoticesSection } from '@/components/home/NoticesSection';

export const metadata: Metadata = {
  title: 'JAIN College, Hubli — BBA Programme | Vidyanagar Campus',
  description:
    'Official website of JAIN College, Hubli (Vidyanagar Campus) offering the 3-Year Bachelor of Business Administration (BBA) affiliated to Karnatak University, Dharwad and recognised by Govt. of Karnataka & AICTE.',
};

export default async function HomePage() {
  const [settings, faculty, placements, galleryAlbums, notices] = await Promise.all([
    getSiteSettings(),
    getFaculty(),
    getPlacements(),
    getGalleryAlbums(),
    getNoticesEvents(),
  ]);

  const pinnedNotice = notices.find((n) => n.is_pinned) ?? notices[0];

  return (
    <>
      <HeroSection
        hero={settings.hero}
        stats={settings.stats.filter(({ value }) => value !== '100% Mentoring' && value !== 'APH 2024–27')}
        pinnedNotice={pinnedNotice}
      />
      <TrustStrip institution={settings.institution} />
      <BbaHighlights bbaContent={settings.bba_content} />
      <PlacementsPreview
        placementsContent={settings.placements_content}
        stats={placements.stats.filter(({ value }) => value !== '100% Students')}
        recruiters={placements.recruiters}
      />
      <FacultyPreview faculty={faculty} />
      <CampusBento albums={galleryAlbums} />
      <AdmissionsFunnel admissions={settings.admissions} />
      <NoticesSection notices={notices} />
    </>
  );
}
