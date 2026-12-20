async function verifyNegotiation(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO204-M3 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO204/PO204-M3-L'+i);
    check(t.url().endsWith('#/lesson/PO204/PO204-M3-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="nego-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO204-M3-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO204');
    await go('Start module 3',1);
    check((await t.innerText('article.lesson')).includes('Harvard Law School Program on Negotiation, What Is Distributive Negotiation?'),'source');
    check(await t.locator('article a[href*="www.pon.harvard.edu"]').first().getAttribute('href')==='https://www.pon.harvard.edu/daily/negotiation-skills-daily/what-is-distributive-negotiation/','primary source');
    await t.locator('#nego-scope summary').press('Enter');
    check(await t.locator('#nego-scope p').isVisible(),'source reveal');
    await go('Bargain over a joint service',2);
    await t.locator('#nego-count summary').press('Enter');
    check(await t.locator('#nego-count p').isVisible(),'keyboard reveal');
    await go('Test six proposed splits',3);
    await t.click('#nego-lab button');
    check(!await t.innerText('#nego-results'),'empty lab');
    for (const [j,k] of [2,0,2,0,2,1].entries()) await pick('claim'+j,k);
    await t.click('#nego-lab button');
    const lab = await t.innerText('#nego-results');
    check(lab.includes('5/6 statements') && lab.includes('Answer — North exceeds its limit'),'wrong record');
    await pick('claim2',1);
    check(!await t.innerText('#nego-results'),'stale results');
    await t.click('#nego-lab button');
    await fit();
    await record('#nego-results','statements',['6/6 statements','North Key and West Key','West would pay five more than its independent cost.']);
    await go('Check your reasoning',4);
    const extension = t.locator('#nego-extension');
    check((await extension.innerText()).includes('Negotiate a lower price'),'independent task');
    await extension.locator('summary').press('Enter');
    const reasoning = extension.locator('details p');
    check(await reasoning.isVisible() && (await reasoning.innerText()).includes('69 to 75'),'independent reasoning');
    await fit();
    for (const [j,k] of [1,1,2,0,1].entries()) await pick('q'+j,k);
    await t.fill('#nego-quiz textarea','   ');
    await t.click('#nego-quiz button');
    check(!await t.innerText('#nego-feedback'),'blank evidence');
    const note = 'North Key can contribute 55 through 75 initially. At 120 there is no feasible split after West’s offer.';
    await t.fill('#nego-quiz textarea',note);
    await t.click('#nego-quiz button');
    const result = await t.innerText('#nego-feedback');
    check(result.includes('4/5') && result.includes('Answer — Obtain the independent service for 65'),'feedback');
    await pick('q0',0);
    check(!await t.innerText('#nego-feedback'),'stale feedback');
    await t.click('#nego-quiz button');
    await fit();
    await record('#nego-feedback','answers',['5/5 choices','Unscored brief',note,'Independent work','109 units']);
    await t.fill('#nego-quiz textarea','Revised');
    check(!await t.innerText('#nego-feedback'),'stale brief');
    await go('Review the bargaining range',1);
  }
  return 'PO204-M3 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyNegotiation};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyNegotiation(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
