async function verifyPolicyAudit(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO203-M4 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO203/PO203-M4-L'+i);
    check(t.url().endsWith('#/lesson/PO203/PO203-M4-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="audit-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO203-M4-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO203');
    await go('Start module 4',1);
    check((await t.innerText('article.lesson')).includes('Government Auditing Standards'),'source');
    check(await t.locator('article a[href*="www.gao.gov"]').first().getAttribute('href')==='https://www.gao.gov/assets/gao-24-106786.pdf','GAO source');
    await t.locator('#audit-scope summary').press('Enter');
    check(await t.locator('#audit-scope p').isVisible(),'source reveal');
    await go('Bound the result',2);
    await t.locator('#audit-total summary').press('Enter');
    check(await t.locator('#audit-total p').isVisible(),'keyboard reveal');
    await go('Test the audit conclusion',3);
    await t.click('#audit-lab button');
    check(!await t.innerText('#audit-results'),'empty lab');
    await pick('timely',0);
    await pick('result',2);
    await t.click('#audit-lab button');
    check((await t.innerText('#audit-results')).includes('Review. Compare'),'wrong finding');
    await pick('result',0);
    check(!await t.innerText('#audit-results'),'stale results');
    for (const [i,why] of ['90% to 100%','85% to 95%','77.5% to 87.5%'].entries()) {
      await pick('timely',i);
      await pick('result',i);
      await t.click('#audit-lab button');
      const body = await t.innerText('#audit-results');
      check(body.includes('Correct.') && body.includes(why),'choice '+i);
      await fit();
    }
    await record('#audit-results','bounds',['Missed','31 timely','77.5% to 87.5%']);
    await go('Check your reasoning',4);
    for (const [j,k] of [1,2,1,0,2].entries()) await pick('q'+j,k);
    await t.fill('#audit-quiz textarea','   ');
    await t.click('#audit-quiz button');
    check(!await t.innerText('#audit-feedback'),'blank evidence');
    const note = 'Mill Lane · 34 to 38 timely. Reconcile against delivery confirmations.';
    await t.fill('#audit-quiz textarea',note);
    await t.click('#audit-quiz button');
    const result = await t.innerText('#audit-feedback');
    check(result.includes('4/5') && result.includes('36 cases'),'feedback');
    await pick('q0',0);
    check(!await t.innerText('#audit-feedback'),'stale feedback');
    await t.click('#audit-quiz button');
    await fit();
    await record('#audit-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#audit-quiz textarea','Revised');
    check(!await t.innerText('#audit-feedback'),'stale brief');
    await go('Review the finding',1);
  }
  return 'PO203-M4 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyPolicyAudit};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyPolicyAudit(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
