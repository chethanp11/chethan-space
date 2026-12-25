import Link from 'next/link';
import { getCollectionMeta } from '@/lib/content';
import { economicsIntro, economicsSeries, partLabel } from '@/lib/economics';
import { visuals } from '@/lib/visuals';
import { ReadingList } from './cards';
import { FeaturedCost } from './featured-cost';

export function Perspectives() {
  const writing = getCollectionMeta('insights');
  const [lead, ...remaining] = economicsSeries(writing);

  return (
    <section id="writing" aria-labelledby="perspectives" className="tint">
      <div className="wrap band">
        <div className="heading">
          <div>
            <p className="kicker">Writing</p>
            <h2 id="perspectives">AI Economics</h2>
            <p className="mt-3 max-w-2xl text-ink-700">{economicsIntro}</p>
          </div>
          <Link className="more" href="/insights">All writing ({writing.length}) →</Link>
        </div>
        <article className="lead-story">
          <div>
            <div className="flex items-center justify-between gap-2 text-sm font-bold text-blue-200">
              <span>{partLabel(lead.economicsPart)} · {lead.readingTime}</span>
              <span>In-depth</span>
            </div>
            <h3><Link href={`/insights/${lead.slug}`}>{lead.title}</Link></h3>
            <p>{lead.summary}</p>
            <Link className="more" href={`/insights/${lead.slug}`}>Read the article →</Link>
          </div>
          <FeaturedCost costs={visuals[lead.slug].values!} />
        </article>
        <ReadingList items={remaining} />
        <Link className="more mt-4" href="/insights">Explore all writing →</Link>
      </div>
    </section>
  );
}
