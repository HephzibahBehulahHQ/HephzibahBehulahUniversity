async function verifyTRCosts(t) {
  const check = (v,m) => { if (!v) throw Error(m); };
  const fit = async () => check(await t.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('.lesson, #trc-study fieldset, #trc-feedback')].every(e=>e.scrollWidth<=e.clientWidth+1)
  ), 'Overflow on '+t.url());
  const go = async (label,n) => {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForFunction(i=>location.hash==='#/lesson/TR103/TR103-M3-L'+i,n);
    await t.locator('article h1').first().waitFor();
    await fit();
  };
  const pick = async (j,k) => t.locator('#trc-study input[name="trc-q'+j+'"]').nth(k).check();
  const fill = async answers => { for (const [j,k] of answers.entries()) await pick(j,k); };
  const submit = async () => t.locator('#trc-study button').click();
  const feedback = async () => t.innerText('#trc-feedback');
  const save = async name => {
    const [download] = await Promise.all([t.waitForEvent('download'), t.click('#trc-save')]);
    check(download.suggestedFilename()==='TR103-M3-'+name+'.txt' && !await download.failure(), 'Download '+name);
    const stream = await download.createReadStream();
    let content = '';
    stream.setEncoding('utf8');
    for await (const chunk of stream) content += chunk;
    check(content.includes('OpenStax · Unit contribution') && content.includes('No credit') &&
      content.includes('TR103-M3-L'+(name==='assessment'?4:3)) && content.includes(name==='assessment'?'5/5':'6/6'), 'Record metadata');
    check(content.includes('Attempt 2') && content.includes('Previous score '+(name==='assessment'?'4/5':'5/6')), 'Attempt record');
    if(name==='assessment') check(content.includes('Worked answer') && content.includes('Eight shop-weeks cover €48 fixed cost at €6 contribution each.') && content.includes('Unscored costed proposal'), 'Record evidence');
  };
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/TR103');
    await go('Start the service budget',1);
    await t.locator('#trc-open').waitFor({state:'attached'});
    check(await t.locator('#trc-open a').count()===3 && await t.locator('article video').count()===0,'Three sources without film');
    await t.locator('#trc-open summary').press('Enter');
    check((await t.innerText('#trc-open details[open]')).includes('€6'),'Opening reveal');
    await go('Calculate the service result',2);
    const summary=t.locator('#trc-case summary').nth(2);
    await summary.press('Enter');
    check((await t.locator('#trc-case details[open]').innerText()).includes('€48'),'Keyboard reveal');
    await t.selectOption('#trc-input','10');
    check((await t.innerText('#trc-result')).includes('Revenue €100. Cost €88. Surplus €12'),'Changed assumption');
    await fit();
    await go('Check the cost figures',3);
    await submit();
    check(!await feedback(),'Incomplete classification');
    await fill([2,1,1,2,0,1]);
    await submit();
    check((await feedback()).includes('5/6') && (await feedback()).includes('Attempt 1') && (await feedback()).includes('Contribution is'),'Practice explanation');
    await fit();
    await pick(1,0);
    check(!await feedback(),'Stale practice');
    await submit();
    check((await feedback()).includes('6/6'),'Practice revision');
    await save('practice');
    await go('Take the costs assessment',4);
    await fill([1,0,0,1,0]);
    await t.fill('#trc-study textarea','   ');
    await submit();
    check(!await feedback(),'Whitespace note');
    const note='Eight shop-weeks cover €48 fixed cost at €6 contribution each.';
    await t.fill('#trc-study textarea',note);
    await submit();
    check((await feedback()).includes('4/5') && (await feedback()).includes('Attempt 1') && (await feedback()).includes('Round up'),'Assessment explanation');
    await fit();
    await t.click('#trc-retry');
    check(!await feedback() && await t.locator('#trc-study input:checked').count()===0,'Clear choices');
    check(await t.inputValue('#trc-study textarea')===note,'Keep costed proposal');
    await fill([1,0,2,1,0]);
    await submit();
    check((await feedback()).includes('5/5') && (await feedback()).includes('unscored'),'Assessment retry');
    await save('assessment');
    await t.fill('#trc-study textarea',note+' Revised.');
    check(!await feedback(),'Stale download after edit');
    await go('Return to the service budget',1);
  }
  return 'TR103-M3 · Four lessons, 320 and 1440 px, keyboard, validation, feedback, retries and text evidence passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyTRCosts(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
