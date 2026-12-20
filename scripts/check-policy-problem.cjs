async function verifyPolicyProblem(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO103-M1 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO103/PO103-M1-L'+i);
    check(t.url().endsWith('#/lesson/PO103/PO103-M1-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="policy-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO103-M1-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO103');
    await go('Start module 1',1);
    check((await t.innerText('article.lesson')).includes('The Green Book'),'source');
    check(await t.locator('article a[href*="www.gov.uk"]').first().getAttribute('href')==='https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026','Treasury source');
    await t.locator('#policy-scope summary').press('Enter');
    check(await t.locator('#policy-scope p').isVisible(),'source reveal');
    await go('Check the April records',2);
    await t.locator('#policy-total summary').press('Enter');
    check(await t.locator('#policy-total p').isVisible(),'keyboard reveal');
    await go('Recover missing dates',3);
    await t.click('#policy-lab button');
    check(!await t.innerText('#policy-results'),'empty lab');
    await pick('found',0);
    await pick('result',0);
    await t.click('#policy-lab button');
    check((await t.innerText('#policy-results')).includes('Review both endpoints'),'wrong forecast');
    await pick('result',2);
    check(!await t.innerText('#policy-results'),'stale results');
    for (const [i,gap] of ['74% to 80%','74% to 79%','80% to 84%'].entries()) {
      await pick('found',i);
      await pick('result',2-i);
      await t.click('#policy-lab button');
      const body = await t.innerText('#policy-results');
      check(body.includes('Correct.') && body.includes(gap),'bounds '+i);
      await fit();
    }
    await record('#policy-results','bounds',['Definitely met','80% to 84%','Still unknown · 4']);
    await go('Check your reasoning',4);
    for (const [j,k] of [0,0,1,2,0].entries()) await pick('q'+j,k);
    await t.fill('#policy-quiz textarea','   ');
    await t.click('#policy-quiz button');
    check(!await t.innerText('#policy-feedback'),'blank evidence');
    const note = 'April log · 74 to 84 of 100. Check software outages and staffing records.';
    await t.fill('#policy-quiz textarea',note);
    await t.click('#policy-quiz button');
    const result = await t.innerText('#policy-feedback');
    check(result.includes('4/5') && result.includes('At least 16'),'feedback');
    await pick('q0',2);
    check(!await t.innerText('#policy-feedback'),'stale feedback');
    await t.click('#policy-quiz button');
    await fit();
    await record('#policy-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#policy-quiz textarea','Revised');
    check(!await t.innerText('#policy-feedback'),'stale brief');
    await go('Review problem definition',1);
  }
  return 'PO103-M1 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyPolicyProblem};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyPolicyProblem(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
