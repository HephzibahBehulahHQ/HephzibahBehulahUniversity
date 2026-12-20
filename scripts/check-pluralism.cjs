async function verifyPluralism(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO202-M1 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO202/PO202-M1-L'+i);
    check(t.url().endsWith('#/lesson/PO202/PO202-M1-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="plural-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO202-M1-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO202');
    await go('Start module 1',1);
    check((await t.innerText('article.lesson')).includes('Value Pluralism'),'source');
    check(await t.locator('article a[href*="plato.stanford.edu"]').first().getAttribute('href')==='https://plato.stanford.edu/entries/value-pluralism/','value source');
    await t.locator('#plural-scope summary').press('Enter');
    check(await t.locator('#plural-scope p').isVisible(),'source reveal');
    await go('Count the pairs',2);
    await t.locator('#plural-total summary').press('Enter');
    check(await t.locator('#plural-total p').isVisible(),'keyboard reveal');
    await go('Change the voting order',3);
    await t.click('#plural-lab button');
    check(!await t.innerText('#plural-results'),'empty lab');
    await pick('pair',0);
    await pick('last',0);
    await t.click('#plural-lab button');
    check((await t.innerText('#plural-results')).includes('Review the group'),'wrong prediction');
    await pick('last',2);
    check(!await t.innerText('#plural-results'),'stale results');
    for (const [i,final] of ['A 4 · C 5','B 3 · A 6','C 2 · B 7'].entries()) {
      await pick('pair',i);
      await pick('last',[2,0,1][i]);
      await t.click('#plural-lab button');
      const body = await t.innerText('#plural-results');
      check(body.includes('Correct.') && body.includes('Final vote · '+final),'tally '+i);
      await fit();
    }
    await record('#plural-results','votes',['C 5 · A 4','B wins','Social Choice Theory']);
    await go('Check your reasoning',4);
    for (const [j,k] of [1,2,1,0,2].entries()) await pick('q'+j,k);
    await t.fill('#plural-quiz textarea','   ');
    await t.click('#plural-quiz button');
    check(!await t.innerText('#plural-feedback'),'blank evidence');
    const note = 'Harbour panel · A beats B 6 to 3, yet C wins the last round. Rankings omit intensity.';
    await t.fill('#plural-quiz textarea',note);
    await t.click('#plural-quiz button');
    const result = await t.innerText('#plural-feedback');
    check(result.includes('4/5') && result.includes('The quoted cost'),'feedback');
    await pick('q0',0);
    check(!await t.innerText('#plural-feedback'),'stale feedback');
    await t.click('#plural-quiz button');
    await fit();
    await record('#plural-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#plural-quiz textarea','Revised');
    check(!await t.innerText('#plural-feedback'),'stale brief');
    await go('Review disagreement',1);
  }
  return 'PO202-M1 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyPluralism};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyPluralism(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
