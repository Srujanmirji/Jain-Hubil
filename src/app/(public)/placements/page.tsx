import type { Metadata } from 'next';
import { publishedText } from '@/lib/published-text';
import { PublicPageHeader } from '@/components/layout/PublicPageHeader';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { getPlacements, getSiteSettings } from '@/lib/data';
import { SEED_DATA } from '@/data/seed';
import { Reveal } from '@/components/motion/Reveal';
import { StaggerGrid, StaggerItem } from '@/components/motion/StaggerGrid';

export const metadata: Metadata = {
  title: 'BBA Placements, Recruiters & Connect to Careers',
  description:
    'Explore BBA career readiness, Connect to Careers campus drives, published recruiter information, internship support, and alumni stories at JAIN College, Hubli.',
};

export default async function PlacementsPage() {
  const [settings, placements] = await Promise.all([
    getSiteSettings(),
    getPlacements(),
  ]);
  const { institution, placements_content: content } = settings;
  const stats = placements.stats.filter(
    (record) =>
      !SEED_DATA.placementStats.some(
        (example) => example.id === record.id && example.value === record.value,
      ),
  );
  const recruiters = placements.recruiters.filter(
    (record) =>
      !SEED_DATA.recruiters.some(
        (example) => example.id === record.id && example.name === record.name,
      ),
  );
  const testimonials = content.testimonials.filter(
    (record) =>
      !SEED_DATA.siteSettings.placements_content.testimonials.some(
        (example) => example.id === record.id && example.quote === record.quote,
      ),
  );

  return (
    <>
      <PublicPageHeader
        variant="cinematic"
        id="placement-cell"
        title="Placements & career development"
        shortTitle="Placements"
        description="Corporate readiness, industry exposure and career opportunities for BBA students."
        imageSrc="/images/client/albums/connect-to-career-2024-25/photo-1.jpg"
        imagePosition="center 35%"
        actions={
          <a href="#placement-records" className="jgi-button">
            <span>Placement records</span>
            <ArrowRight size={17} aria-hidden="true" />
          </a>
        }
      />

      {/* Career cell beside records and recruiters */}
      <section className="bg-white jgi-interior-section border-b border-jain-border">
        <div className="jgi-wrap grid grid-cols-1 gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <div>
            <h2 className="jgi-section-title">
              Placement and Career Guidance Cell
            </h2>
            <p className="mt-5 max-w-[65ch] text-lg leading-relaxed text-slate-700">{content.cellOverview}</p>
            <a href="#internships" className="jgi-text-link">
              Internship support
            </a>
          </div>

          <div className="space-y-8">
            <div id="placement-records" className="border-t border-jain-navy/25 pt-5">
              <h2 id="placement-records-heading" className="text-xl font-bold text-jain-navy">
                Placement records
              </h2>
              {!stats.length ? (
                <p className="mt-2 text-base leading-relaxed text-jain-muted">
                  Placement figures are awaiting publication.{' '}
                  <Link className="font-semibold text-jain-royal underline" href="/contact">
                    Contact the placement team
                  </Link>{' '}
                  for current information.
                </p>
              ) : (
                <div className="mt-4 space-y-3">
                  {stats.map((stat) => (
                    <div key={stat.id} className="border-t border-jain-border pt-3">
                      <p className="text-sm text-jain-muted">{stat.label}, {stat.academic_year}</p>
                      <p className="mt-1 font-display text-2xl font-bold text-jain-navy">
                        {publishedText(stat.value, 'Awaiting publication')}
                      </p>
                      {stat.note && (
                        <p className="mt-0.5 text-xs text-jain-muted">{publishedText(stat.note, '')}</p>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div id="recruiters-heading-col" className="border-t border-jain-navy/25 pt-5">
              <h2 id="recruiters-heading" className="text-xl font-bold text-jain-navy">
                Recruiters and campus drives
              </h2>
              <p className="mt-2 text-base leading-relaxed text-jain-muted">
                Recruiters who have engaged with JAIN College, Hubli BBA students
                across IT services, banking, and corporate roles.
              </p>
              {recruiters.length === 0 && (
                <p className="mt-2 text-base leading-relaxed text-jain-muted">
                  The recruiter list is awaiting publication.{' '}
                  <Link className="font-semibold text-jain-royal underline" href="/contact">
                    Ask about recent recruitment drives
                  </Link>.
                </p>
              )}
            </div>
          </div>
        </div>
      </section>

      <section
        className="bg-jain-bone jgi-interior-section"
        aria-label="Campus recruitment drives and alumni highlights"
      >
        <div className="jgi-wrap">
          {recruiters.length > 0 && (
            <div className="mb-10 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {recruiters.map((recruiter) => (
                <div
                  key={`card-${recruiter.id}`}
                  className="flex items-center justify-between border border-jain-border bg-white px-5 py-4"
                >
                  <div>
                    <h3 className="font-sans text-base font-bold text-jain-navy">
                      {recruiter.name}
                    </h3>
                    {recruiter.sector && (
                      <p className="text-xs text-jain-muted">{recruiter.sector}</p>
                    )}
                  </div>
                  {recruiter.website_url && (
                    <a
                      href={recruiter.website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Visit ${recruiter.name} website`}
                      className="inline-flex h-8 w-8 items-center justify-center border border-jain-border bg-jain-bone text-jain-royal transition hover:bg-jain-navy hover:text-white"
                    >
                      <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              ))}
            </div>
          )}

          {/* Visual Highlights: Recruiters on Campus & Alumni Pride */}
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
            <Reveal>
              <figure>
                <div className="relative aspect-[16/10] w-full bg-jain-navy">
                  <Image
                    src="/images/client/highlights/recruiters-placements.jpeg"
                    alt="Corporate recruiters engaging with BBA students during campus placements at JAIN College, Hubli"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
                <figcaption className="max-w-[60ch] pt-4">
                  <h3 className="text-xl font-bold leading-snug text-jain-navy">
                    Recruiters on campus for Connect to Career
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-700">
                    Corporate hiring panels and industry experts (including
                    Motilal Oswal investment workshops) regularly visit the
                    Hubli BBA campus for drives and career mentoring.
                  </p>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.08}>
              <figure>
                <div className="relative aspect-[16/10] w-full bg-jain-navy">
                  <Image
                    src="/images/client/highlights/alumni-rushali-doshi.jpg"
                    alt="JAIN College Hubli alumna Rushali Doshi receiving a national award from Hon. Home Minister Shri Amit Shah"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-top"
                  />
                </div>
                <figcaption className="max-w-[60ch] pt-4">
                  <h3 className="text-xl font-bold leading-snug text-jain-navy">
                    Alumna Rushali Doshi honoured by Hon. Home Minister Shri Amit Shah
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-slate-700">
                    JAIN College, Hubli alumna Rushali Doshi receiving a national award.
                  </p>
                </figcaption>
              </figure>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Connect to Careers & Internship Support (Deep Navy Band) */}
      <section
        className="bg-jain-navy py-16 text-white lg:py-20"
        aria-labelledby="c2c-heading"
      >
        <div className="jgi-wrap">
          <div className="grid grid-cols-1 gap-x-16 gap-y-10 lg:grid-cols-2">
            <div>
              <h2 id="c2c-heading" className="text-2xl font-bold text-white sm:text-3xl">
                Connect to Careers campus drive
              </h2>
              <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-blue-100">
                {content.connectToCareersHighlight}
              </p>
              <Link
                href="/campus-life"
                className="mt-4 inline-flex items-center text-sm font-bold text-white underline underline-offset-4 hover:text-jain-cta"
              >
                View Connect to Careers photo gallery
              </Link>
            </div>

            <div>
              <h2 id="internships" className="text-2xl font-bold text-white sm:text-3xl">
                Summer internships and higher studies
              </h2>
              <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-blue-100">
                {content.internshipSupport}
              </p>
              <p className="mt-3 max-w-[60ch] text-base leading-relaxed text-blue-100">
                Support includes resume and interview clinics, and CAT, MAT and PGCET mentoring.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Alumni Testimonials (Ice-Blue Band) */}
      <section
        className="bg-jain-ice jgi-interior-section"
        aria-label="Placement contacts and alumni stories"
      >
        <div className="jgi-wrap">
          {testimonials.length > 0 && (
            <>
              <Reveal>
                <h2 id="testimonials-heading" className="jgi-section-title">
                  BBA Alumni Testimonials
                </h2>
              </Reveal>

              <StaggerGrid className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
                {testimonials.map((item) => (
                  <StaggerItem key={item.id} className="h-full">
                    <article className="flex h-full flex-col border border-jain-blue/15 bg-white p-6 sm:p-8">
                      <blockquote className="flex-1 text-lg leading-relaxed text-slate-700">
                        &ldquo;{item.quote}&rdquo;
                      </blockquote>
                      <div className="mt-6 border-t border-slate-100 pt-4">
                        <p className="font-serif text-base font-bold text-jain-navy">
                          {item.name}
                        </p>
                        <p className="text-sm text-jain-muted">{item.role}, {item.company}</p>
                        <p className="mt-0.5 text-xs text-slate-500">
                          {item.batch}
                        </p>
                      </div>
                    </article>
                  </StaggerItem>
                ))}
              </StaggerGrid>
            </>
          )}

          <div className={`flex flex-wrap items-center justify-between gap-x-8 gap-y-4 ${testimonials.length > 0 ? 'mt-10' : ''}`}>
            <div>
              <h2 className="text-2xl font-bold text-jain-navy">
                Recruiting from {institution.name}?
              </h2>
              <p className="mt-2 text-base text-slate-700">
                Connect with our Placement Cell at {institution.emails[0]} or
                call <span className="whitespace-nowrap">{institution.landline}</span>.
              </p>
            </div>
            <Link
              href="/contact"
              className="jgi-button"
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
