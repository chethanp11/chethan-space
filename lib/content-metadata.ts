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

export function createPageMetadata(title: string, description: string, pathname: string): Metadata {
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
      images: [shareImage]
    },
    twitter: {
      card: 'summary_large_image',
      site: xHandle,
      creator: xHandle,
      title,
      description,
      images: [shareImage]
    }
  };
}

export function createContentMetadata(item: ContentItem, pathname: string): Metadata {
  const url = new URL(pathname, siteConfig.url).toString();

  const routing = item.slug === 'routing-assessment-framework';
  const preview = item.kind === 'insights' && item.status;
  const portfolio = item.kind === 'insights' && item.slug === 'when-is-a-second-model-worth-it';
  const image = item.slug === 'routepathopt' ? '/share/routepathopt?v=4' : portfolio ? `/share/${item.slug}?v=11` : item.kind === 'insights' ? `/share/${item.slug}?v=8` : routing ? `/share/${item.slug}?v=4` : `/share/${item.slug}?v=3`;
  const alt = item.slug === 'routepathopt' ? 'RoutePathOpt – Routing Path Optimizer. Two analysis paths share a planner and a drafter.' : portfolio ? `${item.title} Two tracks lead to different costs.`
    : routing ? 'Routing Assessment Framework. A switch chooses one of three model paths.' : item.title;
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
      images: [{ url: image, width: 1200, height: 630, type: portfolio ? 'image/jpeg' : 'image/png', alt }]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: item.summary,
      images: [image]
    }
  };
}
