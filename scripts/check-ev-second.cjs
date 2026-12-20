async function verifyEVSecond(t) {
  const check = (v,m) => { if (!v) throw Error(m); };
  const fit = async () => check(await t.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('.lesson, #ev2-study fieldset, #ev2-feedback')].every(e=>e.scrollWidth<=e.clientWidth+1)
  ), 'Overflow on '+t.url());
  const go = async (label,n) => {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForFunction(i=>location.hash==='#/lesson/EV101/EV101-M2-L'+i,n);
    await t.locator('article h1').first().waitFor();
    await fit();
  };
  const pick = async (j,k) => t.locator('#ev2-study input[name="ev2-q'+j+'"]').nth(k).check();
  const fill = async answers => { for (const [j,k] of answers.entries()) await pick(j,k); };
  const submit = async () => t.locator('#ev2-study button').click();
  const feedback = async () => t.innerText('#ev2-feedback');
  const save = async name => {
    const [download] = await Promise.all([t.waitForEvent('download'), t.click('#ev2-save')]);
    check(download.suggestedFilename()==='EV101-M2-'+name+'.txt' && !await download.failure(), 'Download '+name);
    const stream = await download.createReadStream();
    let content = '';
    stream.setEncoding('utf8');
    for await (const chunk of stream) content += chunk;
    check(content.includes('Cyrus Cylinder') && content.includes('No credit') &&
      content.includes('EV101-M2-L'+(name==='assessment'?4:3)) && content.includes(name==='assessment'?'5/5':'6/6'), 'Record metadata');
    if(name==='assessment') check(content.includes('Ezra 1:2 NABRE and Livius line 32.') && content.includes('Unscored exhibition label'), 'Record evidence');
  };
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/EV101');
    await go('Start historical context',1);
    await t.locator('#ev2-open').waitFor({state:'attached'});
    check(await t.locator('#ev2-open a').count()===3 && await t.locator('article video').count()===0,'Three sources without film');
    await t.locator('#ev2-open summary').press('Enter');
    check((await t.innerText('#ev2-open details[open]')).includes('539 BCE'),'Check conquest');
    await go('Compare the source cards',2);
    const summary=t.locator('#ev2-case summary').nth(2);
    await summary.press('Enter');
    check((await t.locator('#ev2-case details[open]').innerText()).includes('Susa'),'Keyboard reveal');
    await fit();
    await go('Sort six historical claims',3);
    await submit();
    check(!await feedback(),'Incomplete classification');
    await fill([0,0,2,2,1,0]);
    await submit();
    check((await feedback()).includes('5/6') && (await feedback()).includes('Line 30 names Susa'),'Practice explanation');
    await fit();
    await pick(1,1);
    check(!await feedback(),'Stale practice');
    await submit();
    check((await feedback()).includes('6/6'),'Practice revision');
    await save('practice');
    await go('Take the context assessment',4);
    await fill([1,0,1,1,0]);
    await t.fill('#ev2-study textarea','   ');
    await submit();
    check(!await feedback(),'Whitespace note');
    const note='Ezra 1:2 NABRE and Livius line 32. Both concern restoration. The words differ.';
    await t.fill('#ev2-study textarea',note);
    await submit();
    check((await feedback()).includes('4/5') && (await feedback()).includes('The article describes'),'Source type');
    await fit();
    await t.click('#ev2-retry');
    check(!await feedback() && await t.locator('#ev2-study input:checked').count()===0,'Clear choices');
    check(await t.inputValue('#ev2-study textarea')===note,'Keep exhibition label');
    await fill([1,0,2,1,0]);
    await submit();
    check((await feedback()).includes('5/5') && (await feedback()).includes('unscored'),'Assessment retry');
    await save('assessment');
    await t.fill('#ev2-study textarea',note+' Revised.');
    check(!await feedback(),'Stale download after edit');
    await go('Return to the exhibition',1);
  }
  return 'EV101-M2 · Four lessons, 320 and 1440 px, keyboard, validation, feedback, retries and text evidence passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyEVSecond(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
