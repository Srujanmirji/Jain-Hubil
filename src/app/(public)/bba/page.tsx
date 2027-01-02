import type { Metadata } from 'next';
import { isPublishedDocument } from '@/lib/document-availability';
import { publishedText } from '@/lib/published-text';
import { PublicPageHeader } from '@/components/layout/PublicPageHeader';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Award,
  CheckCircle2,
  GraduationCap,
  PlayCircle,
  Sparkles,
  Target,
} from 'lucide-react';
import { getBbaSemesters, getDocuments, getSiteSettings } from '@/lib/data';
import { CourseStructure } from '@/components/bba/CourseStructure';
import { ProgrammeGraphic } from '@/components/bba/ProgrammeGraphic';
import { SemesterCurriculum } from '@/components/bba/SemesterCurriculum';
import { BBA_SECTIONS } from '@/components/layout/navigation';
import { Reveal } from '@/components/motion/Reveal';
import { StaggerGrid, StaggerItem } from '@/components/motion/StaggerGrid';

export const metadata: Metadata = {
  title: 'BBA Programme (3 Years / 6 Semesters) — Curriculum, VEPs & Outcomes',
  description:
    'Explore the 3-Year (6-Semester) Bachelor of Business Administration (BBA) at JAIN College, Hubballi — affiliated to Karnatak University, Dharwad with integrated Value Enhancement Programmes.',
};

const GUIDE_LINKS = BBA_SECTIONS.map(([label, href]) => ({ label, href: href.replace('/bba', '') }));

// College photos for the Skill Development topics, matched by title.
const SKILL_PHOTOS: Record<string, { src: string; alt: string }> = {
  'AI & Business Analytics + Case Studies': {
    src: '/images/client/albums/motilal-oswal-investment-2024-25/photo-3.jpg',
    alt: 'Students watching a presentation in the college seminar hall',
  },
  'Current News Awareness (CNA) & Weekly Management Activities': {
    src: '/images/client/albums/b-plan-2026-27/photo-2.jpg',
    alt: 'A student team presenting charts at the B-Plan competition',
  },
  'Entrepreneurial Talks & Industrial Visits': {
    src: '/images/client/albums/industrial-visit-2024-25/photo-3.jpg',
    alt: 'Students listening to a guide inside a warehouse on an industrial visit',
  },
  'Soft Skills Program, Mandatory Industry Internship & Merit Scholarships': {
    src: '/images/client/albums/connect-to-career-2024-25/photo-2.jpg',
    alt: 'A student in a one-to-one interview at Connect to Career',
  },
};

