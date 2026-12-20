async function verifyStakeholders(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO103-M2 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO103/PO103-M2-L'+i);
    check(t.url().endsWith('#/lesson/PO103/PO103-M2-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="stake-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO103-M2-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO103');
    await go('Start module 2',1);
    check((await t.innerText('article.lesson')).includes('Stakeholder mapping'),'source');
    check(await t.locator('article a[href*="analysisfunction.civilservice.gov.uk"]').first().getAttribute('href')==='https://analysisfunction.civilservice.gov.uk/policy-store/stakeholder-mapping/','mapping source');
    await t.locator('#stake-scope summary').press('Enter');
    check(await t.locator('#stake-scope p').isVisible(),'source reveal');
    await go('Review the survey',2);
    await t.locator('#stake-total summary').press('Enter');
    check(await t.locator('#stake-total p').isVisible(),'keyboard reveal');
    await go('Test the follow-up',3);
    await t.click('#stake-lab button');
    check(!await t.innerText('#stake-results'),'empty lab');
    await pick('phone',0);
    await pick('gap',0);
    await t.click('#stake-lab button');
    check((await t.innerText('#stake-results')).includes('Review.'),'wrong prediction');
    await pick('gap',2);
    check(!await t.innerText('#stake-results'),'stale results');
    for (const [i,gap] of [40,20,0].entries()) {
      await pick('phone',i);
      await pick('gap',2-i);
      await t.click('#stake-lab button');
      const body = await t.innerText('#stake-results');
      check(body.includes('Correct.') && body.includes(gap+' percentage points') && body.includes('Phone response rate · '+(4+8*i)+'/40'),'shares '+i);
      await fit();
    }
    await record('#stake-results','coverage',['20/40','20/50','40.0%']);
    await go('Check your reasoning',4);
    for (const [j,k] of [0,0,2,1,0].entries()) await pick('q'+j,k);
    await t.fill('#stake-quiz textarea','   ');
    await t.click('#stake-quiz button');
    check(!await t.innerText('#stake-feedback'),'blank evidence');
    const note = 'Harbour · 4 of 40 responded. Check assumptions through accessible feedback.';
    await t.fill('#stake-quiz textarea',note);
    await t.click('#stake-quiz button');
    const result = await t.innerText('#stake-feedback');
    check(result.includes('4/5') && result.includes('The board'),'feedback');
    await pick('q0',1);
    check(!await t.innerText('#stake-feedback'),'stale feedback');
    await t.click('#stake-quiz button');
    await fit();
    await record('#stake-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#stake-quiz textarea','Revised');
    check(!await t.innerText('#stake-feedback'),'stale brief');
    await go('Review stakeholder analysis',1);
  }
  return 'PO103-M2 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyStakeholders};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyStakeholders(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
