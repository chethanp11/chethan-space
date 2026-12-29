import { VideoGrid } from '@/components/video-grid';
import { Icon } from '@/components/icons';
import { createPageMetadata } from '@/lib/content-metadata';
import { siteConfig } from '@/lib/site';

export const metadata = createPageMetadata('Videos',
  'Explore model routing, agent memory and audit workflows through short explanations and hands-on Studio walkthroughs.', '/videos');

export default function VideosPage() {
  return (
    <section className="wrap band" aria-labelledby="videos-heading">
      <div className="heading">
        <div>
          <p className="kicker">Videos</p>
          <h1 id="videos-heading" className="mt-2 text-4xl font-extrabold tracking-tight md:text-5xl">AI concepts explained</h1>
        </div>
        <a className="more" href={siteConfig.links.youtube}>YouTube channel <Icon name="arrow" className="h-4 w-4 -rotate-45" /></a>
      </div>
      <VideoGrid />
    </section>
  );
}
