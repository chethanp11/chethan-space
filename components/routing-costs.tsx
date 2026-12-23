'use client';

import { useState } from 'react';
import { compareRoutes, overheads, shares, volumes } from '@/lib/routing-example';

const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });
const count = new Intl.NumberFormat('en-US');

export function RoutingCosts() {
  const [volume, setVolume] = useState(100000);
  const [share, setShare] = useState(90);
  const [overhead, setOverhead] = useState(200);
  const { routine, fixed, pair, net } = compareRoutes(volume, share, overhead);
  const scale = Math.max(fixed, pair);
  return (
    <section className="not-prose experiment route-costs" aria-labelledby="route-cost-heading">
      <p className="kicker">Interactive example · USD</p>
      <h3 id="route-cost-heading">Would you approve a second model?</h3>
      <div className="cost-controls">
        <label>Requests per month
          <select value={volume} onChange={e => setVolume(Number(e.target.value))}>
            {volumes.map(n => <option key={n} value={n}>{count.format(n)}</option>)}
          </select>
        </label>
        <label>Routine share
          <select value={share} onChange={e => setShare(Number(e.target.value))}>
            {shares.map(n => <option key={n} value={n}>{n}%</option>)}
          </select>
        </label>
        <label>Monthly overhead
          <select value={overhead} onChange={e => setOverhead(Number(e.target.value))}>
            {overheads.map(n => <option key={n} value={n}>${count.format(n)}</option>)}
          </select>
        </label>
      </div>
      <div role="status" aria-atomic="true">
        <p>{count.format(routine)} routine requests and {count.format(volume - routine)} complex requests</p>
        {([['D only',fixed],['C + D with overhead',pair]] as const).map(([name, amount]) =>
          <div className="cost-bar" key={name}>
            <span>{name}</span><strong>{usd.format(amount)}</strong>
            <div aria-hidden="true"><i style={{width: `${amount / scale * 100}%`}} /></div>
          </div>)}
        <p className="cost-decision"><strong>{net > 0 ? 'Use C and D.' : 'Keep D fixed.'}</strong>{' '}
          {net === 0 ? 'Both options cost the same.' : `The pair ${net > 0 ? 'saves' : 'adds'} ${usd.format(Math.abs(net))} per month.`}
        </p>
      </div>
      <small>Estimated coding costs only. These are the simulator’s fictional prices, with 1,000 input and 200 output tokens per call.</small>
    </section>
  );
}
