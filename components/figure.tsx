import type { Visual } from '@/lib/visuals';

export function Figure({ visual }: { visual: Visual }) {
  const { layout, rows, heading, takeaway, values = [] } = visual;
  const formatter = new Intl.NumberFormat('en-US', visual.currency
    ? { style: 'currency', currency: visual.currency, minimumFractionDigits: 0 }
    : {});
  const total = values.reduce((sum, n) => sum + n, 0);
  return (
    <figure className={`not-prose explainer palette-${visual.ink} figure-${layout}`}>
      <h3>{heading}</h3>
      {layout === 'stack' && <div className="segments" aria-hidden="true">
        {values.map((n, i) => <i key={i} style={{ width: `${n / total * 100}%` }} />)}
      </div>}
      <ol className="steps">
        {rows.map(([label, detail], index) => (
          <li key={label}>
            {layout === 'flow' && <span className="ordinal" aria-hidden="true">0{index + 1}</span>}
            <strong>{label}</strong>
            {layout === 'calendar' && (
              <div className="day-grid" aria-hidden="true">
                {Array.from({length: index === 0 ? 31 : 30}, (_, i) =>
                  <i key={i} className={i < values[index] ? 'observed' : 'missing'} />)}
              </div>
            )}
            {layout === 'bars' && <div className="track" aria-hidden="true">
              <i style={{ width: `${values[index] / Math.max(...values) * 100}%` }} />
            </div>}
            {(layout === 'stack' || layout === 'bars') && <b>{formatter.format(values[index])}</b>}
            <span className="detail">{detail}</span>
          </li>
        ))}
      </ol>
      <figcaption>{takeaway}</figcaption>
    </figure>
  );
}
