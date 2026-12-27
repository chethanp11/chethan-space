import assert from 'node:assert/strict';
import test from 'node:test';
import { getItem } from '../lib/content.ts';

const article = getItem('insights', 'when-is-a-second-model-worth-it')!.body;
const framework = getItem('frameworks', 'routing-decision-engine')!.body;
const guide = getItem('projects', 'model-routing-toolkit')!.body;

test('each decision has one planned video and the article owns the existing players', () => {
  assert.doesNotMatch(article, /PlannedVideo/);
  for (const [body, slots] of [[framework,['optimization','decision']], [guide,['optimizer','decider']]] as const) {
    assert.doesNotMatch(body, /<Video |youtube\.com|<iframe/);
    assert.deepEqual([...body.matchAll(/<PlannedVideo slot="(\w+)"/g)].map(m => m[1]), slots);
    for (const slot of slots) {
      const pos = body.indexOf('slot="'+slot+'"');
      assert.ok(body.slice(0,pos).split('<h2').pop()?.includes('id="routing-'+slot+'"') ||
        body.slice(0,pos).split('<section').pop()?.includes('id="routing-'+slot+'"'));
    }
  }
  for (const [id,topic] of [['economics','routingEconomics'],['evaluation','routing'],['planner','routingPlanner']]) {
    assert.ok(article.includes('id="video-'+id+'">\n<Video topic="'+topic+'" />'));
  }
});

test('the method and the operating instructions use separate vocabularies', () => {
  assert.match(framework, /<h2>Routing Optimization<\/h2>[^]*<h2>Routing Decision<\/h2>/);
  assert.match(guide, /<h2 id="routing-optimizer">Routing Optimizer<\/h2>[^]*<h2 id="routing-decider">Routing Decider<\/h2>/);
  for (const body of [article,framework,guide]) {
    assert.match(body,/breakdown/i);
    assert.doesNotMatch(body,/RouteCostCheck|RoutePathOpt|Routing Benefit Assessment|Selective Routing Algorithm|Routing Path Optimizer/);
    for (const number of ['$1,010','$4,800','$8,542','$8,142']) assert.ok(body.includes(number),number);
  }
  assert.ok(article.includes('<DecisionSteps kind="cycle" />'));
  assert.ok(guide.includes('/frameworks/routing-decision-engine#matched-quality'));
  assert.ok(guide.includes('routepathopt assess --config workflow.json'));
  assert.ok(guide.includes('routecostcheck --profile missing.json --decision'));
  assert.ok(guide.includes('routecostcheck --profile higher.json'));
});
