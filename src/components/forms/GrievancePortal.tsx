'use client';

import { useState, type FormEvent } from 'react';
import {
  CheckCircle2,
  ClipboardCopy,
  FileUp,
  Loader2,
  Lock,
  Search,
  Send,
  ShieldCheck,
} from 'lucide-react';
import type { GrievanceCategory, GrievanceStatus, GrievanceSubmitterType, InstitutionSettings } from '@/types/database';

export interface GrievancePortalProps {
  institution: InstitutionSettings;
}

interface GrievanceFormState {
  category: GrievanceCategory;
  submitter_type: GrievanceSubmitterType;
  is_anonymous: boolean;
  name: string;
  email: string;
  phone: string;
  roll_no: string;
  subject: string;
  description: string;
}

interface TicketStatusResponse {
  ticket_id: string;
  status: GrievanceStatus;
  updated_at: string;
  resolution_note: string | null;
}

const INITIAL_FORM: GrievanceFormState = {
  category: 'Academic',
  submitter_type: 'Student',
  is_anonymous: false,
  name: '',
  email: '',
  phone: '',
  roll_no: '',
  subject: '',
  description: '',
};

const MAX_FILE_BYTES = 5 * 1024 * 1024;
const ALLOWED_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];

export function GrievancePortal({ institution }: GrievancePortalProps) {
  const [activeTab, setActiveTab] = useState<'lodge' | 'track'>('lodge');

  // Lodge form state
  const [form, setForm] = useState<GrievanceFormState>(INITIAL_FORM);
  const [attachment, setAttachment] = useState<File | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [createdTicket, setCreatedTicket] = useState<{
    ticket_id: string;
    status: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  // Track status state
  const [ticketQuery, setTicketQuery] = useState('');
  const [tracking, setTracking] = useState(false);
  const [trackError, setTrackError] = useState<string | null>(null);
  const [trackResult, setTrackResult] = useState<TicketStatusResponse | null>(null);

  const inputClass =
    'mt-1.5 block w-full border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-jain-muted focus:border-jain-blue focus-visible:ring-2 focus-visible:ring-jain-cta focus-visible:ring-offset-1';

  const handleLodgeSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setFormError(null);

    if (form.subject.trim().length < 3) {
      setFormError('Please enter a subject of at least 3 characters.');
      return;
    }
    if (form.description.trim().length < 10) {
      setFormError('Please provide grievance details (at least 10 characters).');
      return;
    }
    if (!form.is_anonymous) {
      if (form.name.trim().length < 2) {
        setFormError('Please enter your full name, or toggle "Submit anonymously".');
        return;
      }
      const digits = form.phone.replace(/\D/g, '');
      if (!form.email.trim() && digits.length < 10) {
        setFormError('Please enter an email address or a 10-digit mobile number.');
        return;
      }
    }
    if (attachment) {
      if (attachment.size > MAX_FILE_BYTES) {
        setFormError('Supporting document must be 5 MB or smaller.');
        return;
      }
      if (!ALLOWED_TYPES.includes(attachment.type)) {
        setFormError('Only PDF, JPG, JPEG, or PNG files are allowed.');
        return;
      }
    }

    const body = new FormData();
    body.append('category', form.category);
    body.append('submitter_type', form.submitter_type);
    body.append('is_anonymous', String(form.is_anonymous));
    if (!form.is_anonymous) {
      body.append('name', form.name.trim());
      body.append('email', form.email.trim());
      body.append('phone', form.phone.trim());
      body.append('roll_no', form.roll_no.trim());
    }
    body.append('subject', form.subject.trim());
    body.append('description', form.description.trim());
    if (attachment) {
      body.append('attachment', attachment);
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/grievance', {
        method: 'POST',
        body,
      });
      const data = (await res.json().catch(() => null)) as
        | { ticket_id?: string; status?: string; error?: string }
        | null;

      if (!res.ok || !data?.ticket_id) {
        throw new Error(res.status >= 500 ? 'Online grievance submission is temporarily unavailable. Please contact the college office.' : data?.error || 'Could not submit your grievance right now.');
      }

      setCreatedTicket({
        ticket_id: data.ticket_id,
        status: data.status ?? 'Submitted',
      });
      setForm(INITIAL_FORM);
      setAttachment(null);
    } catch (err) {
      setFormError(
        err instanceof Error ? err.message : 'Could not submit grievance right now.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleTrackSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setTrackError(null);
    setTrackResult(null);

    const trimmed = ticketQuery.trim().toUpperCase();
    if (!/^JCH-GRV-\d{4}-[A-Z0-9]{4,8}$/i.test(trimmed)) {
      setTrackError('Please enter a valid Ticket ID (for example: JCH-GRV-2026-AB12).');
      return;
    }

    setTracking(true);
    try {
      const res = await fetch(`/api/grievance?ticket=${encodeURIComponent(trimmed)}`);
      const data = (await res.json().catch(() => null)) as
        | (TicketStatusResponse & { error?: string })
        | null;

      if (!res.ok || !data?.ticket_id) {
        throw new Error(res.status >= 500 ? 'Ticket tracking is temporarily unavailable. Please try again later.' : data?.error || 'No grievance found matching that Ticket ID.');
      }

      setTrackResult(data);
    } catch (err) {
      setTrackError(err instanceof Error ? err.message : 'Unable to check status right now.');
    } finally {
      setTracking(false);
    }
  };

  const handleCopyTicket = async (ticketId: string) => {
    try {
      await navigator.clipboard.writeText(ticketId);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable in some environments; ignore gracefully
    }
  };

  return (
    <div className="space-y-6">
      {/* Mode Tabs */}
      <div
        role="tablist"
        aria-label="Grievance Portal Actions"
        onKeyDown={(event) => {
          const other = activeTab === 'lodge' ? 'track' : 'lodge';
          const destinations: Partial<Record<string, 'lodge' | 'track'>> = {
            ArrowLeft: other, ArrowRight: other, Home: 'lodge', End: 'track',
          };
          const next = destinations[event.key];
          if (!next) return;
          event.preventDefault();
          setActiveTab(next);
          event.currentTarget.querySelector<HTMLButtonElement>(next === 'lodge' ? '#tab-lodge' : '#tab-track')?.focus();
        }}
        className="inline-flex border border-jain-blue/15 bg-white p-1.5 "
      >
        <button
          id="tab-lodge"
          role="tab"
          type="button"
          aria-selected={activeTab === 'lodge'}
          tabIndex={activeTab === 'lodge' ? 0 : -1}
          aria-controls="panel-lodge"
          onClick={() => setActiveTab('lodge')}
          className={`px-5 py-2.5 text-sm font-bold transition cursor-pointer focus-visible:ring-2 focus-visible:ring-jain-cta ${
            activeTab === 'lodge'
              ? 'bg-jain-navy text-white '
              : 'text-jain-navy hover:bg-jain-ice'
          }`}
        >
          Lodge a Grievance
        </button>
        <button
          id="tab-track"
          role="tab"
          type="button"
          aria-selected={activeTab === 'track'}
          tabIndex={activeTab === 'track' ? 0 : -1}
          aria-controls="panel-track"
          onClick={() => setActiveTab('track')}
          className={`px-5 py-2.5 text-sm font-bold transition cursor-pointer focus-visible:ring-2 focus-visible:ring-jain-cta ${
            activeTab === 'track'
              ? 'bg-jain-navy text-white '
              : 'text-jain-navy hover:bg-jain-ice'
          }`}
        >
          Track Grievance Status
        </button>
      </div>

      {/* Panel 1: Lodge a Grievance */}
      {activeTab === 'lodge' && (
        <div
          id="panel-lodge"
          role="tabpanel"
          aria-labelledby="tab-lodge"
          className="border border-jain-blue/15 bg-white p-6 sm:p-8"
        >
          {createdTicket ? (
            <div
              role="status"
              className="border border-emerald-200 bg-emerald-50 p-6 text-center sm:p-8"
            >
              <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" aria-hidden="true" />
              <h2 className="mt-3 font-serif text-2xl font-bold text-jain-navy">
                Grievance Registered Successfully
              </h2>
              <p className="mt-2 text-sm text-slate-700">
                Please save your Ticket ID below to track status updates from the Student Grievance
                Redressal Committee (SGRC).
              </p>

              <div className="mx-auto mt-5 inline-flex items-center gap-3 border border-jain-navy/20 bg-white px-5 py-3 ">
                <span className="font-tabular text-lg font-extrabold tracking-wider text-jain-navy">
                  {createdTicket.ticket_id}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopyTicket(createdTicket.ticket_id)}
                  className="inline-flex items-center gap-1 bg-jain-ice px-2.5 py-1.5 text-xs font-semibold text-jain-navy hover:bg-jain-navy hover:text-white cursor-pointer"
                >
                  <ClipboardCopy className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{copied ? 'Copied' : 'Copy'}</span>
                </button>
              </div>

              <div className="mt-6 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setTicketQuery(createdTicket.ticket_id);
                    setActiveTab('track');
                  }}
                  className="bg-jain-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-jain-royal cursor-pointer"
                >
                  Track This Ticket
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setCreatedTicket(null);
                    setFormError(null);
                  }}
                  className="border border-jain-navy/20 bg-white px-5 py-2.5 text-sm font-semibold text-jain-navy transition hover:bg-jain-ice cursor-pointer"
                >
                  Submit Another Grievance
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleLodgeSubmit} noValidate className="space-y-5">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="font-serif text-2xl font-bold text-jain-navy">
                    Submit an Official Grievance
                  </h2>
                  <p className="mt-1 text-xs text-slate-600">
                    The Student Grievance Redressal Committee (SGRC) reviews your report and any file you attach.
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-jain-ice px-3 py-1 text-xs font-semibold text-jain-royal">
                  <Lock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reviewed by the SGRC</span>
                </span>
              </div>

              {form.is_anonymous && (
                <p className="text-sm text-jain-navy">For anonymity, leave identifying information out of the subject and description.</p>
              )}
              {formError && (
                <div
                  role="alert"
                  className="border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
                >
                  {formError}
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="grievance-category"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Grievance Category <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="grievance-category"
                    name="category"
                    value={form.category}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        category: e.target.value as GrievanceCategory,
                      }))
                    }
                    className={inputClass}
                  >
                    <option value="Academic">Academic</option>
                    <option value="Ragging">Ragging (Urgent)</option>
                    <option value="Harassment">Harassment / POSH</option>
                    <option value="Fee">Fee / Refund</option>
                    <option value="Infrastructure">Infrastructure / Campus</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="grievance-submitter"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Submitter Role <span className="text-red-600">*</span>
                  </label>
                  <select
                    id="grievance-submitter"
                    name="submitter_type"
                    value={form.submitter_type}
                    onChange={(e) =>
                      setForm((prev) => ({
                        ...prev,
                        submitter_type: e.target.value as GrievanceSubmitterType,
                      }))
                    }
                    className={inputClass}
                  >
                    <option value="Student">Student</option>
                    <option value="Faculty">Faculty</option>
                    <option value="Parent">Parent / Guardian</option>
                    <option value="Staff">Non-Teaching Staff</option>
                  </select>
                </div>
              </div>

              {/* Anonymous Toggle */}
              <div className="border border-jain-blue/15 bg-jain-ice/40 p-4">
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    checked={form.is_anonymous}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, is_anonymous: e.target.checked }))
                    }
                    className="mt-0.5 h-4 w-4 rounded border-slate-300 text-jain-navy focus:ring-jain-cta"
                  />
                  <span className="text-xs leading-relaxed text-slate-700">
                    <strong className="block text-sm text-jain-navy">Submit anonymously</strong>
                    Your name, email, phone, and roll number will not be collected or stored. You
                    will still receive a Ticket ID to track resolution progress.
                  </span>
                </label>
              </div>

              {!form.is_anonymous && (
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="grievance-name"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Full Name <span className="text-red-600">*</span>
                    </label>
                    <input
                      id="grievance-name"
                      name="name"
                      type="text"
                      required
                      value={form.name}
                      onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                      placeholder="Enter your full name"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="grievance-roll"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      BBA Roll / Register Number (Optional)
                    </label>
                    <input
                      id="grievance-roll"
                      name="roll_no"
                      type="text"
                      value={form.roll_no}
                      onChange={(e) => setForm((prev) => ({ ...prev, roll_no: e.target.value }))}
                      placeholder="e.g. BBA2025014"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="grievance-email"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Email Address
                    </label>
                    <input
                      id="grievance-email"
                      name="email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                      placeholder="name@example.com"
                      className={inputClass}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="grievance-phone"
                      className="block text-xs font-semibold text-slate-700"
                    >
                      Mobile Number
                    </label>
                    <input
                      id="grievance-phone"
                      name="phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                      placeholder="+91 98765 43210"
                      className={inputClass}
                    />
                  </div>
                </div>
              )}

              <div>
                <label
                  htmlFor="grievance-subject"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Subject <span className="text-red-600">*</span>
                </label>
                <input
                  id="grievance-subject"
                  name="subject"
                  type="text"
                  required
                  value={form.subject}
                  onChange={(e) => setForm((prev) => ({ ...prev, subject: e.target.value }))}
                  placeholder="Brief summary of the grievance"
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="grievance-description"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Detailed Description <span className="text-red-600">*</span>
                </label>
                <textarea
                  id="grievance-description"
                  name="description"
                  rows={5}
                  required
                  value={form.description}
                  onChange={(e) => setForm((prev) => ({ ...prev, description: e.target.value }))}
                  placeholder="Describe the incident or issue with relevant dates, semester/department context, and expected resolution..."
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="grievance-attachment"
                  className="block text-xs font-semibold text-slate-700"
                >
                  Supporting Document (Optional — PDF, JPG, or PNG, max 5 MB)
                </label>
                <div className="mt-1.5 flex items-center gap-3 border border-dashed border-slate-300 bg-slate-50 p-3.5">
                  <FileUp className="h-5 w-5 shrink-0 text-jain-blue" aria-hidden="true" />
                  <input
                    id="grievance-attachment" aria-describedby={form.is_anonymous ? 'grievance-anonymous-file' : undefined}
                    name="attachment"
                    type="file"
                    accept=".pdf,.jpg,.jpeg,.png,application/pdf,image/jpeg,image/png"
                    onChange={(e) => setAttachment(e.target.files?.[0] ?? null)}
                    className="block w-full text-xs text-slate-700 file:mr-3 file:border-0 file:bg-jain-navy file:px-3 file:py-1.5 file:text-xs file:font-semibold file:text-white hover:file:bg-jain-royal"
                  />
                </div>
                {form.is_anonymous && (
                  <p id="grievance-anonymous-file" className="mt-2 text-sm">
                    Before uploading, remove your name, roll number, contact details and other identifying information from the file and its filename.
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="inline-flex w-full items-center justify-center gap-2 bg-jain-blue px-5 py-3 text-sm font-bold text-white transition hover:bg-jain-royal focus-visible:ring-2 focus-visible:ring-jain-navy focus-visible:ring-offset-2 disabled:opacity-60 cursor-pointer"
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Submitting Grievance...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Submit Grievance &amp; Generate Ticket ID</span>
                  </>
                )}
              </button>

              <p className="text-center text-xs text-slate-500">
                For urgent anti-ragging emergencies, call the 24x7 National Anti-Ragging Helpline:{' '}
                <strong className="font-tabular text-jain-navy">
                  {institution.antiRaggingHelpline}
                </strong>
                .
              </p>
            </form>
          )}
        </div>
      )}

      {/* Panel 2: Track Grievance Status */}
      {activeTab === 'track' && (
        <div
          id="panel-track"
          role="tabpanel"
          aria-labelledby="tab-track"
          className="border border-jain-blue/15 bg-white p-6 sm:p-8"
        >
          <h2 className="font-serif text-2xl font-bold text-jain-navy">
            Track Grievance Status
          </h2>
          <p className="mt-1.5 text-sm text-slate-600">
            Enter your Ticket ID (e.g., <span className="font-tabular font-semibold">JCH-GRV-2026-AB12</span>)
            to check the latest resolution status. For privacy, personal details are never displayed
            on this lookup page.
          </p>

          <form onSubmit={handleTrackSubmit} className="mt-6 flex flex-col gap-3 sm:flex-row">
            <label htmlFor="track-ticket-input" className="sr-only">
              Grievance Ticket ID
            </label>
            <input
              id="track-ticket-input"
              type="text"
              value={ticketQuery}
              onChange={(e) => setTicketQuery(e.target.value)}
              placeholder="JCH-GRV-2026-XXXX"
              className="block flex-1 border border-slate-300 bg-white px-4 py-2.5 font-tabular text-sm uppercase text-slate-900 placeholder:text-jain-muted focus:border-jain-blue focus-visible:ring-2 focus-visible:ring-jain-cta"
            />
            <button
              type="submit"
              disabled={tracking}
              className="inline-flex items-center justify-center gap-2 bg-jain-navy px-6 py-2.5 text-sm font-bold text-white transition hover:bg-jain-royal focus-visible:ring-2 focus-visible:ring-jain-cta disabled:opacity-60 cursor-pointer"
            >
              {tracking ? (
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
              ) : (
                <Search className="h-4 w-4 text-jain-cta" aria-hidden="true" />
              )}
              <span>Check Status</span>
            </button>
          </form>

          {trackError && (
            <div
              role="alert"
              className="mt-4 border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
            >
              {trackError}
            </div>
          )}

          {trackResult && (
            <div
              role="status"
              className="mt-6 border border-jain-blue/20 bg-jain-ice/50 p-6"
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-slate-500">
                    Ticket ID
                  </p>
                  <p className="mt-0.5 font-tabular text-lg font-extrabold text-jain-navy">
                    {trackResult.ticket_id}
                  </p>
                </div>

                <span
                  className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold ${
                    trackResult.status === 'Resolved'
                      ? 'bg-emerald-100 text-emerald-900'
                      : trackResult.status === 'Under Review'
                        ? 'bg-amber-100 text-amber-900'
                        : 'bg-blue-100 text-jain-navy'
                  }`}
                >
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{trackResult.status}</span>
                </span>
              </div>

              <dl className="mt-4 grid grid-cols-1 gap-4 border-t border-jain-blue/15 pt-4 sm:grid-cols-2">
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Last Updated
                  </dt>
                  <dd className="mt-1 font-tabular text-sm font-medium text-slate-800">
                    {new Date(trackResult.updated_at).toLocaleString('en-IN', {
                      dateStyle: 'medium',
                      timeStyle: 'short',
                    })}
                  </dd>
                </div>
                <div>
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Committee Resolution Note
                  </dt>
                  <dd className="mt-1 text-sm text-slate-800">
                    {trackResult.resolution_note ||
                      'Your grievance is logged and queued for SGRC review.'}
                  </dd>
                </div>
              </dl>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
