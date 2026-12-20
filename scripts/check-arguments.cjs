async function verifyArguments(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO102-M4 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO102/PO102-M4-L'+i);
    check(t.url().endsWith('#/lesson/PO102/PO102-M4-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="arg-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO102-M4-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO102');
    await go('Start module 4',1);
    check((await t.innerText('article.lesson')).includes('Argument and Argumentation'),'source');
    check(await t.locator('article a[href*="plato.stanford.edu"]').first().getAttribute('href')==='https://plato.stanford.edu/entries/argument/','argument source');
    await t.locator('#arg-scope summary').press('Enter');
    check(await t.locator('#arg-scope p').isVisible(),'source reveal');
    await go('Compare the sessions',2);
    await t.locator('#arg-count summary').press('Enter');
    check(await t.locator('#arg-count p').isVisible(),'keyboard reveal');
    await go('Map six statements',3);
    await t.click('#arg-lab button');
    check(!await t.innerText('#arg-results'),'empty lab');
    for (const [j,k] of [0,2,0,0,1,2].entries()) await pick('claim'+j,k);
    await t.click('#arg-lab button');
    const lab = await t.innerText('#arg-results');
    check(lab.includes('5/6 statements') && lab.includes('Answer — Value judgment'),'wrong record');
    await pick('claim2',1);
    check(!await t.innerText('#arg-results'),'stale results');
    await t.click('#arg-lab button');
    await fit();
    await record('#arg-results','statements',['6/6 statements','Harbour','relative importance']);
    await go('Check your reasoning',4);
    for (const [j,k] of [1,2,1,0,2].entries()) await pick('q'+j,k);
    await t.fill('#arg-quiz textarea','   ');
    await t.click('#arg-quiz button');
    check(!await t.innerText('#arg-feedback'),'blank evidence');
    const note = 'The Harbour log shows 9 visits per evening session. Test comparable weeks because exams may explain demand.';
    await t.fill('#arg-quiz textarea',note);
    await t.click('#arg-quiz button');
    const result = await t.innerText('#arg-feedback');
    check(result.includes('4/5') && result.includes('Nine visits'),'feedback');
    await pick('q0',0);
    check(!await t.innerText('#arg-feedback'),'stale feedback');
    await t.click('#arg-quiz button');
    await fit();
    await record('#arg-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#arg-quiz textarea','Revised');
    check(!await t.innerText('#arg-feedback'),'stale brief');
    await go('Review the argument map',1);
  }
  return 'PO102-M4 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyArguments};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyArguments(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
