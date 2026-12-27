// Website-only, illustrative cards-v1 assumptions. No provider or application access.
export const initial = {hours:80, rate:60, support:310, evaluation:300, volume:100000, months:24, price:100};
export type Inputs = typeof initial;
export type Plan = 'Existing application' | 'Optimised plan' | 'Quality regression';
export const options = ['Existing application','Optimised plan','Quality regression'] as const;
export const fields: Record<keyof Inputs,[string,number,number]> = {
  hours:['Engineering hours',0,100000], rate:['Hourly rate ($)',0,100000],
  support:['Monthly support ($)',0,10000000], evaluation:['Monthly evaluation ($)',0,10000000],
  volume:['Requests per month',1,10000000], months:['Application life (months)',1,120],
  price:['Draft model price level (%)',0,200],
};
export const keys = Object.keys(fields) as (keyof Inputs)[];
export const scenarios = {
  'Higher engineering cost':{rate:150},'Model prices fall':{price:50},
  'Volume doubles':{volume:200000},'Missing cost':{rate:NaN},
};
export function project(plan:Plan, x:Inputs) {
  const missing=keys.filter(k=>!Number.isFinite(x[k]) || x[k]<fields[k][1] || x[k]>fields[k][2] ||
    ((k==='months'||k==='volume') && !Number.isInteger(x[k])) || Math.abs(Math.round(x[k]*100)-x[k]*100)>0.000001);
  const blocked = (verdict:string,reason:string)=>({verdict,reason,finance:null,missing});
  if(plan==='Existing application')return blocked('Keep the existing assignment','Medium handles both requests. Choose the optimised plan to assess a change.');
  if(plan==='Quality regression')return blocked('Hold for quality','Summary quality fell below the matched baseline. Reassess the model before comparing investments.');
  if(missing.length)return blocked('Gather more evidence','Check the highlighted inputs. Missing costs remain unknown.');
  // The workload stays at 80% summaries. Scale draft prices, holding other unit rates constant.
  const cents=(n:number)=>Math.round(n*100);
  const gross=cents(x.volume*0.8*(0.020-0.005)*x.price/100);
  const reruns=cents(x.volume*0.0009), routing=cents(x.volume*0.001);
  const execution=gross-reruns-routing;
  const monthly=execution-cents(x.support)-cents(x.evaluation);
  const build=cents(x.hours*x.rate);
  const net=monthly*x.months-build;
  const payback=monthly>0?Math.ceil(build/monthly):null;
  const before=cents(x.volume*(0.06042+0.02*x.price/100))+50000;
  const pilot=net>0;
  return {missing, verdict:pilot?'Proceed with a controlled pilot':'Retain the current setup',
    reason:pilot?'Verify quality and savings on representative requests before a wider rollout.':
      monthly<=0?'Recurring costs absorb the saving.':'The plan does not generate a positive net benefit within the application’s life.',
    finance:{gross:gross/100,reruns:reruns/100,routing:routing/100,execution:execution/100,
      monthly:monthly/100,build:build/100,net:net/100,payback,before:before/100,after:(before-monthly)/100}};
}
