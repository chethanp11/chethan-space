import test from 'node:test';
import assert from 'node:assert/strict';
import { initial, keys, project, scenarios } from '../lib/toolkit-example.ts';
import { getItem } from '../lib/content.ts';

test('toolkit opens with the approved text and one connected example in three parts',()=>{
  const page=getItem('projects','model-routing-toolkit')!;
  assert.match(page.summary,/^Can we use a smaller model for the summary/);
  assert.equal(page.opening,'Two Python packages to help you find the most cost-efficient model combination for your AI application and determine whether it is worth implementing.');
  assert.match(page.body,/<ToolkitExample>[^]*<WorkflowLab \/>[^]*<ComparisonLab \/>[^]*<InvestmentExample \/>[^]*<\/ToolkitExample>/);
});
test('the illustrative forecast reconciles execution savings with the investment report',()=>{
  assert.deepEqual(project('Optimised plan',initial).finance,{
    gross:1200,reruns:90,routing:100,execution:1010,monthly:400,build:4800,net:4800,payback:12,before:8542,after:8142,
  });
  const forecast=(change:Partial<typeof initial>)=>project('Optimised plan',{...initial,...change});
  assert.equal(forecast(scenarios['Higher engineering cost']).finance?.net,-2400);
  assert.equal(forecast(scenarios['Higher engineering cost']).finance?.payback,30);
  assert.equal(forecast(scenarios['Volume doubles']).finance?.net,29040);
  assert.equal(forecast(scenarios['Model prices fall']).finance?.payback,null);
  assert.equal(forecast({months:12}).verdict,'Retain the current setup');
  assert.equal(forecast({rate:0}).finance?.payback,0);
});
test('missing evidence, disallowed changes and failed quality suppress financial outputs',()=>{
  assert.equal(project('Existing application',initial).finance,null);
  assert.equal(project('Quality regression',initial).finance,null);
  for(const key of keys) for(const v of [NaN,-1,Infinity]) {
    assert.equal(project('Optimised plan',{...initial,[key]:v}).finance,null);
  }
  assert.equal(project('Optimised plan',{...initial,months:1.1}).finance,null);
});
