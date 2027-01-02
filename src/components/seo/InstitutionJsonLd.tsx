import type { InstitutionSettings } from '@/types/database';

interface InstitutionJsonLdProps {
  institution: InstitutionSettings;
}

export function InstitutionJsonLd({ institution }: InstitutionJsonLdProps) {
  const baseUrl = institution.website?.trim() || 'https://hbl.jaincollege.ac.in';
  const normalizedUrl = baseUrl.replace(/\/$/, '');

  const schema = {
    '@context': 'https://schema.org',
    '@type': 'CollegeOrUniversity',
    name: `${institution.name} — BBA`,
    alternateName: institution.shortName || 'JAIN Hubballi BBA',
    url: normalizedUrl,
    logo: `${normalizedUrl}/images/brand/favicon.png`,
    description:
      'JAIN College, Hubballi (Jain Group of Institutions) — Exclusive Bachelor of Business Administration (BBA) campus, Hubballi, affiliated to Karnatak University, Dharwad.',
    telephone: institution.landline,
    email: institution.emails[0] ?? 'info.hbl@jaincollege.ac.in',
    address: {
      '@type': 'PostalAddress',
      streetAddress: institution.address,
      addressLocality: institution.city || 'Hubballi',
      addressRegion: institution.state || 'Karnataka',
      postalCode: institution.pincode || '580029',
      addressCountry: 'IN',
    },
    parentOrganization: {
      '@type': 'Organization',
      name: institution.trustName,
    },
    memberOf: {
      '@type': 'CollegeOrUniversity',
      name: institution.affiliation,
    },
    department: {
      '@type': 'EducationalOrganization',
      name: 'Department of Bachelor of Business Administration (BBA)',
      url: `${normalizedUrl}/bba`,
    },
  };

  const json = JSON.stringify(schema).replace(/</g, '\\u003c');

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
