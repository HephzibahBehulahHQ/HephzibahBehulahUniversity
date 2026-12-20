async function verifyHumanSecurity(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO204-M1 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO204/PO204-M1-L'+i);
    check(t.url().endsWith('#/lesson/PO204/PO204-M1-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="hsec-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO204-M1-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO204');
    await go('Start module 1',1);
    check((await t.innerText('article.lesson')).includes('UN General Assembly resolution 66/290 on human security (2012), paragraph 3'),'source');
    check(await t.locator('article a[href*="mandates.un.org"]').first().getAttribute('href')==='https://mandates.un.org/mandate/A/RES/66/290?subject=Human+Security','primary source');
    await t.locator('#hsec-scope summary').press('Enter');
    check(await t.locator('#hsec-scope p').isVisible(),'source reveal');
    await go('Compare stall offers and access',2);
    await t.locator('#hsec-count summary').press('Enter');
    check(await t.locator('#hsec-count p').isVisible(),'keyboard reveal');
    await go('Distinguish the three functions',3);
    await t.click('#hsec-lab button');
    check(!await t.innerText('#hsec-results'),'empty lab');
    for (const [j,k] of [0,1,0,1,0,2].entries()) await pick('claim'+j,k);
    await t.click('#hsec-lab button');
    const lab = await t.innerText('#hsec-results');
    check(lab.includes('5/6 statements') && lab.includes('Answer — Decision power for workers'),'wrong record');
    await pick('claim2',2);
    check(!await t.innerText('#hsec-results'),'stale results');
    await t.click('#hsec-lab button');
    await fit();
    await record('#hsec-results','statements',['6/6 statements','Sun Yard','This documents a reported expectation.']);
    await go('Check your reasoning',4);
    check((await t.innerText('article.lesson')).includes('exactly one primary travel mode'),'survey definition');
    const extension = t.locator('#hsec-extension');
    check((await extension.innerText()).includes('Compare expectations with arrivals'),'independent task');
    await extension.locator('summary').press('Enter');
    const reasoning = extension.locator('details p');
    check(await reasoning.isVisible() && (await reasoning.innerText()).includes('81.25%'),'independent reasoning');
    await fit();
    for (const [j,k] of [2,0,2,1,2].entries()) await pick('q'+j,k);
    await t.fill('#hsec-quiz textarea','   ');
    await t.click('#hsec-quiz button');
    check(!await t.innerText('#hsec-feedback'),'blank evidence');
    const note = 'Sun Yard · 90% versus 40% expected access. Count actual arrivals before drawing income conclusions.';
    await t.fill('#hsec-quiz textarea',note);
    await t.click('#hsec-quiz button');
    const result = await t.innerText('#hsec-feedback');
    check(result.includes('4/5') && result.includes('Answer — 62'),'feedback');
    await pick('q0',1);
    check(!await t.innerText('#hsec-feedback'),'stale feedback');
    await t.click('#hsec-quiz button');
    await fit();
    await record('#hsec-feedback','answers',['5/5 choices','Unscored brief',note,'Independent work','51 of the original 60 cart users']);
    await t.fill('#hsec-quiz textarea','Revised');
    check(!await t.innerText('#hsec-feedback'),'stale brief');
    await go('Review the human impact',1);
  }
  return 'PO204-M1 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyHumanSecurity};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyHumanSecurity(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
