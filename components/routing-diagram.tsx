import Image from 'next/image';
import type { ReactNode } from 'react';

// The four SVG originals are from chethanp11/selective-routing-algorithm
// docs/diagrams at 672b454. Short text views keep the diagrams legible on phones.
const diagrams = {
  comparison: {
    height: 410,
    description: 'Four combinations with fixed routing, five with selective routing and sixteen with unrestricted routing.',
    steps: []
  },
  architecture: {
    height: 618,
    description: 'The approved route map connects offline planning, runtime decisions and release testing.',
    steps: [
      ['Plan offline', 'Compare single models and pairs on the same workload.'],
      ['Approve the map', 'Check separate cases and record the exact model IDs.'],
      ['Route a request', 'Filter approved choices. Select a model or stop.'],
      ['Dispatch if requested', 'Call one registered adapter for the selected ID.'],
      ['Review the next change', 'Compare map versions and declared changes to scope retests.']
    ]
  },
  coding: {
    height: 329,
    description: 'Routine coding goes to C, complex coding goes to D and a request with no qualifying model stops.',
    steps: [
      ['Routine → C', 'Both models clear 0.78. C costs less.'],
      ['Complex → D', 'Only D clears 0.85 and meets the reasoning requirement.'],
      ['Neither qualifies → Stop', 'Return no_match without calling a model.']
    ]
  },
  release: {
    height: 374,
    description: 'A coding prompt change and a model C upgrade overlap on coding with C. Three distinct pairs need 300 runs.',
    steps: [
      ['Coding prompt', 'Retest coding on C and D.'],
      ['Model C upgrade', 'Retest reasoning and coding on C.'],
      ['Combined release', 'Count coding on C once. Three pairs × 100 cases = 300 runs.']
    ]
  }
};

export function RoutingDiagram({ name, children }: { name: keyof typeof diagrams; children?: ReactNode }) {
  const diagram = diagrams[name];
  const src = `/images/routing/${name}.svg`;
  return (
    <div className={`not-prose route-diagram route-${name}`}>
      <Image src={src} width={900} height={diagram.height} alt={diagram.description} unoptimized />
      <div className="route-mobile">
        {children || <ol>{diagram.steps.map(([title, detail]) =>
          <li key={title}><strong>{title}</strong><span>{detail}</span></li>
        )}</ol>}
      </div>
      <a href={src} aria-label={`Open full ${name} diagram in a new tab`} target="_blank" rel="noopener noreferrer">Open full diagram</a>
    </div>
  );
}
