import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Award, BookOpenCheck, ShieldCheck, Users } from 'lucide-react';
import { getFaculty, getSiteSettings } from '@/lib/data';
import { FacultyDirectory } from '@/components/faculty/FacultyDirectory';
import { Reveal } from '@/components/motion/Reveal';

export const metadata: Metadata = {
  title: 'BBA Faculty Directory & AICTE Faculty Disclosure',
  description:
    'Meet the qualified BBA faculty at JAIN College, Hubli — featuring academic qualifications, experience, AICTE Faculty IDs, and downloadable CVs.',
};

export default async function FacultyPage() {
  const [settings, faculty] = await Promise.all([getSiteSettings(), getFaculty()]);
  const { institution } = settings;

  const phdCount = faculty.filter((f) => /phd/i.test(f.qualification)).length;
  const avgExp =
    faculty.length > 0
      ? Math.round(
          faculty.reduce((sum, f) => sum + (f.experience_years ?? 0), 0) / faculty.length,
        )
      : 0;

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
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-cta">
              Department of Business Administration
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl">
              BBA Faculty Directory
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-blue-100/90 sm:text-lg">
              Experienced educators, doctoral scholars, and UGC-NET / KSET qualified mentors at{' '}
              {institution.name}. Switch to AICTE Table View for statutory compliance inspection.
            </p>
          </Reveal>
        </div>
      </section>

      {/* SFR & Cadre Ratio Summary Banner */}
      <section className="border-b border-jain-blue/15 bg-jain-ice py-8" aria-label="Faculty summary metrics">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-2xl border border-jain-blue/15 bg-white p-5 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-jain-blue">
                <Users className="h-4 w-4" aria-hidden="true" />
                <span>Listed BBA Faculty</span>
              </div>
              <p className="mt-2 font-serif text-3xl font-bold font-tabular text-jain-navy">
                {faculty.length}
              </p>
              <p className="mt-1 text-xs text-slate-600">With downloadable faculty CVs</p>
            </div>

            <div className="rounded-2xl border border-jain-blue/15 bg-white p-5 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-jain-blue">
                <Award className="h-4 w-4" aria-hidden="true" />
                <span>Doctoral / Pursuing PhD</span>
              </div>
              <p className="mt-2 font-serif text-3xl font-bold font-tabular text-jain-navy">
                {phdCount}
              </p>
              <p className="mt-1 text-xs text-slate-600">Plus UGC-NET &amp; KSET qualified mentors</p>
            </div>

            <div className="rounded-2xl border border-jain-blue/15 bg-white p-5 shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-jain-blue">
                <BookOpenCheck className="h-4 w-4" aria-hidden="true" />
                <span>Avg. Teaching Experience</span>
              </div>
              <p className="mt-2 font-serif text-3xl font-bold font-tabular text-jain-navy">
                {avgExp}+ yrs
              </p>
              <p className="mt-1 text-xs text-slate-600">Across Finance, Marketing, HR &amp; Languages</p>
            </div>

            <div className="rounded-2xl border border-jain-navy/20 bg-jain-navy p-5 text-white shadow-2xs">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-jain-cta">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                <span>SFR &amp; Cadre Ratio</span>
              </div>
              <p className="mt-2 text-sm font-semibold text-white">
                As per AICTE APH 2024–27 Norms
              </p>
              <p className="mt-1 text-xs text-blue-200">
                Permanent/Adjunct &amp; AICTE IDs maintained via /admin.{' '}
                <Link href="/mandatory-disclosure" className="underline hover:text-jain-cta">
                  View Disclosure
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Searchable Card / AICTE Table Directory */}
      <section className="bg-slate-50 py-14 lg:py-20" aria-labelledby="faculty-directory-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {/* Campus Faculty Team Portrait */}
          <Reveal>
            <div className="mb-10 grid grid-cols-1 items-center gap-6 overflow-hidden rounded-2xl border border-jain-blue/15 bg-white shadow-xs lg:grid-cols-12">
              <div className="relative aspect-[16/9] w-full bg-jain-navy lg:col-span-7 lg:aspect-[16/9]">
                <Image
                  src="/images/client/highlights/faculty-team.jpeg"
                  alt="Faculty team of JAIN College, Hubli Vidyanagar Campus"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6 lg:col-span-5 lg:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
                  Vidyanagar Academic Mentors
                </p>
                <h2 className="mt-2 font-serif text-2xl font-bold text-jain-navy">
                  Dedicated BBA Faculty Team
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Our faculty combine academic scholarship with corporate mentoring across Finance,
                  Marketing, Human Resources, Economics, AI &amp; Business Analytics, and Business
                  Communication — guiding every BBA cohort from Semester I orientation through
                  final-year placements.
                </p>
              </div>
            </div>
          </Reveal>

          <h2 id="faculty-directory-heading" className="sr-only">
            Faculty Directory and AICTE Table
          </h2>
          <FacultyDirectory faculty={faculty} />
        </div>
      </section>
    </>
  );
}
