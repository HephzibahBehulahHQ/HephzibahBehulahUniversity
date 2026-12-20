async function verifyTRInflation(t) {
  const check = (v,m) => { if (!v) throw Error(m); };
  const fit = async () => check(await t.evaluate(() =>
    document.documentElement.scrollWidth <= innerWidth &&
    [...document.querySelectorAll('.lesson, #tri-study fieldset, #tri-feedback')].every(e=>e.scrollWidth<=e.clientWidth+1)
  ), 'Overflow on '+t.url());
  const go = async (label,n) => {
    await t.getByRole('link',{name:label+' →',exact:true}).click();
    await t.waitForFunction(i=>location.hash==='#/lesson/TR101/TR101-M3-L'+i,n);
    await t.locator('article h1').first().waitFor();
    await fit();
  };
  const pick = async (j,k) => t.locator('#tri-study input[name="tri-q'+j+'"]').nth(k).check();
  const fill = async answers => { for (const [j,k] of answers.entries()) await pick(j,k); };
  const submit = async () => t.locator('#tri-study button').click();
  const feedback = async () => t.innerText('#tri-feedback');
  const save = async name => {
    const [download] = await Promise.all([t.waitForEvent('download'), t.click('#tri-save')]);
    check(download.suggestedFilename()==='TR101-M3-'+name+'.txt' && !await download.failure(), 'Download '+name);
    const stream = await download.createReadStream();
    let content = '';
    stream.setEncoding('utf8');
    for await (const chunk of stream) content += chunk;
    check(content.includes('European Central Bank · Inflation') && content.includes('No credit') &&
      content.includes('TR101-M3-L'+(name==='assessment'?4:3)) && content.includes(name==='assessment'?'5/5':'6/6'), 'Record metadata');
    check(content.includes('Attempt 2') && content.includes('Previous score '+(name==='assessment'?'4/5':'5/6')), 'Attempt record');
    if(name==='assessment') check(content.includes('Worked answer') && content.includes('The basket rose from €20 to €22. At original prices €210 is worth €190.91.') && content.includes('Unscored basket note'), 'Record evidence');
  };
  for (const width of [320,1440]) {
    await t.setViewportSize({width,height:900});
    await t.evaluate(()=>location.hash='/course/TR101');
    await go('Start the basket study',1);
    await t.locator('#tri-open').waitFor({state:'attached'});
    check(await t.locator('#tri-open a').count()===3 && await t.locator('article video').count()===0,'Three sources without film');
    await t.locator('#tri-open summary').press('Enter');
    check((await t.innerText('#tri-open details[open]')).includes('€22'),'Opening reveal');
    await go('Compare the two receipts',2);
    const summary=t.locator('#tri-case summary').nth(2);
    await summary.press('Enter');
    check((await t.locator('#tri-case details[open]').innerText()).includes('€190.91'),'Keyboard reveal');
    await t.selectOption('#tri-input','242');
    check((await t.innerText('#tri-result')).includes('€220.00. Change in buying power 10.00%'),'Changed assumption');
    await fit();
    await go('Try the basket questions',3);
    await submit();
    check(!await feedback(),'Incomplete classification');
    await fill([1,1,2,1,0,2]);
    await submit();
    check((await feedback()).includes('5/6') && (await feedback()).includes('Attempt 1') && (await feedback()).includes('Divide the change'),'Practice explanation');
    await fit();
    await pick(1,0);
    check(!await feedback(),'Stale practice');
    await submit();
    check((await feedback()).includes('6/6'),'Practice revision');
    await save('practice');
    await go('Take the inflation assessment',4);
    await fill([2,0,2,0,2]);
    await t.fill('#tri-study textarea','   ');
    await submit();
    check(!await feedback(),'Whitespace note');
    const note='The basket rose from €20 to €22. At original prices €210 is worth €190.91.';
    await t.fill('#tri-study textarea',note);
    await submit();
    check((await feedback()).includes('4/5') && (await feedback()).includes('Attempt 1') && (await feedback()).includes('An index'),'Assessment explanation');
    await fit();
    await t.click('#tri-retry');
    check(!await feedback() && await t.locator('#tri-study input:checked').count()===0,'Clear choices');
    check(await t.inputValue('#tri-study textarea')===note,'Keep basket note');
    await fill([2,0,1,0,2]);
    await submit();
    check((await feedback()).includes('5/5') && (await feedback()).includes('unscored'),'Assessment retry');
    await save('assessment');
    await t.fill('#tri-study textarea',note+' Revised.');
    check(!await feedback(),'Stale download after edit');
    await go('Return to the receipts',1);
  }
  return 'TR101-M3 · Four lessons, 320 and 1440 px, keyboard, validation, feedback, retries and text evidence passed';
}
const {chromium}=require('playwright-core');
(async()=>{
  const browser=await chromium.launch({executablePath:process.env.PRODUCT_TEST_CHROMIUM||'/usr/bin/chromium',headless:true});
  try {
    const page=await browser.newPage();
    await page.goto(process.env.CAMPUS_BASE_URL||'http://127.0.0.1:4511/proposal/campus.html');
    console.log(await verifyTRInflation(page));
  } finally {await browser.close()}
})().catch(err=>{console.error(err);process.exitCode=1});
