'use client';

import { useState } from 'react';
import { BookOpen, Download, FileClock } from 'lucide-react';
import type { BbaSemester, BbaSubject, DocumentRecord } from '@/types/database';

export interface SemesterCurriculumTabsProps {
  semesters: BbaSemester[];
  syllabusDoc?: DocumentRecord | null;
}

const CATEGORY_BADGE_STYLES: Record<BbaSubject['category'], string> = {
  Core: 'bg-jain-ice text-jain-navy border-jain-blue/20',
  Language: 'bg-sky-50 text-sky-900 border-sky-200',
  Elective: 'bg-indigo-50 text-indigo-900 border-indigo-200',
  'Skill Enhancement': 'bg-amber-50 text-amber-900 border-amber-200',
  Project: 'bg-emerald-50 text-emerald-900 border-emerald-200',
};

const ROMAN_SEMESTERS = ['I', 'II', 'III', 'IV', 'V', 'VI'];

export function SemesterCurriculumTabs({
  semesters,
  syllabusDoc,
}: SemesterCurriculumTabsProps) {
  const sorted = [...semesters].sort((a, b) => a.semester_number - b.semester_number);
  const [activeSemesterNumber, setActiveSemesterNumber] = useState<number>(
    sorted[0]?.semester_number ?? 1,
  );

  const activeSemester =
    sorted.find((s) => s.semester_number === activeSemesterNumber) ?? sorted[0];

  if (!activeSemester) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white p-6 text-sm text-slate-600">
        Semester curriculum details are being updated via /admin.
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-jain-blue/15 bg-white shadow-sm">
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
            <Download className="h-4 w-4 text-jain-cta" aria-hidden="true" />
            <span>Download Official Syllabus PDF</span>
          </a>
        ) : (
          <span className="inline-flex shrink-0 items-center gap-2 rounded-lg border border-amber-300 bg-amber-50 px-3.5 py-2 text-xs font-semibold text-amber-900">
            <FileClock className="h-4 w-4 text-amber-700" aria-hidden="true" />
            <span>KUD Syllabus PDF [Pending Official Upload]</span>
          </span>
        )}
      </div>

      {/* Tablist */}
      <div
        role="tablist"
        aria-label="BBA Semesters"
        className="flex gap-1.5 overflow-x-auto border-b border-slate-200 bg-slate-50/70 px-4 py-3 sm:px-6"
      >
        {sorted.map((semester) => {
          const isSelected = semester.semester_number === activeSemester.semester_number;
          const roman = ROMAN_SEMESTERS[semester.semester_number - 1] ?? String(semester.semester_number);
          return (
            <button
              key={semester.id}
              id={`bba-sem-tab-${semester.semester_number}`}
              role="tab"
              type="button"
              aria-selected={isSelected}
              aria-controls={`bba-sem-panel-${semester.semester_number}`}
              onClick={() => setActiveSemesterNumber(semester.semester_number)}
              className={`shrink-0 rounded-lg px-4 py-2 text-sm font-semibold transition cursor-pointer focus-visible:ring-2 focus-visible:ring-jain-cta focus-visible:ring-offset-1 ${
                isSelected
                  ? 'bg-jain-navy text-white shadow-sm'
                  : 'bg-white text-slate-700 ring-1 ring-slate-200 hover:bg-jain-ice hover:text-jain-navy'
              }`}
            >
              Semester {roman}
            </button>
          );
        })}
      </div>

      {/* Active Tabpanel */}
      <div
        id={`bba-sem-panel-${activeSemester.semester_number}`}
        role="tabpanel"
        aria-labelledby={`bba-sem-tab-${activeSemester.semester_number}`}
        className="p-6"
      >
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-jain-ice text-jain-royal">
              <BookOpen className="h-4 w-4" aria-hidden="true" />
            </span>
            <div>
              <h4 className="font-serif text-lg font-bold text-jain-navy">
                {activeSemester.title}
              </h4>
              <p className="text-xs text-slate-500">
                {activeSemester.subjects.length} Papers / Modules
              </p>
            </div>
          </div>

          {activeSemester.credits != null && (
            <span className="inline-flex items-center rounded-full border border-jain-blue/20 bg-jain-ice px-3 py-1 font-tabular text-xs font-bold text-jain-navy">
              {activeSemester.credits} Credits
            </span>
          )}
        </div>

        <div className="mt-5 overflow-x-auto">
          <table className="w-full border-collapse text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-xs font-semibold uppercase tracking-wider text-slate-500">
                <th scope="col" className="py-2.5 pr-4">
                  Code
                </th>
                <th scope="col" className="py-2.5 pr-4">
                  Course / Subject Title
                </th>
                <th scope="col" className="py-2.5 text-right">
                  Category
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {activeSemester.subjects.map((subject) => (
                <tr key={`${activeSemester.id}-${subject.code}`} className="hover:bg-slate-50/70">
                  <td className="whitespace-nowrap py-3 pr-4 font-tabular text-xs font-bold text-jain-royal">
                    {subject.code}
                  </td>
                  <td className="py-3 pr-4 font-medium text-slate-800">{subject.name}</td>
                  <td className="whitespace-nowrap py-3 text-right">
                    <span
                      className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${
                        CATEGORY_BADGE_STYLES[subject.category] ?? CATEGORY_BADGE_STYLES.Core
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
    </div>
  );
}
