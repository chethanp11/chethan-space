import { routingCard } from './routing-preview.ts';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import type { Metadata } from 'next';
import type { ContentItem } from './content';
import { siteConfig } from './site.ts';

export const shareImagePath = '/images/chethan-trusted-ai-v1.jpg';
// Only the image gets a new cache key when its bytes change. Shared page URLs stay clean.
const portrait = readFileSync(join(process.cwd(), 'public', shareImagePath));
const imageUrl = new URL(shareImagePath, siteConfig.url);
imageUrl.searchParams.set('rev', createHash('sha256').update(portrait).digest('hex').slice(0, 16));
const xHandle = '@' + new URL(siteConfig.links.x).pathname.split('/')[1];
const shareImage = {
  url: imageUrl.href,
  width: 1200,
  height: 630,
  type: 'image/jpeg',
  alt: 'Illustrated portrait of Chethan Puttegowda, Principal AI Engineer. Helping teams build AI they can trust.'
};

export function createPageMetadata(title: string, description: string, pathname: string, image = shareImage): Metadata {
  const url = new URL(pathname, siteConfig.url).toString();

  return {
    title,
    description,
    alternates: { canonical: pathname },
    openGraph: {
      title,
      description,
      type: 'website',
      url,
      siteName: siteConfig.name,
      images: [image]
    },
    twitter: {
      card: 'summary_large_image',
      site: xHandle,
      creator: xHandle,
      title,
      description,
      images: [image]
    }
  };
}

export function createContentMetadata(item: ContentItem, pathname: string): Metadata {
  const url = new URL(pathname, siteConfig.url).toString();

  const preview = item.kind === 'insights' && item.status;
  const card = routingCard(item);
  const image = card ? `/share/${card.filename}` : `/share/${item.slug}?v=${item.kind === 'insights' ? 8 : 3}`;
  const alt = card?.alt ?? item.title;
  const title = item.title;

  return {
    title: item.title,
    description: item.summary,
    alternates: { canonical: pathname },
    openGraph: {
      title,
      description: item.summary,
      type: 'article',
      url,
      siteName: siteConfig.name,
      publishedTime: preview ? undefined : item.date,
      images: [{ url: image, width: 1200, height: 630, type: card ? 'image/jpeg' : 'image/png', alt }]
    },
    twitter: {
      card: 'summary_large_image',
      ...(card && { site: xHandle, creator: xHandle }),
      title,
      description: item.summary,
      images: card ? [{ url: image, alt, width: 1200, height: 630 }] : [image]
    }
  };
}
