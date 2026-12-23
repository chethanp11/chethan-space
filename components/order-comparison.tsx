'use client';

import { useState } from 'react';
import Link from 'next/link';

const cases = [
  { label: 'As reported', march: 310, april: 230, message: 'April looks 26% lower. The file ends on 23 April, so the two totals cover different periods.' },
  { label: 'First 23 days', march: 230, april: 230, message: 'Compare the same 23 days and the gap disappears. Both months averaged ten orders per day.' },
  { label: 'Full months', march: 310, april: 300, message: 'Restore the missing week. April has one fewer day than March, yet daily demand is the same.' }
];

export function OrderComparison() {
  const [selected, setSelected] = useState(0);
  const current = cases[selected];
  return (
    <section className="wrap spotlight" aria-label="Interactive reporting example">
      <div className="spot-panel">
        <div>
          <p className="kicker">An AI evaluation in practice</p>
          <h2>Did orders really fall?</h2>
          <p>Before an agent explains a drop, I want it to check the dates. Try changing the comparison.</p>
          <Link className="more" href="/insights/testing-an-agent-with-missing-data">Read the test →</Link>
        </div>
        <div className="spot-chart">
          <div className="switches" role="group" aria-label="Compare order totals">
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
          <small>Illustrative order data</small>
        </div>
      </div>
    </section>
  );
}
