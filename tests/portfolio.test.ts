import assert from 'node:assert/strict';
import test from 'node:test';
import { getCollection, getCollectionMeta, getItem } from '../lib/content.ts';
import { siteConfig } from '../lib/site.ts';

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
