'use client';

import { createContext, useCallback, useContext, useState, type ReactNode } from 'react';
import type { SiteSettingsMap } from '@/types/database';
import { TopUtilityBar } from './TopUtilityBar';
import { MainNavbar } from './MainNavbar';
import { MegaMenuOverlay } from './MegaMenuOverlay';
import { Footer } from './Footer';
import { AccessibilityToolbar } from './AccessibilityToolbar';
import { EnquiryDrawer } from './EnquiryDrawer';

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
  transparentOnHero?: boolean;
}

export function SiteShell({ settings, children, transparentOnHero }: SiteShellProps) {
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isEnquiryOpen, setIsEnquiryOpen] = useState(false);

  const openEnquiryDrawer = useCallback(() => {
    setIsMegaMenuOpen(false);
    setIsEnquiryOpen(true);
  }, []);

  const closeEnquiryDrawer = useCallback(() => {
    setIsEnquiryOpen(false);
  }, []);

  const openMegaMenu = useCallback(() => {
    setIsEnquiryOpen(false);
    setIsMegaMenuOpen(true);
  }, []);

  const closeMegaMenu = useCallback(() => {
    setIsMegaMenuOpen(false);
  }, []);

  return (
    <EnquiryDrawerContext.Provider value={{ openEnquiryDrawer, closeEnquiryDrawer }}>
      <div className="flex min-h-screen flex-col">
        <TopUtilityBar
          institution={settings.institution}
          onApplyClick={openEnquiryDrawer}
        />

        <MainNavbar
          transparentOnHero={transparentOnHero}
          isMegaMenuOpen={isMegaMenuOpen}
          onOpenMenu={openMegaMenu}
        />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer
          institution={settings.institution}
          onApplyClick={openEnquiryDrawer}
        />

        <MegaMenuOverlay
          isOpen={isMegaMenuOpen}
          onClose={closeMegaMenu}
          onApplyClick={openEnquiryDrawer}
          institution={settings.institution}
        />

        <EnquiryDrawer
          isOpen={isEnquiryOpen}
          onClose={closeEnquiryDrawer}
          institution={settings.institution}
        />

        <AccessibilityToolbar />
      </div>
    </EnquiryDrawerContext.Provider>
  );
}
