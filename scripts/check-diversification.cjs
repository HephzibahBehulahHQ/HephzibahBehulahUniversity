async function verifyDiversity(t){
  const check=(v,m)=>{if(!v)throw Error('TR102-M2 · '+m)};
  const fit=async()=>check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+t.url());
  const go=async(name,i)=>{
    await t.getByRole('link',{name:name+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/TR102/TR102-M2-L'+i);
    await t.locator(['','article .ai-day summary','article .ai-day summary','#div-lab','#div-test'][i]).first().waitFor();
    await fit();
  };
  const save=async(selector,file,terms)=>{
    const [download]=await Promise.all([t.waitForEvent('download'),t.click(selector)]);
    check(download.suggestedFilename()==='TR102-M2-'+file+'.txt'&&!await download.failure(),'download '+file);
    const chunks=[];
    for await(const chunk of await download.createReadStream())chunks.push(chunk);
    const record=Buffer.concat(chunks).toString('utf8');
    check(terms.every(s=>record.includes(s)),'record '+file);
  };
  for(const width of [320,1440]){
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/TR102');
    await go('Start module 2',1);
    await t.locator('article .ai-day summary').first().press('Enter');
    check(await t.locator('article details[open]').first().isVisible(),'keyboard reveal');
    await go('Count the outcomes',2);
    check((await t.innerText('article')).includes('43.75%'),'worked case');
    check(await t.locator('article a[href*="openstax.org"]').count()===3,'method links');
    await t.locator('article .ai-day summary').nth(1).press('Enter');
    check((await t.innerText('article details[open]')).includes('at least 50%'),'feasibility explanation');
    await go('Compare van delays',3);
    const calc=()=>t.click('#div-lab button:first-of-type');
    const result=()=>t.innerText('#div-results');
    const set=(i,v)=>t.fill('#div-lab input[name=div'+i+']',String(v));
    await calc();check(!await result(),'missing prediction');
    await set(2,6.25);await calc();
    const original=await result();
    check(['Correct.','Both late 25.00%','Both late 6.25%','Any late 43.75%','18.75 percentage points','€20.00'].every(s=>original.includes(s)),'market');
    await fit();
    await save('#div-results button','practice',['25%','625 out of 10,000','43.75%','€20.00']);
    const joint=async value=>t.fill('#div-overlap',String(value));
    await joint(12.5);await calc();
    const changed=await result();
    check(['Neither late 62.50%','Flowers only 12.50%','Both late 12.50%','Any late 37.50%','Expected daily loss €20.00'].every(s=>changed.includes(s)),'partial dependence');
    await save('#div-results button','practice',['Joint model','37.50%','OpenStax']);
    await fit();
    await joint(0);await calc();
    check((await result()).includes('largest possible loss is €40'),'disjoint support');
    await joint(25.01);await calc();
    check(!await result()&&await t.locator('#div-overlap').evaluate(e=>e.validity.customError),'upper bound');
    await set(0,75);await set(2,56.25);await joint(49.99);await calc();
    check(!await result()&&await t.locator('#div-overlap').evaluate(e=>e.validationMessage.includes('50.00%')),'lower bound');
    await joint(50);await calc();
    check((await result()).includes('Any late 100.00%'),'inclusive lower bound');
    await joint(75);await calc();
    check((await result()).includes('Exactly one late 0.00%. The overlap exceeds'),'inclusive upper bound');
    await joint(56.25);await calc();
    check((await result()).includes('overlap equals the independent value'),'independence');
    await joint('');await set(2,6.25);
    await set(0,50);check(!await result(),'stale results');await calc();
    check((await result()).includes('Any late 75.00%')&&(await result()).includes('Review the overlap'),'changed chance');
    await set(1,80);await set(2,25);await calc();
    check((await result()).includes('€80.00')&&(await result()).includes('Both late 25.00%'),'double loss');
    for(const [j,bad,good] of [[0,0,50],[0,100,50],[0,1.5,50],[1,0,40],[1,1001,40],[2,6.255,25],[2,101,25]]){
      await set(j,bad);await calc();check(!await result(),'invalid '+j+' '+bad);await set(j,good);
    }
    for(const [chance,guess,any] of [[1,0.01,'1.99%'],[99,98.01,'99.99%']]){
      await set(0,chance);await set(2,guess);await calc();
      check((await result()).includes('Any late '+any)&&(await result()).includes('Correct.'),'endpoint '+chance);
    }
    await t.click('#div-lab [type=reset]');
    check(!await result()&&await t.inputValue('#div-lab [name=div0]')==='25','reset');
    await go('Take the kiosk assessment',4);
    const pick=(i,k)=>t.locator('#div-test input[name=kiosk'+i+']').nth(k).check();
    const grade=()=>t.click('#div-test button');
    const score=()=>t.innerText('#div-feedback');
    for(let i=0;i<5;i++)await pick(i,[0,1,0,0,2][i]);
    await t.fill('#div-test textarea','   ');await grade();check(!await score(),'blank note');
    await t.fill('#div-test textarea','Kiosk exercise, 4% both and 36% any. Check the bridge.');await grade();
    check((await score()).includes('4/5')&&(await score()).includes('Review. Answer — 20%'),'feedback');
    await pick(0,2);check(!await score(),'stale score');await grade();
    check((await score()).includes('5/5'),'retry');await fit();
    await save('#div-feedback button','answers',['5/5','Kiosk exercise','€12','school kiosks','Attempt 2','Worked transfer','30%','OpenStax']);
    await go('Revisit the market stalls',1);
  }
  return 'TR102-M2 · four lessons at 320 and 1440, keyboard, probabilities, limits, retries and both text records passed';
}
module.exports={verifyDiversity};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyDiversity(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
