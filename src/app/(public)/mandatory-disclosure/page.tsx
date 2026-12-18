import type { Metadata } from 'next';
import Link from 'next/link';
import {
  Building2,
  CheckCircle2,
  ChevronDown,
  ExternalLink,
  FileClock,
  FileText,
  Scale,
  ShieldCheck,
  Users,
} from 'lucide-react';
import { getCommittees, getDocuments, getFaculty, getSiteSettings } from '@/lib/data';
import { DocumentVault } from '@/components/compliance/DocumentVault';
import { Reveal } from '@/components/motion/Reveal';

export const metadata: Metadata = {
  title: 'AICTE Mandatory Disclosure (APH 2024–27 Annexure-18) & Document Vault',
  description:
    'Complete 18-section AICTE APH 2024–27 Annexure-18 Mandatory Disclosure, searchable official document vault, and AICTE Student & Faculty Feedback Portal link for JAIN College, Hubli (BBA).',
};

const STATUS_BADGE_MAP = {
  verified: {
    label: 'Verified Record',
    className: 'bg-emerald-50 text-emerald-800 border-emerald-200',
  },
  editable_via_admin: {
    label: 'Maintained via /admin',
    className: 'bg-jain-ice text-jain-royal border-jain-blue/20',
  },
  pending_upload: {
    label: 'Pending Official Upload',
    className: 'bg-amber-50 text-amber-900 border-amber-300',
  },
} as const;

