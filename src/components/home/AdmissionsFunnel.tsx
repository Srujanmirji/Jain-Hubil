'use client';

import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import type { AdmissionsSettings } from '@/types/database';
import { useEnquiryDrawer } from '@/components/layout/SiteShell';
import { Reveal } from '@/components/motion/Reveal';
import { StaggerGrid, StaggerItem } from '@/components/motion/StaggerGrid';

export interface AdmissionsFunnelProps {
  admissions: AdmissionsSettings;
}

export function AdmissionsFunnel({ admissions }: AdmissionsFunnelProps) {
  const { openEnquiryDrawer } = useEnquiryDrawer();

  return (
    <section
      aria-labelledby="admissions-funnel-heading"
      className="bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
              Admissions {admissions.academicYear} · Vidyanagar BBA Campus
            </p>
            <h2
              id="admissions-funnel-heading"
              className="mt-2 font-serif text-3xl font-bold text-jain-navy sm:text-4xl"
            >
              5-Step BBA Admission Process
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              {admissions.duration} · Medium of Instruction: {admissions.mediumOfInstruction}.
              Transparent merit-based admissions as per Karnatak University, Dharwad &amp; AICTE
              norms.
            </p>
          </div>
        </Reveal>

        {/* 5-step visual timeline */}
        <StaggerGrid className="relative mt-12 grid grid-cols-1 gap-5 md:grid-cols-5">
          {admissions.steps.map((step) => (
            <StaggerItem key={step.stepNumber} className="h-full">
              <div className="relative flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50/70 p-5 transition hover:border-jain-blue/40 hover:bg-white hover:shadow-md">
                <div className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-full bg-jain-navy font-tabular text-sm font-bold text-jain-cta">
                    0{step.stepNumber}
                  </span>
                  <CheckCircle2
                    className="h-4 w-4 text-jain-blue/40"
                    aria-hidden="true"
                  />
                </div>
                <h3 className="mt-4 font-serif text-lg font-bold text-jain-navy">
                  {step.title}
                </h3>
                <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">
                  {step.description}
                </p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGrid>

        {/* Action Banner */}
        <Reveal delay={0.14}>
          <div className="mt-10 flex flex-col items-center justify-between gap-5 rounded-2xl bg-jain-navy px-6 py-7 text-white sm:flex-row sm:px-8">
            <div>
              <h3 className="font-serif text-2xl font-bold text-white">
                Ready to Begin Your BBA Journey in Hubli?
              </h3>
              <p className="mt-1 text-sm text-blue-100/90">
                Speak with our Vidyanagar campus admissions counsellors or review fees and refund
                policy.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={openEnquiryDrawer}
                className="inline-flex items-center gap-2 rounded-lg bg-jain-cta px-5 py-3 text-sm font-bold text-jain-navy transition hover:bg-amber-400"
              >
                <span>Enquire for BBA</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <Link
                href="/admissions"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-5 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <span>Fees &amp; Details</span>
              </Link>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
