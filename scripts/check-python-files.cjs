async function verifyPythonFiles(t){
  const check=(v,m)=>{if(!v)throw Error('AI101-M4 · '+m)};
  const fit=async()=>check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+t.url());
  const go=async(name,i)=>{
    await t.getByRole('link',{name:name+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/AI101/AI101-M4-L'+i);
    await t.locator(['','article .ai-day summary','article .ai-day summary','#py-files-lab','#py-files-test'][i]).first().waitFor();
    await fit();
  };
  const save=async(selector,file,terms)=>{
    const [download]=await Promise.all([t.waitForEvent('download'),t.click(selector)]);
    check(download.suggestedFilename()===(file==='source'?'AI101-M4.py':'AI101-M4-'+file+'.txt')&&!await download.failure(),'download '+file);
    const chunks=[];
    for await(const chunk of await download.createReadStream())chunks.push(chunk);
    const record=Buffer.concat(chunks).toString('utf8');
    check(terms.every(s=>record.includes(s)),'record '+file);
  };
  for(const width of [320,1440]){
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/AI101');
    await go('Start module 4',1);
    await t.locator('article .ai-day summary').first().press('Enter');
    check(await t.locator('article details[open]').first().isVisible(),'keyboard reveal');
    await go('Trace the temporary file',2);
    const listing=await t.textContent('article pre code');
    check(listing.includes('print('),'example');
    await save('#py-files-source','source',[listing]);
    await go('Compare four files',3);
    const calc=()=>t.click('#py-files-lab button:first-of-type');
    const result=()=>t.innerText('#py-files-result');
    const set=(i,v)=>t.fill('#py-files-lab input[name=files'+i+']',String(v));
    await calc();check(!await result(),'missing prediction');
    const trials=[[[1,3,2],["Case 1 · 3 packs · 2 rejected","Rejected lines · 2, 3","Correct."]],[[2,4,0],["Case 2 · 5 packs · 0 rejected","Review both counts","Line 3 · 0 · accepted"]],[[3,0,2],["Case 3 · 0 packs · 2 rejected","Rejected lines · 1, 3","Correct."]],[[4,0,0],["Case 4 · 0 packs · 0 rejected","Empty file","Correct."]]];
    for(const [values,expected] of trials){
      for(const [i,value] of values.entries())await set(i,value);
      check(!await result(),'stale result');
      await calc();
      const text=await result();
      check(expected.every(s=>text.includes(s)),'trial '+values+' '+text);
      await fit();
    }
    await save('#py-files-result button','practice',['docs.python.org',trials[trials.length-1][1][0]]);
    for(const [i,bad,good] of [[0,0,1],[0,5,1],[0,1.5,1],[1,-1,0],[1,11,0],[1,0.5,0],[2,-1,0],[2,5,0],[2,0.5,0]]){
      await set(i,bad);await calc();check(!await result(),'invalid '+i+' '+bad);await set(i,good);
    }
    await t.click('#py-files-lab [type=reset]');
    check(!await result()&&await t.inputValue('#py-files-lab [name=files0]')==='1','reset');
    await go('Take the files assessment',4);
    check((await t.innerText('article')).includes('Apply the rule to a new case'),'transfer prompt');
    const pick=(i,k)=>t.locator('#py-files-test input[name=filesq'+i+']').nth(k).check();
    const grade=()=>t.click('#py-files-test button');
    const score=()=>t.innerText('#py-files-feedback');
    for(let i=0;i<5;i++)await pick(i,[1,1,2,1,2][i]);
    await t.fill('#py-files-test textarea','   ');await grade();check(!await score(),'blank note');
    await t.fill('#py-files-test textarea','Classroom trace using the supplied badge example.');await grade();
    check((await score()).includes('4/5')&&(await score()).includes("Review. Answer — The blank line"),'feedback');
    await pick(0,0);check(!await score(),'stale score');await grade();
    check((await score()).includes('5/5')&&(await score()).includes('second must flag line 1'),'retry and transfer feedback');await fit();
    await save('#py-files-feedback button','answers',['5/5','Classroom trace','docs.python.org','second must flag line 1']);
    await go('Revisit row checks',1);
  }
  return 'AI101-M4 · four lessons at 320 and 1440, keyboard, files trials, retries, source and records passed';
}
module.exports={verifyPythonFiles};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyPythonFiles(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
