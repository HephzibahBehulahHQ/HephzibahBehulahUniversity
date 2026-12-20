async function verifyEE103M3(t){
  const check=(v,m)=>{if(!v)throw Error('EE103-M3 · '+m)};
  const fit=async()=>check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+t.url());
  const go=async(name,i)=>{
    await t.getByRole('link',{name:name+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/EE103/EE103-M3-L'+i);
    await t.locator(['','article .ai-day summary','article .ai-day summary','#ee103-m3-lab','#ee103-m3-test'][i]).first().waitFor();
    await fit();
  };
  const save=async(selector,file,terms)=>{
    const [download]=await Promise.all([t.waitForEvent('download'),t.click(selector)]);
    check(download.suggestedFilename()==='EE103-M3-'+file+'.txt'&&!await download.failure(),'download '+file);
    const chunks=[];
    for await(const chunk of await download.createReadStream())chunks.push(chunk);
    const record=Buffer.concat(chunks).toString('utf8');
    check(terms.every(s=>record.includes(s)),'record '+file);
  };
  for(const width of [320,1440]){
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/EE103');
    await go('Start module 3',1);
    await t.locator('article .ai-day summary').first().press('Enter');
    check(await t.locator('article details[open]').first().isVisible(),'keyboard reveal');
    await go('Study the worked case',2);
    check((await t.innerText('article')).includes("Find the second rising edge"),'worked case');
    await go('Try the guided case',3);
    const submit=()=>t.click('#ee103-m3-lab button:first-of-type');
    const result=()=>t.innerText('#ee103-m3-result');
    const guess=value=>t.fill('#ee103-m3-guess',String(value));
    for(const bad of ['','-1','1.5','10000']){
      await guess(bad);await submit();check(!await result(),'invalid '+bad);
    }
    const expected=[[1,"5 s · Latch 1 · Ready 1 · Count 1"],[1,"2 s · Latch 0 · Ready 0 · Count 0"],[2,"6 s · Latch 1 · Ready 1 · Count 2"],[0,"0 s · Latch 0 · Ready 0"],[0,"1.9 s · Latch 1 · Ready 0"]];
    for(const [i,[value,detail]] of expected.entries()){
      await t.locator('#ee103-m3-lab input[type=radio]').nth(i).check();
      check(!await result(),'stale trial');
      if(i)check(!await t.inputValue('#ee103-m3-guess'),'old prediction');
      if(i===0){
        await guess(value+1);await submit();
        check((await result()).includes('Review your prediction'),'wrong guess');
      }
      await guess(value);check(!await result(),'stale prediction');await submit();
      const text=await result();
      check(text.includes('Prediction correct')&&text.includes('Result '+value)&&text.includes(detail),'case '+i+' '+text);
      await fit();
    }
    await save('#ee103-m3-result button','practice',['Fictional classroom',expected.at(-1)[1],'https://']);
    await t.click('#ee103-m3-lab [type=reset]');
    check(!await result()&&await t.isChecked('#ee103-m3-lab input[value="0"]'),'reset');
    await go('Take the module check',4);
    const pick=(i,k)=>t.locator('input[name=EE103M3Q'+i+']').nth(k).check();
    const grade=()=>t.click('#ee103-m3-test button');
    const score=()=>t.innerText('#ee103-m3-feedback');
    await grade();check(!await score(),'missing choices');
    for(let i=0;i<5;i++)await pick(i,[2,0,2,1,0][i]);
    await t.fill('#ee103-m3-test textarea','   ');await grade();check(!await score(),'blank note');
    await t.fill('#ee103-m3-test textarea','Fictional case with assumptions.');await grade();
    check((await score()).includes('4/5')&&(await score()).includes("Review. Answer — At 2 s"),'feedback');
    await pick(0,1);check(!await score(),'stale score');await grade();
    check((await score()).includes('5/5')&&(await score()).includes('Compare your reasoning.'),'retry');await fit();
    await save('#ee103-m3-feedback button','answers',['5/5','Fictional case with assumptions.','Compare your reasoning.','https://']);
    await go('Revisit the explanation',1);
  }
  return 'EE103-M3 · 320 and 1440, four routes, keyboard, all records, validation, retries and downloads passed';
}
module.exports={verifyEE103M3};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyEE103M3(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
