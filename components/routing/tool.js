import { base, presets, simulate } from './economics.js';

export function mount(root) {
const controller=new AbortController();
const $=id=>root.querySelector('#'+id),put=(id,v)=>$(id).innerHTML=v,num=id=>Number($(id).value),fmt=x=>x.toLocaleString('en-US',{maximumFractionDigits:2}),usd=x=>(x<-.00001?'−':'')+'$'+fmt(Math.abs(x)),signed=x=>(x>.00001?'+':'')+usd(x),micro=x=>'$'+x.toFixed(6).replace(/0{1,3}$/,'');
const models=['Small','Medium','Capable','Reserve'],names={A:'One model',B:'Fixed specialists',C:'Selective routing'},dash='—';
const stocks=[[1.25,5,.73,1000],[5,20,.81,1700],[10,40,.91,2200],[7.5,30,.81,3600]];
const all=sel=>Array.from(root.querySelectorAll(sel)),policy=()=>$('trial').value;
const select=(id,i)=>all('#'+id+' button').forEach((b,j)=>b.setAttribute('aria-pressed',String(j===i)));
function picker(id,fn){all('#'+id+' button').forEach((b,i)=>b.onclick=()=>{select(id,i);fn(i)})}
function line(a,b,c=''){return '<div class="line '+c+'"><span>'+a+'</span><b>'+b+'</b></div>'}
function msg(t,c,w=false){return '<div class="message '+(w?'amber':'')+'"><b>'+t+'</b><p>'+c+'</p></div>'}
function metrics(pairs){return '<div class="metrics">'+pairs.map(([a,b])=>'<div><span>'+a+'</span><b>'+b+'</b></div>').join('')+'</div>'}
function mark(k){return '<span class="key '+k+'">'+k+'</span>'}
function renderCatalog(){
 put('editCatalogue','<div class="catalogHead"><span>Model</span><span>Input $</span><span>Output $</span><span>Draft score</span><span>Time (ms)</span><span>Online</span></div>'+models.map((m,j)=>'<div class="catalogRow"><b>'+m+'</b>'+['Input $','Output $','Draft score','Time (ms)'].map((label,k)=>'<label><span>'+label+'</span><input id="m'+j+k+'" aria-label="'+m+' '+label+'" type="number" step="'+(k===3?'1':'any')+'" min="0" max="'+[10000,10000,1,600000][k]+'" value="'+stocks[j][k]+'"></label>').join('')+'<label class="toggle"><span>Online</span><input type="checkbox" id="on'+j+'" checked aria-label="'+m+' online"></label></div>').join(''))
}
renderCatalog()
const planFields=['volume','routine','releases','months','floor','aScore','bScore','consistency','review','miss','retest','extra'];
let outcome='',lastPolicy='C',book={},calc,choice='C',valid=true,runOK=true;
function invalid(scope){return all(scope+' input[type=number]').some(e=>e.value===''||!e.validity.valid)}
function setPreset(i){
 const a={...base,...[{},presets.Analyst,presets.Releases,{},presets['Quality failure']][i],extra:0};
 for(let k of planFields)$(k).value=a[k];
 stocks.forEach((row,j)=>{row.forEach((x,k)=>$('m'+j+k).value=x*(i===3&&j===1&&k<2?.5:1));$('on'+j).checked=true});
 select('presets',i);render();
}
function compute(){
 const p=Object.fromEntries(planFields.map(k=>[k,num(k)]));p.extraReview=p.extra/10;delete p.extra;
 models.forEach((m,j)=>{
 const [input,output,q,time]=[0,1,2,3].map(i=>num('m'+j+i)),cost=(input*2000+output*500)/1e6;
 book[m]={q,time,input,output,cost,on:$('on'+j).checked};p[m.toLowerCase()]=cost/.004
 });
 calc=simulate(p);
 const {rows,net,curve}=calc;
 for(const row of rows){
 const c=row.id==='C',why=[];
 if(row.score<p.floor)why.push(row.score+'% agreement below '+p.floor+'%');
 if(book.Medium.q<.78)why.push('Medium below 0.78 for breakdowns');
 if(c&&book.Small.q<.70)why.push('Small below 0.70 for summaries');
 if(c&&book.Small.cost>=book.Medium.cost)why.push('Small has no price advantage');
 row.why=why.join(' · ');row.eligible=!why.length
 }
 const best=rows.filter(r=>r.eligible).sort((a,b)=>Math.round((a.total-b.total)*1e6));
 choice=best[0]?.id||'';
 const profit=curve[0]+4800,top=Math.max(...rows.map(r=>r.first.monthly));
 put('compare','<div class="compareHead"><b>Monthly operating cost</b><span>Agreement</span></div>'+rows.map(r=>'<div class="barrow '+(!r.eligible?'excluded':'')+'"><div>'+mark(r.id)+' <b>'+names[r.id]+'</b><strong>'+usd(r.first.monthly)+'</strong><span>'+r.score+'%</span></div><div class="bar"><i style="width:'+r.first.monthly/top*100+'%;background:'+(r.eligible?(r.id===choice?'#007b71':'#3761dc'):'#9baec6')+'"></i></div><div class="barNote">'+(r.why?'Excluded · '+r.why:usd(r.total)+' over '+p.months+' months, including setup')+'</div></div>').join('')+
 metrics([['C vs B per month',signed(profit)],['C pays back',calc.payback?'Month '+calc.payback:profit>0?'Beyond term':'Never'],['C vs B after setup',signed(net)]])+
 msg(choice?'Assessment · '+choice+' · '+names[choice]:'Hold for review',!choice?'No design meets the current requirements. Review the scores before selecting a route.':choice==='C'?'The reduction in drafting cost covers the extra work and the build within '+p.months+' months.':choice==='A'?'One model meets the requirements at the lowest total cost.':!rows[2].eligible?'C is excluded. '+rows[2].why+'.':net<=0?'Routing would not recover its extra cost within '+p.months+' months.':'The fixed design has the lowest eligible total.',!choice));
 const next={
  A:['Keep one model','Check that Medium can plan the difficult cases. Reconsider a specialist only if you find a repeatable gap.'],
  B:['Keep assignments fixed','Use Capable for planning and Medium for every draft. Revisit the decision if prices, release frequency or correction rates change.'],
  C:['Pilot a second drafter','Keep planning fixed. Replay the same unseen cases with B and C, then count extra corrections per thousand answers before enabling a route.']
 };
 const [heading,action]=next[choice]||['Pause the decision','No strategy clears the requirements. Recheck the evidence and the quality threshold before proposing a trial.'];
 put('assessmentResult',msg(heading,action,!choice));
 $('apply').disabled=!choice;
 put('retirement',msg(profit>0?'Keeping C saves '+usd(profit)+' a month against B.':profit<0?'Returning to B saves '+usd(-profit)+' a month.':'B and C cost the same to operate.',!rows[2].eligible?'C fails the current requirements. Investigate before using it.':!rows[1].eligible?'B does not meet the current requirements. Qualify an alternative before switching.':'This comparison leaves out the original build and any one-off migration cost. Recheck the affected cases before switching.',!rows[2].eligible))
}
function showPolicy(){
 const p=policy(),r=calc.rows.find(x=>x.id===p);
 $('apply').textContent=choice===p?'Using recommendation':'Use recommendation';$('apply').disabled=!choice||choice===p;
 put('trialName','<b>'+p+' · '+names[p]+'</b>');
 ['runPolicy','testPolicy'].forEach(k=>put(k,'Trial '+p+' · '+names[p]));
 put('sync','<p class="muted">'+(!r.eligible?'This trial fails the assignment checks. Explore it for diagnosis only. ':choice!==p?'Your trial differs from the recommendation. ':'Trial matches the recommendation. ')+(p==='C'?'Capable plans. Small or Medium drafts.':p==='B'?'Capable plans. Medium drafts.':'Medium plans and drafts.')+' No live configuration changes.</p>');
}
const questions={summary:'Summarise what changed this quarter.',variance:'Which accounts contributed to the increase in losses?',hidden:'Which accounts contributed to the increase in losses?',offline:'Explain the increase while Medium is offline.',exhausted:'What happens if the reserve is also offline?',missing:'Can we explain the increase with one group missing?'};
function chooseDraft(complex,mode){
 const floor=Math.max(num('quality'),complex?.78:.70),budget=num('budget'),delay=num('delay'),c=policy()==='C';
 const rows=models.map(m=>{
 const b=book[m],est=(b.input*2000+Math.ceil(500*(100+num('buffer'))/100)*b.output)/1e6;
 const issues=[];
 if(m==='Capable'||(m==='Small'&&(!c||complex)))issues.push(m==='Capable'?'Planning only':!c?'Outside policy':'Summary only');
 else{
 if(!b.on||m==='Medium'&&['offline','exhausted'].includes(mode)||m==='Reserve'&&mode==='exhausted')issues.push('Offline');
 if(b.q<floor)issues.push('Below score');
 if(b.time>delay)issues.push('Too slow');
 if(est>budget+1e-10)issues.push('Over budget');
 }
 return {m,est,...b,why:issues.join(' · ')};
 });
 const good=rows.filter(r=>r.m!=='Reserve'&&!r.why).sort((a,b)=>a.cost-b.cost||a.est-b.est||b.q-a.q);
 const winner=good[0]||(!rows[3].why?rows[3]:null);
 for(const r of rows){
 if(r===winner)r.why=r.m==='Reserve'?'Reserve selected':'Selected';
 else if(r.m==='Reserve'&&good.length)r.why='Standby';
 else if(!r.why)r.why='Eligible · lower rank';
 }
 return {floor,rows,winner}
}
function run(){
 const mode=$('request').value,p=policy(),plan=p==='A'?'Medium':'Capable',isSummary=mode==='summary',hidden=mode==='hidden',steps=[],passes=[];
 let total=0,hold='',last='',model='',checked=false;
 function log(task,detail,n){steps.push([task,detail,n]);total+=n||0}
 function planning(){
 if(!book[plan].on||plan==='Medium'&&['offline','exhausted'].includes(mode)){hold='The assigned planner is unavailable. The drafting reserve cannot replace it.';return}
 log('Plan',plan,book[plan].cost)
 }
 function draft(complex){
 const t=chooseDraft(complex,mode);passes.push(t);
 if(!t.winner){hold='No eligible primary or reserve. Send this request for review.';return}
 last=t.winner.m;model=last;log('Draft',last,book[last].cost)
 }
 planning();
 if(!hold&&(isSummary||hidden))draft(false);
 if(!hold&&hidden){log('Check','Total supplied, account groups missing');planning()}
 if(!hold&&!isSummary){
 if(mode==='missing')hold='One group is missing from the extract. Request complete data before explaining the increase.';
 else{checked=true;log('Tool','Reconcile +$25,000 and −$5,000');draft(true)}
 }
 if(hold)log('Hold',hold);
 outcome=hold?'Hold for review · '+hold:(hidden?'Replan and reconcile. ':isSummary?'Report the two totals. ':'Reconcile the two groups. ')+'Expected drafter under this trial: '+last+'.';
 $('decisionJson').textContent=JSON.stringify({
    policy:p, request:mode, planner:plan,
    attempts:passes.map(t=>({
      minimum_score:t.floor,
      selected:t.winner?.m ?? null,
      candidates:t.rows.map(r=>({model:r.m,score:r.q,buffered_usd:+r.est.toFixed(8),decision:r.why}))
    })),
    expected_total_usd:+total.toFixed(8),
    next_action:hold ? (mode==='missing' && checked===false && steps.some(x=>x[0]==='Plan') ? 'request_data' : 'review') : 'validate_draft',
    reason:hold || null
 },null,2);
 const caption=hold?'Review required':last+' draft';
 const cost=micro(total);
 put('question','<b>“'+questions[mode]+'”</b>');
 select('quick',['summary','variance','hidden'].indexOf(mode));
 put('heroView','<div class="heroTop"><small>Trial '+p+' &nbsp; / &nbsp; Request trace</small><b>'+cost+'</b></div>'+diagram(plan,model,hold,checked,passes,hidden,steps)+'<div class="heroFoot"><b>'+caption+'</b><span>'+(hold?'No answer released':hidden?'First draft checked and revised':isSummary?'Quarterly totals':'Account groups reconciled')+'</span></div>');
 put('routeQuote','<blockquote>“'+questions[mode]+'”</blockquote>');
 const table=t=>'<div class="qualify"><div><b>Model</b><b>Score</b><b>Budget need</b><b>Decision</b></div>'+t.rows.map(r=>'<div class="'+(r===t.winner?'chosen':'')+'"><span>'+r.m+'</span><span>'+r.q.toFixed(2)+'</span><span>'+micro(r.est)+'</span><span>'+r.why+'</span></div>').join('')+'</div>';
 put('runView',passes.map((t,i)=>'<h4>'+(passes.length>1?(i?'Revised draft':'First draft'):'Draft selection')+' · Minimum '+t.floor.toFixed(2)+'</h4>'+table(t)).join('')+
 '<h4>Execution trace</h4><ol class="trace">'+steps.map(([task,detail,n])=>'<li><b>'+task+'</b><span>'+detail+'</span><strong>'+(n==null?dash:micro(n))+'</strong></li>').join('')+'</ol>'+
 msg((hold?'Hold for review':'Answer')+' · '+cost+' in model calls',hold||'Arrears fell from 3.2% to 2.8%. Quarterly losses rose by $20,000.'+(isSummary?'':' Older accounts contributed +$25,000 and the other accounts −$5,000. We need more evidence to establish cause.'),!!hold)+
 '<p class="muted">The example scripts the planner’s assessment. Tools and validation add no model charge here. The reserve is checked before dispatch. If a provider call fails later, the application decides whether to retry.</p>');
}
function diagram(plan,model,hold,checked,passes,hidden,steps){
 const active=passes.map(x=>x.winner?.m),a=['Small','Medium','Reserve'];
 const dp=steps.some(x=>x[0]==='Plan');
 const line=(d,on)=>'<path d="'+d+'" stroke="'+(on?'#3465eb':'#c4d4ef')+'" stroke-width="'+(on?3:1.7)+'" '+(on?'':'stroke-dasharray="5 5"')+' fill="none"/>';
 const block=(x,y,w,t,s,enabled)=>'<g transform="translate('+x+' '+y+')"><rect y="4" width="'+w+'" height="58" rx="11" fill="#b4c6e2" opacity=".24"/><rect width="'+w+'" height="58" rx="11" fill="'+(enabled?'#fff':'#f0f5ff')+'" stroke="'+(enabled?'#4674e7':'#d2def2')+'"/><text x="'+w/2+'" y="25" class="node">'+t+'</text><text x="'+w/2+'" y="43" class="hint">'+s+'</text></g>';
 return '<svg class="map" viewBox="0 0 448 234" role="img" aria-label="'+plan+' planner, '+(hold?'held for review':model+' selected')+'">'+
 line('M116 116H191',dp)+
 a.map((m,i)=>line('M228 116H263Q277 116 277 '+[102,116,130][i]+'V'+[54,116,178][i]+'Q277 '+(40+76*i)+' 293 '+(40+76*i)+'H318',active.includes(m))).join('')+
 block(6,87,110,plan,'Planner',dp)+
 '<g transform="translate(209 116)"><circle r="35" fill="#d5e3ff"/><circle r="28" fill="#214ede"/><path stroke="white" stroke-width="2.6" fill="none" d="M-12 0H-5Q0 0 0 -6T9 -12M-5 0H10M-5 0Q0 0 0 6T9 12"/><g fill="white"><circle cx="10" cy="-12" r="3.3"/><circle cx="10" cy="0" r="3.3"/><circle cx="10" cy="12" r="3.3"/></g></g><text class="node" x="209" y="169">Router</text>'+
 (checked?line('M62 87V65',true)+block(6,7,110,'Tool','Reconcile',true):'')+
 a.map((m,i)=>block(318,11+i*76,124,m,model===m&&!hold?(hidden?'Revised draft':'Selected'):active.includes(m)?'First draft':m==='Reserve'?'Fallback':m==='Small'&&policy()!=='C'?'Outside policy':m==='Small'?'Summary':'Explanation',active.includes(m))).join('')+'</svg>';
}
const stages=['Plan','Draft','Check','Release'];
function pairs(p,res){return ['Plan / '+(p==='A'?'Medium':'Capable'),'Draft / Medium',...(p==='C'?['Draft / Small']:[]),'Check / Medium',...(res?['Draft / Reserve']:[])]}
function evaluate(){
 const p=policy(),type=$('change').value,res=$('countReserve').checked;
 $('countReserve').disabled=type==='reserve';
 const prev=type==='compare'?$('before').value:p;
 const was=pairs(prev,res&&type!=='reserve'),now=pairs(p,res||type==='reserve'),has=type==='retire'||type==='upgrade'||type==='replace';
 $('targetLabel').hidden=!has;$('beforeLabel').hidden=type!=='compare';
 const choices=type==='retire'?now.filter(k=>k.startsWith('Draft')).map(x=>x.split(' / ')[1]).reverse():[...new Set(now.map(x=>x.split(' / ')[1]))];
 if(type+'|'+choices.join('|')!==$('target').dataset.choices){
 $('target').dataset.choices=type+'|'+choices.join('|');put('target',choices.map(x=>'<option>'+x+'</option>').join(''));$('target').value=type==='retire'&&choices.includes('Small')?'Small':choices.includes('Medium')?'Medium':choices[0]
 }
 const target=$('target').value;
 let test=[],retired=[],scope=[],change='',boundary=false,alert=false;
 if(type==='prompt'){test=now.filter(x=>!x.startsWith('Check'));change='The instruction reaches planning and drafting. Follow the result through the final check and release.'}
 if(type==='initial'){test=now;change='Qualify each assignment once. Count the reviewer separately from the drafter.'}
 if(type==='compare'){test=now.filter(x=>!was.includes(x));retired=was.filter(x=>!now.includes(x));change=prev===p?'Both maps are identical. Choose a different previous policy to compare.':'Review every new pair and replay the tasks that lost an assignment.'}
 if(type==='upgrade'||type==='replace'){
 test=now.filter(x=>x.endsWith('/ '+target));
 if(type==='replace'){retired=[...test];test=test.map(x=>x+' v2')}
 change=type==='upgrade'?'Retest all tasks using '+target+', even if the model ID stays the same.':'Compare the new version with the outgoing one on the same unseen requests before switching.'}
 if(type==='add'){
 if(p==='C'){change='This trial already has two primary drafters. Compare a replacement or test adding a reserve.';alert=true}
 else{test=['Draft / Small'];change='Qualify Small for routine drafts. Keep Medium for exceptions and replay the selection boundary.'}
 }
 if(type==='retire'){
 retired=['Draft / '+target];change='Remove '+target+' from drafting. Replay the affected workflow before switching.';
 if(target==='Medium'){alert=true;change+=' Hold the release. The remaining primary set cannot cover all breakdowns.'}}
 if(type==='rule'){if(p==='C'||res){scope=['Draft'];boundary=true;change='The approved pairs have not changed. Replay the selection rule and follow its output downstream.'}else change='This policy has one model per task and no reserve in scope. There is no competing drafter to rank.'}
 if(type==='reserve'){test=['Draft / Reserve'];change='Check reserve eligibility and the handoff when no primary qualifies. Include a case where the reserve also fails.'}
 if(type==='down'){scope=['Check'];change='A downstream check changed. Verify the check and final release with the same evidence.'}
 const touched=[...new Set([...scope,...test.concat(retired).map(x=>x.split(' / ')[0])])];
 scope=touched.length?stages.slice(Math.min(...touched.map(x=>stages.indexOf(x)))):[];
 boundary=boundary||touched.includes('Draft')&&(p==='C'||prev==='C'||res||type==='add'||type==='reserve');
 const count=test.length*num('cases'),other=2*scope.length+(boundary?3:0),hours=(count+other)*num('seconds')/3600;
 put('evalView','<div class="stages">'+stages.map(k=>'<div class="'+(touched.includes(k)?'affected':scope.includes(k)?'follow':'')+'"><b>'+k+'</b><span>'+(touched.includes(k)?'Changed':scope.includes(k)?'Replay':'Unchanged')+'</span></div>').join('')+'</div>'+
 metrics([['Component checks',fmt(count)],['Other checks',fmt(other)],['Labour','$'+(hours*num('hourly')).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2})]])+
 '<div class="pairlist">'+line('Requalify',test.join(' · ')||'No new component tests')+(retired.length?line('Retire',retired.join(' · ')):'')+line('Workflow checks',scope.length*2)+line('Routing checks',boundary?3:0)+line('Estimated effort',fmt(hours)+' hours')+'</div>'+msg(alert?'Review before proceeding':fmt(count+other)+' checks planned',change,alert)+
 (runOK?'<div class="replayNote"><small>Case from the runtime explorer · '+$('request').selectedOptions[0].textContent+'</small><p>'+outcome+'</p><span>Use this as a baseline when checking the proposed change. It adds no extra checks to this estimate.</span> <a href="#runtime">Change request ↑</a></div>':''));
}
function matrix(i){
 const tasks=['Extraction','Summary','Reasoning','Coding'];
 put('matrix','<div class="gridmatrix"><b>Task</b>'+['A','B','C','D'].map(k=>'<b>'+k+'</b>').join('')+tasks.map((t,j)=>'<span>'+t+'</span>'+tasks.map((_,k)=>'<span class="'+(i===2||k===j||i===1&&k===2&&j===3?'dot':'blank')+'">'+(i===2||k===j||i===1&&k===2&&j===3?'✓':'·')+'</span>').join('')).join('')+'</div>'+metrics([['Approved pairs',[4,5,16][i]],['Assignments',[1,2,256][i]],['Component checks',fmt([4,5,16][i]*num('cases'))]])+'<p class="muted">'+fmt(num('cases'))+' examples per pair, as set above. An assignment is one combination of model choices. The maximum of 256 assumes every path is reachable. It is not a test quota.</p>')
}
function coding(i){
 const q=i?.85:.78,b=[0,0,.0075,.0055][i];
 put('codeResult','<p>Minimum score '+q.toFixed(2)+(b?' · Budget $'+b.toFixed(5):' · No budget cap')+'</p>'+[['C',.83,.00216,.0024],['D',.91,.0072,.008],['E',.88,.0054,.006]].map(([m,score,a,u],j)=>line(m+' · '+score.toFixed(2)+' · $'+(b?u:a).toFixed(5),j===2&&i<2?'Standby':score<q?'Below score':b&&u>b?'Over budget':i===j?'Selected':'Eligible')).join('')+msg(['Choose C','Choose D','Choose reserve E','Request review'][i],['Both qualify. C costs less.','C falls below the minimum. D qualifies.','D exceeds the buffered budget. The approved reserve passes.','All approved options fail. No model is called.'][i],i===3))
}
const info=[
['Catalogue','Store token prices, task scores, capability limits and availability. A new catalogue entry does not automatically qualify for any task.','Model data → eligible candidates'],
['Assignment planner','Compare candidate policies on representative traffic. A reviewer approves the task list and the reserve after checking unseen examples.','Workload and costs → proposed assignments'],
['Agent planner','Decide what the user needs. Ask for a calculation when the figures need reconciling. Revise the instruction when a draft misses the question.','Question → task and complexity'],
['Router','Narrow the approved list to models that qualify. Rank the primaries by expected cost. If none pass, test the approved reserve.','Task and constraints → model or review'],
['Dispatcher','Invoke the selected provider once. If that call fails, the application decides whether a retry is safe and records its cost.','Selected model → provider response'],
['Validation','Check the answer against the question and the evidence. Send missing analysis back to the planner. Hold a case if evidence is incomplete.','Draft and source figures → release, replan or hold'],
['Evaluation planner','Identify pairs affected by the change. Replay decision boundaries and downstream workflows. Feed measured costs and quality into the next review.','Change set → test scope']
];
function architecture(i){put('nodeInfo',msg(info[i][0],info[i][1]+'<br><strong>'+info[i][2]+'</strong>'))}
let gridChoice=1;
function render(){
 $('decisionJson').textContent='Correct the inputs to see the decision.';
 valid=!invalid('#design')&&num('review')+num('extra')/10<=100;
 $('warning').textContent=valid?'':'Check the highlighted inputs. Use non-negative rates and a combined review rate of at most 100%. Results pause until the inputs are valid.';
 if(!valid){$('apply').disabled=true;$('retireDemo').disabled=true;['compare','retirement','assessmentResult','runView','heroView','sync'].forEach(k=>put(k,'<p>Check the assignment inputs to resume.</p>'));return}
 $('retireDemo').disabled=false;compute();showPolicy();
 runOK=!invalid('#runtime');
 if(runOK)run();else{['runView','heroView'].forEach(k=>put(k,'<p>Enter a score from 0 to 1 and valid request limits to continue.</p>'))}
 if(!invalid('#release')){evaluate();matrix(gridChoice)}else{put('evalView','Check the number of cases, time and hourly rate.');put('matrix','Enter a valid case count above.')}
}
function setTrial(p){
 const old=lastPolicy;$('trial').value=p;lastPolicy=p;
 if(old!==p){$('before').value=old;$('change').value='compare'}
 render()
}
picker('quick',i=>{$('request').value=['summary','variance','hidden'][i];render()});
picker('presets',setPreset);
picker('matrixPick',i=>{gridChoice=i;render()});
picker('nodes',architecture);picker('codePick',coding);
$('apply').onclick=()=>{if(choice)setTrial(choice)};
$('trial').onchange=()=>setTrial(policy());

