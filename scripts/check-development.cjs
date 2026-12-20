async function verifyDevelopment(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO204-M2 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO204/PO204-M2-L'+i);
    check(t.url().endsWith('#/lesson/PO204/PO204-M2-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="dev-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO204-M2-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO204');
    await go('Start module 2',1);
    check((await t.innerText('article.lesson')).includes('UN Statistics Division, SDG indicator 7.1.1 metadata, March 2026, PDF'),'source');
    check(await t.locator('article a[href*="unstats.un.org"]').first().getAttribute('href')==='https://unstats.un.org/sdgs/metadata/files/Metadata-07-01-01.pdf','primary source');
    await t.locator('#dev-scope summary').press('Enter');
    check(await t.locator('#dev-scope p').isVisible(),'source reveal');
    await go('Reconcile the two trends',2);
    await t.locator('#dev-count summary').press('Enter');
    check(await t.locator('#dev-count p').isVisible(),'keyboard reveal');
    await go('Classify the evidence',3);
    await t.click('#dev-lab button');
    check(!await t.innerText('#dev-results'),'empty lab');
    for (const [j,k] of [0,1,0,0,2,1].entries()) await pick('claim'+j,k);
    await t.click('#dev-lab button');
    const lab = await t.innerText('#dev-results');
    check(lab.includes('5/6 statements') && lab.includes('Answer — Claim beyond the data'),'wrong record');
    await pick('claim2',2);
    check(!await t.innerText('#dev-results'),'stale results');
    await t.click('#dev-lab button');
    await fit();
    await record('#dev-results','statements',['6/6 statements','Bright Valley','The count is 300 of 500 residents.']);
    await go('Check your reasoning',4);
    const extension = t.locator('#dev-extension');
    check((await extension.innerText()).includes('Reverse the calculation'),'independent task');
    await extension.locator('summary').press('Enter');
    const reasoning = extension.locator('details p');
    check(await reasoning.isVisible() && (await reasoning.innerText()).includes('70%'),'independent reasoning');
    await fit();
    for (const [j,k] of [0,0,1,2,0].entries()) await pick('q'+j,k);
    await t.fill('#dev-quiz textarea','   ');
    await t.click('#dev-quiz button');
    check(!await t.innerText('#dev-feedback'),'blank evidence');
    const note = 'Bright Valley · Observed access falls from 82% to 76%. Holding shares fixed gives 85.6% in 2031.';
    await t.fill('#dev-quiz textarea',note);
    await t.click('#dev-quiz button');
    const result = await t.innerText('#dev-feedback');
    check(result.includes('4/5') && result.includes('Answer — 1,000 residents'),'feedback');
    await pick('q0',2);
    check(!await t.innerText('#dev-feedback'),'stale feedback');
    await t.click('#dev-quiz button');
    await fit();
    await record('#dev-feedback','answers',['5/5 choices','Unscored brief',note,'Independent work','2031 population shares']);
    await t.fill('#dev-quiz textarea','Revised');
    check(!await t.innerText('#dev-feedback'),'stale brief');
    await go('Review the indicator',1);
  }
  return 'PO204-M2 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyDevelopment};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyDevelopment(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
