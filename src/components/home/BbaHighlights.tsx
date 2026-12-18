import Link from 'next/link';
import { ArrowRight, BookOpen, CheckCircle2, Sparkles } from 'lucide-react';
import type { BbaContentSettings } from '@/types/database';
import { Reveal } from '@/components/motion/Reveal';
import { StaggerGrid, StaggerItem } from '@/components/motion/StaggerGrid';

export interface BbaHighlightsProps {
  bbaContent: BbaContentSettings;
}

export function BbaHighlights({ bbaContent }: BbaHighlightsProps) {
  return (
    <section
      aria-labelledby="bba-highlights-heading"
      className="bg-jain-ice py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
                Why JAIN College, Hubli BBA
              </p>
              <h2
                id="bba-highlights-heading"
                className="mt-2 font-serif text-3xl font-bold text-jain-navy sm:text-4xl"
              >
                Management Education Enriched with{' '}
                <span className="text-jain-royal">5 Value Enhancement Programmes</span>
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-700">
                {bbaContent.overview}
              </p>
            </div>

            <Link
              href="/bba"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg bg-jain-navy px-5 py-3 text-sm font-semibold text-white transition hover:bg-jain-royal lg:self-auto"
            >
              <span>Explore Full BBA Programme</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        {/* 5 Value Enhancement Programmes Grid */}
        <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {bbaContent.valueEnhancementPrograms.map((vep, idx) => (
            <StaggerItem key={vep.id} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-jain-blue/15 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-jain-ice px-3 py-1 text-xs font-semibold text-jain-royal">
                    <Sparkles className="h-3.5 w-3.5 text-jain-cta" aria-hidden="true" />
                    {vep.focusArea}
                  </span>
                  <span className="font-tabular text-xs font-bold text-slate-400">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-xl font-bold text-jain-navy">
                  {vep.title}
                </h3>

                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                  {vep.description}
                </p>

                <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4">
                  {vep.outcomes.map((outcome) => (
                    <li
                      key={outcome}
                      className="flex items-start gap-2 text-xs font-medium text-slate-700"
                    >
                      <CheckCircle2
                        className="mt-0.5 h-3.5 w-3.5 shrink-0 text-jain-blue"
                        aria-hidden="true"
                      />
                      <span>{outcome}</span>
                    </li>
                  ))}
                </ul>
              </article>
            </StaggerItem>
          ))}

          {/* 6th slot: Academic Degree Card linking to Curriculum */}
          <StaggerItem className="h-full">
            <div className="flex h-full flex-col justify-between rounded-2xl bg-jain-navy p-6 text-white shadow-md">
              <div>
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-white/10 text-jain-cta">
                  <BookOpen className="h-5 w-5" aria-hidden="true" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-wider text-blue-200">
                  {bbaContent.duration}
                </p>
                <h3 className="mt-1 font-serif text-2xl font-bold text-white">
                  {bbaContent.degreeAwarded}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-blue-100/90">
                  {bbaContent.assessmentStructure}
                </p>
              </div>

              <Link
                href="/bba#curriculum"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-jain-cta transition hover:text-amber-300"
              >
                <span>View Semester I–VI Curriculum</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </StaggerItem>
        </StaggerGrid>

        {/* Pedagogy Snapshot */}
        <Reveal delay={0.12}>
          <div className="mt-12 rounded-2xl border border-jain-blue/15 bg-white p-6 sm:p-8">
            <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
              <h3 className="font-serif text-2xl font-bold text-jain-navy">
                Experiential BBA Pedagogy
              </h3>
              <span className="text-xs font-semibold uppercase tracking-wider text-jain-blue">
                Beyond Classroom Theory
              </span>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {bbaContent.pedagogy.map((item) => (
                <div
                  key={item.title}
                  className="rounded-xl border border-slate-100 bg-jain-ice/40 p-4"
                >
                  <h4 className="text-sm font-bold text-jain-navy">{item.title}</h4>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
