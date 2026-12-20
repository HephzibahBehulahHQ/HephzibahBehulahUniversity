async function verifyPhase(t){
  const check=(v,m)=>{if(!v)throw Error('EE201-M2 · '+m)};
  const fit=async()=>check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+t.url());
  const go=async(name,i)=>{
    await t.getByRole('link',{name:name+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/EE201/EE201-M2-L'+i);
    await t.locator(['','article .ai-day summary','article .ai-day summary','#phase-lab','#phase-test'][i]).first().waitFor();
    await fit();
  };
  const save=async(selector,file,terms)=>{
    const [download]=await Promise.all([t.waitForEvent('download'),t.click(selector)]);
    check(download.suggestedFilename()==='EE201-M2-'+file+'.txt'&&!await download.failure(),'download '+file);
    const chunks=[];
    for await(const chunk of await download.createReadStream())chunks.push(chunk);
    const record=Buffer.concat(chunks).toString('utf8');
    check(terms.every(s=>record.includes(s)),'record '+file);
  };
  for(const width of [320,1440]){
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/EE201');
    await go('Start module 2',1);
    await t.locator('article .ai-day summary').first().press('Enter');
    check(await t.locator('article details[open]').first().isVisible(),'keyboard reveal');
    await go('Build the impedance triangle',2);
    await t.locator('article .ai-day summary').first().press('Enter');
    check((await t.innerText('article')).includes('0.030 W'),'worked case');
    await go('Try the phase lab',3);
    const calc=()=>t.click('#phase-lab button:first-of-type');
    const result=()=>t.innerText('#phase-result');
    const set=(i,v)=>t.fill('#phase-lab input[name=phase'+i+']',String(v));
    await calc();check(!await result(),'missing prediction');
    const trials=[[[300,500,100],2,["Current lags","53.1301°","10 mA","30 mW","Correct."]],[[300,100,500],2,["Current leads","-53.1301°","10 mA","30 mW","Review the sign"]],[[300,500,500],1,["In phase","16.6667 mA","83.3333 mW","Correct."]],[[400,100,400],0,["Current leads","-36.8699°","40 mW"]]];
    for(const [values,choice,expected] of trials){
      for(const [i,value] of values.entries())await set(i,value);
      await t.locator('#phase-lab input[name=predict]').nth(choice).check();
      check(!await result(),'stale result');
      await calc();
      const text=await result();
      check(expected.every(s=>text.includes(s)),'trial '+values+' '+text);
      check(await t.locator('#phase-result svg').count()===1,'diagram');
      await fit();
    }
    await save('#phase-result button','practice',['5 V RMS','OpenStax',trials[trials.length-1][2][0]]);
    for(const [i,bad,good] of [[0,0,300],[0,1001,300],[0,1.5,300],[1,0,500],[1,1001,500],[1,1.5,500],[2,0,100],[2,1001,100],[2,1.5,100]]){
      await set(i,bad);await calc();check(!await result(),'invalid '+i+' '+bad);await set(i,good);
    }
    await t.click('#phase-lab [type=reset]');
    check(!await result()&&await t.inputValue('#phase-lab [name=phase0]')==='300','reset');
    await go('Take the phase assessment',4);
    const pick=(i,k)=>t.locator('#phase-test input[name=phaseq'+i+']').nth(k).check();
    const grade=()=>t.click('#phase-test button');
    const score=()=>t.innerText('#phase-feedback');
    for(let i=0;i<5;i++)await pick(i,[1,2,1,1,2][i]);
    await t.fill('#phase-test textarea','   ');await grade();check(!await score(),'blank note');
    await t.fill('#phase-test textarea','Review my calculation in the ideal series model.');await grade();
    check((await score()).includes('4/5')&&(await score()).includes('Review. Answer — −300 Ω'),'feedback');
    await pick(0,0);check(!await score(),'stale score');await grade();
    check((await score()).includes('5/5'),'retry');await fit();
    await save('#phase-feedback button','answers',['5/5','Review my calculation','5 V RMS','OpenStax']);
    await go('Revisit the timing question',1);
  }
  return 'EE201-M2 · four lessons at 320 and 1440, keyboard, phase trials, limits, retries and text records passed';
}
module.exports={verifyPhase};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyPhase(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
