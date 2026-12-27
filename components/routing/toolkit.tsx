'use client';

import { createContext, useContext, useState, type ReactNode } from 'react';
import { fields, initial, keys, options, project, scenarios, type Inputs, type Plan } from '@/lib/toolkit-example';
import './toolkit.css';

const usd=(v:number)=>(v<0?'−':'')+'$'+Math.abs(v).toLocaleString('en-US',{maximumFractionDigits:2});
type Finance = NonNullable<ReturnType<typeof project>['finance']>;
const stages=[
  ['Orchestrator','Locked','Keeps the existing workflow and access rules. The toolkit cannot insert a new routing step.'],
  ['Planning agent','Capable','Capable plans both requests. A change here would require permission from the application owner.'],
  ['SQL and analytical tools','Locked','The same queries supply the portfolio totals and segment movements. No model choice here.'],
  ['Validation','Locked','The existing checks reconcile segment movements with total losses. These checks must pass for both assignments.'],
  ['Response generation','Configurable','Select which models are eligible to draft the routine summary. Detailed analysis stays on Medium.'],
];
function useToolkit(){
  const [allowSmall,allow]=useState(true);
  const [plan,choose]=useState<Plan>('Optimised plan');
  const [input,edit]=useState(initial);
  const [pinned,pin]=useState<Inputs|null>(initial);
  function setPlan(next:Plan){choose(next);if(next==='Quality regression')pin(null);}
  function setAllowed(value:boolean){allow(value);setPlan(value?'Optimised plan':'Existing application');}
  function reset(){allow(true);choose('Optimised plan');edit(initial);pin(initial);}
  return {allowSmall,setAllowed,plan,setPlan,input,edit,pinned,pin,reset};
}
const Context=createContext<ReturnType<typeof useToolkit>|null>(null);
const useLab=()=>useContext(Context)!;
export function ToolkitExample({children}:{children:ReactNode}){
  const state=useToolkit();
  return <Context.Provider value={state}><div className="tk">{children}</div></Context.Provider>;
}
function Panel({id,step,title,children}:{id:string;step:number;title:string;children:ReactNode}){
  const {reset}=useLab();
  return <section className="tk-panel not-prose" id={id} aria-label={title}>
    <div className="tk-head"><small>Interactive {step} of 3 · Website example</small><button onClick={reset}>Reset all</button></div>
    <h4>{title}</h4>{children}
  </section>;
}

export function WorkflowLab(){
  const {allowSmall,setAllowed}=useLab();
  const [selected,select]=useState(4);
  return <Panel id="workflow" step={1} title="Explore the application workflow">
    <p>Select a stage to inspect the models and measurements available in this example.</p>
    <div className="tk-work">
      <ol>{stages.map(([title,model],i)=><li key={title}><button aria-pressed={selected===i} onClick={()=>select(i)}>{title}<span>{model}</span></button></li>)}</ol>
      <div className="tk-inspect" aria-live="polite">
        <small>Stage {selected+1} of 5</small><b>{stages[selected][0]}</b>
        <p>{stages[selected][2]}</p>
        {selected===4?<><label><input id="enable-small" type="checkbox" checked={allowSmall} onChange={e=>setAllowed(e.target.checked)}/> Allow Small for summaries</label>
          <p>Check final answer quality, response time, token usage and charges.</p></>:<p>Inspect the recorded stage, elapsed time and any failed attempts.</p>}
      </div>
    </div>
    <div className="tk-branch"><span>Routine summary<b>{allowSmall?'Medium or Small':'Medium'}</b></span><span>Detailed analysis<b>Medium</b></span></div>
    <p aria-live="polite"><b>{allowSmall?'2 eligible assignments':'1 eligible assignment'}</b> · {allowSmall?'Compare a fixed model with a selective route.':'Only the existing assignment remains.'}</p>
    <a href="#comparison">Compare eligible assignments ↓</a>
  </Panel>;
}

