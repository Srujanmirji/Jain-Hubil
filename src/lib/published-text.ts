const unpublished = /\[(?:to be updated|pending official upload|pending upload)[^\]]*\]/gi;
const internalInstructions = /[^.!?]*(?:via|in|through|from)\s+\/admin\b[^.!?]*[.!?]?/gi;
// Placeholders the seed data uses for records the college has not published yet.
const notPublished = /^(?:not published|the college has yet to publish[^.]*\.?)$/i;

export function publishedText(value?: string | null, fallback = 'Awaiting publication'): string {
  const cleaned = value?.replace(unpublished, '').replace(internalInstructions, '').trim().replace(/\s*[·—–:-]\s*$/, '');
  return !cleaned || notPublished.test(cleaned) ? fallback : cleaned;
}
