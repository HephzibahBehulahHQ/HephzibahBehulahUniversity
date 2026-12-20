async function verifyTradingFourth(t){
  const check=(v,m)=>{if(!v)throw Error('TR102-M4 · '+m)};
  const fit=async()=>check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+t.url());
  const go=async(name,i)=>{
    await t.getByRole('link',{name:name+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/TR102/TR102-M4-L'+i);
    await t.locator(['','article .ai-day summary','article .ai-day summary','#consumer-lab','#consumer-test'][i]).first().waitFor();
    await fit();
  };
  const save=async(selector,file,terms)=>{
    const [download]=await Promise.all([t.waitForEvent('download'),t.click(selector)]);
    check(download.suggestedFilename()==='TR102-M4-'+file+'.txt'&&!await download.failure(),'download '+file);
    const chunks=[];
    for await(const chunk of await download.createReadStream())chunks.push(chunk);
    const record=Buffer.concat(chunks).toString('utf8');
    check(terms.every(s=>record.includes(s)),'record '+file);
  };
  for(const width of [320,1440]){
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/TR102');
    await go('Start module 4',1);
    await t.locator('article .ai-day summary').first().press('Enter');
    check(await t.locator('article details[open]').first().isVisible(),'keyboard reveal');
    for(const slug of ['online-shopping','refund-and-recovery-scams']){
      check(await t.locator('article a[href="https://consumer.ftc.gov/articles/'+slug+'"]').count()===1,'source '+slug);
    }
    await go('Trace the lamp order',2);
    check((await t.innerText('article')).includes('May 6'),'timeline');
    await go('Sort the poster evidence',3);
    check((await t.innerText('article')).includes('The receipt lists $36 for the poster and promises shipment by June 10.'),'poster receipt');
    const pick=(name,k)=>t.locator('input[name="'+name+'"]').nth(k).check();
    const first=()=>t.click('#consumer-lab button:first-of-type');
    const revise=()=>t.click('#consumer-reveal form button');
    const result=()=>t.innerText('#consumer-result');
    await first();check(!await t.innerText('#consumer-reveal'),'missing classifications');
    for(let i=0;i<5;i++)await pick('card'+i,[0,1,2,1,0][i]);
    await first();
    const state=await t.innerText('#consumer-reveal');
    check(state.includes('5/5')&&state.includes('June 9'),'new evidence');
    await fit();await revise();check(!await result(),'missing revision');
    await pick('revision',0);await revise();check((await result()).includes('Review the carrier'),'incorrect revision');
    await pick('revision',1);check(!await result(),'stale revision');
    await revise();check((await result()).includes('Revision correct'),'correct revision');
    await save('#consumer-result button','practice',['$36','June 9','Your revision','refund-and-recovery-scams']);
    await pick('card0',1);check(!await result()&&!await t.innerText('#consumer-reveal'),'stale first record');
    await first();check((await t.innerText('#consumer-reveal')).includes('4/5'),'practice retry');
    await t.click('#consumer-lab [type=reset]');
    check(!await t.innerText('#consumer-reveal')&&!await t.locator('#consumer-lab :checked').count(),'reset');
    await go('Take the backpack assessment',4);
    const grade=()=>t.click('#consumer-test button');
    const score=()=>t.innerText('#consumer-feedback');
    await grade();check(!await score(),'incomplete assessment');
    for(let i=0;i<5;i++)await pick('consumer'+i,[1,2,1,2,1][i]);
    await grade();
    check((await score()).includes('4/5')&&(await score()).includes('Review. Answer — The shipping date'),'feedback');
    await pick('consumer0',0);check(!await score(),'stale score');await grade();
    check((await score()).includes('5/5'),'retry');await fit();
    await save('#consumer-feedback button','answers',['5/5','$72','backpack','online-shopping','refund-and-recovery-scams']);
    const update=()=>t.locator('#consumer-update button').press('Enter');
    const review=()=>t.innerText('#consumer-review');
    await update();check(!await review(),'missing ledger choices');
    for(let i=0;i<3;i++)await pick('update'+i,[0,1,1][i]);
    await update();
    check((await review()).includes('0/3')&&(await review()).includes('Counting R7 twice'),'duplicate feedback');
    for(let i=0;i<3;i++)await pick('update'+i,[1,2,0][i]);
    check(!await review(),'old ledger result');
    await update();await fit();
    check((await review()).includes('3/3 · Ledger review · Attempt 2'),'ledger retry');
    await save('#consumer-review button','ledger',['Attempt 2','5/5','3/3','July 11','R7','$12 gap','$60','refund-and-recovery-scams']);
    await pick('consumer0',1);
    check(!await score()&&!await review()&&!await t.locator('#consumer-update').count(),'stale ledger after original change');
    await go('Revisit the missing parcel',1);
  }
  return 'TR102-M4 · four lessons at 320 and 1440, sources, revision, validation, retries and text evidence passed';
}
module.exports={verifyTradingFourth};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyTradingFourth(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
