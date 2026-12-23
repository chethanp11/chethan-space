import type { Metadata } from 'next';
import { ContentIndex } from '@/components/content-index';
import { HomeBack } from '@/components/home-back';
import { PageBanner } from '@/components/page-banner';
import { getCollectionMeta } from '@/lib/content';
import { createPageMetadata } from '@/lib/content-metadata';

export const metadata: Metadata = createPageMetadata(
  'Writing',
  'Field notes on evaluating AI agents, analytics and engineering leadership.',
  '/insights'
);

export default function InsightsPage() {
  return <>
    <HomeBack />
    <PageBanner tone="writing" eyebrow="Writing" title="Field notes" description="What I’m learning about building and testing AI agents, working with data and leading analytics teams." />
    <section className="mx-auto max-w-content px-5 py-14 sm:py-16">
      <ContentIndex items={getCollectionMeta('insights')} basePath="/insights" />
    </section>
  </>;
}
