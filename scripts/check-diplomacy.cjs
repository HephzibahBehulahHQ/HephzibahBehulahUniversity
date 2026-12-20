async function verifyDiplomacy(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO104-M2 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO104/PO104-M2-L'+i);
    check(t.url().endsWith('#/lesson/PO104/PO104-M2-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="dip-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO104-M2-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO104');
    await go('Start module 2',1);
    check((await t.innerText('article.lesson')).includes('United Nations Guidance for Effective Mediation (2012), page 21, PDF'),'source');
    check(await t.locator('article a[href*="peacemaker.un.org"]').first().getAttribute('href')==='https://peacemaker.un.org/sites/default/files/document/files/2022/08/guidanceeffectivemediationundpa2012english0_0.pdf','primary source');
    await t.locator('#dip-scope summary').press('Enter');
    check(await t.locator('#dip-scope p').isVisible(),'source reveal');
    await go('Negotiate a weekday trial',2);
    await t.locator('#dip-count summary').press('Enter');
    check(await t.locator('#dip-count p').isVisible(),'keyboard reveal');
    await go('Sort the draft clauses',3);
    await t.click('#dip-lab button');
    check(!await t.innerText('#dip-results'),'empty lab');
    for (const [j,k] of [0,1,0,0,2,1].entries()) await pick('claim'+j,k);
    await t.click('#dip-lab button');
    const lab = await t.innerText('#dip-results');
    check(lab.includes('5/6 statements') && lab.includes('Answer — Dispute resolution'),'wrong record');
    await pick('claim2',2);
    check(!await t.innerText('#dip-results'),'stale results');
    await t.click('#dip-lab button');
    await fit();
    await record('#dip-results','statements',['6/6 statements','Bell River','The duty and deadline put the plan into operation.']);
    await go('Check your reasoning',4);
    for (const [j,k] of [2,0,2,1,0].entries()) await pick('q'+j,k);
    await t.fill('#dip-quiz textarea','   ');
    await t.click('#dip-quiz button');
    check(!await t.innerText('#dip-feedback'),'blank evidence');
    const note = 'Bell River · Propose 20 weekday messages and check weekend needs before seeking approval.';
    await t.fill('#dip-quiz textarea',note);
    await t.click('#dip-quiz button');
    const result = await t.innerText('#dip-feedback');
    check(result.includes('4/5') && result.includes('Answer — A reliable morning reading'),'feedback');
    await pick('q0',1);
    check(!await t.innerText('#dip-feedback'),'stale feedback');
    await t.click('#dip-quiz button');
    await fit();
    await record('#dip-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#dip-quiz textarea','Revised');
    check(!await t.innerText('#dip-feedback'),'stale brief');
    await go('Review the negotiation',1);
  }
  return 'PO104-M2 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyDiplomacy};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyDiplomacy(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
