import type { Metadata } from 'next';
import { ContentIndex } from '@/components/content-index';
import { HomeBack } from '@/components/home-back';
import { PageBanner } from '@/components/page-banner';
import { getCollectionMeta } from '@/lib/content';
import { createPageMetadata } from '@/lib/content-metadata';

export const metadata: Metadata = createPageMetadata(
  'Writing',
  'Practical perspectives on AI safety, evaluations and analytics leadership.',
  '/insights'
);

export default function InsightsPage() {
  return <>
    <HomeBack />
    <PageBanner tone="writing" eyebrow="Writing" title="Perspectives on enterprise AI" description="How do we know when an AI system is ready for people to rely on? I write about that question from the perspective of an engineer and an analytics leader." />
    <section className="mx-auto max-w-content px-5 py-14 sm:py-16">
      <ContentIndex items={getCollectionMeta('insights')} basePath="/insights" />
    </section>
  </>;
}
