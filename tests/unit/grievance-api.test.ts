import React from 'react';
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SEED_DATA } from '@/data/seed';

const mockUpload = vi.fn();
const mockRemove = vi.fn();
const mockGrievanceInsert = vi.fn();
const mockGrievanceInsertError = vi.fn<() => { message: string } | null>(() => null);
const mockGrievanceSelect = vi.fn();
const mockEnquiryInsert = vi.fn();
const mockIsAdminConfigured = vi.fn(() => true);

vi.mock('@/lib/supabase/admin', () => ({
  isSupabaseAdminConfigured: () => mockIsAdminConfigured(),
  createAdminSupabaseClient: vi.fn(() => ({
    storage: {
      from: vi.fn((bucket: string) => ({
        upload: (...args: unknown[]) => mockUpload(bucket, ...args),
        remove: (...args: unknown[]) => mockRemove(bucket, ...args),
      })),
    },
    from: vi.fn((table: string) => {
      if (table === 'grievances') {
        return {
          insert: (payload: unknown) => {
            mockGrievanceInsert(payload);
            const insertErr = mockGrievanceInsertError();
            return {
              select: () => ({
                single: async () =>
                  insertErr
                    ? { data: null, error: insertErr }
                    : {
                        data: {
                          ticket_id: (payload as { ticket_id: string }).ticket_id,
                          status: 'Submitted',
                        },
                        error: null,
                      },
              }),
            };
          },
          select: (columns: string) => ({
            eq: (col: string, val: string) => ({
              maybeSingle: async () => mockGrievanceSelect(columns, col, val),
            }),
          }),
        };
      }
      if (table === 'enquiries') {
        return {
          insert: (payload: unknown) => {
            mockEnquiryInsert(payload);
            return Promise.resolve({ data: [payload], error: null });
          },
        };
      }
      return {};
    }),
  })),
}));

vi.mock('@/lib/data', () => ({
  getSiteSettings: vi.fn(async () => SEED_DATA.siteSettings),
  getFaculty: vi.fn(async () => SEED_DATA.faculty),
  getCommittees: vi.fn(async () => SEED_DATA.committees),
  getDocuments: vi.fn(async (category?: string) =>
    category
      ? SEED_DATA.documents.filter((d) => d.category === category)
      : SEED_DATA.documents,
  ),
}));

import { POST as postGrievance, GET as getGrievance } from '@/app/api/grievance/route';
import { POST as postEnquiry } from '@/app/api/enquiry/route';
import { DocumentVault } from '@/components/compliance/DocumentVault';
import { CommitteesView } from '@/components/compliance/CommitteesView';
import { GrievancePortal } from '@/components/forms/GrievancePortal';
import MandatoryDisclosurePage from '@/app/(public)/mandatory-disclosure/page';
import CommitteesPage from '@/app/(public)/committees/page';
import GrievancePage from '@/app/(public)/grievance/page';

function buildGrievanceFormData(overrides: Record<string, string | File> = {}) {
  const formData = new FormData();
  const defaults: Record<string, string> = {
    category: 'academic',
    submitter_type: 'student',
    is_anonymous: 'false',
    name: 'Rohan Kulkarni',
    email: 'rohan@example.com',
    phone: '9876543210',
    roll_no: 'BBA2025014',
    subject: 'Internal assessment schedule clarification',
    description: 'Requesting updated internal assessment timetable for Semester III BBA.',
  };

  for (const [key, val] of Object.entries(defaults)) {
    if (!(key in overrides)) {
      formData.append(key, val);
    }
  }
  for (const [key, val] of Object.entries(overrides)) {
    formData.append(key, val);
  }
  return formData;
}

function createFormDataRequest(formData: FormData): Request {
  return {
    formData: async () => formData,
  } as unknown as Request;
}

