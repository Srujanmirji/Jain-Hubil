import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import {
  ArrowRight,
  Briefcase,
  Building2,
  ExternalLink,
  GraduationCap,
  Quote,
  Sparkles,
  TrendingUp,
} from 'lucide-react';
import { getPlacements, getSiteSettings } from '@/lib/data';
import { AnimatedCounter } from '@/components/motion/AnimatedCounter';
import { InfiniteMarquee } from '@/components/motion/InfiniteMarquee';
import { Reveal } from '@/components/motion/Reveal';
import { StaggerGrid, StaggerItem } from '@/components/motion/StaggerGrid';

export const metadata: Metadata = {
  title: 'BBA Placements, Recruiters & Connect to Careers',
  description:
    'Explore BBA career readiness, Connect to Careers campus drives, verified recruiters (Wipro WASE, IBM, Federal Bank), internship support, and alumni stories at JAIN College, Hubli.',
};

export default async function PlacementsPage() {
  const [settings, placements] = await Promise.all([getSiteSettings(), getPlacements()]);
  const { institution, placements_content: content } = settings;
  const { stats, recruiters } = placements;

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
              Placement &amp; Career Guidance Cell
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl">
              BBA Placements &amp; Career Readiness
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-blue-100/90 sm:text-lg">
              {content.cellOverview}
            </p>
          </Reveal>
        </div>
      </section>

      {/* Animated KPI Strip (Ice-Blue Band) */}
      <section className="border-b border-jain-blue/15 bg-jain-ice py-12" aria-label="Placement KPIs">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
            <div className="rounded-2xl border border-jain-blue/15 bg-white p-6 shadow-2xs">
              <p className="text-xs font-bold uppercase tracking-wider text-jain-blue">
                Career Mentoring Coverage
              </p>
              <p className="mt-2 font-serif text-4xl font-bold text-jain-navy">
                <AnimatedCounter value={100} suffix="%" />
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Aptitude, GD, resume clinics &amp; mock interviews across Semesters I–VI
              </p>
            </div>

            <div className="rounded-2xl border border-jain-blue/15 bg-white p-6 shadow-2xs">
              <p className="text-xs font-bold uppercase tracking-wider text-jain-blue">
                Value-Added Skill Certifications
              </p>
              <p className="mt-2 font-serif text-4xl font-bold text-jain-navy">
                <AnimatedCounter value={5} suffix=" VEPs" />
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Stock Market, Digital Marketing, Event Mgmt, EDI &amp; Branding
              </p>
            </div>

            <div className="rounded-2xl border border-jain-blue/15 bg-white p-6 shadow-2xs">
              <p className="text-xs font-bold uppercase tracking-wider text-jain-blue">
                Structured Semesters of Readiness
              </p>
              <p className="mt-2 font-serif text-4xl font-bold text-jain-navy">
                <AnimatedCounter value={6} suffix=" Sems" />
              </p>
              <p className="mt-1 text-xs text-slate-600">
                Culminating in Industry Internship &amp; Capstone Project Viva
              </p>
            </div>
          </div>

          {/* Year-wise Placement Stats from Data Layer */}
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div
                key={stat.id}
                className="rounded-2xl border border-slate-200 bg-white p-5 shadow-2xs"
              >
                <p className="text-[11px] font-bold uppercase tracking-wider text-jain-royal">
                  {stat.academic_year} · {stat.label}
                </p>
                <p className="mt-2 font-serif text-xl font-bold text-jain-navy">{stat.value}</p>
                {stat.note && <p className="mt-1 text-xs text-slate-600">{stat.note}</p>}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* InfiniteMarquee of Verified Recruiters (White Band) */}
      <section className="bg-white py-16 lg:py-20" aria-labelledby="recruiters-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
              Corporate Hiring Partners
            </p>
            <h2
              id="recruiters-heading"
              className="mt-2 font-serif text-3xl font-bold text-jain-navy sm:text-4xl"
            >
              Verified Past Recruiters
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Recruiters who have engaged with JAIN College, Hubli BBA students across IT services,
              banking, and corporate roles.
            </p>
          </Reveal>

          <div className="mt-8 rounded-2xl border border-jain-blue/15 bg-jain-ice/50 py-6">
            <InfiniteMarquee speedSeconds={26}>
              {recruiters.map((recruiter) => (
                <div
                  key={recruiter.id}
                  className="flex min-w-[230px] items-center gap-3 rounded-xl border border-jain-blue/15 bg-white px-5 py-4 shadow-2xs"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-jain-navy text-jain-cta">
                    <Building2 className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate font-serif text-base font-bold text-jain-navy">
                      {recruiter.name}
                    </p>
                    {recruiter.sector && (
                      <p className="truncate text-xs text-slate-500">{recruiter.sector}</p>
                    )}
                  </div>
                </div>
              ))}
            </InfiniteMarquee>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {recruiters.map((recruiter) => (
              <div
                key={`card-${recruiter.id}`}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50/70 px-5 py-4"
              >
                <div>
                  <h3 className="font-serif text-base font-bold text-jain-navy">
                    {recruiter.name}
                  </h3>
                  {recruiter.sector && (
                    <p className="text-xs text-slate-600">{recruiter.sector}</p>
                  )}
                </div>
                {recruiter.website_url && (
                  <a
                    href={recruiter.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Visit ${recruiter.name} website`}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-slate-200 bg-white text-jain-royal transition hover:bg-jain-navy hover:text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </div>
            ))}
          </div>

          {/* Visual Highlights: Recruiters on Campus & Alumni Pride */}
          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            <Reveal>
              <figure className="overflow-hidden rounded-2xl border border-jain-blue/15 bg-jain-ice/40 shadow-xs">
                <div className="relative aspect-[16/10] w-full bg-jain-navy">
                  <Image
                    src="/images/client/highlights/recruiters-placements.jpeg"
                    alt="Corporate recruiters engaging with BBA students during campus placements at JAIN College, Hubli"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-jain-blue">
                    Campus Recruitment Drives
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-bold text-jain-navy">
                    Recruiters at Vidyanagar Campus — Connect to Career
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Corporate hiring panels and industry experts (including Motilal Oswal investment
                    workshops) regularly visit the Hubli BBA campus for drives and career mentoring.
                  </p>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.08}>
              <figure className="overflow-hidden rounded-2xl border border-jain-blue/15 bg-jain-ice/40 shadow-xs">
                <div className="relative aspect-[16/10] w-full bg-jain-navy">
                  <Image
                    src="/images/client/highlights/alumni-rushali-doshi.jpg"
                    alt="JAIN College Hubli alumna Rushali Doshi receiving a national award from Hon. Home Minister Shri Amit Shah"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="p-5">
                  <p className="text-xs font-bold uppercase tracking-wider text-jain-blue">
                    Alumni Spotlight · National Honour
                  </p>
                  <h3 className="mt-1 font-serif text-lg font-bold text-jain-navy">
                    Rushali Doshi — Honoured by Hon. Home Minister Shri Amit Shah
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Proud JAIN College, Hubli alumna Rushali Doshi receiving a prestigious national
                    award, exemplifying the leadership nurtured on our Vidyanagar campus.
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Connect to Careers & Internship Support (Deep Navy Band) */}
      <section className="bg-jain-navy py-16 text-white lg:py-20" aria-labelledby="c2c-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Reveal>
              <div className="flex h-full flex-col rounded-2xl border border-white/15 bg-white/10 p-8 backdrop-blur-sm">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-jain-cta text-jain-navy">
                  <Sparkles className="h-6 w-6" aria-hidden="true" />
                </div>
                <h2 id="c2c-heading" className="mt-5 font-serif text-2xl font-bold text-white">
                  Connect to Careers — Flagship Campus Drive
                </h2>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-blue-100/90">
                  {content.connectToCareersHighlight}
                </p>
                <div className="mt-6">
                  <Link
                    href="/campus-life"
                    className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-jain-cta hover:underline"
                  >
                    <span>View Connect to Careers Photo Gallery</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.08}>
              <div className="flex h-full flex-col rounded-2xl border border-white/15 bg-white/10 p-8 backdrop-blur-sm">
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white/15 text-jain-cta">
                  <Briefcase className="h-6 w-6" aria-hidden="true" />
                </div>
                <h3 className="mt-5 font-serif text-2xl font-bold text-white">
                  Summer Internships &amp; Higher Studies Guidance
                </h3>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-blue-100/90">
                  {content.internshipSupport}
                </p>
                <div className="mt-6 flex flex-wrap gap-3">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-blue-100">
                    <TrendingUp className="h-3.5 w-3.5 text-jain-cta" aria-hidden="true" />
                    <span>Resume &amp; Interview Clinics</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-xs font-medium text-blue-100">
                    <GraduationCap className="h-3.5 w-3.5 text-jain-cta" aria-hidden="true" />
                    <span>CAT / MAT / PGCET Mentoring</span>
                  </span>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Alumni Testimonials (Ice-Blue Band) */}
      <section className="bg-jain-ice py-16 lg:py-20" aria-labelledby="testimonials-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
              Student &amp; Alumni Voices
            </p>
            <h2
              id="testimonials-heading"
              className="mt-2 font-serif text-3xl font-bold text-jain-navy sm:text-4xl"
            >
              BBA Alumni Testimonials
            </h2>
          </Reveal>

          <StaggerGrid className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {content.testimonials.map((item) => (
              <StaggerItem key={item.id} className="h-full">
                <article className="flex h-full flex-col rounded-2xl border border-jain-blue/15 bg-white p-6 shadow-xs sm:p-8">
                  <Quote className="h-6 w-6 text-jain-cta" aria-hidden="true" />
                  <blockquote className="mt-4 flex-1 text-base leading-relaxed text-slate-700">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                  <div className="mt-6 border-t border-slate-100 pt-4">
                    <p className="font-serif text-base font-bold text-jain-navy">{item.name}</p>
                    <p className="text-xs font-semibold text-jain-royal">
                      {item.role} · {item.company}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-500">{item.batch}</p>
                  </div>
                </article>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-jain-navy px-6 py-6 text-white sm:px-8">
            <div>
              <h3 className="font-serif text-xl font-bold text-white">
                Recruiting from {institution.name}?
              </h3>
              <p className="mt-1 text-xs text-blue-100">
                Connect with our Placement Cell at {institution.emails[0]} or call{' '}
                <span className="font-tabular">{institution.landline}</span>.
              </p>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 rounded-lg bg-jain-cta px-5 py-2.5 text-sm font-bold text-jain-navy transition hover:bg-amber-400"
            >
              <span>Contact Placement Cell</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
