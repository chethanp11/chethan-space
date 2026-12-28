import assert from 'node:assert/strict';
import test from 'node:test';
import { getItem } from '../lib/content.ts';
import { visuals } from '../lib/visuals.ts';
import { createContentMetadata } from '../lib/content-metadata.ts';

test('one guide links to both packages and the framework compares model assignments', () => {
  const page = getItem('projects','model-routing-toolkit')!;
  assert.equal(page.title,'Model Routing Toolkit');
  assert.equal(page.repository, undefined);
  for (const repo of ['routing-optimizer','routing-decider']) {
    assert.ok(page.body.includes('(https://github.com/chethanp11/' + repo + ')'));
    assert.ok(page.body.includes('/' + repo + '/blob/main/docs/WORKSPACE.md'));
  }
  assert.ok(page.body.includes('docs/CONFIGURATION.md'));
  assert.doesNotMatch(page.body,/404|private repository|pypi\.org|pip install routing-optimizer/i);
  assert.equal(visuals[page.slug].layout, 'flow');
  const meta = createContentMetadata(page,'/projects/model-routing-toolkit');
  assert.match(JSON.stringify(meta.openGraph?.images), /\/share\/model-routing-toolkit-[a-f0-9]{12}\.jpg/);
  const framework = getItem('frameworks','routing-decision-engine')!;
  assert.match(framework.body, /<AssignmentLab \/>/);
  for (const other of [framework, getItem('insights','when-is-a-second-model-worth-it')!]) {
    assert.ok(page.body.includes('/'+other.kind+'/'+other.slug));
    const next = other.kind === 'frameworks' ? '/projects/model-routing-toolkit' : '/frameworks/routing-decision-engine';
    assert.ok(other.body.includes('href="'+next+'"'));
  }
});
