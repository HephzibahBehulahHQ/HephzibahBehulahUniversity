async function verifyEVCouncils(t) {
  const check = (v,m) => { if (!v) throw Error(m); };
  const fit = async () => check(await t.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('.lesson, #ev26-study fieldset, #ev26-feedback')].every(e=>e.scrollWidth<=e.clientWidth+1)
  ), 'Overflow on '+t.url());
  const go = async (label,n) => {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForFunction(i=>location.hash==='#/lesson/EV103/EV103-M2-L'+i,n);
    await t.locator('article h1').first().waitFor();
    await fit();
  };
  const pick = async (j,k) => t.locator('#ev26-study input[name="ev26-q'+j+'"]').nth(k).check();
  const fill = async answers => { for (const [j,k] of answers.entries()) await pick(j,k); };
  const submit = async () => t.locator('#ev26-study button').click();
  const feedback = async () => t.innerText('#ev26-feedback');
  const save = async name => {
    const [download] = await Promise.all([t.waitForEvent('download'), t.click('#ev26-save')]);
    check(download.suggestedFilename()==='EV103-M2-'+name+'.txt' && !await download.failure(), 'Download '+name);
    const stream = await download.createReadStream();
    let content = '';
    stream.setEncoding('utf8');
    for await (const chunk of stream) content += chunk;
    check(content.includes('Nicaea, 325 · Nicene and Post-Nicene Fathers, series 2, volume 14') && content.includes('No credit') &&
      content.includes('EV103-M2-L'+(name==='assessment'?4:3)) && content.includes(name==='assessment'?'5/5':'6/6'), 'Record metadata');
    check(content.includes('Attempt 2') && content.includes('Previous score '+(name==='assessment'?'4/5':'5/6')), 'Attempt record');
    if(name==='assessment') check(content.includes('Worked answer') && content.includes('My reading is provisional. I need to check the second source.') && content.includes('Unscored case analysis'), 'Record evidence');
  };
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/EV103');
    await go('Start councils and institutions',1);
    await t.locator('#ev26-open').waitFor({state:'attached'});
    check(await t.locator('#ev26-open a').count()===3 && await t.locator('article video').count()===0,'Three sources without film');
    await t.locator('#ev26-open summary').press('Enter');
    check((await t.innerText('#ev26-open details[open]')).includes('An appeal to'),'Opening reveal');
    await go('Examine the case',2);
    const summary=t.locator('#ev26-case summary').nth(2);
    await summary.press('Enter');
    check((await t.locator('#ev26-case details[open]').innerText()).includes('Chalcedon 28 associates'),'Keyboard reveal');
    await fit();
    await go('Sort the evidence',3);
    await submit();
    check(!await feedback(),'Incomplete classification');
    await fill([0,2,2,0,2,1]);
    await submit();
    check((await feedback()).includes('5/6') && (await feedback()).includes('Attempt 1') && (await feedback()).includes('Constantinople 2 includes'),'Practice explanation');
    await fit();
    await pick(1,1);
    check(!await feedback(),'Stale practice');
    await submit();
    check((await feedback()).includes('6/6'),'Practice revision');
    await save('practice');
    await go('Take the module assessment',4);
    await fill([1,0,0,1,0]);
    await t.fill('#ev26-study textarea','   ');
    await submit();
    check(!await feedback(),'Whitespace note');
    const note='My reading is provisional. I need to check the second source.';
    await t.fill('#ev26-study textarea',note);
    await submit();
    check((await feedback()).includes('4/5') && (await feedback()).includes('Attempt 1') && (await feedback()).includes('Implementation requires separate'),'Assessment explanation');
    await fit();
    await t.click('#ev26-retry');
    check(!await feedback() && await t.locator('#ev26-study input:checked').count()===0,'Clear choices');
    check(await t.inputValue('#ev26-study textarea')===note,'Keep case analysis');
    await fill([1,0,2,1,0]);
    await submit();
    check((await feedback()).includes('5/5') && (await feedback()).includes('unscored'),'Assessment retry');
    await save('assessment');
    await t.fill('#ev26-study textarea',note+' Revised.');
    check(!await feedback(),'Stale download after edit');
    await go('Return to the opening',1);
  }
  return 'EV103-M2 · Four lessons, 320 and 1440 px, keyboard, validation, feedback, retries and text evidence passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyEVCouncils(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
