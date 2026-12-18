import type { MetadataRoute } from 'next';

const BASE_URL = 'https://hbl.jaincollege.ac.in';

const PUBLIC_ROUTES: Array<{
  path: string;
  changeFrequency: MetadataRoute.Sitemap[number]['changeFrequency'];
  priority: number;
}> = [
  { path: '', changeFrequency: 'weekly', priority: 1.0 },
  { path: '/about', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/bba', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/admissions', changeFrequency: 'weekly', priority: 0.9 },
  { path: '/faculty', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/placements', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/campus-life', changeFrequency: 'weekly', priority: 0.7 },
  { path: '/mandatory-disclosure', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/committees', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/grievance', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/contact', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/privacy', changeFrequency: 'yearly', priority: 0.3 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  return PUBLIC_ROUTES.map((route) => ({
    url: `${BASE_URL}${route.path}`,
    lastModified,
    changeFrequency: route.changeFrequency,
    priority: route.priority,
  }));
}
