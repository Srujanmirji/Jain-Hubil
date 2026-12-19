'use client';

import { useRecordDeletion } from '@/components/admin/useRecordDeletion';

import { RecordPagination, RecordSearch, useRecordPage } from '@/components/admin/RecordPagination';

import { useEffect, useState } from 'react';
import { ExternalLink, FileText, Plus, Trash2, Upload } from 'lucide-react';
import {
  createBrowserSupabaseClient,
  isSupabaseConfigured,
} from '@/lib/supabase/client';
import type {
  DocumentCategory,
  DocumentRecord,
  DocumentStatus,
} from '@/types/database';
import {
  formatDateShort,
  triggerRevalidate,
  uploadToStorage,
} from '@/components/admin/admin-utils';

const CATEGORIES: Array<{ value: DocumentCategory; label: string }> = [
  { value: 'eoa', label: 'AICTE EoA / LoA' },
  { value: 'affiliation', label: 'KUD Affiliation' },
  { value: 'disclosure', label: 'Mandatory Disclosure' },
  { value: 'audit', label: 'Audited Accounts' },
  { value: 'policy', label: 'Fee & Policies' },
  { value: 'syllabus', label: 'BBA Syllabus' },
  { value: 'brochure', label: 'Brochure' },
  { value: 'calendar', label: 'Academic Calendar' },
  { value: 'committee', label: 'Committee Order' },
];

const INPUT_CLASS =
  'w-full border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-jain-blue focus:outline-none focus:ring-2 focus:ring-jain-blue/20';
const LABEL_CLASS =
  'mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700';

