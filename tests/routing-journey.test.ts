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
      const start = body.indexOf('id="routing-'+slot+'"');
      const end = {optimization: 'routing-decision', decision: 'outcome', optimizer: 'routing-decider', decider: ''}[slot];
      assert.ok(start >= 0 && start < pos);
      if (end) assert.ok(pos < body.indexOf('id="'+end+'"'));
    }
  }
  for (const [id,topic] of [['economics','routingEconomics'],['evaluation','routing'],['planner','routingPlanner']]) {
    assert.ok(article.includes('id="video-'+id+'">\n<Video topic="'+topic+'" />'));
  }
});

test('the method and the operating instructions use separate vocabularies', () => {
  assert.match(framework, /className="route-phase">Routing Optimization<[^]*className="route-phase">Routing Decision</);
  assert.match(guide, /<h2 id="routing-optimizer">Routing Optimizer<\/h2>[^]*<h2 id="routing-decider">Routing Decider<\/h2>/);
  for (const body of [article,framework,guide]) {
    assert.match(body,/breakdown/i);
    assert.doesNotMatch(body,/RouteCostCheck|RoutePathOpt|Routing Benefit Assessment|Selective Routing Algorithm|Routing Path Optimizer/);

  }
  assert.match(guide,/Available today[^]*Planned browser workflow[^]*Monitor[^]*Recompute/);
  for (const number of ['$1,010','$4,800','$8,542','$8,142']) assert.ok(guide.includes(number),number);
  assert.ok(guide.includes('/frameworks/routing-decision-engine#matched-quality'));
  assert.ok(guide.includes('routing-optimizer assess --config workflow.json'));
  assert.ok(guide.includes('routing-decider --profile missing.json --decision'));
  assert.ok(guide.includes('routing-decider --profile higher.json'));
});

test('the two stories have six questions and one closing action in order', () => {
  for (const [body, target, title] of [
    [article, '/frameworks/routing-decision-engine', 'Routing Decision Engine'],
    [framework, '/projects/model-routing-toolkit', 'Model Routing Toolkit']
  ]) {
    assert.equal(body.match(/<section className="route-chapter"/g)?.length, 6);
    assert.equal(body.match(/<h2>[^<]+\?<\/h2>/g)?.length, 6);
    assert.equal(body.match(/className="route-next"/g)?.length, 1);
    const end = body.slice(body.indexOf('className="route-next"'));
    assert.ok(end.includes('href="'+target+'"'));
    assert.ok(end.includes('Explore '+title));
    assert.ok(end.trim().endsWith('</a>'));
  }
});

test('the article compares alternatives, counts the additional work and leads into both decisions', () => {
  const order = ['<Workflow />','<ModelChoices />','<Figure />','video-planner','<CombinationGrid />',
    '243 different model assignments','<dt>Engineering','<dt>Evaluation','<dt>Monitoring','<dt>Fallback',
    '<dt>Maintenance','video-evaluation','video-economics','/frameworks/routing-decision-engine#routing-optimization',
    '/frameworks/routing-decision-engine#routing-decision','Explore Routing Decision Engine'];
  let previous = -1;
  for (const part of order) {
    const position = article.indexOf(part);
    assert.ok(position > previous,part);
    previous = position;
  }
});
