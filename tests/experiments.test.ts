import test from 'node:test';
import assert from 'node:assert/strict';
import { nextAction, selectGuide, assessEvidence } from '../lib/experiments.ts';

test('only a fresh, approved draft can proceed and a timeout never authorises a resend', () => {
  for (const free of [true, false]) {
    for (const approved of [true, false]) {
      assert.equal(nextAction(free, approved, 'draft')[0] === 'Ready to send once', free && approved);
      assert.equal(nextAction(free, approved, 'timeout')[0], 'Check the notification service');
      assert.equal(nextAction(free, approved, 'confirmed')[0], 'Done');
    }
  }
});

test('guide selection respects effective dates, missing versions and unresolved conflicts', () => {
  assert.match(selectGuide(2025, false, true)[0], /Policy A/);
  assert.match(selectGuide(2026, false, false)[0], /Policy B/);
  assert.equal(selectGuide(2026, true, false)[0], 'Insufficient evidence');
  assert.equal(selectGuide(2026, false, true)[0], 'Conflicting sources');
});

test('the four evidence checks are mandatory for this comparison', () => {
  for (let mask = 0; mask < 16; mask++) {
    const results = [1, 2, 4, 8].map(bit => Boolean(bit & mask));
    assert.equal(assessEvidence(results)[1].startsWith('Compare'), mask === 15);
  }
});
