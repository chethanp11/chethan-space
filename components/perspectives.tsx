import Link from 'next/link';
import { getCollectionMeta } from '@/lib/content';
import { siteConfig } from '@/lib/site';
import { videos } from '@/lib/videos';
import { visuals } from '@/lib/visuals';
import { ReadingList } from './cards';
import { FeaturedCost } from './featured-cost';

export function Perspectives() {
  const writing = getCollectionMeta('insights');
  const lead = writing.find(item => item.slug === videos.routing.article)!;
  const selected = [
    videos.memory.article,
    'governance-first-ai',
    'context-engineering-for-enterprise-ai',
    'does-human-review-catch-mistakes',
    videos.review.article
  ].map(slug => writing.find(item => item.slug === slug)!);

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
        <article className="lead-story">
          <div>
            <div className="flex items-center justify-between gap-2 text-sm font-bold text-blue-200">
              <span>Featured · {lead.readingTime}</span>
              <span>In-depth</span>
            </div>
            <h3><Link href={`/insights/${lead.slug}`}>{lead.title}</Link></h3>
            <p>{lead.summary}</p>
            <Link className="more" href={`/insights/${lead.slug}`}>Read the article →</Link>
          </div>
          <FeaturedCost costs={visuals[lead.slug].values!} />
        </article>
        <ReadingList items={selected} />
        <Link className="more mt-4" href="/insights">Search all writing →</Link>
      </div>
    </section>
  );
}
