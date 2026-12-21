function httpsOrigin(value: string | undefined): URL | null {
  try {
    const url = new URL(value ?? '');
    return url.protocol === 'https:' && url.href === `${url.origin}/` ? url : null;
  } catch {
    return null;
  }
}

export function siteOrigins() {
  const publicSite = httpsOrigin(process.env.NEXT_PUBLIC_PUBLIC_ORIGIN);
  const admin = httpsOrigin(process.env.NEXT_PUBLIC_ADMIN_ORIGIN);
  return publicSite && admin && publicSite.host !== admin.host ? { publicSite, admin } : null;
}

export function staffUrl(path: string): string {
  const origins = siteOrigins();
  return origins ? `${origins.admin.origin}${path}` : path;
}

export function collegeHomeUrl(): string {
  return siteOrigins()?.publicSite.href ?? '/';
}
