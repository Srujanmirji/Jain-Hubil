import type { Metadata } from 'next';
import { PublicPageHeader } from '@/components/layout/PublicPageHeader';
import { getFaculty } from '@/lib/data';
import { FacultyDirectory } from '@/components/faculty/FacultyDirectory';

export const metadata: Metadata = {
  title: 'BBA Faculty Directory & AICTE Faculty Disclosure',
  description: 'Find BBA faculty members at JAIN College, Hubli, with academic profiles, downloadable CVs and AICTE disclosures.',
};

export default async function FacultyPage() {
  const faculty = await getFaculty();

  return (
    <>
      <PublicPageHeader
        variant="cinematic"
        title="BBA faculty directory"
        shortTitle="Faculty"
        eyebrow="BBA — Academics"
        description="Experienced faculty teaching management, finance, marketing, economics and business communication at the Vidyanagar campus."
        imageSrc="/images/client/highlights/faculty-team.jpeg"
        imagePosition="center 32%"
      />
      <section className="jgi-wrap jgi-interior-section" aria-labelledby="faculty-directory-heading">
        <h2 id="faculty-directory-heading" className="sr-only">Faculty profiles and disclosures</h2>
        <FacultyDirectory faculty={faculty} />
      </section>
    </>
  );
}
