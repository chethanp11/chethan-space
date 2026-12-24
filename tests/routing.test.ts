import assert from 'node:assert/strict';
import test from 'node:test';
import { traceCoding } from '../lib/routing-example.ts';

test('coding keeps the reserve out of normal selection', () => {
  assert.equal(traceCoding(78).result, 'Use C');
  assert.equal(traceCoding(85).result, 'Use D');
  assert.deepEqual(traceCoding(85, 8000).rows.map(row => row.id), ['C', 'D']);
});

test('coding checks buffered cost before fallback and review', () => {
  const backup = traceCoding(85, 7500);
  assert.deepEqual(backup.rows.map(row => row.verdict), ['Below minimum', 'Over budget', 'Eligible']);
  assert.equal(backup.result, 'Use fallback E');
  assert.equal(traceCoding(85, 6000).result, 'Use fallback E');
  assert.equal(traceCoding(85, 5500).result, 'Request review');
});
