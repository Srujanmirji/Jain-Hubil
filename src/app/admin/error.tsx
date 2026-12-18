'use client';

import { RouteError } from '@/components/layout/RouteError';

export default function AdminError(props: { error: Error & { digest?: string }; reset: () => void }) {
  return <RouteError {...props} homeHref="/admin" homeLabel="Back to admin overview" />;
}
