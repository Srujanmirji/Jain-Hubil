import { staffUrl } from '@/lib/site-origins';
import { NextResponse } from 'next/server';
import {
  createAdminSupabaseClient,
  isSupabaseAdminConfigured,
} from '@/lib/supabase/admin';
import {
  generateTicketId,
  grievanceSubmissionSchema,
  ticketIdParamSchema,
  validateGrievanceAttachment,
} from '@/lib/validation';
import { sendOptionalAlert } from '@/lib/email';

function readFormString(formData: FormData, key: string): string {
  const value = formData.get(key);
  return typeof value === 'string' ? value : '';
}

export async function POST(request: Request) {
  let formData: FormData;
  try {
    formData = await request.formData();
  } catch {
    return NextResponse.json(
      { error: 'Expected multipart/form-data payload.' },
      { status: 400 },
    );
  }

  // 1. Validate text fields with Zod BEFORE touching Supabase
  const parsed = grievanceSubmissionSchema.safeParse({
    category: readFormString(formData, 'category'),
    submitter_type: readFormString(formData, 'submitter_type'),
    is_anonymous: readFormString(formData, 'is_anonymous'),
    name: readFormString(formData, 'name'),
    email: readFormString(formData, 'email'),
    phone: readFormString(formData, 'phone'),
    roll_no: readFormString(formData, 'roll_no'),
    subject: readFormString(formData, 'subject'),
    description: readFormString(formData, 'description'),
  });

  if (!parsed.success) {
    const firstIssue = parsed.error.issues[0];
    return NextResponse.json(
      {
        error: firstIssue?.message || 'Invalid grievance submission.',
        fieldErrors: parsed.error.flatten().fieldErrors,
      },
      { status: 400 },
    );
  }

  // 2. Validate optional attachment BEFORE touching Supabase Storage or DB
  const rawAttachment = formData.get('attachment');
  let validFile: File | null = null;
  let sanitizedFileName: string | null = null;

  if (rawAttachment instanceof File && (rawAttachment.size > 0 || rawAttachment.name.length > 0)) {
    const attachmentCheck = validateGrievanceAttachment(rawAttachment);
    if (!attachmentCheck.valid) {
      return NextResponse.json(
        { error: attachmentCheck.error || 'Invalid attachment.' },
        { status: 400 },
      );
    }
    validFile = rawAttachment;
    sanitizedFileName = attachmentCheck.sanitizedName ?? 'attachment';
  }

  if (!isSupabaseAdminConfigured()) {
    return NextResponse.json(
      {
        error:
          'Online Grievance database is not configured yet. Please contact the SGRC Nodal Officer directly.',
      },
      { status: 503 },
    );
  }

  const supabase = createAdminSupabaseClient();
  const ticketId = generateTicketId();
  let attachmentPath: string | null = null;
  let attachmentName: string | null = null;

  // 3. Upload valid attachment to private bucket
  if (validFile && sanitizedFileName) {
    const targetPath = `${ticketId}/${sanitizedFileName}`;
    const filePayload =
      typeof validFile.arrayBuffer === 'function'
        ? new Uint8Array(await validFile.arrayBuffer())
        : validFile;
    const { error: uploadError } = await supabase.storage
      .from('grievance-attachments')
      .upload(targetPath, filePayload, {
        contentType: validFile.type,
        upsert: false,
      });

    if (uploadError) {
      console.error('[grievance] Attachment upload failed:', uploadError.message);
      return NextResponse.json(
        { error: 'Could not upload supporting document. Please try again.' },
        { status: 500 },
      );
    }

    attachmentPath = targetPath;
    attachmentName = sanitizedFileName;
  }

  const data = parsed.data;
  const insertPayload = {
    ticket_id: ticketId,
    category: data.category,
    submitter_type: data.submitter_type,
    is_anonymous: data.is_anonymous,
    name: data.is_anonymous ? null : (data.name ?? null),
    email: data.is_anonymous ? null : (data.email ?? null),
    phone: data.is_anonymous ? null : (data.phone ?? null),
    roll_no: data.is_anonymous ? null : (data.roll_no ?? null),
    subject: data.subject,
    description: data.description,
    attachment_path: attachmentPath,
    attachment_name: attachmentName,
    status: 'Submitted' as const,
  };

  const { data: created, error: insertError } = await supabase
    .from('grievances')
    .insert(insertPayload)
    .select('ticket_id, status')
    .single();

  if (insertError) {
    console.error('[grievance] DB insert failed:', insertError.message);
    if (attachmentPath) {
      try {
        await supabase.storage.from('grievance-attachments').remove([attachmentPath]);
      } catch (cleanupErr) {
        console.error('[grievance] Attachment cleanup failed:', cleanupErr);
      }
    }
    return NextResponse.json(
      { error: 'Could not record grievance. Please try again later.' },
      { status: 500 },
    );
  }

  // 4. Optional email alert (never blocks or fails HTTP 201)
  await sendOptionalAlert({
    kind: 'grievance',
    subject: `[JAIN Hubballi Grievance] ${ticketId} — ${data.category}`,
    text: [
      `New Grievance Ticket: ${ticketId}`,
      `Category: ${data.category}`,
      `Submitter Type: ${data.submitter_type}`,
      `Anonymous: ${data.is_anonymous ? 'Yes' : 'No'}`,
      `Subject: ${data.subject}`,
      `Review in ${staffUrl('/admin/inbox?tab=grievances')}.`,
    ].join('\n'),
  });

  return NextResponse.json(
    {
      ticket_id: created?.ticket_id ?? ticketId,
      status: created?.status ?? 'Submitted',
    },
    { status: 201 },
  );
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const rawTicket = searchParams.get('ticket') ?? '';

  const parsedTicket = ticketIdParamSchema.safeParse(rawTicket);
  if (!parsedTicket.success) {
    return NextResponse.json(
      { error: parsedTicket.error.issues[0]?.message || 'Invalid ticket ID.' },
      { status: 400 },
    );
  }

  if (!isSupabaseAdminConfigured()) {
    return NextResponse.json(
      { error: 'Grievance status lookup is currently unavailable.' },
      { status: 503 },
    );
  }

  const supabase = createAdminSupabaseClient();
  const { data, error } = await supabase
    .from('grievances')
    .select('ticket_id, status, updated_at, resolution_note')
    .eq('ticket_id', parsedTicket.data)
    .maybeSingle();

  if (error) {
    console.error('[grievance] Lookup failed:', error.message);
    return NextResponse.json(
      { error: 'Unable to look up ticket status right now.' },
      { status: 500 },
    );
  }

  if (!data) {
    return NextResponse.json(
      { error: 'No grievance found matching that Ticket ID.' },
      { status: 404 },
    );
  }

  // Explicitly return ONLY non-PII status fields (Review Focus #3)
  return NextResponse.json(
    {
      ticket_id: data.ticket_id,
      status: data.status,
      updated_at: data.updated_at,
      resolution_note: data.resolution_note ?? null,
    },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store',
      },
    },
  );
}
