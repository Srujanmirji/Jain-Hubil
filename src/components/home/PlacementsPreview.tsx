import Link from 'next/link';
import { ArrowRight, Briefcase, Building2 } from 'lucide-react';
import type {
  PlacementsContentSettings,
  PlacementStat,
  Recruiter,
} from '@/types/database';
import { Reveal } from '@/components/motion/Reveal';
import { AnimatedCounter } from '@/components/motion/AnimatedCounter';
import { InfiniteMarquee } from '@/components/motion/InfiniteMarquee';

export interface PlacementsPreviewProps {
  placementsContent: PlacementsContentSettings;
  stats: PlacementStat[];
  recruiters: Recruiter[];
}

export function PlacementsPreview({
  placementsContent,
  stats,
  recruiters,
}: PlacementsPreviewProps) {
  return (
    <section
      aria-labelledby="placements-preview-heading"
      className="bg-jain-navy py-16 text-white lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-cta">
                Career Guidance &amp; Placement Cell
              </p>
              <h2
                id="placements-preview-heading"
                className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl"
              >
                Connecting BBA Graduates to{' '}
                <span className="italic text-jain-cta">Corporate Careers</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-blue-100/90">
                {placementsContent.cellOverview}
              </p>
            </div>

            <Link
              href="/placements"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-jain-cta px-5 py-3 text-sm font-bold text-jain-navy transition hover:bg-amber-400 lg:self-auto"
            >
              <span>Explore Placements &amp; Internships</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {/* AnimatedCounter KPI highlights */}
        <Reveal delay={0.1}>
          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                Career &amp; Interview Mentoring
              </p>
              <p className="mt-2 font-serif text-4xl font-bold text-jain-cta">
                <AnimatedCounter value={100} suffix="%" />
              </p>
              <p className="mt-1.5 text-sm text-blue-100/80">
                Aptitude, GD, resume clinics &amp; mock interviews across Semesters I–VI
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                Integrated Value-Added Certifications
              </p>
              <p className="mt-2 font-serif text-4xl font-bold text-jain-cta">
                <AnimatedCounter value={5} suffix=" VEPs" />
              </p>
              <p className="mt-1.5 text-sm text-blue-100/80">
                Capital markets, digital marketing, event management, EDI &amp; branding
              </p>
            </div>

            <div className="rounded-2xl border border-white/15 bg-white/5 p-6 backdrop-blur-sm">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                Structured Academic Progression
              </p>
              <p className="mt-2 font-serif text-4xl font-bold text-jain-cta">
                <AnimatedCounter value={6} suffix=" Semesters" />
              </p>
              <p className="mt-1.5 text-sm text-blue-100/80">
                Culminating in industry internships, dissertation &amp; Connect to Careers drive
              </p>
            </div>
          </div>
        </Reveal>

        {/* Recruiter Marquee */}
        <div className="mt-12">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.2em] text-blue-200">
            Verified Past Recruiters &amp; Industry Partners
          </p>
          <div className="rounded-2xl border border-white/10 bg-white/5 py-5">
            <InfiniteMarquee speedSeconds={26}>
              {recruiters.map((recruiter) => (
                <div
                  key={recruiter.id}
                  className="flex items-center gap-3 rounded-xl border border-white/15 bg-jain-royal/60 px-5 py-3 shadow-sm"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-jain-cta">
                    <Building2 className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{recruiter.name}</p>
                    {recruiter.sector && (
                      <p className="text-xs text-blue-200/80">{recruiter.sector}</p>
                    )}
                  </div>
                </div>
              ))}
            </InfiniteMarquee>
          </div>
        </div>

        {/* Connect to Careers & Institutional Placement Stats */}
        <Reveal delay={0.16}>
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-jain-cta/30 bg-jain-royal/50 p-6 lg:col-span-1">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-jain-cta">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                <span>Flagship Drive</span>
              </div>
              <h3 className="mt-2 font-serif text-2xl font-bold text-white">
                Connect to Careers
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-blue-100/90">
                {placementsContent.connectToCareersHighlight}
              </p>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-2">
              {stats.slice(0, 4).map((stat) => (
                <div
                  key={stat.id}
                  className="rounded-2xl border border-white/10 bg-white/5 p-5"
                >
                  <p className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                    {stat.label}
                  </p>
                  <p className="mt-1.5 font-serif text-lg font-bold text-white">
                    {stat.value}
                  </p>
                  {stat.note && (
                    <p className="mt-1 text-xs leading-relaxed text-blue-200/80">
                      {stat.note}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
