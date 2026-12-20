async function verifyPublicServices(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO101-M3 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO101/PO101-M3-L'+i);
    check(t.url().endsWith('#/lesson/PO101/PO101-M3-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="service-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO101-M3-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO101');
    await go('Start module 3',1);
    check((await t.innerText('article.lesson')).includes('indicator 11.2.1'),'source');
    check(await t.locator('article a[href*="sdgs.un.org"]').first().getAttribute('href')==='https://sdgs.un.org/goals/goal11','UN text');
    await t.locator('#service-scope summary').press('Enter');
    check(await t.locator('#service-scope p').isVisible(),'source reveal');
    await go('Check the town total',2);
    await t.locator('#service-total summary').press('Enter');
    check(await t.locator('#service-total p').isVisible(),'keyboard reveal');
    await go('Restore two trips',3);
    await t.click('#service-lab button');
    check(!await t.innerText('#service-results'),'empty lab');
    await pick('east',0);
    await pick('rate',0);
    await t.click('#service-lab button');
    check((await t.innerText('#service-results')).includes('Review.'),'wrong prediction');
    await pick('rate',1);
    check(!await t.innerText('#service-results'),'stale results');
    for (const [i,gap] of [10,25,40].entries()) {
      await pick('east',i);
      await t.click('#service-lab button');
      const body = await t.innerText('#service-results');
      check(body.includes('Correct.') && body.includes('Gap · '+gap+' percentage points') && body.includes('26/30 = 86.7%'),'rates '+i);
      await fit();
    }
    await record('#service-results','routes',['East · 20/20','West · 6/10','86.7%']);
    await go('Check your reasoning',4);
    for (const [j,k] of [1,2,1,0,2].entries()) await pick('q'+j,k);
    await t.fill('#service-quiz textarea','   ');
    await t.click('#service-quiz button');
    check(!await t.innerText('#service-feedback'),'blank evidence');
    const note = 'Larkport 24/30 = 80%. Two trips for West reduce the gap most. UN target 11.2 needs additional access evidence.';
    await t.fill('#service-quiz textarea',note);
    await t.click('#service-quiz button');
    const result = await t.innerText('#service-feedback');
    check(result.includes('4/5') && result.includes('A service output'),'feedback');
    await pick('q0',0);
    check(!await t.innerText('#service-feedback'),'stale feedback');
    await t.click('#service-quiz button');
    await fit();
    await record('#service-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#service-quiz textarea','Revised');
    check(!await t.innerText('#service-feedback'),'stale brief');
    await go('Revisit service delivery',1);
  }
  return 'PO101-M3 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyPublicServices};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyPublicServices(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
