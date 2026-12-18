import type { Metadata } from 'next';
import { MapPin } from 'lucide-react';
import { PublicPageHeader } from '@/components/layout/PublicPageHeader';
import { getSiteSettings } from '@/lib/data';
import { EnquiryForm } from '@/components/forms/EnquiryForm';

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
      <PublicPageHeader title={`Contact ${institution.name}`} shortTitle="Contact" actions={<><a className="jgi-button" href="#contact-enquiry">Send an enquiry</a><a className="jgi-text-link" href="#campus-map">Campus map <MapPin size={18} aria-hidden="true" /></a></>} />

      {/* Contact Details + Enquiry Form */}
      <section className="jgi-interior-section" aria-labelledby="contact-details-heading">
        <div className="jgi-wrap">
          <h2 id="contact-details-heading" className="sr-only">
            Campus Address, Phone Numbers, Emails, and Enquiry Form
          </h2>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Contact Cards & Map */}
            <div className="jgi-contact-details lg:col-span-5">
              <div className="bg-white">

                <h3 className="mt-1 font-serif text-2xl font-bold text-jain-navy">
                  {institution.campusName}
                </h3>

                <dl className="mt-6 space-y-5 text-sm text-slate-700">
                  <div className="border-b border-jain-border pb-3">
                      <dt className="text-xs font-bold uppercase tracking-wider text-jain-muted">
                        Campus Address
                      </dt>
                      <dd className="mt-0.5 font-medium text-slate-800">{institution.address}</dd>
                  </div>

                  <div className="border-b border-jain-border pb-3">
                      <dt className="text-xs font-bold uppercase tracking-wider text-jain-muted">
                        Office Landline
                      </dt>
                      <dd className="mt-0.5 font-tabular font-semibold text-jain-navy">
                        {institution.landline}
                      </dd>
                  </div>

                  <div className="border-b border-jain-border pb-3">
                      <dt className="text-xs font-bold uppercase tracking-wider text-jain-muted">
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

                  <div className="border-b border-jain-border pb-3">
                      <dt className="text-xs font-bold uppercase tracking-wider text-jain-muted">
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

                  <div className="border-b border-jain-border pb-3">
                      <dt className="text-xs font-bold uppercase tracking-wider text-jain-muted">
                        Visiting Hours
                      </dt>
                      <dd className="mt-0.5 font-medium text-slate-800">
                        {institution.visitingHours}
                      </dd>
                  </div>
                </dl>
              </div>

              {/* Google Maps Embed */}
              <div id="campus-map" />
              <div className="overflow-hidden border border-jain-blue/15 bg-white ">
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
            <div id="contact-enquiry" className="lg:col-span-7">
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
