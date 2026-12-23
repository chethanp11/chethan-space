'use client';

import { useState } from 'react';

// The three worked cases in the article's Python example, using the demo catalogue.
const examples = [
  { label: 'Routine', floor: 78, result: 'Use C', reason: 'Both qualify. C costs less per call.', budget: false },
  { label: 'Complex', floor: 85, result: 'Use D', reason: 'C falls below the required score. D qualifies.', budget: false },
  { label: 'Tight budget', floor: 85, result: 'No match', reason: 'C falls below the score. D needs $0.00800 of budget, above the $0.00750 limit. No model is called.', budget: true }
];
const models = [
  { id: 'C', score: 83, price: '$0.00216' },
  { id: 'D', score: 91, price: '$0.00720' }
];

export function RoutingTrace() {
  const [index, select] = useState(0);
  const { floor, result, reason, budget } = examples[index];
  return (
    <section className="not-prose experiment route-trace" aria-labelledby="trace-heading">
      <h3 id="trace-heading">Try a coding request</h3>
      <div className="switches" role="group" aria-label="Coding request">
        {examples.map(({ label }, i) =>
          <button key={label} type="button" onClick={() => select(i)} aria-pressed={index === i}>{label}</button>
        )}
      </div>
      <div role="status" aria-atomic="true">
        <p>Minimum score <b>{floor / 100}</b>{budget && ' · Budget $0.00750'}</p>
        {models.map(({ id, score, price }) => {
          const verdict = score < floor ? 'Below minimum' : budget ? 'Over budget' : 'Eligible';
          return <div key={id} className="trace-row">
            <span><strong>Model {id}</strong> · {price}</span>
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
