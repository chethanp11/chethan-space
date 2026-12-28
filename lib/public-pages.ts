import { videoPages } from './video-pages';
import { videos } from './videos';
import { getCollectionMeta } from './content';

export function publicPages() {
  const pages = new Map([
    ['/', 'Home'], ['/projects', 'Projects'], ['/journey', 'Journey'], ['/insights', 'Writing'],
    ['/beyond-work', 'Beyond work'], ['/contact', 'Contact'], ['/workshop-interest', 'Workshop']
  ]);
  for (const kind of ['projects', 'insights', 'frameworks', 'lab'] as const) {
    for (const item of getCollectionMeta(kind)) pages.set('/' + kind + '/' + item.slug, item.title);
  }
  for (const { slug, topic } of videoPages) pages.set('/videos/' + slug, videos[topic].title);
  return pages;
}
