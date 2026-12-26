import { base, presets, simulate } from './economics.js';
import examples from './traces.json';

export function mount(root) {
const controller=new AbortController();
const el=id=>root.querySelector('#'+id), money=v=>(v<0?'−':'')+'$'+Math.abs(v).toLocaleString('en-US',{maximumFractionDigits:2}), delta=v=>(v>0?'+':'')+money(v);
function group(id,fn,first=0){
 const buttons=[...el(id).querySelectorAll('button')];
 function pick(i){buttons.forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));fn(i)}
 buttons.forEach((b,j)=>b.onclick=()=>pick(j));pick(first)
}
const flow=rows=>'<div class="flow">'+rows.map(([a,b])=>'<div>'+a+'<b>'+b+'</b></div>').join('')+'</div>';
group('arch',i=>{
 const r=simulate().rows[i];
 el('architectureView').innerHTML=flow([['Plan',i?'Capable':'Medium'],['Retrieve & check','Tools'],['Draft',i===2?'Small or Medium':'Medium']])+'<p>'+['Use Medium twice. This is the first setup I’d test.','Give planning to Capable. Medium still writes every draft.','Keep the planner fixed. Small handles routine drafts and Medium handles exceptions.'][i]+'</p><div class="sub">'+money(r.first.monthly)+' per month &nbsp; · &nbsp; '+r.score+'% assumed consistency &nbsp; · &nbsp; '+(r.eligible?'Meets':'Below')+' the 98% target</div>';
},2);
group('who',i=>{
 const a=simulate(i?presets.Conversation:presets.Analyst);
 el('whoView').innerHTML=flow(i?[['User','Asks once'],['Planner','Defines the check'],['Tool & drafter','Reconcile and explain']]:[['Analyst','Sets the groups'],['Tool','Reconciles'],['Analyst','Reviews draft']])+'<p>'+(i?'The planner must work out which accounts to compare. At higher volume the saving on routine drafts can pay for a second route.':'The analyst supplies the comparison. One medium model can be enough. I’d count the time the analyst spends steering it.')+'</p><div class="sub">'+(i?'100,000 requests · 1% reviewed · A scores 95%':'10,000 requests · 25% reviewed · A scores 99%')+'<br>Lowest eligible cost over 24 months &nbsp; · &nbsp; '+(a.winner==='A'?'A, one model':'C, selective routing')+'</div>'
});
const metric=(a,b)=>'<div><small>'+a+'</small><strong>'+b+'</strong></div>';
let current={};
const inputs=['volume','releases','months'].map(el);
const models=['small','medium','capable','reserve'];
const prices=models.flatMap(m=>[el(m+'input'),el(m+'output')]);
function calc(){
 const out=el('calcView');
 if(inputs.some(e=>!e.value||!e.validity.valid)){out.innerHTML='<p>Enter 1,000 to 5,000,000 requests, 1 to 30 releases and 1 to 120 months. Use whole numbers.</p>';return}
 const [volume,releases,months]=inputs.map(e=>+e.value);
 const rate={};let invalid=false;
 models.forEach(m=>{
  const a=el(m+'input'),b=el(m+'output');
  const bad=[a,b].some(x=>!x.value||!x.validity.valid);
  invalid=invalid||bad;
  const cost=(2000*Number(a.value)+500*Number(b.value))/1e6;
  rate[m]=cost/.004;
  el(m+'call').textContent=bad?'—':'$'+cost.toFixed(5).replace(/0{1,2}$/,'')
 });
 if(invalid){out.innerHTML='<p>Enter a price between $0 and $10,000 per million tokens in every field.</p>';return}
 const r=simulate({...current,...rate,volume,releases,months}), c=r.rows[2], profit=r.curve[0]+4800;
 const ok=c.eligible&&r.net>0.000001, status=ok?'Trial selective routing':'Keep fixed specialists';
 const why=!c.eligible?'C scores 96%, below the 98% minimum. A positive saving cannot qualify this route.':profit<.000001?'Operating savings cannot repay the build.':!ok?'The build does not deliver a net gain within the chosen period.':'C meets the assumed quality threshold and recovers setup within the chosen period.';
 const hi=Math.max(0,r.net),lo=Math.min(-4800,r.net),y=v=>10+80*(hi-v)/(hi-lo);
 out.innerHTML='<div class="costPair"><div>B · Fixed specialists <b>'+money(r.rows[1].first.monthly)+'</b></div><div>C · Selective routing <b>'+money(c.first.monthly)+'</b></div></div><div class="note">Monthly operating costs · C also needs $4,800 to build.</div><div class="metrics">'+metric('Monthly saving',delta(profit))+metric('Payback',r.payback?'Month '+r.payback:profit>0?'Beyond term':'None')+metric(months+'-month net',delta(r.net))+'</div>'+
 '<div class="plot"><svg viewBox="0 0 500 100" preserveAspectRatio="none" role="img" aria-label="Cumulative change from minus 4800 dollars to '+money(r.net)+'"><line x1="6" x2="494" y1="'+y(0)+'" y2="'+y(0)+'" stroke="#7187a4" stroke-dasharray="5 5"/><path d="M6 '+y(-4800)+' L494 '+y(r.net)+' L494 '+y(0)+' L6 '+y(0)+' Z" fill="'+(r.net>=0?'#d5edea':'#f9e0d8')+'" opacity=".7"/><path d="M6 '+y(-4800)+' L494 '+y(r.net)+'" stroke="'+(r.net>=0?'#08746a':'#aa452c')+'" stroke-width="3" fill="none"/></svg><div><span>Build −$4,800</span><span>Dashed line = $0</span><span>Month '+months+'</span></div></div>'+
 '<div class="call '+(ok?'':'wait')+'"><b>'+status+'</b>'+why+'</div><p class="note">C compared with B · '+(current.extraReview?'Two extra $2 reviews per 1,000 requests. ':'No additional reviews. ')+'C consistency '+(current.consistency||99)+'%. '+(r.threshold==null?'No operating break-even at these prices.':'Operating break-even at '+r.threshold.toLocaleString('en-US')+' requests a month.')+'</p>';
}
group('presets',i=>{current=[{},presets.Releases,presets['Extra review'],presets['Quality failure']][i];inputs.forEach(e=>e.value=current[e.id]??base[e.id]);calc()});
inputs.forEach(e=>e.oninput=()=>{el('presets').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'));calc()});
group('rates',i=>{
 models.forEach((m,j)=>{
  const k=(i===1||i===j+2&&j<2)?.5:1;
  el(m+'input').value=base[m]*k;el(m+'output').value=base[m]*4*k
 });
 if(!i)el('presets').querySelector('button').click();
 calc()
});
prices.forEach(e=>e.oninput=()=>{el('rates').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed','false'));calc()});
root.classList.add('ready');
function impact(){
 const x=examples.releases[el('change').value];
 el('impact').innerHTML='<div class="stages">'+['plan','draft','check','release'].map(k=>'<span class="'+(x.workflow_scope.includes(k)?'on':'')+'">'+(x.workflow_scope.includes(k)?'✓ ':'')+k+'</span>').join('')+'</div><p class="note">Highlighted steps need review. Pairs to requalify · '+(x.retest_pairs.map(p=>p.join(' / ')).join(', ')||'none. Replay the affected workflow.')+'</p><div class="metrics">'+metric('Component tests',x.component_runs)+metric('Other checks',x.integration_runs)+metric('Labour','$'+x.labour_usd.toFixed(2))+'</div>';
}
function trace(){
 const r=examples.replays.find(r=>r.case===el('case').value);
 el('trace').innerHTML='<ol class="events">'+r.events.map(([a,b,v])=>'<li><b>'+a+'</b><span>'+b+'</span><span>'+(v?'$'+v.toFixed(3):'—')+'</span></li>').join('')+'</ol><div class="call '+(r.accepted?'':'wait')+'"><b>'+(r.accepted?'Answer':'Hold for review')+' · $'+r.events.reduce((n,e)=>n+e[2],0).toFixed(3)+' in model calls</b>'+(r.answer||(r.case==='missing'?'One group is missing. Ask for the complete extract.':'No qualified drafter is available. Do not release a partial answer.'))+'</div><p class="note">Scripted replay · Only model charges are shown.</p>';
}
el('change').onchange=impact;impact();el('case').onchange=trace;trace();
const tests=[['Baseline',{},'One monthly release leaves $400 a month to repay the build.'],['Half-price models',presets.Cheaper,'The difference in draft prices shrinks. The cost of maintaining the choice remains.'],['Triple volume',presets.Scale,'With 300,000 requests, assume the same mix and no extra capacity or staffing cost.'],['Three releases',presets.Releases,'At $300 each, two extra releases cost more than the original saving.'],['Three releases, lower test costs',{releases:3,automation:75},'Assume 75% lower evaluation costs for each design, with unchanged coverage. The cost of building the automation is excluded.']];
el('sensitivity').className='sense';
el('sensitivity').innerHTML=tests.map(([a,b])=>{const r=simulate(b),v=r.net;return '<button><span>'+a+'</span><span class="track"><i style="width:'+Math.abs(v)*80/53280+'%;'+(v<0?'right:80%;background:#b65235':'left:20%')+'"></i></span><b>'+delta(v)+'</b></button>'}).join('');
group('sensitivity',i=>{const r=simulate(tests[i][1]);el('senseNote').innerHTML='<div class="call '+(r.net>0?'':'wait')+'"><b>'+(r.net>0?'Selective routing':'Fixed specialists')+' · '+delta(r.curve[0]+4800)+' per month from routing</b>'+tests[i][2]+'</div>'},4);
const parts=[...root.querySelectorAll('article section')], navs=[...root.querySelectorAll('.rail nav a')];
function pos(){const j=parts.filter(s=>s.getBoundingClientRect().top<180).length-1;navs.forEach((a,i)=>a.classList.toggle('active',i===Math.max(0,j)))}
window.addEventListener('scroll',pos,{passive:true});pos();
root.querySelectorAll('.mobile a').forEach(a=>a.onclick=()=>{root.querySelector('.mobile').open=false});

return ()=>{controller.abort();window.removeEventListener('scroll',pos);root.classList.remove('ready')};
}
