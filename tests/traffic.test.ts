import test from 'node:test';
import assert from 'node:assert/strict';
import { breakdown, reportWindow, trafficReport } from '../lib/traffic.ts';
import { publicView } from '../lib/public-views.ts';

test('only public page views are allowed and query strings and hashes are stripped', () => {
  const paths = ['/', '/workshop-interest'];
  const view = (path: string) => publicView({ type: 'pageview', url: 'https://example.org' + path }, paths);
  assert.equal(view('/workshop-interest?private=1#name')?.url, 'https://example.org/workshop-interest');
  for (const path of ['/admin', '/admin/access', '/api/workshop-interest', '/private', '/admin?page=2']) {
    assert.equal(view(path), null);
  }
  assert.equal(publicView({ type: 'event', url: 'https://example.org/' }, paths), null);
});

test('all periods begin at midnight IST and include the selected day', () => {
  const now = Date.parse('2026-01-01T00:01:00+05:30');
  assert.equal(reportWindow(1, now).since, '2025-12-31T18:30:00.000Z');
  assert.equal(reportWindow(7, now).since, '2025-12-25T18:30:00.000Z');
  assert.equal(reportWindow(30, now).since, '2025-12-02T18:30:00.000Z');
});

test('API totals are separate from grouped counts and unavailable dimensions stay unavailable', async t => {
  process.env.WEB_ANALYTICS_TOKEN = 'fixture';
  t.mock.method(globalThis, 'fetch', async (url: URL, options: RequestInit) => {
    assert.equal(url.origin, 'https://api.vercel.com');
    assert.equal(options.cache, 'no-store');
    assert.equal(new Headers(options.headers).get('Authorization'), 'Bearer fixture');
    const by = url.searchParams.get('by');
    if (by === 'country') return new Response(null, { status: 403 });
    return Response.json({ data: by
      ? [{ [by]: 'abc', visitors: 2, pageviews: 5 }, { [by]: 'def', visitors: 2, pageviews: 8 }]
      : { visitors: 3, pageviews: 13 } });
  });
  const report = await trafficReport(7);
  assert.deepEqual(report.total, { status: 'fulfilled', value: { visitors: 3, pageviews: 13 } });
  assert.ok(report.pages.status === 'fulfilled' && report.pages.value[0].pageviews === 8);
  assert.equal(report.countries.status, 'rejected');
  delete process.env.WEB_ANALYTICS_TOKEN;
  assert.equal((await trafficReport(7)).total.status, 'rejected');
  assert.throws(() => breakdown([{ country: 'IN' }], 'country'));
});
