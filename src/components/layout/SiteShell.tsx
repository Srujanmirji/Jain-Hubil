'use client';

import { usePathname } from 'next/navigation';
import {
  createContext,
  useCallback,
  useContext,
  useState,
  type ReactNode,
} from 'react';
import type { SiteSettingsMap } from '@/types/database';
import { TopUtilityBar } from './TopUtilityBar';
import { MainNavbar } from './MainNavbar';
import { Footer } from './Footer';
import { EnquiryDrawer } from './EnquiryDrawer';
import { MobileAdmissionsBar } from './MobileAdmissionsBar';

interface EnquiryDrawerContextValue {
  openEnquiryDrawer: () => void;
  closeEnquiryDrawer: () => void;
}

const EnquiryDrawerContext = createContext<EnquiryDrawerContextValue>({
  openEnquiryDrawer: () => {},
  closeEnquiryDrawer: () => {},
});

export function useEnquiryDrawer(): EnquiryDrawerContextValue {
  return useContext(EnquiryDrawerContext);
}

export interface SiteShellProps {
  settings: SiteSettingsMap;
  children: ReactNode;
}

export function SiteShell({ settings, children }: SiteShellProps) {
  const isInterior = usePathname() !== '/';
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  const openEnquiryDrawer = useCallback(() => {
    setIsEnquiryOpen(true);
  }, []);

  const closeEnquiryDrawer = useCallback(() => {
    setIsEnquiryOpen(false);
  }, []);

  return (
    <EnquiryDrawerContext.Provider
      value={{ openEnquiryDrawer, closeEnquiryDrawer }}
    >
      <div className="jgi-site flex min-h-screen flex-col" data-interior={isInterior || undefined}>
        <TopUtilityBar institution={settings.institution} />
        <MainNavbar
          onApplyClick={openEnquiryDrawer}
          brochureUrl={settings.institution.brochureUrl}
        />

        {children}

        <Footer
          institution={settings.institution}
          onApplyClick={openEnquiryDrawer}
        />

        <EnquiryDrawer
          isOpen={isEnquiryOpen}
          onClose={closeEnquiryDrawer}
          institution={settings.institution}
        />

        <MobileAdmissionsBar
          institution={settings.institution}
          onApplyClick={openEnquiryDrawer}
          hidden={isEnquiryOpen}
        />
      </div>
    </EnquiryDrawerContext.Provider>
  );
}
