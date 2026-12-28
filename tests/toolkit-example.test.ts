import test from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync } from 'node:fs';
import { getItem } from '../lib/content.ts';

const page=getItem('projects','model-routing-toolkit')!;
test('Toolkit is a current guide to local Studios without a public test endpoint',()=>{
  assert.equal(page.opening,'Two Python packages to help you find the most cost-efficient model combination for your AI application and determine whether it is worth implementing.');
  assert.equal(page.readingTime, '8 min read');
  assert.doesNotMatch(page.body,/chatgpt\.site|127\.0\.0\.1|ToolkitExample|\.git@|[Ss]imulator/);
  for(const id of ['github','search','quality','browser-experience','routing-optimizer','routing-decider','reassess'])
    assert.equal(page.body.split('id="'+id+'"').length,2);
  for(const file of ['launch','receive',...Array.from(page.body.matchAll(/<StudioShot name="(\w+)"/g),m=>m[1])]){
    const data=readFileSync('public/images/routing/studio/'+file+'.webp');
    assert.equal(data.subarray(8,12).toString(),'WEBP');
  }
  assert.equal(existsSync('public/images/routing/cards-v1.zip'),false);
});
