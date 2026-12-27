'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import { assess, defaults, examples, limits, models, presets, type Field, type Filters, type Model } from '@/lib/decision-engine';
import './engine.css';

const labels: Record<Field,string> = {
  routine:'Routine requests (%)',summary:'Routine score (%)',complex:'Complex score (%)',floor:'Minimum per category (%)',
  volume:'Monthly requests',build:'Build and integration ($)',support:'Monthly support ($)',evaluation:'Monthly evaluation ($)',
  months:'Remaining life (months)',prices:'Model price level (%)',
};
const usd = (n:number) => (n<0?'−':'')+'$'+Math.abs(n).toLocaleString('en-US',{maximumFractionDigits:2});
const index = (n:number|null) => n===null?'—':Number(n.toFixed(2)).toString();
const roles = ['Planning','Routine response','Complex response','Fallback'];
function useExample(){
  const [input,setInput] = useState(defaults);
  const [excluded,exclude] = useState<Model|null>(null);
  const [filters,filter] = useState<Filters>(['','','','']);
  const result = assess(input,excluded,filters);
  function reset(){ setInput(defaults);exclude(null);filter(['','','','']); }
  return {input,setInput,excluded,exclude,filters,filter,result,reset};
}
const Context = createContext<ReturnType<typeof useExample>|null>(null);
const useLab = () => useContext(Context)!;
export function EngineExample({children}:{children:ReactNode}) {
  const state=useExample();
  return <Context.Provider value={state}><div className="rde">{children}</div></Context.Provider>;
}
function Panel({number,title,children}:{number:number;title:string;children:ReactNode}){
  const {reset}=useLab();
  return <div className="de-panel" role="group" aria-label={title}>
    <div className="de-head"><small>Interactive {number} of 3 · Illustrative example</small><button type="button" onClick={reset}>Reset all</button></div>
    <h3>{title}</h3>{children}
  </div>;
}
function Fields({names}:{names:Field[]}){
  const {input,setInput,result}=useLab();
  return <div className="de-fields">{names.map(k=><label key={k}>{labels[k]}
    <input type="number" id={'de-'+k} min={limits[k][0]} max={limits[k][1]} step="1" required
      value={Number.isFinite(input[k])?input[k]:''} aria-invalid={result.missing.includes(k)}
      onChange={e=>setInput({...input,[k]:e.currentTarget.valueAsNumber})}/>
    {result.missing.includes(k) && <small role="alert">Enter a whole number from {limits[k][0]} to {limits[k][1]}.</small>}
  </label>)}</div>;
}
export function QualityLab(){
  const {input,result:r}=useLab();
  return <Panel number={1} title="Can you trust the average?">
    <p>Try increasing routine requests from 80% to 90%. Watch the average and the score for complex analysis.</p>
    <Fields names={['routine','floor','summary','complex']}/>
    <div aria-live="polite">
      {r.qualityKnown ? <>
        <div className="de-legend"><span>Existing application</span><span>Smaller model</span></div>
        {([['Routine summaries',input.summary],['Complex analysis',input.complex],['Overall quality',r.average!]] as const).map(([name,value])=>
          <div className="de-pair" key={name}><b>{name}</b>
            {[95,value].map((v,i)=><div key={i}><div><i style={{width:v+'%'}}/></div><strong>{index(v)}%</strong></div>)}
          </div>)}
        <div className="de-note"><strong>{r.rows[1].quality?'Both categories pass.':'The smaller model fails the quality check.'}</strong> Each category must reach {r.minimum}% or more. The UAT baseline is 95% in each category, even if you set a lower minimum.</div>
      </>:<p>{r.reason}</p>}
    </div>
    <a href="#path-comparison">Compare the qualifying plans ↓</a>
  </Panel>;
}
export function AssignmentLab(){
  const {result:r,excluded,exclude,filters,filter}=useLab();
  return <Panel number={2} title="Find the best model combination">
    <p>Compare five illustrative plans. A lower index means lower cost for the same accepted work. The current assignment has an index of 100.</p>
    <div id="combinations" className="de-fields">
      <label>Exclude from new plans<select id="exclude-model" value={excluded??''} onChange={e=>exclude(e.target.value as Model || null)}>
        <option value="">Allow all models</option>{models.map(m=><option key={m} value={m}>Model {m}</option>)}
      </select></label>
      <a href="#quality">Change scores and request mix ↑</a>
    </div>
    <details><summary>Choose models for the selective plan</summary>
      <p>Filter the example routes. The fixed plans remain available for comparison. Untested choices need evidence.</p>
      <div className="de-fields">{roles.map((role,i)=><label key={role}>{role}
        <select value={filters[i]} onChange={e=>filter(filters.map((old,j)=>j===i?e.target.value as Model:old))}>
          <option value="">Any eligible model</option>
          {models.slice(0,i===0?2:3).map(m=><option key={m} value={m}>Model {m}</option>)}
        </select>
      </label>)}</div>
    </details>
    <div id="compare" aria-live="polite">
      <table><thead><tr><th>Model assignment</th><th>Quality</th><th>Time</th><th>Cost index</th></tr></thead>
        <tbody>{r.rows.map(row=><tr key={row.name} className={row===r.winner?'de-best':''}>
          <th scope="row">{row.name}<small>{row.unavailable?'Excluded':row.filtered?'Filtered out':row===r.winner?'Best selective':row===r.fixed?'Best fixed':!r.qualityKnown?'Incomplete':row.eligible?'Eligible':'Outside limits'}</small></th>
          <td>{!r.qualityKnown?'—':row.quality?'Pass':'Fail'}</td><td>{row.slow?'Slow':'Pass'}</td><td>{index(row.cost)}</td>
        </tr>)}</tbody>
      </table>
      {r.winner && r.fixed ? <div className="de-note"><strong>{r.winner.name} saves {index(r.fixed.cost!-r.winner.cost!)} index points</strong> against {r.fixed.name.toLowerCase()} ({index(r.fixed.cost)} → {index(r.winner.cost)}).
        <dl>{roles.map((role,i)=><div key={role}><dt>{role}</dt><dd>Model {r.winner!.assignment[i]}</dd></div>)}</dl>
      </div>:<p className="de-note">{r.reason}</p>}
    </div>
    <details><summary>See assignments and assumptions</summary>
      <p>A, B and C are example models. Read each row as planning, routine response, complex response and fallback. The last column shows the cost indices for routine and complex requests.</p>
      <dl>{examples.map(e=><div key={e.name}><dt>{e.name}</dt><dd>{e.assignment.join(' · ')} &nbsp; | &nbsp; {e.costs.join(' / ')}</dd></div>)}</dl>
      <p>The smaller model throughout means all stages where a model can change. Orchestration stays on A. A and C score 95% for both types of answer. B uses your scores above. The time check fails for selective plan B. Other mandatory checks are assumed to pass. A real assessment uses measured end-to-end results for each assignment.</p>
    </details>
    <a href="#design">Check the investment ↓</a>
  </Panel>;
}
function Chart({build,months,monthly}:{build:number;months:number;monthly:number}){
  const end=monthly*months-build, top=Math.max(0,end), bottom=Math.min(0,-build,end);
  const y=(v:number)=>16+142*(top-v)/(top-bottom||1);
  const points=Array.from(new Set([0,1,2,3,4].map(n=>Math.round(months*n/4))));
  const crossing=monthly>0 && build>0 && end>=0 ? build/monthly : null;
  return <figure className="de-chart">
    <figcaption>Cumulative net benefit</figcaption>
    <svg viewBox="0 0 360 193" role="img" aria-label={'From '+usd(-build)+' to '+usd(end)+' over '+months+' months.'}>
      <rect x="14" y="16" width="332" height={y(0)-16} fill="#def7ef"/>
      <rect x="14" y={y(0)} width="332" height={158-y(0)} fill="#fff1dc"/>
      <path d={'M14 '+y(0)+'h332'} stroke="#587087" strokeDasharray="4 3"/>
      <text x="20" y={y(0)>45?y(0)-6:y(0)+17} fill="#304965" fontSize="12">$0</text>
      <path d={'M14 '+y(-build)+' L346 '+y(end)} stroke="#1654a2" strokeWidth="3" fill="none"/>
      {crossing!==null && <circle cx={14+332*crossing/months} cy={y(0)} r="6" fill="#00806c" stroke="white" strokeWidth="2"/>}
      {points.map(m=><g key={m}><circle cx={14+332*m/months} cy={y(m*monthly-build)} r="3" fill="#143b72"/><text x={14+332*m/months} y="181" textAnchor="middle" fontSize="12" fill="#314968">{m}</text></g>)}
    </svg>
    <div className="de-months">{points.map(m=><span key={m}>Month {m}<b>{usd(m*monthly-build)}</b></span>)}</div>
  </figure>;
}
export function InvestmentLab(){
  const {result:r,input,setInput}=useLab();
  const f=r.finance;
  const ledger = f ? [
    ['Monthly model savings', 0, f.gross, f.gross],
    ['Extra retries, fallback and routing', f.gross, f.execution, -f.retries-f.routing],
    ['Execution savings', 0, f.execution, f.execution],
    ['Extra support and evaluation', f.execution, f.monthly, -input.support-input.evaluation],
    ['Monthly operating benefit', 0, f.monthly, f.monthly],
  ] as const : [];
  const low = f ? Math.min(0,f.monthly) : 0;
  const position = (v:number) => 100*(v-low)/(((f?.gross ?? 0)-low)||1);
  return <Panel number={3} title="Is the routing plan worth implementing?">
    {r.winner && r.fixed ? <p><strong>{r.winner.name}</strong> compared with <strong>{r.fixed.name.toLowerCase()}</strong> at {input.routine}% routine requests.</p>:<p>{r.reason}</p>}
    <a href="#path-comparison">Review model choices ↑</a>
    <Fields names={['volume','build','support','evaluation','months','prices']}/>
    <p>Try one change from the starting financial assumptions. Your quality and model choices stay in place.</p>
    <div className="de-scenarios">{Object.entries(presets).map(([name,change])=>
      <button type="button" key={name} onClick={()=>setInput({...input,volume:defaults.volume,build:defaults.build,support:defaults.support,evaluation:defaults.evaluation,months:defaults.months,prices:defaults.prices,...change})}>{name}</button>)}</div>
    <div id="economics" aria-live="polite">
      {f && <>
        <dl className="de-math">
          {ledger.map(([label,from,to,value])=><div key={label}>
            <dt>{label}</dt><dd>{usd(value)}</dd>
            <div className="de-waterfall" aria-hidden="true">
              <span style={{left:position(0)+'%'}}/>
              <i style={{left:position(Math.min(from,to))+'%',width:Math.abs(position(from)-position(to))+'%',background:value<0?'#ad571e':'#107c6b'}}/>
            </div>
          </div>)}
        </dl>
        <div className="de-totals"><span>Payback<b>{f.payback===null?'None':f.payback===0?'Immediate':'Month '+f.payback}</b></span>
          <span>{input.months} months after setup<b>{usd(f.net)}</b></span></div>
        <Chart monthly={f.monthly} months={input.months} build={input.build}/>
      </>}
      <div className="de-note"><strong>{r.decision}</strong><br/>{r.reason}</div>
    </div>
    <details><summary>How the example converts index points into dollars</summary>
      <p>At the starting price level and 100,000 monthly requests, one index point represents $75 per month. Savings scale with volume and the model price level. Extra retries and fallback cost $90 and routing costs $100 per 100,000 requests. Their rates stay fixed for this example.</p>
      <p>Support and evaluation are monthly costs. Subtract the one-time build cost once. Payback is the first whole month that recovers it at a constant workload. A payback later than retirement falls outside the investment period.</p>
    </details>
  </Panel>;
}
export function Verdict(){
  const {result:r}=useLab();
  return <aside id="assessmentResult" className="de-verdict" aria-live="polite"><small>Your example · Current decision</small>
    <strong>{r.decision}</strong>{r.reason} <a href="#design">Review the assumptions ↑</a>
  </aside>;
}

export function Architecture(){
  return <figure className="de-architecture">
    <figcaption>User request</figcaption>
    <ol>
      <li>Orchestrator<span>Fixed · Model A</span></li>
      <li>Planning agent<b>Model A or B</b></li>
      <li>Execution agent<span>Existing SQL, tools and skills</span></li>
      <li>Validation<span>Existing business rules and checks</span></li>
      <li>Response generation<b>Model A, B or C</b></li>
    </ol>
    <strong>Final answer</strong>
    <p>Illustrative workflow. Only the two highlighted stages allow model selection.</p>
  </figure>;
}
