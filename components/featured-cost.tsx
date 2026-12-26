'use client';

import { useState } from 'react';

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 });

export function FeaturedCost({ costs }: { costs: number[] }) {
  const [releases, setReleases] = useState(1);
  // Starting monthly totals already include one release.
  const fixed = costs[1] + (releases - 1) * 200;
  const routed = costs[2] + (releases - 1) * 500;
  const difference = routed - fixed;
  return (
    <div className="cost-preview">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <b>Releases per month</b>
        <div role="group" aria-label="Releases per month">
          {[1, 2, 3].map(n => <button key={n} type="button" aria-pressed={n === releases} onClick={() => setReleases(n)}>{n}</button>)}
        </div>
      </div>
      <div aria-live="polite" aria-atomic="true">
        {[fixed, routed].map((cost, index) =>
          <div className="preview-row" key={index}>
            <span>{index ? 'Selective' : 'Fixed roles'}</span>
            <span aria-hidden="true"><i style={{width: `${100 * cost / Math.max(fixed, routed)}%`}} /></span>
            <b>{usd.format(cost)}</b>
          </div>
        )}
        <p>With routing <strong>{usd.format(Math.abs(difference))} {difference > 0 ? 'more' : 'less'} per month</strong></p>
      </div>
      <small>Fictional portfolio · 100,000 requests a month · Excludes $4,800 setup</small>
    </div>
  );
}