export default async function MandatoryDisclosurePage() {
  const [settings, faculty, committees, documents] = await Promise.all([
    getSiteSettings(),
    getFaculty(),
    getCommittees(),
    getDocuments(),
  ]);

  const { institution, disclosure_meta } = settings;
  const publishedDocsCount = documents.filter(
    (d) => d.status === 'published' && Boolean(d.file_url),
  ).length;

  return (
    <>
      {/* Deep Navy Editorial Header */}
      <section className="relative overflow-hidden bg-jain-navy py-16 text-white lg:py-20">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-jain-bright/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="down" distance={14}>
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-jain-cta">
              <ShieldCheck className="h-4 w-4" aria-hidden="true" />
              <span>AICTE APH 2024–27 · Annexure-18 Compliance Hub</span>
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl">
              AICTE Mandatory Disclosure
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-blue-100/90 sm:text-lg">
              Public statutory disclosure for {institution.name} ({institution.campusName}) covering
              all 18 sections prescribed under the AICTE Approval Process Handbook (2024–27),
              official approval PDFs, and institutional governance records.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={institution.aicteFeedbackUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-jain-cta px-5 py-3 text-sm font-bold text-jain-navy shadow-sm transition hover:bg-amber-400 focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>AICTE Student &amp; Faculty Feedback Portal</span>
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href="#document-vault"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-jain-cta"
              >
                <FileText className="h-4 w-4 text-jain-cta" aria-hidden="true" />
                <span>Jump to Document Vault</span>
              </a>
              <Link
                href="/grievance"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-jain-cta"
              >
                <Scale className="h-4 w-4 text-jain-cta" aria-hidden="true" />
                <span>Online Grievance Portal</span>
              </Link>
            </div>
          </Reveal>

          {/* Live Compliance Summary Strip */}
          <dl className="mt-10 grid grid-cols-2 gap-4 rounded-2xl border border-white/15 bg-white/10 p-5 backdrop-blur-xs sm:grid-cols-4">
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-wider text-blue-200">
                AICTE Permanent ID
              </dt>
              <dd className="mt-1 font-tabular text-sm font-bold text-white">
                {institution.aictePermanentId}
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-wider text-blue-200">
                Affiliating University
              </dt>
              <dd className="mt-1 text-sm font-bold text-white">{institution.affiliation}</dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-wider text-blue-200">
                Live Roster &amp; Cells
              </dt>
              <dd className="mt-1 font-tabular text-sm font-bold text-white">
                {faculty.length} Faculty · {committees.length} Statutory Cells
              </dd>
            </div>
            <div>
              <dt className="text-[11px] font-bold uppercase tracking-wider text-blue-200">
                Disclosure Updated
              </dt>
              <dd className="mt-1 font-tabular text-sm font-bold text-jain-cta">
                {disclosure_meta.lastUpdated} ({publishedDocsCount}/{documents.length} PDFs live)
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Complete 18-Section AICTE Annexure-18 Accordion (White Band) */}
      <section className="bg-white py-16 lg:py-20" aria-labelledby="annexure-18-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
                Statutory Disclosure · Sections 1 to 18
              </p>
              <h2
                id="annexure-18-heading"
                className="mt-2 font-serif text-3xl font-bold text-jain-navy sm:text-4xl"
              >
                AICTE Annexure-18 Disclosure Matrix
              </h2>
              <p className="mt-2 max-w-3xl text-sm text-slate-600">
                Click any section below to inspect institutional details. Live counts for BBA
                faculty ({faculty.length}) and statutory committees ({committees.length}) sync
                automatically with the CMS.
              </p>
            </div>
            <div className="inline-flex items-center gap-2 rounded-xl border border-jain-blue/15 bg-jain-ice px-4 py-2.5 text-xs font-semibold text-jain-navy">
              <Building2 className="h-4 w-4 text-jain-royal" aria-hidden="true" />
              <span>EoA Cycle: {disclosure_meta.eoaYear}</span>
            </div>
          </div>

          <div className="mt-8 space-y-3">
            {disclosure_meta.sections.map((section) => {
              const badge = STATUS_BADGE_MAP[section.status];
              const isExternal = section.linkHref ? /^https?:\/\//i.test(section.linkHref) : false;

              return (
                <details
                  key={section.sectionNumber}
                  open={section.sectionNumber <= 2}
                  className="group overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs transition open:border-jain-blue/35"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-4 hover:bg-jain-ice/40 focus-visible:ring-2 focus-visible:ring-jain-cta">
                    <div className="flex min-w-0 items-center gap-3.5">
                      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-jain-navy font-tabular text-xs font-bold text-jain-cta">
                        {String(section.sectionNumber).padStart(2, '0')}
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-serif text-base font-bold text-jain-navy sm:text-lg">
                          {section.title}
                        </h3>
                        <p className="mt-0.5 text-xs text-slate-600">{section.summary}</p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2.5">
                      <span
                        className={`hidden items-center gap-1 rounded-full border px-2.5 py-0.5 text-[11px] font-semibold sm:inline-flex ${badge.className}`}
                      >
                        {section.status === 'verified' ? (
                          <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                        ) : section.status === 'pending_upload' ? (
                          <FileClock className="h-3 w-3" aria-hidden="true" />
                        ) : (
                          <Users className="h-3 w-3" aria-hidden="true" />
                        )}
                        <span>{badge.label}</span>
                      </span>
                      <ChevronDown
                        className="h-5 w-5 text-slate-400 transition group-open:rotate-180 group-open:text-jain-navy"
                        aria-hidden="true"
                      />
                    </div>
                  </summary>

                  <div className="border-t border-slate-100 bg-slate-50/60 px-5 py-4">
                    <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
                      <table className="w-full border-collapse text-left text-sm">
                        <tbody className="divide-y divide-slate-100">
                          {section.details.map((row) => (
                            <tr key={row.label}>
                              <th
                                scope="row"
                                className="w-1/3 bg-slate-50/80 px-4 py-3 text-xs font-bold uppercase tracking-wider text-slate-600"
                              >
                                {row.label}
                              </th>
                              <td className="px-4 py-3 text-sm text-slate-800">{row.value}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>

                    {section.linkHref && section.linkLabel && (
                      <div className="mt-3.5 flex justify-end">
                        {isExternal ? (
                          <a
                            href={section.linkHref}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 rounded-lg bg-jain-navy px-4 py-2 text-xs font-semibold text-white transition hover:bg-jain-royal focus-visible:ring-2 focus-visible:ring-jain-cta"
                          >
                            <span>{section.linkLabel}</span>
                            <ExternalLink className="h-3.5 w-3.5 text-jain-cta" aria-hidden="true" />
                          </a>
                        ) : (
                          <Link
                            href={section.linkHref}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-jain-navy px-4 py-2 text-xs font-semibold text-white transition hover:bg-jain-royal focus-visible:ring-2 focus-visible:ring-jain-cta"
                          >
                            <span>{section.linkLabel}</span>
                          </Link>
                        )}
                      </div>
                    )}
                  </div>
                </details>
              );
            })}
          </div>
        </div>
      </section>

      {/* Searchable Official Document Vault (Ice-Blue Band) */}
      <section
        id="document-vault"
        className="scroll-mt-24 bg-jain-ice py-16 lg:py-20"
        aria-labelledby="vault-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-8">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
              Downloadable PDFs &amp; Statutory Records
            </p>
            <h2
              id="vault-heading"
              className="mt-2 font-serif text-3xl font-bold text-jain-navy sm:text-4xl"
            >
              Official Document Vault
            </h2>
            <p className="mt-2 max-w-3xl text-sm text-slate-600">
              Search and filter all institutional approvals, KUD affiliation orders, audited
              financials, syllabus, fee circulars, and statutory committee orders. Items marked{' '}
              <strong className="text-amber-900">[Pending Official Upload]</strong> can be published
              directly by college administrators via <code className="font-mono">/admin</code>.
            </p>
          </div>

          <DocumentVault documents={documents} />
        </div>
      </section>

      {/* Prominent AICTE Feedback Portal Banner (Deep Navy Band) */}
      <section className="bg-jain-navy py-14 text-white" aria-labelledby="aicte-feedback-heading">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-cta">
              AICTE Statutory Mandate
            </p>
            <h2
              id="aicte-feedback-heading"
              className="mt-1.5 font-serif text-2xl font-bold text-white sm:text-3xl"
            >
              AICTE Student &amp; Faculty Feedback Facility
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-blue-100/90">
              Students and faculty members of JAIN College, Hubli may submit direct institutional
              feedback on the official All India Council for Technical Education (AICTE) Feedback
              Portal.
            </p>
          </div>
          <a
            href={institution.aicteFeedbackUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-jain-cta px-6 py-3.5 text-sm font-bold text-jain-navy shadow-md transition hover:bg-amber-400 focus-visible:ring-2 focus-visible:ring-white"
          >
            <span>Open AICTE Feedback Portal</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        </div>
      </section>
    </>
  );
}
