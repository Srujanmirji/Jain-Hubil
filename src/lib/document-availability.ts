import type { DocumentRecord } from '@/types/database';

export function isPublishedDocument(
  document: DocumentRecord,
): document is DocumentRecord & { file_url: string } {
  return document.status === 'published' && Boolean(document.file_url);
}

export function brochureLinkLabel(url: string) {
  return url.endsWith('/3550-Jain-college-hubli-brochure-2023-V1.pdf')
    ? 'Archived BBA brochure (2023 PDF)'
    : 'BBA brochure (PDF)';
}
