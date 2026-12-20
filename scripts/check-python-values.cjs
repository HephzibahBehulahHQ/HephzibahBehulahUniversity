async function verifyPythonValues(t){
  const check=(v,m)=>{if(!v)throw Error('AI101-M1 · '+m)};
  const fit=async()=>check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+t.url());
  const go=async(name,i)=>{
    await t.getByRole('link',{name:name+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/AI101/AI101-M1-L'+i);
    await t.locator(['','article .ai-day summary','article .ai-day summary','#py-values-lab','#py-values-test'][i]).first().waitFor();
    await fit();
  };
  const save=async(selector,file,terms)=>{
    const [download]=await Promise.all([t.waitForEvent('download'),t.click(selector)]);
    check(download.suggestedFilename()===(file==='source'?'AI101-M1.py':'AI101-M1-'+file+'.txt')&&!await download.failure(),'download '+file);
    const chunks=[];
    for await(const chunk of await download.createReadStream())chunks.push(chunk);
    const record=Buffer.concat(chunks).toString('utf8');
    check(terms.every(s=>record.includes(s)),'record '+file);
  };
  for(const width of [320,1440]){
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/AI101');
    await go('Start module 1',1);
    await t.locator('article .ai-day summary').first().press('Enter');
    check(await t.locator('article details[open]').first().isVisible(),'keyboard reveal');
    await go('Trace the pack count',2);
    const listing=await t.textContent('article pre code');
    check(listing.includes('print('),'example');
    await save('#py-values-source','source',[listing]);
    await go('Try the packing desk',3);
    const calc=()=>t.click('#py-values-lab button:first-of-type');
    const result=()=>t.innerText('#py-values-result');
    const set=(i,v)=>t.fill('#py-values-lab input[name=values'+i+']',String(v));
    await calc();check(!await result(),'missing prediction');
    const trials=[[[53,8,6],["6 complete packs · 5 loose","Correct.","6 × 8 + 5 = 53"]],[[55,8,7],["6 complete packs · 7 loose","Count only full packs."]],[[56,8,7],["7 complete packs · 0 loose","Correct."]],[[0,8,0],["0 complete packs · 0 loose"]],[[500,1,500],["500 complete packs · 0 loose"]]];
    for(const [values,expected] of trials){
      for(const [i,value] of values.entries())await set(i,value);
      check(!await result(),'stale result');
      await calc();
      const text=await result();
      check(expected.every(s=>text.includes(s)),'trial '+values+' '+text);
      await fit();
    }
    await save('#py-values-result button','practice',['docs.python.org',trials[trials.length-1][1][0]]);
    for(const [i,bad,good] of [[0,-1,53],[0,501,53],[0,0.5,53],[1,0,8],[1,51,8],[1,1.5,8],[2,-1,0],[2,501,0],[2,0.5,0]]){
      await set(i,bad);await calc();check(!await result(),'invalid '+i+' '+bad);await set(i,good);
    }
    await t.click('#py-values-lab [type=reset]');
    check(!await result()&&await t.inputValue('#py-values-lab [name=values0]')==='53','reset');
    await go('Take the values assessment',4);
    check((await t.innerText('article')).includes('Apply the rule to a new case'),'transfer prompt');
    const pick=(i,k)=>t.locator('#py-values-test input[name=valuesq'+i+']').nth(k).check();
    const grade=()=>t.click('#py-values-test button');
    const score=()=>t.innerText('#py-values-feedback');
    for(let i=0;i<5;i++)await pick(i,[2,2,0,2,1][i]);
    await t.fill('#py-values-test textarea','   ');await grade();check(!await score(),'blank note');
    await t.fill('#py-values-test textarea','Classroom trace using the supplied badge example.');await grade();
    check((await score()).includes('4/5')&&(await score()).includes("Review. Answer — 29 + 5"),'feedback');
    await pick(0,1);check(!await score(),'stale score');await grade();
    check((await score()).includes('5/5')&&(await score()).includes('remainder bound'),'retry and transfer feedback');await fit();
    await save('#py-values-feedback button','answers',['5/5','Classroom trace','docs.python.org','remainder bound']);
    await go('Revisit values and types',1);
  }
  return 'AI101-M1 · four lessons at 320 and 1440, keyboard, values trials, retries, source and records passed';
}
module.exports={verifyPythonValues};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyPythonValues(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
