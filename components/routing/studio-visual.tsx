import './studio-visual.css';

// Decorative artwork only. The adjacent title and description identify each starter kit.
export function StarterArt({optimizer}: {optimizer: boolean}) {
  return <svg className="kit-art" viewBox="0 0 560 110" aria-hidden="true" fill="none">
    <g stroke="#709cc9" opacity=".2">
      {Array.from({length:21},(_,i)=><path key={i} d={`M${i*28} 0v110`}/>)}
      <path d="M0 27h560M0 55h560M0 83h560"/>
    </g>
    {optimizer ? <g strokeWidth="3">
      <path d="M72 55h96c45 0 31-30 78-30h62c50 0 36 30 84 30h96" stroke="#57e2ca"/>
      <path d="M168 55c45 0 31 30 78 30h62c50 0 36-30 84-30" stroke="#83b5ff"/>
      {[72,168,392,488].map(x=><circle key={x} cx={x} cy="55" r="7" fill="#102b4b" stroke="#e8f4ff"/>)}
      {[25,85].map((y,i)=><g key={y} transform={`translate(280 ${y})`}>
        <rect x="-20" y="-15" width="40" height="30" rx="8" fill="#102b4b" stroke={i?'#83b5ff':'#57e2ca'}/>
        <path d={i?'M-9 -4H9M-9 4H9':'M-9 0H9'} stroke="white"/>
      </g>)}
    </g> : <g>
      <path d="M65 62H495" stroke="#acd0fc" strokeWidth="2" strokeDasharray="6 6"/>
      <path d="M83 95 222 79 304 62 395 38 472 14" stroke="#57e2ca" strokeWidth="4" strokeLinejoin="round"/>
      <circle cx="304" cy="62" r="18" fill="#57e2ca" opacity=".16"/>
      <circle cx="304" cy="62" r="7" stroke="white" strokeWidth="3" fill="#0b6d65"/>
      <path d="m453 11 21 2-10 19" stroke="#57e2ca" strokeWidth="4" strokeLinecap="round"/>
    </g>}
  </svg>;
}

const paths = {
  list:'M8 6h13M8 12h13M8 18h13M3 6h.1M3 12h.1M3 18h.1',
  check:'M4 12l5 5L20 6',
  lock:'M7 10V7a5 5 0 0 1 10 0v3M5 10h14v11H5zM12 14v3',
  build:'M4 20l4-1L21 6l-3-3L5 16zM14 7l3 3M3 5l3-2 4 4-3 3zM14 17l3-3 4 4-3 3z',
  repeat:'M20 9a8 8 0 0 0-14-3L3 9m0-5v5h5M4 15a8 8 0 0 0 14 3l3-3m0 5v-5h-5',
  time:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0M12 6v6l4 2',
  flag:'M5 22V3c5-4 9 4 15 0v10c-6 4-10-4-15 0',
};
function Icon({id}: {id:keyof typeof paths}) {
  return <svg width="24" height="24" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="2" fill="none" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[id]}/></svg>;
}

function Benchmark(){
  return <div className="sv-flow">
    <div><Icon id="list"/><b>Selection</b>Shortlist plans on the first set of questions.</div>
    <span><Icon id="lock"/>Freeze the shortlist</span>
    <div><Icon id="check"/><b>Validation</b>Test those same plans on fresh questions.</div>
  </div>;
}
function Plan(){
  return <table className="sv-grades" aria-label="Selection results by request class">
    <thead><tr><th scope="col">Answer model</th><th scope="col">Summary</th><th scope="col">Breakdown</th></tr></thead>
    <tbody>{['Nano only','Mini only','By class'].map((label,i)=>
      <tr key={label}><th scope="row">{label}</th><td>✓ Pass</td>
        {i===0?<td className="miss">× Failed</td>:<td>✓ Pass</td>}</tr>)}</tbody>
  </table>;
}
function Handoff(){
  return <div className="sv-route">
    <span><Icon id="lock"/>Lookup</span>
    <div><div>Summary <b>Nano</b></div><div>Breakdown <b>Mini</b></div></div>
    <span><Icon id="lock"/>Review</span>
  </div>;
}
function Inputs(){
  return <div className="sv-inputs">
    <div><Icon id="build"/><span><b>Once</b>Build and release</span></div>
    <div><Icon id="repeat"/><span><b>Each month</b>Evaluate and maintain</span></div>
    <div><Icon id="time"/><span><b>Until retirement</b>Count the months of use</span></div>
  </div>;
}
function Decision(){
  return <div className="sv-decision">
    <div><b>Quality</b><span>Passed validation</span></div>
    <div><b>Payback</b><span>Before retirement</span></div>
    <strong><Icon id="flag"/>Consider a controlled pilot</strong>
  </div>;
}