export function ComparisonLab(){
  const {allowSmall,plan,setPlan}=useLab();
  const current=plan==='Existing application',failed=plan==='Quality regression';
  return <Panel id="comparison" step={2} title="Compare model combinations">
    <div className="tk-buttons" role="group" aria-label="Choose an assessment">{options.map(name=>
      <button key={name} disabled={!allowSmall && name!==options[0]} aria-pressed={plan===name} onClick={()=>setPlan(name)}>{name}</button>)}</div>
    {!allowSmall && <p><a href="#workflow">Allow Small for summaries</a> to compare alternatives.</p>}
    <div aria-live="polite">
      <table><thead><tr><th>Stage</th><th>Existing</th><th>Selected</th></tr></thead><tbody>
        <tr><th>Planning</th><td>Capable</td><td>Capable</td></tr>
        <tr><th>Routine summary</th><td>Medium</td><td className={current?'':'tk-change'}>{current?'Medium':'Small'}</td></tr>
        <tr><th>Detailed analysis</th><td>Medium</td><td>Medium</td></tr>
      </tbody></table>
      <div className="tk-legend"><span>Existing</span><span>Selected</span></div>
      {([['Summary quality',100,failed?98.75:100,'%',100],['Detailed analysis quality',100,100,'%',100],
         ['Mean local summary drafting time',0.10,current?0.10:0.13,' ms',0.15],
         ['Monthly execution cost',8042,current?8042:6842,'$',8042]] as const).map(([label,old,next,unit,scale])=>
        <div className="tk-bars" key={label}><b>{label}</b>{[old,next].map((n,i)=>
          <div key={i}><span><i style={{width:n/scale*100+'%'}}/></span><b>{unit==='$'?usd(n):unit===' ms'?n.toFixed(2)+unit:n+unit}</b></div>)}</div>)}
      <div className="tk-callout"><strong>{failed?'Hold for quality':current?'Existing application selected':'Qualified for investment assessment'}</strong>
        {failed?'One lower summary grade breaks the 100% quality requirement. The investment forecast is withheld.':current?'No change to assess. Select a qualifying alternative to continue.':'Potential monthly saving of $1,200 (14.9%). Only routine summaries change.'}</div>
    </div>
    <details><summary>Review the evidence and limits</summary>
      <p>These results use the fixed example workload of 100,000 monthly requests. Separate tests checked 80 summaries and 20 breakdowns against reference answers. In the starting comparison, both plans passed all 100.</p>
      <p>Drafting times come from five local classifier runs per model. They do not predict hosted model latency. The regression case changes one grade and leaves the cost assumptions unchanged.</p>
    </details>
    <div className="tk-links"><a href="#workflow">Change eligibility ↑</a><a href="#investment">{failed||current?'Review decision status':'Assess this plan'} ↓</a></div>
  </Panel>;
}

