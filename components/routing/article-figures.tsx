import './article-figures.css';

const stages = [
  ['User question', 'M4 4h16v12H10l-6 5z M8 8h8 M8 12h5'],
  ['Understand the request', 'M17 10a7 7 0 1 1-14 0 7 7 0 0 1 14 0 M15 15l6 6 M7 10l2 2 4-4'],
  ['Plan the analysis', 'M9 3h6v5H9z M3 16h6v5H3z M15 16h6v5h-6z M12 8v4 M6 16v-4h12v4'],
  ['Execute queries and tools', 'M8 5l-6 7 6 7 M16 5l6 7-6 7 M14 3l-4 18'],
  ['Validate the findings', 'M12 2l8 3v7q0 6-8 10-8-4-8-10V5z M8 11l3 3 5-6'],
  ['Generate the response', 'M5 2h10l4 4v16H5z M15 2v5h4 M9 11h6 M9 15h6 M9 19h4'],
];

export function Workflow() {
  return <ol className="mr-flow" aria-label="From the question to the response" id="workflows">
    {stages.map(([label, path]) => <li key={label}>
      <svg aria-hidden="true" viewBox="0 0 24 24" width="26" height="26" fill="none" stroke="currentColor"
        strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><path d={path}/></svg>
      {label}
    </li>)}
  </ol>;
}

export function ModelChoices() {
  return <figure className="mr-figure mr-models">
    <figcaption>Three ways to approach model selection</figcaption>
    <table aria-label="Illustrative model assignments">
      <thead><tr><th scope="col">Stage</th><th scope="col">Single model</th><th scope="col">Fixed assignment</th><th scope="col">Selective routing</th></tr></thead>
      <tbody>
        {['Understanding','Planning','Validation','Response generation'].map((stage,i) =>
          <tr key={stage}><th scope="row">{stage}</th><td><b>A</b></td><td><b className={i % 2 ? 'mr-b' : ''}>{i % 2 ? 'B' : 'A'}</b></td>
            <td><b>A</b> or <b className="mr-b">B</b></td></tr>)}
        <tr><th scope="row">Changes by request?</th><td>No</td><td>No</td><td>Yes</td></tr>
        <tr><th scope="row">Management complexity</th><td>Lower</td><td>Moderate</td><td>Higher</td></tr>
      </tbody>
    </table>
    <p>Illustrative example. <b>A</b> represents a more capable model and <b className="mr-b">B</b> a less expensive alternative.</p>
  </figure>;
}
