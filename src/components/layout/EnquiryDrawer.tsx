'use client';

import { useEffect, useRef, useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, PhoneCall, Send, X } from 'lucide-react';
import type { InstitutionSettings } from '@/types/database';

export interface EnquiryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  institution: InstitutionSettings;
}

interface EnquiryFormState {
  name: string;
  email: string;
  phone: string;
  city: string;
  qualification: string;
  message: string;
}

const INITIAL_FORM: EnquiryFormState = {
  name: '',
  email: '',
  phone: '',
  city: '',
  qualification: '10+2 / PUC II',
  message: '',
};

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

export function EnquiryDrawer({ isOpen, onClose, institution }: EnquiryDrawerProps) {
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const [form, setForm] = useState<EnquiryFormState>(INITIAL_FORM);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!isOpen) return;

    previousFocusRef.current = document.activeElement as HTMLElement | null;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key === 'Tab' && drawerRef.current) {
        const focusables = Array.from(
          drawerRef.current.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
        );
        if (focusables.length === 0) return;

        const first = focusables[0];
        const last = focusables[focusables.length - 1];

        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = originalOverflow;
      previousFocusRef.current?.focus();
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const validate = (): string | null => {
    if (form.name.trim().length < 2) {
      return 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      return 'Please enter a valid email address.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10) {
      return 'Please enter a valid 10-digit mobile number.';
    }
    return null;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    const validationError = validate();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          phone: form.phone.trim(),
          city: form.city.trim() || undefined,
          qualification: form.qualification.trim() || undefined,
          message: form.message.trim() || undefined,
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => null)) as { error?: string } | null;
        throw new Error(data?.error || 'Could not submit your enquiry right now.');
      }

      setSubmitted(true);
      setForm(INITIAL_FORM);
    } catch (err) {
      const fallbackMsg =
        err instanceof Error ? err.message : 'Could not submit your enquiry right now.';
      setErrorMessage(
        `${fallbackMsg} You can also reach our Admissions Desk directly at ${institution.admissionsPhones.join(' / ')}.`,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setErrorMessage(null);
    setForm(INITIAL_FORM);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-sm"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={drawerRef}
        role="dialog"
        aria-modal="true"
        aria-label="BBA Admissions Enquiry"
        className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
      >
        {/* Header */}
        <div className="flex items-start justify-between gap-4 bg-jain-navy px-6 py-5 text-white">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wider text-jain-cta">
              Admissions Open · BBA
            </p>
            <h2 className="mt-1 font-serif text-xl font-bold text-white">
              BBA Admissions Enquiry
            </h2>
            <p className="mt-1 text-xs text-blue-100">
              {institution.name} · {institution.campusName}
            </p>
          </div>
          <button
            ref={closeButtonRef}
            type="button"
            onClick={onClose}
            aria-label="Close enquiry drawer"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-white/25 bg-white/10 text-white transition-colors hover:bg-white/20 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-6 py-6">
          {submitted ? (
            <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center">
              <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" aria-hidden="true" />
              <h3 className="mt-3 font-serif text-lg font-bold text-slate-900">
                Enquiry Received
              </h3>
              <p className="mt-2 text-sm text-slate-700">
                Thank you for your interest in the BBA programme at {institution.name}. Our
                admissions counsellors will contact you shortly.
              </p>
              <div className="mt-5 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="w-full rounded-lg bg-jain-navy px-4 py-2.5 text-sm font-semibold text-white hover:bg-jain-royal cursor-pointer"
                >
                  Done
                </button>
                <button
                  type="button"
                  onClick={handleReset}
                  className="w-full rounded-lg border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100 cursor-pointer"
                >
                  Submit Another Enquiry
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {errorMessage && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-medium text-red-800"
                >
                  {errorMessage}
                </div>
              )}

              <div>
                <label htmlFor="enquiry-name" className="block text-xs font-semibold text-slate-700">
                  Full Name <span className="text-red-600">*</span>
                </label>
                <input
                  id="enquiry-name"
                  name="name"
                  type="text"
                  required
                  value={form.name}
                  onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
                  placeholder="Enter student full name"
                  className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-jain-blue focus-visible:ring-2 focus-visible:ring-jain-cta focus-visible:ring-offset-1"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="enquiry-email" className="block text-xs font-semibold text-slate-700">
                    Email <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="enquiry-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                    placeholder="you@example.com"
                    className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-jain-blue focus-visible:ring-2 focus-visible:ring-jain-cta focus-visible:ring-offset-1"
                  />
                </div>

                <div>
                  <label htmlFor="enquiry-phone" className="block text-xs font-semibold text-slate-700">
                    Mobile Number <span className="text-red-600">*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    name="phone"
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                    placeholder="+91 98765 43210"
                    className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-jain-blue focus-visible:ring-2 focus-visible:ring-jain-cta focus-visible:ring-offset-1"
                  />
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="enquiry-city" className="block text-xs font-semibold text-slate-700">
                    City
                  </label>
                  <input
                    id="enquiry-city"
                    name="city"
                    type="text"
                    value={form.city}
                    onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))}
                    placeholder="Hubli / Dharwad"
                    className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-jain-blue focus-visible:ring-2 focus-visible:ring-jain-cta focus-visible:ring-offset-1"
                  />
                </div>

                <div>
                  <label
                    htmlFor="enquiry-qualification"
                    className="block text-xs font-semibold text-slate-700"
                  >
                    Current Qualification
                  </label>
                  <select
                    id="enquiry-qualification"
                    name="qualification"
                    value={form.qualification}
                    onChange={(e) =>
                      setForm((prev) => ({ ...prev, qualification: e.target.value }))
                    }
                    className="mt-1 block w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-jain-blue focus-visible:ring-2 focus-visible:ring-jain-cta focus-visible:ring-offset-1"
                  >
                    <option value="10+2 / PUC II">10+2 / PUC II</option>
                    <option value="CBSE / ISC Class XII">CBSE / ISC Class XII</option>
                    <option value="Diploma / Equivalent">Diploma / Equivalent</option>
                    <option value="Other">Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="enquiry-message" className="block text-xs font-semibold text-slate-700">
                  Questions / Preferred Callback Time
                </label>
                <textarea
                  id="enquiry-message"
                  name="message"
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
                  placeholder="Ask about BBA curriculum, Value Enhancement Programmes, fees, or campus visit..."
                  className="mt-1 block w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-jain-blue focus-visible:ring-2 focus-visible:ring-jain-cta focus-visible:ring-offset-1"
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-jain-cta px-4 py-3 text-sm font-bold text-jain-navy shadow-sm transition-colors hover:bg-amber-400 disabled:opacity-60 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <>
                    <Send className="h-4 w-4" aria-hidden="true" />
                    <span>Submit Enquiry</span>
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Footer Contact Strip */}
        <div className="border-t border-slate-200 bg-jain-ice px-6 py-4 text-xs text-slate-700">
          <div className="flex items-center gap-2 font-semibold text-jain-navy">
            <PhoneCall className="h-3.5 w-3.5 text-jain-blue" aria-hidden="true" />
            <span>Direct Admissions Desk</span>
          </div>
          <p className="mt-1 font-tabular">
            {institution.admissionsPhones.join(' · ')} ({institution.visitingHours})
          </p>
        </div>
      </div>
    </div>
  );
}
