import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { ContentMeta } from './content';
import { siteConfig } from './site.ts';
import { visuals } from './visuals.ts';

const descriptions = new Map([
  ['when-is-a-second-model-worth-it', 'Two tracks lead to different costs.'],
  ['routing-decision-engine', 'A switch connects three model choices.'],
  ['model-routing-toolkit', 'Two model paths split and rejoin.']
]);

// Bump for changes to the shared layout or the inline Toolkit drawing.
// Changes to the cover file, title or description automatically get a new URL.
const designVersion = 1;

export function routingCard({ slug, title, category, summary }: ContentMeta) {
  const description = descriptions.get(slug);
  if (!description) return;
  const { coverSrc, ink } = visuals[slug];
  const key = createHash('sha256').update(JSON.stringify([
    designVersion, slug, title, category, summary, ink, description, siteConfig.author
  ]));
  if (coverSrc) key.update(readFileSync(join(process.cwd(), 'public', coverSrc)));
  const revision = key.digest('hex').slice(0, 12);
  return {
    filename: `${slug}-${revision}.jpg`,
    alt: title + (title.endsWith('?') ? ' ' : '. ') + description
  };
}
