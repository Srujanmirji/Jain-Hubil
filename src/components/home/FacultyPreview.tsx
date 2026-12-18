import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, GraduationCap, FileText } from 'lucide-react';
import type { FacultyMember } from '@/types/database';
import { Reveal } from '@/components/motion/Reveal';
import { StaggerGrid, StaggerItem } from '@/components/motion/StaggerGrid';

export interface FacultyPreviewProps {
  faculty: FacultyMember[];
}

function getInitials(name: string): string {
  const cleaned = name.replace(/^(Dr\.|Prof\.|Mrs\.|Mr\.|Ms\.)\s+/i, '');
  const parts = cleaned.trim().split(/\s+/);
  return parts
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase() ?? '')
    .join('');
}

export function FacultyPreview({ faculty }: FacultyPreviewProps) {
  const featured = faculty.slice(0, 4);

  return (
    <section
      aria-labelledby="faculty-preview-heading"
      className="bg-white py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-3xl">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
                Dedicated Mentors &amp; Educators
              </p>
              <h2
                id="faculty-preview-heading"
                className="mt-2 font-serif text-3xl font-bold text-jain-navy sm:text-4xl"
              >
                Experienced BBA Faculty &amp; Academic Leadership
              </h2>
              <p className="mt-4 text-base leading-relaxed text-slate-600">
                Learn from qualified management educators combining doctoral research, industry
                insight, and personal mentorship across finance, marketing, HR, and economics.
              </p>
            </div>

            <Link
              href="/faculty"
              className="inline-flex shrink-0 items-center gap-2 self-start rounded-lg border border-jain-navy/20 bg-jain-ice/60 px-5 py-3 text-sm font-bold text-jain-navy transition hover:bg-jain-navy hover:text-white lg:self-auto"
            >
              <span>Meet All {faculty.length} Faculty Members</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </Reveal>

        <StaggerGrid className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {featured.map((member) => (
            <StaggerItem key={member.id} className="h-full">
              <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-jain-blue/30 hover:shadow-md">
                <div className="flex items-center gap-4">
                  {member.photo_url ? (
                    <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border-2 border-jain-ice">
                      <Image
                        src={member.photo_url}
                        alt={member.name}
                        fill
                        sizes="56px"
                        className="object-cover"
                      />
                    </div>
                  ) : (
                    <div
                      aria-hidden="true"
                      className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-jain-navy font-serif text-lg font-bold text-jain-cta"
                    >
                      {getInitials(member.name)}
                    </div>
                  )}

                  <div className="min-w-0">
                    <h3 className="truncate font-serif text-lg font-bold text-jain-navy">
                      {member.name}
                    </h3>
                    <p className="text-xs font-semibold text-jain-blue">
                      {member.designation}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex-1 space-y-2 border-t border-slate-100 pt-4 text-xs text-slate-600">
                  <p className="flex items-start gap-2">
                    <GraduationCap
                      className="mt-0.5 h-3.5 w-3.5 shrink-0 text-jain-royal"
                      aria-hidden="true"
                    />
                    <span className="font-medium text-slate-800">{member.qualification}</span>
                  </p>
                  {member.specialization && (
                    <p className="leading-relaxed text-slate-600">{member.specialization}</p>
                  )}
                </div>

                <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 text-xs">
                  {member.experience_years != null ? (
                    <span className="font-tabular font-semibold text-jain-navy">
                      {member.experience_years}+ yrs experience
                    </span>
                  ) : (
                    <span className="text-slate-500">BBA Department</span>
                  )}

                  {member.cv_pdf_url && (
                    <a
                      href={member.cv_pdf_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-jain-royal hover:text-jain-navy"
                    >
                      <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>CV</span>
                    </a>
                  )}
                </div>
              </article>
            </StaggerItem>
          ))}
        </StaggerGrid>
      </div>
    </section>
  );
}
