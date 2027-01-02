import type { Metadata } from 'next';
import Link from 'next/link';
import { ChevronDown, Download, ExternalLink } from 'lucide-react';
import { getDocuments, getSiteSettings } from '@/lib/data';
import { DocumentVault } from '@/components/compliance/DocumentVault';
import { PublicPageHeader } from '@/components/layout/PublicPageHeader';
import { annexureLinks, annexureRecords } from '@/data/annexure-18';
import { publishedText } from '@/lib/published-text';
import { governanceChartHref, isGovernanceChartEnabled } from '@/lib/governance-chart';

export const metadata: Metadata = {
  title: 'AICTE Mandatory Disclosure — Annexure 18',
  description: 'Public Annexure 18 institutional disclosures and official documents for JAIN College, Hubballi.',
};

export default async function MandatoryDisclosurePage() {
  const [settings, documents] = await Promise.all([getSiteSettings(), getDocuments()]);
  const { institution, disclosure_meta } = settings;
  const showGovernanceChart = isGovernanceChartEnabled();
  const consolidated = documents.find((doc) => doc.category === 'disclosure' && doc.status === 'published' && doc.file_url);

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
              {annexureRecords(disclosure_meta.sections).map(({ number, title, records }) => {
                const values = records.flatMap(({ details }) => details)
                  .map((entry) => ({ ...entry, value: publishedText(entry.value, '') }))
                  .filter((entry) => entry.value && !/starter faculty|verified past recruiters/i.test(entry.label))
                  .filter((entry) => showGovernanceChart || number !== 5 || !/^organizational chart$/i.test(entry.label));
                const links = new Map((annexureLinks[number] || []).map(({ href, label }) => [href, label]));
                for (const record of records) if (record.linkHref && record.linkLabel) links.set(record.linkHref, record.linkLabel);
                if (!showGovernanceChart) links.delete(governanceChartHref);
                return (
                  <details key={number} id={`annexure-18-${number}`} className="group" open={number === 1}>
                    <summary>
                      <span className="jgi-annexure-number">18.{number}</span>
                      <span>{title}</span>
                      <ChevronDown size={18} className="group-open:rotate-180" aria-hidden="true" />
                    </summary>
                    <div className="jgi-annexure-content">
                      {values.length ? <dl>
                        {values.map(({ label, value }, index) => <div key={`${label}-${index}`}><dt>{label}</dt><dd>{value}</dd></div>)}
                      </dl> : <p>Institutional records for this section are awaiting publication.</p>}
                      {Array.from(links, ([href, label]) => <Link key={href} className="jgi-text-link" href={href}>{label}</Link>)}
                    </div>
                  </details>
                );
              })}
            </div>
          </section>
          <section id="document-vault" className="jgi-disclosure-docs" aria-labelledby="vault-heading">
            <h2 id="vault-heading" className="jgi-section-title">Official document register</h2>
            <p className="mt-2 text-jain-muted">Find approval and affiliation letters, audited statements, academic calendars and committee orders.</p>
            <DocumentVault documents={documents} />
          </section>
          <section className="jgi-help-row" aria-labelledby="aicte-feedback-heading">
            <h2 id="aicte-feedback-heading">AICTE feedback</h2>
            <a className="jgi-text-link" href={institution.aicteFeedbackUrl}>AICTE Student &amp; Faculty Feedback Portal <ExternalLink size={16} aria-hidden="true" /></a>
          </section>
        </div>
        <aside aria-label="Disclosure resources">
          <h2>On this page</h2>
          <nav aria-label="Disclosure sections" className="jgi-side-links">
            <a href="#annexure-18-heading">Annexure 18 sections</a>
            <a href="#document-vault">Official document register</a>
            <a href="#aicte-feedback-heading">AICTE feedback</a>
          </nav>
          <div className="jgi-document-note">
            <h2>Consolidated disclosure</h2>
            {consolidated?.file_url
              ? <a className="jgi-text-link" href={consolidated.file_url}><Download size={17} aria-hidden="true" /> Download PDF</a>
              : <p>The consolidated signed PDF is awaiting publication.</p>}
          </div>
          <Link className="jgi-text-link" href="/grievance">Online Grievance Portal</Link>
        </aside>

      </div>
    </>
  );
}
