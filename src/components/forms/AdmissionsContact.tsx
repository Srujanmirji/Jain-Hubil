import Link from 'next/link';
import type { InstitutionSettings } from '@/types/database';

export function AdmissionsContact({ institution }: { institution: InstitutionSettings }) {
  const phone = institution.admissionsPhones[0];
  return phone ? (
    <a className="underline underline-offset-2" href={`tel:${phone.replace(/[^+0-9]/g, '')}`}>
      Call admissions at {phone}
    </a>
  ) : (
    <Link className="underline underline-offset-2" href="/contact">Contact admissions</Link>
  );
}
