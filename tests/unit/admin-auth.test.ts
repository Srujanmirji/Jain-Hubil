import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { NextRequest } from 'next/server';

const mockGetUser = vi.fn();
const mockRevalidatePath = vi.fn();
const mockCreateSignedUrl = vi.fn();

vi.mock('@supabase/ssr', () => ({
  createServerClient: vi.fn(() => ({
    auth: {
      getUser: mockGetUser,
    },
  })),
}));

vi.mock('@/lib/supabase/server', () => ({
  isSupabaseConfigured: vi.fn(() => true),
  createServerSupabaseClient: vi.fn(async () => ({
    auth: {
      getUser: mockGetUser,
    },
  })),
}));

vi.mock('@/lib/supabase/admin', () => ({
  isSupabaseAdminConfigured: vi.fn(() => true),
  createAdminSupabaseClient: vi.fn(() => ({
    storage: {
      from: vi.fn(() => ({
        createSignedUrl: mockCreateSignedUrl,
      })),
    },
  })),
}));

vi.mock('next/cache', () => ({
  revalidatePath: (...args: unknown[]) => mockRevalidatePath(...args),
}));

const ORIGINAL_ENV = { ...process.env };

describe('Admin Auth Middleware, Revalidation & Grievance Attachment API (Review Focus #4)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
    process.env.NEXT_PUBLIC_SUPABASE_URL = 'https://example.supabase.co';
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY = 'anon-key-test';
    process.env.SUPABASE_SERVICE_ROLE_KEY = 'service-role-key-test';
  });

  afterEach(() => {
    process.env = { ...ORIGINAL_ENV };
  });

  describe('src/middleware.ts', () => {
    describe('dedicated staff hostname', () => {
      beforeEach(() => {
        process.env.NEXT_PUBLIC_PUBLIC_ORIGIN = 'https://college.example';
        process.env.NEXT_PUBLIC_ADMIN_ORIGIN = 'https://admin.college.example';
      });

      it('sends public staff links and staff login to the configured host', async () => {
        mockGetUser.mockResolvedValue({ data: { user: null }, error: null });
        const { middleware } = await import('@/middleware');
        const path = '/admin/faculty?sort=name';
        const publicResponse = await middleware(new NextRequest('https://college.example' + path));
        expect(publicResponse.headers.get('location')).toBe('https://admin.college.example' + path);

        const staffResponse = await middleware(new NextRequest('https://admin.college.example' + path));
        const login = new URL(staffResponse.headers.get('location')!);
        expect(login.origin + login.pathname).toBe('https://admin.college.example/admin/login');
        expect(login.searchParams.get('next')).toBe(path);
      });

      it('confines staff APIs and redirects public pages to the college site', async () => {
        const { middleware } = await import('@/middleware');
        const publicApi = await middleware(new NextRequest('https://college.example/api/revalidate', {
          method: 'POST',
        }));
        expect(publicApi.status).toBe(404);

        const publicPage = await middleware(new NextRequest('https://admin.college.example/faculty'));
        expect(publicPage.headers.get('location')).toBe('https://college.example/faculty');

        const staffHome = await middleware(new NextRequest('https://admin.college.example/'));
        expect(staffHome.headers.get('location')).toBe('https://admin.college.example/admin');
      });
    });

    it('redirects unauthenticated requests to /admin/settings to /admin/login', async () => {
      mockGetUser.mockResolvedValue({ data: { user: null }, error: null });

      const { middleware } = await import('@/middleware');
      const req = new NextRequest('http://localhost:3000/admin/settings');
      const res = await middleware(req);

      expect(res.status).toBeGreaterThanOrEqual(300);
      expect(res.status).toBeLessThan(400);
      const location = res.headers.get('location') ?? '';
      expect(location).toContain('/admin/login');
    });

    it('redirects /admin/* to /admin/login when Supabase env vars are missing', async () => {
      delete process.env.NEXT_PUBLIC_SUPABASE_URL;
      delete process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

      const { middleware } = await import('@/middleware');
      const req = new NextRequest('http://localhost:3000/admin/faculty');
      const res = await middleware(req);

      expect(res.status).toBeGreaterThanOrEqual(300);
      expect(res.status).toBeLessThan(400);
      expect(res.headers.get('location') ?? '').toContain('/admin/login');
    });

    it('allows unauthenticated access to /admin/login without redirect loop', async () => {
      mockGetUser.mockResolvedValue({ data: { user: null }, error: null });

      const { middleware } = await import('@/middleware');
      const req = new NextRequest('http://localhost:3000/admin/login');
      const res = await middleware(req);

      expect(res.status).toBe(200);
      expect(res.headers.get('location')).toBeNull();
    });

    it('allows authenticated requests to /admin/settings', async () => {
      mockGetUser.mockResolvedValue({
        data: { user: { id: 'staff-1', email: 'principal@jaincollege.ac.in' } },
        error: null,
      });

      const { middleware } = await import('@/middleware');
      const req = new NextRequest('http://localhost:3000/admin/settings');
      const res = await middleware(req);

      expect(res.status).toBe(200);
      expect(res.headers.get('location')).toBeNull();
    });

    it('redirects already-authenticated users on /admin/login to /admin', async () => {
      mockGetUser.mockResolvedValue({
        data: { user: { id: 'staff-1', email: 'principal@jaincollege.ac.in' } },
        error: null,
      });

      const { middleware } = await import('@/middleware');
      const req = new NextRequest('http://localhost:3000/admin/login');
      const res = await middleware(req);

      expect(res.status).toBeGreaterThanOrEqual(300);
      expect(res.status).toBeLessThan(400);
      expect(res.headers.get('location')).toBe('http://localhost:3000/admin');
    });
  });

  describe('POST /api/revalidate', () => {
    it('returns HTTP 401 when called without a valid Supabase session', async () => {
      mockGetUser.mockResolvedValue({ data: { user: null }, error: null });

      const { POST } = await import('@/app/api/revalidate/route');
      const req = new Request('http://localhost:3000/api/revalidate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paths: ['/faculty'] }),
      });

      const res = await POST(req);
      expect(res.status).toBe(401);
      expect(mockRevalidatePath).not.toHaveBeenCalled();
    });

    it('revalidates requested paths when authenticated', async () => {
      mockGetUser.mockResolvedValue({
        data: { user: { id: 'staff-1', email: 'admin@jaincollege.ac.in' } },
        error: null,
      });

      const { POST } = await import('@/app/api/revalidate/route');
      const req = new Request('http://localhost:3000/api/revalidate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paths: ['/faculty', '/mandatory-disclosure'] }),
      });

      const res = await POST(req);
      expect(res.status).toBe(200);
      const body = (await res.json()) as { revalidated: boolean; paths: string[] };
      expect(body.revalidated).toBe(true);
      expect(body.paths).toEqual(['/faculty', '/mandatory-disclosure']);
      expect(mockRevalidatePath).toHaveBeenCalledWith('/faculty');
      expect(mockRevalidatePath).toHaveBeenCalledWith('/mandatory-disclosure');
    });

    it('revalidates all default public routes when paths is omitted', async () => {
      mockGetUser.mockResolvedValue({
        data: { user: { id: 'staff-1', email: 'admin@jaincollege.ac.in' } },
        error: null,
      });

      const { POST } = await import('@/app/api/revalidate/route');
      const req = new Request('http://localhost:3000/api/revalidate', {
        method: 'POST',
      });

      const res = await POST(req);
      expect(res.status).toBe(200);
      const body = (await res.json()) as { revalidated: boolean; paths: string[] };
      expect(body.revalidated).toBe(true);
      expect(body.paths).toContain('/');
      expect(body.paths).toContain('/mandatory-disclosure');
      expect(body.paths).toContain('/grievance');
      expect(mockRevalidatePath).toHaveBeenCalledTimes(body.paths.length);
    });

    it('rejects protocol-relative paths starting with "//" with HTTP 400', async () => {
      mockGetUser.mockResolvedValue({
        data: { user: { id: 'staff-1', email: 'admin@jaincollege.ac.in' } },
        error: null,
      });

      const { POST } = await import('@/app/api/revalidate/route');
      const req = new Request('http://localhost:3000/api/revalidate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ paths: ['//evil.example.com'] }),
      });

      const res = await POST(req);
      expect(res.status).toBe(400);
      expect(mockRevalidatePath).not.toHaveBeenCalled();
    });
  });

  describe('GET /api/admin/grievance-attachment', () => {
    it('returns HTTP 401 without a valid Supabase session', async () => {
      mockGetUser.mockResolvedValue({ data: { user: null }, error: null });

      const { GET } = await import('@/app/api/admin/grievance-attachment/route');
      const req = new Request(
        'http://localhost:3000/api/admin/grievance-attachment?path=test.pdf',
      );

      const res = await GET(req);
      expect(res.status).toBe(401);
      expect(mockCreateSignedUrl).not.toHaveBeenCalled();
    });

    it('rejects empty or path-traversal paths with HTTP 400 when authenticated', async () => {
      mockGetUser.mockResolvedValue({
        data: { user: { id: 'staff-1', email: 'admin@jaincollege.ac.in' } },
        error: null,
      });

      const { GET } = await import('@/app/api/admin/grievance-attachment/route');

      const emptyRes = await GET(
        new Request('http://localhost:3000/api/admin/grievance-attachment'),
      );
      expect(emptyRes.status).toBe(400);

      const traversalRes = await GET(
        new Request(
          'http://localhost:3000/api/admin/grievance-attachment?path=../secret.pdf',
        ),
      );
      expect(traversalRes.status).toBe(400);
      expect(mockCreateSignedUrl).not.toHaveBeenCalled();
    });

    it('returns a 60-second signedUrl with Cache-Control: no-store when authenticated', async () => {
      mockGetUser.mockResolvedValue({
        data: { user: { id: 'staff-1', email: 'admin@jaincollege.ac.in' } },
        error: null,
      });
      mockCreateSignedUrl.mockResolvedValue({
        data: { signedUrl: 'https://example.supabase.co/storage/v1/object/sign/grievance-attachments/JCH-GRV-2026-AB12/proof.pdf?token=xyz' },
        error: null,
      });

      const { GET } = await import('@/app/api/admin/grievance-attachment/route');
      const req = new Request(
        'http://localhost:3000/api/admin/grievance-attachment?path=JCH-GRV-2026-AB12/proof.pdf',
      );

      const res = await GET(req);
      expect(res.status).toBe(200);
      expect(res.headers.get('cache-control')).toBe('no-store');
      const body = (await res.json()) as { signedUrl: string };
      expect(body.signedUrl).toContain('proof.pdf');
      expect(mockCreateSignedUrl).toHaveBeenCalledWith(
        'JCH-GRV-2026-AB12/proof.pdf',
        60,
      );
    });
  });
});
