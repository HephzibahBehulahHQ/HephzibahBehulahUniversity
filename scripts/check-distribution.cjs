async function verifyDistribution(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO203-M3 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO203/PO203-M3-L'+i);
    check(t.url().endsWith('#/lesson/PO203/PO203-M3-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="dist-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO203-M3-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO203');
    await go('Start module 3',1);
    check((await t.innerText('article.lesson')).includes('The Green Book'),'source');
    check(await t.locator('article a[href*="www.gov.uk"]').first().getAttribute('href')==='https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026','Treasury source');
    await t.locator('#dist-scope summary').press('Enter');
    check(await t.locator('#dist-scope p').isVisible(),'source reveal');
    await go('Reconstruct the headline figure',2);
    await t.locator('#dist-total summary').press('Enter');
    check(await t.locator('#dist-total p').isVisible(),'keyboard reveal');
    await go('Change the connection time',3);
    await t.click('#dist-lab button');
    check(!await t.innerText('#dist-results'),'empty lab');
    await pick('delay',0);
    await pick('result',2);
    await t.click('#dist-lab button');
    check((await t.innerText('#dist-results')).includes('Review. Compare'),'wrong sign');
    await pick('result',0);
    check(!await t.innerText('#dist-results'),'stale results');
    for (const [i,why] of ['= 0.8 minutes','= 0 minutes','= -0.8 minutes'].entries()) {
      await pick('delay',i);
      await pick('result',i);
      await t.click('#dist-lab button');
      const body = await t.innerText('#dist-results');
      check(body.includes('Correct.') && body.includes(why),'choice '+i);
      await fit();
    }
    await record('#dist-results','stops',['Longer','20 × 16 = 320','= -0.8 minutes']);
    await go('Check your reasoning',4);
    for (const [j,k] of [1,2,1,0,2].entries()) await pick('q'+j,k);
    await t.fill('#dist-quiz textarea','   ');
    await t.click('#dist-quiz button');
    check(!await t.innerText('#dist-feedback'),'blank evidence');
    const note = 'Reed Bay · 240 saved and 160 lost. Check missed connections.';
    await t.fill('#dist-quiz textarea',note);
    await t.click('#dist-quiz button');
    const result = await t.innerText('#dist-feedback');
    check(result.includes('4/5') && result.includes('20%'),'feedback');
    await pick('q0',0);
    check(!await t.innerText('#dist-feedback'),'stale feedback');
    await t.click('#dist-quiz button');
    await fit();
    await record('#dist-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#dist-quiz textarea','Revised');
    check(!await t.innerText('#dist-feedback'),'stale brief');
    await go('Review both stops',1);
  }
  return 'PO203-M3 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyDistribution};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyDistribution(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
