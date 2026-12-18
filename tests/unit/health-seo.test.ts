import { beforeEach, describe, expect, it, vi } from 'vitest';

const mockIsSupabaseConfigured = vi.fn();
const mockSelect = vi.fn();
const mockFrom = vi.fn(() => ({
  select: mockSelect,
}));

vi.mock('@/lib/supabase/server', () => ({
  isSupabaseConfigured: () => mockIsSupabaseConfigured(),
  createPublicSupabaseClient: vi.fn(() => ({
    from: mockFrom,
  })),
}));

describe('Health Check API, Sitemap & Robots (Task 8)', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  describe('GET /api/health', () => {
    it('returns HTTP 200 with db="connected" and Cache-Control no-store when Supabase responds', async () => {
      mockIsSupabaseConfigured.mockReturnValue(true);
      mockSelect.mockResolvedValue({ count: 10, error: null });

      const { GET } = await import('@/app/api/health/route');
      const res = await GET();
      const body = (await res.json()) as {
        ok: boolean;
        db: string;
        timestamp: string;
      };

      expect(res.status).toBe(200);
      expect(res.headers.get('cache-control')).toContain('no-store');
      expect(body).toEqual({
        ok: true,
        db: 'connected',
        timestamp: expect.any(String),
      });
      expect(Number.isNaN(Date.parse(body.timestamp))).toBe(false);
      expect(mockFrom).toHaveBeenCalledWith('site_settings');
    });

    it('returns HTTP 200 with db="fallback" when Supabase is not configured', async () => {
      mockIsSupabaseConfigured.mockReturnValue(false);

      const { GET } = await import('@/app/api/health/route');
      const res = await GET();
      const body = (await res.json()) as {
        ok: boolean;
        db: string;
        timestamp: string;
      };

      expect(res.status).toBe(200);
      expect(res.headers.get('cache-control')).toContain('no-store');
      expect(body).toEqual({
        ok: true,
        db: 'fallback',
        timestamp: expect.any(String),
      });
      expect(mockFrom).not.toHaveBeenCalled();
    });

    it('returns HTTP 200 with db="fallback" when Supabase query returns an error', async () => {
      mockIsSupabaseConfigured.mockReturnValue(true);
      mockSelect.mockResolvedValue({
        count: null,
        error: { message: 'connection refused' },
      });

      const { GET } = await import('@/app/api/health/route');
      const res = await GET();
      const body = (await res.json()) as {
        ok: boolean;
        db: string;
        timestamp: string;
      };

      expect(res.status).toBe(200);
      expect(res.headers.get('cache-control')).toContain('no-store');
      expect(body.ok).toBe(true);
      expect(body.db).toBe('fallback');
      expect(typeof body.timestamp).toBe('string');
    });
  });

  describe('src/app/sitemap.ts', () => {
    it('includes all 12 public routes under https://hbl.jaincollege.ac.in and excludes /admin and /api', async () => {
      const { default: sitemap } = await import('@/app/sitemap');
      const entries = sitemap();
      const urls = entries.map((entry) => entry.url);

      const expectedRoutes = [
        'https://hbl.jaincollege.ac.in',
        'https://hbl.jaincollege.ac.in/about',
        'https://hbl.jaincollege.ac.in/bba',
        'https://hbl.jaincollege.ac.in/admissions',
        'https://hbl.jaincollege.ac.in/faculty',
        'https://hbl.jaincollege.ac.in/placements',
        'https://hbl.jaincollege.ac.in/campus-life',
        'https://hbl.jaincollege.ac.in/mandatory-disclosure',
        'https://hbl.jaincollege.ac.in/committees',
        'https://hbl.jaincollege.ac.in/grievance',
        'https://hbl.jaincollege.ac.in/contact',
        'https://hbl.jaincollege.ac.in/privacy',
      ];

      expect(entries).toHaveLength(12);
      for (const route of expectedRoutes) {
        expect(urls).toContain(route);
      }

      for (const url of urls) {
        expect(url).not.toContain('/admin');
        expect(url).not.toContain('/api');
      }
    });
  });

  describe('src/app/robots.ts', () => {
    it('allows / while disallowing /admin and /api routes and links sitemap.xml', async () => {
      const { default: robots } = await import('@/app/robots');
      const config = robots();
      const rules = Array.isArray(config.rules) ? config.rules : [config.rules];
      const wildcardRule = rules.find((r) => r.userAgent === '*');

      expect(wildcardRule).toBeDefined();
      expect(wildcardRule?.allow).toBe('/');
      const disallowed = Array.isArray(wildcardRule?.disallow)
        ? wildcardRule.disallow
        : wildcardRule?.disallow
          ? [wildcardRule.disallow]
          : [];

      expect(disallowed).toContain('/admin');
      expect(disallowed).toContain('/admin/');
      expect(disallowed).toContain('/api');
      expect(disallowed).toContain('/api/');
      expect(config.sitemap).toBe('https://hbl.jaincollege.ac.in/sitemap.xml');
    });
  });
});
