async function verifyReform(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO204-M4 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO204/PO204-M4-L'+i);
    check(t.url().endsWith('#/lesson/PO204/PO204-M4-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="refm-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO204-M4-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO204');
    await go('Start module 4',1);
    check((await t.innerText('article.lesson')).includes('United Nations Charter, Article 108, UN Repertory'),'source');
    check(await t.locator('article a[href*="legal.un.org"]').first().getAttribute('href')==='https://legal.un.org/repertory/art108_109.shtml','primary source');
    await t.locator('#refm-scope summary').press('Enter');
    check(await t.locator('#refm-scope p').isVisible(),'source reveal');
    await go('Test the amendment route',2);
    await t.locator('#refm-count summary').press('Enter');
    check(await t.locator('#refm-count p').isVisible(),'keyboard reveal');
    await go('Classify six reform records',3);
    await t.click('#refm-lab button');
    check(!await t.innerText('#refm-results'),'empty lab');
    for (const [j,k] of [0,1,0,1,0,2].entries()) await pick('claim'+j,k);
    await t.click('#refm-lab button');
    const lab = await t.innerText('#refm-results');
    check(lab.includes('5/6 statements') && lab.includes('Answer — In force under Forum rules'),'wrong record');
    await pick('claim2',2);
    check(!await t.innerText('#refm-results'),'stale results');
    await t.click('#refm-lab button');
    await fit();
    await record('#refm-results','statements',['6/6 statements','Delta Forum','The rule counts all 31 members in the denominator.']);
    await go('Check your reasoning',4);
    check((await t.innerText('article.lesson')).includes('24 ratifications, including three of the four founders'),'assessment tally');
    const extension = t.locator('#refm-extension');
    check((await extension.innerText()).includes('Portfolio · Source-based diplomatic case study and negotiation reflection'),'independent task');
    await extension.locator('summary').press('Enter');
    const reasoning = extension.locator('details p');
    check(await reasoning.isVisible() && (await reasoning.innerText()).includes('rate is undefined'),'independent reasoning');
    await fit();
    for (const [j,k] of [2,2,0,1,2].entries()) await pick('q'+j,k);
    await t.fill('#refm-quiz textarea','   ');
    await t.click('#refm-quiz button');
    check(!await t.innerText('#refm-feedback'),'blank evidence');
    const note = 'Delta Forum · At least 21 are needed at each stage. Check all four founders at ratification.';
    await t.fill('#refm-quiz textarea',note);
    await t.click('#refm-quiz button');
    const result = await t.innerText('#refm-feedback');
    check(result.includes('4/5') && result.includes('Answer — 21'),'feedback');
    await pick('q0',1);
    check(!await t.innerText('#refm-feedback'),'stale feedback');
    await t.click('#refm-quiz button');
    await fit();
    await record('#refm-feedback','answers',['5/5 choices','Unscored brief',note,'Independent work','the priorities of two delegations']);
    await t.fill('#refm-quiz textarea','Revised');
    check(!await t.innerText('#refm-feedback'),'stale brief');
    await go('Review the amendment rule',1);
  }
  return 'PO204-M4 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyReform};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyReform(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
