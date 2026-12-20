async function verifyComparative(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO201-M4 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO201/PO201-M4-L'+i);
    check(t.url().endsWith('#/lesson/PO201/PO201-M4-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="compare-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO201-M4-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO201');
    await go('Start module 4',1);
    check((await t.innerText('article.lesson')).includes('Article 113'),'source');
    check(await t.locator('article a[href*="gesetze-im-internet.de"]').first().getAttribute('href')==='https://www.gesetze-im-internet.de/englisch_gg/englisch_gg.html','Basic Law');
    await t.locator('#compare-scope summary').press('Enter');
    check(await t.locator('#compare-scope p').isVisible(),'source reveal');
    await go('Check the timing claim',2);
    await t.locator('#compare-count summary').press('Enter');
    check(await t.locator('#compare-count p').isVisible(),'keyboard reveal');
    await go('Trace six statements',3);
    await t.click('#compare-lab button');
    check(!await t.innerText('#compare-results'),'empty lab');
    for (const [j,k] of [0,1,1,1,0,2].entries()) await pick('claim'+j,k);
    await t.click('#compare-lab button');
    const lab = await t.innerText('#compare-results');
    check(lab.includes('5/6 sources') && lab.includes('Answer — Additional evidence needed'),'wrong record');
    await pick('claim2',2);
    check(!await t.innerText('#compare-results'),'stale results');
    await t.click('#compare-lab button');
    await fit();
    await record('#compare-results','sources',['6/6 sources','Spain','A causal claim']);
    await go('Check your reasoning',4);
    for (const [j,k] of [0,0,2,1,0].entries()) await pick('q'+j,k);
    await t.fill('#compare-quiz textarea','   ');
    await t.click('#compare-quiz button');
    check(!await t.innerText('#compare-feedback'),'blank evidence');
    const note = 'Article 67 and Article 113 require different waits. Both link replacement to a candidate. Compare coalition changes.';
    await t.fill('#compare-quiz textarea',note);
    await t.click('#compare-quiz button');
    const result = await t.innerText('#compare-feedback');
    check(result.includes('4/5') && result.includes('What delay is specified'),'feedback');
    await pick('q0',1);
    check(!await t.innerText('#compare-feedback'),'stale feedback');
    await t.click('#compare-quiz button');
    await fit();
    await record('#compare-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#compare-quiz textarea','Revised');
    check(!await t.innerText('#compare-feedback'),'stale brief');
    await go('Review the comparison',1);
  }
  return 'PO201-M4 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyComparative};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyComparative(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
