import type { Metadata } from 'next';
import { Clock, Mail, MapPin, Phone, PhoneCall } from 'lucide-react';
import { getSiteSettings } from '@/lib/data';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { Reveal } from '@/components/motion/Reveal';

export const metadata: Metadata = {
  title: 'Contact Us — Vidyanagar BBA Campus, Hubli',
  description:
    'Contact JAIN College, Hubli (Vidyanagar BBA Campus) at Suvidha Plaza, Bailappanavar Nagar, Behind KIMS, Hubli – 580029. View admissions phones, emails, map, and enquiry form.',
};

export default async function ContactPage() {
  const settings = await getSiteSettings();
  const { institution } = settings;

  return (
    <>
      {/* Deep Navy Editorial Header */}
      <section className="relative overflow-hidden bg-jain-navy py-16 text-white lg:py-20">
        <div
          className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-jain-bright/25 blur-3xl"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal direction="down" distance={14}>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-cta">
              {institution.campusName}
            </p>
            <h1 className="mt-3 font-serif text-4xl font-bold leading-tight text-white sm:text-5xl">
              Contact {institution.name}
            </h1>
            <p className="mt-4 max-w-3xl text-base leading-relaxed text-blue-100/90 sm:text-lg">
              Visit our Vidyanagar BBA campus behind KIMS or reach our admissions counsellors and
              office desk directly.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact Details + Enquiry Form */}
      <section className="bg-slate-50 py-16 lg:py-20" aria-labelledby="contact-details-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="contact-details-heading" className="sr-only">
            Campus Address, Phone Numbers, Emails, and Enquiry Form
          </h2>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Contact Cards & Map */}
            <div className="space-y-6 lg:col-span-6">
              <div className="rounded-2xl border border-jain-blue/15 bg-white p-6 shadow-xs sm:p-8">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-jain-blue">
                  Official Campus Coordinates
                </p>
                <h3 className="mt-1 font-serif text-2xl font-bold text-jain-navy">
                  {institution.campusName}
                </h3>

                <dl className="mt-6 space-y-5 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-jain-ice text-jain-royal">
                      <MapPin className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Campus Address
                      </dt>
                      <dd className="mt-0.5 font-medium text-slate-800">{institution.address}</dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-jain-ice text-jain-royal">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Office Landline
                      </dt>
                      <dd className="mt-0.5 font-tabular font-semibold text-jain-navy">
                        {institution.landline}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-jain-ice text-jain-royal">
                      <PhoneCall className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        BBA Admissions Mobile
                      </dt>
                      <dd className="mt-0.5 flex flex-wrap gap-x-4 gap-y-1 font-tabular font-semibold text-jain-navy">
                        {institution.admissionsPhones.map((phone) => (
                          <a
                            key={phone}
                            href={`tel:${phone.replace(/\s+/g, '')}`}
                            className="hover:text-jain-blue hover:underline"
                          >
                            {phone}
                          </a>
                        ))}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-jain-ice text-jain-royal">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Official Emails
                      </dt>
                      <dd className="mt-0.5 flex flex-col gap-1 font-medium text-jain-royal">
                        {institution.emails.map((email) => (
                          <a
                            key={email}
                            href={`mailto:${email}`}
                            className="hover:underline"
                          >
                            {email}
                          </a>
                        ))}
                      </dd>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-jain-ice text-jain-royal">
                      <Clock className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div>
                      <dt className="text-xs font-bold uppercase tracking-wider text-slate-400">
                        Visiting Hours
                      </dt>
                      <dd className="mt-0.5 font-medium text-slate-800">
                        {institution.visitingHours}
                      </dd>
                    </div>
                  </div>
                </dl>
              </div>

              {/* Google Maps Embed */}
              <div className="overflow-hidden rounded-2xl border border-jain-blue/15 bg-white shadow-xs">
                <div className="border-b border-slate-100 px-5 py-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-jain-navy">
                    Campus Location Map — Vidyanagar, Hubli
                  </p>
                </div>
                <div className="aspect-[16/10] w-full">
                  <iframe
                    src={institution.mapEmbedUrl}
                    title="JAIN College Hubli Vidyanagar BBA Campus Map"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
              </div>
            </div>

            {/* Right Embedded Enquiry Form */}
            <div className="lg:col-span-6">
              <EnquiryForm
                institution={institution}
                heading="Send Us a Message or BBA Enquiry"
                subheading="Looking for campus visit scheduling, BBA admissions counselling, or general institutional information? Write to us below."
                idPrefix="contact-enquiry"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
