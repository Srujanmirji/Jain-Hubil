import { NextResponse } from 'next/server';
import {
  createAdminSupabaseClient,
  isSupabaseAdminConfigured,
} from '@/lib/supabase/admin';
import {
  createServerSupabaseClient,
  isSupabaseConfigured,
} from '@/lib/supabase/server';

function isValidAttachmentPath(rawPath: string): boolean {
  if (!rawPath || rawPath.length > 300) return false;
  if (rawPath.startsWith('/') || rawPath.startsWith('\\')) return false;
  if (rawPath.includes('..') || rawPath.includes('\\') || rawPath.includes('\0')) {
    return false;
  }
  return /^[a-zA-Z0-9._/-]+$/.test(rawPath);
}

export async function GET(request: Request) {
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

  const { searchParams } = new URL(request.url);
  const rawPath = (searchParams.get('path') ?? '').trim();

  if (!isValidAttachmentPath(rawPath)) {
    return NextResponse.json(
      { error: 'Invalid or missing attachment path.' },
      { status: 400 },
    );
  }

  if (!isSupabaseAdminConfigured()) {
    return NextResponse.json(
      { error: 'Storage service is not configured.' },
      { status: 503 },
    );
  }

  const adminClient = createAdminSupabaseClient();
  const { data, error } = await adminClient.storage
    .from('grievance-attachments')
    .createSignedUrl(rawPath, 60);

  if (error || !data?.signedUrl) {
    return NextResponse.json(
      { error: 'Could not generate signed URL for this attachment.' },
      { status: 404 },
    );
  }

  return NextResponse.json(
    { signedUrl: data.signedUrl },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store',
      },
    },
  );
}
