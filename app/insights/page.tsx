import type { Metadata } from 'next';
import { ContentIndex } from '@/components/content-index';
import { HomeBack } from '@/components/home-back';
import { PageBanner } from '@/components/page-banner';
import { getCollectionMeta } from '@/lib/content';
import { siteConfig } from '@/lib/site';
import { createPageMetadata } from '@/lib/content-metadata';

export const metadata: Metadata = createPageMetadata(
  'Writing',
  'AI Economics and other perspectives on enterprise AI, safety and evaluations in banking and insurance.',
  '/insights'
);

export default function InsightsPage() {
  return <>
    <HomeBack />
    <PageBanner tone="writing" eyebrow="Writing" title={siteConfig.writingHeading} description="How I weigh cost, quality and risk in AI systems for banking and insurance. All examples are fictional and the views are my own." />
    <section className="mx-auto max-w-content px-5 py-14 sm:py-16">
      <ContentIndex items={getCollectionMeta('insights')} basePath="/insights" />
    </section>
  </>;
}
