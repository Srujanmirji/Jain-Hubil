import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  GraduationCap,
  PlayCircle,
  Sparkles,
  Target,
} from 'lucide-react';
import { getBbaSemesters, getDocuments, getSiteSettings } from '@/lib/data';
import { SemesterCurriculumTabs } from '@/components/bba/SemesterCurriculumTabs';
import { Reveal } from '@/components/motion/Reveal';
import { StaggerGrid, StaggerItem } from '@/components/motion/StaggerGrid';

export const metadata: Metadata = {
  title: 'BBA Programme (3 Years / 6 Semesters) — Curriculum, VEPs & Outcomes',
  description:
    'Explore the 3-Year (6-Semester) Bachelor of Business Administration (BBA) at JAIN College, Hubli — affiliated to Karnatak University, Dharwad with 5 Value Enhancement Programmes.',
};

const GUIDE_LINKS = [
  { href: '#about-bba', label: 'About BBA' },
  { href: '#objectives-outcomes', label: 'Objectives & Outcomes' },
  { href: '#veps', label: '5 Value Enhancement Programmes' },
  { href: '#curriculum', label: 'Semester I–VI Curriculum' },
  { href: '#pedagogy', label: 'Pedagogy & Assessment' },
];

export default async function BbaPage() {
  const [settings, semesters, syllabusDocs] = await Promise.all([
    getSiteSettings(),
    getBbaSemesters(),
    getDocuments('syllabus'),
  ]);

  const { institution, bba_content: bba, fees, about_content: about } = settings;
  const hodMessage = about.leadershipMessages.find((m) => m.id === 'hod-bba');
  const syllabusDoc = syllabusDocs[0] ?? null;

  const quickFacts = [
    { label: 'Degree', value: bba.degreeAwarded },
    { label: 'Duration', value: bba.duration },
    { label: 'Affiliation', value: bba.affiliatingUniversity },
    { label: 'Approval', value: institution.recognition },
    { label: 'Sanctioned Intake', value: fees.sanctionedIntake },
    { label: 'Campus', value: institution.campusName },
  ];

  return (
    <>
      {/* Christ-Inspired Deep Navy Programme Hero */}
      <section className="relative overflow-hidden bg-jain-navy py-16 text-white lg:py-20">
        <div
          className="pointer-events-none absolute -right-24 -top-24 h-96 w-96 rounded-full bg-jain-bright/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
            <Reveal direction="down" distance={14} className="lg:col-span-7">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-cta">
                Undergraduate Management Programme
              </p>
              <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl">
                {bba.programName}
              </h1>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-blue-100/90 sm:text-lg">
                Industry-oriented management education at {institution.name} combining Karnatak
                University academic rigour, 5 hands-on Value Enhancement Programmes, and dedicated
                corporate mentoring.
              </p>

              {/* Programme Tags */}
              <div className="mt-6 flex flex-wrap gap-2.5">
                {[
                  '3 Years · 6 Semesters',
                  'Full-Time On Campus',
                  'Karnatak University, Dharwad',
                  'AICTE Approved',
                ].map((tag) => (
                  <span
                    key={tag}
                    className="inline-flex items-center rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-blue-50 backdrop-blur-xs"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </Reveal>

            {/* Optional HOD Intro Video Box or HOD Message Highlight */}
            <Reveal delay={0.1} className="lg:col-span-5">
              {bba.hodVideoUrl ? (
                <div className="overflow-hidden rounded-2xl border border-white/20 bg-slate-950 shadow-2xl">
                  <div className="aspect-video w-full">
                    <iframe
                      src={bba.hodVideoUrl}
                      title="HOD Introduction to BBA Programme"
                      className="h-full w-full"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  </div>
                  <div className="flex items-center gap-2 bg-jain-royal/60 px-4 py-3 text-xs font-semibold text-blue-100">
                    <PlayCircle className="h-4 w-4 text-jain-cta" aria-hidden="true" />
                    <span>HOD Programme Introduction — {hodMessage?.name ?? 'Department of BBA'}</span>
                  </div>
                </div>
              ) : (
                <div className="rounded-2xl border border-white/20 bg-white/10 p-6 backdrop-blur-md">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-jain-cta">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span>From the Desk of HOD – BBA</span>
                  </div>
                  <blockquote className="mt-3 font-serif text-lg italic leading-relaxed text-white">
                    &ldquo;
                    {hodMessage?.quote ??
                      'We build self-confidence, business acumen, and practical decision-making in every BBA student.'}
                    &rdquo;
                  </blockquote>
                  <p className="mt-3 text-xs leading-relaxed text-blue-100/90">
                    {hodMessage?.message}
                  </p>
                  <div className="mt-4 border-t border-white/15 pt-3">
                    <p className="text-sm font-bold text-white">
                      {hodMessage?.name ?? 'Mrs. Tanuja B'}
                    </p>
                    <p className="text-xs text-blue-200">
                      {hodMessage?.role ?? 'Assistant Professor & Head of Department (BBA)'}
                    </p>
                  </div>
                </div>
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* Main 2-Column Editorial Layout: Sticky Left Programme Guide + Right Content */}
      <section className="bg-slate-50 py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Sticky Left Sidebar */}
            <aside className="lg:col-span-4" aria-label="BBA Programme Guide">
              <div className="space-y-6 lg:sticky lg:top-24">
                {/* Programme Guide Jump Nav */}
                <nav
                  aria-label="On this page"
                  className="rounded-2xl border border-jain-blue/15 bg-white p-6 shadow-xs"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
                    Programme Guide
                  </p>
                  <ul className="mt-4 space-y-1.5">
                    {GUIDE_LINKS.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          className="flex items-center justify-between rounded-lg px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-jain-ice hover:text-jain-navy focus-visible:ring-2 focus-visible:ring-jain-cta"
                        >
                          <span>{item.label}</span>
                          <ArrowRight className="h-3.5 w-3.5 text-jain-blue" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                {/* Quick Facts Card */}
                <div className="rounded-2xl bg-jain-navy p-6 text-white shadow-md">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-cta">
                    Quick Facts
                  </p>
                  <dl className="mt-4 divide-y divide-white/15 text-sm">
                    {quickFacts.map((fact) => (
                      <div key={fact.label} className="py-3 first:pt-0 last:pb-0">
                        <dt className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                          {fact.label}
                        </dt>
                        <dd className="mt-0.5 font-medium text-white">{fact.value}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6 flex flex-col gap-2.5">
                    <Link
                      href="/admissions#enquiry-form"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-jain-cta px-4 py-3 text-sm font-bold text-jain-navy transition hover:bg-amber-400 focus-visible:ring-2 focus-visible:ring-white"
                    >
                      <span>Apply Now for BBA</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/admissions#fees"
                      className="inline-flex w-full items-center justify-center rounded-lg border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-jain-cta"
                    >
                      View Fee Structure &amp; Refund Policy
                    </Link>
                  </div>
                </div>
              </div>
            </aside>

            {/* Right Main Content Column */}
            <div className="space-y-12 lg:col-span-8">
              {/* About BBA */}
              <section
                id="about-bba"
                aria-labelledby="about-bba-heading"
                className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
              >
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
                  Programme Overview
                </p>
                <h2
                  id="about-bba-heading"
                  className="mt-2 font-serif text-2xl font-bold text-jain-navy sm:text-3xl"
                >
                  About the BBA Programme
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-700">{bba.overview}</p>
              </section>

              {/* 9 Objectives & 7 Program Outcomes */}
              <section
                id="objectives-outcomes"
                aria-labelledby="objectives-outcomes-heading"
                className="scroll-mt-24 space-y-6"
              >
                <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-jain-ice text-jain-royal">
                      <Target className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-jain-blue">
                        9 Programme Educational Objectives
                      </p>
                      <h2
                        id="objectives-outcomes-heading"
                        className="font-serif text-2xl font-bold text-jain-navy"
                      >
                        Programme Objectives
                      </h2>
                    </div>
                  </div>
                  <ol className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {bba.objectives.map((obj, idx) => (
                      <li
                        key={obj}
                        className="flex items-start gap-3 rounded-xl border border-slate-100 bg-slate-50/70 p-3.5 text-sm leading-relaxed text-slate-700"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-jain-navy font-tabular text-xs font-bold text-jain-cta">
                          {idx + 1}
                        </span>
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="rounded-2xl border border-jain-blue/15 bg-jain-ice/70 p-6 sm:p-8">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-jain-navy text-jain-cta">
                      <Award className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="text-xs font-bold uppercase tracking-wider text-jain-blue">
                        7 Graduate Attributes
                      </p>
                      <h3 className="font-serif text-2xl font-bold text-jain-navy">
                        Programme Outcomes
                      </h3>
                    </div>
                  </div>
                  <ul className="mt-5 space-y-3">
                    {bba.outcomes.map((outcome) => (
                      <li
                        key={outcome}
                        className="flex items-start gap-2.5 rounded-xl bg-white p-3.5 text-sm leading-relaxed text-slate-700 shadow-2xs"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-jain-blue"
                          aria-hidden="true"
                        />
                        <span>{outcome}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* 5 Value Enhancement Programmes */}
              <section id="veps" aria-labelledby="veps-heading" className="scroll-mt-24">
                <div className="mb-5">
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
                    <Sparkles className="h-3.5 w-3.5 text-jain-cta" aria-hidden="true" />
                    <span>Career-Ready Differentiators</span>
                  </p>
                  <h2
                    id="veps-heading"
                    className="mt-1 font-serif text-2xl font-bold text-jain-navy sm:text-3xl"
                  >
                    5 Integrated Value Enhancement Programmes (VEPs)
                  </h2>
                </div>

                <StaggerGrid className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {bba.valueEnhancementPrograms.map((vep, idx) => (
                    <StaggerItem key={vep.id} className="h-full">
                      <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="rounded-full bg-jain-ice px-2.5 py-0.5 font-tabular text-[11px] font-bold text-jain-navy">
                            VEP 0{idx + 1}
                          </span>
                          <span className="text-[11px] font-semibold text-jain-royal">
                            {vep.focusArea}
                          </span>
                        </div>
                        <h3 className="mt-3 font-serif text-lg font-bold text-jain-navy">
                          {vep.title}
                        </h3>
                        <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                          {vep.description}
                        </p>
                        <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-3">
                          {vep.outcomes.map((item) => (
                            <li
                              key={item}
                              className="flex items-center gap-2 text-xs font-medium text-slate-700"
                            >
                              <CheckCircle2
                                className="h-3.5 w-3.5 shrink-0 text-jain-blue"
                                aria-hidden="true"
                              />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                      </article>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </section>

              {/* Interactive Semester I-VI Curriculum Tabs */}
              <section id="curriculum" aria-labelledby="curriculum-heading" className="scroll-mt-24">
                <h2 id="curriculum-heading" className="sr-only">
                  BBA Semester I to VI Curriculum
                </h2>
                <SemesterCurriculumTabs semesters={semesters} syllabusDoc={syllabusDoc} />
              </section>

              {/* Pedagogy & Assessment */}
              <section
                id="pedagogy"
                aria-labelledby="pedagogy-heading"
                className="scroll-mt-24 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs sm:p-8"
              >
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
                  Teaching &amp; Learning Methodology
                </p>
                <h2
                  id="pedagogy-heading"
                  className="mt-1 font-serif text-2xl font-bold text-jain-navy sm:text-3xl"
                >
                  Pedagogy &amp; Assessment Structure
                </h2>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  {bba.pedagogy.map((item) => (
                    <div
                      key={item.title}
                      className="rounded-xl border border-jain-blue/15 bg-jain-ice/40 p-4"
                    >
                      <div className="flex items-center gap-2">
                        <BookOpen className="h-4 w-4 text-jain-royal" aria-hidden="true" />
                        <h3 className="font-serif text-base font-bold text-jain-navy">
                          {item.title}
                        </h3>
                      </div>
                      <p className="mt-2 text-sm leading-relaxed text-slate-700">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-6 rounded-xl border border-jain-navy/15 bg-jain-navy p-5 text-white">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-jain-cta">
                    <ClipboardCheck className="h-4 w-4" aria-hidden="true" />
                    <span>Examination &amp; Continuous Assessment</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-blue-100">
                    {bba.assessmentStructure}
                  </p>
                </div>
              </section>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
