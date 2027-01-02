import type { Metadata } from 'next';
import { PublicPageHeader } from '@/components/layout/PublicPageHeader';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Website Privacy',
  description:
    'How JAIN College, Hubballi uses information submitted through this website.',
};

export default function PrivacyPage() {
  return (
    <>
      <PublicPageHeader
        variant="minimal"
        title="Website privacy"
        eyebrow="Policy"
        description="How JAIN College, Hubballi uses information submitted through this website."
      />
      <div className="jgi-wrap jgi-interior-section jgi-prose space-y-8">
        <section>
          <h2>Admissions and contact enquiries</h2>
          <p>
            The enquiry form asks for contact details so the college can
            respond. Depending on the form, it may also ask about your education
            or city.
          </p>
        </section>
        <section>
          <h2>Grievances</h2>
          <p>
            The grievance portal collects the details of your report and any
            attachment you choose to provide. The Student Grievance Redressal
            Committee can review the report and its files. The public tracker
            shows the status and any resolution note. Keep the reference number
            private, and remove identifying details from the report and files
            if you submit anonymously.
          </p>
          <Link className="jgi-text-link" href="/grievance">
            View grievance confidentiality guidance
          </Link>
        </section>
        <section>
          <h2>Privacy questions</h2>
          <p>
            Contact the college office if you have a question about information
            you submitted through this site.
          </p>
          <Link className="jgi-text-link" href="/contact">
            Contact the college
          </Link>
        </section>
      </div>
    </>
  );
}
