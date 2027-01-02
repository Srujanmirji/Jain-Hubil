import type { Metadata } from 'next';
import { PublicPageHeader } from '@/components/layout/PublicPageHeader';
import Link from 'next/link';
import { getSiteSettings } from '@/lib/data';
import { GrievancePortal } from '@/components/forms/GrievancePortal';

export const metadata: Metadata = {
  title: 'Online Grievance Redressal Portal (SGRC) & Ticket Tracker',
  description:
    'Lodge a confidential or anonymous grievance with the Student Grievance Redressal Committee (SGRC) at JAIN College, Hubballi and track status using your Ticket ID (JCH-GRV-YYYY-XXXX).',
};

export default async function GrievancePage() {
  const settings = await getSiteSettings();
  const { institution } = settings;

  return (
    <>
      <PublicPageHeader
        variant="minimal"
        title="Online Grievance Redressal Portal"
        shortTitle="Online grievance"
        eyebrow="SGRC Confidential Portal"
        description="Submit a confidential or anonymous report to the Student Grievance Redressal Committee or track an existing ticket."
      />

      <div className="jgi-wrap jgi-grievance-layout jgi-interior-section">
        <section aria-label="Grievance submission and status tracking"><GrievancePortal institution={institution} /></section>
        <aside aria-labelledby="grievance-help">
          <h2 id="grievance-help">Before you submit</h2>
          <p>Keep the reference number you receive. You’ll need it to track your report.</p>
          <p>The tracker shows the status and any resolution note. Personal details and attachments stay private.</p>
          <Link href="/committees#sgrc" className="jgi-text-link">Committee and Ombudsman contacts</Link>
        </aside>
      </div>
    </>
  );
}
