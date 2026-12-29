import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { VideoShare } from '@/components/video-share';
import { companion } from '@/lib/videos';
import { Video } from '@/components/video';
import { createPageMetadata } from '@/lib/content-metadata';
import { videoPage, videoPages } from '@/lib/video-pages';

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export function generateStaticParams() {
  return videoPages.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = videoPage((await params).slug);
  if (!page) notFound();
  return createPageMetadata(page.video.title, page.description, page.path, page.image);
}

export default async function WatchPage({ params }: Props) {
  const page = videoPage((await params).slug);
  if (!page) notFound();
  const { video, topic, description } = page;
  const resource = companion(topic);
  const series = topic === 'review' ? 'RAPID' : topic === 'memory' ? 'AI Economics · Memory Management' : 'AI Economics · Model Routing';
  return (
    <article className="mx-auto max-w-3xl px-5 py-8 md:py-12">
      <p className="kicker">{series} · {video.duration}</p>
      <h1 className="mt-3 text-balance text-3xl font-extrabold leading-tight tracking-tight md:text-4xl">{video.title}</h1>
      <p className="mt-3 text-[var(--body)] md:text-lg">{description}</p>
      <div className="my-6 [&_.film]:m-0 [&_.film]:max-w-none [&_.film-caption]:hidden">
        <Video topic={topic} />
      </div>
      <nav aria-label="Video resources" className="flex flex-wrap items-center gap-x-6 gap-y-3">
        <a className="action primary" href={`https://www.youtube.com/watch?v=${video.id}`}>Watch on YouTube ↗</a>
        <Link className="more" href={resource.href}>{resource.label} →</Link>
        <Link className="more" href="/videos">All videos →</Link>
      </nav>
      <VideoShare path={page.path} title={video.title} />
    </article>
  );
}
