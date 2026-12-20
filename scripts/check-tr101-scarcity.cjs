async function verifyTRScarcity(t) {
  const check = (v,m) => { if (!v) throw Error(m); };
  const fit = async () => check(await t.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('.lesson, #trs-study fieldset, #trs-feedback')].every(e=>e.scrollWidth<=e.clientWidth+1)
  ), 'Overflow on '+t.url());
  const go = async (label,n) => {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForFunction(i=>location.hash==='#/lesson/TR101/TR101-M1-L'+i,n);
    await t.locator('article h1').first().waitFor();
    await fit();
  };
  const pick = async (j,k) => t.locator('#trs-study input[name="trs-q'+j+'"]').nth(k).check();
  const fill = async answers => { for (const [j,k] of answers.entries()) await pick(j,k); };
  const submit = async () => t.locator('#trs-study button').click();
  const feedback = async () => t.innerText('#trs-feedback');
  const save = async name => {
    const [download] = await Promise.all([t.waitForEvent('download'), t.click('#trs-save')]);
    check(download.suggestedFilename()==='TR101-M1-'+name+'.txt' && !await download.failure(), 'Download '+name);
    const stream = await download.createReadStream();
    let content = '';
    stream.setEncoding('utf8');
    for await (const chunk of stream) content += chunk;
    check(content.includes('St. Louis Fed · Opportunity cost') && content.includes('No credit') &&
      content.includes('TR101-M1-L'+(name==='assessment'?4:3)) && content.includes(name==='assessment'?'5/5':'6/6'), 'Record metadata');
    check(content.includes('Attempt 2') && content.includes('Previous score '+(name==='assessment'?'4/5':'5/6')), 'Attempt record');
    if(name==='assessment') check(content.includes('Worked answer') && content.includes('Bread gives €30 and rolls give €24. Bread leads by €6.') && content.includes('Unscored decision note'), 'Record evidence');
  };
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/TR101');
    await go('Start the market stall',1);
    await t.locator('#trs-open').waitFor({state:'attached'});
    check(await t.locator('#trs-open a').count()===3 && await t.locator('article video').count()===0,'Three sources without film');
    await t.locator('#trs-open summary').press('Enter');
    check((await t.innerText('#trs-open details[open]')).includes('€24'),'Opening reveal');
    await go('Compare the three jobs',2);
    const summary=t.locator('#trs-case summary').nth(2);
    await summary.press('Enter');
    check((await t.locator('#trs-case details[open]').innerText()).includes('€6'),'Keyboard reveal');
    await t.selectOption('#trs-input','28');
    check((await t.innerText('#trs-result')).includes('Rolls. Opportunity cost of choosing rolls is €18'),'Changed assumption');
    await fit();
    await go('Try the stall decisions',3);
    await submit();
    check(!await feedback(),'Incomplete classification');
    await fill([1,1,2,0,1,2]);
    await submit();
    check((await feedback()).includes('5/6') && (await feedback()).includes('Attempt 1') && (await feedback()).includes('Only one'),'Practice explanation');
    await fit();
    await pick(1,0);
    check(!await feedback(),'Stale practice');
    await submit();
    check((await feedback()).includes('6/6'),'Practice revision');
    await save('practice');
    await go('Take the scarcity assessment',4);
    await fill([1,0,0,1,0]);
    await t.fill('#trs-study textarea','   ');
    await submit();
    check(!await feedback(),'Whitespace note');
    const note='Bread gives €30 and rolls give €24. Bread leads by €6.';
    await t.fill('#trs-study textarea',note);
    await submit();
    check((await feedback()).includes('4/5') && (await feedback()).includes('Attempt 1') && (await feedback()).includes('Subtract the next'),'Assessment explanation');
    await fit();
    await t.click('#trs-retry');
    check(!await feedback() && await t.locator('#trs-study input:checked').count()===0,'Clear choices');
    check(await t.inputValue('#trs-study textarea')===note,'Keep decision note');
    await fill([1,0,2,1,0]);
    await submit();
    check((await feedback()).includes('5/5') && (await feedback()).includes('unscored'),'Assessment retry');
    await save('assessment');
    await t.fill('#trs-study textarea',note+' Revised.');
    check(!await feedback(),'Stale download after edit');
    await go('Return to the stall',1);
  }
  return 'TR101-M1 · Four lessons, 320 and 1440 px, keyboard, validation, feedback, retries and text evidence passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyTRScarcity(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
