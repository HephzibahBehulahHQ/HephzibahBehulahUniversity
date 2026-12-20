async function verifyEVFirst(t) {
  const check = (v,m) => { if (!v) throw Error(m); };
  const fit = async () => check(await t.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('.lesson, #ev1-study fieldset, #ev1-feedback')].every(e=>e.scrollWidth<=e.clientWidth+1)
  ), 'Overflow on '+t.url());
  const go = async (label,n) => {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForFunction(i=>location.hash==='#/lesson/EV101/EV101-M1-L'+i,n);
    await t.locator('article h1').first().waitFor();
    await fit();
  };
  const pick = async (j,k) => t.locator('#ev1-study input[name="ev1-q'+j+'"]').nth(k).check();
  const fill = async answers => { for (const [j,k] of answers.entries()) await pick(j,k); };
  const submit = async () => t.locator('#ev1-study button').click();
  const feedback = async () => t.innerText('#ev1-feedback');
  const save = async name => {
    const [download] = await Promise.all([t.waitForEvent('download'), t.click('#ev1-save')]);
    check(download.suggestedFilename()==='EV101-M1-'+name+'.txt' && !await download.failure(), 'Download '+name);
    const stream = await download.createReadStream();
    let content = '';
    stream.setEncoding('utf8');
    for await (const chunk of stream) content += chunk;
    check(content.includes('World English Bible Classic') && content.includes('No credit') &&
      content.includes('EV101-M1-L'+(name==='assessment'?4:3)) && content.includes(name==='assessment'?'5/5':'6/6'), 'Record metadata');
    if(name==='assessment') check(content.includes('Psalm 1:3–4, World English Bible Classic.') && content.includes('Unscored reading note'), 'Record evidence');
  };
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/EV101');
    await go('Start canon and literary forms',1);
    await t.locator('#ev1-open').waitFor({state:'attached'});
    check(await t.locator('#ev1-open a').count()===3 && await t.locator('article video').count()===0,'Three lists without film');
    await t.locator('#ev1-open summary').press('Enter');
    check((await t.innerText('#ev1-open details[open]')).includes('Tobit'),'Check lists');
    await go('Read the paired passages',2);
    const summary=t.locator('#ev1-case summary').nth(2);
    await summary.press('Enter');
    check((await t.locator('#ev1-case details[open]').innerText()).includes('one beloved lamb'),'Keyboard reveal');
    await fit();
    await go('Sort six questions',3);
    await submit();
    check(!await feedback(),'Incomplete classification');
    await fill([0,0,2,0,2,1]);
    await submit();
    check((await feedback()).includes('5/6') && (await feedback()).includes('Writings'),'Practice explanation');
    await fit();
    await pick(1,1);
    check(!await feedback(),'Stale practice');
    await submit();
    check((await feedback()).includes('6/6'),'Practice revision');
    await save('practice');
    await go('Take the canon assessment',4);
    await fill([1,0,1,1,0]);
    await t.fill('#ev1-study textarea','   ');
    await submit();
    check(!await feedback(),'Whitespace note');
    const note='Psalm 1:3–4, World English Bible Classic. The tree and chaff contrast stability and vulnerability. No timetable follows.';
    await t.fill('#ev1-study textarea',note);
    await submit();
    check((await feedback()).includes('4/5') && (await feedback()).includes('two named lists'),'Scope of comparison');
    await fit();
    await t.click('#ev1-retry');
    check(!await feedback() && await t.locator('#ev1-study input:checked').count()===0,'Clear choices');
    check(await t.inputValue('#ev1-study textarea')===note,'Keep reading note');
    await fill([1,0,2,1,0]);
    await submit();
    check((await feedback()).includes('5/5') && (await feedback()).includes('unscored'),'Assessment retry');
    await save('assessment');
    await t.fill('#ev1-study textarea',note+' Revised.');
    check(!await feedback(),'Stale download after edit');
    await go('Return to the three lists',1);
  }
  return 'EV101-M1 · Four lessons, 320 and 1440 px, keyboard, validation, feedback, retries and text evidence passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyEVFirst(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
