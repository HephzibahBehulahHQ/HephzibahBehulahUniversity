async function verifyLegalSources(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO105-M1 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO105/PO105-M1-L'+i);
    check(t.url().endsWith('#/lesson/PO105/PO105-M1-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="lsrc-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO105-M1-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO105');
    await go('Start module 1',1);
    check((await t.innerText('article.lesson')).includes('UK Data Protection Act 2018 as enacted, heading and section 212'),'source');
    check(await t.locator('article a[href*="www.legislation.gov.uk"]').first().getAttribute('href')==='https://www.legislation.gov.uk/ukpga/2018/12/enacted','primary source');
    check(await t.locator('article a[href="https://www.legislation.gov.uk/uksi/2018/625/regulation/2/made"]').count()===1,'original instrument');
    await t.locator('#lsrc-scope summary').press('Enter');
    check(await t.locator('#lsrc-scope p').isVisible(),'source reveal');
    await go('Check the newsroom claim',2);
    await t.locator('#lsrc-count summary').press('Enter');
    check(await t.locator('#lsrc-count p').isVisible(),'keyboard reveal');
    await go('Classify six source statements',3);
    await t.click('#lsrc-lab button');
    check(!await t.innerText('#lsrc-results'),'empty lab');
    for (const [j,k] of [0,1,0,0,2,1].entries()) await pick('claim'+j,k);
    await t.click('#lsrc-lab button');
    const lab = await t.innerText('#lsrc-results');
    check(lab.includes('5/6 statements') && lab.includes('Answer — Editorial interpretation'),'wrong record');
    await pick('claim2',2);
    check(!await t.innerText('#lsrc-results'),'stale results');
    await t.click('#lsrc-lab button');
    await fit();
    await record('#lsrc-results','statements',['6/6 statements','UK newsroom','The power comes from the Act itself.']);
    await go('Check your reasoning',4);
    const extension = t.locator('#lsrc-extension');
    await extension.locator('summary').press('Enter');
    const reasoning = extension.locator('details p');
    check(await reasoning.isVisible() && (await reasoning.innerText()).includes('section 3 alongside section 1'),'independent source');
    await fit();
    for (const [j,k] of [2,0,2,1,0].entries()) await pick('q'+j,k);
    await t.fill('#lsrc-quiz textarea','   ');
    await t.click('#lsrc-quiz button');
    check(!await t.innerText('#lsrc-feedback'),'blank evidence');
    const note = 'Section 1 began on passage under section 212(2)(a). Verify section 2 separately in the original regulations.';
    await t.fill('#lsrc-quiz textarea',note);
    await t.click('#lsrc-quiz button');
    const result = await t.innerText('#lsrc-feedback');
    check(result.includes('4/5') && result.includes('Answer — Section 212(1) of the Act'),'feedback');
    await pick('q0',1);
    check(!await t.innerText('#lsrc-feedback'),'stale feedback');
    await t.click('#lsrc-quiz button');
    await fit();
    await record('#lsrc-feedback','answers',['5/5 choices','Unscored brief',note,'public-evidence dossier','https://www.legislation.gov.uk/ukpga/2018/12/enacted','https://www.legislation.gov.uk/uksi/2018/625/regulation/2/made']);
    await t.fill('#lsrc-quiz textarea','Revised');
    check(!await t.innerText('#lsrc-feedback'),'stale brief');
    await go('Review the source trail',1);
  }
  return 'PO105-M1 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyLegalSources};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyLegalSources(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
