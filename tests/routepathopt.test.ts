import assert from 'node:assert/strict';
import test from 'node:test';
import { getItem } from '../lib/content.ts';
import { visuals } from '../lib/visuals.ts';

test('RoutePathOpt explains the private package without exposing a source or download link', () => {
  const page = getItem('projects','routepathopt')!;
  assert.equal(page.repository, undefined);
  assert.match(page.body,/private Python package/);
  assert.doesNotMatch(page.body,/github\.com|pypi\.org|pip install/i);
  assert.match(page.body,/<RoutePathExample \/>/);
  assert.deepEqual(visuals[page.slug].values,[1200,900,740]);
  assert.ok(page.body.includes('3,334'));
  const destinations = [['insights','when-is-a-second-model-worth-it'],['frameworks','routing-assessment-framework']] as const;
  for (const [kind, slug] of destinations) {
    assert.ok(page.body.includes('/'+kind+'/'+slug));
    assert.ok(getItem(kind,slug)!.body.includes('href="/projects/routepathopt"'));
  }
});
