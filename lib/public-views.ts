import type { BeforeSendEvent } from '@vercel/analytics/next';

export function publicView(event: BeforeSendEvent, paths: readonly string[]) {
  if (event.type !== 'pageview') return null;
  try {
    const url = new URL(event.url);
    if (!paths.includes(url.pathname)) return null;
    return { ...event, url: url.origin + url.pathname };
  } catch {
    return null;
  }
}
