async function verifyPythonLoops(t){
  const check=(v,m)=>{if(!v)throw Error('AI101-M2 · '+m)};
  const fit=async()=>check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+t.url());
  const go=async(name,i)=>{
    await t.getByRole('link',{name:name+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/AI101/AI101-M2-L'+i);
    await t.locator(['','article .ai-day summary','article .ai-day summary','#py-loops-lab','#py-loops-test'][i]).first().waitFor();
    await fit();
  };
  const save=async(selector,file,terms)=>{
    const [download]=await Promise.all([t.waitForEvent('download'),t.click(selector)]);
    check(download.suggestedFilename()===(file==='source'?'AI101-M2.py':'AI101-M2-'+file+'.txt')&&!await download.failure(),'download '+file);
    const chunks=[];
    for await(const chunk of await download.createReadStream())chunks.push(chunk);
    const record=Buffer.concat(chunks).toString('utf8');
    check(terms.every(s=>record.includes(s)),'record '+file);
  };
  for(const width of [320,1440]){
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/AI101');
    await go('Start module 2',1);
    await t.locator('article .ai-day summary').first().press('Enter');
    check(await t.locator('article details[open]').first().isVisible(),'keyboard reveal');
    await go('Follow the running total',2);
    const listing=await t.textContent('article pre code');
    check(listing.includes('print('),'example');
    await save('#py-loops-source','source',[listing]);
    await go('Try three trays',3);
    const calc=()=>t.click('#py-loops-lab button:first-of-type');
    const result=()=>t.innerText('#py-loops-result');
    const set=(i,v)=>t.fill('#py-loops-lab input[name=loops'+i+']',String(v));
    await calc();check(!await result(),'missing prediction');
    const trials=[[[7,8,17,3],["Final total 3 packs","wait · add 0","Correct.","Pooling would give 4"]],[[8,8,16,3],["Final total 4 packs","Trace each tray separately."]],[[7,7,7,0],["Final total 0 packs","Correct."]],[[40,40,40,15],["Final total 15 packs","Correct."]]];
    for(const [values,expected] of trials){
      for(const [i,value] of values.entries())await set(i,value);
      check(!await result(),'stale result');
      await calc();
      const text=await result();
      check(expected.every(s=>text.includes(s)),'trial '+values+' '+text);
      await fit();
    }
    await save('#py-loops-result button','practice',['docs.python.org',trials[trials.length-1][1][0]]);
    for(const [i,bad,good] of [[0,-1,7],[0,41,7],[0,0.5,7],[1,-1,8],[1,41,8],[1,0.5,8],[2,-1,17],[2,41,17],[2,0.5,17],[3,-1,0],[3,16,0],[3,0.5,0]]){
      await set(i,bad);await calc();check(!await result(),'invalid '+i+' '+bad);await set(i,good);
    }
    await t.click('#py-loops-lab [type=reset]');
    check(!await result()&&await t.inputValue('#py-loops-lab [name=loops0]')==='7','reset');
    await go('Take the loop assessment',4);
    check((await t.innerText('article')).includes('Apply the rule to a new case'),'transfer prompt');
    const pick=(i,k)=>t.locator('#py-loops-test input[name=loopsq'+i+']').nth(k).check();
    const grade=()=>t.click('#py-loops-test button');
    const score=()=>t.innerText('#py-loops-feedback');
    for(let i=0;i<5;i++)await pick(i,[1,1,2,0,2][i]);
    await t.fill('#py-loops-test textarea','   ');await grade();check(!await score(),'blank note');
    await t.fill('#py-loops-test textarea','Classroom trace using the supplied badge example.');await grade();
    check((await score()).includes('4/5')&&(await score()).includes("Review. Answer — count >= 8"),'feedback');
    await pick(0,0);check(!await score(),'stale score');await grade();
    check((await score()).includes('5/5')&&(await score()).includes('pooling yields two'),'retry and transfer feedback');await fit();
    await save('#py-loops-feedback button','answers',['5/5','Classroom trace','docs.python.org','pooling yields two']);
    await go('Revisit the threshold',1);
  }
  return 'AI101-M2 · four lessons at 320 and 1440, keyboard, loops trials, retries, source and records passed';
}
module.exports={verifyPythonLoops};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyPythonLoops(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
