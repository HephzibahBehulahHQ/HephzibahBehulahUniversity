async function verifySafeguardingStudy(t) {
  const check = (v,m) => { if (!v) throw Error(m); };
  const fit = async () => check(await t.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('.lesson, #evs-study fieldset, #evs-feedback')].every(e=>e.scrollWidth<=e.clientWidth+1)
  ), 'Overflow on '+t.url());
  const go = async (label,n) => {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForFunction(i=>location.hash==='#/lesson/EV104/EV104-M3-L'+i,n);
    await t.locator('article h1').first().waitFor();
    await fit();
  };
  const pick = async (j,k) => t.locator('#evs-study input[name="evs-q'+j+'"]').nth(k).check();
  const fill = async answers => { for (const [j,k] of answers.entries()) await pick(j,k); };
  const submit = async () => t.locator('#evs-study button').click();
  const feedback = async () => t.innerText('#evs-feedback');
  const save = async name => {
    const [download] = await Promise.all([t.waitForEvent('download'), t.click('#evs-save')]);
    check(download.suggestedFilename()==='EV104-M3-'+name+'.txt' && !await download.failure(), 'Download '+name);
    const stream = await download.createReadStream();
    let content = '';
    stream.setEncoding('utf8');
    for await (const chunk of stream) content += chunk;
    check(content.includes('NSPCC Learning') && content.includes('No credit') &&
      content.includes('EV104-M3-L'+(name==='assessment'?4:3)) && content.includes(name==='assessment'?'5/5':'6/6'), 'Record metadata');
    if(name==='assessment') check(content.includes('Check reporting') && content.includes('Unscored review priority'), 'Record evidence');
  };
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/EV104');
    await go('Start the safeguarding study',1);
    await t.locator('#evs-open').waitFor({state:'attached'});
    check(await t.locator('#evs-open a').count()===3 && await t.locator('article video').count()===0,'Three sources without film');
    await t.locator('#evs-open summary').press('Enter');
    check((await t.innerText('#evs-open details[open]')).includes('999'),'Opening reveal');
    await go('Follow the fictional case',2);
    const summary=t.locator('#evs-case summary').nth(2);
    await summary.press('Enter');
    check((await t.locator('#evs-case details[open]').innerText()).includes('local council'),'Keyboard reveal');
    await fit();
    await go('Sort the responses',3);
    await submit();
    check(!await feedback(),'Incomplete classification');
    await fill([0,0,1,2,0,2]);
    await submit();
    check((await feedback()).includes('5/6') && (await feedback()).includes('A private promise'),'Practice explanation');
    await fit();
    await pick(1,2);
    check(!await feedback(),'Stale practice');
    await submit();
    check((await feedback()).includes('6/6'),'Practice revision');
    await save('practice');
    await go('Take the safeguarding assessment',4);
    await fill([1,2,1,1,2]);
    check(await t.locator('#evs-study textarea, #evs-study input:not([type=radio])').count()===0,'No free text');
    await submit();
    check(!await feedback(),'Missing priority');
    const note='Check reporting';
    await t.selectOption('#evs-study select',{label:note});
    await submit();
    check((await feedback()).includes('4/5') && (await feedback()).includes('Direct contact'),'Assessment explanation');
    await fit();
    await t.click('#evs-retry');
    check(!await feedback() && await t.locator('#evs-study input:checked').count()===0,'Clear choices');
    check(await t.inputValue('#evs-study select')===note,'Keep priority');
    await fill([1,2,0,1,2]);
    await submit();
    check((await feedback()).includes('5/5') && (await feedback()).includes('unscored'),'Assessment retry');
    await save('assessment');
    await t.selectOption('#evs-study select',{label:'Keep records factual'});
    check(!await feedback(),'Stale download after edit');
    await go('Return to the club',1);
  }
  return 'EV104-M3 · Four lessons, 320 and 1440 px, keyboard, validation, feedback, retries and text evidence passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifySafeguardingStudy(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
