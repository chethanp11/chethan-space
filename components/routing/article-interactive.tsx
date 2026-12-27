'use client';

import { useState } from 'react';

const examples = [
  ['Routine summary', 'Summarise the changes this quarter.', 'The smaller model reports both movements correctly.'],
  ['Complex follow-up', 'Which segments explain the increase in losses?', 'The more capable model explains the segment breakdown. The application checks that it adds up.'],
  ['Failed check', 'Summarise the changes this quarter.', 'The smaller model omits the increase in losses. Send the request to the more capable model and check again.'],
];

export function RoutingChoice() {
  const [pick, setPick] = useState(0);
  return <figure className="mr-figure mr-route">
    <figcaption>What does the response require?</figcaption>
    <div role="group" aria-label="Choose a request">
      {examples.map(([name],i) => <button type="button" key={name} aria-pressed={i === pick} onClick={() => setPick(i)}>{name}</button>)}
    </div>
    <div aria-live="polite" aria-atomic="true">
      <blockquote>“{examples[pick][1]}”</blockquote>
      <div className="mr-path" data-retry={pick === 2}>
        {pick !== 1 && <strong>Smaller model</strong>}
        {pick === 2 && <span>Missing detail. Retry with</span>}
        {pick !== 0 && <strong>More capable model</strong>}
        <span>Check the answer</span>
        <strong>Deliver if it passes</strong>
      </div>
      <p>{examples[pick][2]}</p>
    </div>
    <small>If the request is unclear, start with the more capable model. If its answer fails validation, review or retry.</small>
  </figure>;
}

const counts = [1,2,3];
export function CombinationGrid() {
  const [{models, stages}, set] = useState({models:3, stages:5});
  const total = models ** stages;
  return <figure className="mr-figure mr-grid" id="combinations">
    <figcaption>Select a number to see the possible assignments</figcaption>
    <div>
      <table aria-label="Number of possible model assignments">
        <thead><tr><th scope="col">Stages</th>{counts.map(n => <th key={n} scope="col">{n} model{n === 1 ? '' : 's'}</th>)}</tr></thead>
        <tbody>{[1,2,3,4,5].map(s => <tr key={s}><th scope="row">{s}</th>
          {counts.map(n => <td key={n}><button type="button" aria-pressed={s === stages && n === models}
            aria-label={s+' stage'+(s===1?'':'s')+', '+n+' model'+(n===1?'':'s')+', '+n**s+' possible'}
            onClick={() => set({models:n, stages:s})}>{n**s}</button></td>)}
        </tr>)}</tbody>
      </table>
      <div className="mr-count">
        <output aria-live="polite" aria-atomic="true">
          <span>{Array(stages).fill(models).join(' × ')} =</span>
          <strong>{total}</strong> {total === 1 ? 'assignment' : 'assignments'}
        </output>
        <svg viewBox="0 0 180 140" width="180" height="140" aria-hidden="true">
          {Array.from({length:243},(_,i) => <circle cx={5+10*(i%18)} cy={5+10*Math.floor(i/18)}
            key={i} r="3.4" fill={i < total ? '#58e0c3' : '#3d5473'}/>)}
        </svg>
        <small>One green dot per assignment</small>
      </div>
    </div>
  </figure>;
}
