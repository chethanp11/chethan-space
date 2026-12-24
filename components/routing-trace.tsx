'use client';

import { useState } from 'react';
import { traceCoding } from '@/lib/routing-example';

const examples = [
  { label: 'Routine', floor: 78 },
  { label: 'Complex', floor: 85 },
  { label: 'Fallback', floor: 85, budget: 7500 },
  { label: 'Review', floor: 85, budget: 5500 }
];

export function RoutingTrace() {
  const [index, select] = useState(0);
  const { floor, budget } = examples[index];
  const { rows, result, reason } = traceCoding(floor, budget);
  return (
    <section className="not-prose experiment route-trace" aria-labelledby="trace-heading">
      <h3 id="trace-heading">Try a coding request</h3>
      <div className="switches" role="group" aria-label="Coding request">
        {examples.map(({ label }, i) =>
          <button key={label} type="button" onClick={() => select(i)} aria-pressed={index === i}>{label}</button>
        )}
      </div>
      <div role="status" aria-atomic="true">
        <p>Minimum score <b>{floor / 100}</b>{budget !== undefined && ' · Budget $' + (budget / 1_000_000).toFixed(5)}</p>
        {budget !== undefined && <p>Estimates include room for 25% more output tokens.</p>}
        {rows.map(({ id, score, price, buffered, verdict }) => {
          const cost = budget === undefined ? price : buffered;
          return <div key={id} className="trace-row">
            <span><strong>Model {id}</strong> · ${(cost / 1_000_000).toFixed(5)}</span>
            <span className={verdict === 'Eligible' ? 'pass' : 'miss'}>{verdict}</span>
            <div className="trace-scale" aria-hidden="true">
              <i style={{ width: score + '%' }} />
              <b style={{ left: floor + '%' }} />
            </div>
            <strong>{score / 100}</strong>
          </div>;
        })}
        <p className="trace-result"><strong>{result}</strong>{reason}</p>
      </div>
    </section>
  );
}
