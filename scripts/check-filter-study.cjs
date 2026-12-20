async function verifyFilter(t){
  const check=(v,m)=>{if(!v)throw Error('EE201-M3 · '+m)};
  const fit=async()=>check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+t.url());
  const go=async(name,i)=>{
    await t.getByRole('link',{name:name+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/EE201/EE201-M3-L'+i);
    await t.locator(['','article .ai-day summary','article .ai-day summary','#filter-lab','#filter-test'][i]).first().waitFor();
    await fit();
  };
  const save=async(selector,file,terms)=>{
    const [download]=await Promise.all([t.waitForEvent('download'),t.click(selector)]);
    check(download.suggestedFilename()==='EE201-M3-'+file+'.txt'&&!await download.failure(),'download '+file);
    const chunks=[];
    for await(const chunk of await download.createReadStream())chunks.push(chunk);
    const record=Buffer.concat(chunks).toString('utf8');
    check(terms.every(s=>record.includes(s)),'record '+file);
  };
  for(const width of [320,1440]){
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/EE201');
    await go('Start module 3',1);
    await t.locator('article .ai-day summary').first().press('Enter');
    check(await t.locator('article details[open]').first().isVisible(),'keyboard reveal');
    await go('Find the peak',2);
    check((await t.innerText('article')).includes('2.774 V RMS'),'worked case');
    await go('Try the filter lab',3);
    const calc=()=>t.click('#filter-lab button:first-of-type');
    const result=()=>t.innerText('#filter-result');
    const set=(i,v)=>t.fill('#filter-lab input[name=filter'+i+']',String(v));
    await calc();check(!await result(),'missing prediction');
    const trials=[[[100,100,10,200],2,["Output 2.7735 V RMS","Resonance 159.155 Hz","XL 200 Ω","XC 50 Ω","Correct."]],[[100,100,10,100],1,["Output 5 V RMS","Gain 1.","Correct."]],[[100,100,10,50],2,["Output 2.7735 V RMS","Review the test frequency","XC 200 Ω"]],[[200,100,10,200],2,["Output 4 V RMS","Bandwidth 318.31 Hz","Resonance 159.155 Hz"]],[[100,100,40,100],1,["Output 5 V RMS","Resonance 79.5775 Hz"]]];
    for(const [values,choice,expected] of trials){
      for(const [i,value] of values.entries())await set(i,value);
      await t.locator('#filter-lab input[name=predict]').nth(choice).check();
      check(!await result(),'stale result');
      await calc();
      const text=await result();
      check(expected.every(s=>text.includes(s)),'trial '+values+' '+text);
      check(await t.locator('#filter-result svg').count()===1,'diagram');
      await fit();
    }
    await save('#filter-result button','practice',['5 V RMS','OpenStax',trials[trials.length-1][2][0]]);
    for(const [i,bad,good] of [[0,49,100],[0,501,100],[0,50.5,100],[1,9,100],[1,201,100],[1,10.5,100],[2,4,10],[2,51,10],[2,5.5,10],[3,24,200],[3,401,200],[3,25.5,200]]){
      await set(i,bad);await calc();check(!await result(),'invalid '+i+' '+bad);await set(i,good);
    }
    await t.click('#filter-lab [type=reset]');
    check(!await result()&&await t.inputValue('#filter-lab [name=filter0]')==='100','reset');
    await go('Take the filter assessment',4);
    const pick=(i,k)=>t.locator('#filter-test input[name=filterq'+i+']').nth(k).check();
    const grade=()=>t.click('#filter-test button');
    const score=()=>t.innerText('#filter-feedback');
    for(let i=0;i<5;i++)await pick(i,[0,2,0,2,1][i]);
    await t.fill('#filter-test textarea','   ');await grade();check(!await score(),'blank note');
    await t.fill('#filter-test textarea','Review my calculation in the ideal series model.');await grade();
    check((await score()).includes('4/5')&&(await score()).includes('Review. Answer — XL = XC'),'feedback');
    await pick(0,1);check(!await score(),'stale score');await grade();
    check((await score()).includes('5/5'),'retry');await fit();
    await save('#filter-feedback button','answers',['5/5','Review my calculation','5 V RMS','OpenStax']);
    await go('Revisit the passband',1);
  }
  return 'EE201-M3 · four lessons at 320 and 1440, keyboard, filter trials, limits, retries and text records passed';
}
module.exports={verifyFilter};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyFilter(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
