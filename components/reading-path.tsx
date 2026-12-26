import Link from 'next/link';
import { getCollectionMeta, type ContentKind } from '@/lib/content';
import { decisions } from '@/lib/perspectives';
import { visuals } from '@/lib/visuals';
import { Cover } from './cover';
import { videos } from '@/lib/videos';
import { Video } from './video';
import { DecisionPath } from './decision';

export function ArticleDecision({ slug }: { slug: string }) {
  const { question, options } = decisions[slug];
  return <DecisionPath question={question} options={options} />;
}

function resource(path: string) {
  const [, kind, target] = path.split('/');
  return getCollectionMeta(kind as ContentKind).find(entry => entry.slug === target)!;
}

export function PracticalLink({ slug }: { slug: string }) {
  const { related, connection, companion, application, video } = decisions[slug];
  const clip = videos[video];
  return (
    <aside id="resources" className="not-prose article-resources" aria-label="Related resources">
      <h2>Explore the idea</h2>
      {[[related, connection], [companion, application]].map(([path, note]) => {
        const item = resource(path);
        return (
          <Link className="resource-link" key={path} href={path}>
            <Cover visual={visuals[item.slug]} repository={item.repository} />
            <div>
              <span>{item.kind === 'projects' ? 'Engineering tool' : 'Framework'}</span>
              <h3>{item.title} →</h3>
              <p>{note}</p>
            </div>
          </Link>
        );
      })}
      {clip.article === slug ? (
        Object.entries(videos).filter(([, entry]) => entry.article === slug).map(([key, entry]) => (
          <a key={key} className="resource-video" href={key === video ? '#article-video' : '#article-video-' + key}>
            <span>Video · {entry.duration}</span>Return to “{entry.title}” ↑
          </a>
        ))
      ) : (
        <details>
          <summary className="resource-video"><span>Related video · {clip.duration}</span>Watch “{clip.title}”</summary>
          <Video topic={video} />
          <Link className="more" href={'/insights/' + clip.article}>Read the video’s original article →</Link>
        </details>
      )}
    </aside>
  );
}

export function RelatedWriting({ slug, kind }: { slug: string; kind: ContentKind }) {
  if (kind === 'insights' || slug === 'routing-assessment-framework') return null;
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
