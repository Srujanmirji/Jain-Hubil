import { createBrowserSupabaseClient } from '@/lib/supabase/client';
import type { EnquiryRecord } from '@/types/database';

export async function triggerRevalidate(
  paths?: string[],
): Promise<{ ok: boolean; error?: string }> {
  try {
    const res = await fetch('/api/revalidate', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(paths && paths.length > 0 ? { paths } : {}),
    });
    if (!res.ok) {
      const data = (await res.json().catch(() => ({}))) as { error?: string };
      return { ok: false, error: data.error || `Revalidation failed (${res.status})` };
    }
    return { ok: true };
  } catch (err) {
    return {
      ok: false,
      error: err instanceof Error ? err.message : 'Network error during revalidation.',
    };
  }
}

export function sanitizeUploadFilename(name: string): string {
  const base = name.split(/[/\\]/).pop() ?? 'file';
  const cleaned = base
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/_+/g, '_')
    .replace(/^\.+/, '');
  return cleaned.length > 0 ? cleaned.slice(0, 100) : 'file';
}

export async function uploadToStorage(
  bucket: 'media' | 'documents',
  folder: string,
  file: File,
): Promise<{ url: string; path: string }> {
  const supabase = createBrowserSupabaseClient();
  const safeName = sanitizeUploadFilename(file.name);
  const cleanFolder = folder.replace(/^\/+|\/+$/g, '');
  const path = `${cleanFolder}/${Date.now()}-${safeName}`;

  const { error } = await supabase.storage.from(bucket).upload(path, file, {
    contentType: file.type || undefined,
    upsert: false,
  });

  if (error) {
    throw new Error(error.message);
  }

  const { data } = supabase.storage.from(bucket).getPublicUrl(path);
  return { url: data.publicUrl, path };
}

function escapeCsvCell(value: string | null | undefined): string {
  const raw = value ?? '';
  // Guard against CSV spreadsheet formula injection
  const safe = /^[=+\-@\t\r]/.test(raw) ? `'${raw}` : raw;
  return `"${safe.replace(/"/g, '""')}"`;
}

export function exportEnquiriesToCsv(rows: EnquiryRecord[]): void {
  const headers = [
    'Name',
    'Email',
    'Phone',
    'City',
    'Qualification',
    'Message',
    'Status',
    'Submitted At',
  ];

  const lines = [
    headers.map(escapeCsvCell).join(','),
    ...rows.map((row) =>
      [
        row.name,
        row.email,
        row.phone,
        row.city,
        row.qualification,
        row.message,
        row.status,
        row.created_at,
      ]
        .map(escapeCsvCell)
        .join(','),
    ),
  ];

  const blob = new Blob([lines.join('\r\n')], {
    type: 'text/csv;charset=utf-8;',
  });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  const today = new Date().toISOString().slice(0, 10);
  link.href = url;
  link.download = `jain-hubli-bba-enquiries-${today}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function formatDateShort(iso: string | null | undefined): string {
  if (!iso) return '—';
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
