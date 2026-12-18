const unpublished = /\[(?:to be updated|pending official upload|pending upload)[^\]]*\]/gi;
const internalInstructions = /[^.!?]*(?:via|in|through|from)\s+\/admin\b[^.!?]*[.!?]?/gi;

export function publishedText(value?: string | null, fallback = 'Awaiting publication'): string {
  const cleaned = value?.replace(unpublished, '').replace(internalInstructions, '').trim().replace(/\s*[·—–:-]\s*$/, '');
  return cleaned || fallback;
}
