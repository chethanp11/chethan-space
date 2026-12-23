import { visuals } from '@/lib/visuals';
import { Cover } from './cover';
import Link from 'next/link';
import type { ContentMeta } from '@/lib/content';
import { siteConfig } from '@/lib/site';
import { formatDate } from '@/lib/format';
import { Icon } from './icons';

export function TagList({ tags }: { tags: string[] }) {
  return <div className="tags">{tags.map(tag => <span key={tag}>{tag}</span>)}</div>;
}

export function RepositoryLink({ repository }: { repository: string }) {
  return <a className="more" href={`${siteConfig.links.github}/${repository}`} aria-label={`View ${repository} on GitHub`}><Icon name="github" />GitHub <Icon name="arrow" className="h-4 w-4 -rotate-45" /></a>;
}

export function ContentCard({ item, href }: { item: ContentMeta; href: string }) {
  return (
    <article className="project-card">
      {visuals[item.slug] && <Cover visual={visuals[item.slug]} repository={item.repository} />}
      <div className="card-body">
        <h3><Link href={href}>{item.title}</Link></h3>
        <p>{item.summary}</p>
        <div className="mt-auto pt-5"><TagList tags={item.tags} /></div>
        <div className="flex flex-wrap justify-between gap-x-3 pt-3">
          <Link className="more" href={href} aria-label={`Read about ${item.title}`}>Read more →</Link>
          {item.repository && <RepositoryLink repository={item.repository} />}
        </div>
      </div>
    </article>
  );
}

export function ReadingList({ items }: { items: ContentMeta[] }) {
  return (
    <ul className="reading">
      {items.map(item => (
        <li key={item.slug}>
          <Link href={`/${item.kind}/${item.slug}`}>
            {visuals[item.slug] && <Cover visual={visuals[item.slug]} />}
            <span>{item.date ? formatDate(item.date) : item.status}</span>
            <strong>{item.title}</strong>
            <span>{item.readingTime}</span>
            <Icon name="arrow" />
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function WritingList({ items, home = false }: { items: ContentMeta[]; home?: boolean }) {
  const essays = items.filter(item => item.inDepth);
  const perspectives = items.filter(item => !item.inDepth);

  return (
    <>
      {essays.length > 0 && (
        <section id="in-depth" aria-labelledby="essay-heading">
          <div className="heading">
            <div>
              {home && <p className="kicker">Writing</p>}
              <h2 id="essay-heading">In depth</h2>
            </div>
            {home && <Link className="more" href="/insights">Search all writing →</Link>}
          </div>
          <div className="grid gap-5 md:grid-cols-2">
            {essays.map(item => (
              <Link className="essay" href={`/insights/${item.slug}`} key={item.slug}>
                <Cover visual={visuals[item.slug]} />
                <div>
                  <span>{item.category} · {item.readingTime}</span>
                  <h3>{item.title}</h3>
                  <p>{item.summary}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
      {perspectives.length > 0 && (
        <section id="perspectives" aria-labelledby="perspectives-heading" className={essays.length ? 'mt-14' : ''}>
          <h2 id="perspectives-heading" className="mb-6">Perspectives on enterprise AI</h2>
          <ReadingList items={perspectives} />
        </section>
      )}
    </>
  );
}
