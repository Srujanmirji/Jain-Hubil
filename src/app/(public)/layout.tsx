import type { ReactNode } from 'react';
import { getSiteSettings } from '@/lib/data';
import { SiteShell } from '@/components/layout/SiteShell';

export default async function PublicLayout({
  children,
}: Readonly<{
  children: ReactNode;
}>) {
  const settings = await getSiteSettings();

  return <SiteShell settings={settings}>{children}</SiteShell>;
}