export default async function BbaPage() {
  const [settings, semesters, syllabusDocs] = await Promise.all([
    getSiteSettings(),
    getBbaSemesters(),
    getDocuments('syllabus'),
  ]);

  const { institution, bba_content: bba, fees, about_content: about } = settings;
  const hodMessage = about.leadershipMessages.find((m) => m.id === 'hod-bba');
  const syllabusDoc = syllabusDocs.find(isPublishedDocument) ?? null;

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
      <PublicPageHeader
        title={bba.programName}
        shortTitle="BBA programme"
        eyebrow={bba.programName}
        heroStat={{ value: '03', label: 'YEARS' }}
        description={`${bba.duration} · ${institution.affiliation}`}
        imageSrc="/images/client/albums/infinity-fest-2025-26/photo-3.jpg"
        imagePosition="center 40%"
        actions={
          <Link className="jgi-button" href="/admissions">
            <span>BBA admissions</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        }
      />

      {/* Mobile & Tablet Horizontal Jump Nav (Desktop uses sticky left sidebar) */}
      <nav aria-label="BBA sections" className="jgi-wrap jgi-section-nav lg:hidden">
        {GUIDE_LINKS.map((item) => (
          <a key={item.href} href={item.href}>
            {item.label}
          </a>
        ))}
      </nav>

      {/* Main 2-Column Editorial Layout: Sticky Left Programme Guide + Right Content */}
      <section className="jgi-interior-section">
        <div className="jgi-wrap">
          <div className="jgi-bba-layout">
            {/* Right Main Content Column */}
            <div className="jgi-bba-content space-y-10">
              {/* About BBA */}
              <section
                id="about-bba"
                aria-labelledby="about-bba-heading"
                className="scroll-mt-24 border-t border-jain-border pt-5 sm:pt-7"
              >
                <h2
                  id="about-bba-heading"
                  className="mt-2 font-serif text-2xl font-bold text-jain-navy sm:text-3xl"
                >
                  About the BBA Programme
                </h2>
                <p className="mt-4 text-base leading-relaxed text-slate-700">{bba.overview}</p>
              </section>

            {/* Optional HOD Intro Video Box or HOD Message Highlight */}
            <Reveal delay={0.1} className="mt-8">
              {bba.hodVideoUrl ? (
                <div className="overflow-hidden border border-jain-border bg-jain-navy ">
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
                    <PlayCircle className="h-4 w-4 text-jain-blue" aria-hidden="true" />
                    <span>HOD Programme Introduction — {hodMessage?.name ?? 'Department of BBA'}</span>
                  </div>
                </div>
              ) : hodMessage ? (
                <div className="border border-jain-border bg-jain-ice p-6 ">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-jain-blue">
                    <GraduationCap className="h-4 w-4" aria-hidden="true" />
                    <span>From the faculty</span>
                  </div>
                  <blockquote className="mt-3 font-serif text-lg italic leading-relaxed text-jain-navy">
                    &ldquo;
                    {hodMessage.quote}
                    &rdquo;
                  </blockquote>
                  <p className="mt-3 text-xs leading-relaxed text-jain-muted">
                    {hodMessage?.message}
                  </p>
                  <div className="mt-4 border-t border-jain-border pt-3">
                    <p className="text-sm font-bold text-jain-navy">
                      {hodMessage.name}
                    </p>
                    <p className="text-xs text-jain-muted">
                      {hodMessage.role}
                    </p>
                  </div>
                </div>
              ) : null}
            </Reveal>

              {/* 9 Objectives & 7 Program Outcomes */}
              <section
                id="objectives-outcomes"
                aria-labelledby="objectives-outcomes-heading"
                className="scroll-mt-24 space-y-6"
              >
                <div className="border-t border-jain-border pt-5 sm:pt-7">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center bg-jain-ice text-jain-royal">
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
                        className="flex items-start gap-3 border-t border-jain-border py-2.5 text-sm leading-relaxed text-slate-700"
                      >
                        <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-jain-navy font-tabular text-xs font-bold text-jain-ice">
                          {idx + 1}
                        </span>
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div id="programme-outcomes" className="scroll-mt-24 border border-jain-blue/15 bg-jain-ice/70 p-6 sm:p-8">
                  <div className="flex items-center gap-2.5">
                    <span className="inline-flex h-9 w-9 items-center justify-center bg-jain-navy text-jain-ice">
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
                        className="flex items-start gap-2.5 bg-white p-3.5 text-sm leading-relaxed text-slate-700 "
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

              {/* Value Enhancement Programmes */}
              <section id="veps" aria-labelledby="veps-heading" className="scroll-mt-24">
                <div className="mb-5">
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
                    <Sparkles className="h-3.5 w-3.5 text-jain-ice" aria-hidden="true" />
                    <span>Skills alongside the degree</span>
                  </p>
                  <h2
                    id="veps-heading"
                    className="mt-1 font-serif text-2xl font-bold text-jain-navy sm:text-3xl"
                  >
                    {bba.valueEnhancementPrograms.length} Integrated Value Enhancement Programmes (VEPs)
                  </h2>
                </div>

                <StaggerGrid className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-3">
                  {bba.valueEnhancementPrograms.map((vep, idx) => (
                    <StaggerItem key={vep.id} className="h-full">
                      <article className="flex h-full flex-col border-t border-jain-border py-4 ">
                        <ProgrammeGraphic programmeId={vep.id} />
                        <div className="mt-4 flex items-center justify-between gap-2">
                          <span className="rounded-full bg-jain-ice px-2.5 py-0.5 font-tabular text-xs font-bold text-jain-navy">
                            VEP 0{idx + 1}
                          </span>
                          {vep.focusArea && (
                            <span className="text-xs font-semibold text-jain-royal">{vep.focusArea}</span>
                          )}
                        </div>
                        <h3 className="mt-3 font-serif text-lg font-bold text-jain-navy">
                          {vep.title}
                        </h3>
                        {vep.description && (
                          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{vep.description}</p>
                        )}
                        {vep.outcomes.length > 0 && (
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
                        )}
                      </article>
                    </StaggerItem>
                  ))}
                </StaggerGrid>
              </section>

              <CourseStructure />

              {/* Interactive Semester I-VI Curriculum Tabs */}
              <section id="curriculum" aria-labelledby="curriculum-heading" className="scroll-mt-24">
                <h2 id="curriculum-heading" className="sr-only">
                  BBA Semester I to VI Curriculum
                </h2>
                <SemesterCurriculum semesters={semesters} syllabusDoc={syllabusDoc} />
              </section>

              <section
                id="skill-development"
                aria-labelledby="skill-development-heading"
                className="scroll-mt-24 border-t border-jain-border pt-5 sm:pt-7"
              >
                <h2
                  id="skill-development-heading"
                  className="mt-1 font-serif text-2xl font-bold text-jain-navy sm:text-3xl"
                >
                  Skill Development
                </h2>

                <div className="mt-6 grid grid-cols-1 gap-x-6 gap-y-8 sm:grid-cols-2">
                  {bba.pedagogy.map((item) => {
                    const photo = SKILL_PHOTOS[item.title];
                    return (
                      <article key={item.title}>
                        {photo && (
                          <div className="relative aspect-[16/10] overflow-hidden bg-jain-ice">
                            <Image
                              src={photo.src}
                              alt={photo.alt}
                              fill
                              sizes="(min-width: 64rem) 30rem, (min-width: 40rem) 50vw, 100vw"
                              className="object-cover"
                            />
                          </div>
                        )}
                        <h3 className="mt-4 font-serif text-lg font-bold text-jain-navy">{item.title}</h3>
                        <p className="mt-2 text-sm leading-relaxed text-slate-700">{item.description}</p>
                      </article>
                    );
                  })}
                </div>
              </section>
            </div>
            {/* Sticky Left Sidebar */}
            <aside className="jgi-bba-guide" aria-label="BBA Programme Guide">
              <div className="space-y-6 lg:sticky lg:top-24">
                {/* Programme Guide Jump Nav */}
                <nav
                  aria-label="On this page"
                  className="border-y border-jain-border py-3"
                >
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
                    Programme Guide
                  </p>
                  <ul className="mt-2">
                    {GUIDE_LINKS.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          className="flex items-center justify-between px-3 py-2 text-sm font-medium text-slate-700 transition hover:bg-jain-ice hover:text-jain-navy focus-visible:ring-2 focus-visible:ring-jain-cta"
                        >
                          <span>{item.label}</span>
                          <ArrowRight className="h-3.5 w-3.5 text-jain-blue" aria-hidden="true" />
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                {/* Quick Facts Card */}
                <div className="bg-jain-navy p-6 text-white">
                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-ice">
                    Quick Facts
                  </p>
                  <dl className="mt-4 divide-y divide-white/15 text-sm">
                    {quickFacts.map((fact) => (
                      <div key={fact.label} className="py-3 first:pt-0 last:pb-0">
                        <dt className="text-xs font-semibold uppercase tracking-wider text-blue-200">
                          {fact.label}
                        </dt>
                        <dd className="mt-0.5 font-medium text-white">{publishedText(fact.value, 'Awaiting publication')}</dd>
                      </div>
                    ))}
                  </dl>

                  <div className="mt-6 flex flex-col gap-2.5">
                    <Link
                      href="/admissions#enquiry-form"
                      className="jgi-button w-full"
                    >
                      <span>Ask about admissions</span>
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </Link>
                    <Link
                      href="/admissions#fees"
                      className="inline-flex w-full items-center justify-center border border-white/25 bg-white/10 px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-white/20 focus-visible:ring-2 focus-visible:ring-jain-cta"
                    >
                      View Fee Structure &amp; Refund Policy
                    </Link>
                  </div>
                </div>
              </div>
            </aside>

          </div>
        </div>
      </section>
    </>
  );
}
