async function verifyRepresentation(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO202-M2 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO202/PO202-M2-L'+i);
    check(t.url().endsWith('#/lesson/PO202/PO202-M2-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="rep-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO202-M2-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO202');
    await go('Start module 2',1);
    check((await t.innerText('article.lesson')).includes('Article 21'),'source');
    check(await t.locator('article a[href*="www.un.org"]').first().getAttribute('href')==='https://www.un.org/en/about-us/universal-declaration-of-human-rights','UN text');
    await t.locator('#rep-scope summary').press('Enter');
    check(await t.locator('#rep-scope p').isVisible(),'source reveal');
    await go('Trace the proposal',2);
    await t.locator('#rep-total summary').press('Enter');
    check(await t.locator('#rep-total p').isVisible(),'keyboard reveal');
    await go('Move the seats',3);
    await t.click('#rep-lab button');
    check(!await t.innerText('#rep-results'),'empty lab');
    await pick('north',0);
    await pick('extra',0);
    await t.click('#rep-lab button');
    check((await t.innerText('#rep-results')).includes('Review.'),'wrong prediction');
    await pick('extra',2);
    check(!await t.innerText('#rep-results'),'stale results');
    for (const [i,gap] of [-20,-10,0].entries()) {
      await pick('north',i);
      await pick('extra',2-i);
      await t.click('#rep-lab button');
      const body = await t.innerText('#rep-results');
      check(body.includes('Correct.') && body.includes(gap+' percentage points') && body.includes('South votes needed · '+(2-i)),'shares '+i);
      await fit();
    }
    await record('#rep-results','coalition',['6/10','South votes needed · 0','60%']);
    await go('Check your reasoning',4);
    for (const [j,k] of [0,0,2,1,0].entries()) await pick('q'+j,k);
    await t.fill('#rep-quiz textarea','   ');
    await t.click('#rep-quiz button');
    check(!await t.innerText('#rep-feedback'),'blank evidence');
    const note = 'Bay Board · North has 60% of residents. Compare recorded votes and agendas.';
    await t.fill('#rep-quiz textarea',note);
    await t.click('#rep-quiz button');
    const result = await t.innerText('#rep-feedback');
    check(result.includes('4/5') && result.includes('60%'),'feedback');
    await pick('q0',1);
    check(!await t.innerText('#rep-feedback'),'stale feedback');
    await t.click('#rep-quiz button');
    await fit();
    await record('#rep-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#rep-quiz textarea','Revised');
    check(!await t.innerText('#rep-feedback'),'stale brief');
    await go('Review representation',1);
  }
  return 'PO202-M2 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyRepresentation};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyRepresentation(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
