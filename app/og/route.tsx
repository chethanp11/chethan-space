import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { shareImagePath } from '@/lib/content-metadata';

// Keep the original image URL working for crawlers with cached page metadata.
export const dynamic = 'force-static';

export async function GET() {
  const image = await readFile(join(process.cwd(), 'public', shareImagePath));
  return new Response(image, { headers: { 'Content-Type': 'image/jpeg' } });
}
