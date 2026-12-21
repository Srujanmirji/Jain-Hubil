'use client';

import { formatFacultyExperience } from '@/lib/faculty-experience';

import { useRecordDeletion } from '@/components/admin/useRecordDeletion';

import { RecordPagination, RecordSearch, useRecordPage } from '@/components/admin/RecordPagination';

import { useEffect, useState } from 'react';
import {
  FileText,
  Pencil,
  Plus,
  Save,
  Trash2,
  Upload,
  UserCheck,
  X,
} from 'lucide-react';
import {
  createBrowserSupabaseClient,
  isSupabaseConfigured,
} from '@/lib/supabase/client';
import type { FacultyMember } from '@/types/database';
import {
  triggerRevalidate,
  uploadToStorage,
} from '@/components/admin/admin-utils';

type FacultyDraft = {
  id?: string;
  name: string;
  designation: string;
  qualification: string;
  specialization: string;
  experience_years: string;
  corporate_experience_years: string;
  academic_experience_years: string;
  joining_date: string;
  aicte_id: string;
  email: string;
  photo_url: string;
  cv_pdf_url: string;
  is_hod: boolean;
  sort_order: number;
  is_active: boolean;
};

const EMPTY_DRAFT: FacultyDraft = {
  name: '',
  designation: '',
  qualification: '',
  specialization: '',
  experience_years: '',
  corporate_experience_years: '',
  academic_experience_years: '',
  joining_date: '',
  aicte_id: '',
  email: '',
  photo_url: '',
  cv_pdf_url: '',
  is_hod: false,
  sort_order: 10,
  is_active: true,
};

const INPUT_CLASS =
  'w-full border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-jain-blue focus:outline-none focus:ring-2 focus:ring-jain-blue/20';
const LABEL_CLASS =
  'mb-1 block text-xs font-semibold uppercase tracking-wide text-slate-700';

