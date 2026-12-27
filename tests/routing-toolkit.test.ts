import assert from 'node:assert/strict';
import test from 'node:test';
import { getItem } from '../lib/content.ts';
import { visuals } from '../lib/visuals.ts';
import { comparePaths } from '../lib/route-path-example.ts';
import { createContentMetadata } from '../lib/content-metadata.ts';

test('one guide links to both packages and the framework compares model assignments', () => {
  const page = getItem('projects','model-routing-toolkit')!;
  assert.equal(page.title,'Model Routing Toolkit');
  assert.equal(page.repository, undefined);
  for (const repo of ['routing-optimizer','routing-decider']) {
    assert.ok(page.body.includes('(https://github.com/chethanp11/' + repo + ')'));
    assert.ok(page.body.includes('/' + repo + '/blob/main/docs/ASSESSMENT.md'));
  }
  assert.ok(page.body.includes('docs/CONFIGURATION.md'));
  assert.doesNotMatch(page.body,/404|private repository|pypi\.org|pip install routing-optimizer/i);
  assert.equal(visuals[page.slug].layout, 'flow');
  const meta = createContentMetadata(page,'/projects/model-routing-toolkit');
  assert.ok(JSON.stringify(meta.openGraph?.images).includes('/share/model-routing-toolkit?v=4'));
  const framework = getItem('frameworks','routing-decision-engine')!;
  assert.match(framework.body, /<AssignmentLab \/>/);
  for (const other of [framework, getItem('insights','when-is-a-second-model-worth-it')!]) {
    assert.ok(page.body.includes('/'+other.kind+'/'+other.slug));
    const next = other.kind === 'frameworks' ? '/projects/model-routing-toolkit' : '/frameworks/routing-decision-engine';
    assert.ok(other.body.includes('href="'+next+'"'));
  }
});

test('eight eligible policies match the Python card portfolio, low volume and rework cases',()=>{
  const r = comparePaths(10000,80,80,false);
  assert.equal(r.choices.length,8);
  assert.equal(r.choices.filter(p=>p.fixed).length,2);
  assert.deepEqual([r.winner.summary,r.winner.investigation],['CSS','CCS']);
  assert.deepEqual([r.fixed.usd,r.pair.usd,r.threshold],[900,740,3334]);
  assert.equal(comparePaths(3333,80,80,false).winner.fixed,true);
  assert.equal(comparePaths(3334,80,80,false).winner.fixed,false);
  const low=comparePaths(2000,80,80,false);
  assert.deepEqual([low.fixed.usd,low.pair.usd,low.difference],[180,212,32]);
  const repaired=comparePaths(10000,80,80,true);
  assert.equal(repaired.winner.fixed,true);
  assert.equal(repaired.threshold,null);
  assert.equal(repaired.pair.usd,980);
  assert.equal(repaired.choices.find(p=>p.summary==='CSS' && p.investigation==='CCS')?.usd,1540);
});

test('overhead, ties and mix change the economics without forcing an extra path',()=>{
  assert.equal(comparePaths(10000,80,240,false).winner.fixed,true);
  assert.equal(comparePaths(10000,10,80,false).winner.fixed,true);
  assert.equal(comparePaths(2000,80,0,false).threshold,1);
  assert.equal(comparePaths(10000,80,0,true).winner.fixed,true);
});
