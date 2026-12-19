'use client';

import { useRecordDeletion } from '@/components/admin/useRecordDeletion';

import { RecordPagination, RecordSearch, useRecordPage } from '@/components/admin/RecordPagination';

import { useEffect, useRef, useState } from 'react';
import {
  FileText,
  Plus,
  Save,
  Trash2,
  Upload,
  Users,
} from 'lucide-react';
import {
  createBrowserSupabaseClient,
  isSupabaseConfigured,
} from '@/lib/supabase/client';
import type {
  CommitteeMember,
  CommitteeRecord,
  DocumentRecord,
} from '@/types/database';
import {
  slugify,
  triggerRevalidate,
  uploadToStorage,
} from '@/components/admin/admin-utils';

const INPUT_CLASS =
  'w-full border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-jain-blue focus:outline-none focus:ring-2 focus:ring-jain-blue/20';
const LABEL_CLASS =
  'mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700';

export default function AdminCommitteesPage() {
  const { confirmation, requestDeletion } = useRecordDeletion();
  const [committees, setCommittees] = useState<CommitteeRecord[]>([]);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [form, setForm] = useState<CommitteeRecord | null>(null);
  const [members, setMembers] = useState<CommitteeMember[]>([]);
  const [docs, setDocs] = useState<DocumentRecord[]>([]);
  const [search, setSearch] = useState('');
  const [newName, setNewName] = useState('');
  const [createOpen, setCreateOpen] = useState(false);
  const [creating, setCreating] = useState(false);
  const childRequest = useRef(0);
  const [readFailed, setReadFailed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  // New member draft
  const [newMember, setNewMember] = useState({
    name: '',
    role: 'Member',
    designation: '',
    phone: '',
    email: '',
  });

  // New linked PDF draft
  const [newPdfTitle, setNewPdfTitle] = useState('');
  const [newPdfYear, setNewPdfYear] = useState('');
  const [uploadingPdf, setUploadingPdf] = useState(false);

  async function loadCommittees(selectId?: string) {
    setLoading(true);
    setReadFailed(false);
    if (!isSupabaseConfigured()) {
      setReadFailed(true);
      setFeedback({ type: 'error', text: 'The committees workspace is temporarily unavailable.' });
      setLoading(false);
      return;
    }
    const supabase = createBrowserSupabaseClient();
    const { data, error } = await supabase
      .from('committees')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error) {
      setReadFailed(true);
      setFeedback({ type: 'error', text: 'Could not load committees. Try again.' });
      setLoading(false);
      return;
    }

    const list = (data as CommitteeRecord[]) ?? [];
    setCommittees(list);
    const targetId = selectId ?? list.find((item) => item.id === selectedId)?.id ?? list[0]?.id ?? null;
    setSelectedId(targetId);
    const found = list.find((c) => c.id === targetId) ?? null;
    setForm(found);
    setLoading(false);

    if (targetId) {
      await loadCommitteeChildren(targetId);
    } else {
      childRequest.current++;
      setMembers([]);
      setDocs([]);
    }
  }

  async function loadCommitteeChildren(committeeId: string) {
    if (!isSupabaseConfigured()) return;
    const supabase = createBrowserSupabaseClient();
    const request = ++childRequest.current;
    setMembers([]);
    setDocs([]);
    const [membersRes, docsRes] = await Promise.all([
      supabase
        .from('committee_members')
        .select('*')
        .eq('committee_id', committeeId)
        .order('sort_order', { ascending: true }),
      supabase
        .from('documents')
        .select('*')
        .eq('committee_id', committeeId)
        .order('published_at', { ascending: false }),
    ]);

    if (request !== childRequest.current) return;
    if (membersRes.error || docsRes.error) setFeedback({ type: 'error', text: 'Could not load all linked committee records.' });
    setMembers((membersRes.data as CommitteeMember[]) ?? []);
    setDocs((docsRes.data as DocumentRecord[]) ?? []);
  }

  useEffect(() => {
    void loadCommittees();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  async function selectCommittee(c: CommitteeRecord) {
    setSelectedId(c.id);
    setForm({ ...c });
    setFeedback(null);
    await loadCommitteeChildren(c.id);
  }

  async function handleCreateCommittee(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const name = newName.trim();
    if (!name || creating) return;
    setCreating(true);
    setFeedback(null);
    try {
      const { data, error } = await createBrowserSupabaseClient()
        .from('committees')
        .insert({
          name, slug: slugify(name), description: '',
          sort_order: (committees.length + 1) * 10, is_active: false,
        })
        .select('*')
        .single();
      if (error) throw error;
      setNewName('');
      setCreateOpen(false);
      setSearch('');
      setFeedback({ type: 'success', text: `Created draft committee “${name}”.` });
      await loadCommittees((data as CommitteeRecord).id);
    } catch {
      setFeedback({ type: 'error', text: 'Could not create the committee. Check that the name is unique and try again.' });
    } finally {
      setCreating(false);
    }
  }

  async function handleSaveCommittee(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!form) return;
    setSaving(true);
    setFeedback(null);
    try {
      const supabase = createBrowserSupabaseClient();
      const { error } = await supabase
        .from('committees')
        .update({
          name: form.name.trim(),
          short_name: form.short_name?.trim() || null,
          slug: form.slug.trim() || slugify(form.name),
          description: form.description.trim(),
          helpline: form.helpline?.trim() || null,
          ombudsman_info: form.ombudsman_info?.trim() || null,
          nodal_officer: form.nodal_officer?.trim() || null,
          nodal_email: form.nodal_email?.trim() || null,
          nodal_phone: form.nodal_phone?.trim() || null,
          external_url: form.external_url?.trim() || null,
          sort_order: Number(form.sort_order) || 0,
          is_active: form.is_active,
        })
        .eq('id', form.id);

      if (error) throw new Error(error.message);
      await triggerRevalidate(['/committees', '/mandatory-disclosure', '/grievance']);
      setFeedback({ type: 'success', text: 'Committee details saved and published.' });
      await loadCommittees(form.id);
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to save committee.',
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleAddMember(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!selectedId || !newMember.name.trim()) return;
    const supabase = createBrowserSupabaseClient();
    const { error } = await supabase.from('committee_members').insert({
      committee_id: selectedId,
      name: newMember.name.trim(),
      role: newMember.role.trim() || 'Member',
      designation: newMember.designation.trim() || 'Faculty',
      phone: newMember.phone.trim() || null,
      email: newMember.email.trim() || null,
      sort_order: (members.length + 1) * 10,
    });

    if (error) {
      setFeedback({ type: 'error', text: error.message });
      return;
    }

    setNewMember({ name: '', role: 'Member', designation: '', phone: '', email: '' });
    await triggerRevalidate(['/committees', '/mandatory-disclosure', '/grievance']);
    await loadCommitteeChildren(selectedId);
    setFeedback({ type: 'success', text: 'Committee member added.' });
  }

  async function handleDeleteMember(memberId: string) {
    if (!selectedId) return;
    const supabase = createBrowserSupabaseClient();
    const { error } = await supabase
      .from('committee_members')
      .delete()
      .eq('id', memberId);

    if (error) {
      setFeedback({ type: 'error', text: error.message });
      return;
    }

    await triggerRevalidate(['/committees', '/mandatory-disclosure', '/grievance']);
    await loadCommitteeChildren(selectedId);
  }

  async function handleUploadLinkedPdf(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !selectedId || !form) return;
    setUploadingPdf(true);
    setFeedback(null);
    try {
      const { url } = await uploadToStorage(
        'documents',
        `committees/${form.slug}`,
        file,
      );
      const supabase = createBrowserSupabaseClient();
      const { error } = await supabase.from('documents').insert({
        title: newPdfTitle.trim() || file.name.replace(/\.pdf$/i, ''),
        category: 'committee',
        committee_id: selectedId,
        academic_year: newPdfYear.trim() || '2025-26',
        file_url: url,
        status: 'published',
        is_active: true,
      });

      if (error) throw new Error(error.message);
      setNewPdfTitle('');
      await triggerRevalidate(['/committees', '/mandatory-disclosure', '/grievance']);
      await loadCommitteeChildren(selectedId);
      setFeedback({ type: 'success', text: 'Committee order PDF uploaded and linked.' });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'PDF upload failed.',
      });
    } finally {
      setUploadingPdf(false);
    }
  }

  async function handleDeleteLinkedDoc(docId: string) {
    if (!selectedId) return;
    const supabase = createBrowserSupabaseClient();
    const { error } = await supabase.from('documents').delete().eq('id', docId);
    if (error) {
      setFeedback({ type: 'error', text: error.message });
      return;
    }
    await triggerRevalidate(['/committees', '/mandatory-disclosure', '/grievance']);
    await loadCommitteeChildren(selectedId);
  }

  const query = search.trim().toLowerCase();
  const pagination = useRecordPage(committees.filter((item) => item.name.toLowerCase().includes(query)), query, 8);

  return (
    <div className="space-y-6">
      {confirmation}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold text-jain-navy">Statutory committees</h1>
        </div>
        <button
          type="button"
          onClick={() => setCreateOpen(!createOpen)}
          aria-expanded={createOpen}
          aria-controls="committee-create"
          className="inline-flex items-center gap-2 bg-jain-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-jain-royal"
        >
          <Plus className="h-4 w-4" />
          <span>New Committee</span>
        </button>
      </div>

      <form id="committee-create" hidden={!createOpen} onSubmit={handleCreateCommittee} className="jgi-record-tools">
        <label className="jgi-record-search">
          <span>Committee name</span>
          <input value={newName} required onChange={(event) => setNewName(event.target.value)} />
        </label>
        <button type="submit" className="jgi-admin-secondary" disabled={creating}>{creating ? 'Creating…' : 'Create draft'}</button>
      </form>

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

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Committee Selector */}
        <div className="space-y-2 lg:col-span-4">
          <RecordSearch label="Search committees" value={search} onChange={setSearch} />
          {loading ? (
            <p className="text-sm text-slate-500">Loading committees…</p>
          ) : readFailed ? (
            <button type="button" className="jgi-admin-secondary" onClick={() => void loadCommittees()}>Retry load</button>
          ) : pagination.total === 0 ? (
            <p className="border border-slate-200 bg-white p-4 text-sm text-slate-500">
              {query ? 'No matching committees.' : 'No committees yet.'}
            </p>
          ) : (
            pagination.rows.map((c) => (
              <button
                key={c.id}
                type="button"
                onClick={() => void selectCommittee(c)}
                aria-pressed={c.id === selectedId}
                className={`w-full border p-4 text-left transition ${
                  c.id === selectedId
                    ? 'border-jain-navy bg-jain-navy text-white '
                    : 'border-slate-200 bg-white text-slate-800 hover:border-jain-blue'
                }`}
              >
                <p className="text-sm font-bold">{c.name}</p>
                <p
                  className={`mt-0.5 text-xs ${
                    c.id === selectedId ? 'text-blue-200' : 'text-slate-500'
                  }`}
                >
                  /{c.slug}
                </p>
              </button>
            ))
          )}
          {!loading && !readFailed && <RecordPagination pagination={pagination} label="Committees" />}
        </div>

        {/* Selected Committee Details, Members & Linked PDFs */}
        <div className="space-y-6 lg:col-span-8">
          {form ? (
            <>
              <form
                onSubmit={handleSaveCommittee}
                className="space-y-4 border border-slate-200 bg-white p-6 "
              >
                <div className="flex items-center justify-between border-b border-slate-100 pb-3">
                  <h2 className="font-serif text-xl font-bold text-jain-navy">
                    Committee Details
                  </h2>
                  <button
                    type="submit"
                    disabled={saving}
                    className="inline-flex items-center gap-1.5 bg-jain-navy px-4 py-2 text-xs font-semibold text-white hover:bg-jain-royal disabled:opacity-60"
                  >
                    <Save className="h-3.5 w-3.5" />
                    <span>{saving ? 'Saving…' : 'Save Details'}</span>
                  </button>
                </div>

                <div className="grid gap-4 md:grid-cols-2">
                  <div>
                    <label className={LABEL_CLASS}>Committee Name
                      <input
                        className={INPUT_CLASS}
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                      />
                    </label>
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Short Name
                      <input
                        className={INPUT_CLASS}
                        value={form.short_name ?? ''}
                        onChange={(e) => setForm({ ...form, short_name: e.target.value })}
                      />
                    </label>
                  </div>
                  <div className="md:col-span-2">
                    <label className={LABEL_CLASS}>Description / Mandate
                      <textarea
                        rows={3}
                        className={INPUT_CLASS}
                        value={form.description}
                        onChange={(e) => setForm({ ...form, description: e.target.value })}
                      />
                    </label>
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Helpline
                      <input
                        className={INPUT_CLASS}
                        value={form.helpline ?? ''}
                        onChange={(e) => setForm({ ...form, helpline: e.target.value })}
                      />
                    </label>
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Nodal Officer
                      <input
                        className={INPUT_CLASS}
                        value={form.nodal_officer ?? ''}
                        onChange={(e) => setForm({ ...form, nodal_officer: e.target.value })}
                      />
                    </label>
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Nodal Email
                      <input
                        className={INPUT_CLASS}
                        value={form.nodal_email ?? ''}
                        onChange={(e) => setForm({ ...form, nodal_email: e.target.value })}
                      />
                    </label>
                  </div>
                  <div>
                    <label className={LABEL_CLASS}>Nodal Phone
                      <input
                        className={INPUT_CLASS}
                        value={form.nodal_phone ?? ''}
                        onChange={(e) => setForm({ ...form, nodal_phone: e.target.value })}
                      />
                    </label>
                  </div>
                  <div className="md:col-span-2">
                    <label className={LABEL_CLASS}>Ombudsman / Escalation Info
                      <textarea
                        rows={2}
                        className={INPUT_CLASS}
                        value={form.ombudsman_info ?? ''}
                        onChange={(e) => setForm({ ...form, ombudsman_info: e.target.value })}
                      />
                    </label>
                  </div>
                </div>
              </form>

              {/* Committee Members */}
              <div className="space-y-4 border border-slate-200 bg-white p-6 ">
                <div className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-jain-blue" />
                  <h2 className="font-serif text-xl font-bold text-jain-navy">
                    Committee Members ({members.length})
                  </h2>
                </div>

                {members.length > 0 && (
                  <div className="divide-y divide-slate-100 border border-slate-200">
                    {members.map((m) => (
                      <div
                        key={m.id}
                        className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 text-sm"
                      >
                        <div>
                          <p className="font-semibold text-jain-navy">
                            {m.name}{' '}
                            <span className="ml-1 rounded bg-jain-ice px-2 py-0.5 text-xs font-medium text-jain-blue">
                              {m.role}
                            </span>
                          </p>
                          <p className="text-xs text-slate-500">
                            {m.designation}
                            {m.phone ? ` · ${m.phone}` : ''}
                            {m.email ? ` · ${m.email}` : ''}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={(event) => requestDeletion(event, { label: m.name, consequence: 'The member will be removed from this committee roster.', remove: () => handleDeleteMember(m.id) })}
                          className="border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                          aria-label={`Remove ${m.name}`}
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    ))}
                  </div>
                )}

                <form onSubmit={handleAddMember} className="grid gap-2 md:grid-cols-5">
                  <input
                    required
                    className={INPUT_CLASS}
                    placeholder="Member Name *"
                    value={newMember.name}
                    onChange={(e) => setNewMember({ ...newMember, name: e.target.value })}
                  />
                  <input
                    className={INPUT_CLASS}
                    placeholder="Role (Chair/Member)"
                    value={newMember.role}
                    onChange={(e) => setNewMember({ ...newMember, role: e.target.value })}
                  />
                  <input
                    className={INPUT_CLASS}
                    placeholder="Designation"
                    value={newMember.designation}
                    onChange={(e) =>
                      setNewMember({ ...newMember, designation: e.target.value })
                    }
                  />
                  <input
                    className={INPUT_CLASS}
                    placeholder="Phone"
                    value={newMember.phone}
                    onChange={(e) => setNewMember({ ...newMember, phone: e.target.value })}
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-1.5 bg-jain-blue px-3 py-2 text-xs font-semibold text-white hover:bg-jain-royal"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Add Member</span>
                  </button>
                </form>
              </div>

              {/* Linked Committee PDFs */}
              <div className="space-y-4 border border-slate-200 bg-white p-6 ">
                <div className="flex items-center gap-2">
                  <FileText className="h-5 w-5 text-jain-blue" />
                  <h2 className="font-serif text-xl font-bold text-jain-navy">
                    Linked Committee Orders & Minutes PDFs ({docs.length})
                  </h2>
                </div>

                {docs.length > 0 && (
                  <div className="divide-y divide-slate-100 border border-slate-200">
                    {docs.map((doc) => (
                      <div
                        key={doc.id}
                        className="flex items-center justify-between gap-3 px-4 py-3 text-sm"
                      >
                        <div>
                          <p className="font-semibold text-jain-navy">{doc.title}</p>
                          <p className="text-xs text-slate-500">
                            AY {doc.academic_year} · {doc.status}
                          </p>
                        </div>
                        <div className="flex items-center gap-2">
                          {doc.file_url && (
                            <a
                              href={doc.file_url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-xs font-semibold text-jain-blue hover:underline"
                            >
                              Open PDF
                            </a>
                          )}
                          <button
                            type="button"
                            onClick={(event) => requestDeletion(event, { label: doc.title, consequence: 'This document record will be removed from the committee and public register.', remove: () => handleDeleteLinkedDoc(doc.id) })}
                            className="border border-red-200 p-1.5 text-red-600 hover:bg-red-50"
                            aria-label={`Delete ${doc.title}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                <div className="grid gap-3 md:grid-cols-3">
                  <input
                    className={INPUT_CLASS}
                    placeholder="Order / Minutes Title"
                    value={newPdfTitle}
                    onChange={(e) => setNewPdfTitle(e.target.value)}
                  />
                  <input
                    className={INPUT_CLASS}
                    placeholder="Academic Year (e.g. 2025-26)"
                    value={newPdfYear}
                    onChange={(e) => setNewPdfYear(e.target.value)}
                  />
                  <label className="inline-flex cursor-pointer items-center justify-center gap-2 bg-jain-navy px-4 py-2 text-xs font-semibold text-white hover:bg-jain-royal">
                    <Upload className="h-4 w-4" />
                    <span>{uploadingPdf ? 'Uploading PDF…' : 'Upload Committee PDF'}</span>
                    <input
                      type="file"
                      accept="application/pdf"
                      className="hidden"
                      onChange={handleUploadLinkedPdf}
                    />
                  </label>
                </div>
              </div>
            </>
          ) : (
            <div className="border border-slate-200 bg-white p-8 text-center text-sm text-slate-500">
              Select a committee from the left to edit its details, members, and official PDFs.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
