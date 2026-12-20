async function verifyDeliberation(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO202-M4 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO202/PO202-M4-L'+i);
    check(t.url().endsWith('#/lesson/PO202/PO202-M4-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="forum-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO202-M4-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO202');
    await go('Start module 4',1);
    check((await t.innerText('article.lesson')).includes('Good practice principles'),'source');
    check(await t.locator('article a[href*="www.oecd.org"]').first().getAttribute('href')==='https://www.oecd.org/content/dam/oecd/en/publications/reports/2020/06/innovative-citizen-participation-and-new-democratic-institutions_11aa2baf/339306da-en.pdf#page=120','OECD source');
    await t.locator('#forum-scope summary').press('Enter');
    check(await t.locator('#forum-scope p').isVisible(),'source reveal');
    await go('Chair the last hour',2);
    await t.locator('#forum-total summary').press('Enter');
    check(await t.locator('#forum-total p').isVisible(),'keyboard reveal');
    await go('Plan the agenda',3);
    await t.click('#forum-lab button');
    check(!await t.innerText('#forum-results'),'empty lab');
    await pick('attend',0);
    await pick('slot',0);
    await t.click('#forum-lab button');
    check((await t.innerText('#forum-results')).includes('48 minutes'),'short agenda');
    await pick('slot',2);
    check(!await t.innerText('#forum-results'),'stale results');
    for (const [i,minutes] of [4,3,2].entries()) {
      await pick('attend',i);
      await pick('slot',2-i);
      await t.click('#forum-lab button');
      const body = await t.innerText('#forum-results');
      check(body.includes('Correct.') && body.includes('Slot · '+minutes+' minutes') && body.includes('totals 60 minutes'),'minutes '+i);
      await fit();
    }
    await record('#forum-results','agenda',['12 participants','24 minutes','2 minutes']);
    await go('Check your reasoning',4);
    for (const [j,k] of [0,0,2,1,0].entries()) await pick('q'+j,k);
    await t.fill('#forum-quiz textarea','   ');
    await t.click('#forum-quiz button');
    check(!await t.innerText('#forum-feedback'),'blank evidence');
    const note = 'Bay Forum · 24 minutes for eight people. Keep dissent in the record. Request a council response.';
    await t.fill('#forum-quiz textarea',note);
    await t.click('#forum-quiz button');
    const result = await t.innerText('#forum-feedback');
    check(result.includes('4/5') && result.includes('The council'),'feedback');
    await pick('q0',1);
    check(!await t.innerText('#forum-feedback'),'stale feedback');
    await t.click('#forum-quiz button');
    await fit();
    await record('#forum-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#forum-quiz textarea','Revised');
    check(!await t.innerText('#forum-feedback'),'stale brief');
    await go('Review deliberation',1);
  }
  return 'PO202-M4 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyDeliberation};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyDeliberation(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
