'use client';

import { useState } from 'react';

const cases = [
  { label: 'As reported', march: 310, april: 230, message: 'April looks 26% lower. The file ends on 23 April, so the two totals cover different periods.' },
  { label: 'First 23 days', march: 230, april: 230, message: 'Compare the same 23 days and the gap disappears. Both months averaged ten claims per day.' },
  { label: 'Full months', march: 310, april: 300, message: 'Restore the missing week. April has one fewer day than March, yet daily claim volume is the same.' }
];

export function OrderComparison() {
  const [selected, setSelected] = useState(0);
  const current = cases[selected];
  return (
    <section className="not-prose experiment order-comparison" aria-label="Did claims really fall?">
      <h3>Did claims really fall?</h3>
      <p className="mb-4">Switch between the three comparisons. Which one would you use to judge daily claim volume?</p>
      <div className="spot-chart">
        <div className="switches" role="group" aria-label="Compare claim totals">
          {cases.map((option, i) => <button key={option.label} type="button" aria-pressed={selected === i} onClick={() => setSelected(i)}>{option.label}</button>)}
        </div>
        <div role="status" aria-atomic="true">
          {(['march', 'april'] as const).map(month => (
            <div key={month} className="month">
              <span>{month}</span>
              <div aria-hidden="true"><i style={{width: `${current[month] / 310 * 100}%`}} /></div>
              <b>{current[month]}</b>
            </div>
          ))}
          <p>{current.message}</p>
        </div>
        <small>Illustrative claim data</small>
      </div>
    </section>
  );
}
