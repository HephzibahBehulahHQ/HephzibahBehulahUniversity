async function verifyLegitimacy(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO102-M2 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO102/PO102-M2-L'+i);
    check(t.url().endsWith('#/lesson/PO102/PO102-M2-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="legit-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO102-M2-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO102');
    await go('Start module 2',1);
    check((await t.innerText('article.lesson')).includes('Article 21(3)'),'source');
    check(await t.locator('article a[href*="www.un.org"]').first().getAttribute('href')==='https://www.un.org/en/about-us/universal-declaration-of-human-rights','UN text');
    await t.locator('#legit-scope summary').press('Enter');
    check(await t.locator('#legit-scope p').isVisible(),'source reveal');
    await go('Read the visitor responses',2);
    await t.locator('#legit-count summary').press('Enter');
    check(await t.locator('#legit-count p').isVisible(),'keyboard reveal');
    await go('Classify six questions',3);
    await t.click('#legit-lab button');
    check(!await t.innerText('#legit-results'),'empty lab');
    for (const [j,k] of [0,2,0,0,1,2].entries()) await pick('claim'+j,k);
    await t.click('#legit-lab button');
    const lab = await t.innerText('#legit-results');
    check(lab.includes('5/6 questions') && lab.includes('Answer — Descriptive legitimacy'),'wrong record');
    await pick('claim2',1);
    check(!await t.innerText('#legit-results'),'stale results');
    await t.click('#legit-lab button');
    await fit();
    await record('#legit-results','questions',['6/6 questions','Harbour','people’s beliefs']);
    await go('Check your reasoning',4);
    for (const [j,k] of [0,0,2,1,0].entries()) await pick('q'+j,k);
    await t.fill('#legit-quiz textarea','   ');
    await t.click('#legit-quiz button');
    check(!await t.innerText('#legit-feedback'),'blank evidence');
    const note = 'The charter permits the change. Twelve of 20 accept the board. Costs and access need evidence.';
    await t.fill('#legit-quiz textarea',note);
    await t.click('#legit-quiz button');
    const result = await t.innerText('#legit-feedback');
    check(result.includes('4/5') && result.includes('The decision concerned'),'feedback');
    await pick('q0',1);
    check(!await t.innerText('#legit-feedback'),'stale feedback');
    await t.click('#legit-quiz button');
    await fit();
    await record('#legit-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#legit-quiz textarea','Revised');
    check(!await t.innerText('#legit-feedback'),'stale brief');
    await go('Review three questions',1);
  }
  return 'PO102-M2 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyLegitimacy};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyLegitimacy(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
