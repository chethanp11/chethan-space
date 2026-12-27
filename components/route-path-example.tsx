'use client';

import { useState } from 'react';
import { comparePaths } from '@/lib/route-path-example';
import './route-path-example.css';

const usd = new Intl.NumberFormat('en-US', {style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 2});
const count = new Intl.NumberFormat('en-US');
const model = (code: string) => code === 'C' ? 'Capable' : 'Small';

export function RoutePathExample() {
  const [volume, setVolume] = useState(10000);
  const [share, setShare] = useState(80);
  const [fee, setFee] = useState(80);
  const [repair, setRepair] = useState(false);
  const { choices, fixed, pair, winner, difference, threshold } = comparePaths(volume, share, fee, repair);
  const summary = winner.summary;
  const complex = winner.investigation;
  const reset = () => {setVolume(10000); setShare(80); setFee(80); setRepair(false);};
  return (
    <section id="path-comparison" className="not-prose rpo" aria-label="Monthly routing comparison">
      <div className="rpo-top">
        <span>Try the portfolio example</span>
        <button type="button" onClick={reset}>Reset</button>
      </div>
      <div className="rpo-inputs">
        <div className="rpo-buttons" role="group" aria-label="Choose monthly requests">
          <span>Monthly requests</span>
          {[2000, 10000, 20000].map(n => <button type="button" key={n} onClick={()=>setVolume(n)} aria-pressed={n===volume}>{count.format(n)}</button>)}
        </div>
        <div className="rpo-sliders">
          <label>Routine share <b>{share}%</b>
            <input type="range" min="10" max="90" step="5" value={share} aria-valuetext={share+' percent'} onChange={e=>setShare(+e.target.value)} />
          </label>
          <label>Extra path per month <b>{usd.format(fee)}</b>
            <input type="range" min="0" max="300" step="10" value={fee} aria-valuetext={usd.format(fee)} onChange={e=>setFee(+e.target.value)} />
          </label>
        </div>
        <label className="rpo-check"><input type="checkbox" checked={repair} onChange={e=>setRepair(e.target.checked)} /> Add 10¢ of rework when Small both analyses and drafts a routine answer.</label>
      </div>
      <div className="rpo-result" aria-live="polite" aria-atomic="true">
        <div className="rpo-cap">Monthly cost comparison</div>
        <div className="rpo-title">{winner.fixed ? 'Keep one path for both requests' : 'Switch only for analysis'}</div>
        <p>{difference === 0 ? 'Both cost the same. Keep the simpler policy.' : (winner.fixed ? 'One path saves ' : 'Two paths save ') + usd.format(difference) + ' a month.'}</p>
      </div>
      <div className="rpo-diagram">
        <div className="rpo-labels"><span>Plan</span><span>Analyse</span><span>Draft</span></div>
        <div className="rpo-flow">
          <svg viewBox="0 0 300 120" preserveAspectRatio="none" aria-hidden="true">
            {winner.fixed ? <path d="M45 60H255" /> : <>
              <path d="M45 60C92 60 76 28 115 28H185C224 28 208 60 255 60"/>
              <path d="M45 60C92 60 76 92 115 92H185C224 92 208 60 255 60" strokeDasharray="4 4"/>
            </>}
          </svg>
          <span>{model(summary[0])}</span>
          <div className="rpo-fork">
            <span><small>{winner.fixed ? 'Both requests' : 'Routine'}</small>{model(summary[1])}</span>
            {!winner.fixed && <span><small>Complex</small>{model(complex[1])}</span>}
          </div>
          <span>{model(summary[2])}</span>
        </div>
        <div className="rpo-costs">
          <div className="rpo-row"><span>Execution saving before upkeep</span><b>{usd.format(fixed.usd - pair.usd + fee)}</b></div>
          <div className="rpo-row"><span>Extra monthly upkeep</span><b>{usd.format(fee)}</b></div>
          {[fixed,pair].map(p=><div key={String(p.fixed)}>
            <div className="rpo-row"><span>{p.fixed ? 'Best fixed path' : 'Best pair including upkeep'}</span><b>{usd.format(p.usd)}</b></div>
            <div className="rpo-track" aria-hidden="true"><div className={winner===p ? 'best' : ''} style={{width:100*p.usd/Math.max(fixed.usd,pair.usd)+'%'}} /></div>
          </div>)}
        </div>
        <p>{threshold === null ? 'With rework, the cheapest pair has no per-request advantage. Higher volume alone cannot make it cheaper.' :
          <>Two paths first cost less at <strong>{count.format(threshold)} {threshold === 1 ? 'request' : 'requests'}</strong> per month with these settings.</>}</p>
        <details>
          <summary>Inspect all eight monthly costs</summary>
          <p>Read each code from planning to drafting. C means Capable and S means Small. Matching codes use one fixed path.</p>
          <table><thead><tr><th>Routine</th><th>Complex</th><th>Cost</th></tr></thead>
            <tbody>{[...choices].sort((a,b)=>a.total-b.total || Number(b.fixed)-Number(a.fixed)).map(p=>
              <tr key={p.summary+p.investigation} className={p===winner ? 'chosen' : ''}><td>{p.summary}</td><td>{p.investigation}</td><td>{usd.format(p.usd)}{p===winner ? ' ✓' : ''}</td></tr>)}</tbody>
          </table>
        </details>
      </div>
    </section>
  );
}
