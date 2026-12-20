async function verifyImplementation(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO103-M4 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO103/PO103-M4-L'+i);
    check(t.url().endsWith('#/lesson/PO103/PO103-M4-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="delivery-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO103-M4-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO103');
    await go('Start module 4',1);
    check((await t.innerText('article.lesson')).includes('The Green Book'),'source');
    check(await t.locator('article a[href*="www.gov.uk"]').first().getAttribute('href')==='https://www.gov.uk/government/publications/the-green-book--2/the-green-book-2026','Treasury source');
    await t.locator('#delivery-scope summary').press('Enter');
    check(await t.locator('#delivery-scope p').isVisible(),'source reveal');
    await go('Locate the waiting cases',2);
    await t.locator('#delivery-total summary').press('Enter');
    check(await t.locator('#delivery-total p').isVisible(),'keyboard reveal');
    await go('Change review capacity',3);
    await t.click('#delivery-lab button');
    check(!await t.innerText('#delivery-results'),'empty lab');
    await pick('capacity',0);
    await pick('result',0);
    await t.click('#delivery-lab button');
    check((await t.innerText('#delivery-results')).includes('Review both queues'),'wrong forecast');
    await pick('result',2);
    check(!await t.innerText('#delivery-results'),'stale results');
    for (const [i,gap] of ['Friday backlog · 12','Friday backlog · 8','Friday backlog · 6'].entries()) {
      await pick('capacity',i);
      await pick('result',2-i);
      await t.click('#delivery-lab button');
      const body = await t.innerText('#delivery-results');
      check(body.includes('Correct.') && body.includes(gap),'backlog '+i);
      await fit();
    }
    await record('#delivery-results','backlog',['Friday backlog · 6','Decisions · 26','Unused review slots · 4']);
    await go('Check your reasoning',4);
    for (const [j,k] of [0,0,2,1,0].entries()) await pick('q'+j,k);
    await t.fill('#delivery-quiz textarea','   ');
    await t.click('#delivery-quiz button');
    check(!await t.innerText('#delivery-feedback'),'blank evidence');
    const note = 'Harbour · 32 minus 26 leaves six. The intake lead monitors incoming cases.';
    await t.fill('#delivery-quiz textarea',note);
    await t.click('#delivery-quiz button');
    const result = await t.innerText('#delivery-feedback');
    check(result.includes('4/5') && result.includes('32'),'feedback');
    await pick('q0',1);
    check(!await t.innerText('#delivery-feedback'),'stale feedback');
    await t.click('#delivery-quiz button');
    await fit();
    await record('#delivery-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#delivery-quiz textarea','Revised');
    check(!await t.innerText('#delivery-feedback'),'stale brief');
    await go('Review delivery planning',1);
  }
  return 'PO103-M4 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyImplementation};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyImplementation(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
