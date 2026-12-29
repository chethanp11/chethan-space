import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { videoPage, videoPages } from '../lib/video-pages.ts';
import { recordings, companion } from '../lib/videos.ts';
import { createPageMetadata } from '../lib/content-metadata.ts';

for (const [slug, id, poster] of [
  ['routing-complexity', 'QmAGK52ahIE', 'planner'],
  ['routing-evaluation', 'fV84oBQuaVo', 'evaluation'],
  ['routing-economics', 'pPp-ubfTNmI', 'economics'],
  ['best-routing-plan', 'GORks4lszJc', 'best-plan'],
  ['routing-investment', 'MbH34zoLi98', 'investment'],
  ['routing-optimizer', 'HqZQ2F7dX2U', 'optimizer'],
  ['routing-decider', 'Qk4TWjEOcrw', 'decider'],
  ['agent-memory', 'u-w4-buoIdg', 'memory'],
  ['rapid-audit-rfi', 'uyttfOGwnt4', 'rapid']
]) {
  test(slug + ' shares the corresponding video and artwork', () => {
    const page = videoPage(slug);
    assert.ok(page);
    assert.equal(page.video.id, id);
    const meta = createPageMetadata(page.video.title, page.description, page.path, page.image);
    assert.equal(meta.alternates?.canonical, '/videos/' + slug);
    assert.ok(meta.twitter && 'card' in meta.twitter && meta.twitter.card === 'summary_large_image');
    assert.deepEqual(meta.twitter.images, meta.openGraph?.images);
    assert.deepEqual(meta.twitter.images, [page.image]);
    assert.ok(page.image.url.endsWith('/' + poster + '-card.jpg'));
    assert.ok(page.video.poster.endsWith('/' + poster + '.webp'));
    assert.equal(readFileSync('public' + page.video.poster).toString('ascii', 8, 12), 'WEBP');
    const jpg = readFileSync('public' + page.image.url);
    assert.equal(jpg.readUInt16BE(0), 0xffd8);
    const frame = jpg.indexOf(Buffer.from([0xff, 0xc0]));
    assert.ok(frame > 0);
    assert.equal(jpg.readUInt16BE(frame + 5), 630);
    assert.equal(jpg.readUInt16BE(frame + 7), 1200);
  });
}
test('unknown videos have no watch page', () => assert.equal(videoPage('other'), undefined));

test('all nine recordings have one share destination and a relevant return link', () => {
  assert.equal(videoPages.length, 9);
  assert.equal(new Set(videoPages.map(p => p.slug)).size, videoPages.length);
  assert.deepEqual(new Set(videoPages.map(p => p.topic)), new Set(Object.keys(recordings)));
  assert.equal(new Set(Object.values(recordings).map(v => v.id)).size, 9);
  for (const { topic } of videoPages) {
    const { href } = companion(topic);
    if (topic === 'optimizer' || topic === 'decider') assert.equal(href, '/projects/model-routing-toolkit#routing-' + topic);
    else if (topic === 'decision' || topic === 'optimization') assert.equal(href, '/frameworks/routing-decision-engine#video-' + topic);
    else assert.ok(href.startsWith('/insights/'));
  }
});
