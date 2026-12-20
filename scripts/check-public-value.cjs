async function verifyPublicValue(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO203-M1 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO203/PO203-M1-L'+i);
    check(t.url().endsWith('#/lesson/PO203/PO203-M1-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="value-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO203-M1-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO203');
    await go('Start module 1',1);
    check((await t.innerText('article.lesson')).includes('The Green Book'),'source');
    check(await t.locator('article a[href*="www.gov.uk"]').first().getAttribute('href')==='https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026','Treasury source');
    await t.locator('#value-scope summary').press('Enter');
    check(await t.locator('#value-scope p').isVisible(),'source reveal');
    await go('Count the Saturday cost',2);
    await t.locator('#value-total summary').press('Enter');
    check(await t.locator('#value-total p').isVisible(),'keyboard reveal');
    await go('Vary the displaced benefit',3);
    await t.click('#value-lab button');
    check(!await t.innerText('#value-results'),'empty lab');
    await pick('lost',0);
    await pick('result',2);
    await t.click('#value-lab button');
    check((await t.innerText('#value-results')).includes('Review. Compare'),'wrong sign');
    await pick('result',0);
    check(!await t.innerText('#value-results'),'stale results');
    for (const [i,why] of ['= 30 units','= 0 units','= -30 units'].entries()) {
      await pick('lost',i);
      await pick('result',i);
      await t.click('#value-lab button');
      const body = await t.innerText('#value-results');
      check(body.includes('Correct.') && body.includes(why),'choice '+i);
      await fit();
    }
    await record('#value-results','value',['Mentoring','Headroom · 100','= -30 units']);
    await go('Check your reasoning',4);
    for (const [j,k] of [1,2,1,0,2].entries()) await pick('q'+j,k);
    await t.fill('#value-quiz textarea','   ');
    await t.click('#value-quiz button');
    check(!await t.innerText('#value-feedback'),'blank evidence');
    const note = 'Bay Hall · 500 cash and 120 displaced benefit. Net gain 30. Check the source estimates.';
    await t.fill('#value-quiz textarea',note);
    await t.click('#value-quiz button');
    const result = await t.innerText('#value-feedback');
    check(result.includes('4/5') && result.includes('500 units'),'feedback');
    await pick('q0',0);
    check(!await t.innerText('#value-feedback'),'stale feedback');
    await t.click('#value-quiz button');
    await fit();
    await record('#value-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#value-quiz textarea','Revised');
    check(!await t.innerText('#value-feedback'),'stale brief');
    await go('Review public value',1);
  }
  return 'PO203-M1 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyPublicValue};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyPublicValue(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
