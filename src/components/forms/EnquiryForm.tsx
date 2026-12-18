'use client';

import { useState, type FormEvent } from 'react';
import { CheckCircle2, Loader2, PhoneCall, Send } from 'lucide-react';
import type { InstitutionSettings } from '@/types/database';

export interface EnquiryFormProps {
  institution: InstitutionSettings;
  heading?: string;
  subheading?: string;
  idPrefix?: string;
}

interface FormState {
  name: string;
  email: string;
  phone: string;
  city: string;
  qualification: string;
  message: string;
}

const INITIAL_STATE: FormState = {
  name: '',
  email: '',
  phone: '',
  city: '',
  qualification: '10+2 / II PUC',
  message: '',
};

export function EnquiryForm({
  institution,
  heading = 'BBA Admissions Enquiry',
  subheading = 'Submit your details and our Vidyanagar campus admissions counsellor will reach out with programme, fee, and counselling information.',
  idPrefix = 'page-enquiry',
}: EnquiryFormProps) {
  const [form, setForm] = useState<FormState>(INITIAL_STATE);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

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
      setForm(INITIAL_STATE);
    } catch (err) {
      const fallback =
        err instanceof Error ? err.message : 'Could not submit your enquiry right now.';
      setErrorMessage(
        `${fallback} You can also reach our Admissions Desk directly at ${institution.admissionsPhones.join(' / ')}.`,
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClass =
    'mt-1.5 block w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-jain-blue focus-visible:ring-2 focus-visible:ring-jain-cta focus-visible:ring-offset-1';

  return (
    <div className="rounded-2xl border border-jain-blue/15 bg-white p-6 shadow-md sm:p-8">
      <div>
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
          Vidyanagar Campus · BBA
        </p>
        <h3 className="mt-1 font-serif text-2xl font-bold text-jain-navy">{heading}</h3>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">{subheading}</p>
      </div>

      {submitted ? (
        <div
          role="status"
          className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center"
        >
          <CheckCircle2 className="mx-auto h-10 w-10 text-emerald-600" aria-hidden="true" />
          <h4 className="mt-3 font-serif text-lg font-bold text-slate-900">
            Enquiry Submitted Successfully
          </h4>
          <p className="mt-2 text-sm text-slate-700">
            Thank you for reaching out to {institution.name}. Our BBA Admissions Desk will contact
            you shortly during campus hours ({institution.visitingHours}).
          </p>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setErrorMessage(null);
            }}
            className="mt-5 inline-flex items-center justify-center rounded-lg bg-jain-navy px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-jain-royal focus-visible:ring-2 focus-visible:ring-jain-cta focus-visible:ring-offset-2 cursor-pointer"
          >
            Submit Another Enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
          {errorMessage && (
            <div
              role="alert"
              className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-xs font-medium text-red-800"
            >
              {errorMessage}
            </div>
          )}

          <div>
            <label htmlFor={`${idPrefix}-name`} className="block text-xs font-semibold text-slate-700">
              Full Name <span className="text-red-600">*</span>
            </label>
            <input
              id={`${idPrefix}-name`}
              name="name"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm((prev) => ({ ...prev, name: e.target.value }))}
              placeholder="Enter student full name"
              className={inputClass}
            />
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor={`${idPrefix}-email`}
                className="block text-xs font-semibold text-slate-700"
              >
                Email Address <span className="text-red-600">*</span>
              </label>
              <input
                id={`${idPrefix}-email`}
                name="email"
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm((prev) => ({ ...prev, email: e.target.value }))}
                placeholder="student@example.com"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-phone`}
                className="block text-xs font-semibold text-slate-700"
              >
                Mobile Number <span className="text-red-600">*</span>
              </label>
              <input
                id={`${idPrefix}-phone`}
                name="phone"
                type="tel"
                required
                value={form.phone}
                onChange={(e) => setForm((prev) => ({ ...prev, phone: e.target.value }))}
                placeholder="+91 98765 43210"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <label
                htmlFor={`${idPrefix}-city`}
                className="block text-xs font-semibold text-slate-700"
              >
                City / Town
              </label>
              <input
                id={`${idPrefix}-city`}
                name="city"
                type="text"
                value={form.city}
                onChange={(e) => setForm((prev) => ({ ...prev, city: e.target.value }))}
                placeholder="Hubli / Dharwad"
                className={inputClass}
              />
            </div>

            <div>
              <label
                htmlFor={`${idPrefix}-qualification`}
                className="block text-xs font-semibold text-slate-700"
              >
                Qualifying Examination
              </label>
              <select
                id={`${idPrefix}-qualification`}
                name="qualification"
                value={form.qualification}
                onChange={(e) => setForm((prev) => ({ ...prev, qualification: e.target.value }))}
                className={inputClass}
              >
                <option value="10+2 / II PUC">10+2 / II PUC</option>
                <option value="CBSE / ISC Class XII">CBSE / ISC Class XII</option>
                <option value="Diploma / Equivalent">Diploma / Equivalent</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          <div>
            <label
              htmlFor={`${idPrefix}-message`}
              className="block text-xs font-semibold text-slate-700"
            >
              Message / Questions
            </label>
            <textarea
              id={`${idPrefix}-message`}
              name="message"
              rows={3}
              value={form.message}
              onChange={(e) => setForm((prev) => ({ ...prev, message: e.target.value }))}
              placeholder="Ask about BBA eligibility, Value Enhancement Programmes, fee structure, or campus visits..."
              className={inputClass}
            />
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-jain-cta px-5 py-3 text-sm font-bold text-jain-navy shadow-sm transition hover:bg-amber-400 focus-visible:ring-2 focus-visible:ring-jain-navy focus-visible:ring-offset-2 disabled:opacity-60 cursor-pointer"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                <span>Submitting Enquiry...</span>
              </>
            ) : (
              <>
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>Submit BBA Enquiry</span>
              </>
            )}
          </button>

          <p className="flex items-center justify-center gap-2 pt-1 text-xs text-slate-500">
            <PhoneCall className="h-3.5 w-3.5 text-jain-blue" aria-hidden="true" />
            <span className="font-tabular">
              Direct Admissions Helpline: {institution.admissionsPhones.join(' · ')}
            </span>
          </p>
        </form>
      )}
    </div>
  );
}
