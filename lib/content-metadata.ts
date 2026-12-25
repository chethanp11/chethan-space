import type { Metadata } from 'next';
import type { ContentItem } from './content';
import { siteConfig } from './site';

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
      images: [{ url: '/og', width: 1200, height: 630 }]
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ['/og']
    }
  };
}

export function createContentMetadata(item: ContentItem, pathname: string): Metadata {
  const url = new URL(pathname, siteConfig.url).toString();

  const routing = item.slug === 'selective-routing-algorithm';
  const preview = item.kind === 'insights' && item.status;
  const image = item.kind === 'insights' ? `/share/${item.slug}?v=${preview ? '7-preview' : '7'}` : routing ? '/share/selective-routing-algorithm?v=2' : `/share/${item.slug}?v=3`;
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
