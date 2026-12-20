async function verifyBudget(t){
  const check=(v,m)=>{if(!v)throw Error('TR102-M1 · '+m)};
  const fit=async()=>check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+t.url());
  const go=async(name,i)=>{
    await t.getByRole('link',{name:name+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/TR102/TR102-M1-L'+i);
    await t.locator(['','article .ai-day summary','article .ai-day summary','#budget-lab','#budget-test'][i]).first().waitFor();
    await fit();
  };
  const save=async(selector,file,terms)=>{
    const [download]=await Promise.all([t.waitForEvent('download'),t.click(selector)]);
    check(download.suggestedFilename()==='TR102-M1-'+file+'.txt'&&!await download.failure(),'download '+file);
    const chunks=[];
    for await(const chunk of await download.createReadStream())chunks.push(chunk);
    const record=Buffer.concat(chunks).toString('utf8');
    check(terms.every(s=>record.includes(s)),'record '+file);
  };
  for(const width of [320,1440]){
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/TR102');
    await go('Start module 1',1);
    await t.locator('article .ai-day summary').first().press('Enter');
    check(await t.locator('article details[open]').first().isVisible(),'keyboard reveal');
    await go('Trace the three years',2);
    check((await t.innerText('article')).includes('€298.60'),'worked case');
    await go('Try the club ledger',3);
    const calc=()=>t.click('#budget-lab button:first-of-type');
    const result=()=>t.innerText('#budget-result');
    const set=(i,v)=>t.fill('#budget-lab input[name=b'+i+']',String(v));
    await calc();check(!await result(),'missing prediction');
    await t.check('#budget-lab [value=no]');await calc();
    check((await result()).includes('Short by €1.40')&&(await result()).includes('Credits €48.60'),'original');await fit();
    const first=await result();check(['€315.15','Both schedules transfer €150.00','adds €16.55 in credits','Only the earlier schedule reaches'].every(x=>first.includes(x)),'timing');
    await set(2,499);check(!await result(),'stale ledger');await calc();
    check((await result()).includes('Extra €1.91')&&(await result()).includes('Review the opening amount and credit in each row.'),'change');
    await save('#budget-result button','practice',['Year 3','€301.91','Costs €499.00','prediction','early transfer €51.00','€318.79','adds €16.88 in credits']);
    await set(2,551);await calc();check((await result()).includes('Budget shortfall'),'deficit');
    await set(2,500);
    for(const value of ['','-1','1.5','11']){
      await set(3,value);await calc();check(!await result(),'invalid rate '+value);
    }
    await set(3,0);await calc();check((await result()).includes('Closing €250.00'),'zero rate');
    check((await result()).includes('The closing balances match.'),'timing at zero rate');
    await set(0,150);await calc();check((await result()).includes('Extra €0.00'),'exact target');
    await set(0,1);await set(1,500);await set(3,5);await calc();
    check((await result()).includes('Closing €1.16'),'half cent upward');
    check((await result()).includes('adds €0.00 in credits'),'zero transfer');
    await set(0,0);await set(1,510);await set(4,2);await calc();
    check((await result()).includes('Base €20.50 + credit €1.03 = €21.53'),'early credit rounding');
    await t.click('#budget-lab [type=reset]');
    check(!await result()&&await t.inputValue('#budget-lab [name=b0]')==='100','reset');
    await go('Take the budget assessment',4);
    const pick=(i,k)=>t.locator('#budget-test input[name=budget'+i+']').nth(k).check();
    const grade=()=>t.click('#budget-test button');
    const score=()=>t.innerText('#budget-feedback');
    for(let i=0;i<5;i++)await pick(i,[0,0,2,1,0][i]);
    await t.fill('#budget-test textarea','   ');await grade();check(!await score(),'blank note');
    await t.fill('#budget-test textarea','Club exercise, €230 then €261.50, fixed rate.');await grade();
    check((await score()).includes('4/5')&&(await score()).includes('Review. Answer — €20'),'feedback');
    await pick(0,1);check(!await score(),'stale score');await grade();
    check((await score()).includes('5/5'),'retry');await fit();
    await save('#budget-feedback button','answers',['5/5','Club exercise','€0.50','chess club']);
    await go('Revisit the radio club',1);
  }
  return 'TR102-M1 · four lessons at 320 and 1440, keyboard, ledger, limits, retries and both text records passed';
}
module.exports={verifyBudget};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyBudget(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
