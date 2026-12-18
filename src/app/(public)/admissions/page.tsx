import type { Metadata } from 'next';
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
    'Apply for the 3-Year BBA at JAIN College, Hubli (Vidyanagar Campus). View the 5-step admission process, eligibility, required documents, official fee structure, and AICTE/UGC fee refund policy.',
};

export default async function AdmissionsPage() {
  const [settings, calendarDocs, policyDocs] = await Promise.all([
    getSiteSettings(),
    getDocuments('calendar'),
    getDocuments('policy'),
  ]);

  const { institution, admissions, fees } = settings;
  const calendarDoc = calendarDocs[0] ?? null;
  const feePolicyDoc = policyDocs[0] ?? null;

  return (
    <>
      {/* Deep Navy Editorial Header */}
      <section className="relative overflow-hidden bg-jain-navy py-16 text-white lg:py-20">
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-jain-bright/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="down" distance={14}>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-cta">
              Admissions {admissions.academicYear} · Vidyanagar Campus
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl">
              BBA Admissions &amp; Fee Structure
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-blue-100/90 sm:text-lg">
              Transparent, merit-based admissions to the {admissions.duration} affiliated to{' '}
              {institution.affiliation}.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#enquiry-form"
                className="inline-flex items-center gap-2 rounded-lg bg-jain-cta px-5 py-3 text-sm font-bold text-jain-navy transition hover:bg-amber-400 focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>Submit BBA Enquiry</span>
              </a>
              <a
                href={institution.brochureUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/30 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-jain-cta"
              >
                <Download className="h-4 w-4 text-jain-cta" aria-hidden="true" />
                <span>Download BBA Brochure</span>
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 5-Step Visual Admission Timeline (White Band) */}
      <section className="bg-white py-16 lg:py-20" aria-labelledby="timeline-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
              Step-by-Step Process
            </p>
            <h2
              id="timeline-heading"
              className="mt-2 font-serif text-3xl font-bold text-jain-navy sm:text-4xl"
            >
              5-Step BBA Admission Timeline
            </h2>
          </Reveal>

          <ol className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-5">
            {admissions.steps.map((step) => (
              <li
                key={step.stepNumber}
                className="relative flex flex-col rounded-2xl border border-jain-blue/15 bg-jain-ice/40 p-5"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-jain-navy font-tabular text-sm font-bold text-jain-cta shadow-xs">
                  0{step.stepNumber}
                </span>
                <h3 className="mt-4 font-serif text-base font-bold text-jain-navy">{step.title}</h3>
                <p className="mt-2 text-xs leading-relaxed text-slate-700">{step.description}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Eligibility, Part-I Languages & Required Documents (Ice-Blue Band) */}
      <section className="bg-jain-ice py-16 lg:py-20" aria-labelledby="eligibility-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-2xl border border-jain-blue/15 bg-white p-6 shadow-xs sm:p-8">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-jain-ice text-jain-royal">
                    <GraduationCap className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h2
                    id="eligibility-heading"
                    className="font-serif text-2xl font-bold text-jain-navy"
                  >
                    Eligibility &amp; Medium
                  </h2>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-700">
                  {admissions.eligibility}
                </p>

                <dl className="mt-5 grid grid-cols-1 gap-4 border-t border-slate-100 pt-5 sm:grid-cols-2">
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Duration
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-jain-navy">
                      {admissions.duration}
                    </dd>
                  </div>
                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                      Medium of Instruction
                    </dt>
                    <dd className="mt-1 text-sm font-semibold text-jain-navy">
                      {admissions.mediumOfInstruction}
                    </dd>
                  </div>
                </dl>
              </div>

              <div className="rounded-2xl border border-jain-blue/15 bg-white p-6 shadow-xs sm:p-8">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-jain-ice text-jain-royal">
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
              <div className="flex h-full flex-col rounded-2xl border border-jain-blue/15 bg-white p-6 shadow-xs sm:p-8">
                <div className="flex items-center gap-2.5">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-jain-navy text-jain-cta">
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
                      className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3 text-sm text-slate-700"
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
                  <a
                    href={institution.brochureUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-jain-navy px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-jain-royal focus-visible:ring-2 focus-visible:ring-jain-cta"
                  >
                    <Download className="h-3.5 w-3.5 text-jain-cta" aria-hidden="true" />
                    <span>Institutional Brochure PDF</span>
                  </a>

                  {calendarDoc?.file_url ? (
                    <a
                      href={calendarDoc.file_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-lg border border-jain-navy/20 bg-jain-ice px-4 py-2.5 text-xs font-semibold text-jain-navy transition hover:bg-jain-navy hover:text-white"
                    >
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Academic Calendar PDF</span>
                    </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-medium text-amber-900">
                      <FileClock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Academic Calendar [Pending Official Upload]</span>
                    </span>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Official Fee Structure & AICTE/UGC Fee Refund Policy (White Band) */}
      <section
        id="fees"
        className="scroll-mt-24 bg-white py-16 lg:py-20"
        aria-labelledby="fees-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
                <IndianRupee className="h-3.5 w-3.5" aria-hidden="true" />
                <span>AICTE APH 2024–27 Fee Transparency</span>
              </p>
              <h2
                id="fees-heading"
                className="mt-2 font-serif text-3xl font-bold text-jain-navy sm:text-4xl"
              >
                Official Fee Structure ({fees.academicYear})
              </h2>
              <p className="mt-2 text-sm text-slate-600">
                Sanctioned Intake: <strong className="font-tabular text-jain-navy">{fees.sanctionedIntake}</strong>
              </p>
            </div>

            {feePolicyDoc?.file_url ? (
              <a
                href={feePolicyDoc.file_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-jain-navy px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-jain-royal"
              >
                <Download className="h-4 w-4 text-jain-cta" aria-hidden="true" />
                <span>Download Fee Circular PDF</span>
              </a>
            ) : null}
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-jain-blue/15 shadow-xs">
            <div className="overflow-x-auto">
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
                        {row.notes && <p className="mt-0.5 text-xs text-slate-500">{row.notes}</p>}
                      </td>
                      <td className="px-5 py-4 font-tabular text-slate-800">{row.year1}</td>
                      <td className="px-5 py-4 font-tabular text-slate-800">{row.year2}</td>
                      <td className="px-5 py-4 font-tabular text-slate-800">{row.year3}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-3 text-xs text-slate-500">{fees.note}</p>

          {/* AICTE / UGC Fee Refund Policy */}
          <div className="mt-10 rounded-2xl border border-jain-blue/15 bg-jain-ice/60 p-6 sm:p-8">
            <div className="flex items-start gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-jain-navy text-jain-cta">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-serif text-2xl font-bold text-jain-navy">
                  {fees.refundPolicyTitle}
                </h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-700">
                  {fees.refundPolicySummary}
                </p>
              </div>
            </div>

            <div className="mt-6 overflow-hidden rounded-xl border border-slate-200 bg-white">
              <div className="overflow-x-auto">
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
          </div>
        </div>
      </section>

      {/* Embedded BBA Admissions Enquiry Form (Deep Navy Band) */}
      <section
        id="enquiry-form"
        className="scroll-mt-24 bg-jain-navy py-16 lg:py-20"
        aria-labelledby="admissions-enquiry-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <div className="text-white lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-cta">
                Start Your Application
              </p>
              <h2
                id="admissions-enquiry-heading"
                className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl"
              >
                Speak with Our BBA Admissions Counsellors
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-blue-100/90">
                Have questions about eligibility, Karnatak University registration, 5 Value
                Enhancement Programmes, or campus visits? Fill out the enquiry form or walk in to
                our Vidyanagar campus during visiting hours ({institution.visitingHours}).
              </p>
              <div className="mt-6 rounded-xl border border-white/15 bg-white/10 p-4 text-xs text-blue-100">
                <p className="font-semibold text-white">{institution.campusName}</p>
                <p className="mt-1">{institution.address}</p>
                <p className="mt-2 font-tabular font-semibold text-jain-cta">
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
