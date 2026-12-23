import type { Metadata } from 'next';
import { ContentCard } from '@/components/cards';
import { ContentIndex } from '@/components/content-index';
import { HomeBack } from '@/components/home-back';
import { PageBanner } from '@/components/page-banner';
import { getCollection, getCollectionMeta } from '@/lib/content';
import { createPageMetadata } from '@/lib/content-metadata';

export const metadata: Metadata = createPageMetadata(
  'Projects',
  'Engineering tools and decision guides for teams building enterprise AI.',
  '/projects'
);

const projectSections = [
  { href: '#systems', label: 'Systems' },
  { href: '#frameworks', label: 'Frameworks' },
  { href: '#lab', label: 'Evaluations' }
];

export default function ProjectsPage() {
  const frameworks = getCollection('frameworks');
  const lab = getCollection('lab');

  return <>
    <HomeBack />
    <PageBanner
      tone="projects"
      eyebrow="Projects"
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
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue dark:text-brand-sand">Systems</p>
        <h2 className="text-3xl font-semibold tracking-tight text-brand-navy dark:text-white">Python tools</h2>
      </div>
      <ContentIndex items={getCollectionMeta('projects')} basePath="/projects" />
    </section>

    <section id="frameworks" className="scroll-mt-28 mx-auto max-w-content px-5 py-14">
      <div className="mb-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue dark:text-brand-sand">Frameworks</p>
        <h2 className="text-3xl font-semibold tracking-tight text-brand-navy dark:text-white">Decision guides</h2>
      </div>
      <div className="grid gap-5 md:grid-cols-2">{frameworks.map((item) => <ContentCard key={item.slug} item={item} href={`/frameworks/${item.slug}`} />)}</div>
    </section>

    <section id="lab" className="scroll-mt-28 mx-auto max-w-content px-5 py-14">
      <div className="mb-8">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.22em] text-brand-blue dark:text-brand-sand">Evaluations</p>
        <h2 className="text-3xl font-semibold tracking-tight text-brand-navy dark:text-white">Evidence review</h2>
      </div>
      <div className="grid gap-5 md:grid-cols-2">{lab.map((item) => <ContentCard key={item.slug} item={item} href={`/lab/${item.slug}`} />)}</div>
    </section>
  </>;
}
