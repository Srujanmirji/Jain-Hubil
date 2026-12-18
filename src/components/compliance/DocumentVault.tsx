'use client';

import { useMemo, useState } from 'react';
import { Download, FileClock, FileText, Search } from 'lucide-react';
import type { DocumentCategory, DocumentRecord } from '@/types/database';

export interface DocumentVaultProps {
  documents: DocumentRecord[];
}

const CATEGORY_LABELS: Record<DocumentCategory | 'all', string> = {
  all: 'All Documents',
  eoa: 'AICTE LoA / EoA',
  affiliation: 'KUD Affiliation',
  disclosure: 'Mandatory Disclosure',
  audit: 'Audited Financials',
  policy: 'Policies & Fees',
  syllabus: 'BBA Syllabus',
  brochure: 'Brochure',
  calendar: 'Academic Calendar',
  committee: 'Statutory Committees',
};

const CATEGORY_ORDER: Array<DocumentCategory | 'all'> = [
  'all',
  'eoa',
  'affiliation',
  'disclosure',
  'audit',
  'policy',
  'syllabus',
  'calendar',
  'brochure',
  'committee',
];

export function DocumentVault({ documents }: DocumentVaultProps) {
  const [selectedCategory, setSelectedCategory] = useState<DocumentCategory | 'all'>('all');
  const [query, setQuery] = useState('');

  const filteredDocs = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return documents.filter((doc) => {
      if (selectedCategory !== 'all' && doc.category !== selectedCategory) {
        return false;
      }
      if (!normalizedQuery) return true;
      return (
        doc.title.toLowerCase().includes(normalizedQuery) ||
        doc.academic_year.toLowerCase().includes(normalizedQuery) ||
        CATEGORY_LABELS[doc.category].toLowerCase().includes(normalizedQuery) ||
        (doc.notes?.toLowerCase().includes(normalizedQuery) ?? false)
      );
    });
  }, [documents, selectedCategory, query]);

  return (
    <div className="space-y-6">
      {/* Search + Category Controls */}
      <div className="flex flex-col gap-4 rounded-2xl border border-jain-blue/15 bg-white p-5 shadow-xs">
        <div className="relative">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            aria-label="Search official documents"
            placeholder="Search by document title, academic year, or category..."
            className="block w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-jain-blue focus-visible:ring-2 focus-visible:ring-jain-cta"
          />
        </div>

        <div
          role="group"
          aria-label="Filter documents by category"
          className="flex flex-wrap gap-2"
        >
          {CATEGORY_ORDER.map((category) => {
            const isActive = selectedCategory === category;
            const count =
              category === 'all'
                ? documents.length
                : documents.filter((d) => d.category === category).length;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition cursor-pointer focus-visible:ring-2 focus-visible:ring-jain-cta focus-visible:ring-offset-1 ${
                  isActive
                    ? 'bg-jain-navy text-white shadow-xs'
                    : 'border border-jain-blue/20 bg-jain-ice/50 text-jain-navy hover:bg-jain-ice'
                }`}
              >
                <span>{CATEGORY_LABELS[category]}</span>
                <span
                  className={`font-tabular rounded-full px-1.5 py-0.5 text-[10px] ${
                    isActive ? 'bg-white/20 text-white' : 'bg-white text-jain-royal'
                  }`}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Document Cards / Rows */}
      {filteredDocs.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <FileText className="mx-auto h-8 w-8 text-slate-400" aria-hidden="true" />
          <p className="mt-2 text-sm font-semibold text-jain-navy">No matching documents found</p>
          <p className="mt-1 text-xs text-slate-500">
            Try clearing your search filter or selecting &ldquo;All Documents&rdquo;.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {filteredDocs.map((doc) => {
            const isPublished = doc.status === 'published' && Boolean(doc.file_url);
            return (
              <article
                key={doc.id}
                className="flex flex-col justify-between gap-4 rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition hover:border-jain-blue/35"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex rounded-full bg-jain-ice px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-wider text-jain-royal">
                      {CATEGORY_LABELS[doc.category]}
                    </span>
                    <span className="font-tabular text-xs font-semibold text-slate-500">
                      AY {doc.academic_year}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-base font-bold leading-snug text-jain-navy">
                    {doc.title}
                  </h3>

                  {doc.notes && (
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{doc.notes}</p>
                  )}
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
                  {isPublished && doc.file_url ? (
                    <>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-800">
                        Published PDF
                      </span>
                      <a
                        href={doc.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-jain-navy px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-jain-royal focus-visible:ring-2 focus-visible:ring-jain-cta"
                      >
                        <Download className="h-3.5 w-3.5 text-jain-cta" aria-hidden="true" />
                        <span>Download PDF</span>
                      </a>
                    </>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900">
                      <FileClock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>[Pending Official Upload]</span>
                    </span>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
