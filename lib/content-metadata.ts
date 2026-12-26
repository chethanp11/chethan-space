import type { Metadata } from 'next';
import type { ContentItem } from './content';
import { siteConfig } from './site.ts';

export const shareImagePath = '/images/chethan-trusted-ai-v1.jpg';
const shareImage = {
  url: new URL(shareImagePath, siteConfig.url).toString(),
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
      title,
      description,
      images: [shareImage]
    }
  };
}

export function createContentMetadata(item: ContentItem, pathname: string): Metadata {
  const url = new URL(pathname, siteConfig.url).toString();

  const routing = item.slug === 'selective-routing-algorithm';
  const preview = item.kind === 'insights' && item.status;
  const image = item.kind === 'insights' ? `/share/${item.slug}?v=8` : routing ? '/share/selective-routing-algorithm?v=2' : `/share/${item.slug}?v=3`;
  const title = routing ? 'Selective model routing — when does a second model earn its place?' : item.title;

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
      images: [{ url: image, width: 1200, height: 630, type: 'image/png',
        alt: routing ? 'Four tasks and four models, with 16 unrestricted pairs and five selective pairs.' : item.title }]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: item.summary,
      images: [image]
    }
  };
}
