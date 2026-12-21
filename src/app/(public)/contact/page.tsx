import type { Metadata } from 'next';
import { Clock, Mail, MapPin, Phone } from 'lucide-react';
import { PublicPageHeader } from '@/components/layout/PublicPageHeader';
import { getSiteSettings } from '@/lib/data';
import { EnquiryForm } from '@/components/forms/EnquiryForm';
import { CampusLocationMap } from '@/components/contact/CampusLocationMap';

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
      <PublicPageHeader
        variant="split"
        title={`Contact ${institution.name}`}
        shortTitle="Contact"
        eyebrow="Vidyanagar BBA Campus"
        description="Visit our campus behind KIMS Hospital in Vidyanagar, call the admissions desk, or send an enquiry online."
        actions={
          <>
            <a className="jgi-button" href="#contact-enquiry">Send an enquiry</a>
            <a className="jgi-text-link" href="#campus-map">
              Campus map <MapPin size={18} aria-hidden="true" />
            </a>
          </>
        }
        aside={
          <div className="border border-jain-powder/20 bg-jain-secondary p-6 text-white">
            <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-jain-powder">
              Direct Admissions Desk
            </p>
            <div className="mt-4 space-y-3 text-sm">
              <div className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-jain-cta" aria-hidden="true" />
                <div className="flex flex-wrap gap-x-3 gap-y-0.5 font-bold">
                  {institution.admissionsPhones.map((phone) => (
                    <a
                      key={phone}
                      href={`tel:${phone.replace(/\s+/g, '')}`}
                      className="text-white hover:text-jain-cta hover:underline"
                    >
                      {phone}
                    </a>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-2.5">
                <Mail className="mt-0.5 h-4 w-4 shrink-0 text-jain-cta" aria-hidden="true" />
                <a
                  href={`mailto:${institution.emails[0]}`}
                  className="text-jain-bone hover:text-jain-cta hover:underline"
                >
                  {institution.emails[0]}
                </a>
              </div>
              <div className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-jain-powder" aria-hidden="true" />
                <span className="text-jain-bone/85">{institution.visitingHours}</span>
              </div>
            </div>
          </div>
        }
      />

      {/* Contact Details + Map + Enquiry Form */}
      <section className="jgi-interior-section" aria-labelledby="contact-details-heading">
        <div className="jgi-wrap">
          <h2 id="contact-details-heading" className="sr-only">
            Visit or call the Vidyanagar campus
          </h2>

          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Contact Details & Interactive Map */}
            <div className="jgi-contact-details lg:col-span-5">
              <div className="border border-jain-border bg-white p-6">
                <h3 className="font-sans text-2xl font-extrabold text-jain-navy">
                  {institution.campusName}
                </h3>

                <dl className="mt-5 space-y-4 text-sm text-jain-ink">
                  <div className="border-b border-jain-border pb-3">
                    <dt className="text-xs font-bold uppercase tracking-wider text-jain-muted">
                      Campus Address
                    </dt>
                    <dd className="mt-0.5 font-medium text-jain-ink">{institution.address}</dd>
                  </div>

                  <div className="border-b border-jain-border pb-3">
                    <dt className="text-xs font-bold uppercase tracking-wider text-jain-muted">
                      Office Landline
                    </dt>
                    <dd className="mt-0.5 font-semibold text-jain-navy">
                      {institution.landline}
                    </dd>
                  </div>

                  <div className="border-b border-jain-border pb-3">
                    <dt className="text-xs font-bold uppercase tracking-wider text-jain-muted">
                      BBA Admissions Mobile
                    </dt>
                    <dd className="mt-0.5 flex flex-wrap gap-x-4 gap-y-1 font-semibold text-jain-navy">
                      {institution.admissionsPhones.map((phone) => (
                        <a
                          key={phone}
                          href={`tel:${phone.replace(/\s+/g, '')}`}
                          className="hover:text-jain-royal hover:underline"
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

                  <div>
                    <dt className="text-xs font-bold uppercase tracking-wider text-jain-muted">
                      Visiting Hours
                    </dt>
                    <dd className="mt-0.5 font-medium text-jain-ink">
                      {institution.visitingHours}
                    </dd>
                  </div>
                </dl>
              </div>

              <CampusLocationMap
                address={institution.address}
                campusName={institution.campusName}
                mapEmbedUrl={institution.mapEmbedUrl}
              />
            </div>

            {/* Right Embedded Enquiry Form */}
            <div id="contact-enquiry" className="lg:col-span-7">
              <EnquiryForm
                institution={institution}
                heading="Send an enquiry"
                subheading="Use this form for campus visits and questions about BBA admissions."
                idPrefix="contact-enquiry"
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
