import { get, list, put } from '@vercel/blob';
import type { Owner } from './admin-auth';
import { parseWorkshopSubmission } from './workshop-validation';

const ownerPath = 'site-admin/owner.json';
const prefix = 'workshop-interest/';

async function readPrivate(path: string) {
  const result = await get(path, { access: 'private', useCache: false });
  if (!result) return null;
  if (result.statusCode !== 200) throw new Error('Cannot read storage.');
  return { value: await new Response(result.stream).json(), etag: result.blob.etag };
}

export async function readOwner() {
  if (process.env.VERCEL_ENV && process.env.VERCEL_ENV !== 'production') throw new Error('Production only.');
  const stored = await readPrivate(ownerPath);
  if (!stored) return { owner: null, etag: null };
  if (!stored.value?.verifier || !stored.value.salt || !stored.etag) throw new Error('Invalid owner record.');
  return { owner: stored.value as Owner, etag: stored.etag };
}

export async function writeOwner(owner: Owner, etag: string | null) {
  // Create once. Later changes must match the version read for this request.
  await put(ownerPath, JSON.stringify(owner), {
    access: 'private', contentType: 'application/json', addRandomSuffix: false,
    ...(etag ? { ifMatch: etag } : { allowOverwrite: false })
  });
}

const pageSize = 10;
export async function workshopOverview(requestedPage: number) {
  if (process.env.WORKSHOP_INTEREST_WEBHOOK_URL) throw new Error('Webhook submissions are stored separately.');
  const entries = [];
  let cursor: string | undefined;
  do {
    const batch = await list({ prefix, cursor });
    for (const blob of batch.blobs) {
      if (!/^workshop-interest\/[a-f0-9-]{36}\.json$/.test(blob.pathname)) continue;
      // Exclude only the known form verification record, without deleting it.
      if (blob.pathname === prefix + '34635c45-811f-4115-8991-a4a6710911df.json') continue;
      entries.push(blob);
    }
    cursor = batch.cursor;
  } while (cursor);
  entries.sort((a, b) => b.uploadedAt.getTime() - a.uploadedAt.getTime());
  const pages = Math.max(1, Math.ceil(entries.length / pageSize));
  const page = Number.isSafeInteger(requestedPage) ? Math.max(1, Math.min(pages, requestedPage)) : 1;
  const first = (page - 1) * pageSize;
  const rows = await Promise.all(entries.slice(first, first + pageSize).map(async item => {
    const data = await readPrivate(item.pathname);
    const record = parseWorkshopSubmission(data?.value);
    if (!record) throw new Error('Unable to read registration.');
    return { ...record, received: item.uploadedAt, id: item.pathname };
  }));
  const weekAgo = Date.now() - 7 * 86400000;
  return { total: entries.length, recent: entries.filter(e => e.uploadedAt.getTime() >= weekAgo).length, rows, page, pages };
}
