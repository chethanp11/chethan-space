import { Video } from '../video';
import { videos, type VideoKey } from '@/lib/videos';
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
  optimization: ['Concept', 'How do you test the two answers?', 'Follow a summary and a breakdown through the same workflow to see why a cheaper draft can fail on unseen questions.'],
  decision: ['Concept', 'When does a cheaper plan pay for itself?', 'Compare the saving with build, evaluation and maintenance costs to see when the simpler option wins.'],
  optimizer: ['Screen walkthrough', 'Getting started with Routing Optimizer', 'Install and launch, bring in measured runs, choose eligible models, follow progress, check final answers and export the plan.'],
  decider: ['Screen walkthrough', 'Getting started with Routing Decider', 'Load the same plan, fill a missing cost, recompute payback, compare a revised scenario and export the decision.'],
} as const;

type Slot = keyof typeof slots;
type Recording = { [K in VideoKey]: typeof videos[K] extends { poster: string; id: string; title: string; duration: string } ? K : never }[VideoKey];
const published: Partial<Record<Slot, Recording>> = {};

export function PlannedVideo({ slot }: { slot: Slot }) {
  const recording = published[slot];
  if (recording) return <Video topic={recording} />;
  const [kind, title, text] = slots[slot];
  return <aside className="route-film not-prose" data-slot={slot} aria-label={title}>
    <svg viewBox="0 0 72 56" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true">
      {kind === 'Concept' ? slot === 'optimization'
        ? <path d="M6 28h12C32 28 29 10 43 10h22M18 28C32 28 29 46 43 46h22M51 28h14"/>
        : <path d="M7 46h58M13 36V14m17 22V20m17 16V26m15 10V6"/> :
        <path d="M6 6h60v44H6zM6 17h60M16 27l7 6-7 6m15 0h16"/>}
    </svg>
    <div><small>Video planned · {kind}</small><strong>{title}</strong>{text}</div>
  </aside>;
}
