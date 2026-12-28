import { StudioVisual } from './routing/studio-visual';
import { WorkflowMap, RoutingModes, StudioCommands } from './routing/toolkit';
import { EngineExample, Architecture, QualityLab, AssignmentLab, InvestmentLab, Verdict } from './routing/engine';
import { Workflow, ModelChoices } from './routing/article-figures';
import { RoutingChoice, CombinationGrid } from './routing/article-interactive';
import { RoutingInteractions } from './routing/interactions';
import './routing/pages.css';
import Link from 'next/link';
import { partLabel } from '@/lib/economics';
import { writingTopics, topicArticles } from '@/lib/writing';
import { Video } from './video';
import type { VideoKey } from '@/lib/videos';
import { ArticleDecision, PracticalLink, RelatedWriting } from './reading-path';
import { visuals } from '@/lib/visuals';
import { Cover } from './cover';
import { JourneyNav, PlannedVideo } from './routing/journey';
import { Figure } from './figure';
import { Fragment, type ComponentProps } from 'react';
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
  const routing = item.slug === 'routing-decision-engine' ? 'tool' : item.slug === 'when-is-a-second-model-worth-it' ? 'article' : null;
  const visual = visuals[item.slug];
  const part = item.seriesPart;
  const topic = item.kind === 'insights' ? writingTopics.find(entry => entry.name === item.category) : undefined;
  const series = topic ? topicArticles(getCollectionMeta('insights'), topic.name) : [];
  const index = series.findIndex(entry => entry.slug === item.slug);
  const previous = series[index - 1];
  const next = series[index + 1];
  return (
    <>
      <HomeBack href={backHref} label={backLabel} />
      <div className="wrap pt-5" id={routing ? "routing-start" : undefined}>
        <div className={`feature-banner palette-${visual?.ink ?? 'blue'}`}>
          <PageBanner embedded tone={tone} eyebrow={part ? item.category + ' · ' + partLabel(part) + ' of ' + series.length : item.category} title={item.title} description={item.opening ?? item.summary}>
            {topic && item.status && (
              <p className="preview-note"><strong>You’re reading a preview.</strong> {item.status}.</p>
            )}
            <div className="byline">
              {!routing && (item.slug === 'model-routing-toolkit' ? <a className="more" href="#github">Start the guide ↓</a> : <span>Example</span>)}
              {topic && !routing && <a className="more" href="#resources">Related resources &amp; video ↓</a>}
              {item.repository && <RepositoryLink repository={item.repository} />}
              {item.date && <span>{formatDate(item.date)} · {item.readingTime}</span>}
            </div>
          </PageBanner>
          {visual && <Cover visual={visual} repository={item.repository} />}
        </div>
        <JourneyNav slug={item.slug} />
      </div>
      <article className={routing ? "wrap detail-body routing-body" : "wrap detail-body"}>
        <div className={routing ? 'route-story' : (item.slug === 'model-routing-toolkit' ? 'route-guide ' : '') + 'prose prose-ink max-w-prose prose-headings:tracking-tight prose-a:text-brand-blue'}>
          <MDXRemote
            source={item.body}
            components={{
              ...mdxComponents,
              PlannedVideo, RoutingInteractions,
              ...(item.slug === 'model-routing-toolkit' && { WorkflowMap, RoutingModes, StudioCommands, StudioVisual }),
              ...(routing === 'tool' && { EngineExample, QualityLab, AssignmentLab, InvestmentLab, Verdict }),
              ...(routing === 'article' && { Workflow, ModelChoices, CombinationGrid }),
              ...(routing && { a: "a", h2: "h2", h3: "h3", Para: "p", p: Fragment } as const),
              ...(topic && { Video: ({ topic }: { topic: VideoKey }) => <div id={topic === 'routingEconomics' || topic === 'routingPlanner' ? `article-video-${topic}` : 'article-video'}><Video topic={topic} /></div> }),
              Figure: routing === 'article' ? RoutingChoice : routing === 'tool' ? Architecture : () => visual ? <Figure visual={visual} /> : null,
              Decision: () => <ArticleDecision key={item.slug} slug={item.slug} />,
              PracticalLink: () => <PracticalLink slug={item.slug} />
            }}
            options={{ mdxOptions: { remarkPlugins: [remarkGfm], rehypePlugins: [[rehypePrettyCode, { theme: 'github-dark' }]] } }}
          />
        </div>
        {topic && !routing && (
          <nav aria-label={topic.name} className="series-nav">
            <Link className="more" href={'/insights#' + topic.id}>All of {topic.name}</Link>
            <div>
              {previous && <Link href={'/insights/' + previous.slug} rel="prev"><span>← {previous.seriesPart ? partLabel(previous.seriesPart) : 'Previous'}</span>{previous.title}</Link>}
              {next && <Link href={'/insights/' + next.slug} rel="next"><span>{next.seriesPart ? partLabel(next.seriesPart) : 'Next'} →</span>{next.title}</Link>}
            </div>
          </nav>
        )}
        <RelatedWriting key={item.slug} slug={item.slug} kind={item.kind} />
        {!routing && <div className="mt-8"><TagList tags={item.tags} /></div>}
        <ReadingEnd section={item.kind === 'insights' ? 'writing' : item.kind === 'projects' ? 'projects' : 'frameworks'} />
      </article>
    </>
  );
}
