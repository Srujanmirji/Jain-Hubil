import React from 'react';
import { describe, it, expect, beforeEach, vi } from 'vitest';
import { render, screen, fireEvent, within } from '@testing-library/react';
import { SEED_DATA } from '@/data/seed';
import { TopUtilityBar } from '@/components/layout/TopUtilityBar';
import { MainNavbar } from '@/components/layout/MainNavbar';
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

describe('JAIN Hubballi Layout Chrome & Accessibility', () => {
  beforeEach(() => {
    document.documentElement.className = '';
    window.localStorage.clear();
  });

  describe('Institutional navigation', () => {
    it('links to disclosure, grievance, anti-ragging, feedback and contact', () => {
      render(<TopUtilityBar institution={institution} />);
      const expected = [
        ['AICTE Mandatory Disclosure', '/mandatory-disclosure'],
        ['Online Grievance', '/grievance'],
        ['Anti-Ragging', '/committees#anti-ragging'],
        ['AICTE Feedback', institution.aicteFeedbackUrl],
        ['Contact Us', '/contact'],
      ];
      for (const [name, href] of expected) {
        expect(screen.getByRole('link', { name })).toHaveAttribute('href', href);
      }
    });

    it('opens the Programs dropdown and restores focus on Escape', () => {
      render(<MainNavbar onApplyClick={vi.fn()} brochureUrl={institution.brochureUrl} />);
      const nav = screen.getByRole('navigation', { name: 'Primary navigation' });
      expect(within(nav).getAllByRole('button').map((button) => button.textContent?.trim())).toEqual([
        'About', 'Programs', 'Admissions', 'Students Corner', 'Placements', 'Innovation', 'Faculty & Research', 'Academics', 'Compliance', 'Contact',
      ]);
      const bba = within(nav).getByRole('button', { name: 'Programs' });
      fireEvent.click(bba);
      expect(bba).toHaveAttribute('aria-expanded', 'true');
      expect(screen.getByRole('link', { name: 'Semester-wise Curriculum' })).toHaveAttribute('href', '/bba#curriculum');
      fireEvent.keyDown(bba, { key: 'Escape' });
      expect(bba).toHaveAttribute('aria-expanded', 'false');
      expect(bba).toHaveFocus();
    });

    it('lists the About links in order', () => {
      render(<MainNavbar onApplyClick={vi.fn()} brochureUrl={institution.brochureUrl} />);
      fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
      const mobile = screen.getByRole('navigation', { name: 'Mobile navigation' });
      const about = within(mobile).getByRole('button', { name: 'About' });
      fireEvent.click(about);
      const panel = document.getElementById(about.getAttribute('aria-controls')!)!;
      const labels = within(panel).getAllByRole('link').map((link) => link.textContent);
      expect(labels).toEqual([
        'Institutional Overview',
        'Jain Group of Institutions',
        'Vision and Mission',
        'JAIN College Hubballi Overview',
        'Chairman’s Message',
        'Director’s Message',
        'Affiliations and Approvals',
      ]);
      expect(labels).not.toContain('Infrastructure');
    });

    it('expands and closes the mobile navigation', () => {
      render(<MainNavbar onApplyClick={vi.fn()} brochureUrl={institution.brochureUrl} />);
      fireEvent.click(screen.getByRole('button', { name: 'Menu' }));
      const mobile = screen.getByRole('navigation', { name: 'Mobile navigation' });
      fireEvent.click(within(mobile).getByRole('button', { name: 'Faculty & Research' }));
      expect(within(mobile).getByRole('link', { name: 'Faculty Directory' })).toHaveAttribute('href', '/faculty');
      fireEvent.keyDown(mobile, { key: 'Escape' });
      expect(screen.queryByRole('navigation', { name: 'Mobile navigation' })).not.toBeInTheDocument();
      expect(screen.getByRole('button', { name: 'Menu' })).toHaveFocus();
    });
  });

  describe('Footer', () => {
    it('renders AICTE & Statutory Info column and campus contact details', () => {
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

      expect(footer).not.toHaveTextContent(/Vidyanagar|JGI Group/i);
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
    it('does not auto-open EnquiryDrawer on load, opens via Ask about admissions, and closes on Escape', () => {
      render(
        <SiteShell settings={SEED_DATA.siteSettings}>
          <h1>BBA Home</h1>
        </SiteShell>,
      );

      expect(screen.queryByRole('dialog', { name: /BBA Admissions Enquiry/i })).not.toBeInTheDocument();

      const applyButtons = screen.getAllByRole('button', { name: /^Ask about admissions$/i });
      fireEvent.click(applyButtons[0]);

      expect(screen.getByRole('dialog', { name: /BBA Admissions Enquiry/i })).toBeInTheDocument();

      fireEvent.keyDown(document, { key: 'Escape' });
      expect(screen.queryByRole('dialog', { name: /BBA Admissions Enquiry/i })).not.toBeInTheDocument();

      // Mobile sticky admissions bar exposes Call Admissions and Enquire Now
      const mobileBar = screen.getByRole('region', { name: /Quick admissions actions/i });
      expect(within(mobileBar).getByRole('link', { name: /Call Admissions/i })).toHaveAttribute(
        'href',
        expect.stringMatching(/^tel:/),
      );
      fireEvent.click(within(mobileBar).getByRole('button', { name: /Enquire Now/i }));
      expect(screen.getByRole('dialog', { name: /BBA Admissions Enquiry/i })).toBeInTheDocument();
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
