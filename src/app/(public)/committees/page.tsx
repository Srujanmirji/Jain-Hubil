import type { Metadata } from 'next';
import { PublicPageHeader } from '@/components/layout/PublicPageHeader';
import Link from 'next/link';
import { ExternalLink, PhoneCall } from 'lucide-react';
import { getCommittees, getSiteSettings } from '@/lib/data';
import { CommitteesView } from '@/components/compliance/CommitteesView';

export const metadata: Metadata = {
  title: 'Statutory Committees & Cells — Anti-Ragging, SGRC, ICC (POSH), SC/ST & IQAC',
  description:
    'AICTE APH 2024–27 statutory committees at JAIN College, Hubballi: Anti-Ragging Committee & Squad (1800-180-5522), SGRC & Karnatak University Ombudsman, ICC (POSH), SC/ST & Equal Opportunity Cell, and IQAC.',
};

export default async function CommitteesPage() {
  const [settings, committees] = await Promise.all([getSiteSettings(), getCommittees()]);
  const { institution } = settings;

  return (
    <>
      <PublicPageHeader
        variant="minimal"
        title="Statutory Committees & Cells"
        shortTitle="Statutory committees"
        eyebrow="Governance & Student Safety"
        description="Constitution, membership rosters, nodal officers and official compliance orders."
        parent={{ href: '/mandatory-disclosure', label: 'Mandatory disclosure' }}
      />
      <aside className="jgi-wrap jgi-help-row" aria-label="Anti-ragging assistance">
        <div><h2>National Anti-Ragging Helpline</h2><p>24-hour assistance</p></div>
        <a className="jgi-button" href={`tel:${institution.antiRaggingHelpline}`}><PhoneCall size={17} aria-hidden="true" /> {institution.antiRaggingHelpline}</a>
        <a className="jgi-text-link" href={institution.antiRaggingPortalUrl}>National portal <ExternalLink size={15} aria-hidden="true" /></a>
        <Link className="jgi-text-link" href="/grievance">Lodge grievance online</Link>
      </aside>

      {/* Interactive Tabbed Committees View (Ice-Blue Band) */}
      <section className="jgi-interior-section" aria-label="Statutory Committees Directory">
        <div className="jgi-wrap">
          <CommitteesView committees={committees} />
        </div>
      </section>
    </>
  );
}
