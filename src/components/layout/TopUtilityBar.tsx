import Link from 'next/link';
import { MapPin } from 'lucide-react';
import type { InstitutionSettings } from '@/types/database';
import { utilityLinks } from './navigation';

export function TopUtilityBar({ institution }: { institution: InstitutionSettings }) {
  const [disclosure, grievance, antiRagging, contact] = utilityLinks;
  return (
    <nav className="jgi-utility" aria-label="Institutional information">
      <div className="jgi-wrap jgi-utility-inner">
        <span className="jgi-utility-location">
          <MapPin size={13} aria-hidden="true" />
          <span>Vidyanagar Campus, Hubli</span>
        </span>
        <div className="jgi-utility-links">
          {[disclosure, grievance, antiRagging].map(([label, href], index) => (
            <Link key={href} href={href} aria-label={label}>
              <span className="jgi-utility-desktop">{label}</span>
              <span className="jgi-utility-mobile">{['Disclosure', 'Grievance', 'Anti-ragging'][index]}</span>
            </Link>
          ))}
          <a className="jgi-utility-desktop" href={institution.aicteFeedbackUrl || 'https://www.aicte-india.org/feedback/'}>AICTE Feedback</a>
          <Link className="jgi-utility-desktop" href={contact[1]}>{contact[0]}</Link>
        </div>
      </div>
    </nav>
  );
}
