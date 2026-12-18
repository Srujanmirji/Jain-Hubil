/** Scroll position as 0..1. A page that fits the viewport counts as unscrolled. */
export function scrollProgress(scrollY: number, scrollable: number): number {
  if (scrollable <= 0) return 0;
  return Math.min(1, Math.max(0, scrollY / scrollable));
}

/**
 * 1-based chapter in view: the last chapter whose top edge has reached `line`
 * (a viewport y-coordinate). Before any chapter reaches the line, it is chapter 1.
 */
export function chapterAt(tops: readonly number[], line: number): number {
  let chapter = 1;
  tops.forEach((top, index) => {
    if (top <= line) chapter = index + 1;
  });
  return chapter;
}
