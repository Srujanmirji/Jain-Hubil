import { z } from 'zod';
import type { GrievanceCategory, GrievanceSubmitterType } from '@/types/database';

export const MAX_GRIEVANCE_ATTACHMENT_BYTES = 5 * 1024 * 1024; // 5 MB

const ALLOWED_ATTACHMENT_MIME_TO_EXT: Record<string, readonly string[]> = {
  'application/pdf': ['.pdf'],
  'image/jpeg': ['.jpg', '.jpeg'],
  'image/png': ['.png'],
};

const CATEGORY_MAP: Record<string, GrievanceCategory> = {
  academic: 'Academic',
  ragging: 'Ragging',
  harassment: 'Harassment',
  fee: 'Fee',
  infrastructure: 'Infrastructure',
  other: 'Other',
};

const SUBMITTER_TYPE_MAP: Record<string, GrievanceSubmitterType> = {
  student: 'Student',
  faculty: 'Faculty',
  parent: 'Parent',
  staff: 'Staff',
};

function normalizeOptionalString(val: unknown): string | undefined {
  if (typeof val !== 'string') return undefined;
  const trimmed = val.trim();
  return trimmed.length > 0 ? trimmed : undefined;
}

export const grievanceSubmissionSchema = z
  .object({
    category: z.preprocess(
      (val) => (typeof val === 'string' ? CATEGORY_MAP[val.trim().toLowerCase()] : val),
      z.enum(['Academic', 'Ragging', 'Harassment', 'Fee', 'Infrastructure', 'Other'], {
        errorMap: () => ({
          message:
            'Invalid grievance category. Choose Academic, Ragging, Harassment, Fee, Infrastructure, or Other.',
        }),
      }),
    ),
    submitter_type: z.preprocess(
      (val) => (typeof val === 'string' ? SUBMITTER_TYPE_MAP[val.trim().toLowerCase()] : val),
      z.enum(['Student', 'Faculty', 'Parent', 'Staff'], {
        errorMap: () => ({
          message: 'Invalid submitter type. Choose Student, Faculty, Parent, or Staff.',
        }),
      }),
    ),
    is_anonymous: z.preprocess((val) => {
      if (typeof val === 'boolean') return val;
      if (typeof val === 'string') {
        const lower = val.trim().toLowerCase();
        return lower === 'true' || lower === '1' || lower === 'on';
      }
      return false;
    }, z.boolean()),
    name: z.preprocess(normalizeOptionalString, z.string().max(120).optional()),
    email: z.preprocess(
      normalizeOptionalString,
      z.string().email('Please provide a valid email address.').max(160).optional(),
    ),
    phone: z.preprocess(normalizeOptionalString, z.string().max(25).optional()),
    roll_no: z.preprocess(normalizeOptionalString, z.string().max(50).optional()),
    subject: z
      .string()
      .trim()
      .min(3, 'Subject must be at least 3 characters.')
      .max(200, 'Subject must be 200 characters or fewer.'),
    description: z
      .string()
      .trim()
      .min(10, 'Description must be at least 10 characters.')
      .max(5000, 'Description must be 5000 characters or fewer.'),
  })
  .superRefine((data, ctx) => {
    if (!data.is_anonymous) {
      if (!data.name || data.name.length < 2) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['name'],
          message: 'Full name is required unless submitting anonymously.',
        });
      }

      const phoneDigits = data.phone ? data.phone.replace(/\D/g, '') : '';
      const hasValidPhone = phoneDigits.length >= 10;
      const hasEmail = Boolean(data.email);

      if (!hasEmail && !hasValidPhone) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: ['email'],
          message: 'Please provide an email address or a 10-digit phone number.',
        });
      }
    }
  });

export type GrievanceSubmissionInput = z.infer<typeof grievanceSubmissionSchema>;

export const ticketIdParamSchema = z
  .string()
  .trim()
  .regex(/^JCH-GRV-\d{4}-[A-Z0-9]{4,8}$/i, 'Invalid ticket ID format (expected JCH-GRV-YYYY-XXXX).')
  .transform((val) => val.toUpperCase());

export const enquirySubmissionSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Please enter your full name (at least 2 characters).')
    .max(120, 'Name must be 120 characters or fewer.'),
  email: z.string().trim().email('Please enter a valid email address.').max(160),
  phone: z
    .string()
    .trim()
    .refine(
      (val) => val.replace(/\D/g, '').length >= 10,
      'Please enter a valid 10-digit mobile number.',
    ),
  city: z.preprocess(normalizeOptionalString, z.string().max(100).optional()),
  qualification: z.preprocess(normalizeOptionalString, z.string().max(120).optional()),
  message: z.preprocess(normalizeOptionalString, z.string().max(2000).optional()),
});

export type EnquirySubmissionInput = z.infer<typeof enquirySubmissionSchema>;

export interface AttachmentValidationResult {
  valid: boolean;
  error?: string;
  sanitizedName?: string;
}

export function sanitizeAttachmentFilename(originalName: string): string {
  const base = originalName.split(/[/\\]/).pop() ?? 'attachment';
  const cleaned = base
    .replace(/[^a-zA-Z0-9._-]/g, '_')
    .replace(/_+/g, '_')
    .replace(/^\.+/, '');
  return cleaned.length > 0 ? cleaned.slice(0, 120) : 'attachment';
}

export function validateGrievanceAttachment(file: File): AttachmentValidationResult {
  if (file.size === 0) {
    return { valid: false, error: 'Attached file is empty.' };
  }

  if (file.size > MAX_GRIEVANCE_ATTACHMENT_BYTES) {
    return {
      valid: false,
      error: 'Attachment exceeds the maximum allowed file size of 5 MB.',
    };
  }

  const mime = (file.type || '').toLowerCase().trim();
  const allowedExts = ALLOWED_ATTACHMENT_MIME_TO_EXT[mime];
  if (!allowedExts) {
    return {
      valid: false,
      error: 'Disallowed file type. Only PDF, JPG, JPEG, and PNG files are accepted.',
    };
  }

  const lowerName = (file.name || '').toLowerCase().trim();
  const hasMatchingExt = allowedExts.some((ext) => lowerName.endsWith(ext));
  if (!hasMatchingExt) {
    return {
      valid: false,
      error: 'File extension does not match allowed PDF, JPG, JPEG, or PNG file types.',
    };
  }

  return {
    valid: true,
    sanitizedName: sanitizeAttachmentFilename(file.name),
  };
}

export function generateTicketId(): string {
  const year = new Date().getFullYear();
  const alphabet = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const bytes = new Uint8Array(4);
  crypto.getRandomValues(bytes);
  let suffix = '';
  for (const byte of bytes) {
    suffix += alphabet[byte % alphabet.length];
  }
  return `JCH-GRV-${year}-${suffix}`;
}