export default function AdminFacultyPage() {
  const { confirmation, requestDeletion } = useRecordDeletion();
  const [faculty, setFaculty] = useState<FacultyMember[]>([]);
  const [search, setSearch] = useState('');
  const [readFailed, setReadFailed] = useState(false);
  const [loading, setLoading] = useState(true);
  const [draft, setDraft] = useState<FacultyDraft | null>(null);
  const [saving, setSaving] = useState(false);
  const [uploadingPhoto, setUploadingPhoto] = useState(false);
  const [uploadingCv, setUploadingCv] = useState(false);
  const [feedback, setFeedback] = useState<{ type: 'success' | 'error'; text: string } | null>(null);

  async function loadFaculty() {
    setLoading(true);
    setReadFailed(false);
    if (!isSupabaseConfigured()) {
      setReadFailed(true);
      setFeedback({ type: 'error', text: 'The faculty records workspace is temporarily unavailable.' });
      setLoading(false);
      return;
    }
    const supabase = createBrowserSupabaseClient();
    const { data, error } = await supabase
      .from('faculty')
      .select('*')
      .order('sort_order', { ascending: true });

    if (error) {
      setReadFailed(true);
      setFeedback({ type: 'error', text: 'Could not load faculty records. Try again.' });
    } else {
      setFaculty((data as FacultyMember[]) ?? []);
    }
    setLoading(false);
  }

  useEffect(() => {
    void loadFaculty();
  }, []);

  function openNew() {
    setDraft({ ...EMPTY_DRAFT, sort_order: (faculty.length + 1) * 10 });
    setFeedback(null);
  }

  function openEdit(member: FacultyMember) {
    setDraft({
      id: member.id,
      name: member.name,
      designation: member.designation,
      qualification: member.qualification,
      specialization: member.specialization ?? '',
      corporate_experience_years: String(member.corporate_experience_years ?? ''),
      academic_experience_years: String(member.academic_experience_years ?? ''),
      experience_years:
        member.experience_years !== null ? String(member.experience_years) : '',
      joining_date: member.joining_date ?? '',
      aicte_id: member.aicte_id ?? '',
      email: member.email ?? '',
      photo_url: member.photo_url ?? '',
      cv_pdf_url: member.cv_pdf_url ?? '',
      is_hod: member.is_hod,
      sort_order: member.sort_order,
      is_active: member.is_active,
    });
    setFeedback(null);
  }

  async function handlePhotoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !draft) return;
    setUploadingPhoto(true);
    try {
      const { url } = await uploadToStorage('media', 'faculty', file);
      setDraft({ ...draft, photo_url: url });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Photo upload failed.',
      });
    } finally {
      setUploadingPhoto(false);
    }
  }

  async function handleCvUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file || !draft) return;
    setUploadingCv(true);
    try {
      const { url } = await uploadToStorage('documents', 'faculty-cv', file);
      setDraft({ ...draft, cv_pdf_url: url });
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'CV PDF upload failed.',
      });
    } finally {
      setUploadingCv(false);
    }
  }

  async function handleSave(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!draft) return;
    setSaving(true);
    setFeedback(null);

    try {
      const supabase = createBrowserSupabaseClient();
      const payload = {
        name: draft.name.trim(),
        designation: draft.designation.trim(),
        qualification: draft.qualification.trim(),
        specialization: draft.specialization.trim() || null,
        corporate_experience_years: draft.corporate_experience_years === '' ? null : Number(draft.corporate_experience_years),
        academic_experience_years: draft.academic_experience_years === '' ? null : Number(draft.academic_experience_years),
        experience_years:
          draft.experience_years.trim() !== ''
            ? Number(draft.experience_years)
            : null,
        joining_date: draft.joining_date.trim() || null,
        aicte_id: draft.aicte_id.trim() || null,
        email: draft.email.trim() || null,
        photo_url: draft.photo_url.trim() || null,
        cv_pdf_url: draft.cv_pdf_url.trim() || null,
        is_hod: draft.is_hod,
        sort_order: Number(draft.sort_order) || 0,
        is_active: draft.is_active,
      };

      if (draft.id) {
        const { error } = await supabase
          .from('faculty')
          .update(payload)
          .eq('id', draft.id);
        if (error) throw new Error(error.message);
      } else {
        const { error } = await supabase.from('faculty').insert(payload);
        if (error) throw new Error(error.message);
      }

      await triggerRevalidate(['/faculty', '/mandatory-disclosure', '/']);
      setFeedback({
        type: 'success',
        text: draft.id
          ? 'Faculty profile updated and live pages refreshed.'
          : 'Faculty member added and live pages refreshed.',
      });
      setDraft(null);
      await loadFaculty();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to save faculty member.',
      });
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(member: FacultyMember) {
    try {
      const supabase = createBrowserSupabaseClient();
      const { error } = await supabase
        .from('faculty')
        .delete()
        .eq('id', member.id);
      if (error) throw new Error(error.message);
      await triggerRevalidate(['/faculty', '/mandatory-disclosure', '/']);
      setFeedback({ type: 'success', text: `Deleted "${member.name}".` });
      await loadFaculty();
    } catch (err) {
      setFeedback({
        type: 'error',
        text: err instanceof Error ? err.message : 'Delete failed.',
      });
    }
  }

  const query = search.trim().toLowerCase();
  const matches = faculty.filter((member) =>
    [member.name, member.designation, member.specialization, member.aicte_id].some((field) => field?.toLowerCase().includes(query)),
  );
  const pagination = useRecordPage(matches, query);

  return (
    <div className="space-y-6">
      {confirmation}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="font-serif text-3xl font-bold text-jain-navy">Faculty management</h1>
        </div>
        <button
          type="button"
          onClick={openNew}
          className="inline-flex items-center gap-2 bg-jain-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-jain-royal"
        >
          <Plus className="h-4 w-4" />
          <span>Add Faculty Member</span>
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

      {draft && (
        <form
          onSubmit={handleSave}
          className="space-y-5 border border-jain-blue/30 bg-white p-6 "
        >
          <div className="flex items-center justify-between border-b border-slate-200 pb-3">
            <h2 className="font-serif text-xl font-bold text-jain-navy">
              {draft.id ? 'Edit Faculty Member' : 'Add New Faculty Member'}
            </h2>
            <button
              type="button"
              onClick={() => setDraft(null)}
              className="p-1.5 text-slate-500 hover:bg-slate-100"
              aria-label="Close form"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            <div>
              <label className={LABEL_CLASS}>Full Name *
                <input
                  required
                  className={INPUT_CLASS}
                  value={draft.name}
                  onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                />
              </label>
            </div>
            <div>
              <label className={LABEL_CLASS}>Designation *
                <input
                  required
                  className={INPUT_CLASS}
                  value={draft.designation}
                  onChange={(e) => setDraft({ ...draft, designation: e.target.value })}
                />
              </label>
            </div>
            <div>
              <label className={LABEL_CLASS}>Qualification *
                <input
                  required
                  className={INPUT_CLASS}
                  value={draft.qualification}
                  onChange={(e) => setDraft({ ...draft, qualification: e.target.value })}
                />
              </label>
            </div>
            <div>
              <label className={LABEL_CLASS}>Specialization
                <input
                  className={INPUT_CLASS}
                  value={draft.specialization}
                  onChange={(e) => setDraft({ ...draft, specialization: e.target.value })}
                />
              </label>
            </div>
            <div>
              <label className={LABEL_CLASS}>Legacy total experience (years)
                <input
                  type="number"
                  step="0.5"
                  min="0"
                  className={INPUT_CLASS}
                  value={draft.experience_years}
                  onChange={(e) => setDraft({ ...draft, experience_years: e.target.value })}
                />
              </label>
            </div>
            {(['corporate_experience_years', 'academic_experience_years'] as const).map((field) => (
              <div key={field}>
                <label className={LABEL_CLASS}>
                  {field === 'corporate_experience_years' ? 'Corporate experience (years)' : 'Academic experience (years)'}
                  <input type="number" min="0" step="0.1" max="999.9" className={INPUT_CLASS}
                    value={draft[field]} onChange={(event) => setDraft({ ...draft, [field]: event.target.value })} />
                </label>
              </div>
            ))}
            <div>
              <label className={LABEL_CLASS}>Joining Date
                <input
                  type="text"
                  placeholder="YYYY-MM-DD"
                  className={INPUT_CLASS}
                  value={draft.joining_date}
                  onChange={(e) => setDraft({ ...draft, joining_date: e.target.value })}
                />
              </label>
            </div>
            <div>
              <label className={LABEL_CLASS}>AICTE Faculty ID
                <input
                  className={INPUT_CLASS}
                  placeholder="e.g., 1-1234567890"
                  value={draft.aicte_id}
                  onChange={(e) => setDraft({ ...draft, aicte_id: e.target.value })}
                />
              </label>
            </div>
            <div>
              <label className={LABEL_CLASS}>Official Email
                <input
                  type="email"
                  className={INPUT_CLASS}
                  value={draft.email}
                  onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                />
              </label>
            </div>
            <div>
              <label className={LABEL_CLASS}>Sort Order
                <input
                  type="number"
                  className={INPUT_CLASS}
                  value={draft.sort_order}
                  onChange={(e) =>
                    setDraft({ ...draft, sort_order: Number(e.target.value) || 0 })
                  }
                />
              </label>
            </div>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label className={LABEL_CLASS}>Headshot Photo URL (media bucket)</label>
              <div className="flex gap-2">
                <input
                  className={INPUT_CLASS}
                  value={draft.photo_url}
                  onChange={(e) => setDraft({ ...draft, photo_url: e.target.value })}
                  placeholder="https://… or upload"
                />
                <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-jain-navy hover:bg-slate-100">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{uploadingPhoto ? 'Uploading…' : 'Upload'}</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={handlePhotoUpload}
                  />
                </label>
              </div>
            </div>

            <div>
              <label className={LABEL_CLASS}>CV PDF URL (documents bucket)</label>
              <div className="flex gap-2">
                <input
                  className={INPUT_CLASS}
                  value={draft.cv_pdf_url}
                  onChange={(e) => setDraft({ ...draft, cv_pdf_url: e.target.value })}
                  placeholder="https://… or upload PDF"
                />
                <label className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-semibold text-jain-navy hover:bg-slate-100">
                  <Upload className="h-3.5 w-3.5" />
                  <span>{uploadingCv ? 'Uploading…' : 'Upload PDF'}</span>
                  <input
                    type="file"
                    accept="application/pdf"
                    className="hidden"
                    onChange={handleCvUpload}
                  />
                </label>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-6">
            <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700">
              <input
                type="checkbox"
                checked={draft.is_hod}
                onChange={(e) => setDraft({ ...draft, is_hod: e.target.checked })}
                className="h-4 w-4 rounded border-slate-300 text-jain-navy"
              />
              <span>Head of Department (HOD)</span>
            </label>
            <label className="inline-flex items-center gap-2 text-sm font-medium text-slate-700">
              <input
                type="checkbox"
                checked={draft.is_active}
                onChange={(e) => setDraft({ ...draft, is_active: e.target.checked })}
                className="h-4 w-4 rounded border-slate-300 text-jain-navy"
              />
              <span>Active (visible on public site)</span>
            </label>
          </div>

          <div className="flex justify-end gap-2">
            <button
              type="button"
              onClick={() => setDraft(null)}
              className="border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={saving}
              className="inline-flex items-center gap-2 bg-jain-navy px-5 py-2 text-sm font-semibold text-white hover:bg-jain-royal disabled:opacity-60"
            >
              <Save className="h-4 w-4" />
              <span>{saving ? 'Saving…' : 'Save Faculty'}</span>
            </button>
          </div>
        </form>
      )}

      <RecordSearch label="Search faculty" value={search} onChange={setSearch} />
      <div className="overflow-hidden border border-slate-200 bg-white ">
        <div className="overflow-x-auto" tabIndex={0} role="region" aria-label="Faculty records table">
          <table className="min-w-full divide-y divide-slate-200 text-left text-sm">
            <thead className="bg-jain-ice text-xs font-semibold uppercase tracking-wider text-jain-navy">
              <tr>
                <th className="px-4 py-3">Faculty Member</th>
                <th className="px-4 py-3">Qualification & Spec.</th>
                <th className="px-4 py-3">AICTE ID</th>
                <th className="px-4 py-3">Exp.</th>
                <th className="px-4 py-3">CV</th>
                <th className="px-4 py-3">Status</th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {loading ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                    Loading faculty roster…
                  </td>
                </tr>
              ) : readFailed ? (
                <tr><td colSpan={7} className="px-4 py-5 text-center">
                  <button type="button" className="jgi-admin-secondary" onClick={() => void loadFaculty()}>Retry load</button>
                </td></tr>
              ) : pagination.total === 0 ? (
                <tr>
                  <td colSpan={7} className="px-4 py-8 text-center text-slate-500">
                    {query ? 'No matching faculty.' : 'No faculty records yet.'}
                  </td>
                </tr>
              ) : (
                pagination.rows.map((member) => (
                  <tr key={member.id} className="hover:bg-slate-50/70">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        {member.photo_url ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={member.photo_url}
                            alt={member.name}
                            className="h-10 w-10 rounded-full object-cover ring-1 ring-slate-200"
                          />
                        ) : (
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-jain-ice text-xs font-bold text-jain-navy">
                            {member.name.slice(0, 2).toUpperCase()}
                          </div>
                        )}
                        <div>
                          <p className="font-semibold text-jain-navy">
                            {member.name}
                            {member.is_hod && (
                              <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-bold uppercase text-amber-900">
                                <UserCheck className="h-3 w-3" />
                                HOD
                              </span>
                            )}
                          </p>
                          <p className="text-xs text-slate-600">{member.designation}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-3">
                      <p className="font-medium text-slate-800">{member.qualification}</p>
                      <p className="text-xs text-slate-500">{member.specialization || '—'}</p>
                    </td>
                    <td className="px-4 py-3 font-mono text-xs text-slate-700">
                      {member.aicte_id || '—'}
                    </td>
                    <td className="px-4 py-3 text-slate-700">
                      {formatFacultyExperience(member)}
                    </td>
                    <td className="px-4 py-3">
                      {member.cv_pdf_url ? (
                        <a
                          href={member.cv_pdf_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-jain-blue hover:underline"
                        >
                          <FileText className="h-3.5 w-3.5" />
                          <span>PDF</span>
                        </a>
                      ) : (
                        <span className="text-xs text-slate-400">None</span>
                      )}
                    </td>
                    <td className="px-4 py-3">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-semibold ${
                          member.is_active
                            ? 'bg-emerald-100 text-emerald-800'
                            : 'bg-slate-200 text-slate-600'
                        }`}
                      >
                        {member.is_active ? 'Active' : 'Hidden'}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right">
                      <div className="inline-flex gap-1.5">
                        <button
                          type="button"
                          onClick={() => openEdit(member)}
                          className="border border-slate-200 p-1.5 text-slate-600 hover:border-jain-blue hover:text-jain-blue"
                          aria-label={`Edit ${member.name}`}
                        >
                          <Pencil className="h-4 w-4" />
                        </button>
                        <button
                          type="button"
                          onClick={(event) => requestDeletion(event, { label: member.name, consequence: 'The faculty profile will be removed from the public directory.', remove: () => handleDelete(member) })}
                          className="border border-slate-200 p-1.5 text-slate-600 hover:border-red-300 hover:text-red-600"
                          aria-label={`Delete ${member.name}`}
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
      {!loading && !readFailed && <RecordPagination pagination={pagination} label="Faculty" />}
    </div>
  );
}
