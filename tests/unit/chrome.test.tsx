import React from 'react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { SEED_DATA } from '@/data/seed';
import { TopUtilityBar } from '@/components/layout/TopUtilityBar';
import { MainNavbar } from '@/components/layout/MainNavbar';
import { MegaMenuOverlay } from '@/components/layout/MegaMenuOverlay';
import { Footer } from '@/components/layout/Footer';
import { AccessibilityToolbar } from '@/components/layout/AccessibilityToolbar';
import { EnquiryDrawer } from '@/components/layout/EnquiryDrawer';
import { SiteShell } from '@/components/layout/SiteShell';
import { Reveal } from '@/components/motion/Reveal';
import { StaggerGrid, StaggerItem } from '@/components/motion/StaggerGrid';
import { AnimatedCounter } from '@/components/motion/AnimatedCounter';
import { InfiniteMarquee } from '@/components/motion/InfiniteMarquee';

vi.mock('next/navigation', () => ({
  usePathname: () => '/',
}));

const institution = SEED_DATA.siteSettings.institution;

describe('JAIN Hubli Layout Chrome & Accessibility', () => {
  beforeEach(() => {
    document.documentElement.className = '';
    window.localStorage.clear();
  });

  describe('TopUtilityBar', () => {
    it('renders all required AICTE and statutory 1-click links', () => {
      const onApplyClick = vi.fn();
      render(<TopUtilityBar institution={institution} onApplyClick={onApplyClick} />);

      const disclosureLink = screen.getByRole('link', { name: /AICTE Mandatory Disclosure/i });
      expect(disclosureLink).toHaveAttribute('href', '/mandatory-disclosure');

      const grievanceLink = screen.getByRole('link', { name: /Online Grievance/i });
      expect(grievanceLink).toHaveAttribute('href', '/grievance');

      const helplineLink = screen.getByRole('link', { name: /1800-180-5522/i });
      expect(helplineLink).toHaveAttribute('href', 'tel:18001805522');

      const feedbackLink = screen.getByRole('link', { name: /AICTE Feedback/i });
      expect(feedbackLink).toHaveAttribute('href', 'https://www.aicte-india.org/feedback/');
      expect(feedbackLink).toHaveAttribute('target', '_blank');
      expect(feedbackLink).toHaveAttribute('rel', expect.stringContaining('noopener'));

      const applyBtn = screen.getByRole('button', { name: /Apply Now/i });
      fireEvent.click(applyBtn);
      expect(onApplyClick).toHaveBeenCalledTimes(1);
    });
  });

  describe('MainNavbar & MegaMenuOverlay', () => {
    it('renders exactly 6 top-level navigation links in order', () => {
      const onOpenMenu = vi.fn();
      render(<MainNavbar isMegaMenuOpen={false} onOpenMenu={onOpenMenu} />);

      const primaryNav = screen.getByRole('navigation', { name: /Primary navigation/i });
      const links = within(primaryNav).getAllByRole('link');

      expect(links).toHaveLength(6);
      expect(links.map((el) => el.textContent?.trim())).toEqual([
        'About',
        'BBA Programme',
        'Faculty',
        'Placements',
        'Campus Life',
        'Admissions',
      ]);
      expect(links.map((el) => el.getAttribute('href'))).toEqual([
        '/about',
        '/bba',
        '/faculty',
        '/placements',
        '/campus-life',
        '/admissions',
      ]);

      const menuBtn = screen.getByRole('button', { name: /Menu/i });
      fireEvent.click(menuBtn);
      expect(onOpenMenu).toHaveBeenCalledTimes(1);
    });

    it('opens MegaMenuOverlay on Menu click and closes on Escape', () => {
      render(
        <SiteShell settings={SEED_DATA.siteSettings}>
          <div>Page Body</div>
        </SiteShell>,
      );

      expect(screen.queryByRole('dialog', { name: /Site navigation menu/i })).not.toBeInTheDocument();

      fireEvent.click(screen.getByRole('button', { name: /Menu/i }));
      const dialog = screen.getByRole('dialog', { name: /Site navigation menu/i });
      expect(dialog).toBeInTheDocument();
      const disclosureLinks = within(dialog).getAllByRole('link', { name: /Mandatory Disclosure/i });
      expect(disclosureLinks.length).toBeGreaterThanOrEqual(1);
      expect(disclosureLinks[0]).toHaveAttribute('href', '/mandatory-disclosure');

      fireEvent.keyDown(document, { key: 'Escape' });
      expect(screen.queryByRole('dialog', { name: /Site navigation menu/i })).not.toBeInTheDocument();
    });

    it('renders MegaMenuOverlay quick-access compliance tiles when open', () => {
      const onClose = vi.fn();
      render(
        <MegaMenuOverlay
          isOpen={true}
          onClose={onClose}
          institution={institution}
        />,
      );

      const dialog = screen.getByRole('dialog', { name: /Site navigation menu/i });
      expect(within(dialog).getByRole('link', { name: /Online Grievance/i })).toHaveAttribute(
        'href',
        '/grievance',
      );
      expect(within(dialog).getByRole('link', { name: /AICTE Feedback/i })).toHaveAttribute(
        'href',
        'https://www.aicte-india.org/feedback/',
      );

      const hrefs = within(dialog)
        .getAllByRole('link')
        .map((el) => el.getAttribute('href'));
      expect(hrefs).toContain('/committees');
      expect(hrefs).toContain('/committees#anti-ragging');
      expect(hrefs).toContain('/committees#sgrc');
      expect(hrefs).toContain('/committees#icc');
      expect(hrefs).toContain('/committees#sc-st-cell');
      expect(hrefs).toContain('/committees#iqac');
      expect(hrefs).toContain('/mandatory-disclosure');
      expect(hrefs).toContain('/mandatory-disclosure#document-vault');
      expect(hrefs).toContain('/grievance');
      expect(hrefs).toContain('/bba#veps');
      expect(hrefs).toContain('/campus-life#infrastructure');
      expect(hrefs).toContain('/campus-life#gallery');
      expect(hrefs).toContain('/#notices');
      expect(hrefs).toContain('/admissions#fees');
    });

    it('focuses the single visible close button on open and traps Tab/Shift+Tab', () => {
      const onClose = vi.fn();
      render(
        <MegaMenuOverlay
          isOpen={true}
          onClose={onClose}
          institution={institution}
        />,
      );

      const dialog = screen.getByRole('dialog', { name: /Site navigation menu/i });
      const closeButtons = within(dialog).getAllByRole('button', {
        name: /Close navigation menu/i,
      });
      expect(closeButtons).toHaveLength(1);

      const closeBtn = closeButtons[0];
      expect(document.activeElement).toBe(closeBtn);

      // Shift+Tab from first focusable element wraps to last focusable element
      const focusables = dialog.querySelectorAll<HTMLElement>(
        'a[href], button:not([disabled])',
      );
      const lastFocusable = focusables[focusables.length - 1];

      fireEvent.keyDown(document, { key: 'Tab', shiftKey: true });
      expect(document.activeElement).toBe(lastFocusable);

      // Tab from last focusable element wraps back to first focusable element (close button)
      fireEvent.keyDown(document, { key: 'Tab', shiftKey: false });
      expect(document.activeElement).toBe(closeBtn);
    });
  });

  describe('Footer', () => {
    it('renders AICTE & Statutory Info column and Vidyanagar campus contact details', () => {
      render(<Footer institution={institution} />);

      const footer = screen.getByRole('contentinfo');
      expect(within(footer).getByRole('heading', { name: /AICTE & Statutory Info/i })).toBeInTheDocument();

      const expectedStatutoryLinks = [
        'Mandatory Disclosure',
        'AICTE Approvals / EoA',
        'Anti-Ragging',
        'SGRC & Ombudsman',
        'ICC',
        'SC/ST Cell',
        'IQAC',
        'Fee Refund Policy',
        'Academic Calendar',
      ];

      for (const label of expectedStatutoryLinks) {
        const matches = within(footer).getAllByRole('link', { name: new RegExp(label, 'i') });
        expect(matches.length).toBeGreaterThanOrEqual(1);
      }

      const footerHrefs = within(footer)
        .getAllByRole('link')
        .map((el) => el.getAttribute('href'));
      expect(footerHrefs).toContain('/mandatory-disclosure');
      expect(footerHrefs).toContain('/mandatory-disclosure#document-vault');
      expect(footerHrefs).toContain('/committees#anti-ragging');
      expect(footerHrefs).toContain('/committees#sgrc');
      expect(footerHrefs).toContain('/committees#icc');
      expect(footerHrefs).toContain('/committees#sc-st-cell');
      expect(footerHrefs).toContain('/committees#iqac');
      expect(footerHrefs).toContain('/admissions#fees');
      expect(footerHrefs).toContain('/admissions#brochure-calendar');
      expect(footerHrefs).toContain('/grievance');

      expect(within(footer).getByText(/Vidyanagar BBA Campus/i)).toBeInTheDocument();
      expect(within(footer).getByText(/Suvidha Plaza/i)).toBeInTheDocument();
    });
  });

  describe('AccessibilityToolbar', () => {
    it('toggles high-contrast, font-size scaling, and focus-highlight classes on documentElement', () => {
      render(<AccessibilityToolbar defaultOpen={true} />);

      const increaseBtn = screen.getByRole('button', { name: /Increase font size/i });
      const decreaseBtn = screen.getByRole('button', { name: /Decrease font size/i });
      const resetFontBtn = screen.getByRole('button', { name: /Default font size/i });
      const contrastBtn = screen.getByRole('button', { name: /High Contrast/i });
      const focusBtn = screen.getByRole('button', { name: /Focus Highlight/i });

      fireEvent.click(increaseBtn);
      expect(document.documentElement.classList.contains('font-scale-lg')).toBe(true);

      fireEvent.click(increaseBtn);
      expect(document.documentElement.classList.contains('font-scale-xl')).toBe(true);

      fireEvent.click(resetFontBtn);
      expect(document.documentElement.classList.contains('font-scale-md')).toBe(true);

      fireEvent.click(decreaseBtn);
      expect(document.documentElement.classList.contains('font-scale-sm')).toBe(true);

      fireEvent.click(contrastBtn);
      expect(document.documentElement.classList.contains('high-contrast')).toBe(true);

      fireEvent.click(contrastBtn);
      expect(document.documentElement.classList.contains('high-contrast')).toBe(false);

      fireEvent.click(focusBtn);
      expect(document.documentElement.classList.contains('focus-highlight')).toBe(true);
    });
  });

  describe('EnquiryDrawer & SiteShell', () => {
    it('does not auto-open EnquiryDrawer on load, opens via Apply Now, and closes on Escape', () => {
      render(
        <SiteShell settings={SEED_DATA.siteSettings}>
          <h1>BBA Home</h1>
        </SiteShell>,
      );

      expect(screen.queryByRole('dialog', { name: /BBA Admissions Enquiry/i })).not.toBeInTheDocument();

      const applyButtons = screen.getAllByRole('button', { name: /Apply Now/i });
      fireEvent.click(applyButtons[0]);

      expect(screen.getByRole('dialog', { name: /BBA Admissions Enquiry/i })).toBeInTheDocument();

      fireEvent.keyDown(document, { key: 'Escape' });
      expect(screen.queryByRole('dialog', { name: /BBA Admissions Enquiry/i })).not.toBeInTheDocument();
    });

    it('validates required fields inside EnquiryDrawer before submitting', () => {
      render(<EnquiryDrawer isOpen={true} onClose={vi.fn()} institution={institution} />);

      const submitBtn = screen.getByRole('button', { name: /Submit Enquiry/i });
      fireEvent.click(submitBtn);

      expect(screen.getByRole('alert')).toBeInTheDocument();
    });
  });

  describe('Motion Primitives', () => {
    it('renders Reveal, StaggerGrid, AnimatedCounter, and InfiniteMarquee cleanly', () => {
      render(
        <div>
          <Reveal>
            <p>Revealed Content</p>
          </Reveal>
          <StaggerGrid>
            <StaggerItem>
              <span>Item One</span>
            </StaggerItem>
          </StaggerGrid>
          <AnimatedCounter value={60} suffix="+" />
          <InfiniteMarquee>
            <span>TCS</span>
            <span>Infosys</span>
          </InfiniteMarquee>
        </div>,
      );

      expect(screen.getByText('Revealed Content')).toBeInTheDocument();
      expect(screen.getByText('Item One')).toBeInTheDocument();
      expect(screen.getByText(/60\+/)).toBeInTheDocument();
      expect(screen.getAllByText('TCS').length).toBeGreaterThanOrEqual(1);
    });
  });
});
