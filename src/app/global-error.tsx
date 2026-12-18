'use client';

import './globals.css';

// Last resort: replaces the root layout, so it brings its own <html> and <body>.
export default function GlobalError({ reset }: { error: Error & { digest?: string }; reset: () => void }) {
  return (
    <html lang="en">
      <body className="jgi-route-error-global">
        <main className="jgi-wrap jgi-route-error">
          <h1 className="jgi-page-title">Something went wrong</h1>
          <p>The site could not be loaded. Please try again in a moment.</p>
          <div className="jgi-route-error-actions">
            <button type="button" className="jgi-button" onClick={reset}>
              Try again
            </button>
          </div>
        </main>
      </body>
    </html>
  );
}
