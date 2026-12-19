'use client';

import { RecordPagination, RecordSearch, useRecordPage } from '@/components/admin/RecordPagination';

import { Suspense, useEffect, useState } from 'react';
import { useSearchParams } from 'next/navigation';
import {
  ChevronDown,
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
  const [readFailed, setReadFailed] = useState({ grievances: false, enquiries: false });
  const [loading, setLoading] = useState(true);
  const [grievanceFilter, setGrievanceFilter] = useState<string>(() => searchParams.get('status') === 'open' ? 'Open' : 'All');
  const [enquiryFilter, setEnquiryFilter] = useState<string>(() => searchParams.get('status') === 'New' ? 'New' : 'All');
  const [grievanceSearch, setGrievanceSearch] = useState('');
  const [enquirySearch, setEnquirySearch] = useState('');
  const [notesDraft, setNotesDraft] = useState<Record<string, string>>({});
  const [statusDraft, setStatusDraft] = useState<Record<string, GrievanceStatus>>({});
  const [savingId, setSavingId] = useState<string | null>(null);
  const [openingAttachmentId, setOpeningAttachmentId] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  async function loadInbox() {
    setLoading(true);
    setFeedback(null);
    if (!isSupabaseConfigured()) {
      setReadFailed({ grievances: true, enquiries: true });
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

      setReadFailed({ grievances: Boolean(grvRes.error), enquiries: Boolean(enqRes.error) });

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
    } catch {
      setReadFailed({ grievances: true, enquiries: true });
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

  const grievanceQuery = grievanceSearch.trim().toLowerCase();
  const enquiryQuery = enquirySearch.trim().toLowerCase();
  const filteredGrievances = grievances.filter((g) =>
    (grievanceFilter === 'All' || grievanceFilter === g.status || (grievanceFilter === 'Open' && g.status !== 'Resolved')) &&
    [g.ticket_id, g.subject, g.category].some((field) => field.toLowerCase().includes(grievanceQuery)),
  );
  const filteredEnquiries = enquiries.filter((item) =>
    (enquiryFilter === 'All' || enquiryFilter === item.status) &&
    [item.name, item.email, item.phone].some((field) => field?.toLowerCase().includes(enquiryQuery)),
  );
  const grievancePage = useRecordPage(filteredGrievances, `${grievanceFilter} ${grievanceQuery}`);
  const enquiryPage = useRecordPage(filteredEnquiries, `${enquiryFilter} ${enquiryQuery}`);

  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold text-jain-navy">Grievance & enquiry inbox</h1>
        </div>
        {activeTab === 'enquiries' && (
          <button
            type="button"
            onClick={() => exportEnquiriesToCsv(filteredEnquiries)}
            disabled={loading || readFailed.enquiries || filteredEnquiries.length === 0}
            className="inline-flex items-center gap-2 bg-jain-navy px-4 py-2 text-sm font-semibold text-white hover:bg-jain-royal disabled:opacity-50"
          >
            <Download className="h-4 w-4" />
            <span>Export CSV ({filteredEnquiries.length})</span>
          </button>
        )}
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

      {/* Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-3" role="group" aria-label="Inbox queues">
        <button
          type="button"
          aria-pressed={activeTab === 'grievances'}
          onClick={() => setActiveTab('grievances')}
          className={`px-4 py-2 text-xs font-semibold ${
            activeTab === 'grievances'
              ? 'bg-jain-navy text-white'
              : 'bg-white text-slate-700 hover:bg-jain-ice'
          }`}
        >
          Grievances
        </button>
        <button
          type="button"
          aria-pressed={activeTab === 'enquiries'}
          onClick={() => setActiveTab('enquiries')}
          className={`px-4 py-2 text-xs font-semibold ${
            activeTab === 'enquiries'
              ? 'bg-jain-navy text-white'
              : 'bg-white text-slate-700 hover:bg-jain-ice'
          }`}
        >
          Admissions enquiries
        </button>
      </div>

      {activeTab === 'grievances' ? (
        <div className="space-y-4">
          <div className="jgi-record-tools">
            <RecordSearch label="Search grievances" value={grievanceSearch} onChange={setGrievanceSearch} />
            <label className="jgi-record-search">
              <span>Status</span>
              <select value={grievanceFilter} onChange={(event) => setGrievanceFilter(event.target.value)}>
                {['All', 'Open', ...GRIEVANCE_STATUSES].map((status) => <option key={status}>{status}</option>)}
              </select>
            </label>
          </div>

          {loading ? (
            <p className="text-sm text-slate-500">Loading grievances…</p>
          ) : readFailed.grievances ? (
            <div className="jgi-admin-empty" role="status">
              <p>Could not load grievances.</p>
              <button type="button" className="jgi-admin-secondary" onClick={() => void loadInbox()}>Retry load</button>
            </div>
          ) : filteredGrievances.length === 0 ? (
            <div className="border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              No grievance submissions match this filter.
            </div>
          ) : (
            <div className="space-y-4">
              {grievancePage.rows.map((g) => (
                <details key={g.id} className="jgi-ticket">
                  <summary>
                    <span><strong>{g.subject}</strong><small>{g.ticket_id} · {formatDateShort(g.created_at)}</small></span>
                    <span className="jgi-ticket-status">{g.status}</span>
                    <ChevronDown size={18} aria-hidden="true" />
                  </summary>
                  <div className="jgi-ticket-detail">
                  <div className="flex flex-wrap items-start justify-between gap-3 border-b border-slate-100 pb-3">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-sm font-bold text-jain-navy">
                          {g.ticket_id}
                        </span>
                        <span className="rounded-full bg-jain-ice px-2.5 py-0.5 text-xs font-semibold text-jain-blue">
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
                        className="inline-flex items-center gap-1.5 border border-jain-blue bg-jain-ice px-3 py-1.5 text-xs font-semibold text-jain-navy hover:bg-blue-100 disabled:opacity-60"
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

                  <div className="mt-4 grid gap-3 bg-slate-50 p-4 md:grid-cols-12">
                    <div className="md:col-span-3">
                      <label htmlFor={`grievance-status-${g.id}`} className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                        Redressal Status
                      </label>
                      <select
                        id={`grievance-status-${g.id}`}
                        className="w-full border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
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
                      <label htmlFor={`grievance-resolution-${g.id}`} className="mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-600">
                        Resolution Note (visible on public ticket tracker)
                      </label>
                      <input
                        id={`grievance-resolution-${g.id}`}
                        className="w-full border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900"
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
                        className="inline-flex w-full items-center justify-center gap-1.5 bg-jain-navy px-3 py-2 text-xs font-semibold text-white hover:bg-jain-royal disabled:opacity-60"
                      >
                        <Save className="h-3.5 w-3.5" />
                        <span>{savingId === g.id ? 'Saving…' : 'Save'}</span>
                      </button>
                    </div>
                  </div>
                  </div>
                </details>
              ))}
            </div>
          )}
          {!loading && !readFailed.grievances && <RecordPagination pagination={grievancePage} label="Grievances" />}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="jgi-record-tools">
            <RecordSearch label="Search enquiries" value={enquirySearch} onChange={setEnquirySearch} />
            <label className="jgi-record-search">
              <span>Status</span>
              <select value={enquiryFilter} onChange={(event) => setEnquiryFilter(event.target.value)}>
                {['All', ...ENQUIRY_STATUSES].map((status) => <option key={status}>{status}</option>)}
              </select>
            </label>
          </div>

          <div className="overflow-hidden border border-slate-200 bg-white ">
            <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Enquiry records table">
              <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
                <thead className="bg-jain-ice text-xs font-semibold uppercase tracking-wider text-jain-navy">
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
                  ) : readFailed.enquiries ? (
                    <tr><td colSpan={6} className="px-4 py-5 text-center">
                      <p role="status">Could not load enquiries.</p>
                      <button type="button" className="jgi-admin-secondary" onClick={() => void loadInbox()}>Retry load</button>
                    </td></tr>
                  ) : filteredEnquiries.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="px-4 py-8 text-center text-slate-500">
                        No admissions enquiries match this filter.
                      </td>
                    </tr>
                  ) : (
                    enquiryPage.rows.map((enq) => (
                      <tr key={enq.id} className="hover:bg-slate-50/70">
                        <td className="px-4 py-3 font-semibold text-jain-navy">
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
                          <label htmlFor={`enquiry-status-${enq.id}`} className="sr-only">Status for {enq.name}</label>
                          <select
                            id={`enquiry-status-${enq.id}`}
                            value={enq.status}
                            onChange={(e) =>
                              void handleUpdateEnquiryStatus(
                                enq.id,
                                e.target.value as EnquiryStatus,
                              )
                            }
                            className="border border-slate-300 bg-white px-2.5 py-1 text-xs font-semibold text-slate-800"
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
          {!loading && !readFailed.enquiries && <RecordPagination pagination={enquiryPage} label="Enquiries" />}
        </div>
      )}
    </div>
  );
}

export default function AdminInboxPage() {
  return (
    <Suspense
      fallback={
        <div className="border border-slate-200 bg-white p-8 text-sm text-slate-500">
          Loading Grievance & Enquiry Inbox…
        </div>
      }
    >
      <InboxContent />
    </Suspense>
  );
}
