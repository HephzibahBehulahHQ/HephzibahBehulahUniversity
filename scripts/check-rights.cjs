async function verifyRights(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO105-M2 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO105/PO105-M2-L'+i);
    check(t.url().endsWith('#/lesson/PO105/PO105-M2-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="fair-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO105-M2-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(body.includes('https://legal.un.org/unjuridicalyearbook/pdfs/english/by_volume/1966/chpIV.pdf#page=20'),'alternate source in download');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO105');
    await go('Start module 2',1);
    check(await t.locator('article a[href="https://legal.un.org/unjuridicalyearbook/pdfs/english/by_volume/1966/chpIV.pdf#page=20"]').count()===1,'alternate source');
    check((await t.innerText('article.lesson')).includes('United Nations, International Covenant on Civil and Political Rights (1966), Article 14, PDF'),'source');
    check(await t.locator('article a[href*="www.ohchr.org"]').first().getAttribute('href')==='https://www.ohchr.org/sites/default/files/ccpr.pdf','primary source');
    await t.locator('#fair-scope summary').press('Enter');
    check(await t.locator('#fair-scope p').isVisible(),'source reveal');
    await go('Test the hearing record',2);
    await t.locator('#fair-count summary').press('Enter');
    check(await t.locator('#fair-count p').isVisible(),'keyboard reveal');
    await go('Classify six claims',3);
    await t.click('#fair-lab button');
    check(!await t.innerText('#fair-results'),'empty lab');
    for (const [j,k] of [0,1,0,0,2,1].entries()) await pick('claim'+j,k);
    await t.click('#fair-lab button');
    const lab = await t.innerText('#fair-results');
    check(lab.includes('5/6 statements') && lab.includes('Answer — Unresolved on this file'),'wrong record');
    await pick('claim2',2);
    check(!await t.innerText('#fair-results'),'stale results');
    await t.click('#fair-lab button');
    await fit();
    await record('#fair-results','statements',['6/6 statements','Alder','The entry names both the date and the language.']);
    await go('Check your reasoning',4);
    const extension = t.locator('#fair-extension');
    check((await extension.innerText()).includes('Interpreter booked for 10 June'),'different hearing evidence');
    await extension.locator('summary').press('Enter');
    const reasoning = extension.locator('details p');
    check(await reasoning.isVisible() && (await reasoning.innerText()).includes('delivery of interpretation unresolved'),'revised finding');
    await fit();
    for (const [j,k] of [2,0,2,1,0].entries()) await pick('q'+j,k);
    await t.fill('#fair-quiz textarea','   ');
    await t.click('#fair-quiz button');
    check(!await t.innerText('#fair-feedback'),'blank evidence');
    const note = 'Alder · Notice in B differs from hearing access in A. Seven days alone cannot establish adequate preparation.';
    await t.fill('#fair-quiz textarea',note);
    await t.click('#fair-quiz button');
    const result = await t.innerText('#fair-feedback');
    check(result.includes('4/5') && result.includes('Answer — Article 14(3)(a)'),'feedback');
    await pick('q0',1);
    check(!await t.innerText('#fair-feedback'),'stale feedback');
    await t.click('#fair-quiz button');
    await fit();
    await record('#fair-feedback','answers',['5/5 choices','Unscored brief',note,'Interpreter booked for 10 June','https://www.ohchr.org/sites/default/files/ccpr.pdf']);
    await t.fill('#fair-quiz textarea','Revised');
    check(!await t.innerText('#fair-feedback'),'stale brief');
    await go('Review the safeguards',1);
  }
  return 'PO105-M2 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyRights};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyRights(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
