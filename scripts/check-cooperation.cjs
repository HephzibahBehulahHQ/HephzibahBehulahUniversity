async function verifyCooperation(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO104-M4 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO104/PO104-M4-L'+i);
    check(t.url().endsWith('#/lesson/PO104/PO104-M4-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="coop-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO104-M4-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO104');
    await go('Start module 4',1);
    check((await t.innerText('article.lesson')).includes('United Nations Charter, Article 33, UN Repertory'),'source');
    check(await t.locator('article a[href*="legal.un.org"]').first().getAttribute('href')==='https://legal.un.org/repertory/art33.shtml','primary source');
    await t.locator('#coop-scope summary').press('Enter');
    check(await t.locator('#coop-scope p').isVisible(),'source reveal');
    await go('Test the two offers',2);
    await t.locator('#coop-count summary').press('Enter');
    check(await t.locator('#coop-count p').isVisible(),'keyboard reveal');
    await go('Select a peaceful process',3);
    await t.click('#coop-lab button');
    check(!await t.innerText('#coop-results'),'empty lab');
    for (const [j,k] of [0,1,0,1,0,2].entries()) await pick('claim'+j,k);
    await t.click('#coop-lab button');
    const lab = await t.innerText('#coop-results');
    check(lab.includes('5/6 statements') && lab.includes('Answer — Mediation'),'wrong record');
    await pick('claim2',2);
    check(!await t.innerText('#coop-results'),'stale results');
    await t.click('#coop-lab button');
    await fit();
    await record('#coop-results','statements',['6/6 statements','Vale and Pine','The parties bargain with each other.']);
    await go('Check your reasoning',4);
    for (const [j,k] of [2,0,2,1,2].entries()) await pick('q'+j,k);
    await t.fill('#coop-quiz textarea','   ');
    await t.click('#coop-quiz button');
    check(!await t.innerText('#coop-feedback'),'blank evidence');
    const note = 'Vale waits in both original comparisons. Seek evidence on whether the joint office can return unmatched commitments.';
    await t.fill('#coop-quiz textarea',note);
    await t.click('#coop-quiz button');
    const result = await t.innerText('#coop-feedback');
    check(result.includes('4/5') && result.includes('Answer — Four points'),'feedback');
    await pick('q0',1);
    check(!await t.innerText('#coop-feedback'),'stale feedback');
    await t.click('#coop-quiz button');
    await fit();
    await record('#coop-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#coop-quiz textarea','Revised');
    check(!await t.innerText('#coop-feedback'),'stale brief');
    await go('Review the partnership',1);
  }
  return 'PO104-M4 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyCooperation};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyCooperation(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
