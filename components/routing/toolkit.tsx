'use client';

import Image from 'next/image';
import { useRef, useState } from 'react';
import './toolkit.css';

const shots = {
  benchmark: [1507,817,'A completed benchmark in Optimizer. Compare the tested assignments with those still untested and check the recorded spend.'],
  plan: [1507,837,'Optimizer shows which plans passed and highlights the change from Mini to Nano for summaries.'],
  handoff: [1450,653,'Decider highlights the changed answer model. Lookup and review remain locked for both request classes.'],
  inputs: [1450,798,'Decider starts with empty investment fields. Supply your own workload, timeline and costs.'],
  decision: [1450,470,'The initial forecast supports a controlled pilot. These business assumptions apply only to this assessment.'],
  payback: [1450,435,'The cumulative benefit crosses the zero line when the savings recover the build cost.'],
  revision: [1450,521,'The higher effort estimate changes the recommendation from a controlled pilot to retaining the current setup.'],
} as const;

type Shot = keyof typeof shots;

export function StudioShot({name}: {name: Shot}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [zoom,setZoom] = useState(false);
  const [width,height,caption] = shots[name];
  const src = '/images/routing/studio/'+name+'.webp';
  return <figure className="studio-shot not-prose">
    <button type="button" aria-haspopup="dialog" aria-label={'Enlarge screenshot. '+caption}
      onClick={() => {setZoom(false); dialog.current?.showModal();}}>
      <Image unoptimized src={src} width={width} height={height} alt={caption}/>
      <span>Enlarge</span>
    </button>
    <figcaption>{caption}</figcaption>
    <dialog ref={dialog} aria-label={caption} onClick={e=>{if(e.target===e.currentTarget)dialog.current?.close();}}>
      <div className="studio-controls">
        <button type="button" aria-pressed={zoom} onClick={()=>setZoom(!zoom)}>{zoom?'Fit to screen':'Actual size'}</button>
        <button type="button" onClick={()=>dialog.current?.close()}>Close</button>
      </div>
      <div tabIndex={0} className={'studio-view'+(zoom?' zoom':'')}>
        <Image unoptimized src={src} width={width} height={height} alt={caption}/>
      </div>
    </dialog>
  </figure>;
}

const commands = [
  ['Install both packages', 'python -m pip install git+https://github.com/chethanp11/routing-optimizer.git git+https://github.com/chethanp11/routing-decider.git'],
  ['Launch Optimizer', 'routing-optimizer studio'],
  ['Launch Decider', 'routing-decider studio'],
];
function Command({title,command}: {title:string;command:string}) {
  const [message,setMessage] = useState('Copy');
  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setMessage('Copied');
    } catch {
      setMessage('Select text below');
    }
    setTimeout(()=>setMessage('Copy'),2500);
  }
  return <div><div><strong>{title}</strong>
    <button type="button" onClick={copy} aria-label={'Copy command. '+title}><span aria-live="polite">{message}</span></button>
  </div><code>{command}</code></div>;
}
export function StudioCommands(){
  return <div className="studio-code not-prose">{commands.map(([title,command])=>
    <Command title={title} command={command} key={title}/>)}</div>;
}

const stages = [
  ['Lookup','Locked','The application retrieves the portfolio figures. Every model receives the same underlying data.'],
  ['Answer','Eligible','The application permits a choice of model here. Test the draft against the expected figures and format.'],
  ['Review','Locked','The application checks the final answer against the same rule for every candidate.'],
];
export function WorkflowMap(){
  const [active,setActive]=useState(1);
  return <div className="studio-map not-prose">
    <div role="group" aria-label="Inspect a workflow stage">{stages.map(([label,state],i)=>
      <button type="button" key={label} aria-pressed={active===i} onClick={()=>setActive(i)}>
        {label}<small>{state}</small>
      </button>)}</div>
    <p aria-live="polite">{stages[active][2]}</p>
  </div>;
}

const modes = [
  ['Single model','Mini','Mini','One model handles every eligible stage for every request.'],
  ['Fixed routing','Mini','Mini','Each stage has one model across all requests. Here only the answer stage can change, so the best fixed plan and the single-model baseline coincide.'],
  ['Optimized routing','Nano','Mini','The application classifies the question once. The tested plan changes the answer model for summaries and keeps Mini for breakdowns.'],
];
export function RoutingModes(){
  const [active,setActive]=useState(2);
  const [,summary,breakdown,description]=modes[active];
  return <div className="studio-map studio-modes not-prose">
    <strong>Compare answer assignments</strong>
    <div role="group" aria-label="Compare routing approaches">{modes.map(([label],i)=>
      <button key={label} type="button" aria-pressed={i===active} onClick={()=>setActive(i)}>{label}</button>)}</div>
    <div aria-live="polite">
      <div className="studio-pair">{[['Summary',summary],['Breakdown',breakdown]].map(([group,model])=>
        <div key={group}><small>{group}</small><b>GPT-5.4 {model}</b></div>)}</div>
      <p>{description}</p>
    </div>
  </div>;
}
