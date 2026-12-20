async function verifyPythonFunctions(t){
  const check=(v,m)=>{if(!v)throw Error('AI101-M3 · '+m)};
  const fit=async()=>check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+t.url());
  const go=async(name,i)=>{
    await t.getByRole('link',{name:name+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/AI101/AI101-M3-L'+i);
    await t.locator(['','article .ai-day summary','article .ai-day summary','#py-functions-lab','#py-functions-test'][i]).first().waitFor();
    await fit();
  };
  const save=async(selector,file,terms)=>{
    const [download]=await Promise.all([t.waitForEvent('download'),t.click(selector)]);
    check(download.suggestedFilename()===(file==='source'?'AI101-M3.py':'AI101-M3-'+file+'.txt')&&!await download.failure(),'download '+file);
    const chunks=[];
    for await(const chunk of await download.createReadStream())chunks.push(chunk);
    const record=Buffer.concat(chunks).toString('utf8');
    check(terms.every(s=>record.includes(s)),'record '+file);
  };
  for(const width of [320,1440]){
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/AI101');
    await go('Start module 3',1);
    await t.locator('article .ai-day summary').first().press('Enter');
    check(await t.locator('article details[open]').first().isVisible(),'keyboard reveal');
    await go('Inspect the faulty function',2);
    const listing=await t.textContent('article pre code');
    check(listing.includes('print('),'example');
    await save('#py-functions-source','source',[listing]);
    await go('Try a boundary test',3);
    const calc=()=>t.click('#py-functions-lab button:first-of-type');
    const result=()=>t.innerText('#py-functions-result');
    const set=(i,v)=>t.fill('#py-functions-lab input[name=functions'+i+']',String(v));
    await calc();check(!await result(),'missing prediction');
    const trials=[[[7,8,0],["Functions agree","packs returned 0 · Pass"]],[[8,8,1],["Functions differ","suspect returned 0 · Fail","packs returned 1 · Pass"]],[[9,8,0],["Functions agree","Recheck your expected count"]],[[5,5,1],["Functions differ","suspect returned 0 · Fail"]],[[0,5,0],["Functions agree","suspect returned 0 · Pass"]]];
    for(const [values,expected] of trials){
      for(const [i,value] of values.entries())await set(i,value);
      check(!await result(),'stale result');
      await calc();
      const text=await result();
      check(expected.every(s=>text.includes(s)),'trial '+values+' '+text);
      await fit();
    }
    await save('#py-functions-result button','practice',['docs.python.org',trials[trials.length-1][1][0]]);
    for(const [i,bad,good] of [[0,-1,8],[0,501,8],[0,0.5,8],[1,0,8],[1,51,8],[1,1.5,8],[2,-1,0],[2,501,0],[2,0.5,0]]){
      await set(i,bad);await calc();check(!await result(),'invalid '+i+' '+bad);await set(i,good);
    }
    await t.click('#py-functions-lab [type=reset]');
    check(!await result()&&await t.inputValue('#py-functions-lab [name=functions0]')==='8','reset');
    await go('Take the functions assessment',4);
    check((await t.innerText('article')).includes('Apply the rule to a new case'),'transfer prompt');
    const pick=(i,k)=>t.locator('#py-functions-test input[name=functionsq'+i+']').nth(k).check();
    const grade=()=>t.click('#py-functions-test button');
    const score=()=>t.innerText('#py-functions-feedback');
    for(let i=0;i<5;i++)await pick(i,[0,0,1,0,1][i]);
    await t.fill('#py-functions-test textarea','   ');await grade();check(!await score(),'blank note');
    await t.fill('#py-functions-test textarea','Classroom trace using the supplied badge example.');await grade();
    check((await score()).includes('4/5')&&(await score()).includes("Review. Answer — Five badges, expect one"),'feedback');
    await pick(0,2);check(!await score(),'stale score');await grade();
    check((await score()).includes('5/5')&&(await score()).includes('Count ten should return two'),'retry and transfer feedback');await fit();
    await save('#py-functions-feedback button','answers',['5/5','Classroom trace','docs.python.org','Count ten should return two']);
    await go('Revisit the contract',1);
  }
  return 'AI101-M3 · four lessons at 320 and 1440, keyboard, functions trials, retries, source and records passed';
}
module.exports={verifyPythonFunctions};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyPythonFunctions(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
