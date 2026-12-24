import { measurements } from '@/lib/format-examples';

export function FormatResults() {
  return (
    <figure className="not-prose format-results">
      <h3>What six inputs cost in tokens</h3>
      <div className="legend"><span>Compact JSON</span><span>TOON</span></div>
      {measurements.map(({slug, title, tokens: [j, t]}) =>
        <div key={slug} className="sample-row">
          <strong>{title}</strong>
          <div>{[j, t].map((n, i) =>
            <div className="sample-track" key={i}>
              <span aria-hidden="true" style={{width: `${n / Math.max(j,t)*100}%`}}/>
              <b><span className="sr-only">{i ? 'TOON' : 'JSON'} </span>{n}</b>
            </div>
          )}</div>
          <span>{j === t ? 'Tie' : `${j > t ? 'TOON' : 'JSON'} saves ${Math.abs(j - t)}`}</span>
        </div>
      )}
      <figcaption>Each pair has its own scale. Counts use o200k_base for the data alone. The comparison excludes instructions, answers and retries.</figcaption>
    </figure>
  );
}
