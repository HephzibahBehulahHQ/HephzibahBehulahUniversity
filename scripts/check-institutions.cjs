async function verifyInstitutions(t) {
  function check(condition, message) {
    if (!condition) throw Error('PO201-M3 · '+message);
  }
  async function fit() {
    check(await t.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'overflow '+t.url());
  }
  async function go(label, i) {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForURL(url=>url.hash==='#/lesson/PO201/PO201-M3-L'+i);
    check(t.url().endsWith('#/lesson/PO201/PO201-M3-L'+i),'destination '+i);
    await t.locator('article.lesson h1').first().waitFor();
    await fit();
  }
  const pick = (name,k)=>t.locator('input[name="checks-'+name+'"]').nth(k).check();
  async function record(panel,kind,expected) {
    const [download] = await Promise.all([t.waitForEvent('download'),t.click(panel+' button')]);
    check(download.suggestedFilename()==='PO201-M3-'+kind+'.txt','filename');
    const stream = await download.createReadStream();
    const chunks = [];
    for await (const chunk of stream) chunks.push(chunk);
    const body = Buffer.concat(chunks).toString('utf8');
    check(expected.every(s=>body.includes(s)),'record contents '+kind);
  }
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/PO201');
    await go('Start module 3',1);
    check((await t.innerText('article.lesson')).includes('Article 121'),'source');
    check(await t.locator('article a[href*="gesetze-im-internet.de"]').first().getAttribute('href')==='https://www.gesetze-im-internet.de/englisch_gg/englisch_gg.html','Basic Law');
    await t.locator('#checks-scope summary').press('Enter');
    check(await t.locator('#checks-scope p').isVisible(),'source reveal');
    await go('Check fifty votes',2);
    await t.locator('#checks-count summary').press('Enter');
    check(await t.locator('#checks-count p').isVisible(),'keyboard reveal');
    await go('Test three chamber sizes',3);
    await t.click('#checks-lab button');
    check(!await t.innerText('#checks-results'),'empty lab');
    await pick('count',0);
    await pick('last',1);
    await t.click('#checks-lab button');
    check((await t.innerText('#checks-results')).includes('Review.'),'wrong prediction');
    await pick('last',0);
    check(!await t.innerText('#checks-results'),'stale results');
    for (const [i,required] of [51,51,52].entries()) {
      await pick('count',i);
      await pick('last',i===2?1:0);
      await t.click('#checks-lab button');
      const body = await t.innerText('#checks-results');
      check(body.includes('Correct.') && body.includes('Required votes · '+required) && body.includes('Absent '+(20+i)),'threshold '+i);
      await fit();
    }
    await record('#checks-results','threshold',['Threshold missed','102 statutory members','Required votes · 52']);
    await go('Check your reasoning',4);
    for (const [j,k] of [0,0,2,1,0].entries()) await pick('q'+j,k);
    await t.fill('#checks-quiz textarea','   ');
    await t.click('#checks-quiz button');
    check(!await t.innerText('#checks-feedback'),'blank evidence');
    const note = 'Article 67 requires a successor. Article 68 permits conditional dissolution. Article 121 uses full membership. 52 of 102.';
    await t.fill('#checks-quiz textarea',note);
    await t.click('#checks-quiz button');
    const result = await t.innerText('#checks-feedback');
    check(result.includes('4/5') && result.includes('The Bundestag must elect'),'feedback');
    await pick('q0',1);
    check(!await t.innerText('#checks-feedback'),'stale feedback');
    await t.click('#checks-quiz button');
    await fit();
    await record('#checks-feedback','answers',['5/5 choices','Unscored brief',note]);
    await t.fill('#checks-quiz textarea','Revised');
    check(!await t.innerText('#checks-feedback'),'stale brief');
    await go('Review both procedures',1);
  }
  return 'PO201-M3 · four lessons, two widths, keyboard, evidence, validation, feedback, retry and text records passed';
}
module.exports={verifyInstitutions};
if(require.main===module){
  const {chromium}=require('playwright-core');
  (async()=>{
    const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
    try{
      const page=await browser.newPage();
      await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
      console.log(await verifyInstitutions(page));
    }finally{await browser.close()}
  })().catch(err=>{console.error(err);process.exitCode=1});
}
