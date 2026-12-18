import Link from 'next/link';
import { ChevronRight } from 'lucide-react';
import type { ReactNode } from 'react';

export function Breadcrumbs({ current, parent }: { current: string; parent?: { href: string; label: string } }) {
  return (
    <nav aria-label="Breadcrumb" className="jgi-breadcrumb">
      <ol>
        <li><Link href="/">Home</Link></li>
        {parent && <li><ChevronRight size={14} aria-hidden="true" /><Link href={parent.href}>{parent.label}</Link></li>}
        <li><ChevronRight size={14} aria-hidden="true" /><span aria-current="page">{current}</span></li>
      </ol>
    </nav>
  );
}

export function PublicPageHeader({ title, shortTitle = title, description, actions, id, parent }: {
  title: string;
  shortTitle?: string;
  description?: ReactNode;
  actions?: ReactNode;
  id?: string;
  parent?: { href: string; label: string };
}) {
  return (
    <header className="jgi-inner-header" id={id}>
      <div className="jgi-wrap">
        <Breadcrumbs current={shortTitle} parent={parent} />
        <div className="jgi-inner-heading">
          <div>
            <h1 className="jgi-page-title">{title}</h1>
            {description && <p>{description}</p>}
          </div>
          {actions && <div className="jgi-page-actions">{actions}</div>}
        </div>
      </div>
    </header>
  );
}