const horizon=(f:Finance,x:Inputs)=>f.payback===null?'No payback':f.payback===0?'Immediate':'Month '+f.payback+(f.payback>x.months?' · beyond life':'');
function Recovery({f,x}:{f:Finance;x:Inputs}){
  const hi=Math.max(0,f.net),lo=Math.min(-f.build,f.net,0);
  const y=(amount:number)=>18+124*(hi-amount)/(hi-lo||1);
  const cross=f.monthly>0&&f.build>0&&f.net>=0?f.build/f.monthly:null;
  return <figure className="tk-chart"><figcaption>Cumulative net benefit</figcaption>
    <svg viewBox="0 0 340 170" role="img" aria-label={'Benefit moves from '+usd(-f.build)+' at setup to '+usd(f.net)+' after '+x.months+' months. Payback: '+horizon(f,x)}>
      <rect x="14" width="312" y="18" height={y(0)-18} fill="#dcf6ee"/>
      <rect x="14" width="312" y={y(0)} height={142-y(0)} fill="#fff2e2"/>
      <path d={'M14 '+y(0)+'h312'} strokeDasharray="4 4" stroke="#465c77"/>
      <text x="20" y={y(0)>42?y(0)-7:y(0)+14} fontSize="11" fill="#14365b">$0</text>
      <path d={'M14 '+y(-f.build)+' L326 '+y(f.net)} stroke="#1e5bb5" strokeWidth="3"/>
      {cross!==null&&<circle cx={14+312*cross/x.months} cy={y(0)} r="5" fill="#007d65" stroke="white" strokeWidth="2"/>}
      <text x="14" y="161" fontSize="12" fill="#163553">Setup</text>
      <text x="326" y="161" textAnchor="end" fontSize="12" fill="#163553">Month {x.months}</text>
    </svg>
    <div className="tk-links"><b>{usd(-f.build)}</b><b>{usd(f.net)}</b></div>
  </figure>;
}
function Ledger({f,input}:{f:Finance;input:Inputs}){
  const min=Math.min(f.monthly,0);
  const pos=(v:number)=>100*(v-min)/(f.gross-min||1);
  const entries=[
    ['Reduced model expenditure',0,f.gross],
    ['Additional retries',f.gross,f.gross-f.reruns],
    ['Routing expenditure',f.gross-f.reruns,f.execution],
    ['Execution benefit',0,f.execution],
    ['Engineering support',f.execution,f.execution-input.support],
    ['Additional evaluation',f.execution-input.support,f.monthly],
    ['Monthly operating benefit',0,f.monthly],
  ] as const;
  return <figure className="tk-ledger"><figcaption>Where do the savings go?</figcaption>
    {entries.map(([label,from,to])=><div key={label}><span>{label}</span><strong>{usd(to-from)}</strong>
      <div aria-hidden="true"><i style={{left:pos(Math.min(from,to))+'%',width:Math.abs(pos(from)-pos(to))+'%',background:to<from?'#b6591c':'#097566'}}/></div></div>)}
  </figure>;
}
export function InvestmentExample(){
  const {input,edit,plan,pin,pinned,setPlan}=useLab();
  const {finance:f,missing,verdict,reason}=project(plan,input);
  const saved=pinned && project(plan,pinned);
  const previous=saved?.finance;
  return <Panel id="investment" step={3} title="Would you implement this route?">
    <p><a href="#comparison">Selected plan ↑</a> · <b>{plan}</b></p>
    {plan==='Optimised plan'?<>
      <p>Pin your starting case, then change an input. The forecast updates locally. Presets use the original financial inputs.</p>
      <div className="tk-buttons">{Object.entries(scenarios).map(([name,change])=>
        <button key={name} onClick={()=>edit({...initial,...change})}>{name}</button>)}
        <button onClick={()=>setPlan('Quality regression')}>Quality failure</button>
      </div>
      <div className="tk-inputs">{keys.map(k=>{
        const [title,min,max]=fields[k], invalid=missing.includes(k), integer=k==='volume'||k==='months';
        return <label key={k}>{title}
          <input id={'tk-'+k} type="number" min={min} max={max} step={integer?1:0.01} value={Number.isFinite(input[k])?input[k]:''}
           required aria-invalid={invalid} onChange={e=>edit({...input,[k]:e.target.valueAsNumber})}/>
          {invalid && <small>Enter {integer?'a whole number':'a value'} from {min} to {max}{integer?'':' (up to two decimals)'}.</small>}
        </label>;
      })}</div>
      <div className="tk-buttons"><button disabled={!f} onClick={()=>pin({...input})}>Pin current scenario</button>
        <button onClick={()=>edit(initial)}>Reset inputs</button>
        {pinned && <button onClick={()=>edit({...pinned})}>Restore pinned</button>}</div>
      <details><summary>Check the assumptions</summary>
        <p>80% of requests are summaries. Drafts cost $0.020 on Medium and $0.005 on Small. The price control scales both draft rates. Shared execution costs $0.06042 per request, with $500 in existing monthly overhead. Extra retries and routing cost $190 per 100,000 requests.</p>
        <p>Volume scales usage. Support and evaluation stay fixed per month. Setup is hours multiplied by the hourly rate. Recheck model choices in a real assessment if prices or the workload change.</p>
      </details>
    </>:<p><a href="#comparison">Return to the model comparison</a> to select a qualifying plan.</p>}
    <div aria-live="polite" className="tk-callout"><strong>{verdict}</strong>{reason}</div>
    {f && <>
      <div className="tk-stats"><span>Monthly benefit<b>{usd(f.monthly)}</b></span><span>Payback<b>{horizon(f,input)}</b></span><span>Net over {input.months} months<b>{usd(f.net)}</b></span></div>
      <p>Monthly operating costs move from <b>{usd(f.before)}</b> to <b>{usd(f.after)}</b>. Setup costs <b>{usd(f.build)}</b> once.</p>
      <div className="tk-plots"><Ledger f={f} input={input}/><Recovery f={f} x={input}/></div>
      {previous && pinned && <table id="tk-scenarios"><caption>Side-by-side comparison</caption><thead><tr><th>Scenario</th><th>Pinned</th><th>Current</th></tr></thead>
        <tbody>{keys.filter(k=>pinned[k]!==input[k]).map(k=><tr key={k}><th>{fields[k][0]}</th><td>{pinned[k]}</td><td>{input[k]}</td></tr>)}
          <tr><th>Initial investment</th><td>{usd(previous.build)}</td><td>{usd(f.build)}</td></tr>
          <tr><th>Monthly benefit</th><td>{usd(previous.monthly)}</td><td>{usd(f.monthly)}</td></tr>
          <tr><th>Payback</th><td>{horizon(previous,pinned)}</td><td>{horizon(f,input)}</td></tr>
          <tr><th>Net benefit</th><td>{usd(previous.net)}</td><td>{usd(f.net)}</td></tr>
          <tr><th>Decision</th><td>{previous.net>0?'Pilot':'Retain'}</td><td>{f.net>0?'Pilot':'Retain'}</td></tr>
        </tbody></table>}
    </>}
  </Panel>;
}
