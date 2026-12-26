import { getCollectionMeta } from '@/lib/content';
import { ContentCard } from './cards';

export function Frameworks() {
  const guides = [...getCollectionMeta('frameworks'), ...getCollectionMeta('lab')];

  return (
    <section className="wrap band" id="frameworks" aria-labelledby="guides-heading">
      <div className="heading">
        <div>
          <p className="kicker">Frameworks</p>
          <h2 id="guides-heading">Designing and assessing AI workflows</h2>
        </div>
      </div>
      <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
        {guides.map(item => (
          <ContentCard key={item.slug} item={item} href={`/${item.kind}/${item.slug}`} />
        ))}
      </div>
    </section>
  );
}
