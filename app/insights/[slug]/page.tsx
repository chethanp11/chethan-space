import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { ContentDetail } from '@/components/content-detail';
import { getCollection, getItem } from '@/lib/content';
import { createContentMetadata } from '@/lib/content-metadata';

export function generateStaticParams() {
  return getCollection('insights').map((item) => ({ slug: item.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = getItem('insights', slug);
  return item ? createContentMetadata(item, `/insights/${slug}`) : {};
}

export default async function InsightPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const item = getItem('insights', slug);
  if (!item) notFound();

  return <ContentDetail item={item} backHref="/insights" backLabel="Back to writing" tone="writing" />;
}
