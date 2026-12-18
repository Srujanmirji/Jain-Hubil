'use client';

import { RouteError } from '@/components/layout/RouteError';

export default function PublicError(props: { error: Error & { digest?: string }; reset: () => void }) {
  return <RouteError {...props} />;
}
