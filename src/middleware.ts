import { siteOrigins } from '@/lib/site-origins';
import { createServerClient, type CookieOptions } from '@supabase/ssr';
import { NextResponse, type NextRequest } from 'next/server';

function hasSupabaseEnv(): boolean {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.trim();
  return Boolean(
    url &&
      anonKey &&
      !url.includes('your-project-id') &&
      !anonKey.includes('your-supabase-anon-key'),
  );
}

export async function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const isStaffPage = /^\/admin(?:\/|$)/i.test(pathname);
  const isStaffApi = /^\/api\/(?:admin|revalidate)(?:\/|$)/i.test(pathname);
  const canRedirect = request.method === 'GET' || request.method === 'HEAD';
  const origins = siteOrigins();
  const requestHost = (request.headers.get('host') ?? request.nextUrl.host).toLowerCase();
  const onAdminHost = origins?.admin.host === requestHost;

  if (origins) {
    if (!onAdminHost && (isStaffPage || isStaffApi)) {
      if (isStaffApi || !canRedirect) return new NextResponse(null, { status: 404 });
      const target = new URL(origins.admin);
      target.pathname = pathname;
      target.search = request.nextUrl.search;
      return NextResponse.redirect(target);
    }

    if (onAdminHost && !isStaffPage && !isStaffApi && pathname !== '/api/health') {
      if (!canRedirect || /^\/api(?:\/|$)/i.test(pathname)) {
        return new NextResponse(null, { status: 404 });
      }
      if (pathname === '/') return NextResponse.redirect(new URL('/admin', origins.admin));
      const target = new URL(origins.publicSite);
      target.pathname = pathname;
      target.search = request.nextUrl.search;
      return NextResponse.redirect(target);
    }
  }

  if (!isStaffPage) return NextResponse.next();

  const authOrigin = onAdminHost && origins ? origins.admin : request.nextUrl.origin;
  const loginRedirect = () => {
    const target = new URL('/admin/login', authOrigin);
    target.searchParams.set('next', pathname + request.nextUrl.search);
    return NextResponse.redirect(target);
  };
  const isLoginRoute =
    pathname === '/admin/login' || pathname.startsWith('/admin/login/');

  if (!hasSupabaseEnv()) {
    if (isLoginRoute) {
      return NextResponse.next();
    }
    return loginRedirect();
  }

  let response = NextResponse.next({
    request: {
      headers: new Headers(request.headers),
    },
  });

  const supabase = createServerClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        getAll() {
          return request.cookies.getAll();
        },
        setAll(
          cookiesToSet: Array<{
            name: string;
            value: string;
            options?: CookieOptions;
          }>,
        ) {
          cookiesToSet.forEach(({ name, value }) => {
            request.cookies.set(name, value);
          });
          response = NextResponse.next({
            request: {
              headers: new Headers(request.headers),
            },
          });
          cookiesToSet.forEach(({ name, value, options }) => {
            response.cookies.set(name, value, options);
          });
        },
      },
    },
  );

  let user = null;
  try {
    const { data, error } = await supabase.auth.getUser();
    if (!error) {
      user = data.user;
    }
  } catch {
    user = null;
  }

  if (!user && !isLoginRoute) {
    const redirect = loginRedirect();
    response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
    return redirect;
  }

  if (user && isLoginRoute) {
    const redirect = NextResponse.redirect(new URL('/admin', authOrigin));
    response.cookies.getAll().forEach((cookie) => redirect.cookies.set(cookie));
    return redirect;
  }

  return response;
}

export const config = {
  matcher: ['/((?!_next/|images/|documents/|favicon.ico).*)'],
};
