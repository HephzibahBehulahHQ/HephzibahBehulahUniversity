async function verifyBranches(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO101-M2 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO101/PO101-M2-L'+i);
    check(t.url().endsWith('#/lesson/PO101/PO101-M2-L'+i),'destination '+i);
    await t.locator(i===1?'#branch-scope':'article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="branch-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO101-M2-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO101');
    await go('Start module 2',1);
    await t.locator('article video').first().waitFor({state:'attached'});
    check((await t.innerText('article.lesson')).includes('Article 20(2)'),'source');
    check(await t.locator('article a[href*="gesetze-im-internet.de"]').first().getAttribute('href')==='https://www.gesetze-im-internet.de/englisch_gg/englisch_gg.html','Basic Law');
    await t.locator('#branch-scope summary').press('Enter');
    check(await t.locator('#branch-scope p').isVisible(),'source reveal');
    await go('Read the certificate case',2);
    await t.locator('#branch-date summary').press('Enter');
    check(await t.locator('#branch-date p').isVisible(),'keyboard reveal');
    await go('Sort six actions',3);
    await t.click('#branch-lab button');
    check(!await t.innerText('#branch-results'),'empty lab');
    for (const [j,k] of [0,1,1,0,2,1].entries()) await pick('claim'+j,k);
    await t.click('#branch-lab button');
    const lab = await t.innerText('#branch-results');
    check(lab.includes('5/6 actions') && lab.includes('Answer — Judicial'),'function');
    await pick('claim2',2);
    check(!await t.innerText('#branch-results'),'stale results');
    await t.click('#branch-lab button');
    await fit();
    await record('#branch-results','actions',['6/6 actions','Basic Law','The Länder are participating']);
    await go('Check your reasoning',4);
    for (const [j,k] of [1,2,1,0,2].entries()) await pick('q'+j,k);
    await t.fill('#branch-quiz textarea','   ');
    await t.click('#branch-quiz button');
    check(!await t.innerText('#branch-feedback'),'blank evidence');
    const note = 'Article 83 · The Land office applies the act. The Bundestag votes on the bill. The refusal reasons remain unknown.';
    await t.fill('#branch-quiz textarea',note);
    await t.click('#branch-quiz button');
    const result = await t.innerText('#branch-feedback');
    check(result.includes('4/5') && result.includes('The chamber has received'),'feedback');
    await pick('q0',0);
    check(!await t.innerText('#branch-feedback'),'stale feedback');
    await t.click('#branch-quiz button');
    await fit();
    await record('#branch-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#branch-quiz textarea','Revised');
    check(!await t.innerText('#branch-feedback'),'stale brief');
    await go('Revisit the bill',1);
  }
  return 'PO101-M2 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyBranches};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyBranches(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
