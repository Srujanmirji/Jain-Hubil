import { revalidatePath } from 'next/cache';
import { NextResponse } from 'next/server';
import { z } from 'zod';
import {
  createServerSupabaseClient,
  isSupabaseConfigured,
} from '@/lib/supabase/server';

const DEFAULT_PUBLIC_PATHS = [
  '/',
  '/about',
  '/bba',
  '/admissions',
  '/faculty',
  '/placements',
  '/campus-life',
  '/mandatory-disclosure',
  '/committees',
  '/grievance',
  '/contact',
] as const;

const revalidateBodySchema = z.object({
  paths: z
    .array(
      z
        .string()
        .trim()
        .min(1)
        .max(120)
        .refine((p) => p.startsWith('/') && !p.startsWith('//') && !p.includes('..'), {
          message: 'Each path must start with "/" (not "//") and not contain "..".',
        }),
    )
    .min(1)
    .max(30)
    .optional(),
});

export async function POST(request: Request) {
  if (!isSupabaseConfigured()) {
    return NextResponse.json(
      { error: 'Unauthorized: Supabase auth is not configured.' },
      { status: 401 },
    );
  }

  let user = null;
  try {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase.auth.getUser();
    if (!error) {
      user = data.user;
    }
  } catch {
    user = null;
  }

  if (!user) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  let paths: string[] = [...DEFAULT_PUBLIC_PATHS];

  try {
    const rawText = await request.text();
    if (rawText.trim().length > 0) {
      const json: unknown = JSON.parse(rawText);
      const parsed = revalidateBodySchema.safeParse(json);
      if (!parsed.success) {
        return NextResponse.json(
          {
            error: parsed.error.issues[0]?.message || 'Invalid paths payload.',
          },
          { status: 400 },
        );
      }
      if (parsed.data.paths && parsed.data.paths.length > 0) {
        paths = parsed.data.paths;
      }
    }
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON body.' },
      { status: 400 },
    );
  }

  for (const targetPath of paths) {
    revalidatePath(targetPath);
  }

  return NextResponse.json(
    {
      revalidated: true,
      paths,
      timestamp: new Date().toISOString(),
    },
    {
      status: 200,
      headers: { 'Cache-Control': 'no-store' },
    },
  );
}
