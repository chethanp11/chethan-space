'use client';

import { useState } from 'react';
import { measurements } from '@/lib/format-examples';
import { chooseFormat, packets } from '@/lib/tool-samples';

function Options({ options, selected, change, title }: {
  options: string[]; selected: number; change: (index: number) => void; title: string;
}) {
  return (
    <div className="case-options" role="group" aria-label={title}>
      {options.map((name, index) => <button type="button" key={name} onClick={() => change(index)}
        aria-pressed={selected === index}>{name}</button>)}
    </div>
  );
}

export function PacketLab() {
  const [index, change] = useState(2);
  const packet = packets[index];
  return (
    <figure className="not-prose decision-path">
      <h3>How much evidence reaches the model?</h3>
      <Options title="Recall budget" options={packets.map(p => p.budget + ' B')} selected={index} change={change} />
      <div role="status" aria-atomic="true">
        <div className="budget-meter" aria-hidden="true">
          {packet.segments.map((size, i) => <span key={i} style={{width: (size / packet.budget * 100) + '%'}} />)}
        </div>
        <strong>{packet.used} of {packet.budget} bytes used</strong>
        <ul className="packet-list">
          {['Card due at 9 am · v2', 'Text for card updates', 'Branch pickup · C42 only'].map((text, i) =>
            <li key={text}><span>{text}</span><b>{i < packet.segments.length ? 'Included' : 'Omitted'}</b></li>)}
        </ul>
        <p>{packet.note}</p>
      </div>
      <figcaption>Recorded outputs from delivery.py with a controlled clock. The bar counts the serialized JSON, including metadata.</figcaption>
    </figure>
  );
}

export function FormatLab() {
  const [sample, setSample] = useState(2);
  const [unit, setUnit] = useState(1);
  const [threshold, setThreshold] = useState(1);
  const metric = unit === 0 ? 'bytes' : 'tokens';
  const example = measurements[sample];
  const [json, toon] = example[metric];
  const choice = chooseFormat(json, toon, threshold);
  return (
    <figure className="not-prose decision-path">
      <h3>When would you keep JSON?</h3>
      <Options title="Input" options={measurements.map(m => m.title)} selected={sample} change={setSample} />
      <div className="format-pair">
        <div><b>Compact JSON</b><pre tabIndex={0}>{example.json}</pre></div>
        <div><b>Verified TOON</b><pre tabIndex={0}>{example.toon}</pre></div>
      </div>
      <Options title="Measurement" options={['UTF-8 bytes', 'o200k_base tokens']} selected={unit} change={setUnit} />
      <label className="threshold">Minimum saving · {threshold} {threshold === 1 ? metric.slice(0, -1) : metric}
        <input type="range" min={1} max={50} value={threshold} onChange={e => setThreshold(Number(e.target.value))} />
      </label>
      <div role="status" aria-atomic="true">
        {[json, toon].map((value,i) => (
          <div className="format-bar" key={i}><b>{i ? 'TOON' : 'JSON'}</b>
            <span aria-hidden="true"><i style={{width: (value / Math.max(json, toon) * 100) + '%'}} /></span><strong>{value}</strong>
          </div>
        ))}
        <p><strong>{choice} selected. </strong>{json > toon
          ? `TOON saves ${json - toon} ${metric}. ${choice === 'JSON' ? 'That falls short of your minimum.' : 'That meets your minimum.'}`
          : json === toon ? 'The two representations tie. Keep the existing format.'
          : `Compact JSON already uses ${toon - json} fewer ${metric}.`}</p>
      </div>
      <details className="answer-check" key={sample}>
        <summary>{example.prompt}</summary>
        <p>{example.answer}</p>
      </details>
      <figcaption>Six measured examples from compare.py. Counts cover only the data. Each format passes a round-trip check. Move the slider to change the decision.</figcaption>
    </figure>
  );
}
