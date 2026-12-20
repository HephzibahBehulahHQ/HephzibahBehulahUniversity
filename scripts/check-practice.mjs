import assert from 'node:assert/strict';
import {clean} from '../supabase/functions/hephzibah-university-practice/practice.mjs';
for (const [i,values] of [[1,[6,2]],[2,[5,1000,2000]],[3,[6,1,2,1]],[4,[3.32]]]) {
  const module = 'EE101-M'+i;
  const row = {values,prediction:1,result:999};
  const data = i===2 ? {format:'hbu.ee101.m2.practice/1',module,readings:[row],notes:['','','']} :
    {format:'hbu.ee101.experiment/1',module:i,trials:[row],note:'ok'};
  const valid = clean(module,data);
  assert.deepEqual(clean(module,valid),valid);
  assert.ok(!JSON.stringify(valid).includes('result'));
  assert.throws(()=>clean(module,{...data,module:'other'}));
  assert.throws(()=>clean(module,{...data,note:'x'.repeat(1601),notes:[]}));
  assert.throws(()=>clean(module,{...data,trials:Array(13).fill(row),readings:Array(13).fill(row)}));
  row.values[i===3?3:0] = i===3 ? 0.1 : i===4 ? 1.234 : -1;
  assert.throws(()=>clean(module,data));
}
