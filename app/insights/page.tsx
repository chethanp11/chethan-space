import type { Metadata } from 'next';
import { ContentIndex } from '@/components/content-index';
import { HomeBack } from '@/components/home-back';
import { PageBanner } from '@/components/page-banner';
import { getCollectionMeta } from '@/lib/content';
import { siteConfig } from '@/lib/site';
import { createPageMetadata } from '@/lib/content-metadata';

export const metadata: Metadata = createPageMetadata(
  'My Perspectives | Writing',
  'AI Economics, AI Security and AI Transformation in banking and insurance.',
  '/insights'
);

export default function InsightsPage() {
  return <>
    <HomeBack />
    <PageBanner tone="writing" eyebrow="Writing" title={siteConfig.writingHeading} description="I explore three questions about AI in banking and insurance. What does it cost? How do we keep it safe? How does it change the work? The examples are fictional and the views are my own." />
    <section className="mx-auto max-w-content px-5 pt-8 pb-16">
      <ContentIndex items={getCollectionMeta('insights')} basePath="/insights" />
    </section>
  </>;
}
