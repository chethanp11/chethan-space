import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { createContentMetadata, createPageMetadata, shareImagePath } from '../lib/content-metadata.ts';
import { getCollection } from '../lib/content.ts';
import { siteConfig } from '../lib/site.ts';

test('Open Graph and X use the same public portrait for the homepage', () => {
  const { openGraph, twitter } = createPageMetadata(siteConfig.author, siteConfig.description, '/');
  assert.ok(twitter && 'card' in twitter && twitter.card === 'summary_large_image');
  assert.deepEqual(twitter.images, openGraph?.images);
  const images = openGraph?.images;
  assert.ok(Array.isArray(images) && images.length === 1);
  const [image] = images;
  assert.ok(typeof image === 'object' && 'url' in image);
  assert.equal(image.url, new URL(shareImagePath, siteConfig.url).href);
  assert.equal(image.type, 'image/jpeg');
  assert.equal(image.width, 1200);
  assert.equal(image.height, 630);
  assert.ok(image.alt?.includes(siteConfig.author));
  const jpg = readFileSync(`public${shareImagePath}`);
  assert.equal(jpg.readUInt16BE(0), 0xffd8);
  assert.ok(jpg.length < 300_000);
});

test('individual articles retain their own share cards', () => {
  const [item] = getCollection('insights');
  const { twitter } = createContentMetadata(item, `/insights/${item.slug}`);
  assert.ok(Array.isArray(twitter?.images));
  assert.equal(String(twitter.images[0]).split('?')[0], `/share/${item.slug}`);
});
