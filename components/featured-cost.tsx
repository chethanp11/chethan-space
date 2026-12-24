'use client';

import { useState } from 'react';

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export function FeaturedCost({ costs }: { costs: number[] }) {
  const [releases, setReleases] = useState(1);
  const difference = costs[releases] - costs[0];
  return (
    <div className="cost-preview">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <b>Releases per month</b>
        <div role="group" aria-label="Releases per month">
          {[1, 2].map(n => <button key={n} type="button" aria-pressed={n === releases} onClick={() => setReleases(n)}>{n}</button>)}
        </div>
      </div>
      <div aria-live="polite" aria-atomic="true">
        {[costs[0], costs[releases]].map((cost, index) =>
          <div className="preview-row" key={index}>
            <span>{index ? 'Two models' : 'One model'}</span>
            <span aria-hidden="true"><i style={{width: `${100 * cost / Math.max(...costs)}%`}} /></span>
            <b>{usd.format(cost)}</b>
          </div>
        )}
        <p>With routing <strong>{usd.format(Math.abs(difference))} {difference > 0 ? 'more' : 'less'} per month</strong></p>
      </div>
      <small>Illustration · 20,000 requests · $300 extra testing per release</small>
    </div>
  );
}
