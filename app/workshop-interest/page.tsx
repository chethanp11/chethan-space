import type { Metadata } from 'next';
import { HomeBack } from '@/components/home-back';
import { PageBanner } from '@/components/page-banner';
import { WorkshopInterest } from '@/components/workshop-interest';
import { createPageMetadata } from '@/lib/content-metadata';

export const metadata: Metadata = createPageMetadata(
  'Free 10-week workshop',
  'Register interest in a free 10-week workshop for building responsible AI projects with Codex.',
  '/workshop-interest'
);

export default function WorkshopInterestPage() {
  return (
    <>
      <HomeBack href="/beyond-work" label="Back to Beyond Work" />
      <PageBanner
        tone="beyond"
        eyebrow="Free 10-week workshop"
        title="Build with Codex and practical AI tools"
        description="Young builders take an idea from sketch to working demo with AI. Participation is free. A parent or guardian can register interest below."
      />

      <section className="wrap py-8 sm:py-12">
        <WorkshopInterest />
      </section>
    </>
  );
}
