async function verifyEvaluationDesign(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO203-M2 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO203/PO203-M2-L'+i);
    check(t.url().endsWith('#/lesson/PO203/PO203-M2-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="design-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO203-M2-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO203');
    await go('Start module 2',1);
    check((await t.innerText('article.lesson')).includes('Magenta Book'),'source');
    check(await t.locator('article a[href*="www.gov.uk"]').first().getAttribute('href')==='https://www.gov.uk/government/publications/the-magenta-book/magenta-book-annex-a-analytical-methods-for-use-within-an-evaluation-html','Treasury source');
    await t.locator('#design-scope summary').press('Enter');
    check(await t.locator('#design-scope p').isVisible(),'source reveal');
    await go('Subtract the shared change',2);
    await t.locator('#design-total summary').press('Enter');
    check(await t.locator('#design-total p').isVisible(),'keyboard reveal');
    await go('Change the comparison',3);
    await t.click('#design-lab button');
    check(!await t.innerText('#design-results'),'empty lab');
    await pick('west',0);
    await pick('result',1);
    await t.click('#design-lab button');
    check((await t.innerText('#design-results')).includes('Review both changes'),'wrong forecast');
    await pick('result',0);
    check(!await t.innerText('#design-results'),'stale results');
    for (const [i,gap] of ['= 10 percentage points','= 0 percentage points','= -5 percentage points'].entries()) {
      await pick('west',i);
      await pick('result',i);
      await t.click('#design-lab button');
      const body = await t.innerText('#design-results');
      check(body.includes('Correct.') && body.includes(gap),'estimate '+i);
      await fit();
    }
    await record('#design-results','estimate',['Negative estimate','80%','= -5 percentage points']);
    await go('Check your reasoning',4);
    for (const [j,k] of [0,0,1,2,0].entries()) await pick('q'+j,k);
    await t.fill('#design-quiz textarea','   ');
    await t.click('#design-quiz button');
    check(!await t.innerText('#design-feedback'),'blank evidence');
    const note = 'Harbour · East gained 15 points and West five. Under parallel trends estimate 10. Check staffing.';
    await t.fill('#design-quiz textarea',note);
    await t.click('#design-quiz button');
    const result = await t.innerText('#design-feedback');
    check(result.includes('4/5') && result.includes('East’s June rate'),'feedback');
    await pick('q0',2);
    check(!await t.innerText('#design-feedback'),'stale feedback');
    await t.click('#design-quiz button');
    await fit();
    await record('#design-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#design-quiz textarea','Revised');
    check(!await t.innerText('#design-feedback'),'stale brief');
    await go('Review evaluation design',1);
  }
  return 'PO203-M2 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyEvaluationDesign};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyEvaluationDesign(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
