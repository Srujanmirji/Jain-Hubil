'use client';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  Download,
  ExternalLink,
  Paperclip,
  Save,
  ShieldAlert,
} from 'lucide-react';
import {
  createBrowserSupabaseClient,
  isSupabaseConfigured,
} from '@/lib/supabase/client';
import type {
  EnquiryRecord,
  EnquiryStatus,
  GrievanceRecord,
  GrievanceStatus,
} from '@/types/database';
import {
  exportEnquiriesToCsv,
  formatDateShort,
  triggerRevalidate,
} from '@/components/admin/admin-utils';

const GRIEVANCE_STATUSES: GrievanceStatus[] = [
  'Submitted',
  'Under Review',
  'Resolved',
];

const ENQUIRY_STATUSES: EnquiryStatus[] = [
  'New',
  'Contacted',
  'Converted',
  'Closed',
];

function InboxContent() {
  const searchParams = useSearchParams();
  const initialTab =
    searchParams.get('tab') === 'enquiries' ? 'enquiries' : 'grievances';

  const [activeTab, setActiveTab] = useState<'grievances' | 'enquiries'>(initialTab);
  const [grievances, setGrievances] = useState<GrievanceRecord[]>([]);
  const [enquiries, setEnquiries] = useState<EnquiryRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [grievanceFilter, setGrievanceFilter] = useState<string>('All');
  const [enquiryFilter, setEnquiryFilter] = useState<string>('All');
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});
  const [statusDraft, setStatusDraft] = useState<Record<string, GrievanceStatus>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [openingAttachmentId, setOpeningAttachmentId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  async function loadInbox() {
    setLoading(true);
    if (!isSupabaseConfigured()) {
      setLoading(false);
      return;
    }
    try {
      const supabase = createBrowserSupabaseClient();
      const [grvRes, enqRes] = await Promise.all([
        supabase
          .from('grievances')
          .select('*')
          .order('created_at', { ascending: false }),
        supabase
          .from('enquiries')
          .select('*')
          .order('created_at', { ascending: false }),
      ]);

      const readErrors: string[] = [];
      if (grvRes.error) {
        readErrors.push(`Grievances: ${grvRes.error.message}`);
      }
      if (enqRes.error) {
        readErrors.push(`Enquiries: ${enqRes.error.message}`);
      }
      if (readErrors.length > 0) {
        setFeedback({
          type: 'error',
          text: `Failed to load inbox data (${readErrors.join('; ')}).`,
        });
      }

      const grvList = (grvRes.data as GrievanceRecord[]) ?? [];
      setGrievances(grvList);
      setEnquiries((enqRes.data as EnquiryRecord[]) ?? []);

      const nextNotes: Record<string, string> = {};
      const nextStatus: Record<string, GrievanceStatus> = {};
      for (const g of grvList) {
        nextNotes[g.id] = g.resolution_note ?? '';
        nextStatus[g.id] = g.status;
      }
      setNotesDraft(nextNotes);
      setStatusDraft(nextStatus);
    } catch (err) {
      setFeedback({
        type: 'error',
        text:
          err instanceof Error
            ? `Failed to load inbox data (${err.message}).`
            : 'Failed to load inbox data from Supabase.',
      });
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    void loadInbox();
  }, []);

  async function handleSaveGrievance(g: GrievanceRecord) {
    setSavingId(g.id);
    setFeedback(null);
    try {
      const supabase = createBrowserSupabaseClient();
      const nextStatus = statusDraft[g.id] ?? g.status;
      const nextNote = (notesDraft[g.id] ?? '').trim() || null;

      const { error } = await supabase
        .from('grievances')
        .update({
          status: nextStatus,
          resolution_note: nextNote,
        })
        .eq('id', g.id);

      if (error) throw new Error(error.message);
      await triggerRevalidate(['/grievance']);
      setFeedback({
        type: 'success',
        text: `Updated ticket ${g.ticket_id} to "${nextStatus}". Public status tracker is now updated.`,
      });
      await loadInbox();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Could not update grievance.',
      });
    } finally {
      setSavingId(null);
    }
  }

  async function handleViewAttachment(g: GrievanceRecord) {
    if (!g.attachment_path) return;
    setOpeningAttachmentId(g.id);
    setFeedback(null);
    try {
      const res = await fetch(
        `/api/admin/grievance-attachment?path=${encodeURIComponent(g.attachment_path)}`,
      );
      const data = (await res.json()) as { signedUrl?: string; error?: string };
      if (!res.ok || !data.signedUrl) {
        throw new Error(data.error || 'Could not generate attachment link.');
      }
      window.open(data.signedUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to open attachment.',
      });
    } finally {
      setOpeningAttachmentId(null);
    }
  }

  async function handleUpdateEnquiryStatus(id: string, status: EnquiryStatus) {
    setFeedback(null);
    const supabase = createBrowserSupabaseClient();
    const { error } = await supabase
      .from('enquiries')
      .update({ status })
      .eq('id', id);
    if (error) {
      setFeedback({ type: 'error', text: error.message });
      return;
    }
    setEnquiries((prev) =>
      prev.map((row) => (row.id === id ? { ...row, status } : row)),
    );
  }

  const filteredGrievances =
    grievanceFilter === 'All'
      ? grievances
      : grievances.filter((g) => g.status === grievanceFilter);

  const filteredEnquiries =
    enquiryFilter === 'All'
      ? enquiries
      : enquiries.filter((e) => e.status === enquiryFilter);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-xs font-semibold uppercase tracking-wider text-[#00559A]">
            SGRC Redressal & BBA Admissions Leads
          </p>
          <h1 className="font-serif text-3xl font-bold text-[#001C54]">
            Grievance & Enquiry Inbox
          </h1>
        </div>
        {activeTab === 'enquiries' && (
          <button
            type="button"
            onClick={() => exportEnquiriesToCsv(filteredEnquiries)}
            disabled={filteredEnquiries.length === 0}
            className="inline-flex items-center gap-2 rounded-lg bg-[#001C54] px-4 py-2 text-sm font-semibold text-white hover:bg-[#094183] disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            <span>Export CSV ({filteredEnquiries.length})</span>
          </button>
        )}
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

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3" role="tablist">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'grievances'}
          onClick={() => setActiveTab('grievances')}
          className={`rounded-lg px-4 py-2 text-xs font-semibold ${
            activeTab === 'grievances'
              ? 'bg-[#001C54] text-white'
              : 'bg-white text-slate-700 hover:bg-[#EEF4FB]'
          }`}
        >
          Grievances ({grievances.length})
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === 'enquiries'}
          onClick={() => setActiveTab('enquiries')}
          className={`rounded-lg px-4 py-2 text-xs font-semibold ${
            activeTab === 'enquiries'
              ? 'bg-[#001C54] text-white'
              : 'bg-white text-slate-700 hover:bg-[#EEF4FB]'
          }`}
        >
          Admissions Enquiries ({enquiries.length})
        </button>
      </div>

      {activeTab === 'grievances' ? (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(['All', ...GRIEVANCE_STATUSES] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setGrievanceFilter(st)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  grievanceFilter === st
                    ? 'bg-[#00559A] text-white'
                    : 'bg-white text-slate-700 hover:bg-[#EEF4FB]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          {loading ? (
            <p className="text-sm text-slate-500">Loading grievances…</p>
          ) : filteredGrievances.length === 0 ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              No grievance submissions match this filter.
            </div>
          ) : (
            <div className="space-y-4">
              {filteredGrievances.map((g) => (
                <article
                  key={g.id}
                  className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
                >
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-bold text-[#001C54]">
                          {g.ticket_id}
                        </span>
                        <span className="rounded-full bg-[#EEF4FB] px-2.5 py-0.5 text-xs font-semibold text-[#00559A]">
                          {g.category}
                        </span>
                        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
                          {g.submitter_type}
                        </span>
                        {g.is_anonymous && (
                          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2.5 py-0.5 text-xs font-semibold text-amber-900">
                            <ShieldAlert className="h-3 w-3" />
                            Anonymous
                          </span>
                        )}
                      </div>
                      <h2 className="mt-1.5 text-base font-bold text-slate-900">
                        {g.subject}
                      </h2>
                      <p className="mt-0.5 text-xs text-slate-500">
                        Submitted {formatDateShort(g.created_at)}
                        {!g.is_anonymous && g.name ? ` · ${g.name}` : ''}
                        {!g.is_anonymous && g.email ? ` · ${g.email}` : ''}
                        {!g.is_anonymous && g.phone ? ` · ${g.phone}` : ''}
                        {!g.is_anonymous && g.roll_no ? ` · Roll: ${g.roll_no}` : ''}
                      </p>
                    </div>

                    {g.attachment_path && (
                      <button
                        type="button"
                        onClick={() => void handleViewAttachment(g)}
                        disabled={openingAttachmentId === g.id}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-[#00559A] bg-[#EEF4FB] px-3 py-1.5 text-xs font-semibold text-[#001C54] hover:bg-blue-100 disabled:opacity-60"
                      >
                        <Paperclip className="h-3.5 w-3.5" />
                        <span>
                          {openingAttachmentId === g.id
                            ? 'Generating Link…'
                            : `View Attachment (${g.attachment_name || 'File'})`}
                        </span>
                        <ExternalLink className="h-3 w-3" />
                      </button>
                    )}
                  </div>

                  <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
                    {g.description}
                  </p>

                  <div className="mt-4 grid gap-3 rounded-xl bg-slate-50 p-4 md:grid-cols-12">
                    <div className="md:col-span-3">
                      <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                        Redressal Status
                      </label>
                      <select
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                        value={statusDraft[g.id] ?? g.status}
                        onChange={(e) =>
                          setStatusDraft({
                            ...statusDraft,
                            [g.id]: e.target.value as GrievanceStatus,
                          })
                        }
                      >
                        {GRIEVANCE_STATUSES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="md:col-span-7">
                      <label className="mb-1 block text-[11px] font-semibold uppercase tracking-wide text-slate-600">
                        Resolution Note (visible on public ticket tracker)
                      </label>
                      <input
                        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
                        placeholder="Enter official SGRC update (no private PII)…"
                        value={notesDraft[g.id] ?? ''}
                        onChange={(e) =>
                          setNotesDraft({ ...notesDraft, [g.id]: e.target.value })
                        }
                      />
                    </div>

                    <div className="flex items-end md:col-span-2">
                      <button
                        type="button"
                        onClick={() => void handleSaveGrievance(g)}
                        disabled={savingId === g.id}
                        className="inline-flex w-full items-center justify-center gap-1.5 rounded-lg bg-[#001C54] px-3 py-2 text-xs font-semibold text-white hover:bg-[#094183] disabled:opacity-60"
                      >
                        <Save className="h-3.5 w-3.5" />
                        <span>{savingId === g.id ? 'Saving…' : 'Save'}</span>
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {(['All', ...ENQUIRY_STATUSES] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setEnquiryFilter(st)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${
                  enquiryFilter === st
                    ? 'bg-[#00559A] text-white'
                    : 'bg-white text-slate-700 hover:bg-[#EEF4FB]'
                }`}
              >
                {st}
              </button>
            ))}
          </div>

          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xs">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-[#EEF4FB] text-xs font-semibold uppercase tracking-wider text-[#001C54]">
                  <tr>
                    <th className="px-4 py-3">Applicant</th>
                    <th className="px-4 py-3">Contact</th>
                    <th className="px-4 py-3">Qualification & City</th>
                    <th className="px-4 py-3">Message</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {loading ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                        Loading enquiries…
                      </td>
                    </tr>
                  ) : filteredEnquiries.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                        No admissions enquiries match this filter.
                      </td>
                    </tr>
                  ) : (
                    filteredEnquiries.map((enq) => (
                      <tr key={enq.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3 font-semibold text-[#001C54]">
                          {enq.name}
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-700">
                          <p>{enq.phone}</p>
                          <p className="text-slate-500">{enq.email}</p>
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-700">
                          <p>{enq.qualification || '—'}</p>
                          <p className="text-slate-500">{enq.city || '—'}</p>
                        </td>
                        <td className="max-w-xs px-4 py-3 text-xs text-slate-600">
                          {enq.message || '—'}
                        </td>
                        <td className="px-4 py-3 text-xs text-slate-500">
                          {formatDateShort(enq.created_at)}
                        </td>
                        <td className="px-4 py-3">
                          <select
                            aria-label={`Status for ${enq.name}`}
                            value={enq.status}
                            onChange={(e) =>
                              void handleUpdateEnquiryStatus(
                                enq.id,
                                e.target.value as EnquiryStatus,
                              )
                            }
                            className="rounded-lg border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800"
                          >
                            {ENQUIRY_STATUSES.map((st) => (
                              <option key={st} value={st}>
                                {st}
                              </option>
                            ))}
                          </select>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default function AdminInboxPage() {
  return (
    <Suspense
      fallback={
        <div className="rounded-2xl border border-slate-200 bg-white p-8 text-sm text-slate-500">
          Loading Grievance & Enquiry Inbox…
        </div>
      }
    >
      <InboxContent />
    </Suspense>
  );
}
