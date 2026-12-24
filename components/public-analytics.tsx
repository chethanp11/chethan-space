'use client';

import { Analytics } from '@vercel/analytics/next';
import { usePathname } from 'next/navigation';
import { publicView } from '@/lib/public-views';

export function PublicAnalytics({ paths }: { paths: string[] }) {
  const path = usePathname();
  if (!paths.includes(path)) return null;
  return <Analytics beforeSend={event => publicView(event, paths)} />;
}
