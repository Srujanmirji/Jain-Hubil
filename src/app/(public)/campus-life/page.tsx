import type { Metadata } from 'next';
import {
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
  const { institution, infrastructure } = settings;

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
              {institution.campusName}
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl">
              Campus Life, Infrastructure &amp; Gallery
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-blue-100/90 sm:text-lg">
              Modern ICT-enabled learning spaces, barrier-free campus facilities, vibrant BBA
              management fests, and community outreach at JAIN College, Hubli.
            </p>
          </Reveal>
        </div>
      </section>

      {/* AICTE Quantitative Infrastructure Grid (White Band) */}
      <section
        id="infrastructure"
        className="scroll-mt-24 bg-white py-16 lg:py-20"
        aria-labelledby="infra-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
                  AICTE Annexure-18 Infrastructure Disclosure
                </p>
                <h2
                  id="infra-heading"
                  className="mt-2 font-serif text-3xl font-bold text-jain-navy sm:text-4xl"
                >
                  Academic, Computing, Library &amp; Barrier-Free Facilities
                </h2>
              </div>

              <div className="flex flex-wrap gap-3 text-xs">
                <div className="rounded-xl border border-jain-blue/15 bg-jain-ice px-4 py-2">
                  <span className="text-slate-500">Campus Area: </span>
                  <strong className="font-tabular text-jain-navy">
                    {infrastructure.campusArea}
                  </strong>
                </div>
                <div className="rounded-xl border border-jain-blue/15 bg-jain-ice px-4 py-2">
                  <span className="text-slate-500">Built-up Area: </span>
                  <strong className="font-tabular text-jain-navy">
                    {infrastructure.builtUpArea}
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
                  <div className="flex h-full flex-col rounded-2xl border border-slate-200 bg-slate-50/60 p-6">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-jain-navy text-jain-cta">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-jain-ice px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-jain-royal">
                        {metric.category}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-lg font-bold text-jain-navy">
                      {metric.label}
                    </h3>
                    <p className="mt-1 font-tabular text-base font-bold text-jain-royal">
                      {metric.value}
                    </p>
                    <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-600">
                      {metric.detail}
                    </p>
                  </div>
                </StaggerItem>
              );
            })}
          </StaggerGrid>

          <div className="mt-6 rounded-xl border border-jain-blue/15 bg-jain-ice/60 px-5 py-4 text-xs leading-relaxed text-slate-700">
            <strong className="text-jain-navy">Sports, Medical &amp; Compliance Note:</strong>{' '}
            First-aid medical support, indoor/outdoor student recreation, and barrier-free
            (Divyangjan) access are maintained on campus. {infrastructure.barrierFreeNote}
          </div>
        </div>
      </section>

      {/* Student Clubs & Flagship Fests (Ice-Blue Band) */}
      <section className="bg-jain-ice py-16 lg:py-20" aria-labelledby="clubs-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
              Beyond the Classroom
            </p>
            <h2
              id="clubs-heading"
              className="mt-2 font-serif text-3xl font-bold text-jain-navy sm:text-4xl"
            >
              Student Clubs, Management Fests &amp; NSS
            </h2>
          </Reveal>

          <StaggerGrid className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {CLUBS_AND_FESTS.map((club) => {
              const Icon = club.icon;
              return (
                <StaggerItem key={club.name} className="h-full">
                  <article className="flex h-full flex-col rounded-2xl border border-jain-blue/15 bg-white p-6 shadow-xs">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-jain-ice text-jain-royal">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-jain-cta/20 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-jain-navy">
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
        className="scroll-mt-24 bg-slate-50 py-16 lg:py-20"
        aria-labelledby="gallery-heading"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
              Campus Moments
            </p>
            <h2
              id="gallery-heading"
              className="mt-2 font-serif text-3xl font-bold text-jain-navy sm:text-4xl"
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
