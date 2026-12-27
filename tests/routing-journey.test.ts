import assert from 'node:assert/strict';
import test from 'node:test';
import { getItem } from '../lib/content.ts';

const article = getItem('insights', 'when-is-a-second-model-worth-it')!.body;
const framework = getItem('frameworks', 'routecostcheck')!.body;
const tool = getItem('projects', 'routepathopt')!.body;

test('all three routing pages lead to the same tested exchange', () => {
  for (const page of [article, framework, tool]) {
    assert.ok(page.includes('https://github.com/chethanp11/routecostcheck/blob/main/docs/HANDOFF.md#run-both-packages'));
  }
  assert.ok(article.includes('<DecisionSteps kind="cycle" />'));
  assert.ok(article.includes('id="engineering"'));
  assert.ok(tool.includes('/frameworks/routecostcheck#matched-quality'));
  assert.ok(framework.includes('id="matched-quality"'));
  assert.ok(framework.includes('/projects/routepathopt#compare'));
  assert.ok(tool.includes('/insights/when-is-a-second-model-worth-it#engineering'));
});

test('website examples explicitly select the tutorial and match current GitHub entry points', () => {
  assert.ok(framework.includes('routecostcheck --scenario default'));
  assert.ok(framework.includes('compare_strategies(demo=True)'));
  assert.ok(framework.includes('examples.portfolio.pilot --export pilot.json'));
  assert.doesNotMatch(framework, /compare_strategies\(\)|lab\/results\.json/);
  assert.ok(tool.includes('github.com/chethanp11/routepathopt#quick-start'));
  assert.ok(tool.includes('docs/PROFILING.md#collect-usage-by-stage'));
  assert.doesNotMatch(tool, /#run-from-a-clean-checkout/);
});
