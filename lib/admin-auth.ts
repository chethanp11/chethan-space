import { createHash, randomBytes, scrypt, timingSafeEqual } from 'node:crypto';

export const sessionSeconds = 30 * 60;
export const cookieName = '__Host-chethan-admin';

export type Owner = {
  salt: string;
  verifier: string;
  session: string;
  expires: number;
  failures: number;
  retryAfter: number;
};

export function digest(value: string) {
  return createHash('sha256').update(value).digest('hex');
}

function matches(actual: string, expected: string) {
  return /^[a-f0-9]{64}$/.test(expected) && timingSafeEqual(Buffer.from(actual, 'hex'), Buffer.from(expected, 'hex'));
}

// Only the digest of a random single-use invitation belongs here. No default password.
export function validInvite(code: string, now = Date.now()) {
  const expected = process.env.ADMIN_INVITE_DIGEST || '1b86b82102aa681dcca81da677cce107e21363ddab071afa5820c786760c1957';
  const end = Date.parse(process.env.ADMIN_INVITE_EXPIRY || '2026-12-31T23:59:59+05:30');
  return now < end && matches(digest(code.trim()), expected);
}

function derive(password: string, salt: string) {
  return new Promise<string>((resolve, reject) => {
    scrypt(password, salt, 32, { N: 131072, r: 8, p: 1, maxmem: 192 * 1024 * 1024 },
      (err, key) => err ? reject(err) : resolve(key.toString('hex')));
  });
}

export function signedIn(owner: Owner | null, token?: string, now = Date.now()) {
  return !!(owner && token && owner.expires > now && matches(digest(token), owner.session));
}

export function endSession(owner: Owner): Owner {
  return { ...owner, session: '', expires: 0 };
}

export async function authenticate(owner: Owner | null, password: string, invite: string, now = Date.now()) {
  if (owner && now < owner.retryAfter) return { status: 'wait' } as const;
  if (!owner && !validInvite(invite, now)) return { status: 'invalid' } as const;
  if (password.length < 15 || password.length > 128 || !password.trim()) return { status: 'length' } as const;
  const salt = owner?.salt ?? randomBytes(16).toString('hex');
  const verifier = await derive(password, salt);
  if (owner && !matches(verifier, owner.verifier)) {
    const failures = Math.min(10, owner.failures + 1);
    const cooldown = failures < 3 ? 0 : Math.min(60, 2 ** (failures - 2)) * 1000;
    return { status: 'invalid', updated: { ...owner, failures, retryAfter: now + cooldown } } as const;
  }
  const token = randomBytes(32).toString('base64url');
  return {
    status: 'ok', token,
    updated: { salt, verifier, session: digest(token), expires: now + sessionSeconds * 1000, failures: 0, retryAfter: 0 }
  } as const;
}
