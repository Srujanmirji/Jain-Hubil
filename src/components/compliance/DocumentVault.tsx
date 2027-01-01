'use client';

import { useMemo, useState } from 'react';
import { Download, FileClock, FileText, Search } from 'lucide-react';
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
  const [selectedCategory, setSelectedCategory] = useState<
    DocumentCategory | 'all'
  >('all');
  const [availability, setAvailability] = useState<'published' | 'pending'>('published');
  const publishedCount = documents.filter(isPublishedDocument).length;
  const availableDocuments = useMemo(
    () => documents.filter((doc) => isPublishedDocument(doc) === (availability === 'published')),
    [documents, availability],
  );
  const [query, setQuery] = useState('');
  const [year, setYear] = useState('');
  const years = [
    ...new Set(availableDocuments.map((doc) => doc.academic_year).filter(Boolean)),
  ]
    .sort()
    .reverse();

  const filteredDocs = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return availableDocuments.filter((doc) => {
      if (year && doc.academic_year !== year) return false;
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
  }, [availableDocuments, selectedCategory, query, year]);

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap gap-3" role="group" aria-label="Document availability">
        {(['published', 'pending'] as const).map((status) => (
          <button
            key={status}
            type="button"
            aria-pressed={availability === status}
            className="jgi-filter-button"
            onClick={() => {
              setAvailability(status);
              setSelectedCategory('all');
              setYear('');
            }}
          >
            {status === 'published' ? `Published files (${publishedCount})` : `Awaiting publication (${documents.length - publishedCount})`}
          </button>
        ))}
      </div>
      <p className="text-sm">
        Need a file that isn’t available? <Link href="/contact" className="underline">Contact the college office</Link>.
      </p>
      <div className="flex flex-col gap-4 border border-jain-border bg-white p-5">
        <div className="grid gap-4 sm:grid-cols-[2fr_1fr]">
          <div>
            <label
              htmlFor="document-search"
              className="mb-1 block text-sm font-semibold"
            >
              Search official documents
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
                aria-hidden="true"
              />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                id="document-search"
                placeholder="Title, academic year or category"
                className="block w-full rounded border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-jain-muted focus:border-jain-blue focus-visible:ring-2 focus-visible:ring-jain-cta"
              />
            </div>
          </div>
          <div>
            <label
              htmlFor="document-year"
              className="mb-1 block text-sm font-semibold"
            >
              Academic year
            </label>
            <select
              id="document-year"
              className="w-full rounded border border-slate-300 bg-white px-3 text-sm"
              value={year}
              onChange={(event) => setYear(event.target.value)}
            >
              <option value="">All academic years</option>
              {years.map((entry) => (
                <option key={entry}>{entry}</option>
              ))}
            </select>
          </div>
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
                ? availableDocuments.length
                : availableDocuments.filter((d) => d.category === category).length;
            if (count === 0 && category !== 'all') return null;
            return (
              <button
                key={category}
                type="button"
                aria-pressed={isActive}
                onClick={() => setSelectedCategory(category)}
                className={`rounded px-3.5 py-1.5 text-sm font-semibold transition-colors cursor-pointer focus-visible:ring-2 focus-visible:ring-jain-cta focus-visible:ring-offset-1 ${
                  isActive
                    ? 'bg-jain-navy text-white'
                    : 'border border-jain-border bg-white text-jain-navy hover:bg-jain-ice'
                }`}
              >
                {CATEGORY_LABELS[category]} ({count})
              </button>
            );
          })}
        </div>
      </div>

      {/* Document Cards / Rows */}
      {filteredDocs.length === 0 ? (
        <div className="border border-jain-border bg-white p-8 text-center">
          <FileText
            className="mx-auto h-8 w-8 text-slate-400"
            aria-hidden="true"
          />
          <p role="status" className="mt-2 text-sm font-semibold text-jain-navy">
            No matching documents found
          </p>
          <p className="mt-1 text-xs text-slate-500">
            Try clearing your search filter or selecting &ldquo;All
            Documents&rdquo;.
          </p>
        </div>
      ) : (
        <div className="divide-y divide-jain-border border-y border-jain-border">
          {filteredDocs.map((doc) => {
            const isPublished = isPublishedDocument(doc);
            return (
              <article
                key={doc.id}
                className="flex flex-col justify-between gap-3 bg-white px-4 py-4 sm:flex-row sm:items-center"
              >
                <div>
                  <h3 className="text-base font-bold leading-snug text-jain-navy">{doc.title}</h3>
                  <p className="mt-1 flex flex-wrap gap-x-5 text-sm text-jain-muted">
                    <span>{CATEGORY_LABELS[doc.category]}</span>
                    <span>Academic year {doc.academic_year}</span>
                  </p>

                  {doc.notes && isPublished && (
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                      {doc.notes}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-3 sm:shrink-0">
                  {isPublished && doc.file_url ? (
                      <a
                        href={doc.file_url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded bg-jain-navy px-3.5 py-2 text-sm font-semibold text-white transition-colors hover:bg-jain-royal focus-visible:ring-2 focus-visible:ring-jain-cta"
                      >
                        <Download
                          className="h-3.5 w-3.5 text-jain-cta"
                          aria-hidden="true"
                        />
                        <span>Download PDF</span>
                      </a>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 rounded border border-amber-300 bg-amber-50 px-3 py-1.5 text-sm font-semibold text-amber-900">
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