// Recorded scenario from the Decider handoff guide, with illustrative business inputs.
const monthlyNet=92.9, months=12, recovery=monthlyNet*months;
const scenarios=[
  {build:523, label:'Initial estimate', outcome:'Consider a pilot'},
  {build:2615, label:'Higher estimate', outcome:'Retain current'},
];
function Payback(){
  const crossing=100*scenarios[0].build/recovery;
  return <div className="sv-chart">
    <div className="sv-plot">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
        <path d={`M0 100V${100-crossing}H${crossing}Z`} fill="#fbe3ce"/>
        <path d={`M${crossing} ${100-crossing}H100V0Z`} fill="#c4ede5"/>
        <path d={`M0 ${100-crossing}H100`} stroke="#61778d" strokeDasharray="5 4" vectorEffect="non-scaling-stroke"/>
        <path d="M0 100L100 0" stroke="#08776c" strokeWidth="3" vectorEffect="non-scaling-stroke"/>
      </svg>
      <span>Build cost</span><span>Net benefit</span>
      <b style={{left:crossing+'%',bottom:crossing+'%'}}>Break-even</b>
    </div>
    <div><span>Start</span><span>Month 6</span><span>Month 12</span></div>
  </div>;
}
function Revision(){
  return <div className="sv-revision">
    {scenarios.map(({build,label,outcome})=><div key={label}>
      <div><span>{label}</span><b>{outcome}</b></div>
      <div className="sv-track" aria-hidden="true">
        <span style={{width:100*build/scenarios[1].build+'%'}}/>
        <i style={{left:100*recovery/scenarios[1].build+'%'}}/>
      </div>
    </div>)}
    <div className="sv-key"><span>Build cost</span><span>Savings after upkeep over 12 months</span></div>
  </div>;
}

const visuals = {
  benchmark: [Benchmark, 'How a plan qualifies', 'Keep the grading rule and response-time limit the same in both rounds.'],
  plan: [Plan, 'Which answers passed selection?', 'Nano missed a breakdown. Both Mini and the plan by class went on to pass validation.'],
  handoff: [Handoff, 'What changes in the application?', 'Only summaries switch to Nano. Lookup and review stay fixed.'],
  inputs: [Inputs, 'When do the costs arise?', 'Savings have to cover both the initial build and the ongoing work.'],
  decision: [Decision, 'The initial forecast', 'The estimate supports a trial. The application owner still needs to verify the savings.'],
  payback: [Payback, 'When does the build pay for itself?', 'In the initial forecast, cumulative savings after upkeep cover the build cost during month six.'],
  revision: [Revision, 'Same model plan, different build cost', 'The higher estimate exceeds the savings available before retirement. Quality and monthly savings stay the same.'],
} as const;
export function StudioVisual({name}: {name:keyof typeof visuals}) {
  const [Graphic,title,caption]=visuals[name];
  return <figure className="studio-visual not-prose" data-visual={name} aria-label={title}>
    <strong>{title}</strong>
    <Graphic/>
    <figcaption>{caption}</figcaption>
  </figure>;
}
