import Link from 'next/link';
import type { InstitutionSettings } from '@/types/database';
import { utilityLinks } from './navigation';

export function TopUtilityBar({ institution }: { institution: InstitutionSettings }) {
  const [disclosure, grievance, antiRagging, contact] = utilityLinks;
  return (
    <nav className="jgi-utility" aria-label="Institutional information">
      <div className="jgi-wrap">
        {[disclosure, grievance, antiRagging].map(([label, href]) => <Link key={href} href={href}>{label}</Link>)}
        <a href={institution.aicteFeedbackUrl || 'https://www.aicte-india.org/feedback/'}>AICTE Feedback</a>
        <Link href={contact[1]}>{contact[0]}</Link>
      </div>
    </nav>
  );
}
