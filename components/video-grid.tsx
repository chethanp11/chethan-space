import { videoPages } from '@/lib/video-pages';
import { Video } from './video';

export function VideoGrid() {
  return (
    <div className="film-grid">
      {videoPages.map(({ topic, slug }) => <Video key={topic} topic={topic} path={'/videos/' + slug} />)}
    </div>
  );
}
