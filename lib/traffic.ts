// Server only. Use fixed API URLs and dimensions, never URLs supplied by the browser.
export type WindowDays = 1 | 7 | 30;
export type Counts = { visitors: number; pageviews: number };
export type Breakdown = 'requestPath' | 'referrerHostname' | 'country';
export type Row = Counts & { label: string };
const day = 86400000;
const ist = 330 * 60000;

export function reportWindow(days: WindowDays, now = Date.now()) {
  const midnight = Math.floor((now + ist) / day) * day - ist;
  return {
    since: new Date(midnight - (days - 1) * day).toISOString(),
    until: new Date(now).toISOString()
  };
}

function counts(data: unknown): Counts {
  const { visitors, pageviews } = (data ?? {}) as Counts;
  if (![visitors, pageviews].every(n => Number.isSafeInteger(n) && n >= 0)) throw new Error('Invalid analytics totals');
  return { visitors, pageviews };
}

export function breakdown(data: unknown, by: Breakdown): Row[] {
  if (!Array.isArray(data)) throw new Error('Invalid analytics breakdown');
  return data.map(row => ({
    ...counts(row),
    label: String(row[by] || (by === 'referrerHostname' ? 'Direct or unknown' : 'Unknown'))
  })).sort((a,b) => b.pageviews - a.pageviews);
}

export async function trafficReport(days: WindowDays, now = Date.now()) {
  const token = process.env.WEB_ANALYTICS_TOKEN;
  const range = reportWindow(days, now);
  async function query(by?: Breakdown) {
    if (!token) throw new Error('Missing project token');
    const url = new URL('https://api.vercel.com/v1/query/web-analytics/visits/' + (by ? 'aggregate' : 'count'));
    url.search = new URLSearchParams({
      projectId: 'prj_XqoLAnKF1i7e59x5WhDtVI7882Ib', slug: 'chethanp11s-projects',
      ...range, ...(by ? { by, limit: by === 'requestPath' ? '60' : '20' } : {})
    }).toString();
    const response = await fetch(url, {
      headers: { Authorization: 'Bearer ' + token }, cache: 'no-store',
      signal: AbortSignal.timeout(6500), redirect: 'error'
    });
    if (!response.ok) throw new Error('Analytics HTTP ' + response.status);
    return (await response.json()).data;
  }
  const group = (key: Breakdown) => query(key).then(data => breakdown(data, key));
  const [total, pages, sources, countries] = await Promise.allSettled([
    query().then(counts), group('requestPath'), group('referrerHostname'), group('country')
  ]);
  return { total, pages, sources, countries };
}
