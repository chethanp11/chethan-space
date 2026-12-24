import { getCollectionMeta } from '@/lib/content';
import { ContentCard } from './cards';

export function Frameworks() {
  const guides = [...getCollectionMeta('frameworks'), ...getCollectionMeta('lab')];

  return (
    <section className="wrap band" id="frameworks" aria-labelledby="guides-heading">
      <div className="heading">
        <div>
          <p className="kicker">Frameworks</p>
          <h2 id="guides-heading">Designing AI workflows</h2>
        </div>
      </div>
      <div className="grid gap-5 lg:grid-cols-3">
        {guides.map(item => (
          <ContentCard key={item.slug} item={item} href={`/${item.kind}/${item.slug}`} />
        ))}
      </div>
    </section>
  );
}
