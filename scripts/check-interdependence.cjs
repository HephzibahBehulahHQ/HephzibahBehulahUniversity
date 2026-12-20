async function verifyInterdependence(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO104-M3 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO104/PO104-M3-L'+i);
    check(t.url().endsWith('#/lesson/PO104/PO104-M3-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="trade-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO104-M3-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO104');
    await go('Start module 3',1);
    check((await t.innerText('article.lesson')).includes('OECD, Supply chain interdependencies'),'source');
    check(await t.locator('article a[href*="www.oecd.org"]').first().getAttribute('href')==='https://www.oecd.org/en/topics/supply-chain-interdependencies.html','primary source');
    await t.locator('#trade-scope summary').press('Enter');
    check(await t.locator('#trade-scope p').isVisible(),'source reveal');
    await go('Read both ledgers',2);
    await t.locator('#trade-count summary').press('Enter');
    check(await t.locator('#trade-count p').isVisible(),'keyboard reveal');
    await go('Choose the denominator',3);
    await t.click('#trade-lab button');
    check(!await t.innerText('#trade-results'),'empty lab');
    for (const [j,k] of [0,2,2,0,1,2].entries()) await pick('claim'+j,k);
    await t.click('#trade-lab button');
    const lab = await t.innerText('#trade-results');
    check(lab.includes('5/6 statements') && lab.includes('Answer — Share of domestic use'),'wrong record');
    await pick('claim2',1);
    check(!await t.innerText('#trade-results'),'stale results');
    await t.click('#trade-lab button');
    await fit();
    await record('#trade-results','statements',['6/6 statements','Loom Bay','Only purchases from abroad enter this denominator.']);
    await go('Check your reasoning',4);
    for (const [j,k] of [0,0,1,2,0].entries()) await pick('q'+j,k);
    await t.fill('#trade-quiz textarea','   ');
    await t.click('#trade-quiz button');
    check(!await t.innerText('#trade-feedback'),'blank evidence');
    const note = 'Loom Bay buys 75% of its thread imports from Reed Port. The shock leaves an 18-spool gap.';
    await t.fill('#trade-quiz textarea',note);
    await t.click('#trade-quiz button');
    const result = await t.innerText('#trade-feedback');
    check(result.includes('4/5') && result.includes('Answer — 75%'),'feedback');
    await pick('q0',2);
    check(!await t.innerText('#trade-feedback'),'stale feedback');
    await t.click('#trade-quiz button');
    await fit();
    await record('#trade-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#trade-quiz textarea','Revised');
    check(!await t.innerText('#trade-feedback'),'stale brief');
    await go('Review the shipment',1);
  }
  return 'PO104-M3 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyInterdependence};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyInterdependence(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
