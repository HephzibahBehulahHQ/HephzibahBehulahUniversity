async function verifyPolicyOptions(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO103-M3 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO103/PO103-M3-L'+i);
    check(t.url().endsWith('#/lesson/PO103/PO103-M3-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="option-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO103-M3-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO103');
    await go('Start module 3',1);
    check((await t.innerText('article.lesson')).includes('The Green Book'),'source');
    check(await t.locator('article a[href*="www.gov.uk"]').first().getAttribute('href')==='https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026','Treasury source');
    await t.locator('#option-scope summary').press('Enter');
    check(await t.locator('#option-scope p').isVisible(),'source reveal');
    await go('Compare the shortlist',2);
    await t.locator('#option-total summary').press('Enter');
    check(await t.locator('#option-total p').isVisible(),'keyboard reveal');
    await go('Stress-test the forecast',3);
    await t.click('#option-lab button');
    check(!await t.innerText('#option-results'),'empty lab');
    await pick('forecast',0);
    await pick('result',2);
    await t.click('#option-lab button');
    check((await t.innerText('#option-results')).includes('Review the access'),'ineligible option');
    await pick('result',0);
    check(!await t.innerText('#option-results'),'stale results');
    for (const [i,why] of ['A costs less','tie on outcomes','50 units'].entries()) {
      await pick('forecast',i);
      await pick('result',i===2?1:0);
      await t.click('#option-lab button');
      const body = await t.innerText('#option-results');
      check(body.includes('Correct.') && body.includes(why),'choice '+i);
      await fit();
    }
    await record('#option-results','options',['Preferred option · B','94/100','50 units']);
    await go('Check your reasoning',4);
    for (const [j,k] of [1,2,1,0,2].entries()) await pick('q'+j,k);
    await t.fill('#option-quiz textarea','   ');
    await t.click('#option-quiz button');
    check(!await t.innerText('#option-feedback'),'blank evidence');
    const note = 'Harbour · B adds four over A for 200 more. At 90 the ranking changes. Check staffing.';
    await t.fill('#option-quiz textarea',note);
    await t.click('#option-quiz button');
    const result = await t.innerText('#option-feedback');
    check(result.includes('4/5') && result.includes('The 80 forecast'),'feedback');
    await pick('q0',0);
    check(!await t.innerText('#option-feedback'),'stale feedback');
    await t.click('#option-quiz button');
    await fit();
    await record('#option-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#option-quiz textarea','Revised');
    check(!await t.innerText('#option-feedback'),'stale brief');
    await go('Review policy options',1);
  }
  return 'PO103-M3 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyPolicyOptions};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyPolicyOptions(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
