import type { Metadata } from 'next';
import { publishedText } from '@/lib/published-text';
import { PublicPageHeader } from '@/components/layout/PublicPageHeader';
import { ArrowRight } from 'lucide-react';
import { getGalleryAlbums, getSiteSettings } from '@/lib/data';
import { GalleryLightbox } from '@/components/campus/GalleryLightbox';
import { Reveal } from '@/components/motion/Reveal';
import { StaggerGrid, StaggerItem } from '@/components/motion/StaggerGrid';

export const metadata: Metadata = {
  title: 'Campus Life, AICTE Infrastructure, Fests & Gallery',
  description:
    'Explore JAIN College, Hubli Campus infrastructure (Classrooms, IT Centre, Library, Barrier-Free access), student fests (Prudence, Cavalcade, Infinity), NSS, and photo gallery.',
};

const FESTS = [
  {
    name: 'Prudence',
    kind: 'BBA management fest',
    description:
      'Departmental management fest challenging BBA students across finance, marketing, HR, business quiz, and best manager simulations.',
  },
  {
    name: 'Cavalcade',
    kind: 'National-level inter-collegiate fest',
    description:
      'Annual youth and management fest hosted by JAIN College, Hubli bringing together colleges from across Karnataka.',
  },
  {
    name: 'Infinity',
    kind: 'Innovation and strategy fest',
    description:
      'Student-run innovation and business strategy fest covering event execution, sponsorship pitching, and teamwork.',
  },
];

export default async function CampusLifePage() {
  const [settings, albums] = await Promise.all([getSiteSettings(), getGalleryAlbums()]);
  const { infrastructure } = settings;
  const unpublishedFigures = [
    { label: 'campus area', value: infrastructure.campusArea },
    { label: 'built-up area', value: infrastructure.builtUpArea },
    ...infrastructure.metrics,
  ]
    .filter(({ value }) => !publishedText(value, ''))
    .map(({ label }) => label);
  const publishedAreas = [
    { label: 'Campus area', value: publishedText(infrastructure.campusArea, '') },
    { label: 'Built-up area', value: publishedText(infrastructure.builtUpArea, '') },
  ].filter(({ value }) => value);

  return (
    <>
      <PublicPageHeader
        variant="cinematic"
        title="Campus life & gallery"
        shortTitle="Campus life"
        description="Student photos, clubs, management fests, NSS and campus facilities."
        imageSrc="/images/client/albums/sports-2026-27/photo-1.jpg"
        imagePosition="center 38%"
        actions={
          <a className="jgi-button" href="#gallery">
            <span>View photo gallery</span>
            <ArrowRight size={17} aria-hidden="true" />
          </a>
        }
      />

      {/* Compact Section Jump Nav */}
      <nav aria-label="Campus life sections" className="jgi-wrap jgi-section-nav">
        <a href="#gallery">Photo gallery</a>
        <a href="#clubs-heading">Clubs &amp; management fests</a>
        <a href="#infrastructure">Campus facilities</a>
      </nav>

      {/* Filterable Campus Photo Gallery with Lightbox & Load More */}
      <section
        id="gallery"
        className="scroll-mt-24 bg-jain-bone jgi-interior-section"
        aria-labelledby="gallery-heading"
      >
        <div className="jgi-wrap">
          <Reveal>
            <h2 id="gallery-heading" className="jgi-section-title">
              Campus photo gallery
            </h2>
          </Reveal>

          <div className="mt-6">
            <GalleryLightbox albums={albums} />
          </div>
        </div>
      </section>

      {/* Student Clubs & Flagship Fests (Powder Mist Band) */}
      <section className="bg-jain-ice jgi-interior-section" aria-labelledby="clubs-heading">
        <div className="jgi-wrap">
          <Reveal>
            <h2 id="clubs-heading" className="jgi-section-title">
              Student Clubs, Management Fests &amp; NSS
            </h2>
          </Reveal>

          <StaggerGrid className="mt-8 grid grid-cols-1 gap-y-8 md:grid-cols-3">
            {FESTS.map((fest) => (
              <StaggerItem
                key={fest.name}
                className="border-jain-powder/60 md:px-8 md:first:pl-0 md:last:pr-0 md:[&:not(:first-child)]:border-l"
              >
                <h3 className="font-display text-4xl font-bold leading-none text-jain-navy">{fest.name}</h3>
                <p className="mt-2 text-base font-bold text-jain-ink">{fest.kind}</p>
                <p className="mt-2 text-base leading-relaxed text-jain-muted">{fest.description}</p>
              </StaggerItem>
            ))}
          </StaggerGrid>

          <div className="mt-10 grid gap-x-8 gap-y-2 bg-jain-navy p-6 sm:p-8 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:items-center">
            <h3 className="text-balance text-2xl font-bold leading-snug text-white">State-award-winning NSS unit</h3>
            <p className="text-base leading-relaxed text-blue-100">
              Recognised with the Best NSS Unit State Award for free community health camps, Swachhata
              drives, and youth leadership.
            </p>
          </div>
        </div>
      </section>

      {/* Academic, Computing, Library & Barrier-Free Facilities */}
      <section
        id="infrastructure"
        className="scroll-mt-24 bg-white jgi-interior-section"
        aria-labelledby="infra-heading"
      >
        <div className="jgi-wrap">
          <Reveal>
            <h2 id="infra-heading" className="jgi-section-title">
              Campus facilities
            </h2>
          </Reveal>

          <dl className="mt-6 grid grid-cols-1 gap-x-12 md:grid-cols-2">
            {publishedAreas.map((area) => (
              <div key={area.label} className="border-t border-jain-border py-4">
                <dt className="text-lg font-bold text-jain-navy">{area.label}</dt>
                <dd className="mt-1 text-base font-semibold text-jain-ink">{area.value}</dd>
              </div>
            ))}
            {infrastructure.metrics.map((metric) => {
              const value = publishedText(metric.value, '');
              return (
                <div key={metric.label} className="border-t border-jain-border py-4">
                  <dt className="text-lg font-bold text-jain-navy">{metric.label}</dt>
                  {value && <dd className="mt-1 text-base font-semibold text-jain-ink">{value}</dd>}
                  <dd className="mt-1 text-base leading-relaxed text-jain-muted">
                    {publishedText(metric.detail, '')}
                  </dd>
                </div>
              );
            })}
          </dl>

          <div className="max-w-[75ch] space-y-3 border-t border-jain-border pt-5 text-base leading-relaxed text-jain-muted">
            <p>
              First-aid medical support, indoor/outdoor student recreation, and barrier-free
              (Divyangjan) access are maintained on campus. {publishedText(infrastructure.barrierFreeNote, '')}
            </p>
            {unpublishedFigures.length > 0 && (
              <p>Figures awaiting publication: {unpublishedFigures.join(', ')}.</p>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
