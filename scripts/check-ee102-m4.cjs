async function verifyEE102M4(t){
  const check=(v,m)=>{if(!v)throw Error('EE102-M4 · '+m)};
  const fit=async()=>check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+t.url());
  const go=async(name,i)=>{
    await t.getByRole('link',{name:name+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/EE102/EE102-M4-L'+i);
    await t.locator(['','article .ai-day summary','article .ai-day summary','#ee102-m4-lab','#ee102-m4-test'][i]).first().waitFor();
    await fit();
  };
  const save=async(selector,file,terms)=>{
    const [download]=await Promise.all([t.waitForEvent('download'),t.click(selector)]);
    check(download.suggestedFilename()==='EE102-M4-'+file+'.txt'&&!await download.failure(),'download '+file);
    const chunks=[];
    for await(const chunk of await download.createReadStream())chunks.push(chunk);
    const record=Buffer.concat(chunks).toString('utf8');
    check(terms.every(s=>record.includes(s)),'record '+file);
  };
  for(const width of [320,1440]){
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/EE102');
    await go('Start module 4',1);
    await t.locator('article .ai-day summary').first().press('Enter');
    check(await t.locator('article details[open]').first().isVisible(),'keyboard reveal');
    await go('Study the worked case',2);
    check((await t.innerText('article')).includes("Audit the gallery records"),'worked case');
    await go('Try the guided case',3);
    const submit=()=>t.click('#ee102-m4-lab button:first-of-type');
    const result=()=>t.innerText('#ee102-m4-result');
    const guess=value=>t.fill('#ee102-m4-guess',String(value));
    for(const bad of ['','-1','1.5','10000']){
      await guess(bad);await submit();check(!await result(),'invalid '+bad);
    }
    const expected=[[3,"R3 rows marked ISSUE · 0"],[1,"A1 · missing current row"],[3,"B1 · documented ISSUE"],[1,"B1 · reconcile duplicate"],[3,"B2 · documented ISSUE"]];
    for(const [i,[value,detail]] of expected.entries()){
      await t.locator('#ee102-m4-lab input[type=radio]').nth(i).check();
      check(!await result(),'stale trial');
      if(i)check(!await t.inputValue('#ee102-m4-guess'),'old prediction');
      if(i===0){
        await guess(value+1);await submit();
        check((await result()).includes('Review your prediction'),'wrong guess');
      }
      await guess(value);check(!await result(),'stale prediction');await submit();
      const text=await result();
      check(text.includes('Prediction correct')&&text.includes('Result '+value)&&text.includes(detail),'case '+i+' '+text);
      await fit();
    }
    await save('#ee102-m4-result button','practice',['Fictional classroom',expected.at(-1)[1],'https://']);
    await t.click('#ee102-m4-lab [type=reset]');
    check(!await result()&&await t.isChecked('#ee102-m4-lab input[value="0"]'),'reset');
    await go('Take the module check',4);
    const pick=(i,k)=>t.locator('input[name=EE102M4Q'+i+']').nth(k).check();
    const grade=()=>t.click('#ee102-m4-test button');
    const score=()=>t.innerText('#ee102-m4-feedback');
    await grade();check(!await score(),'missing choices');
    for(let i=0;i<5;i++)await pick(i,[0,0,1,0,2][i]);
    await t.fill('#ee102-m4-test textarea','   ');await grade();check(!await score(),'blank note');
    await t.fill('#ee102-m4-test textarea','Fictional case with assumptions.');await grade();
    check((await score()).includes('4/5')&&(await score()).includes("Review. Answer — Two"),'feedback');
    await pick(0,2);check(!await score(),'stale score');await grade();
    check((await score()).includes('5/5')&&(await score()).includes('Compare your reasoning.'),'retry');await fit();
    await save('#ee102-m4-feedback button','answers',['5/5','Fictional case with assumptions.','Compare your reasoning.','https://']);
    await go('Revisit the explanation',1);
  }
  return 'EE102-M4 · 320 and 1440, four routes, keyboard, all records, validation, retries and downloads passed';
}
module.exports={verifyEE102M4};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyEE102M4(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
