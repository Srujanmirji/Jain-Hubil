'use client';

import { useMemo, useState } from 'react';
import { Download, FileClock } from 'lucide-react';
import Link from 'next/link';
import { isPublishedDocument } from '@/lib/document-availability';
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

const CATEGORY_ORDER: DocumentCategory[] = [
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

const FIELD_CLASS = 'block min-h-11 w-full border border-jain-muted bg-white px-3 text-base text-jain-navy';

export function DocumentVault({ documents }: DocumentVaultProps) {
  const [category, setCategory] = useState<DocumentCategory | 'all' | ''>('');
  const [year, setYear] = useState('');
  const [query, setQuery] = useState('');
  const years = [...new Set(documents.map((doc) => doc.academic_year).filter(Boolean))].sort().reverse();
  const normalizedQuery = query.trim().toLowerCase();
  // Nothing is listed until the visitor chooses or types something.
  const hasSelection = Boolean(category || year || normalizedQuery);

  const filteredDocs = useMemo(
    () =>
      documents
        .filter((doc) => {
          if (year && doc.academic_year !== year) return false;
          if (category && category !== 'all' && doc.category !== category) return false;
          return [doc.title, doc.academic_year, CATEGORY_LABELS[doc.category], doc.notes ?? ''].some((text) =>
            text.toLowerCase().includes(normalizedQuery),
          );
        })
        .sort((a, b) => Number(isPublishedDocument(b)) - Number(isPublishedDocument(a))),
    [documents, category, normalizedQuery, year],
  );

  return (
    <div className="space-y-6">
      <div className="grid gap-4 border border-jain-border bg-white p-5 sm:grid-cols-2">
        <div>
          <label htmlFor="document-type" className="mb-1 block text-sm font-semibold">
            Document type
          </label>
          <select
            id="document-type"
            className={FIELD_CLASS}
            value={category}
            onChange={(event) => setCategory(event.target.value as DocumentCategory | 'all' | '')}
          >
            <option value="">Select a document type</option>
            <option value="all">{CATEGORY_LABELS.all}</option>
            {CATEGORY_ORDER.filter((entry) => documents.some((doc) => doc.category === entry)).map((entry) => (
              <option key={entry} value={entry}>
                {CATEGORY_LABELS[entry]}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="document-year" className="mb-1 block text-sm font-semibold">
            Academic year
          </label>
          <select
            id="document-year"
            className={FIELD_CLASS}
            value={year}
            onChange={(event) => setYear(event.target.value)}
          >
            <option value="">Any academic year</option>
            {years.map((entry) => (
              <option key={entry}>{entry}</option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="document-search" className="mb-1 block text-sm font-semibold">
            Search official documents
          </label>
          <input
            type="search"
            id="document-search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="For example, brochure"
            className={FIELD_CLASS}
          />
        </div>
      </div>

      <p role="status" className="text-sm text-jain-muted">
        {!hasSelection
          ? 'No documents are shown until you make a selection.'
          : filteredDocs.length === 0
            ? 'No documents match your selection.'
            : `${filteredDocs.length} ${filteredDocs.length === 1 ? 'document' : 'documents'} found`}
      </p>

      {hasSelection && filteredDocs.length > 0 && (
        <div className="divide-y divide-jain-border border-y border-jain-border">
          {filteredDocs.map((doc) => {
            const isPublished = isPublishedDocument(doc);
            return (
              <article
                key={doc.id}
                className="flex flex-col justify-between gap-3 bg-white px-4 py-4 sm:flex-row sm:items-center"
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="inline-flex rounded-full bg-jain-ice px-2.5 py-0.5 text-xs font-bold uppercase tracking-wider text-jain-royal">
                      {CATEGORY_LABELS[doc.category]}
                    </span>
                    <span className="font-tabular text-xs font-semibold text-slate-500">
                      AY {doc.academic_year}
                    </span>
                  </div>

                  <h3 className="mt-3 font-serif text-base font-bold leading-snug text-jain-navy">
                    {doc.title}
                  </h3>

                  {doc.notes && isPublished && (
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                      {doc.notes}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:shrink-0">
                  {isPublished && doc.file_url ? (
                    <>
                      <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                        Published PDF
                      </span>
                      <a
                        href={doc.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-jain-navy px-3.5 py-2 text-xs font-semibold text-white transition hover:bg-jain-royal focus-visible:ring-2 focus-visible:ring-jain-cta"
                      >
                        <Download
                          className="h-3.5 w-3.5 text-jain-cta"
                          aria-hidden="true"
                        />
                        <span>Download PDF</span>
                      </a>
                    </>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-amber-50 px-3 py-1.5 text-xs font-semibold text-amber-900">
                      <FileClock className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Awaiting publication</span>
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
