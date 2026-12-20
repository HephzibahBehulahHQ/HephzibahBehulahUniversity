'use strict';

// Pass an isolated Playwright page at the built campus root with downloads enabled.
module.exports=async function verifyEE203Comparisons(page){
  const assert=require('node:assert/strict');
  const predictions=[[1,2],[59.875,60],[1,3],[5,5]];
  for(const [index,values] of predictions.entries()){
    const id='EE203-M'+(index+1);
    const route=new URL(page.url());
    route.hash='#/lesson/EE203/'+id+'-L3';
    await page.goto(route.href,{waitUntil:'domcontentloaded'});
    const field=key=>page.locator('#'+id+'-'+key);
    const runs=[];
    for(const [j,value] of values.entries()){
      await field(j?'b':'a').click();
      await field('lab').locator('[name=prediction]').fill(String(value));
      await field('lab').getByRole('button',{name:'Check prediction'}).click();
      await field('result').getByRole('button',{name:'Keep this result'}).click();
      const record=await field('history').locator('details p').nth(j).textContent();
      assert.ok(record.startsWith('Prediction matches\n'),id+' kept result needs a heading line');
      assert.ok(record.includes('\nResult · '+value+' '),id+' result needs its own line');
      runs.push('Run '+(j+1)+'\n'+record);
    }
    const note='Compare the cases.\nState one limitation.';
    await field('revision').fill(note);
    const [download]=await Promise.all([page.waitForEvent('download'),field('pair').click()]);
    assert.equal(download.suggestedFilename(),id+'-comparison.txt');
    const chunks=[];
    for await(const chunk of await download.createReadStream())chunks.push(chunk);
    const text=Buffer.concat(chunks).toString('utf8').replace(/\r\n/g,'\n');
    const expected=['',...runs,'Revision rationale\n'+note,''].join('\n\n');
    assert.ok(text.includes(expected),id+' download must preserve run boundaries and multiline rationale');
    assert.ok(!text.includes('\\n'),id+' fixture should have no literal backslash-n');
  }
  return 'EE203 · four kept-run pairs and comparison downloads passed';
};
