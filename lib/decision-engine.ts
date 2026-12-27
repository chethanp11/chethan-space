// Illustrative measurements for the article. No requests are sent to a model.
export const defaults = {
  routine: 80, summary: 98, complex: 83, floor: 95, volume: 100000,
  build: 4800, support: 310, evaluation: 300, months: 24, prices: 100,
};
export type Inputs = typeof defaults;
export type Model = 'A' | 'B' | 'C';
export type Assignment = [Model,Model,Model,Model];
export type Field = keyof Inputs;
export const limits: Record<Field,[number,number]> = {
  routine:[0,100],summary:[0,100],complex:[0,100],floor:[0,100],volume:[1,10000000],
  build:[0,100000000],support:[0,1000000],evaluation:[0,1000000],months:[1,120],prices:[0,100],
};
export const models: Model[] = ['A','B','C'];
export const presets = {
  'Model prices fall': {prices:50},
  'Volume doubles': {volume:200000},
  'More evaluations': {evaluation:600},
  'Retire early': {months:9},
  'Higher build cost': {build:12000},
};

// The UAT baseline is always available. Exclusions apply to new plans only.
// Cost indices are per accepted outcome for summaries and breakdowns respectively.
type Example = {name:string; assignment:Assignment; costs:[number,number]; slow?:boolean};
export const examples: Example[] = [
  {name:'Existing application', assignment:['A','A','A','A'], costs:[100,100]},
  {name:'Smaller model throughout', assignment:['B','B','B','B'], costs:[45,45]},
  {name:'Fixed combination', assignment:['A','C','C','C'], costs:[78,78]},
  {name:'Selective routing A', assignment:['A','B','A','A'], costs:[52.5,100]},
  {name:'Selective routing B', assignment:['B','B','A','A'], costs:[45,90], slow:true},
];
export type Filters = (Model | '')[];
export function assess(input:Inputs, excluded:Model|null = null, filters:Filters=[]) {
  const valid = (k:Field) => Number.isInteger(input[k]) && input[k]>=limits[k][0] && input[k]<=limits[k][1];
  const qualityKnown = (['routine','floor','summary','complex'] as const).every(valid);
  const missing = (Object.keys(limits) as Field[]).filter(k=>!valid(k));
  const mix = input.routine/100;
  const average = qualityKnown ? (input.routine*input.summary+(100-input.routine)*input.complex)/100 : null;
  // A lower user threshold can never relax the UAT score.
  const minimum = Math.max(95,input.floor);
  const rows = examples.map((plan,i)=>{
    const [,routine,complex] = plan.assignment;
    const score = Math.min(routine==='B'?input.summary:95,complex==='B'?input.complex:95);
    const cost = qualityKnown ? Math.round((plan.costs[0]*mix+plan.costs[1]*(1-mix))*1000)/1000 : null;
    const unavailable = i!==0 && excluded!==null && plan.assignment.includes(excluded);
    const filtered = routine!==complex && filters.some((m,k)=>m && m!==plan.assignment[k]);
    const quality = qualityKnown && score>=minimum;
    const eligible = quality && !filtered && !unavailable && !plan.slow;
    return {...plan, cost, quality, filtered, unavailable, eligible, fixed:routine===complex};
  });
  const qualified = rows.filter(p=>p.eligible).sort((a,b)=>a.cost!-b.cost!);
  const fixed = qualified.find(p=>p.fixed);
  const route = qualified.find(p=>!p.fixed);
  const winner = route && fixed && route.cost!<fixed.cost! ? route : undefined;
  const base = {rows, fixed, route, winner, average, minimum, missing, qualityKnown};
  const hold = (reason:string)=>({...base,decision:'Gather additional evidence',reason,finance:null});
  const stay = (reason:string)=>({...base,decision:'Retain the simpler approach',reason,finance:null});
  if (!qualityKnown) return hold('Complete the request mix and quality scores before comparing plans.');
  if (!fixed) return hold('No fixed plan meets the required quality. Check the baseline before comparing costs.');
  if (!rows.some(row=>!row.fixed && !row.filtered)) return hold('This assignment has no recorded comparison. Test it before estimating a benefit.');
  if (!winner) return stay(route ? 'The best fixed option already costs the same or less.' : 'No selective plan passed the model, quality and response time checks.');
  if (missing.length) return hold('Complete the highlighted assumptions before estimating payback.');
  const scale = input.volume/100000;
  // At the example volume 1 index point = $75. Only incremental costs are deducted.
  const gross = (fixed.cost!-winner.cost!)*75*scale*input.prices/100;
  const retries = 90*scale, routing = 100*scale;
  const execution = gross-retries-routing;
  const monthly = Math.round((execution-input.support-input.evaluation)*100)/100;
  const net = Math.round(monthly*100)*input.months/100-input.build;
  const payback = monthly>0 ? Math.ceil(input.build*100/Math.round(monthly*100)) : null;
  const pilot = net>0 && monthly>0;
  return {...base,finance:{gross,retries,routing,execution,monthly,net,payback},
    decision:pilot?'Proceed with a controlled pilot':'Retain the simpler approach',
    reason:pilot?'Check the expected saving on real requests before any wider rollout.':
      monthly<=0?'Additional operating costs absorb the savings.':'The investment produces no net benefit within the application’s remaining life.'};
}
