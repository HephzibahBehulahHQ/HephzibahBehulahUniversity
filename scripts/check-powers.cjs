async function verifyPowers(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO201-M2 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO201/PO201-M2-L'+i);
    check(t.url().endsWith('#/lesson/PO201/PO201-M2-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="power-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO201-M2-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO201');
    await go('Start module 2',1);
    check((await t.innerText('article.lesson')).includes('Article 28(2)'),'source');
    check(await t.locator('article a[href*="gesetze-im-internet.de"]').first().getAttribute('href')==='https://www.gesetze-im-internet.de/englisch_gg/englisch_gg.html','Basic Law');
    await t.locator('#power-scope summary').press('Enter');
    check(await t.locator('#power-scope p').isVisible(),'source reveal');
    await go('Compare the hours',2);
    await t.locator('#power-count summary').press('Enter');
    check(await t.locator('#power-count p').isVisible(),'keyboard reveal');
    await go('Match six questions',3);
    await t.click('#power-lab button');
    check(!await t.innerText('#power-results'),'empty lab');
    for (const [j,k] of [0,1,1,1,0,2].entries()) await pick('claim'+j,k);
    await t.click('#power-lab button');
    const lab = await t.innerText('#power-results');
    check(lab.includes('5/6 sources') && lab.includes('Answer — C · Staff log'),'wrong record');
    await pick('claim2',2);
    check(!await t.innerText('#power-results'),'stale results');
    await t.click('#power-lab button');
    await fit();
    await record('#power-results','sources',['6/6 sources','Harbour','C reports two hours']);
    await go('Check your reasoning',4);
    for (const [j,k] of [0,0,2,1,0].entries()) await pick('q'+j,k);
    await t.fill('#power-quiz textarea','   ');
    await t.click('#power-quiz button');
    check(!await t.innerText('#power-feedback'),'blank evidence');
    const note = 'Articles 28 and 83 concern local and Land powers. Canada section 92(8) names provincial authority. C records 30 hours.';
    await t.fill('#power-quiz textarea',note);
    await t.click('#power-quiz button');
    const result = await t.innerText('#power-feedback');
    check(result.includes('4/5') && result.includes('The provincial legislature'),'feedback');
    await pick('q0',1);
    check(!await t.innerText('#power-feedback'),'stale feedback');
    await t.click('#power-quiz button');
    await fit();
    await record('#power-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#power-quiz textarea','Revised');
    check(!await t.innerText('#power-feedback'),'stale brief');
    await go('Revisit local power',1);
  }
  return 'PO201-M2 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyPowers};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyPowers(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
