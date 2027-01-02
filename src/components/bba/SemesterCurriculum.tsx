'use client';

import { useState } from 'react';
import { ChevronDown, Download, ExternalLink } from 'lucide-react';
import { KUD_SYLLABUS_URL } from '@/data/kud-bba-curriculum';
import { publishedText } from '@/lib/published-text';
import type { BbaSemester, BbaSubject, DocumentRecord } from '@/types/database';

export interface SemesterCurriculumProps {
  semesters: BbaSemester[];
  syllabusDoc?: DocumentRecord | null;
}

const CATEGORY_BADGE_STYLES: Record<BbaSubject['category'], string> = {
  Core: 'bg-jain-ice text-jain-navy border-jain-blue/20',
  Language: 'bg-sky-50 text-sky-900 border-sky-200',
  Elective: 'bg-indigo-50 text-indigo-900 border-indigo-200',
  'Skill Enhancement': 'bg-amber-50 text-amber-900 border-amber-200',
  Specialisation: 'bg-indigo-50 text-indigo-900 border-indigo-200',
  Compulsory: 'bg-slate-50 text-slate-800 border-slate-200',
  Project: 'bg-emerald-50 text-emerald-900 border-emerald-200',
};

const ROMAN_SEMESTERS = ['I', 'II', 'III', 'IV', 'V', 'VI'];

function semesterLabel(semesterNumber: number): string {
  return ROMAN_SEMESTERS[semesterNumber - 1] ?? String(semesterNumber);
}

export function SemesterCurriculum({
  semesters,
  syllabusDoc,
}: SemesterCurriculumProps) {
  const sorted = [...semesters].sort(
    (a, b) => a.semester_number - b.semester_number,
  );
  // Index of the open semester, or null when the reader has closed them all.
  const [active, setActive] = useState<number | null>(0);
  if (!sorted.length) {
    return (
      <div className="border border-slate-200 bg-white p-6 text-sm text-slate-600">
        Semester curriculum details are awaiting publication.
      </div>
    );
  }

  return (
    <div className="border border-jain-blue/15 bg-white ">
      {/* Header + Syllabus PDF button */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 bg-jain-ice/60 px-6 py-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-jain-blue">
            Karnatak University, Dharwad (KUD) Curriculum
          </p>
          <h3 className="mt-1 font-serif text-xl font-bold text-jain-navy">
            Semester-Wise Subject Structure (Semesters I–VI)
          </h3>
        </div>

        {syllabusDoc?.file_url ? (
          <a
            href={syllabusDoc.file_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-jain-navy px-4 py-2.5 text-xs font-semibold text-white transition hover:bg-jain-royal focus-visible:ring-2 focus-visible:ring-jain-cta focus-visible:ring-offset-2"
          >
            <Download className="h-4 w-4 text-white" aria-hidden="true" />
            <span>Official syllabus{syllabusDoc.academic_year ? ` (${syllabusDoc.academic_year})` : ''} (PDF)</span>
          </a>
        ) : (
          <a
            href={KUD_SYLLABUS_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 shrink-0 items-center gap-2 text-sm font-semibold text-jain-royal underline"
          >
            <span>Official syllabus on the university website</span>
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </a>
        )}
      </div>

      <nav className="jgi-rail" aria-label="Jump to a semester">
        <ol>
          {sorted.map((semester, index) => {
            const label = `Semester ${semesterLabel(semester.semester_number)}`;
            return (
              <li
                key={semester.id}
                data-state={
                  active === null || index > active
                    ? 'ahead'
                    : index === active
                      ? 'current'
                      : 'done'
                }
              >
                <button
                  type="button"
                  aria-label={label}
                  aria-current={index === active ? 'step' : undefined}
                  onClick={() => setActive(index)}
                >
                  {semesterLabel(semester.semester_number)}
                </button>
              </li>
            );
          })}
        </ol>
      </nav>

      {sorted.map((semester, index) => (
        <details
          key={semester.id}
          open={index === active}
          onToggle={(event) => {
            const isOpen = event.currentTarget.open;
            setActive((current) =>
              isOpen ? index : current === index ? null : current,
            );
          }}
          className="group border-t border-jain-border"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-semibold text-jain-navy hover:bg-jain-ice sm:px-6">
            <span>
              Semester {semesterLabel(semester.semester_number)}
            </span>
            <ChevronDown
              className="size-5 shrink-0 group-open:rotate-180"
              aria-hidden="true"
            />
          </summary>
          <div className="px-4 pb-5 sm:px-6">
            <p className="text-sm text-jain-muted">
              {semester.title}
              {semester.credits != null ? ` · ${semester.credits} credits` : ''}
            </p>
            <div
              className="mt-4 overflow-x-auto"
              tabIndex={0}
              aria-label="Semester subjects"
            >
              <table className="w-full min-w-[26rem] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <th scope="col" className="py-2.5 pr-4">
                      Code
                    </th>
                    <th scope="col" className="py-2.5 pr-4">
                      Course / Subject Title
                    </th>
                    <th scope="col" className="py-2.5 pr-4 text-center">
                      Credits
                    </th>
                    <th scope="col" className="py-2.5 text-right">
                      Category
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {semester.subjects.map((subject) => (
                    <tr
                      key={`${semester.id}-${subject.code}-${subject.name}`}
                      className="hover:bg-slate-50/70"
                    >
                      <td className="whitespace-nowrap py-3 pr-4 font-tabular text-xs font-bold text-jain-royal">
                        {subject.code || '–'}
                      </td>
                      <td className="py-3 pr-4 font-medium text-slate-800">
                        {publishedText(subject.name)}
                      </td>
                      <td className="py-3 pr-4 text-center font-tabular text-slate-700">{subject.credits ?? '–'}</td>
                      <td className="whitespace-nowrap py-3 text-right">
                        <span
                          className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-semibold ${
                            CATEGORY_BADGE_STYLES[subject.category] ??
                            CATEGORY_BADGE_STYLES.Core
                          }`}
                        >
                          {subject.category}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </details>
      ))}
    </div>
  );
}
