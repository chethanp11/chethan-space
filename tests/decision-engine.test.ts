import test from 'node:test';
import assert from 'node:assert/strict';
import { assess, defaults, presets } from '../lib/decision-engine.ts';

test('a matched average does not hide the failing complex category',()=>{
  const r=assess(defaults);
  assert.equal(r.average,95);
  assert.deepEqual(r.rows.map(p=>p.cost),[100,45,78,62,54]);
  assert.deepEqual(r.rows.map(p=>p.eligible),[true,false,true,true,false]);
  assert.equal(assess({...defaults,routine:90,floor:80}).rows[1].eligible,false);
  assert.equal(assess({...defaults,summary:94,floor:80}).winner,undefined);
});
test('only incremental savings over the best fixed plan fund the investment',()=>{
  const r=assess(defaults);
  assert.deepEqual(r.finance,{gross:1200,retries:90,routing:100,execution:1010,monthly:400,net:4800,payback:12});
  assert.equal(r.winner?.name,'Selective routing A');
  assert.equal(assess({...defaults,months:12}).decision,'Retain the simpler approach');
  assert.equal(assess({...defaults,months:9}).finance?.net,-1200);
  assert.equal(assess({...defaults,build:0}).finance?.payback,0);
  assert.equal(assess({...defaults,prices:0}).finance?.payback,null);
});
test('filters, changes to quality and missing evidence propagate to the decision',()=>{
  assert.equal(assess({...defaults,complex:95}).fixed?.cost,45);
  for(const r of [assess({...defaults,complex:95}),assess({...defaults,routine:0}),assess(defaults,'B'),assess(defaults,null,['B'])]){
    assert.equal(r.finance,null);
    assert.equal(r.decision,'Retain the simpler approach');
  }
  for(const r of [assess({...defaults,build:NaN}),assess({...defaults,volume:-1}),assess({...defaults,floor:100}),assess(defaults,null,['A','C'])]){
    assert.equal(r.finance,null);
    assert.equal(r.decision,'Gather additional evidence');
  }
  assert.deepEqual(Object.values(presets).map(p=>assess({...defaults,...p}).finance?.net),[-9600,29040,-2400,-1200,-2400]);
});
