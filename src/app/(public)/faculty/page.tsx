import type { Metadata } from 'next';
import { PublicPageHeader } from '@/components/layout/PublicPageHeader';
import Image from 'next/image';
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
      <PublicPageHeader title="BBA faculty directory" shortTitle="Faculty" description="Find faculty profiles, qualifications and AICTE disclosure records." />
      <section className="jgi-wrap jgi-interior-section" aria-labelledby="faculty-directory-heading">
        <h2 id="faculty-directory-heading" className="sr-only">Faculty profiles and disclosures</h2>
        <FacultyDirectory faculty={faculty} />
      </section>
      <section className="jgi-interior-section bg-jain-ice">
        <div className="jgi-wrap jgi-split items-center">
          <div>
            <h2 className="jgi-section-title">Faculty at the Vidyanagar campus</h2>
            <p className="mt-3 text-jain-muted">The BBA faculty teach subjects in management, finance, marketing, economics and business communication.</p>
          </div>
          <figure className="jgi-editorial-photo">
            <Image src="/images/client/highlights/faculty-team.jpeg" alt="Faculty team at JAIN College, Hubli" fill sizes="(max-width: 720px) 100vw, 48vw" />
          </figure>
        </div>
      </section>
    </>
  );
}
