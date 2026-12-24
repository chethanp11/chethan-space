import type { Metadata } from 'next';
import { HomeBack } from '@/components/home-back';
import { PageBanner } from '@/components/page-banner';
import { WorkshopInterest } from '@/components/workshop-interest';
import { createPageMetadata } from '@/lib/content-metadata';

export const metadata: Metadata = createPageMetadata(
  'Free 3-day workshop',
  'Register interest in a free 3-day workshop for building responsible AI projects with Codex.',
  '/workshop-interest'
);

export default function WorkshopInterestPage() {
  return (
    <>
      <HomeBack href="/beyond-work" label="Back to Beyond Work" />
      <PageBanner
        tone="beyond"
        eyebrow="Free 3-day workshop"
        title="Build with Codex and practical AI tools"
        description="Young builders start with an idea, build a small project with AI and show how it works. A parent or guardian can register interest below."
      />

      <section className="wrap py-8 sm:py-12">
        <ol className="mb-9 grid gap-4 sm:grid-cols-3">
          {[
            ['Choose an idea', 'Pick a problem you care about and sketch how your project should work.'],
            ['Build a first version', 'Use Codex to build one feature. Try it out and work through any bugs.'],
            ['Test and share', 'Ask someone to try your project, make one improvement and give a short demo.']
          ].map(([title, detail], i) => (
            <li key={title} className="rounded-2xl border border-ink-200 bg-ink-50 p-5">
              <p className="kicker">Day {i + 1}</p>
              <h2 className="mt-3 text-xl font-bold">{title}</h2>
              <p className="mt-2 text-ink-700">{detail}</p>
            </li>
          ))}
        </ol>
        <WorkshopInterest />
      </section>
    </>
  );
}
