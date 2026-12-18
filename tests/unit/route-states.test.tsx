import React from 'react';
import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { RouteError } from '@/components/layout/RouteError';
import { PageSkeleton } from '@/components/layout/PageSkeleton';

describe('route loading and error states', () => {
  it('error panel hides the raw message, shows the digest, and retries on click', () => {
    const reset = vi.fn();
    const error = Object.assign(new Error('secret db credentials leaked'), { digest: 'abc123' });
    render(<RouteError error={error} reset={reset} />);

    expect(screen.getByRole('heading', { name: 'Something went wrong' })).toHaveFocus();
    expect(screen.queryByText(/secret db credentials/)).not.toBeInTheDocument();
    expect(screen.getByText('Reference: abc123')).toBeInTheDocument();

    fireEvent.click(screen.getByRole('button', { name: 'Try again' }));
    expect(reset).toHaveBeenCalledTimes(1);
  });

  it('error panel links to the supplied home target', () => {
    render(<RouteError error={new Error('x')} reset={() => {}} homeHref="/admin" homeLabel="Back to admin overview" />);
    expect(screen.getByRole('link', { name: 'Back to admin overview' })).toHaveAttribute('href', '/admin');
  });

  it('skeleton announces loading as a status region', () => {
    render(<PageSkeleton label="Loading admin page" />);
    expect(screen.getByRole('status')).toHaveTextContent('Loading admin page…');
  });
});
