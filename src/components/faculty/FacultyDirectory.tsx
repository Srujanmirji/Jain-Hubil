'use client';

import { formatFacultyExperience } from '@/lib/faculty-experience';

import { useMemo, useState } from 'react';
import Image from 'next/image';
import {
  FileText,
  GraduationCap,
  LayoutGrid,
  Mail,
  Search,
  Table as TableIcon,
} from 'lucide-react';
import type { FacultyMember } from '@/types/database';

export interface FacultyDirectoryProps {
  faculty: FacultyMember[];
}

function getInitials(name: string): string {
  const cleaned = name.replace(/^(Dr\.|Prof\.|Mrs\.|Mr\.|Ms\.)\s+/i, '');
  return cleaned
    .trim()
    .split(/\s+/)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .join('');
}

export function FacultyDirectory({ faculty }: FacultyDirectoryProps) {
  const [viewMode, setViewMode] = useState<'cards' | 'table'>('cards');
  const [query, setQuery] = useState('');

  const filteredFaculty = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return faculty;
    return faculty.filter((member) => {
      const haystack = [
        member.name,
        member.designation,
        member.qualification,
        member.specialization ?? '',
        member.aicte_id ?? '',
      ]
        .join(' ')
        .toLowerCase();
      return haystack.includes(q);
    });
  }, [faculty, query]);

  return (
    <div>
      {/* Controls bar */}
      <div className="flex flex-col justify-between gap-4 border border-jain-border bg-white p-4 sm:flex-row sm:items-end">
        <div className="flex-1 sm:max-w-md">
          <label htmlFor="faculty-search" className="mb-1 block text-xs font-bold uppercase tracking-wider text-jain-muted">Search faculty by name, designation, qualification, or specialization</label>
          <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-jain-muted"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            id="faculty-search"
            placeholder="Search faculty by name, subject, or qualification..."
            className="w-full rounded border border-jain-border bg-jain-bone py-2.5 pl-10 pr-4 text-sm text-jain-ink placeholder:text-jain-muted focus:border-jain-royal focus-visible:ring-2 focus-visible:ring-jain-cta focus-visible:ring-offset-1"
          />
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Faculty view mode">
          <button
            type="button"
            aria-pressed={viewMode === 'cards'}
            onClick={() => setViewMode('cards')}
            className={`inline-flex items-center gap-2 rounded px-4 py-2 text-xs font-bold transition cursor-pointer focus-visible:ring-2 focus-visible:ring-jain-cta focus-visible:ring-offset-1 ${
              viewMode === 'cards'
                ? 'bg-jain-navy text-white'
                : 'border border-jain-border bg-white text-jain-navy hover:bg-jain-ice'
            }`}
          >
            <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            <span>Card View</span>
          </button>

          <button
            type="button"
            aria-pressed={viewMode === 'table'}
            onClick={() => setViewMode('table')}
            className={`inline-flex items-center gap-2 rounded px-4 py-2 text-xs font-bold transition cursor-pointer focus-visible:ring-2 focus-visible:ring-jain-cta focus-visible:ring-offset-1 ${
              viewMode === 'table'
                ? 'bg-jain-navy text-white'
                : 'border border-jain-border bg-white text-jain-navy hover:bg-jain-ice'
            }`}
          >
            <TableIcon className="h-4 w-4" aria-hidden="true" />
            <span>AICTE Table View</span>
          </button>
        </div>
      </div>

      <p className="mt-4 text-xs font-medium text-slate-500">
        Showing <span className="font-tabular font-bold text-jain-navy">{filteredFaculty.length}</span>{' '}
        of <span className="font-tabular font-bold text-jain-navy">{faculty.length}</span> BBA
        faculty members
      </p>

      {filteredFaculty.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-slate-200 bg-white p-10 text-center text-sm text-slate-600">
          No faculty members matched &ldquo;{query}&rdquo;. Try clearing your search query.
        </div>
      ) : viewMode === 'cards' ? (
        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredFaculty.map((member) => (
            <article
              key={member.id}
              className="flex h-full flex-col border border-jain-border bg-white p-5"
            >
              <div className="flex items-start gap-4">
                {member.photo_url ? (
                  <div className="relative h-28 w-24 shrink-0 overflow-hidden border border-jain-border bg-jain-ice">
                    <Image
                      src={member.photo_url}
                      alt={member.name}
                      fill
                      sizes="96px"
                      className="object-cover object-top"
                    />
                  </div>
                ) : (
                  <div
                    aria-hidden="true"
                    className="flex h-28 w-24 shrink-0 items-center justify-center bg-jain-navy font-display text-2xl font-bold text-jain-cta"
                  >
                    {getInitials(member.name)}
                  </div>
                )}

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="font-sans text-base font-extrabold leading-snug text-jain-navy">{member.name}</h3>
                    {member.is_hod && (
                      <span className="bg-jain-cta/25 px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-jain-navy">
                        HOD
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs font-bold text-jain-royal">
                    {member.designation}
                  </p>
                  <div className="mt-2.5 flex flex-wrap gap-x-4 gap-y-1 text-xs text-jain-muted">
                    {(member.experience_years != null || member.corporate_experience_years != null || member.academic_experience_years != null) && (
                      <span>
                        <strong className="font-bold text-jain-navy">{formatFacultyExperience(member)}</strong>
                      </span>
                    )}
                    {member.joining_date && (
                      <span>
                        Joined <strong className="font-semibold text-jain-navy">{member.joining_date}</strong>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              <dl className="mt-4 flex-1 space-y-2 border-t border-jain-border/70 pt-3.5 text-xs text-jain-ink">
                <div>
                  <dt className="text-[11px] font-bold uppercase tracking-wider text-jain-muted">
                    Qualification
                  </dt>
                  <dd className="mt-0.5 font-semibold text-jain-navy">{member.qualification}</dd>
                </div>
                {member.specialization && (
                  <div>
                    <dt className="text-[11px] font-bold uppercase tracking-wider text-jain-muted">
                      Specialization
                    </dt>
                    <dd className="mt-0.5 text-jain-muted">{member.specialization}</dd>
                  </div>
                )}
                {member.aicte_id &&
                  !member.aicte_id.startsWith('[') &&
                  !/^not published$/i.test(member.aicte_id.trim()) && (
                    <div>
                      <dt className="text-[11px] font-bold uppercase tracking-wider text-jain-muted">
                        AICTE Faculty ID
                      </dt>
                      <dd className="mt-0.5 font-semibold text-jain-navy">{member.aicte_id}</dd>
                    </div>
                  )}
              </dl>

              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-jain-border/70 pt-3.5">
                {member.email ? (
                  <a
                    href={`mailto:${member.email}`}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-jain-royal hover:underline focus-visible:ring-2 focus-visible:ring-jain-cta focus-visible:ring-offset-1 rounded"
                  >
                    <Mail className="h-3.5 w-3.5" aria-hidden="true" />
                    <span className="truncate max-w-[160px]">{member.email}</span>
                  </a>
                ) : (
                  <span className="text-xs text-jain-muted">Email on request</span>
                )}

                {member.cv_pdf_url ? (
                  <a
                    href={member.cv_pdf_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg bg-jain-ice px-3 py-1.5 text-xs font-semibold text-jain-navy transition hover:bg-jain-navy hover:text-white focus-visible:ring-2 focus-visible:ring-jain-cta focus-visible:ring-offset-1"
                  >
                    <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>CV PDF</span>
                  </a>
                ) : (
                  <span className="inline-flex items-center gap-1 text-xs text-jain-muted">
                    <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>CV Pending</span>
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-6 overflow-hidden border border-jain-border bg-white">
          <><p className="mb-2 text-sm text-jain-muted md:hidden" id="faculty-table-hint">Swipe or scroll the table sideways to see every column.</p><div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Faculty disclosure table" aria-describedby="faculty-table-hint">
            <table className="w-full border-collapse text-left text-sm">
              <thead>
                <tr className="bg-jain-navy text-xs font-semibold uppercase tracking-wider text-white">
                  <th scope="col" className="px-4 py-3.5">
                    Name
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Designation
                  </th>
                  <th scope="col" className="px-4 py-3.5">
                    Qualification
                  </th>
                  <th scope="col" className="px-4 py-3.5 whitespace-nowrap">
                    Joining Date
                  </th>
                  <th scope="col" className="px-4 py-3.5 whitespace-nowrap">
                    Experience
                  </th>
                  <th scope="col" className="px-4 py-3.5 whitespace-nowrap">
                    AICTE Faculty ID
                  </th>
                  <th scope="col" className="px-4 py-3.5 text-right whitespace-nowrap">
                    CV PDF
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {filteredFaculty.map((member) => (
                  <tr key={member.id} className="hover:bg-jain-ice/40">
                    <td className="px-4 py-3.5 font-semibold text-jain-navy">
                      <div>{member.name}</div>
                      {member.specialization && (
                        <div className="text-xs font-normal text-slate-500">
                          {member.specialization}
                        </div>
                      )}
                    </td>
                    <td className="px-4 py-3.5 text-slate-800">{member.designation}</td>
                    <td className="px-4 py-3.5 text-slate-700">{member.qualification}</td>
                    <td className="px-4 py-3.5 font-tabular text-slate-700 whitespace-nowrap">
                      {member.joining_date ?? '—'}
                    </td>
                    <td className="px-4 py-3.5 font-tabular font-semibold text-jain-navy whitespace-nowrap">
                      {formatFacultyExperience(member)}
                    </td>
                    <td className="px-4 py-3.5 font-tabular text-xs text-slate-600">
                      {member.aicte_id && !member.aicte_id.startsWith('[') ? member.aicte_id : 'Awaiting publication'}
                    </td>
                    <td className="px-4 py-3.5 text-right whitespace-nowrap">
                      {member.cv_pdf_url ? (
                        <a
                          href={member.cv_pdf_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 rounded-md bg-jain-ice px-2.5 py-1.5 text-xs font-semibold text-jain-navy transition hover:bg-jain-navy hover:text-white focus-visible:ring-2 focus-visible:ring-jain-cta focus-visible:ring-offset-1"
                        >
                          <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Download</span>
                        </a>
                      ) : (
                        <span className="text-xs text-jain-muted">Pending</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div></>
        </div>
      )}
    </div>
  );
}
