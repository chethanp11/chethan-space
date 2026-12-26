import test from 'node:test';
import assert from 'node:assert/strict';
import { simulate, presets } from '../components/routing/economics.js';

test('the article and tool compare routing against the same fixed specialists', () => {
  const baseline = simulate();
  assert.deepEqual(baseline.rows.map(row => Math.round(row.first.monthly * 100)), [634200, 854200, 814200]);
  assert.equal(baseline.payback, 12);
  assert.equal(Math.round(baseline.net * 100), 480000);
  assert.equal(baseline.winner, 'C');
  for (const scenario of [presets.Releases, presets['Quality failure'], { medium: 2.5 }]) {
    assert.equal(simulate(scenario).winner, 'B');
  }
});
