async function verifyLiberty(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO102-M1 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO102/PO102-M1-L'+i);
    check(t.url().endsWith('#/lesson/PO102/PO102-M1-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="liberty-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO102-M1-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO102');
    await go('Start module 1',1);
    check((await t.innerText('article.lesson')).includes('equal dignity'),'source');
    check(await t.locator('article a[href*="www.un.org"]').first().getAttribute('href')==='https://www.un.org/en/about-us/universal-declaration-of-human-rights','UN text');
    await t.locator('#liberty-scope summary').press('Enter');
    check(await t.locator('#liberty-scope p').isVisible(),'source reveal');
    await go('Compare eight places',2);
    await t.locator('#liberty-total summary').press('Enter');
    check(await t.locator('#liberty-total p').isVisible(),'keyboard reveal');
    await go('Change the capacity',3);
    await t.click('#liberty-lab button');
    check(!await t.innerText('#liberty-results'),'empty lab');
    await pick('capacity',0);
    await pick('evening',1);
    await t.click('#liberty-lab button');
    check((await t.innerText('#liberty-results')).includes('Review.'),'wrong prediction');
    await pick('evening',0);
    check(!await t.innerText('#liberty-results'),'stale results');
    for (const [i,count] of [6,8,10].entries()) {
      await pick('capacity',i);
      await pick('evening',i);
      await t.click('#liberty-lab button');
      const body = await t.innerText('#liberty-results');
      check(body.includes('Correct.') && body.includes('Evening chance '+(count-6)+'/6') && body.includes(count+'/12 chance'),'chances '+i);
      await fit();
    }
    await record('#liberty-results','places',['4 evening places','10/12 chance','2 people']);
    await go('Check your reasoning',4);
    for (const [j,k] of [1,2,1,0,2].entries()) await pick('q'+j,k);
    await t.fill('#liberty-quiz textarea','   ');
    await t.click('#liberty-quiz button');
    check(!await t.innerText('#liberty-feedback'),'blank evidence');
    const note = 'Article 27 concerns cultural participation. The draw offers 8/12 to each. Confirmation is delayed.';
    await t.fill('#liberty-quiz textarea',note);
    await t.click('#liberty-quiz button');
    const result = await t.innerText('#liberty-feedback');
    check(result.includes('4/5') && result.includes('The published priority rule'),'feedback');
    await pick('q0',0);
    check(!await t.innerText('#liberty-feedback'),'stale feedback');
    await t.click('#liberty-quiz button');
    await fit();
    await record('#liberty-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#liberty-quiz textarea','Revised');
    check(!await t.innerText('#liberty-feedback'),'stale brief');
    await go('Review liberty and equality',1);
  }
  return 'PO102-M1 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyLiberty};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyLiberty(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
