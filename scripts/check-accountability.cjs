async function verifyAccountability(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO101-M4 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO101/PO101-M4-L'+i);
    check(t.url().endsWith('#/lesson/PO101/PO101-M4-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="audit-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO101-M4-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO101');
    await go('Start module 4',1);
    check((await t.innerText('article.lesson')).includes('Article 45c'),'source');
    check(await t.locator('article a[href*="gesetze-im-internet.de"]').first().getAttribute('href')==='https://www.gesetze-im-internet.de/englisch_gg/englisch_gg.html','Basic Law');
    await t.locator('#audit-scope summary').press('Enter');
    check(await t.locator('#audit-scope p').isVisible(),'source reveal');
    await go('Check the headline',2);
    await t.locator('#audit-count summary').press('Enter');
    check(await t.locator('#audit-count p').isVisible(),'keyboard reveal');
    await go('Match six questions',3);
    await t.click('#audit-lab button');
    check(!await t.innerText('#audit-results'),'empty lab');
    for (const [j,k] of [0,1,1,0,2,1].entries()) await pick('claim'+j,k);
    await t.click('#audit-lab button');
    const lab = await t.innerText('#audit-results');
    check(lab.includes('5/6 sources') && lab.includes('Answer — C · Operator log'),'wrong record');
    await pick('claim2',2);
    check(!await t.innerText('#audit-results'),'stale results');
    await t.click('#audit-lab button');
    await fit();
    await record('#audit-results','sources',['6/6 sources','Larkport','C lists 24 May as cancelled']);
    await go('Check your reasoning',4);
    for (const [j,k] of [1,2,1,0,2].entries()) await pick('q'+j,k);
    await t.fill('#audit-quiz textarea','   ');
    await t.click('#audit-quiz button');
    check(!await t.innerText('#audit-feedback'),'blank evidence');
    const note = 'A reports 30/50 in favour. B authorises a trial. Article 45c names the committee. Did the council review delays?';
    await t.fill('#audit-quiz textarea',note);
    await t.click('#audit-quiz button');
    const result = await t.innerText('#audit-feedback');
    check(result.includes('4/5') && result.includes('60% of submissions'),'feedback');
    await pick('q0',0);
    check(!await t.innerText('#audit-feedback'),'stale feedback');
    await t.click('#audit-quiz button');
    await fit();
    await record('#audit-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#audit-quiz textarea','Revised');
    check(!await t.innerText('#audit-feedback'),'stale brief');
    await go('Revisit participation',1);
  }
  return 'PO101-M4 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyAccountability};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyAccountability(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
