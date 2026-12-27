import assert from 'node:assert/strict';
import test from 'node:test';
import { getItem } from '../lib/content.ts';
import { visuals } from '../lib/visuals.ts';
import { comparePaths } from '../lib/route-path-example.ts';
import { createContentMetadata } from '../lib/content-metadata.ts';

test('RoutePathOpt connects the article, framework, code and configuration reference', () => {
  const page = getItem('projects','routepathopt')!;
  assert.equal(page.title,'RoutePathOpt – Routing Path Optimizer');
  assert.equal(page.repository, 'routepathopt');
  assert.ok(page.body.includes('href="https://github.com/chethanp11/routepathopt"'));
  assert.ok(page.body.includes('docs/CONFIGURATION.md'));
  assert.doesNotMatch(page.body,/404|restricted to people|with repository access/i);
  assert.doesNotMatch(page.body,/private repository|pypi\.org|pip install routepathopt/i);
  assert.match(page.body,/<RoutePathExample \/>/);
  assert.deepEqual(visuals[page.slug].values,[1200,900,740]);
  assert.ok(page.body.includes('3,334'));
  const meta = createContentMetadata(page,'/projects/routepathopt');
  assert.ok(JSON.stringify(meta.openGraph?.images).includes('/share/routepathopt?v=4'));
  const destinations = [['insights','when-is-a-second-model-worth-it'],['frameworks','routecostcheck']] as const;
  for (const [kind, slug] of destinations) {
    assert.ok(page.body.includes('/'+kind+'/'+slug));
    assert.ok(getItem(kind,slug)!.body.includes('href="/projects/routepathopt"'));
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
