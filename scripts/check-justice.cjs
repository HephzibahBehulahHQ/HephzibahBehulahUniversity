async function verifyJustice(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO102-M3 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO102/PO102-M3-L'+i);
    check(t.url().endsWith('#/lesson/PO102/PO102-M3-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="justice-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO102-M3-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO102');
    await go('Start module 3',1);
    check((await t.innerText('article.lesson')).includes('Article 26'),'source');
    check(await t.locator('article a[href*="www.un.org"]').first().getAttribute('href')==='https://www.un.org/en/about-us/universal-declaration-of-human-rights','UN text');
    await t.locator('#justice-scope summary').press('Enter');
    check(await t.locator('#justice-scope p').isVisible(),'source reveal');
    await go('Check the missing form',2);
    await t.locator('#justice-total summary').press('Enter');
    check(await t.locator('#justice-total p').isVisible(),'keyboard reveal');
    await go('Calculate the shares',3);
    await t.click('#justice-lab button');
    check(!await t.innerText('#justice-results'),'empty lab');
    await pick('capacity',0);
    await pick('north',1);
    await t.click('#justice-lab button');
    check((await t.innerText('#justice-results')).includes('Review.'),'wrong prediction');
    await pick('north',0);
    check(!await t.innerText('#justice-results'),'stale results');
    for (const [i,count] of [6,9,12].entries()) {
      await pick('capacity',i);
      await pick('north',i);
      await t.click('#justice-lab button');
      const body = await t.innerText('#justice-results');
      check(body.includes('Correct.') && body.includes('North · '+(count*2/3)+' devices') && body.includes((count*100/12)+'%'),'chances '+i);
      await fit();
    }
    await record('#justice-results','shares',['8 devices for 8','4 devices for 4','100%']);
    await go('Check your reasoning',4);
    for (const [j,k] of [0,0,2,1,0].entries()) await pick('q'+j,k);
    await t.fill('#justice-quiz textarea','   ');
    await t.click('#justice-quiz button');
    check(!await t.innerText('#justice-feedback'),'blank evidence');
    const note = 'Restore the form. Article 26 concerns education. The 6/8 chance gives no guarantee.';
    await t.fill('#justice-quiz textarea',note);
    await t.click('#justice-quiz button');
    const result = await t.innerText('#justice-feedback');
    check(result.includes('4/5') && result.includes('Inclusion in the allocation process'),'feedback');
    await pick('q0',1);
    check(!await t.innerText('#justice-feedback'),'stale feedback');
    await t.click('#justice-quiz button');
    await fit();
    await record('#justice-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#justice-quiz textarea','Revised');
    check(!await t.innerText('#justice-feedback'),'stale brief');
    await go('Review justice and rights',1);
  }
  return 'PO102-M3 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyJustice};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyJustice(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
