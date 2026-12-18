import type { Metadata } from 'next';
import Link from 'next/link';
import { ExternalLink, PhoneCall, Scale, ShieldAlert } from 'lucide-react';
import { getCommittees, getSiteSettings } from '@/lib/data';
import { CommitteesView } from '@/components/compliance/CommitteesView';
import { Reveal } from '@/components/motion/Reveal';

export const metadata: Metadata = {
  title: 'Statutory Committees & Cells — Anti-Ragging, SGRC, ICC (POSH), SC/ST & IQAC',
  description:
    'AICTE APH 2024–27 statutory committees at JAIN College, Hubli: Anti-Ragging Committee & Squad (1800-180-5522), SGRC & Karnatak University Ombudsman, ICC (POSH), SC/ST & Equal Opportunity Cell, and IQAC.',
};

export default async function CommitteesPage() {
  const [settings, committees] = await Promise.all([getSiteSettings(), getCommittees()]);
  const { institution } = settings;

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
            <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-jain-cta">
              <Scale className="h-4 w-4" aria-hidden="true" />
              <span>AICTE APH 2024–27 · Student Welfare &amp; Governance</span>
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl">
              Statutory Committees &amp; Cells
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-blue-100/90 sm:text-lg">
              {institution.name} maintains dedicated statutory committees for campus safety,
              grievance redressal, equal opportunity, and internal quality assurance in compliance
              with AICTE, UGC, and Karnatak University, Dharwad regulations.
            </p>
          </Reveal>

          {/* National Anti-Ragging Emergency Strip */}
          <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-amber-300/35 bg-amber-400/15 p-5 sm:flex-row sm:items-center">
            <div className="flex items-start gap-3">
              <ShieldAlert className="mt-0.5 h-6 w-6 shrink-0 text-jain-cta" aria-hidden="true" />
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-jain-cta">
                  Zero-Tolerance Anti-Ragging Helpline (24x7 Toll-Free)
                </p>
                <p className="mt-1 font-tabular text-lg font-extrabold text-white">
                  {institution.antiRaggingHelpline}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <a
                href={`tel:${institution.antiRaggingHelpline}`}
                className="inline-flex items-center gap-1.5 rounded-lg bg-jain-cta px-4 py-2.5 text-xs font-bold text-jain-navy transition hover:bg-amber-400 focus-visible:ring-2 focus-visible:ring-white"
              >
                <PhoneCall className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call Helpline</span>
              </a>
              <a
                href={institution.antiRaggingPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/30 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-jain-cta"
              >
                <span>antiragging.in</span>
                <ExternalLink className="h-3.5 w-3.5 text-jain-cta" aria-hidden="true" />
              </a>
              <Link
                href="/grievance"
                className="inline-flex items-center gap-1.5 rounded-lg border border-white/30 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-jain-cta"
              >
                <span>Lodge Grievance Online</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Tabbed Committees View (Ice-Blue Band) */}
      <section className="bg-jain-ice py-16 lg:py-20" aria-label="Statutory Committees Directory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <CommitteesView committees={committees} />
        </div>
      </section>
    </>
  );
}
