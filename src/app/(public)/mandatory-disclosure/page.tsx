import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { ChevronDown } from 'lucide-react';
import { getCommittees, getDocuments } from '@/lib/data';
import { DocumentVault } from '@/components/compliance/DocumentVault';
import { PublicPageHeader } from '@/components/layout/PublicPageHeader';
import { annexureRecords, annexureTopics } from '@/data/annexure-18';
import { publishedText } from '@/lib/published-text';
import type { CommitteeWithMembers } from '@/types/database';

export const metadata: Metadata = {
  title: 'AICTE Mandatory Disclosure — Annexure 18',
  description: 'Public Annexure 18 institutional disclosures and official documents for JAIN College, Hubballi.',
};

function AnnexureItem({ number, children }: { number: number; children: ReactNode }) {
  return (
    <details id={`annexure-18-${number}`} className="group" open={number === 1}>
      <summary>
        <span className="jgi-annexure-number">18.{number}</span>
        <span>{annexureTopics[number - 1]}</span>
        <ChevronDown size={18} className="group-open:rotate-180" aria-hidden="true" />
      </summary>
      <div className="jgi-annexure-content">{children}</div>
    </details>
  );
}

function DetailList({ details }: { details: ReadonlyArray<readonly [string, string]> }) {
  return (
    <dl>
      {details.map(([label, value]) => (
        <div key={label}>
          <dt>{label}</dt>
          <dd>{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function CommitteeSummary({ committee }: { committee: CommitteeWithMembers }) {
  const members = committee.members
    .filter(({ name }) => publishedText(name, ''))
    .map(({ name, role }) => `${name} (${role})`)
    .join(', ');
  const details = [
    ['Nodal officer / Chairperson', publishedText(committee.nodal_officer, '')],
    ['Phone', publishedText(committee.nodal_phone, '')],
    ['Email', publishedText(committee.nodal_email, '')],
    ['Members', members],
  ] as const;

  return (
    <section>
      <h3 className="text-lg font-bold text-jain-navy">{committee.name}</h3>
      <DetailList details={details.filter(([, value]) => value)} />
      <Link className="jgi-text-link" href={`/committees#${committee.slug}`}>
        {committee.short_name} details
      </Link>
    </section>
  );
}

export default async function MandatoryDisclosurePage() {
  const [committees, documents] = await Promise.all([getCommittees(), getDocuments()]);

  return (
    <>
      <PublicPageHeader
        variant="minimal"
        title="AICTE Mandatory Disclosure"
        shortTitle="Mandatory disclosure"
        eyebrow="AICTE Compliance"
        description="Approval Process Handbook 2024–27 · Annexure 18 institutional disclosures and official document register."
        actions={<a href="#document-vault" className="jgi-button">Browse official documents</a>}
      />
      <div className="jgi-wrap jgi-disclosure-layout jgi-interior-section">
        <div className="jgi-disclosure-main">
          <section aria-labelledby="annexure-18-heading">
            <h2 id="annexure-18-heading" className="jgi-section-title">AICTE Annexure-18 Disclosure Matrix</h2>
            <div className="jgi-annexure-list">
              {annexureRecords.map(({ number, details }) => (
                <AnnexureItem key={number} number={number}>
                  <DetailList details={details} />
                </AnnexureItem>
              ))}
              <AnnexureItem number={5}>
                <div className="space-y-8">
                  {committees.map((committee) => (
                    <CommitteeSummary key={committee.id} committee={committee} />
                  ))}
                </div>
              </AnnexureItem>
            </div>
          </section>
          <section id="document-vault" className="jgi-disclosure-docs" aria-labelledby="vault-heading">
            <h2 id="vault-heading" className="jgi-section-title">Official document register</h2>
            <p className="mt-2 text-jain-muted">Choose a document type or academic year, or search by name, to see the matching files.</p>
            <DocumentVault documents={documents} />
          </section>
        </div>
        <aside aria-label="Disclosure resources">
          <h2>On this page</h2>
          <nav aria-label="Disclosure sections" className="jgi-side-links">
            <a href="#annexure-18-heading">Sections 18.1 to 18.5</a>
            <a href="#document-vault">Official document register</a>
          </nav>
          <Link className="jgi-text-link" href="/grievance">Online Grievance Portal</Link>
        </aside>

      </div>
    </>
  );
}
