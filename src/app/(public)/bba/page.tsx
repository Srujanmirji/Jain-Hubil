import type { Metadata } from 'next';
import { isPublishedDocument } from '@/lib/document-availability';
import { publishedText } from '@/lib/published-text';
import { PublicPageHeader } from '@/components/layout/PublicPageHeader';
import Link from 'next/link';
import { ArrowRight, PlayCircle } from 'lucide-react';
import { getBbaSemesters, getDocuments, getSiteSettings } from '@/lib/data';
import { SemesterCurriculum } from '@/components/bba/SemesterCurriculum';
import { Reveal } from '@/components/motion/Reveal';
import { StaggerGrid, StaggerItem } from '@/components/motion/StaggerGrid';

export const metadata: Metadata = {
  title: 'BBA Programme (3 Years / 6 Semesters) — Curriculum, VEPs & Outcomes',
  description:
    'Explore the 3-Year (6-Semester) Bachelor of Business Administration (BBA) at JAIN College, Hubli — affiliated to Karnataka University, Dharwad with integrated Value Enhancement Programmes.',
};

const GUIDE_LINKS = [
  { href: '#about-bba', label: 'About BBA' },
  { href: '#objectives-outcomes', label: 'Objectives & Outcomes' },
  { href: '#veps', label: 'Value Enhancement Programmes' },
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
        description={`${bba.duration}, affiliated to ${bba.affiliatingUniversity}`}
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
      <nav aria-label="BBA sections" className="jgi-wrap jgi-section-nav lg:!hidden">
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
                  className="font-serif text-2xl font-bold text-jain-navy sm:text-3xl"
                >
                  About the BBA Programme
                </h2>
                <p className="mt-4 max-w-[70ch] text-base leading-relaxed text-slate-700">{bba.overview}</p>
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
                  <div className="flex items-center gap-2 px-4 py-3 text-sm font-semibold text-white">
                    <PlayCircle className="h-4 w-4 text-jain-powder" aria-hidden="true" />
                    <span>HOD programme introduction: {hodMessage?.name ?? 'Department of BBA'}</span>
                  </div>
                </div>
              ) : hodMessage ? (
                <figure className="max-w-[70ch]">
                  <blockquote className="text-pretty text-xl font-semibold leading-snug text-jain-navy sm:text-2xl">
                    &ldquo;{hodMessage.quote}&rdquo;
                  </blockquote>
                  <p className="mt-4 text-base leading-relaxed text-jain-muted">{hodMessage.message}</p>
                  <figcaption className="mt-4 text-sm text-jain-muted">
                    <span className="font-bold text-jain-navy">{hodMessage.name}</span>, {hodMessage.role}
                  </figcaption>
                </figure>
              ) : null}
            </Reveal>

              {/* 9 Objectives & 7 Program Outcomes */}
              <section
                id="objectives-outcomes"
                aria-labelledby="objectives-outcomes-heading"
                className="scroll-mt-24 space-y-6"
              >
                <div className="border-t border-jain-border pt-5 sm:pt-7">
                  <h2
                    id="objectives-outcomes-heading"
                    className="font-serif text-2xl font-bold text-jain-navy sm:text-3xl"
                  >
                    Programme Objectives
                  </h2>
                  <ol className="mt-5 grid grid-cols-1 gap-x-10 sm:grid-cols-2">
                    {bba.objectives.map((obj, idx) => (
                      <li
                        key={obj}
                        className="flex items-start gap-3 py-2.5 text-base leading-relaxed text-slate-700"
                      >
                        <span className="w-5 shrink-0 font-bold tabular-nums text-jain-navy">{idx + 1}.</span>
                        <span>{obj}</span>
                      </li>
                    ))}
                  </ol>
                </div>

                <div className="bg-jain-ice p-6 sm:p-8">
                  <h3 className="font-serif text-2xl font-bold text-jain-navy">Programme Outcomes</h3>
                  <ul className="mt-3 divide-y divide-jain-powder/50">
                    {bba.outcomes.map((outcome) => (
                      <li key={outcome} className="py-3 text-base leading-relaxed text-slate-700 last:pb-0">
                        {outcome}
                      </li>
                    ))}
                  </ul>
                </div>
              </section>

              {/* Value Enhancement Programmes */}
              <section id="veps" aria-labelledby="veps-heading" className="scroll-mt-24">
                <h2
                  id="veps-heading"
                  className="font-serif text-2xl font-bold text-jain-navy sm:text-3xl"
                >
                  {bba.valueEnhancementPrograms.length} Integrated Value Enhancement Programmes (VEPs)
                </h2>

                <StaggerGrid className="mt-5 grid grid-cols-1 border-y border-jain-navy/25 sm:grid-cols-3">
                  {bba.valueEnhancementPrograms.map((vep) => (
                    <StaggerItem
                      key={vep.id}
                      className="h-full border-jain-navy/25 max-sm:[&:not(:first-child)]:border-t sm:[&:not(:first-child)]:border-l sm:[&:not(:first-child)]:pl-6"
                    >
                      <article className="flex h-full flex-col py-5 sm:pr-6">
                        <h3 className="font-display text-3xl font-bold leading-none text-jain-navy">
                          {vep.title}
                        </h3>
                        {vep.focusArea && (
                          <p className="mt-2 text-sm font-semibold text-jain-muted">{vep.focusArea}</p>
                        )}
                        {vep.description && (
                          <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{vep.description}</p>
                        )}
                        {vep.outcomes.length > 0 && (
                          <ul className="mt-4 list-disc space-y-1.5 pl-4 text-sm text-slate-700 marker:text-jain-muted">
                            {vep.outcomes.map((item) => (
                              <li key={item}>{item}</li>
                            ))}
                          </ul>
                        )}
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
                <SemesterCurriculum semesters={semesters} syllabusDoc={syllabusDoc} />
              </section>

              {/* Pedagogy & Assessment */}
              <section
                id="pedagogy"
                aria-labelledby="pedagogy-heading"
                className="scroll-mt-24 border-t border-jain-border pt-5 sm:pt-7"
              >
                <h2
                  id="pedagogy-heading"
                  className="font-serif text-2xl font-bold text-jain-navy sm:text-3xl"
                >
                  Pedagogy &amp; Assessment Structure
                </h2>

                <div className="mt-4 divide-y divide-jain-border">
                  {bba.pedagogy.map((item) => (
                    <div key={item.title} className="grid gap-x-8 gap-y-1.5 py-5 md:grid-cols-[minmax(0,2fr)_minmax(0,3fr)]">
                      <h3 className="text-balance text-base font-bold leading-snug text-jain-navy">{item.title}</h3>
                      <p className="text-base leading-relaxed text-slate-700">{item.description}</p>
                    </div>
                  ))}
                </div>

                <div className="mt-4 bg-jain-navy p-6 text-white sm:p-8">
                  <h3 className="text-lg font-bold text-white">Examination &amp; Continuous Assessment</h3>
                  <p className="mt-2 max-w-[70ch] text-base leading-relaxed text-blue-100">
                    {bba.assessmentStructure}
                  </p>
                </div>
              </section>
            </div>
            {/* Sticky Left Sidebar */}
            <aside className="jgi-bba-guide" aria-label="BBA Programme Guide">
              <div className="space-y-6 lg:sticky lg:top-24">
                {/* Programme Guide Jump Nav */}
                <nav
                  aria-label="On this page"
                  className="border-y border-jain-border py-4 max-lg:hidden"
                >
                  <p className="text-base font-bold text-jain-navy">Programme guide</p>
                  <ul className="mt-2">
                    {GUIDE_LINKS.map((item) => (
                      <li key={item.href}>
                        <a
                          href={item.href}
                          className="flex min-h-11 items-center text-sm font-medium text-slate-700 hover:text-jain-royal hover:underline"
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </nav>

                {/* Quick Facts Card */}
                <div id="course-structure" className="bg-jain-navy p-6 text-white">
                  <p className="text-base font-bold text-white">Quick facts</p>
                  <dl className="mt-4 divide-y divide-white/15 text-sm">
                    {quickFacts.map((fact) => (
                      <div key={fact.label} className="py-3 first:pt-0 last:pb-0">
                        <dt className="text-sm text-blue-200">{fact.label}</dt>
                        <dd className="mt-0.5 font-semibold text-white">{publishedText(fact.value, 'Awaiting publication')}</dd>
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
                      className="inline-flex w-full items-center justify-center px-2 text-center text-sm font-bold text-white underline underline-offset-4 hover:text-jain-cta"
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
