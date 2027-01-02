import { NextResponse } from 'next/server';
import {
  createAdminSupabaseClient,
  isSupabaseAdminConfigured,
} from '@/lib/supabase/admin';
import { enquirySubmissionSchema } from '@/lib/validation';
import { sendOptionalAlert } from '@/lib/email';

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: 'Invalid JSON request body.' }, { status: 400 });
  }

  const parsed = enquirySubmissionSchema.safeParse(body);
  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message || 'Invalid enquiry submission.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  if (!isSupabaseAdminConfigured()) {
    return NextResponse.json(
      {
        error:
          'Enquiry service is not configured yet. Please call the Admissions Desk directly.',
      },
      { status: 503 },
    );
  }

  const data = parsed.data;
  const supabase = createAdminSupabaseClient();

  const { error } = await supabase.from('enquiries').insert({
    name: data.name,
    email: data.email,
    phone: data.phone,
    city: data.city ?? null,
    qualification: data.qualification ?? null,
    message: data.message ?? null,
    status: 'New',
  });

  if (error) {
    console.error('[enquiry] DB insert failed:', error.message);
    return NextResponse.json(
      { error: 'Could not save your enquiry right now. Please try again.' },
      { status: 500 },
    );
  }

  // Optional email alert (never blocks or fails HTTP 201)
  await sendOptionalAlert({
    kind: 'enquiry',
    subject: `[JAIN Hubballi BBA Enquiry] ${data.name}`,
    text: [
      `New BBA Admissions Enquiry`,
      `Name: ${data.name}`,
      `Email: ${data.email}`,
      `Phone: ${data.phone}`,
      data.city ? `City: ${data.city}` : null,
      data.qualification ? `Qualification: ${data.qualification}` : null,
      data.message ? `Message: ${data.message}` : null,
    ]
      .filter(Boolean)
      .join('\n'),
  });

  return NextResponse.json({ ok: true }, { status: 201 });
}
