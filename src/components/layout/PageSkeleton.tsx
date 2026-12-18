const LINE_WIDTHS = ['w-3/4', 'w-full', 'w-5/6', 'w-2/3'] as const;

/** Placeholder shown while a route streams in. Announced once to assistive tech. */
export function PageSkeleton({ label = 'Loading page' }: { label?: string }) {
  return (
    <div role="status" aria-live="polite" className="jgi-wrap jgi-skeleton">
      <span className="sr-only">{label}…</span>
      <div className="jgi-skeleton-bar jgi-skeleton-title" aria-hidden="true" />
      {LINE_WIDTHS.map((width) => (
        <div key={width} className={`jgi-skeleton-bar ${width}`} aria-hidden="true" />
      ))}
      <div className="jgi-skeleton-bar jgi-skeleton-block" aria-hidden="true" />
    </div>
  );
}
