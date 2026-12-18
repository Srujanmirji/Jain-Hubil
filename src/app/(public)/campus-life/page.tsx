import type { Metadata } from 'next';
import { publishedText } from '@/lib/published-text';
import { PublicPageHeader } from '@/components/layout/PublicPageHeader';
import Image from 'next/image';
import {
  ArrowRight,
  Accessibility,
  BookOpen,
  Building2,
  Cpu,
  HeartHandshake,
  Sparkles,
  Trophy,
  Users,
} from 'lucide-react';
import { getGalleryAlbums, getSiteSettings } from '@/lib/data';
import { GalleryLightbox } from '@/components/campus/GalleryLightbox';
import { Reveal } from '@/components/motion/Reveal';
import { StaggerGrid, StaggerItem } from '@/components/motion/StaggerGrid';

export const metadata: Metadata = {
  title: 'Campus Life, AICTE Infrastructure, Fests & Gallery',
  description:
    'Explore JAIN College, Hubli Vidyanagar BBA Campus infrastructure (Classrooms, IT Centre, Library, Barrier-Free access), student fests (Prudence, Cavalcade, Infinity), NSS, and photo gallery.',
};

const CLUBS_AND_FESTS = [
  {
    name: 'Prudence — BBA Management Fest',
    badge: 'BBA Flagship',
    description:
      'Departmental management fest challenging BBA students across finance, marketing, HR, business quiz, and best manager simulations.',
    icon: Trophy,
  },
  {
    name: 'Cavalcade — National-Level Fest',
    badge: 'Inter-Collegiate',
    description:
      'Signature annual youth and management extravaganza hosted by JAIN College, Hubli bringing together colleges from across Karnataka.',
    icon: Sparkles,
  },
  {
    name: 'Infinity — Innovation & Strategy Fest',
    badge: 'Leadership',
    description:
      'Student-run innovation and business strategy fest cultivating event execution, sponsorship pitching, and teamwork.',
    icon: Users,
  },
  {
    name: 'State-Award-Winning NSS Unit',
    badge: 'Community Outreach',
    description:
      'Recognised with the Best NSS Unit State Award for free community health camps, Swachhata drives, and youth leadership.',
    icon: HeartHandshake,
  },
];

function getInfraIcon(category: string) {
  switch (category) {
    case 'computing':
      return Cpu;
    case 'library':
      return BookOpen;
    case 'accessibility':
      return Accessibility;
    default:
      return Building2;
  }
}

export default async function CampusLifePage() {
  const [settings, albums] = await Promise.all([getSiteSettings(), getGalleryAlbums()]);
  const { infrastructure } = settings;

  return (
    <>
      <PublicPageHeader title="Campus life" description="Facilities, student activities and photographs from the Vidyanagar campus." actions={<a className="jgi-text-link" href="#gallery">Browse the gallery <ArrowRight size={17} aria-hidden="true" /></a>} />

      <div className="jgi-wrap jgi-interior-intro jgi-split items-center">
        <figure className="jgi-editorial-photo"><Image src="/images/client/albums/sports-2026-27/photo-1.jpg" alt="Students at the JAIN College, Hubli annual sports meet" fill sizes="(min-width: 768px) 48vw, 100vw" /></figure>
        <div><h2 className="jgi-section-title">Around the Vidyanagar campus</h2><div className="jgi-help-row"><a className="jgi-text-link" href="#infrastructure">Campus facilities</a><a className="jgi-text-link" href="#clubs-heading">Clubs and events</a><a className="jgi-text-link" href="#gallery">Photo gallery</a></div></div>
      </div>
      <section
        id="infrastructure"
        className="scroll-mt-24 bg-white jgi-interior-section"
        aria-labelledby="infra-heading"
      >
        <div className="jgi-wrap">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <h2
                  id="infra-heading"
                  className="jgi-section-title"
                >
                  Academic, Computing, Library &amp; Barrier-Free Facilities
                </h2>
              </div>

              <div className="flex flex-wrap gap-3 text-xs">
                <div className="border border-jain-blue/15 bg-jain-ice px-4 py-2">
                  <span className="text-jain-muted">Campus Area: </span>
                  <strong className="font-tabular text-jain-navy">
                    {publishedText(infrastructure.campusArea, 'Awaiting publication')}
                  </strong>
                </div>
                <div className="border border-jain-blue/15 bg-jain-ice px-4 py-2">
                  <span className="text-jain-muted">Built-up Area: </span>
                  <strong className="font-tabular text-jain-navy">
                    {publishedText(infrastructure.builtUpArea, 'Awaiting publication')}
                  </strong>
                </div>
              </div>
            </div>
          </Reveal>

          <StaggerGrid className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {infrastructure.metrics.map((metric) => {
              const Icon = getInfraIcon(metric.category);
              return (
                <StaggerItem key={metric.label} className="h-full">
                  <div className="flex h-full flex-col border-t border-jain-border py-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center bg-jain-navy text-jain-ice">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>

                    </div>
                    <h3 className="mt-4 font-serif text-lg font-bold text-jain-navy">
                      {metric.label}
                    </h3>
                    <p className="mt-1 font-tabular text-base font-bold text-jain-royal">
                      {publishedText(metric.value, 'Awaiting publication')}
                    </p>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">
                      {publishedText(metric.detail, '')}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <div className="mt-6 border border-jain-blue/15 bg-jain-ice/60 px-5 py-4 text-xs leading-relaxed text-slate-700">
            <strong className="text-jain-navy">Sports, Medical &amp; Compliance Note:</strong>{' '}
            First-aid medical support, indoor/outdoor student recreation, and barrier-free
            (Divyangjan) access are maintained on campus. {publishedText(infrastructure.barrierFreeNote, '')}
          </div>
        </div>
      </section>

      {/* Student Clubs & Flagship Fests (Ice-Blue Band) */}
      <section className="bg-jain-ice jgi-interior-section" aria-labelledby="clubs-heading">
        <div className="jgi-wrap">
          <Reveal>
            <h2
              id="clubs-heading"
              className="jgi-section-title"
            >
              Student Clubs, Management Fests &amp; NSS
            </h2>
          </Reveal>

          <StaggerGrid className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CLUBS_AND_FESTS.map((club) => {
              const Icon = club.icon;
              return (
                <StaggerItem key={club.name} className="h-full">
                  <article className="flex h-full flex-col border border-jain-blue/15 bg-white p-6 ">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center bg-jain-ice text-jain-royal">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-jain-blue/20 px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-jain-navy">
                        {club.badge}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-lg font-bold text-jain-navy">
                      {club.name}
                    </h3>
                    <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                      {club.description}
                    </p>
                  </article>
                </StaggerItem>
              );
            })}
          </StaggerGrid>
        </div>
      </section>

      {/* Filterable Campus Photo Gallery with Lightbox (White Band) */}
      <section
        id="gallery"
        className="scroll-mt-24 bg-jain-ice jgi-interior-section"
        aria-labelledby="gallery-heading"
      >
        <div className="jgi-wrap">
          <Reveal>
            <h2
              id="gallery-heading"
              className="jgi-section-title"
            >
              Curated Campus Photo Gallery
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-600">
              Filter by category and click any photograph to inspect it in full-screen lightbox
              view.
            </p>
          </Reveal>

          <div className="mt-8">
            <GalleryLightbox albums={albums} />
          </div>
        </div>
      </section>
    </>
  );
}
