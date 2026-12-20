async function verifyTransparency(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO105-M3 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO105/PO105-M3-L'+i);
    check(t.url().endsWith('#/lesson/PO105/PO105-M3-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="foirec-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO105-M3-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO105');
    await go('Start module 3',1);
    check((await t.innerText('article.lesson')).includes('UK Freedom of Information Act 2000, sections 1–3, version dated 16 July 2026'),'source');
    check(await t.locator('article a[href*="www.legislation.gov.uk"]').first().getAttribute('href')==='https://www.legislation.gov.uk/ukpga/2000/36/2026-07-16/data.html','primary source');
    check(await t.locator('article a[href="https://ico.org.uk/for-organisations/foi/freedom-of-information-and-environmental-information-regulations/information-you-hold-for-the-purposes-of-foia/"]').count()===1,'regulator guide');
    await t.locator('#foirec-scope summary').press('Enter');
    check(await t.locator('#foirec-scope p').isVisible(),'source reveal');
    await go('Trace the council records',2);
    await t.locator('#foirec-count summary').press('Enter');
    check(await t.locator('#foirec-count p').isVisible(),'keyboard reveal');
    await go('Classify six information items',3);
    await t.click('#foirec-lab button');
    check(!await t.innerText('#foirec-results'),'empty lab');
    for (const [j,k] of [0,1,0,0,1,0].entries()) await pick('claim'+j,k);
    await t.click('#foirec-lab button');
    const lab = await t.innerText('#foirec-results');
    check(lab.includes('5/6 statements') && lab.includes('Answer — Unresolved on these facts'),'wrong record');
    await pick('claim2',2);
    check(!await t.innerText('#foirec-results'),'stale results');
    await t.click('#foirec-lab button');
    await fit();
    await record('#foirec-results','statements',['6/6 statements','Rowan Hall','The council keeps these minutes for its own work.']);
    await go('Check your reasoning',4);
    const extension = t.locator('#foirec-extension');
    check((await extension.innerText()).includes('monthly booking totals'),'changed purpose');
    await extension.locator('summary').press('Enter');
    const reasoning = extension.locator('details p');
    check(await reasoning.isVisible() && (await reasoning.innerText()).includes('now holds the monthly totals'),'revised classification');
    await fit();
    for (const [j,k] of [2,0,2,1,0].entries()) await pick('q'+j,k);
    await t.fill('#foirec-quiz textarea','   ');
    await t.click('#foirec-quiz button');
    check(!await t.innerText('#foirec-feedback'),'blank evidence');
    const note = 'Rowan Hall · Check the memo separately. The contractor keeps the ledger on the council’s behalf.';
    await t.fill('#foirec-quiz textarea',note);
    await t.click('#foirec-quiz button');
    const result = await t.innerText('#foirec-feedback');
    check(result.includes('4/5') && result.includes('Answer — On whose behalf the contractor holds it'),'feedback');
    await pick('q0',1);
    check(!await t.innerText('#foirec-feedback'),'stale feedback');
    await t.click('#foirec-quiz button');
    await fit();
    await record('#foirec-feedback','answers',['5/5 choices','Unscored brief',note,'monthly booking totals','https://www.legislation.gov.uk/ukpga/2000/36/2026-07-16/data.html','https://ico.org.uk/for-organisations/foi/freedom-of-information-and-environmental-information-regulations/information-you-hold-for-the-purposes-of-foia/']);
    await t.fill('#foirec-quiz textarea','Revised');
    check(!await t.innerText('#foirec-feedback'),'stale brief');
    await go('Review the holding rule',1);
  }
  return 'PO105-M3 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyTransparency};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyTransparency(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
