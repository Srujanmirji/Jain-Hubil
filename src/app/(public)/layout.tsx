import type { ReactNode } from 'react';
import { getSiteSettings } from '@/lib/data';
import { SiteShell } from '@/components/layout/SiteShell';
import { InstitutionJsonLd } from '@/components/seo/InstitutionJsonLd';

export default async function PublicLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const settings = await getSiteSettings();

  return (
    <>
      <InstitutionJsonLd institution={settings.institution} />
      <SiteShell settings={settings}>
        <main id="main-content" tabIndex={-1} className="jgi-public flex-1">
          {children}
        </main>
      </SiteShell>
    </>
  );
}