export default function AdminDocumentsPage() {
  const { confirmation, requestDeletion } = useRecordDeletion();
  const [docs, setDocs] = useState<DocumentRecord[]>([]);
  const [uploadOpen, setUploadOpen] = useState(false);
  const [readFailed, setReadFailed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Upload form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<DocumentCategory>('eoa');
  const [academicYear, setAcademicYear] = useState('');
  const [status, setStatus] = useState<DocumentStatus>('published');
  const [notes, setNotes] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function loadDocuments() {
    setLoading(true);
    setReadFailed(false);
    if (!isSupabaseConfigured()) {
      setReadFailed(true);
      setFeedback({ type: 'error', text: 'The documents workspace is temporarily unavailable.' });
      setLoading(false);
      return;
    }
    const supabase = createBrowserSupabaseClient();
    const { data, error } = await supabase
      .from('documents')
      .select('*')
      .order('published_at', { ascending: false });

    if (error) {
      setReadFailed(true);
      setFeedback({ type: 'error', text: 'Could not load documents. Try again.' });
    } else {
      setDocs((data as DocumentRecord[]) ?? []);
    }
    setLoading(false);
  }

  useEffect(() => {
    void loadDocuments();
  }, []);

  async function handleCreate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!title.trim()) return;
    setSubmitting(true);
    setFeedback(null);

    try {
      let fileUrl: string | null = null;
      if (file) {
        const uploaded = await uploadToStorage('documents', `vault/${category}`, file);
        fileUrl = uploaded.url;
      }

      const supabase = createBrowserSupabaseClient();
      const { error } = await supabase.from('documents').insert({
        title: title.trim(),
        category,
        academic_year: academicYear.trim() || '2025-26',
        file_url: fileUrl,
        status: fileUrl ? 'published' : status,
        notes: notes.trim() || null,
        is_active: true,
      });

      if (error) throw new Error(error.message);

      await triggerRevalidate([
        '/mandatory-disclosure',
        '/committees',
        '/admissions',
        '/bba',
        '/',
      ]);
      setTitle('');
      setNotes('');
      setFile(null);
      setFeedback({
        type: 'success',
        text: 'Document saved to vault and public pages refreshed.',
      });
      await loadDocuments();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to upload document.',
      });
    } finally {
      setSubmitting(false);
    }
  }

  async function handleReplaceFile(doc: DocumentRecord, nextFile: File) {
    setFeedback(null);
    try {
      const { url } = await uploadToStorage(
        'documents',
        `vault/${doc.category}`,
        nextFile,
      );
      const supabase = createBrowserSupabaseClient();
      const { error } = await supabase
        .from('documents')
        .update({ file_url: url, status: 'published' })
        .eq('id', doc.id);

      if (error) throw new Error(error.message);
      await triggerRevalidate([
        '/mandatory-disclosure',
        '/committees',
        '/admissions',
        '/bba',
        '/',
      ]);
      setFeedback({ type: 'success', text: `Uploaded PDF for "${doc.title}".` });
      await loadDocuments();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'File upload failed.',
      });
    }
  }

  async function handleDelete(doc: DocumentRecord) {
    const supabase = createBrowserSupabaseClient();
    const { error } = await supabase.from('documents').delete().eq('id', doc.id);
    if (error) {
      setFeedback({ type: 'error', text: error.message });
      return;
    }
    await triggerRevalidate([
      '/mandatory-disclosure',
      '/committees',
      '/admissions',
      '/bba',
      '/',
    ]);
    await loadDocuments();
  }

  const filtered = docs.filter((doc) => {
    const matchesCat =
      filterCategory === 'all' || doc.category === filterCategory;
    const q = search.trim().toLowerCase();
    const matchesSearch =
      !q ||
      doc.title.toLowerCase().includes(q) ||
      doc.academic_year.toLowerCase().includes(q) ||
      (doc.notes ?? '').toLowerCase().includes(q);
    return matchesCat && matchesSearch;
  });

  const pagination = useRecordPage(filtered, `${filterCategory} ${search}`);

  return (
    <div className="space-y-6">
      {confirmation}
      <div className="jgi-admin-heading">
        <h1>Compliance documents</h1>
        <button type="button" className="jgi-admin-secondary" aria-expanded={uploadOpen}
          aria-controls="document-upload" onClick={() => setUploadOpen(!uploadOpen)}>
          <Plus size={16} aria-hidden="true" /> {uploadOpen ? 'Close upload form' : 'Upload document'}
        </button>
      </div>

      {feedback && (
        <div
          role={feedback.type === 'error' ? 'alert' : 'status'}
          className={`border px-4 py-3 text-sm ${
            feedback.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-red-200 bg-red-50 text-red-800'
          }`}
        >
          {feedback.text}
        </div>
      )}

      <div id="document-upload" hidden={!uploadOpen}>
      <form
        onSubmit={handleCreate}
        className="space-y-4 border border-slate-200 bg-white p-6 "
      >
        <h2 className="flex items-center gap-2 font-serif text-lg font-bold text-jain-navy">
          <Plus className="h-5 w-5 text-jain-blue" />
          <span>Upload New Compliance Document</span>
        </h2>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <label className={LABEL_CLASS}>Document Title *
              <input
                required
                className={INPUT_CLASS}
                placeholder="e.g., AICTE Extension of Approval (EoA) 2025-26"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
              />
            </label>
          </div>
          <div>
            <label className={LABEL_CLASS}>Category
              <select
                className={INPUT_CLASS}
                value={category}
                onChange={(e) => setCategory(e.target.value as DocumentCategory)}
              >
                {CATEGORIES.map((c) => (
                  <option key={c.value} value={c.value}>
                    {c.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <div>
            <label className={LABEL_CLASS}>Academic Year
              <input
                className={INPUT_CLASS}
                value={academicYear}
                onChange={(e) => setAcademicYear(e.target.value)}
              />
            </label>
          </div>
          <div className="lg:col-span-2">
            <label className={LABEL_CLASS}>PDF File (documents bucket)
              <input
                type="file"
                accept="application/pdf"
                onChange={(e) => setFile(e.target.files?.[0] ?? null)}
                className="block w-full text-sm text-slate-600 file:mr-3 file:border-0 file:bg-jain-ice file:px-3 file:py-2 file:text-xs file:font-semibold file:text-jain-navy hover:file:bg-jain-ice"
              />
            </label>
          </div>
          <div>
            <label className={LABEL_CLASS}>Status (if no file yet)
              <select
                className={INPUT_CLASS}
                value={status}
                onChange={(e) => setStatus(e.target.value as DocumentStatus)}
              >
                <option value="published">Published</option>
                <option value="pending_upload">Pending Official Upload</option>
              </select>
            </label>
          </div>
          <div>
            <label className={LABEL_CLASS}>Notes (optional)
              <input
                className={INPUT_CLASS}
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
              />
            </label>
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 bg-jain-navy px-5 py-2 text-sm font-semibold text-white hover:bg-jain-royal disabled:opacity-60"
          >
            <Upload className="h-4 w-4" />
            <span>{submitting ? 'Uploading…' : 'Save Document'}</span>
          </button>
        </div>
      </form>
      </div>

      <div className="jgi-record-tools">
        <RecordSearch label="Search documents" value={search} onChange={setSearch} />
        <label className="jgi-record-search">
          <span>Category</span>
          <select value={filterCategory} onChange={(event) => setFilterCategory(event.target.value)}>
            <option value="all">All categories</option>
            {CATEGORIES.map(({ value, label }) => <option key={value} value={value}>{label}</option>)}
          </select>
        </label>
      </div>

      <div className="overflow-hidden border border-slate-200 bg-white ">
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Document records table">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-jain-ice text-xs font-semibold uppercase tracking-wider text-jain-navy">
              <tr>
                <th className="px-4 py-3">Title</th>
                <th className="px-4 py-3">Category</th>
                <th className="px-4 py-3">Year</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3">Published</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                    Loading documents…
                  </td>
                </tr>
              ) : readFailed ? (
                <tr><td colSpan={6} className="px-4 py-5 text-center">
                  <button type="button" className="jgi-admin-secondary" onClick={() => void loadDocuments()}>Retry load</button>
                </td></tr>
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                    No matching documents found.
                  </td>
                </tr>
              ) : (
                pagination.rows.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3">
                      <div className="flex items-start gap-2">
                        <FileText className="mt-0.5 h-4 w-4 shrink-0 text-jain-blue" />
                        <div>
                          <p className="font-semibold text-jain-navy">{doc.title}</p>
                          {doc.notes && (
                            <p className="text-xs text-slate-500">{doc.notes}</p>
                          )}
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3 uppercase text-xs font-semibold text-slate-600">
                      {doc.category}
                    </td>
                    <td className="px-4 py-3 text-slate-700">{doc.academic_year}</td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          doc.status === 'published' && doc.file_url
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-amber-100 text-amber-900'
                        }`}
                      >
                        {doc.status === 'published' && doc.file_url
                          ? 'Published'
                          : 'Pending Upload'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-xs text-slate-500">
                      {formatDateShort(doc.published_at)}
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        {doc.file_url && (
                          <a
                            href={doc.file_url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 border border-slate-200 px-2.5 py-1 text-xs font-semibold text-jain-blue hover:bg-jain-ice"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Open</span>
                          </a>
                        )}
                        <label className="inline-flex cursor-pointer items-center gap-1 border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50">
                          <Upload className="h-3.5 w-3.5" />
                          <span>{doc.file_url ? 'Replace' : 'Upload PDF'}</span>
                          <input
                            type="file"
                            accept="application/pdf"
                            className="hidden"
                            onChange={(e) => {
                              const nextFile = e.target.files?.[0];
                              if (nextFile) void handleReplaceFile(doc, nextFile);
                            }}
                          />
                        </label>
                        <button
                          type="button"
                          onClick={(event) => requestDeletion(event, { label: doc.title, consequence: 'The document will be removed from the public register.', remove: () => handleDelete(doc) })}
                          className="border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                          aria-label={`Delete ${doc.title}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
      {!loading && !readFailed && <RecordPagination pagination={pagination} label="Documents" />}
    </div>
  );
}
