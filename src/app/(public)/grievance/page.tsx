import type { Metadata } from 'next';
import Link from 'next/link';
import { Lock, Scale, ShieldCheck, Ticket } from 'lucide-react';
import { getSiteSettings } from '@/lib/data';
import { GrievancePortal } from '@/components/forms/GrievancePortal';
import { Reveal } from '@/components/motion/Reveal';

export const metadata: Metadata = {
  title: 'Online Grievance Redressal Portal (SGRC) & Ticket Tracker',
  description:
    'Lodge a confidential or anonymous grievance with the Student Grievance Redressal Committee (SGRC) at JAIN College, Hubli and track status using your Ticket ID (JCH-GRV-YYYY-XXXX).',
};

export default async function GrievancePage() {
  const settings = await getSiteSettings();
  const { institution } = settings;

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
              <Scale className="h-4 w-4" aria-hidden="true" />
              <span>AICTE Redressal of Grievance Regulations · SGRC</span>
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl">
              Online Grievance Redressal Portal
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-blue-100/90 sm:text-lg">
              Students, faculty, parents, and staff of {institution.name} can lodge grievances
              confidentially or anonymously, attach supporting documents (PDF/JPG/PNG up to 5 MB),
              and track SGRC resolution progress via Ticket ID.
            </p>
          </Reveal>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-white/15 bg-white/10 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-jain-cta">
                <Ticket className="h-4 w-4" aria-hidden="true" />
                <span>Instant Ticket ID</span>
              </div>
              <p className="mt-1.5 text-xs text-blue-100">
                Every submission receives a unique <span className="font-tabular">JCH-GRV-YYYY-XXXX</span>{' '}
                tracking number.
              </p>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/10 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-jain-cta">
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span>Zero-PII Public Lookup</span>
              </div>
              <p className="mt-1.5 text-xs text-blue-100">
                Status lookup displays only ticket status and resolution note — never personal
                contact details or attachments.
              </p>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/10 p-4">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-jain-cta">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>KUD Ombudsman Escalation</span>
              </div>
              <p className="mt-1.5 text-xs text-blue-100">
                View SGRC members and Karnatak University Ombudsman details on our{' '}
                <Link href="/committees" className="font-semibold text-white underline">
                  Statutory Committees
                </Link>{' '}
                page.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Grievance Submission & Tracker Workspace (Ice-Blue Band) */}
      <section className="bg-jain-ice py-16 lg:py-20" aria-label="Grievance Submission and Status Tracker">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <GrievancePortal institution={institution} />
        </div>
      </section>
    </>
  );
}
