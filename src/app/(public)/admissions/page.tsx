import type { Metadata } from 'next';
import { isPublishedDocument } from '@/lib/document-availability';
import { AdmissionsContact } from '@/components/forms/AdmissionsContact';
import { publishedText } from '@/lib/published-text';
import { PublicPageHeader } from '@/components/layout/PublicPageHeader';
import Link from 'next/link';
import {
  Calendar,
  CheckCircle2,
  Download,
  FileClock,
  FileText,
  GraduationCap,
  IndianRupee,
  Languages,
  ShieldCheck,
} from 'lucide-react';
import { getDocuments, getSiteSettings } from '@/lib/data';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { Reveal } from '@/components/motion/Reveal';

export const metadata: Metadata = {
  title: 'BBA Admissions, Eligibility, Fee Structure & Refund Policy',
  description:
    'Check BBA eligibility, application steps and available admissions documents. Contact the admissions team at JAIN College, Hubli.',
};

export default async function AdmissionsPage() {
  const [settings, calendarDocs, policyDocs, brochureDocs] = await Promise.all([
    getSiteSettings(),
    getDocuments('calendar'),
    getDocuments('policy'),
    getDocuments('brochure'),
  ]);

  const { institution, admissions, fees } = settings;
  const calendarDoc = calendarDocs.find(isPublishedDocument);
  const feePolicyDoc = policyDocs.filter(isPublishedDocument).find((doc) => /\b(?:fee|fees|refund)\b/i.test(doc.title));
  const brochures = brochureDocs.filter(isPublishedDocument);
  const office = <AdmissionsContact institution={institution} />;
  const hasFeeAmounts = fees.rows.some((row) =>
    [row.year1, row.year2, row.year3].some((amount) =>
      Boolean(publishedText(amount, '')) && !/^(?:not published|awaiting publication)$/i.test(amount.trim()),
    ),
  );

  return (
    <>
      <PublicPageHeader
        variant="split"
        title="BBA admissions"
        eyebrow="Admissions & Fees"
        description={admissions.duration}
        imageSrc="/images/client/albums/bba-orientation-2026-27/photo-1.jpg"
        imageAlt="BBA students during orientation at JAIN College, Hubli"
        imagePosition="center 35%"
        actions={
          <>
            <a href="#enquiry-form" className="jgi-button">Ask about admissions</a>
            <a href="#brochure-calendar" className="jgi-text-link">Brochure and calendar</a>
          </>
        }
      />

      <nav aria-label="Admissions topics" className="jgi-wrap jgi-section-nav">
        <a href="#eligibility-heading">Eligibility</a><a href="#timeline-heading">Application steps</a><a href="#fees">Fees and refunds</a><a href="#scholarships">Scholarships</a>
      </nav>
      <div className="jgi-wrap pb-5 text-sm">
        <p>{admissions.academicYear ? `Admissions information on file: ${admissions.academicYear}.` : 'Admission dates have yet to be published.'} {office} to confirm the current intake and deadlines.</p>
      </div>
      {/* Eligibility, Part-I Languages & Required Documents (Ice-Blue Band) */}
      <section className="bg-jain-ice jgi-interior-section" aria-labelledby="eligibility-heading">
        <div className="jgi-wrap">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <div className="bg-jain-navy p-6 text-white sm:p-8">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center bg-jain-secondary text-jain-cta">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2
                    id="eligibility-heading"
                    className="font-sans text-2xl font-extrabold text-white"
                  >
                    Eligibility &amp; Medium
                  </h2>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-jain-bone/85">
                  {admissions.eligibility}
                </p>

                <dl className="mt-6 grid grid-cols-1 gap-4 border-t border-jain-powder/20 pt-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-jain-powder">
                      Duration
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-white">
                      {admissions.duration}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-jain-powder">
                      Medium of Instruction
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-white">
                      {admissions.mediumOfInstruction}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="border border-jain-blue/15 bg-white p-6 sm:p-8">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center bg-jain-ice text-jain-royal">
                    <Languages className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-serif text-xl font-bold text-jain-navy">
                    Part-I Languages Offered
                  </h3>
                </div>
                <p className="mt-2 text-xs text-slate-600">
                  As prescribed under Karnatak University, Dharwad (KUD) BBA regulations:
                </p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {admissions.partILanguages.map((lang) => (
                    <span
                      key={lang}
                      className="rounded-full border border-jain-blue/20 bg-jain-ice px-3.5 py-1.5 text-xs font-semibold text-jain-navy"
                    >
                      {lang}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="flex h-full flex-col border border-jain-blue/15 bg-white p-6 sm:p-8">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center bg-jain-navy text-jain-ice">
                    <FileText className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-jain-navy">
                      Required Documents Checklist
                    </h3>
                    <p className="text-xs text-slate-500">
                      Bring originals for verification along with photocopies
                    </p>
                  </div>
                </div>

                <ul className="mt-6 flex-1 space-y-3">
                  {admissions.requiredDocuments.map((doc) => (
                    <li
                      key={doc}
                      className="flex items-start gap-2.5 bg-slate-50 p-3 text-sm text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-jain-blue"
                        aria-hidden="true"
                      />
                      <span>{doc}</span>
                    </li>
                  ))}
                </ul>

                {/* Academic Calendar & Brochure Downloads */}
                <div
                  id="brochure-calendar"
                  className="mt-6 flex scroll-mt-24 flex-wrap items-center gap-3 border-t border-slate-100 pt-5"
                >
                  {brochures.map((brochure) => (
                    <a key={brochure.id} href={brochure.file_url} className="jgi-text-link">
                      <Download size={17} aria-hidden="true" />
                      BBA brochure{brochure.academic_year ? ` (${brochure.academic_year})` : ''} (PDF)
                    </a>
                  ))}
                  {brochures.length === 0 && <p>A brochure has yet to be published.</p>}
                  {calendarDoc?.file_url ? (
                    <a
                      href={calendarDoc.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 border border-jain-navy/20 bg-jain-ice px-4 py-2.5 text-xs font-semibold text-jain-navy transition hover:bg-jain-navy hover:text-white"
                    >
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Academic calendar{calendarDoc.academic_year ? ` (${calendarDoc.academic_year})` : ''} (PDF)</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900">
                      <FileClock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Academic calendar awaiting publication. {office} for current dates.</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5-Step Visual Admission Timeline (White Band) */}
      <section className="bg-white jgi-interior-section" aria-labelledby="timeline-heading">
        <div className="jgi-wrap">
          <Reveal>
            <h2
              id="timeline-heading"
              className="jgi-section-title"
            >
              How to apply
            </h2>
          </Reveal>

          <ol className="jgi-admissions-steps mt-6">
            {admissions.steps.map((step) => (
              <li
                key={step.stepNumber}
                className="relative flex min-w-0 flex-col border-t border-jain-border py-3"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-jain-royal font-display text-base font-bold text-white">
                  {step.stepNumber}
                </span>
                <h3 className="mt-4 font-serif text-base font-bold text-jain-navy">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Official Fee Structure & AICTE/UGC Fee Refund Policy (White Band) */}
      <section
        id="fees"
        className="scroll-mt-24 bg-white jgi-interior-section"
        aria-labelledby="fees-heading"
      >
        <div className="jgi-wrap">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
                <IndianRupee className="h-3.5 w-3.5" aria-hidden="true" />
                <span>AICTE APH 2024–27 Fee Transparency</span>
              </p>
              <h2
                id="fees-heading"
                className="jgi-section-title"
              >
                Fees and refunds
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Sanctioned Intake: <strong className="font-tabular text-jain-navy">{publishedText(fees.sanctionedIntake, 'Awaiting publication')}</strong>
              </p>
            </div>

            {feePolicyDoc?.file_url ? (
              <a
                href={feePolicyDoc.file_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 bg-jain-navy px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-jain-royal"
              >
                <Download className="h-4 w-4 text-jain-ice" aria-hidden="true" />
                <span>Download Fee Circular PDF</span>
              </a>
            ) : null}
          </div>

          <p className="mt-4 text-sm">
            {hasFeeAmounts ? `Fee figures shown are for ${fees.academicYear || 'the published year'}.` : 'Fee amounts for the current intake have yet to be published.'} {office} for current figures.
          </p>
          {hasFeeAmounts && <div className="mt-8 overflow-hidden border border-jain-blue/15 ">
            <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Scrollable table">
              <table className="w-full border-collapse text-left text-sm">
                <thead>
                  <tr className="bg-jain-navy text-xs font-semibold uppercase tracking-wider text-white">
                    <th scope="col" className="px-5 py-3.5">
                      Fee Component
                    </th>
                    <th scope="col" className="px-5 py-3.5">
                      Year I
                    </th>
                    <th scope="col" className="px-5 py-3.5">
                      Year II
                    </th>
                    <th scope="col" className="px-5 py-3.5">
                      Year III
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200 bg-white">
                  {fees.rows.map((row) => (
                    <tr key={row.component} className="hover:bg-jain-ice/35">
                      <td className="px-5 py-4">
                        <p className="font-semibold text-jain-navy">{row.component}</p>
                        {row.notes && <p className="mt-0.5 text-xs text-slate-500">{publishedText(row.notes, '')}</p>}
                      </td>
                      <td className="px-5 py-4 font-tabular text-slate-800">{publishedText(row.year1, 'Awaiting publication')}</td>
                      <td className="px-5 py-4 font-tabular text-slate-800">{publishedText(row.year2, 'Awaiting publication')}</td>
                      <td className="px-5 py-4 font-tabular text-slate-800">{publishedText(row.year3, 'Awaiting publication')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>}

          <p className="mt-3 text-xs text-slate-500">{publishedText(fees.note, '')}</p>

          {/* AICTE / UGC Fee Refund Policy */}
          <div id="refund-policy" className="mt-10 border border-jain-blue/15 bg-jain-ice/60 p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center bg-jain-navy text-jain-ice">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-serif text-2xl font-bold text-jain-navy">
                  {fees.refundPolicyTitle}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  {feePolicyDoc ? fees.refundPolicySummary : <>A signed fee and refund circular is awaiting publication. {office} for the applicable policy.</>}
                </p>
              </div>
            </div>

            {feePolicyDoc && fees.refundSlabs.length > 0 && (
              <div className="mt-6 overflow-hidden border border-slate-200 bg-white">
                <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Scrollable table">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-600">
                        <th scope="col" className="px-5 py-3">
                          Point of Time when Notice of Withdrawal is Received
                        </th>
                        <th scope="col" className="px-5 py-3 text-right">
                          Percentage of Refund of Aggregate Fees
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {fees.refundSlabs.map((slab) => (
                        <tr key={slab.pointOfTime}>
                          <td className="px-5 py-3.5 text-slate-700">{slab.pointOfTime}</td>
                          <td className="px-5 py-3.5 text-right font-tabular font-bold text-jain-navy">
                            {slab.refundPercentage}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      <section id="scholarships" className="jgi-interior-section bg-jain-ice">
        <div className="jgi-wrap">
          <h2 className="jgi-section-title">Scholarships</h2>
          <p className="mt-3 text-jain-muted">Contact the admissions office for current scholarship information and eligibility.</p>
          <Link href="/contact" className="jgi-text-link">Contact admissions</Link>
        </div>
      </section>

      {/* Embedded BBA Admissions Enquiry Form (Deep Navy Band) */}
      <section
        id="enquiry-form"
        className="scroll-mt-24 bg-jain-navy jgi-interior-section"
        aria-labelledby="admissions-enquiry-heading"
      >
        <div className="jgi-wrap">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="text-white lg:col-span-5">
              <h2
                id="admissions-enquiry-heading"
                className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl"
              >
                Speak with Our BBA Admissions Counsellors
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-blue-100/90">
                Have questions about eligibility, Karnatak University registration, Value
                Enhancement Programmes, or campus visits? Fill out the enquiry form or walk in to
                our Vidyanagar campus during visiting hours ({institution.visitingHours}).
              </p>
              <div className="mt-6 border border-white/15 bg-white/10 p-4 text-xs text-blue-100">
                <p className="font-semibold text-white">{institution.campusName}</p>
                <p className="mt-1">{institution.address}</p>
                <p className="mt-2 font-tabular font-semibold text-jain-ice">
                  Admissions: {institution.admissionsPhones.join(' · ')}
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <EnquiryForm institution={institution} idPrefix="admissions-enquiry" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
