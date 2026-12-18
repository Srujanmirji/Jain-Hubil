import Link from 'next/link';
import { Award, Building2, FileCheck2, Landmark, ArrowRight } from 'lucide-react';
import type { InstitutionSettings } from '@/types/database';
import { Reveal } from '@/components/motion/Reveal';

export interface TrustStripProps {
  institution: InstitutionSettings;
}

const TRUST_PILLARS = [
  {
    icon: FileCheck2,
    title: 'AICTE Approved',
    detail: 'APH 2024–27 compliant governance & mandatory disclosure',
  },
  {
    icon: Landmark,
    title: 'Affiliated to Karnatak University, Dharwad',
    detail: '3-Year (6-Semester) full-time BBA degree',
  },
  {
    icon: Award,
    title: 'Recognised by Govt. of Karnataka',
    detail: 'Dedicated undergraduate management campus in Vidyanagar',
  },
  {
    icon: Building2,
    title: 'JGI Group Legacy',
    detail: 'Backed by Jain Group of Institutions educational excellence',
  },
];

export function TrustStrip({ institution }: TrustStripProps) {
  return (
    <section
      id="trust-strip"
      aria-label="Statutory Accreditations and Institutional Recognition"
      className="border-b border-slate-200 bg-white py-10"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {TRUST_PILLARS.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <div
                  key={pillar.title}
                  className="flex items-start gap-3.5 rounded-xl border border-slate-100 bg-slate-50/70 p-4"
                >
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-jain-ice text-jain-royal">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div>
                    <h2 className="text-sm font-bold text-jain-navy">{pillar.title}</h2>
                    <p className="mt-1 text-xs leading-relaxed text-slate-600">
                      {pillar.detail}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-xl border border-jain-blue/15 bg-jain-ice/60 px-5 py-3.5">
            <p className="text-sm text-slate-700">
              <span className="font-semibold text-jain-navy">{institution.name}</span> —{' '}
              {institution.recognition} · {institution.affiliation}
            </p>
            <Link
              href="/mandatory-disclosure"
              className="inline-flex items-center gap-1.5 text-sm font-bold text-jain-royal transition hover:text-jain-navy"
            >
              <span>AICTE Mandatory Disclosure</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
