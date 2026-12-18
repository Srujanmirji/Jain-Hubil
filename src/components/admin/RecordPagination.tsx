'use client';

import { useState } from 'react';

export function useRecordPage<T>(records: T[], scope = '', pageSize = 12) {
  const [selection, setSelection] = useState({ scope, page: 1 });
  const total = records.length;
  const pages = Math.max(1, Math.ceil(total / pageSize));
  const page = selection.scope === scope ? Math.min(selection.page, pages) : 1;
  const start = (page - 1) * pageSize;
  const end = Math.min(start + pageSize, total);

  return {
    rows: records.slice(start, end),
    total, pages, page, start, end,
    goTo: (next: number) => setSelection({ scope, page: next }),
  };
}

type PageDetails = Pick<ReturnType<typeof useRecordPage>, 'total' | 'pages' | 'page' | 'start' | 'end' | 'goTo'>;

export function RecordPagination({ pagination, label }: { pagination: PageDetails; label: string }) {
  const { total, pages, page, start, end, goTo } = pagination;
  if (!total) return null;
  return (
    <nav className="jgi-record-pagination" aria-label={`${label} pagination`}>
      <span role="status">{start + 1}–{end} of {total}</span>
      {pages > 1 && (
        <div>
          <button type="button" disabled={page === 1} onClick={() => goTo(page - 1)}>Previous</button>
          <span>Page {page} of {pages}</span>
          <button type="button" disabled={page === pages} onClick={() => goTo(page + 1)}>Next</button>
        </div>
      )}
    </nav>
  );
}

export function RecordSearch({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  return (
    <label className="jgi-record-search">
      <span>{label}</span>
      <input type="search" value={value} onChange={(event) => onChange(event.target.value)} />
    </label>
  );
}
