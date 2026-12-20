async function verifyLeadership(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO202-M3 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO202/PO202-M3-L'+i);
    check(t.url().endsWith('#/lesson/PO202/PO202-M3-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="ethics-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO202-M3-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO202');
    await go('Start module 3',1);
    check((await t.innerText('article.lesson')).includes('The Seven Principles'),'source');
    check(await t.locator('article a[href*="www.gov.uk"]').first().getAttribute('href')==='https://www.gov.uk/government/publications/the-7-principles-of-public-life/the-7-principles-of-public-life--2','UK principles');
    await t.locator('#ethics-scope summary').press('Enter');
    check(await t.locator('#ethics-scope p').isVisible(),'source reveal');
    await go('Check the grant decision',2);
    await t.locator('#ethics-count summary').press('Enter');
    check(await t.locator('#ethics-count p').isVisible(),'keyboard reveal');
    await go('Sort six actions',3);
    await t.click('#ethics-lab button');
    check(!await t.innerText('#ethics-results'),'empty lab');
    for (const [j,k] of [0,1,1,1,0,2].entries()) await pick('claim'+j,k);
    await t.click('#ethics-lab button');
    const lab = await t.innerText('#ethics-results');
    check(lab.includes('5/6 actions') && lab.includes('Answer — Explain or review the outcome'),'wrong record');
    await pick('claim2',2);
    check(!await t.innerText('#ethics-results'),'stale results');
    await t.click('#ethics-lab button');
    await fit();
    await record('#ethics-results','actions',['6/6 actions','Bay Arts Fund','summary lets the public']);
    await go('Check your reasoning',4);
    for (const [j,k] of [0,0,2,1,0].entries()) await pick('q'+j,k);
    await t.fill('#ethics-quiz textarea','   ');
    await t.click('#ethics-quiz button');
    check(!await t.innerText('#ethics-feedback'),'blank evidence');
    const note = 'The Bay policy requires withdrawal. B wins 85 to 83. Integrity calls for addressing the connection.';
    await t.fill('#ethics-quiz textarea',note);
    await t.click('#ethics-quiz button');
    const result = await t.innerText('#ethics-feedback');
    check(result.includes('4/5') && result.includes('A conflict risk'),'feedback');
    await pick('q0',1);
    check(!await t.innerText('#ethics-feedback'),'stale feedback');
    await t.click('#ethics-quiz button');
    await fit();
    await record('#ethics-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#ethics-quiz textarea','Revised');
    check(!await t.innerText('#ethics-feedback'),'stale brief');
    await go('Review public ethics',1);
  }
  return 'PO202-M3 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyLeadership};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyLeadership(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
