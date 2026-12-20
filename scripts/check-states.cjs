async function verifyStates(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO104-M1 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO104/PO104-M1-L'+i);
    check(t.url().endsWith('#/lesson/PO104/PO104-M1-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="state-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO104-M1-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO104');
    await go('Start module 1',1);
    check((await t.innerText('article.lesson')).includes('United Nations Charter'),'source');
    check(await t.locator('article a[href*="legal.un.org"]').first().getAttribute('href')==='https://legal.un.org/repertory/art4.shtml','Charter source');
    await t.locator('#state-scope summary').press('Enter');
    check(await t.locator('#state-scope p').isVisible(),'source reveal');
    await go('Check a premature headline',2);
    await t.locator('#state-count summary').press('Enter');
    check(await t.locator('#state-count p').isVisible(),'keyboard reveal');
    await go('Assign the roles',3);
    await t.click('#state-lab button');
    check(!await t.innerText('#state-results'),'empty lab');
    for (const [j,k] of [0,2,0,0,1,2].entries()) await pick('claim'+j,k);
    await t.click('#state-lab button');
    const lab = await t.innerText('#state-results');
    check(lab.includes('5/6 statements') && lab.includes('Answer — Security Council'),'wrong record');
    await pick('claim2',1);
    check(!await t.innerText('#state-results'),'stale results');
    await t.click('#state-lab button');
    await fit();
    await record('#state-results','statements',['6/6 statements','Orin Reach','Council recommendation']);
    await go('Check your reasoning',4);
    for (const [j,k] of [1,2,1,0,2].entries()) await pick('q'+j,k);
    await t.fill('#state-quiz textarea','   ');
    await t.click('#state-quiz button');
    check(!await t.innerText('#state-feedback'),'blank evidence');
    const note = 'Orin Reach still needs the Assembly decision. 100 yes votes out of 150 would suffice.';
    await t.fill('#state-quiz textarea',note);
    await t.click('#state-quiz button');
    const result = await t.innerText('#state-feedback');
    check(result.includes('4/5') && result.includes('Answer — Orin Reach'),'feedback');
    await pick('q0',0);
    check(!await t.innerText('#state-feedback'),'stale feedback');
    await t.click('#state-quiz button');
    await fit();
    await record('#state-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#state-quiz textarea','Revised');
    check(!await t.innerText('#state-feedback'),'stale brief');
    await go('Review the actors',1);
  }
  return 'PO104-M1 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyStates};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyStates(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
