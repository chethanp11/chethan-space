import type { Metadata } from 'next';
import { Frameworks } from '@/components/frameworks';
import { ContentIndex } from '@/components/content-index';
import { HomeBack } from '@/components/home-back';
import { PageBanner } from '@/components/page-banner';
import { getCollectionMeta } from '@/lib/content';
import { createPageMetadata } from '@/lib/content-metadata';

export const metadata: Metadata = createPageMetadata(
  'Projects',
  'Engineering tools and implementation guides for teams building enterprise AI.',
  '/projects'
);

const projectSections = [
  { href: '#systems', label: 'Tools' },
  { href: '#frameworks', label: 'Frameworks' }
];

export default function ProjectsPage() {
  return <>
    <HomeBack />
    <PageBanner
      tone="projects"
      eyebrow="Tools and frameworks"
      title="Enterprise AI in practice"
      description="How much should an agent remember? When does a second model justify the extra testing? These tools and guides help teams work through those decisions."
    >
      <div className="flex flex-wrap gap-2">
        {projectSections.map((section) => (
          <a key={section.href} href={section.href} className="rounded-full border border-brand-copper/30 bg-white/70 px-4 py-2 text-sm font-semibold text-brand-navy transition hover:bg-brand-sky hover:text-brand-navy dark:border-ink-700 dark:bg-ink-900/60 dark:text-ink-100 dark:hover:bg-brand-sky dark:hover:text-brand-navy">
            {section.label}
          </a>
        ))}
      </div>
    </PageBanner>

    <section id="systems" className="scroll-mt-28 mx-auto max-w-content px-5 py-14">
      <div className="mb-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue dark:text-brand-sand">Enterprise AI</p>
        <h2 className="text-3xl font-semibold tracking-tight text-brand-navy dark:text-white">Engineering tools</h2>
      </div>
      <ContentIndex items={getCollectionMeta('projects')} basePath="/projects" />
    </section>

    <div id="lab" className="tint">
      <Frameworks />
    </div>
  </>;
}
