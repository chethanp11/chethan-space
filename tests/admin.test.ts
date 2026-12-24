import assert from 'node:assert/strict';
import test from 'node:test';
import { randomBytes } from 'node:crypto';
import { authenticate, digest, endSession, sessionSeconds, signedIn, validInvite } from '../lib/admin-auth.ts';

const invite = randomBytes(18).toString('base64url');
const secret = randomBytes(24).toString('base64url');
const now = Date.now();
process.env.ADMIN_INVITE_DIGEST = digest(invite);
process.env.ADMIN_INVITE_EXPIRY = new Date(now + 30000).toISOString();

test('setup must use a valid, unexpired invite and a long password', async () => {
  assert.equal(validInvite(invite, now + 30001), false);
  assert.equal((await authenticate(null, secret, 'invalid', now)).status, 'invalid');
  assert.equal((await authenticate(null, 'short', invite, now)).status, 'length');
  assert.equal(signedIn(null, invite), false);
});

test('owner session expires, rotates on sign-in, and is revoked on sign-out', async () => {
  const first = await authenticate(null, secret, invite, now);
  assert.equal(first.status, 'ok');
  assert.ok(!JSON.stringify(first.updated).includes(secret));
  assert.ok(!JSON.stringify(first.updated).includes(first.token));
  assert.ok(signedIn(first.updated, first.token, now));
  assert.equal(signedIn(first.updated, 'wrong', now), false);
  assert.equal(signedIn(first.updated, first.token, now + sessionSeconds * 1000), false);
  assert.equal(signedIn(endSession(first.updated), first.token, now), false);
  const wrong = await authenticate({ ...first.updated, failures: 2 }, secret + 'x', invite, now);
  assert.equal(wrong.status, 'invalid');
  assert.ok(wrong.updated);
  assert.equal((await authenticate(wrong.updated, secret, '', now)).status, 'wait');
  const next = await authenticate(wrong.updated, secret, '', now + 65000);
  assert.equal(next.status, 'ok');
  assert.equal(signedIn(next.updated, first.token, now + 65000), false);
  assert.ok(signedIn(next.updated, next.token, now + 65000));
});
