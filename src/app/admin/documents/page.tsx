'use client';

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
  'w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-[#00559A] focus:outline-none focus:ring-2 focus:ring-[#00559A]/20';
const LABEL_CLASS =
  'mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700';

export default function AdminDocumentsPage() {
  const [docs, setDocs] = useState<DocumentRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [filterCategory, setFilterCategory] = useState<string>('all');
  const [search, setSearch] = useState('');
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // Upload form state
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<DocumentCategory>('eoa');
  const [academicYear, setAcademicYear] = useState('2025-26');
  const [status, setStatus] = useState<DocumentStatus>('published');
  const [notes, setNotes] = useState('');
  const [file, setFile] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function loadDocuments() {
    setLoading(true);
    if (!isSupabaseConfigured()) {
      setLoading(false);
      return;
    }
    const supabase = createBrowserSupabaseClient();
    const { data, error } = await supabase
      .from('documents')
      .select('*')
      .order('published_at', { ascending: false });

    if (error) {
      setFeedback({ type: 'error', text: error.message });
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
    if (!window.confirm(`Delete document "${doc.title}"?`)) return;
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

  return (
    <div className="space-y-6">
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-[#00559A]">
          AICTE EoA, Affiliation, Audited Accounts & Policies
        </p>
        <h1 className="font-serif text-3xl font-bold text-[#001C54]">
          Compliance Documents Vault
        </h1>
      </div>

      {feedback && (
        <div
          role="status"
          className={`rounded-xl border px-4 py-3 text-sm ${
            feedback.type === 'success'
              ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
              : 'border-red-200 bg-red-50 text-red-800'
          }`}
        >
          {feedback.text}
        </div>
      )}

      {/* Upload Form */}
      <form
        onSubmit={handleCreate}
        className="space-y-4 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs"
      >
        <h2 className="flex items-center gap-2 font-serif text-lg font-bold text-[#001C54]">
          <Plus className="h-5 w-5 text-[#00559A]" />
          <span>Upload New Compliance Document</span>
        </h2>

        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <label className={LABEL_CLASS}>Document Title *</label>
            <input
              required
              className={INPUT_CLASS}
              placeholder="e.g., AICTE Extension of Approval (EoA) 2025-26"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
            />
          </div>
          <div>
            <label className={LABEL_CLASS}>Category</label>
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
          </div>
          <div>
            <label className={LABEL_CLASS}>Academic Year</label>
            <input
              className={INPUT_CLASS}
              value={academicYear}
              onChange={(e) => setAcademicYear(e.target.value)}
            />
          </div>
          <div className="lg:col-span-2">
            <label className={LABEL_CLASS}>PDF File (documents bucket)</label>
            <input
              type="file"
              accept="application/pdf"
              onChange={(e) => setFile(e.target.files?.[0] ?? null)}
              className="block w-full text-sm text-slate-600 file:mr-3 file:rounded-lg file:border-0 file:bg-[#EEF4FB] file:px-3 file:py-2 file:text-xs file:font-semibold file:text-[#001C54] hover:file:bg-blue-100"
            />
          </div>
          <div>
            <label className={LABEL_CLASS}>Status (if no file yet)</label>
            <select
              className={INPUT_CLASS}
              value={status}
              onChange={(e) => setStatus(e.target.value as DocumentStatus)}
            >
              <option value="published">Published</option>
              <option value="pending_upload">Pending Official Upload</option>
            </select>
          </div>
          <div>
            <label className={LABEL_CLASS}>Notes (optional)</label>
            <input
              className={INPUT_CLASS}
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
            />
          </div>
        </div>

        <div className="flex justify-end">
          <button
            type="submit"
            disabled={submitting}
            className="inline-flex items-center gap-2 rounded-lg bg-[#001C54] px-5 py-2 text-sm font-semibold text-white hover:bg-[#094183] disabled:opacity-60"
          >
            <Upload className="h-4 w-4" />
            <span>{submitting ? 'Uploading…' : 'Save Document'}</span>
          </button>
        </div>
      </form>

      {/* Filter & List */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          <button
            type="button"
            onClick={() => setFilterCategory('all')}
            className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
              filterCategory === 'all'
                ? 'bg-[#001C54] text-white'
                : 'bg-white text-slate-700 hover:bg-[#EEF4FB]'
            }`}
          >
            All ({docs.length})
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.value}
              type="button"
              onClick={() => setFilterCategory(cat.value)}
              className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                filterCategory === cat.value
                  ? 'bg-[#001C54] text-white'
                  : 'bg-white text-slate-700 hover:bg-[#EEF4FB]'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
        <input
          type="search"
          placeholder="Search documents…"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm sm:w-64"
        />
      </div>

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-[#EEF4FB] text-xs font-semibold uppercase tracking-wider text-[#001C54]">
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
              ) : filtered.length === 0 ? (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                    No matching documents found.
                  </td>
                </tr>
              ) : (
                filtered.map((doc) => (
                  <tr key={doc.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3">
                      <div className="flex items-start gap-2">
                        <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#00559A]" />
                        <div>
                          <p className="font-semibold text-[#001C54]">{doc.title}</p>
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
                            className="inline-flex items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-[#00559A] hover:bg-[#EEF4FB]"
                          >
                            <ExternalLink className="h-3.5 w-3.5" />
                            <span>Open</span>
                          </a>
                        )}
                        <label className="inline-flex cursor-pointer items-center gap-1 rounded-lg border border-slate-200 px-2.5 py-1 text-xs font-semibold text-slate-700 hover:bg-slate-50">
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
                          onClick={() => void handleDelete(doc)}
                          className="rounded-lg border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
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
    </div>
  );
}
