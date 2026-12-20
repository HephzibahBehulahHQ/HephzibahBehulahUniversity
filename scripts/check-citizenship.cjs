async function verifyCitizenship(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO101-M1 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO101/PO101-M1-L'+i);
    check(t.url().endsWith('#/lesson/PO101/PO101-M1-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="civic-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO101-M1-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO101');
    await go('Start module 1',1);
    check((await t.innerText('article.lesson')).includes('Article 19(2)'),'source');
    check(await t.locator('article a[href*="treaties.un.org"]').first().getAttribute('href')==='https://treaties.un.org/doc/Publication/UNTS/Volume%20999/volume-999-I-14668-English.pdf','UN text');
    await t.locator('#civic-scope summary').press('Enter');
    check(await t.locator('#civic-scope p').isVisible(),'source reveal');
    await go('Read Jo’s case',2);
    await t.locator('#civic-jo summary').press('Enter');
    check(await t.locator('#civic-jo p').isVisible(),'keyboard reveal');
    await go('Test six claims',3);
    await t.click('#civic-lab button');
    check(!await t.innerText('#civic-results'),'empty lab');
    for (const [j,k] of [0,1,1,0,2,1].entries()) await pick('claim'+j,k);
    await t.click('#civic-lab button');
    const lab = await t.innerText('#civic-results');
    check(lab.includes('5/6 claims') && lab.includes('Answer — Unresolved'),'unsupported claim');
    await pick('claim2',2);
    check(!await t.innerText('#civic-results'),'stale results');
    await t.click('#civic-lab button');
    await fit();
    await record('#civic-results','claims',['6/6 claims','Larkport','The notice gives no individual entries']);
    await go('Check your reasoning',4);
    for (const [j,k] of [1,2,1,0,2].entries()) await pick('q'+j,k);
    await t.fill('#civic-quiz textarea','   ');
    await t.click('#civic-quiz button');
    check(!await t.innerText('#civic-feedback'),'blank evidence');
    const note = 'Clause A permits Jo to comment. Article 25 addresses citizens. The notice cannot establish citizenship.';
    await t.fill('#civic-quiz textarea',note);
    await t.click('#civic-quiz button');
    const result = await t.innerText('#civic-feedback');
    check(result.includes('4/5') && result.includes('A place of residence'),'feedback');
    await pick('q0',0);
    check(!await t.innerText('#civic-feedback'),'stale feedback');
    await t.click('#civic-quiz button');
    await fit();
    await record('#civic-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#civic-quiz textarea','Revised');
    check(!await t.innerText('#civic-feedback'),'stale brief');
    await go('Revisit the notice',1);
  }
  return 'PO101-M1 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyCitizenship};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyCitizenship(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
