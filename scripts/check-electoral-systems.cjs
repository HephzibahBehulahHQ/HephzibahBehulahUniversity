async function verifyElectoral(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO201-M1 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO201/PO201-M1-L'+i);
    check(t.url().endsWith('#/lesson/PO201/PO201-M1-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="seat-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO201-M1-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO201');
    await go('Start module 1',1);
    check((await t.innerText('article.lesson')).includes('district magnitude'),'source');
    check(await t.locator('article a[href*="www.parliament.uk"]').first().getAttribute('href')==='https://www.parliament.uk/about/how/elections-and-voting/voting-systems/','UK source');
    await t.locator('#seat-scope summary').press('Enter');
    check(await t.locator('#seat-scope p').isVisible(),'source reveal');
    await go('Count the votes twice',2);
    await t.locator('#seat-total summary').press('Enter');
    const rounds = t.locator('#seat-total ol > li');
    check(await t.locator('#seat-total ol').isVisible() && await rounds.count()===3,'keyboard reveal');
    for (const [j,expected] of ['B leads with 127','A wins','C wins'].entries()) {
      check(await rounds.nth(j).isVisible() && (await rounds.nth(j).innerText()).includes(expected),'round '+(j+1));
    }
    await go('Add list seats',3);
    await t.click('#seat-lab button');
    check(!await t.innerText('#seat-results'),'empty lab');
    await pick('count',0);
    await pick('last',0);
    await t.click('#seat-lab button');
    check((await t.innerText('#seat-results')).includes('Review the last divisors'),'wrong prediction');
    await pick('last',2);
    check(!await t.innerText('#seat-results'),'stale results');
    for (const [i,seats] of ['A 1, B 1, C 1','A 1, B 2, C 1','A 2, B 2, C 1'].entries()) {
      await pick('count',i);
      await pick('last',2-i);
      await t.click('#seat-lab button');
      const body = await t.innerText('#seat-results');
      check(body.includes('Correct.') && body.includes(seats),'allocation '+i);
      await fit();
    }
    await record('#seat-results','seats',['Seat 5','A 2, B 2, C 1','Winner A']);
    await go('Check your reasoning',4);
    for (const [j,k] of [1,2,1,0,2].entries()) await pick('q'+j,k);
    await t.fill('#seat-quiz textarea','   ');
    await t.click('#seat-quiz button');
    check(!await t.innerText('#seat-feedback'),'blank evidence');
    const note = 'UK plurality gives A two districts. The EPRS method gives each list one seat. Voter responses remain unknown.';
    await t.fill('#seat-quiz textarea',note);
    await t.click('#seat-quiz button');
    const result = await t.innerText('#seat-feedback');
    check(result.includes('4/5') && result.includes('Its 42 votes exceed'),'feedback');
    await pick('q0',0);
    check(!await t.innerText('#seat-feedback'),'stale feedback');
    await t.click('#seat-quiz button');
    await fit();
    await record('#seat-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#seat-quiz textarea','Revised');
    check(!await t.innerText('#seat-feedback'),'stale brief');
    await go('Review the methods',1);
  }
  return 'PO201-M1 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyElectoral};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyElectoral(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
