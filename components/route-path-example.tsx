'use client';

import { useState } from 'react';

// Two published, synthetic examples. No runtime model or private package dependency.
const runs = [
  { volume: '10,000', fixed: 900, selective: 740, analysis: 'Small' },
  { volume: '2,000', fixed: 180, selective: 212, analysis: 'Capable' }
];

export function RoutePathExample() {
  const [index, setIndex] = useState(0);
  const { fixed, selective, analysis } = runs[index];
  const varies = selective < fixed;
  return (
    <section className="not-prose my-8 overflow-hidden rounded-2xl border border-slate-200 bg-white text-slate-800" aria-label="Monthly routing comparison">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-slate-900 px-5 py-4 text-white">
        <strong className="text-sm">Monthly requests</strong>
        <div className="flex gap-1 rounded-full bg-slate-700 p-1" role="group" aria-label="Choose monthly requests">
          {runs.map(({ volume }, i) => (
            <button type="button" key={volume} aria-pressed={i === index} onClick={() => setIndex(i)}
              className={'rounded-full px-4 py-2 text-sm font-bold focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-amber-400 ' + (i === index ? 'bg-teal-200 text-slate-900' : 'text-white hover:bg-slate-600')}>
              {volume}
            </button>
          ))}
        </div>
      </div>
      <div aria-live="polite" aria-atomic="true" className="p-4 sm:p-6">
        <div className="mb-2 text-xs font-bold uppercase tracking-widest text-teal-800">Recommended policy</div>
        <div className="text-xl font-bold tracking-tight">{varies ? 'Switch only for analysis' : 'Keep one path for both requests'}</div>
        <div className="my-5 grid grid-cols-4 items-center gap-1 text-center text-xs sm:gap-2 sm:text-sm">
          {['Request', 'Plan', 'Analyse', 'Draft'].map(label => <span key={label} className="py-1 font-semibold text-slate-600">{label}</span>)}
          {['Routine', 'Investigation'].map((label, i) => (
            <div key={label} className="contents">
              <span className="font-semibold">{i ? 'Complex' : 'Routine'}</span>
              {['Capable', i ? 'Capable' : analysis, 'Small'].map((model, j) => (
                <span key={j} className={'rounded-lg py-3 font-bold ' + (varies && j === 1 ? (i ? 'bg-teal-800 text-white' : 'bg-teal-100 text-teal-900') : 'bg-slate-100')}>{model}</span>
              ))}
            </div>
          ))}
        </div>
        <div className="border-t border-slate-200 pt-4 text-sm">
          {([['One fixed path',fixed],['Two paths with upkeep',selective]] as const).map(([label, price]) => (
            <div key={label} className="mb-4">
              <div className="mb-1 flex justify-between gap-2"><span>{label}</span><b>${price}</b></div>
              <div className="h-2 rounded-full bg-slate-100"><div className={'h-full rounded-full ' + (price === Math.min(fixed,selective) ? 'bg-teal-700' : 'bg-slate-400')} style={{width: (100*price/Math.max(fixed, selective))+'%'}} /></div>
            </div>
          ))}
          <strong className="text-teal-800">{varies ? 'Two paths save' : 'One path saves'} ${Math.abs(fixed-selective)} a month.</strong>
        </div>
      </div>
    </section>
  );
}
