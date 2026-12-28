'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from './icons';
import { frameworkVideos, videos, type VideoKey } from '@/lib/videos';

function Poster({ topic }: { topic: VideoProps['topic'] }) {
  return (
    <svg viewBox="0 0 180 160" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" strokeLinecap="round">
      {topic === 'memory' ? [2, 1, 0].map(n =>
        <g key={n} transform={`translate(0 ${n * 29})`}>
          <path d="M14 52 90 22 166 52 90 82Z" fill="#124c50" />
          <path d="M14 59 90 89 166 59" opacity=".45" />
          <path d="M62 52 90 41 118 52 90 63Z" fill="currentColor" />
        </g>
      ) : topic.startsWith('routing') ? <>
        <path d="M4 80h38c39 0 19-54 62-54h30M42 80c39 0 19 54 62 54h30M52 80h82" />
        <path d="m42 56 24 24-24 24-24-24Z" fill="#2c4782" />
        <circle cx="42" cy="80" r="6" fill="currentColor"/>
        {[26,80,134].map(y => <rect key={y} x="134" y={y-14} width="36" height="28" rx="6" fill={y === 26 ? 'currentColor' : 'none'}/>)}
      </> : <>
        <path d="M23 16h77l28 28v99H23zM100 16v28h28M43 49h36M43 68h62M43 87h39M43 106h28"/>
        <circle cx="125" cy="107" r="37" fill="#463379" />
        <path d="m109 107 11 11 22-24" strokeWidth="5"/>
      </>}
    </svg>
  );
}

type VideoProps = { topic: VideoKey; listing?: boolean } |
  { topic: keyof typeof frameworkVideos; listing?: false };

const recordings = { ...videos, ...frameworkVideos };

export function Video({ topic, listing = false }: VideoProps) {
  const [playing, setPlaying] = useState(false);
  const video = recordings[topic];
  const poster = 'poster' in video ? video.poster : undefined;
  return (
    <div className={`not-prose film film-${topic.startsWith('routing') || 'chapters' in video ? 'routing' : topic} ${listing ? '' : 'inline-film'}`}>
      <div className="player">
        {playing ? (
          <iframe title={video.title} src={`https://www.youtube-nocookie.com/embed/${video.id}?autoplay=1&playsinline=1&rel=0`}
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin" />
        ) : (
          <button type="button" className={poster ? 'video-poster' : undefined} aria-label={`Play ${video.title} (${video.duration})`} onClick={() => setPlaying(true)}>
            {'poster' in video ? (
              <Image src={video.poster} width={960} height={540} alt="" unoptimized />
            ) : (
              <><Poster topic={topic} /><span>{video.topic}</span></>
            )}
            <span className="play"><svg width="19" height="19" viewBox="0 0 20 20" aria-hidden="true"><path fill="currentColor" d="M5 2v16l13-8z" /></svg></span>
            <span className="duration">{video.duration}</span>
          </button>
        )}
      </div>
      <div className="film-caption">
        <h3>{video.title}</h3>
        <div className="flex flex-wrap justify-between gap-x-4">
          {listing && 'article' in video && <Link className="more" href={`/insights/${video.article}`} aria-label={`Read about ${video.topic}`}>Read article →</Link>}
          <a className="more" href={`https://www.youtube.com/watch?v=${video.id}`} aria-label={`Watch ${video.title} on YouTube`}>YouTube <Icon name="arrow" className="h-4 w-4 -rotate-45" /></a>
        </div>
      </div>
    </div>
  );
}
