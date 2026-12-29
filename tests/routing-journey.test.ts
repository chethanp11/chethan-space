import assert from 'node:assert/strict';
import test from 'node:test';
import { readFileSync } from 'node:fs';
import { frameworkVideos, toolkitVideos, videos } from '../lib/videos.ts';
import { getItem } from '../lib/content.ts';

const article = getItem('insights', 'when-is-a-second-model-worth-it')!.body;
const framework = getItem('frameworks', 'routing-decision-engine')!.body;
const guide = getItem('projects', 'model-routing-toolkit')!.body;

test('each routing video slot follows its section and the original three stay in the article', () => {
  assert.doesNotMatch(article, /JourneyVideo/);
  for (const [body, slots] of [[framework,['optimization','decision']], [guide,['optimizer','decider']]] as const) {
    assert.doesNotMatch(body, /<Video |youtube\.com|<iframe/);
    assert.deepEqual([...body.matchAll(/<JourneyVideo slot="(\w+)"/g)].map(m => m[1]), slots);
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
  assert.match(guide,/StudioCommands[^]*WorkflowMap[^]*RoutingModes[^]*Recompute/);
  assert.ok(guide.includes('/frameworks/routing-decision-engine#matched-quality'));
  assert.doesNotMatch(guide,/Planned browser workflow|--profile|--config|\.zip|\$[0-9]|InvestmentExample|ComparisonLab|WorkflowLab/);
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

test('framework and toolkit videos have distinct recordings, local covers and ordered chapters', () => {
  const recordings = Object.values({ ...videos, ...frameworkVideos, ...toolkitVideos });
  assert.equal(new Set(recordings.map(video => video.id)).size, recordings.length);
  const seconds = (clock: string) => {
    const [m, s] = clock.split(':').map(Number);
    return m * 60 + s;
  };
  for (const video of Object.values({ ...frameworkVideos, ...toolkitVideos })) {
    const cover = readFileSync('public' + video.poster);
    assert.equal(cover.toString('ascii', 8, 12), 'WEBP');
    let previous = -1;
    for (const [clock] of video.chapters) {
      assert.ok(seconds(clock) > previous && seconds(clock) < seconds(video.duration));
      previous = seconds(clock);
    }
  }
});
