import Link from 'next/link';
import { getCollectionMeta, type ContentKind } from '@/lib/content';
import { decisions } from '@/lib/perspectives';
import { visuals } from '@/lib/visuals';
import { Cover } from './cover';
import { DecisionPath } from './decision';

export function ArticleDecision({ slug }: { slug: string }) {
  const { question, options } = decisions[slug];
  return <DecisionPath question={question} options={options} />;
}

export function PracticalLink({ slug }: { slug: string }) {
  const { related, connection } = decisions[slug];
  const [, kind, target] = related.split('/');
  const item = getCollectionMeta(kind as ContentKind).find(entry => entry.slug === target)!;
  return (
    <aside className="not-prose companion">
      <div>
        <p className="kicker">{kind === 'projects' ? 'Engineering tool' : 'Framework'}</p>
        <h3><Link href={related}>{item.title}</Link></h3>
      </div>
      <Cover visual={visuals[target]} repository={item.repository} />
      <p>{connection}</p>
      <Link className="more" href={related}>{kind === 'projects' ? 'See the technical walkthrough' : 'Try the framework'} →</Link>
    </aside>
  );
}

export function RelatedWriting({ slug, kind }: { slug: string; kind: ContentKind }) {
  if (kind === 'insights' || slug === 'selective-routing-algorithm') return null;
  const articles = getCollectionMeta('insights').filter(item => decisions[item.slug]?.related === `/${kind}/${slug}`);
  if (!articles.length) return null;
  return (
    <nav aria-label="Related perspectives" className="related-writing">
      <p className="kicker">Related perspectives</p>
      {articles.map(article => (
        <Link key={article.slug} href={`/insights/${article.slug}`}>
          <Cover visual={visuals[article.slug]} />
          <strong>{article.title}</strong>
          <span aria-hidden="true">→</span>
        </Link>
      ))}
    </nav>
  );
}
