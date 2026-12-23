import assert from 'node:assert/strict';
import test from 'node:test';
import { getCollection, getCollectionMeta, getItem } from '../lib/content.ts';
import { navItems, siteConfig } from '../lib/site.ts';

test('public project links are available in both listings and details', () => {
  const projects = getCollectionMeta('projects');
  const repositories = projects.map(project => project.repository).filter(Boolean);
  assert.equal(new Set(repositories).size, repositories.length);
  for (const name of ['agent-memory-manager', 'selective-routing-algorithm', 'context-optimizer-tool']) {
    const project = projects.find(item => item.repository === name);
    assert.ok(project);
    const detail = getItem('projects', project.slug);
    assert.equal(detail?.repository, name);
    assert.equal(new URL(`${siteConfig.links.github}/${name}`).pathname, `/chethanp11/${name}`);
  }
});

test('public collections have complete entries and exclude placeholders', () => {
  for (const kind of ['projects', 'frameworks', 'lab', 'insights'] as const) {
    const items = getCollection(kind);
    assert.ok(items.length);
    for (const item of items) {
      assert.ok(item.body.trim(), item.slug);
      assert.doesNotMatch(item.status ?? '', /placeholder|draft/i, item.slug);
    }
  }
});

import { visuals } from '../lib/visuals.ts';

test('every article, project and implementation guide has a cover and an inline explanation', () => {
  for (const kind of ['projects', 'frameworks', 'lab', 'insights'] as const) {
    for (const item of getCollection(kind)) {
      const figure = visuals[item.slug];
      assert.ok(figure?.heading && figure.takeaway, item.slug);
      assert.equal(item.body.split('<Figure />').length, 2, item.slug);
      if (['stack', 'bars', 'calendar'].includes(figure.layout)) {
        assert.equal(figure.values?.length, figure.rows.length);
        assert.ok(figure.values?.every(n => n > 0));
      }
    }
  }
});

test('illustrative figures reconcile to the worked examples', () => {
  assert.equal(visuals['building-trusted-remediation-analytics'].values?.reduce((a, b) => a + b), 120);
  assert.deepEqual(visuals['selective-routing-algorithm'].values, [100, 200, 400]);
  assert.deepEqual(visuals['testing-an-agent-with-missing-data'].values, [31, 23]);
});

test('writing has a single dated list with reading times for every article', () => {
  const writing = getCollectionMeta('insights');
  const slugs = writing.map(item => item.slug);
  assert.equal(new Set(slugs).size, getCollection('insights').length);
  for (const slug of ['does-human-review-catch-mistakes', 'when-is-a-second-model-worth-it']) {
    assert.ok(writing.find(item => item.slug === slug)?.inDepth);
  }
  assert.ok(writing.every(item => item.summary && item.readingTime));
  const dates = writing.map(item => item.date ?? '');
  assert.deepEqual(dates, [...dates].sort().reverse());
});

test('frameworks and writing are separate destinations in the main menu', () => {
  const links = new Map(navItems.map(item => [item.label, item.href]));
  assert.equal(links.get('Frameworks'), '/#frameworks');
  assert.equal(links.get('Writing'), '/#writing');
});

test('the order comparison stays in its article', () => {
  const writing = getCollectionMeta('insights');
  const comparison = writing.filter(item => getItem('insights', item.slug)?.body.includes('<OrderComparison />'));
  assert.deepEqual(comparison.map(item => item.slug), ['testing-an-agent-with-missing-data']);
  assert.equal(comparison[0].inDepth, false);
});

test('the cycle shop example counts the routing fee on every request', () => {
  const baseline = 20_000 * 0.10;
  const extraRoute = baseline - 10_000 * 0.05 + 20_000 * 0.005;
  assert.equal(visuals['when-is-a-second-model-worth-it'].currency, 'USD');
  assert.deepEqual(visuals['when-is-a-second-model-worth-it'].values, [baseline, extraRoute + 300, extraRoute + 600]);
});

test('career references stay out of essays, perspectives and other published content', () => {
  for (const kind of ['insights', 'projects', 'frameworks', 'lab'] as const) {
    for (const item of getCollection(kind)) {
      assert.doesNotMatch(JSON.stringify(item), /\bciti(?:bank|group)?\b|\bAI Transformation Workgroup\b/i, item.slug);
    }
  }
});

test('published writing and chart labels use dollars for monetary examples', () => {
  const content = (['insights', 'projects', 'frameworks', 'lab'] as const).flatMap(getCollection);
  for (const item of content) {
    assert.doesNotMatch(JSON.stringify([item, visuals[item.slug]]), /₹|\b(?:INR|rupees?)\b|\bRs\.?\s*\d/i, item.slug);
  }
  assert.ok(getItem('projects', 'selective-routing-algorithm')?.body.includes('$0.00504'));
});

import { compareRoutes } from '../lib/routing-example.ts';

test('the coding simulator reproduces the public example and keeps ties fixed', () => {
  assert.deepEqual(compareRoutes(100000, 90, 200), {
    routine: 90000, fixed: 720, pair: 466.4, net: 253.6, mode: 'selective'
  });
  assert.deepEqual(compareRoutes(10000, 90, 200), {
    routine: 9000, fixed: 72, pair: 226.64, net: -154.64, mode: 'fixed'
  });
  assert.equal(compareRoutes(100000, 90, 453.60).mode, 'fixed');
  assert.equal(compareRoutes(39682, 100, 200).mode, 'fixed');
  assert.equal(compareRoutes(39683, 100, 200).mode, 'selective');
});

test('routing starts with a diagram and keeps the code optional', () => {
  const body = getItem('projects', 'selective-routing-algorithm')!.body;
  const names = Array.from(body.matchAll(/<RoutingDiagram name="(\w+)" \/>/g), match => match[1]);
  assert.deepEqual(names, ['comparison', 'architecture', 'coding', 'release']);
  assert.ok(body.indexOf('<RoutingDiagram') < body.indexOf('<nav'));
  assert.ok(body.includes('<RoutingTrace />') && body.includes('<RoutingCosts />'));
  assert.match(body, /<details[^>]*>\s*<summary>Show the commands[^]*?```python[^]*?<\/details>/);
});
