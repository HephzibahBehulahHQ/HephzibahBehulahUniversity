async function verifySampling(t){
  const check=(v,m)=>{if(!v)throw Error('EE201-M4 · '+m)};
  const fit=async()=>check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+t.url());
  const go=async(name,i)=>{
    await t.getByRole('link',{name:name+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/EE201/EE201-M4-L'+i);
    await t.locator(['','article .ai-day summary','article .ai-day summary','#sampling-lab','#sampling-test'][i]).first().waitFor();
    await fit();
  };
  const save=async(selector,file,terms)=>{
    const [download]=await Promise.all([t.waitForEvent('download'),t.click(selector)]);
    check(download.suggestedFilename()==='EE201-M4-'+file+'.txt'&&!await download.failure(),'download '+file);
    const chunks=[];
    for await(const chunk of await download.createReadStream())chunks.push(chunk);
    const record=Buffer.concat(chunks).toString('utf8');
    check(terms.every(s=>record.includes(s)),'record '+file);
  };
  for(const width of [320,1440]){
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/EE201');
    await go('Start module 4',1);
    await t.locator('article .ai-day summary').first().press('Enter');
    check(await t.locator('article details[open]').first().isVisible(),'keyboard reveal');
    await go('Compare the two tones',2);
    check((await t.innerText('article')).includes('8 − 6 = 2 Hz'),'worked case');
    await go('Try the sampling lab',3);
    const calc=()=>t.click('#sampling-lab button:first-of-type');
    const result=()=>t.innerText('#sampling-result');
    const set=(i,v)=>t.fill('#sampling-lab input[name=sampling'+i+']',String(v));
    await calc();check(!await result(),'missing prediction');
    const trials=[[[6,8],2,["Apparent frequency 2 Hz","1, 0, -1, 0, 1, 0, -1, 0, 1","Correct."]],[[2,8],2,["Apparent frequency 2 Hz","Compare the input","1, 0, -1, 0, 1, 0, -1, 0, 1"]],[[6,12],1,["Apparent frequency 6 Hz","At equality","Correct."]],[[6,16],0,["Apparent frequency 6 Hz","Interval 62.5 ms","Correct."]],[[8,8],2,["Apparent frequency 0 Hz","look constant"]],[[14,8],2,["Apparent frequency 2 Hz","Nearest multiple 16 Hz"]]];
    for(const [values,choice,expected] of trials){
      for(const [i,value] of values.entries())await set(i,value);
      await t.locator('#sampling-lab input[name=predict]').nth(choice).check();
      check(!await result(),'stale result');
      await calc();
      const text=await result();
      check(expected.every(s=>text.includes(s)),'trial '+values+' '+text);
      check(await t.locator('#sampling-result svg').count()===1,'diagram');
      await fit();
    }
    await save('#sampling-result button','practice',['1 V peak','Analog Devices',trials[trials.length-1][2][0]]);
    for(const [i,bad,good] of [[0,0,6],[0,41,6],[0,1.5,6],[1,3,8],[1,41,8],[1,4.5,8]]){
      await set(i,bad);await calc();check(!await result(),'invalid '+i+' '+bad);await set(i,good);
    }
    await t.click('#sampling-lab [type=reset]');
    check(!await result()&&await t.inputValue('#sampling-lab [name=sampling0]')==='6','reset');
    await go('Take the sampling assessment',4);
    const pick=(i,k)=>t.locator('#sampling-test input[name=samplingq'+i+']').nth(k).check();
    const grade=()=>t.click('#sampling-test button');
    const score=()=>t.innerText('#sampling-feedback');
    for(let i=0;i<5;i++)await pick(i,[0,1,0,1,0][i]);
    await t.fill('#sampling-test textarea','   ');await grade();check(!await score(),'blank note');
    await t.fill('#sampling-test textarea','Review my calculation in the ideal sampling model.');await grade();
    check((await score()).includes('4/5')&&(await score()).includes('Review. Answer — About 83.33 ms'),'feedback');
    await pick(0,2);check(!await score(),'stale score');await grade();
    check((await score()).includes('5/5'),'retry');await fit();
    await save('#sampling-feedback button','answers',['5/5','Review my calculation','1 V peak','Analog Devices']);
    await go('Revisit the sampling clock',1);
  }
  return 'EE201-M4 · four lessons at 320 and 1440, keyboard, sampling trials, limits, retries and text records passed';
}
module.exports={verifySampling};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifySampling(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
