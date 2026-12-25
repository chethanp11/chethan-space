import Link from 'next/link';
import { economicsSeries, partLabel } from '@/lib/economics';
import { ArticleDecision, PracticalLink, RelatedWriting } from './reading-path';
import { visuals } from '@/lib/visuals';
import { Cover } from './cover';
import { Figure } from './figure';
import type { ComponentProps } from 'react';
import { MDXRemote } from 'next-mdx-remote/rsc';
import rehypePrettyCode from 'rehype-pretty-code';
import remarkGfm from 'remark-gfm';
import { getCollectionMeta, type ContentItem } from '@/lib/content';
import { formatDate } from '@/lib/format';
import { TagList, RepositoryLink } from './cards';
import { HomeBack, ReadingEnd } from './home-back';
import { mdxComponents } from './mdx-components';
import { PageBanner } from './page-banner';

type ContentDetailProps = {
  item: ContentItem;
  backHref: string;
  backLabel: string;
  tone: NonNullable<ComponentProps<typeof PageBanner>['tone']>;
};

export function ContentDetail({ item, backHref, backLabel, tone }: ContentDetailProps) {
  const visual = visuals[item.slug];
  const part = item.economicsPart;
  const series = part ? economicsSeries(getCollectionMeta('insights')) : [];
  const previous = part ? series[part - 2] : undefined;
  const next = part ? series[part] : undefined;
  return (
    <>
      <HomeBack href={backHref} label={backLabel} />
      <div className="wrap pt-5">
        <div className={`feature-banner palette-${visual?.ink ?? 'blue'}`}>
          <PageBanner embedded tone={tone} eyebrow={part ? item.category + ' · ' + partLabel(part) + ' of ' + series.length : item.category} title={item.title} description={item.summary}>
            <div className="byline">
              {item.slug !== 'selective-routing-algorithm' && <span>Illustrative case · Fictional data</span>}
              {item.repository && <RepositoryLink repository={item.repository} />}
              {item.date && <span>{formatDate(item.date)} · {item.readingTime}</span>}
            </div>
          </PageBanner>
          {visual && <Cover visual={visual} repository={item.repository} />}
        </div>
      </div>
      <article className="wrap detail-body">
        <div className="prose prose-ink max-w-prose prose-headings:tracking-tight prose-a:text-brand-blue">
          <MDXRemote
            source={item.body}
            components={{
              ...mdxComponents,
              Figure: () => visual ? <Figure visual={visual} /> : null,
              Decision: () => <ArticleDecision key={item.slug} slug={item.slug} />,
              PracticalLink: () => <PracticalLink slug={item.slug} />
            }}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [[rehypePrettyCode, { theme: 'github-dark' }]] } }}
          />
        </div>
        {part && (
          <nav aria-label="AI Economics" className="series-nav">
            <Link className="more" href="/insights#ai-economics">All of AI Economics</Link>
            <div>
              {previous && <Link href={'/insights/' + previous.slug} rel="prev"><span>← {partLabel(previous.economicsPart)}</span>{previous.title}</Link>}
              {next && <Link href={'/insights/' + next.slug} rel="next"><span>{partLabel(next.economicsPart)} →</span>{next.title}</Link>}
            </div>
          </nav>
        )}
        <RelatedWriting key={item.slug} slug={item.slug} kind={item.kind} />
        <div className="mt-8"><TagList tags={item.tags} /></div>
        <ReadingEnd section={item.kind === 'insights' ? 'writing' : item.kind === 'projects' ? 'projects' : 'frameworks'} />
      </article>
    </>
  );
}
