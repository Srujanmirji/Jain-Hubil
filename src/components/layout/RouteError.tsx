'use client';

import Link from 'next/link';
import { useEffect, useRef } from 'react';

interface RouteErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
  homeHref?: string;
  homeLabel?: string;
}

/** Shared recovery panel for route-level error boundaries. Never shows the raw error message. */
export function RouteError({
  error,
  reset,
  homeHref = '/',
  homeLabel = 'Go to the homepage',
}: RouteErrorProps) {
  const heading = useRef<HTMLHeadingElement>(null);

  // Move focus to the message so keyboard and screen-reader users land on it.
  useEffect(() => heading.current?.focus(), []);

  return (
    <section className="jgi-wrap jgi-route-error" aria-labelledby="route-error-title">
      <h1 id="route-error-title" ref={heading} tabIndex={-1} className="jgi-page-title">
        Something went wrong
      </h1>
      <p>
        This page could not be loaded. It is usually temporary, so please try again. If it
        keeps happening, contact the college office.
      </p>
      <div className="jgi-route-error-actions">
        <button type="button" className="jgi-button" onClick={reset}>
          Try again
        </button>
        <Link href={homeHref}>{homeLabel}</Link>
      </div>
      {error.digest && <p className="jgi-route-error-ref">Reference: {error.digest}</p>}
    </section>
  );
}
