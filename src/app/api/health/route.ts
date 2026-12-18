import { NextResponse } from 'next/server';
import {
  createPublicSupabaseClient,
  isSupabaseConfigured,
} from '@/lib/supabase/server';

export const dynamic = 'force-dynamic';

export async function GET() {
  const timestamp = new Date().toISOString();
  let db: 'connected' | 'fallback' = 'fallback';

  if (isSupabaseConfigured()) {
    try {
      const supabase = createPublicSupabaseClient();
      const { error } = await supabase
        .from('site_settings')
        .select('key', { count: 'exact', head: true });

      if (!error) {
        db = 'connected';
      }
    } catch {
      db = 'fallback';
    }
  }

  return NextResponse.json(
    {
      ok: true,
      db,
      timestamp,
    },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, max-age=0',
      },
    },
  );
}
