import { visuals } from '@/lib/visuals';
import { Cover } from './cover';
import Link from 'next/link';
import type { ContentMeta } from '@/lib/content';
import { siteConfig } from '@/lib/site';
import { partLabel } from '@/lib/economics';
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
        {item.slug === 'context-optimizer-tool' &&
          <Link className="sample-link" href={`${href}#compare`}>
            <b>50 desks · 655 → 410 tokens</b>
            Compare six examples →
          </Link>}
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
            {item.seriesPart
              ? <span className="series-number">{partLabel(item.seriesPart)}</span>
              : <span>{item.date ? formatDate(item.date) : item.status}</span>}
            <strong>{item.title}</strong>
            <span className="reading-meta">
              {item.kind === 'insights' && item.status ? <small>{item.status}</small> : item.readingTime}
            </span>
            <Icon name="arrow" />
          </Link>
        </li>
      ))}
    </ul>
  );
}
