'use client';

import { useState } from 'react';
import Link from 'next/link';
import type { ContentMeta } from '@/lib/content';
import { partLabel } from '@/lib/economics';
import { topicArticles, writingTopics } from '@/lib/writing';
import { siteConfig } from '@/lib/site';
import { visuals } from '@/lib/visuals';
import { ReadingList } from './cards';
import { FeaturedCost } from './featured-cost';
import { Icon } from './icons';
import { Cover } from './cover';

export function Perspectives({ writing }: { writing: ContentMeta[] }) {
  const [selected, select] = useState(0);
  const topic = writingTopics[selected];
  const [lead, ...remaining] = topicArticles(writing, topic.name);
  const visual = visuals[lead.slug];

  return (
    <section id="writing" aria-labelledby="perspectives" className="tint">
      <div className="wrap band">
        <div className="heading">
          <div>
            <p className="kicker">Writing</p>
            <h2 id="perspectives">{siteConfig.writingHeading}</h2>
          </div>
          <Link className="more" href="/insights">All writing ({writing.length}) →</Link>
        </div>
        <div role="group" aria-label="Writing categories" className="writing-topics">
          {writingTopics.map((entry, i) => (
            <button key={entry.id} type="button" aria-pressed={selected === i}
              aria-controls="selected-writing" onClick={() => select(i)}>
              <Icon name={entry.icon} />
              <strong>{entry.name}</strong>
              <span>{entry.summary}</span>
            </button>
          ))}
        </div>
        <div id="selected-writing" aria-labelledby="selected-topic">
          <h3 id="selected-topic" className="sr-only" aria-live="polite">{topic.name} · {remaining.length + 1} articles</h3>
          <article className="lead-story" key={lead.slug}>
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 text-sm font-bold text-blue-200">
                <span>{lead.seriesPart ? partLabel(lead.seriesPart) : topic.name} · {lead.readingTime}</span>
                {lead.status && <span className="preview-label">{lead.status}</span>}
              </div>
              <h3><Link href={'/insights/' + lead.slug}>{lead.title}</Link></h3>
              <p>{lead.summary}</p>
              <Link className="more" href={'/insights/' + lead.slug}>{lead.status ? 'Read the preview' : 'Read the article'} →</Link>
            </div>
            {lead.economicsPart === 1 && visual.values
              ? <FeaturedCost costs={visual.values} />
              : <Cover visual={visual} />}
          </article>
          <ReadingList items={remaining} />
          <Link className="more mt-4" href={'/insights#' + topic.id}>Browse {topic.name} →</Link>
        </div>
      </div>
    </section>
  );
}
