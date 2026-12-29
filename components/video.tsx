'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from './icons';
import { VideoShare } from './video-share';
import { recordings, companion, type RecordingKey } from '@/lib/videos';

export function Video({ topic, path }: { topic: RecordingKey; path?: string }) {
  const [playing, setPlaying] = useState(false);
  const video = recordings[topic];
  const resource = companion(topic);
  return (
    <div className={path ? 'not-prose film' : 'not-prose film inline-film'}>
      <div className="player">
        {playing ? (
          <iframe title={video.title} src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&playsinline=1&rel=0`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin" />
        ) : (
          <button type="button" className="video-poster" aria-label={`Play ${video.title} (${video.duration})`} onClick={() => setPlaying(true)}>
            <Image src={video.poster} width={960} height={540} alt="" unoptimized />
            <span className="play"><svg width="19" height="19" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M5 2v16l13-8z" /></svg></span>
            <span className="duration">{video.duration}</span>
          </button>
        )}
      </div>
      <div className="film-caption">
        <h3>{path ? <Link href={path}>{video.title}</Link> : video.title}</h3>
        <div className="flex flex-wrap justify-between gap-x-4">
          {path && <Link className="more" href={resource.href}>{resource.label} →</Link>}
          <a className="more" href={`https://www.youtube.com/watch?v=${video.id}`} aria-label={`Watch ${video.title} on YouTube`}>YouTube <Icon name="arrow" className="h-4 w-4 -rotate-45" /></a>
        </div>
      </div>
      {path && <VideoShare path={path} title={video.title} />}
    </div>
  );
}
