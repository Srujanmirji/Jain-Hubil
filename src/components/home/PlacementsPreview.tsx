import Link from 'next/link';
import { Briefcase } from 'lucide-react';
import type {
  PlacementsContentSettings,
  PlacementStat,
  Recruiter,
} from '@/types/database';
import { Reveal } from '@/components/motion/Reveal';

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
              <h2
                id="placements-preview-heading"
                className="mt-2 font-serif text-3xl font-bold text-white sm:text-4xl"
              >
                Placements and internships
              </h2>
              <p className="mt-4 text-base leading-relaxed text-blue-100/90">
                {placementsContent.cellOverview}
              </p>
            </div>

            <Link
              href="/placements"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-jain-cta px-5 py-3 text-sm font-bold text-jain-navy transition hover:bg-amber-400 lg:self-auto"
            >
              <span>View placement information</span>
            </Link>
          </div>
        </Reveal>

        {recruiters.length > 0 && (
          <div className="mt-8 border-y border-white/25 py-5">
            <h3 className="font-semibold">Past recruiters</h3>
            <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-2 text-sm text-blue-100">
              {recruiters.map((recruiter) => (
                <li key={recruiter.id}>{recruiter.name}</li>
              ))}
            </ul>
          </div>
        )}

        {/* Connect to Careers & Institutional Placement Stats */}
        <Reveal delay={0.16}>
          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border border-jain-cta/30 bg-jain-royal/50 p-6 lg:col-span-1">
              <div className="inline-flex items-center gap-2 text-xs font-bold text-jain-cta">
                <Briefcase className="h-4 w-4" aria-hidden="true" />
                <span>Campus recruitment</span>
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
                  <p className="text-xs font-semibold text-blue-200">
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