describe('Task 6: Grievance API, Enquiry API & AICTE Compliance Hub', () => {
  const originalResendKey = process.env.RESEND_API_KEY;
  const originalGrievanceEmail = process.env.GRIEVANCE_NOTIFY_EMAIL;
  const originalEnquiryEmail = process.env.ENQUIRY_NOTIFY_EMAIL;

  beforeEach(() => {
    vi.clearAllMocks();
    mockIsAdminConfigured.mockReturnValue(true);
    mockUpload.mockResolvedValue({ data: { path: 'mock/path.pdf' }, error: null });
    mockRemove.mockResolvedValue({ data: [], error: null });
    mockGrievanceInsertError.mockReturnValue(null);
    delete process.env.RESEND_API_KEY;
    delete process.env.GRIEVANCE_NOTIFY_EMAIL;
    delete process.env.ENQUIRY_NOTIFY_EMAIL;
  });

  afterEach(() => {
    if (originalResendKey !== undefined) process.env.RESEND_API_KEY = originalResendKey;
    else delete process.env.RESEND_API_KEY;
    if (originalGrievanceEmail !== undefined)
      process.env.GRIEVANCE_NOTIFY_EMAIL = originalGrievanceEmail;
    else delete process.env.GRIEVANCE_NOTIFY_EMAIL;
    if (originalEnquiryEmail !== undefined)
      process.env.ENQUIRY_NOTIFY_EMAIL = originalEnquiryEmail;
    else delete process.env.ENQUIRY_NOTIFY_EMAIL;
  });

  describe('POST /api/grievance (Review Focus #2 & #5)', () => {
    it('rejects a disallowed .exe attachment with HTTP 400 before touching Supabase storage or DB', async () => {
      const exeFile = new File(['MZ-binary-payload'], 'malware.exe', {
        type: 'application/x-msdownload',
      });
      const formData = buildGrievanceFormData({ attachment: exeFile });

      const request = createFormDataRequest(formData);

      const response = await postGrievance(request);
      expect(response.status).toBe(400);
      const body = await response.json();
      expect(body.error).toMatch(/pdf|jpg|png|file type/i);
      expect(mockUpload).not.toHaveBeenCalled();
      expect(mockGrievanceInsert).not.toHaveBeenCalled();
    });

    it('rejects an attachment larger than 5 MB with HTTP 400 before touching Supabase storage or DB', async () => {
      const oversizedBytes = new Uint8Array(5 * 1024 * 1024 + 10);
      const largePdf = new File([oversizedBytes], 'huge-evidence.pdf', {
        type: 'application/pdf',
      });
      const formData = buildGrievanceFormData({ attachment: largePdf });

      const request = createFormDataRequest(formData);

      const response = await postGrievance(request);
      expect(response.status).toBe(400);
      const body = await response.json();
      expect(body.error).toMatch(/5\s*MB/i);
      expect(mockUpload).not.toHaveBeenCalled();
      expect(mockGrievanceInsert).not.toHaveBeenCalled();
    });

    it('succeeds with HTTP 201 and JCH-GRV- ticket ID when RESEND_API_KEY is missing', async () => {
      const formData = buildGrievanceFormData();
      const request = createFormDataRequest(formData);

      const response = await postGrievance(request);
      expect(response.status).toBe(201);
      const body = await response.json();
      expect(body.ticket_id).toMatch(/^JCH-GRV-\d{4}-[A-Z0-9]{4}$/);
      expect(body.status).toBe('Submitted');
      expect(mockGrievanceInsert).toHaveBeenCalledTimes(1);
    });

    it('uploads a valid PDF attachment to private grievance-attachments bucket and inserts record', async () => {
      const validPdf = new File(['%PDF-1.4 sample'], 'evidence doc (1).pdf', {
        type: 'application/pdf',
      });
      const formData = buildGrievanceFormData({ attachment: validPdf });
      const request = createFormDataRequest(formData);

      const response = await postGrievance(request);
      expect(response.status).toBe(201);
      const body = await response.json();
      expect(mockUpload).toHaveBeenCalledTimes(1);
      expect(mockUpload.mock.calls[0][0]).toBe('grievance-attachments');
      expect(mockUpload.mock.calls[0][1]).toMatch(
        new RegExp(`^${body.ticket_id}/[a-zA-Z0-9._-]+\\.pdf$`),
      );
      expect(mockGrievanceInsert).toHaveBeenCalledTimes(1);
    });

    it('allows anonymous submission without name, email, or phone', async () => {
      const formData = buildGrievanceFormData({
        is_anonymous: 'true',
        name: '',
        email: '',
        phone: '',
        roll_no: '',
      });
      const request = createFormDataRequest(formData);

      const response = await postGrievance(request);
      expect(response.status).toBe(201);
      const inserted = mockGrievanceInsert.mock.calls[0][0] as Record<string, unknown>;
      expect(inserted.is_anonymous).toBe(true);
      expect(inserted.name).toBeNull();
      expect(inserted.email).toBeNull();
      expect(inserted.phone).toBeNull();
    });

    it('cleans up uploaded attachment if grievances DB insert fails', async () => {
      mockGrievanceInsertError.mockReturnValue({ message: 'db write failure' });
      const validPdf = new File(['%PDF-1.4 sample'], 'evidence.pdf', {
        type: 'application/pdf',
      });
      const formData = buildGrievanceFormData({ attachment: validPdf });
      const request = createFormDataRequest(formData);

      const response = await postGrievance(request);
      expect(response.status).toBe(500);
      expect(mockUpload).toHaveBeenCalledTimes(1);
      expect(mockRemove).toHaveBeenCalledTimes(1);
      expect(mockRemove.mock.calls[0][0]).toBe('grievance-attachments');
      expect(mockRemove.mock.calls[0][1]).toEqual([mockUpload.mock.calls[0][1]]);
    });
  });

  describe('GET /api/grievance (Review Focus #3 — Zero PII Leak)', () => {
    it('returns ONLY ticket_id, status, updated_at, resolution_note and omits all PII fields', async () => {
      mockGrievanceSelect.mockResolvedValue({
        data: {
          ticket_id: 'JCH-GRV-2026-1234',
          status: 'Under Review',
          updated_at: '2026-12-18T10:00:00.000Z',
          resolution_note: 'Forwarded to SGRC Chairperson for review.',
          // Simulate extra PII columns in case select were ever broadened
          name: 'Should Never Leak',
          email: 'secret@example.com',
          phone: '9999999999',
          roll_no: 'BBA2025099',
          description: 'Private grievance details',
          attachment_path: 'JCH-GRV-2026-1234/private.pdf',
          attachment_name: 'private.pdf',
        },
        error: null,
      });

      const request = new Request('http://localhost/api/grievance?ticket=JCH-GRV-2026-1234');
      const response = await getGrievance(request);

      expect(response.status).toBe(200);
      const body = await response.json();

      expect(body).toEqual({
        ticket_id: 'JCH-GRV-2026-1234',
        status: 'Under Review',
        updated_at: '2026-12-18T10:00:00.000Z',
        resolution_note: 'Forwarded to SGRC Chairperson for review.',
      });

      // Explicit Review Focus #3 PII omission assertions
      expect(body.name).toBeUndefined();
      expect(body.email).toBeUndefined();
      expect(body.phone).toBeUndefined();
      expect(body.roll_no).toBeUndefined();
      expect(body.description).toBeUndefined();
      expect(body.attachment_path).toBeUndefined();
      expect(body.attachment_name).toBeUndefined();

      // Verify SQL select projection itself never requests PII
      const selectedCols = mockGrievanceSelect.mock.calls[0][0] as string;
      expect(selectedCols).toContain('ticket_id');
      expect(selectedCols).toContain('status');
      expect(selectedCols).toContain('updated_at');
      expect(selectedCols).toContain('resolution_note');
      expect(selectedCols).not.toMatch(/name|email|phone|roll_no|description|attachment/);
    });

    it('returns HTTP 400 for invalid ticket format and HTTP 404 when ticket is not found', async () => {
      const badReq = new Request('http://localhost/api/grievance?ticket=INVALID-123');
      const badRes = await getGrievance(badReq);
      expect(badRes.status).toBe(400);

      mockGrievanceSelect.mockResolvedValue({ data: null, error: null });
      const missingReq = new Request('http://localhost/api/grievance?ticket=JCH-GRV-2026-9999');
      const missingRes = await getGrievance(missingReq);
      expect(missingRes.status).toBe(404);
    });
  });

  describe('POST /api/enquiry (Review Focus #5)', () => {
    it('succeeds with HTTP 201 when RESEND_API_KEY is missing', async () => {
      const request = new Request('http://localhost/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'Ananya Deshpande',
          email: 'ananya@example.com',
          phone: '+91 9845012345',
          city: 'Hubballi',
          qualification: '10+2 / II PUC',
          message: 'Interested in BBA admissions 2025-26.',
        }),
      });

      const response = await postEnquiry(request);
      expect(response.status).toBe(201);
      const body = await response.json();
      expect(body).toEqual({ ok: true });
      expect(mockEnquiryInsert).toHaveBeenCalledTimes(1);
    });

    it('returns HTTP 400 for invalid enquiry payload', async () => {
      const request = new Request('http://localhost/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: 'A',
          email: 'not-an-email',
          phone: '123',
        }),
      });

      const response = await postEnquiry(request);
      expect(response.status).toBe(400);
      expect(mockEnquiryInsert).not.toHaveBeenCalled();
    });
  });

  describe('Public Compliance Pages & Components', () => {
    it('renders only 18.1 to 18.5 on the Mandatory Disclosure page', async () => {
      const { container } = render(await MandatoryDisclosurePage());

      expect(
        screen.getByRole('heading', { level: 1, name: /AICTE Mandatory Disclosure/i }),
      ).toBeInTheDocument();
      const numbers = [...container.querySelectorAll('.jgi-annexure-number')].map((node) => node.textContent);
      expect(numbers).toEqual(['18.1', '18.2', '18.3', '18.4', '18.5']);
      expect(container).not.toHaveTextContent(/AICTE feedback|Vice Chancellor/i);

      const section = (number: number) => document.getElementById(`annexure-18-${number}`)!;
      expect(section(1)).toHaveTextContent('Trust Jain College of B.B.A');
      expect(section(1)).toHaveTextContent('Private-Self Financing');
      expect(section(1)).toHaveTextContent('2009');
      expect(section(2)).toHaveTextContent('Easwari Mansion, Avenue Road');
      expect(section(3)).toHaveTextContent('Principal and DirectorDr. Maya Kulhalli');
      expect(section(3)).not.toHaveTextContent('Tanuja');
      for (const committee of SEED_DATA.committees) {
        expect(section(5)).toHaveTextContent(committee.name);
        expect(section(5).querySelector(`a[href="/committees#${committee.slug}"]`)).toBeInTheDocument();
      }
      expect(section(5)).not.toHaveTextContent('Not published');
    });

    it('lists documents only after the visitor selects or searches', () => {
      const { container } = render(React.createElement(DocumentVault, { documents: SEED_DATA.documents }));
      const rows = () => container.querySelectorAll('article').length;
      const type = screen.getByRole('combobox', { name: 'Document type' });
      const searchInput = screen.getByRole('searchbox', { name: /Search official documents/i });

      expect(rows()).toBe(0);
      expect(screen.getByRole('status')).toHaveTextContent('No documents are shown until you make a selection.');

      fireEvent.change(searchInput, { target: { value: 'Brochure' } });
      expect(screen.getByText(/BBA Institutional Brochure/i)).toBeInTheDocument();
      expect(screen.queryByText(/Audited Financial Statements/i)).not.toBeInTheDocument();
      fireEvent.change(searchInput, { target: { value: '' } });
      expect(rows()).toBe(0);

      fireEvent.change(type, { target: { value: 'audit' } });
      expect(screen.getByText(/Audited Financial Statements/i)).toBeInTheDocument();
      expect(screen.queryByText(/BBA Institutional Brochure/i)).not.toBeInTheDocument();
      fireEvent.change(type, { target: { value: 'all' } });
      expect(rows()).toBe(SEED_DATA.documents.length);
      fireEvent.change(type, { target: { value: '' } });
      expect(rows()).toBe(0);
    });

    it('renders Committees page and switches between all 5 statutory cells with Anti-Ragging helpline', async () => {
      const ui = await CommitteesPage();
      render(ui);

      expect(
        screen.getByRole('heading', { level: 1, name: /Statutory Committees/i }),
      ).toBeInTheDocument();
      expect(screen.getAllByText(/1800-180-5522/).length).toBeGreaterThan(0);

      const tabs = screen.getAllByRole('tab');
      expect(tabs).toHaveLength(5);

      fireEvent.click(tabs[1]);
      expect(screen.getByText(/Karnatak University, Dharwad \(KUD\) Appointed Ombudsman/i)).toBeInTheDocument();
    });

    it('renders Grievance page and GrievancePortal with anonymous toggle and ticket tracker', async () => {
      const ui = await GrievancePage();
      render(ui);

      expect(
        screen.getByRole('heading', { level: 1, name: /Online Grievance Redressal Portal/i }),
      ).toBeInTheDocument();

      expect(screen.getByRole('tab', { name: /Lodge a Grievance/i })).toBeInTheDocument();
      expect(screen.getByRole('tab', { name: /Track Grievance Status/i })).toBeInTheDocument();
    });

    it('toggles anonymous mode in GrievancePortal', () => {
      render(
        React.createElement(GrievancePortal, {
          institution: SEED_DATA.siteSettings.institution,
        }),
      );

      const anonCheckbox = screen.getByLabelText(/Submit anonymously/i);
      expect(screen.getByLabelText(/Full Name/i)).toBeInTheDocument();

      fireEvent.click(anonCheckbox);
      expect(screen.queryByLabelText(/Full Name/i)).not.toBeInTheDocument();
    });

    it('renders CommitteesView standalone with linked committee documents', () => {
      render(React.createElement(CommitteesView, { committees: SEED_DATA.committees }));
      expect(
        screen.getByText(/Anti-Ragging Committee & Squad Constitution Order/i),
      ).toBeInTheDocument();
    });

    it('pre-selects matching committee tab from URL hash on mount and hashchange', () => {
      window.location.hash = '#icc';
      render(React.createElement(CommitteesView, { committees: SEED_DATA.committees }));
      expect(screen.getByRole('tab', { name: /ICC \(POSH\)/i })).toHaveAttribute(
        'aria-selected',
        'true',
      );

      window.location.hash = '#iqac';
      fireEvent(window, new HashChangeEvent('hashchange'));
      expect(screen.getByRole('tab', { name: /IQAC/i })).toHaveAttribute(
        'aria-selected',
        'true',
      );
      window.location.hash = '';
    });
  });
});
