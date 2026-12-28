import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { createContentMetadata, createPageMetadata, shareImagePath } from '../lib/content-metadata.ts';
import { getCollection } from '../lib/content.ts';
import { siteConfig } from '../lib/site.ts';

test('Open Graph and X use the same public portrait for the homepage', () => {
  const { openGraph, twitter } = createPageMetadata(siteConfig.author, siteConfig.description, '/');
  assert.ok(twitter && 'card' in twitter && twitter.card === 'summary_large_image');
  assert.equal(twitter.site, '@chethanp1109');
  assert.equal(twitter.creator, twitter.site);
  assert.deepEqual(twitter.images, openGraph?.images);
  const images = openGraph?.images;
  assert.ok(Array.isArray(images) && images.length === 1);
  const [image] = images;
  assert.ok(typeof image === 'object' && 'url' in image);
  const imageUrl = new URL(image.url);
  assert.equal(imageUrl.origin, new URL(siteConfig.url).origin);
  assert.equal(imageUrl.pathname, shareImagePath);
  assert.equal(image.type, 'image/jpeg');
  assert.equal(image.width, 1200);
  assert.equal(image.height, 630);
  assert.ok(image.alt?.includes(siteConfig.author));
  const jpg = readFileSync(`public${shareImagePath}`);
  assert.equal(imageUrl.searchParams.get('rev'), createHash('sha256').update(jpg).digest('hex').slice(0, 16));
  assert.equal(jpg.readUInt16BE(0), 0xffd8);
  assert.ok(jpg.length < 300_000);
});

test('sharing the homepage needs no query string or redirect', () => {
  const { alternates, openGraph } = createPageMetadata(siteConfig.author, siteConfig.description, '/');
  assert.equal(alternates?.canonical, '/');
  assert.equal(openGraph?.url, new URL('/', siteConfig.url).href);
});

test('individual articles retain their own share cards', () => {
  const item = getCollection('insights').find(entry => entry.slug !== 'when-is-a-second-model-worth-it')!;
  const { twitter } = createContentMetadata(item, `/insights/${item.slug}`);
  assert.ok(Array.isArray(twitter?.images));
  const image = twitter.images[0];
  const src = typeof image === 'object' && 'url' in image ? image.url : image;
  assert.equal(String(src).split('?')[0], `/share/${item.slug}`);
});

test('AI Economics 01 uses a dedicated card and three distinct covers', async () => {
  const item = getCollection('insights').find(article => article.slug === 'when-is-a-second-model-worth-it');
  assert.ok(item);
  const { openGraph, twitter } = createContentMetadata(item, '/insights/' + item.slug);
  assert.ok(Array.isArray(openGraph?.images));
  const [card] = openGraph.images;
  assert.ok(typeof card === 'object' && 'url' in card);
  assert.equal(item.title, 'When Is Model Routing Worth the Cost?');
  assert.equal(openGraph.title, item.title);
  assert.equal(twitter?.title, item.title);
  assert.equal(card.alt, item.title + ' Two tracks lead to different costs.');
  assert.equal(card.type, 'image/jpeg');
  assert.match(String(card.url), /^\/share\/when-is-a-second-model-worth-it-[a-f0-9]{12}\.jpg$/);
  const directory = 'public/images/economics-01/';
  assert.equal(readFileSync(directory + 'routes.webp').toString('ascii', 8, 12), 'WEBP');
  const { videos } = await import('../lib/videos.ts');
  assert.equal(videos.routingEconomics.title, 'When Does Model Routing Become Economically Justified?');
  assert.equal(videos.routingPlanner.title, 'How Does Model Routing Adapt as Tasks Get Harder?');
  assert.equal(videos.routingEconomics.id, 'pPp-ubfTNmI');
  assert.equal(videos.routingPlanner.id, 'QmAGK52ahIE');
  for (const video of [videos.routingEconomics, videos.routingPlanner]) {
    assert.equal(video.duration, '3:07');
    assert.ok(item.body.includes('https://www.youtube.com/watch?v=' + video.id + '&t='));
  }
  assert.equal(videos.routingPlanner.article, item.slug);
  const posters = Object.values(videos).filter(v => v.article === item.slug).map(v => {
    assert.ok('poster' in v);
    assert.equal(readFileSync('public' + v.poster).toString('ascii', 8, 12), 'WEBP');
    return v.poster;
  });
  assert.equal(new Set(posters).size, 3);
});

test('the decision framework is independent of the packages', () => {
  const slug = 'routing-decision-engine';
  const entry = getCollection('frameworks').find(item => item.slug === slug);
  assert.ok(entry);
  assert.equal(entry.title, 'Routing Decision Engine');
  assert.equal(entry.repository, undefined);
  assert.ok(!getCollection('projects').some(item => item.slug === slug || item.slug === 'selective-routing-algorithm'));
  const { alternates, openGraph, twitter } = createContentMetadata(entry, '/frameworks/' + slug);
  assert.equal(alternates?.canonical, '/frameworks/' + slug);
  assert.equal(openGraph?.title, entry.title);
  assert.equal(twitter?.title, entry.title);
});

test('each routing page shares its own large preview with matching alt text on X and Open Graph', () => {
  for (const [kind, slug] of [
    ['insights', 'when-is-a-second-model-worth-it'],
    ['frameworks', 'routing-decision-engine'],
    ['projects', 'model-routing-toolkit']
  ] as const) {
    const item = getCollection(kind).find(entry => entry.slug === slug);
    assert.ok(item);
    const { openGraph, twitter } = createContentMetadata(item, '/' + kind + '/' + slug);
    assert.ok(Array.isArray(openGraph?.images));
    const [image] = openGraph.images;
    assert.ok(typeof image === 'object' && 'url' in image);
    assert.match(String(image.url), new RegExp(`^/share/${slug}-[a-f0-9]{12}[.]jpg$`));
    assert.equal(openGraph.url, new URL('/' + kind + '/' + slug, siteConfig.url).href);
    assert.equal(twitter?.site, '@chethanp1109');
    assert.equal(twitter?.creator, twitter?.site);
    const cardFor = (summary: string) => createContentMetadata({ ...item, summary }, '/' + kind + '/' + slug).twitter?.images;
    assert.deepEqual(cardFor(item.summary), twitter?.images);
    assert.notDeepEqual(cardFor(item.summary + ' Updated.'), twitter?.images);
    assert.equal(image.type, 'image/jpeg');
    assert.ok(image.alt?.startsWith(item.title));
    assert.deepEqual(twitter?.images, [{ url: image.url, alt: image.alt, width: 1200, height: 630 }]);
  }
});
