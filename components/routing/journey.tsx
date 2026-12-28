import { StarterArt } from './studio-visual';
import { Video } from '../video';
import { frameworkVideos } from '@/lib/videos';
import { LegacySection } from './legacy-section';
import './journey.css';

const pages = [
  ['/insights/when-is-a-second-model-worth-it', '01 · Economics', 'When Is Model Routing Worth the Cost?'],
  ['/frameworks/routing-decision-engine', '02 · Framework', 'Routing Decision Engine'],
  ['/projects/model-routing-toolkit', '03 · Engineering tools', 'Model Routing Toolkit'],
];

export function JourneyNav({ slug }: { slug: string }) {
  const current = pages.findIndex(([url]) => url.endsWith('/' + slug));
  if (current < 0) return null;
  return <nav aria-label="Model routing" className="route-pages">
    <LegacySection page={current} />
    {pages.map(([url, label, title], i) =>
      <a key={url} href={url} aria-current={current === i ? 'page' : undefined}>
        <small>{label.slice(0,2)}<span>{label.slice(2)}</span></small>{title}
      </a>)}
  </nav>;
}

const slots = {
  optimizer: ['Starter kit · Screen walkthrough', 'Getting started with Routing Optimizer', 'Launch Studio, connect a test application and follow a benchmark through to a qualified plan.'],
  decider: ['Starter kit · Screen walkthrough', 'Getting started with Routing Decider', 'Import a plan, resolve missing costs, compare two scenarios and export a decision report.'],
} as const;

type Slot = keyof typeof slots | keyof typeof frameworkVideos;

export function PlannedVideo({ slot }: { slot: Slot }) {
  if (slot === 'optimization' || slot === 'decision') {
    const recording = frameworkVideos[slot];
    return <div className="movie" id={`video-${slot}`}>
      <Video topic={slot} />
      <div className="chap">
        {recording.chapters.map(([time, label]) => {
          const [minutes, seconds] = time.split(':').map(Number);
          return <a key={time} rel="noopener noreferrer" target="_blank"
            href={`https://www.youtube.com/watch?v=${recording.id}&t=${minutes * 60 + seconds}s`}>
            <b>{time}</b> {label} →
          </a>;
        })}
      </div>
    </div>;
  }
  const [kind, title, text] = slots[slot];
  return <aside className="route-film not-prose" data-slot={slot} aria-label={title}>
    <StarterArt optimizer={slot === 'optimizer'} />
    <div><small>Video coming soon · {kind}</small><strong>{title}</strong>{text}</div>
  </aside>;
}
