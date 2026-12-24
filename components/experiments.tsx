'use client';

import { useState, type ReactNode } from 'react';
import { assessEvidence, checks, nextAction, selectGuide, type Receipt } from '@/lib/experiments';

function Experiment({ title, children, result }: { title: string; children: ReactNode; result: string[] }) {
  return (
    <section className="not-prose experiment" aria-label={title}>
      <p className="kicker">Work through a case</p>
      <h3>{title}</h3>
      {children}
      <div className="verdict" role="status" aria-atomic="true">
        <strong>{result[0]}</strong><p>{result[1]}</p>
      </div>
    </section>
  );
}

function Toggle({ value, change, children }: { value: boolean; change: (on: boolean) => void; children: ReactNode }) {
  return (
    <label className="toggle">
      <input type="checkbox" checked={value} onChange={event => change(event.target.checked)} />
      <span>{children}</span>
    </label>
  );
}

export function AppFlowDemo() {
  const [available, setAvailable] = useState(true);
  const [approved, setApproved] = useState(false);
  const [receipt, setReceipt] = useState<Receipt>('draft');
  return (
    <Experiment title="Should the agent send the receipt notice?" result={nextAction(available, approved, receipt)}>
      <label>Notification service response
        <select value={receipt} onChange={event => setReceipt(event.target.value as Receipt)}>
          <option value="draft">No attempt yet</option>
          <option value="timeout">Timed out after sending</option>
          <option value="confirmed">Confirmed with a notice receipt</option>
        </select>
      </label>
      {receipt === 'draft' && <>
        <Toggle value={available} change={value => { setAvailable(value); setApproved(false); }}>The intake receipt matches this client and file.</Toggle>
        <Toggle value={approved} change={setApproved}>The reviewer approved this text and destination.</Toggle>
      </>}
    </Experiment>
  );
}

export function KnowledgeDemo() {
  const [year, setYear] = useState(2026);
  const [source, setSource] = useState('complete');
  return (
    <Experiment title="Which reminder schedule applies?" result={selectGuide(year, source === 'missing', source === 'conflict')}>
      <label>Policy issue year
        <select value={year} onChange={event => setYear(Number(event.target.value))}>
          <option>2025</option><option>2026</option>
        </select>
      </label>
      <label>Available documents
        <select value={source} onChange={event => setSource(event.target.value)}>
          <option value="complete">A and B · both editions</option>
          <option value="missing">A only · missing 2026 policy</option>
          <option value="conflict">A, B and C · conflicting terms</option>
        </select>
      </label>
    </Experiment>
  );
}

export function ContextDemo() {
  const [passed, setPassed] = useState([true, true, true, false]);
  return (
    <Experiment title="Can we compare March and April?" result={assessEvidence(passed)}>
      {checks.map(([name, description], index) => (
        <Toggle key={name} value={passed[index]} change={value => setPassed(previous => previous.map((v, i) => i === index ? value : v))}>
          <b>{name}</b> · {description}
        </Toggle>
      ))}
    </Experiment>
  );
}
