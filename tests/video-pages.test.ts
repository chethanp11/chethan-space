import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { videoPage } from '../lib/video-pages.ts';
import { createPageMetadata } from '../lib/content-metadata.ts';

for (const [slug, id, poster] of [
  ['routing-complexity', 'QmAGK52ahIE', 'planner'],
  ['routing-evaluation', 'fV84oBQuaVo', 'evaluation'],
  ['routing-economics', 'pPp-ubfTNmI', 'economics']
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
    assert.equal(page.image.url, '/images/economics-01/' + poster + '-card.jpg');
    const jpg = readFileSync('public' + page.image.url);
    assert.equal(jpg.readUInt16BE(0), 0xffd8);
    const frame = jpg.indexOf(Buffer.from([0xff, 0xc0]));
    assert.ok(frame > 0);
    assert.equal(jpg.readUInt16BE(frame + 5), 630);
    assert.equal(jpg.readUInt16BE(frame + 7), 1200);
  });
}
test('unknown videos have no watch page', () => assert.equal(videoPage('other'), undefined));