$('resetRun').onclick=()=>{all('#runtime input').forEach(e=>e.value=e.defaultValue);models.forEach((m,i)=>$('on'+i).checked=true);$('request').value='summary';render()};
all('input,select').filter(e=>e.id!=='trial').forEach(e=>e.addEventListener(e.tagName==='SELECT'||e.type==='checkbox'?'change':'input',()=>{if(e.closest('#design'))select('presets',-1);render()},{signal:controller.signal}));
$('retireDemo').onclick=()=>{if(!valid)return;$('before').value='C';$('trial').value='B';lastPolicy='B';$('change').value='compare';render();location.hash='release'};
function reset(){
 all('input').forEach(e=>{e.value=e.defaultValue;e.checked=e.defaultChecked});all('select').forEach(e=>e.selectedIndex=0);$('trial').value='C';lastPolicy='C';$('before').value='B';gridChoice=1;
 select('matrixPick',1);select('nodes',0);architecture(0);select('codePick',0);coding(0);setPreset(0);
}
$('reset').onclick=reset;
const nav=all('.modules a');
function locate(){const n=nav.filter(a=>$(a.hash.substring(1)).getBoundingClientRect().top<145).length-1;nav.forEach((a,i)=>a.classList.toggle('active',n===i))}
window.addEventListener('scroll',locate,{passive:true});
reset();locate();root.classList.add('ready');

return ()=>{controller.abort();window.removeEventListener('scroll',locate);root.classList.remove('ready')};
}
